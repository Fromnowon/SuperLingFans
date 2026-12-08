"use strict";(()=>{var Sl=Object.defineProperty;var Tl=(t,e)=>{for(var n in e)Sl(t,n,{get:e[n],enumerable:!0})};var Ke=[],je=[],sr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=sr.length;t<e;++t)Ke[t]=sr[t],je[sr.charCodeAt(t)]=t;je[45]=62;je[95]=63;function Il(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Al(t,e,n){return(e+n)*3/4-n}function hi(t){let e=Il(t),n=e[0],r=e[1],o=new Uint8Array(Al(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=je[t.charCodeAt(l)]<<18|je[t.charCodeAt(l+1)]<<12|je[t.charCodeAt(l+2)]<<6|je[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=je[t.charCodeAt(l)]<<2|je[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=je[t.charCodeAt(l)]<<10|je[t.charCodeAt(l+1)]<<4|je[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Ll(t){return Ke[t>>18&63]+Ke[t>>12&63]+Ke[t>>6&63]+Ke[t&63]}function Cl(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Ll(i))}return r.join("")}function ar(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(Cl(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Ke[i>>2]+Ke[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Ke[i>>10]+Ke[i>>4&63]+Ke[i<<2&63]+"=")}return r.join("")}function Bt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,u=n?o-1:0,f=n?-1:1,p=t[e+u];for(u+=f,i=p&(1<<-d)-1,p>>=-d,d+=l;d>0;)i=i*256+t[e+u],u+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+u],u+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(p?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(p?-1:1)*s*Math.pow(2,i-r)}function lr(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,u=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,p=r?0:i-1,m=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+u>=1?e+=f/a:e+=f*Math.pow(2,1-u),e*a>=2&&(s++,a/=2),s+u>=d?(l=0,s=d):s+u>=1?(l=(e*a-1)*Math.pow(2,o),s=s+u):(l=e*Math.pow(2,u-1)*Math.pow(2,o),s=0));o>=8;)t[n+p]=l&255,p+=m,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+p]=s&255,p+=m,s/=256,c-=8;t[n+p-m]|=h*128}var xl={INSPECT_MAX_BYTES:50},cr=2147483647;v.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(v.prototype,"parent",{enumerable:!0,get:function(){if(v.isBuffer(this))return this.buffer}});Object.defineProperty(v.prototype,"offset",{enumerable:!0,get:function(){if(v.isBuffer(this))return this.byteOffset}});function rt(t){if(t>cr)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,v.prototype),e}function v(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return fr(t)}return yi(t,e,n)}v.poolSize=8192;function yi(t,e,n){if(typeof t=="string")return Pl(t,e);if(ArrayBuffer.isView(t))return Rl(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return ur(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return v.from(r,e,n);let o=Ol(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return v.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}v.from=function(t,e,n){return yi(t,e,n)};Object.setPrototypeOf(v.prototype,Uint8Array.prototype);Object.setPrototypeOf(v,Uint8Array);function vi(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Ml(t,e,n){return vi(t),t<=0?rt(t):e!==void 0?typeof n=="string"?rt(t).fill(e,n):rt(t).fill(e):rt(t)}v.alloc=function(t,e,n){return Ml(t,e,n)};function fr(t){return vi(t),rt(t<0?0:hr(t)|0)}v.allocUnsafe=function(t){return fr(t)};v.allocUnsafeSlow=function(t){return fr(t)};function Pl(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!v.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=bi(t,e)|0,r=rt(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function dr(t){let e=t.length<0?0:hr(t.length)|0,n=rt(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Rl(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return ur(e.buffer,e.byteOffset,e.byteLength)}return dr(t)}function ur(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,v.prototype),r}function Ol(t){if(v.isBuffer(t)){let e=hr(t.length)|0,n=rt(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?rt(0):dr(t);if(t.type==="Buffer"&&Array.isArray(t.data))return dr(t.data)}function hr(t){if(t>=cr)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+cr.toString(16)+" bytes");return t|0}v.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==v.prototype};v.compare=function(e,n){if(e instanceof Uint8Array&&(e=v.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=v.from(n,n.offset,n.byteLength)),!v.isBuffer(e)||!v.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};v.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};v.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return v.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=v.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(v.isBuffer(s)||(s=v.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(v.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function bi(t,e){if(v.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return pr(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return ki(t).length;default:if(o)return r?-1:pr(t).length;e=(""+e).toLowerCase(),o=!0}}v.byteLength=bi;function Fl(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Hl(this,e,n);case"utf8":case"utf-8":return Ei(this,e,n);case"ascii":return Gl(this,e,n);case"latin1":case"binary":return Jl(this,e,n);case"base64":return Ul(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Zl(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}v.prototype._isBuffer=!0;function _t(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}v.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)_t(this,n,n+1);return this};v.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)_t(this,n,n+3),_t(this,n+1,n+2);return this};v.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)_t(this,n,n+7),_t(this,n+1,n+6),_t(this,n+2,n+5),_t(this,n+3,n+4);return this};v.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Ei(this,0,e):Fl.apply(this,arguments)};v.prototype.toLocaleString=v.prototype.toString;v.prototype.equals=function(e){if(!v.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:v.compare(this,e)===0};v.prototype.inspect=function(){let e="",n=xl.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};v.prototype[Symbol.for("nodejs.util.inspect.custom")]=v.prototype.inspect;v.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=v.from(e,e.offset,e.byteLength)),!v.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let u=0;u<a;++u)if(c[u]!==d[u]){s=c[u],l=d[u];break}return s<l?-1:l<s?1:0};function wi(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=v.from(e,r)),v.isBuffer(e))return e.length===0?-1:mi(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):mi(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function mi(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,u){return i===1?d[u]:d.readUInt16BE(u*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let u=0;u<l;u++)if(a(t,c+u)!==a(e,u)){d=!1;break}if(d)return c}return-1}v.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};v.prototype.indexOf=function(e,n,r){return wi(this,e,n,r,!0)};v.prototype.lastIndexOf=function(e,n,r){return wi(this,e,n,r,!1)};function jl(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function $l(t,e,n,r){return vn(pr(e,t.length-n),t,n,r)}function Dl(t,e,n,r){return vn(Yl(e),t,n,r)}function Vl(t,e,n,r){return vn(ki(e),t,n,r)}function Bl(t,e,n,r){return vn(Ql(e,t.length-n),t,n,r)}v.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return jl(this,e,n,r);case"utf8":case"utf-8":return $l(this,e,n,r);case"ascii":case"latin1":case"binary":return Dl(this,e,n,r);case"base64":return Vl(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Bl(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};v.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Ul(t,e,n){return e===0&&n===t.length?ar(t):ar(t.slice(e,n))}function Ei(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,u;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(u=(i&31)<<6|a&63,u>127&&(s=u));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(u=(i&15)<<12|(a&63)<<6|c&63,u>2047&&(u<55296||u>57343)&&(s=u));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(u=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,u>65535&&u<1114112&&(s=u))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return zl(r)}var _i=4096;function zl(t){let e=t.length;if(e<=_i)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=_i));return n}function Gl(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Jl(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Hl(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Xl[t[i]];return o}function Zl(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}v.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,v.prototype),o};function Ee(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}v.prototype.readUintLE=v.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};v.prototype.readUintBE=v.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};v.prototype.readUint8=v.prototype.readUInt8=function(e,n){return e=e>>>0,n||Ee(e,1,this.length),this[e]};v.prototype.readUint16LE=v.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||Ee(e,2,this.length),this[e]|this[e+1]<<8};v.prototype.readUint16BE=v.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||Ee(e,2,this.length),this[e]<<8|this[e+1]};v.prototype.readUint32LE=v.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};v.prototype.readUint32BE=v.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};v.prototype.readBigUInt64LE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Ut(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};v.prototype.readBigUInt64BE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Ut(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};v.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};v.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};v.prototype.readInt8=function(e,n){return e=e>>>0,n||Ee(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};v.prototype.readInt16LE=function(e,n){e=e>>>0,n||Ee(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};v.prototype.readInt16BE=function(e,n){e=e>>>0,n||Ee(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};v.prototype.readInt32LE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};v.prototype.readInt32BE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};v.prototype.readBigInt64LE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Ut(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};v.prototype.readBigInt64BE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Ut(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};v.prototype.readFloatLE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),Bt(this,e,!0,23,4)};v.prototype.readFloatBE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),Bt(this,e,!1,23,4)};v.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||Ee(e,8,this.length),Bt(this,e,!0,52,8)};v.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||Ee(e,8,this.length),Bt(this,e,!1,52,8)};function ke(t,e,n,r,o,i){if(!v.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}v.prototype.writeUintLE=v.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ke(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};v.prototype.writeUintBE=v.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ke(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};v.prototype.writeUint8=v.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,1,255,0),this[n]=e&255,n+1};v.prototype.writeUint16LE=v.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};v.prototype.writeUint16BE=v.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};v.prototype.writeUint32LE=v.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};v.prototype.writeUint32BE=v.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Si(t,e,n,r,o){Ci(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Ti(t,e,n,r,o){Ci(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}v.prototype.writeBigUInt64LE=function(e,n=0){return Si(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};v.prototype.writeBigUInt64BE=function(e,n=0){return Ti(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};v.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ke(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};v.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ke(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};v.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};v.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};v.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};v.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};v.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};v.prototype.writeBigInt64LE=function(e,n=0){return Si(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};v.prototype.writeBigInt64BE=function(e,n=0){return Ti(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Ii(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Ai(t,e,n,r,o){return e=+e,n=n>>>0,o||Ii(t,e,n,4,34028234663852886e22,-34028234663852886e22),lr(t,e,n,r,23,4),n+4}v.prototype.writeFloatLE=function(e,n,r){return Ai(this,e,n,!0,r)};v.prototype.writeFloatBE=function(e,n,r){return Ai(this,e,n,!1,r)};function Li(t,e,n,r,o){return e=+e,n=n>>>0,o||Ii(t,e,n,8,17976931348623157e292,-17976931348623157e292),lr(t,e,n,r,52,8),n+8}v.prototype.writeDoubleLE=function(e,n,r){return Li(this,e,n,!0,r)};v.prototype.writeDoubleBE=function(e,n,r){return Li(this,e,n,!1,r)};v.prototype.copy=function(e,n,r,o){if(!v.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};v.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!v.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=v.isBuffer(e)?e:v.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var It={};function mr(t,e,n){It[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}mr("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);mr("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);mr("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=gi(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=gi(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function gi(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Wl(t,e,n){At(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&Ut(e,t.length-(n+1))}function Ci(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new It.ERR_OUT_OF_RANGE("value",l,t)}Wl(r,o,i)}function At(t,e){if(typeof t!="number")throw new It.ERR_INVALID_ARG_TYPE(e,"number",t)}function Ut(t,e,n){throw Math.floor(t)!==t?(At(t,n),new It.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new It.ERR_BUFFER_OUT_OF_BOUNDS:new It.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var ql=/[^+/0-9A-Za-z-_]/g;function Kl(t){if(t=t.split("=")[0],t=t.trim().replace(ql,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function pr(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Yl(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Ql(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function ki(t){return hi(Kl(t))}function vn(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Xl=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var $n={};Tl($n,{ArtMethod:()=>Nn,ArtStackVisitor:()=>Wr,DVM_JNI_ENV_OFFSET_SELF:()=>Yi,HandleVector:()=>qt,VariableSizedHandleScope:()=>Kt,backtrace:()=>co,deoptimizeBootImage:()=>mo,deoptimizeEverything:()=>ho,deoptimizeMethod:()=>fo,ensureClassInitialized:()=>Eu,getAndroidApiLevel:()=>me,getAndroidVersion:()=>Yt,getApi:()=>Q,getArtApexVersion:()=>no,getArtClassSpec:()=>oo,getArtFieldSpec:()=>Fn,getArtMethodSpec:()=>Me,getArtThreadFromEnv:()=>jn,getArtThreadSpec:()=>kt,makeArtClassLoaderVisitor:()=>lo,makeArtClassVisitor:()=>ao,makeMethodMangler:()=>mp,makeObjectVisitorPredicate:()=>go,revertGlobalPatches:()=>uo,translateMethod:()=>_p,withAllArtThreadsSuspended:()=>so,withRunnableArtThread:()=>$e});var{pageSize:_r,pointerSize:ec}=Process,gr=class{constructor(e){this.sliceSize=e,this.slicesPerPage=_r/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<_r){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),u=o||c.and(l).isNull();if(d&&u)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(_r,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Ni(o.sub(e)),l=Ni(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Ni(t){let e=ec===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function yr(t){return new gr(t)}function Ae(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var bn={v1_0:805371904,v1_2:805372416},wn={canTagObjects:1},{pointerSize:tc}=Process,nc={exceptions:"propagate"};function ot(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}ot.prototype.deallocate=zt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});ot.prototype.getLoadedClasses=zt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);Ae("EnvJvmti::getLoadedClasses",r)});ot.prototype.iterateOverInstancesOfClass=zt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);Ae("EnvJvmti::iterateOverInstancesOfClass",i)});ot.prototype.getObjectsWithTags=zt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);Ae("EnvJvmti::getObjectsWithTags",s)});ot.prototype.addCapabilities=zt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function zt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*tc).readPointer(),e,n,nc));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function it(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function Se(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function A(t,e){this.handle=t,this.vm=e}var En=Process.pointerSize,dt=2,rc=28,oc=34,ic=37,sc=40,ac=43,lc=46,cc=49,dc=52,uc=55,pc=58,fc=61,hc=64,mc=67,_c=70,gc=73,yc=76,vc=79,bc=82,wc=85,Ec=88,Sc=91,Tc=114,Ic=117,Ac=120,Lc=123,Cc=126,kc=129,Nc=132,xc=135,Mc=138,Pc=141,Rc=95,Oc=96,Fc=97,jc=98,$c=99,Dc=100,Vc=101,Bc=102,Uc=103,zc=104,Gc=105,Jc=106,Hc=107,Zc=108,Wc=109,qc=110,Kc=111,Yc=112,Qc=145,Xc=146,ed=147,td=148,nd=149,rd=150,od=151,id=152,sd=153,ad=154,ld=155,cd=156,dd=157,ud=158,pd=159,fd=160,hd=161,md=162,_d={pointer:oc,uint8:ic,int8:sc,uint16:ac,int16:lc,int32:cc,int64:dc,float:uc,double:pc,void:fc},gd={pointer:hc,uint8:mc,int8:_c,uint16:gc,int16:yc,int32:vc,int64:bc,float:wc,double:Ec,void:Sc},yd={pointer:Tc,uint8:Ic,int8:Ac,uint16:Lc,int16:Cc,int32:kc,int64:Nc,float:xc,double:Mc,void:Pc},vd={pointer:Rc,uint8:Oc,int8:Fc,uint16:jc,int16:$c,int32:Dc,int64:Vc,float:Bc,double:Uc},bd={pointer:zc,uint8:Gc,int8:Jc,uint16:Hc,int16:Zc,int32:Wc,int64:qc,float:Kc,double:Yc},wd={pointer:Qc,uint8:Xc,int8:ed,uint16:td,int16:nd,int32:rd,int64:od,float:id,double:sd},Ed={pointer:ad,uint8:ld,int8:cd,uint16:dd,int16:ud,int32:pd,int64:fd,float:hd,double:md},Mi={exceptions:"propagate"},vr=null,Nr=[];A.dispose=function(t){Nr.forEach(t.deleteGlobalRef,t),Nr=[]};function gt(t){return Nr.push(t),t}function Sn(t){return vr===null&&(vr=t.handle.readPointer()),vr}function D(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Sn(this).add(t*En).readPointer(),e,n,Mi));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}A.prototype.getVersion=D(4,"int32",["pointer"],function(t){return t(this.handle)});A.prototype.findClass=D(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});A.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Sd(this.vm,e)),o};function Sd(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}A.prototype.fromReflectedMethod=D(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.fromReflectedField=D(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.toReflectedMethod=D(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});A.prototype.getSuperclass=D(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.isAssignableFrom=D(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});A.prototype.toReflectedField=D(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});A.prototype.throw=D(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.exceptionOccurred=D(15,"pointer",["pointer"],function(t){return t(this.handle)});A.prototype.exceptionDescribe=D(16,"void",["pointer"],function(t){t(this.handle)});A.prototype.exceptionClear=D(17,"void",["pointer"],function(t){t(this.handle)});A.prototype.pushLocalFrame=D(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.popLocalFrame=D(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.newGlobalRef=D(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.deleteGlobalRef=D(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});A.prototype.deleteLocalRef=D(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});A.prototype.isSameObject=D(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});A.prototype.newLocalRef=D(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.allocObject=D(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.getObjectClass=D(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.isInstanceOf=D(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});A.prototype.getMethodId=D(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});A.prototype.getFieldId=D(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});A.prototype.getIntField=D(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});A.prototype.getStaticMethodId=D(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});A.prototype.getStaticFieldId=D(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});A.prototype.getStaticIntField=D(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});A.prototype.getStringLength=D(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.getStringChars=D(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.releaseStringChars=D(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});A.prototype.newStringUtf=D(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});A.prototype.getStringUtfChars=D(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.releaseStringUtfChars=D(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});A.prototype.getArrayLength=D(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.newObjectArray=D(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});A.prototype.getObjectArrayElement=D(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});A.prototype.setObjectArrayElement=D(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});A.prototype.newBooleanArray=D(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newByteArray=D(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newCharArray=D(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newShortArray=D(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newIntArray=D(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newLongArray=D(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newFloatArray=D(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.newDoubleArray=D(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});A.prototype.getBooleanArrayElements=D(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getByteArrayElements=D(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getCharArrayElements=D(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getShortArrayElements=D(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getIntArrayElements=D(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getLongArrayElements=D(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getFloatArrayElements=D(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.getDoubleArrayElements=D(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});A.prototype.releaseBooleanArrayElements=D(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseByteArrayElements=D(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseCharArrayElements=D(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseShortArrayElements=D(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseIntArrayElements=D(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseLongArrayElements=D(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseFloatArrayElements=D(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.releaseDoubleArrayElements=D(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,dt)});A.prototype.getByteArrayRegion=D(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setBooleanArrayRegion=D(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setByteArrayRegion=D(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setCharArrayRegion=D(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setShortArrayRegion=D(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setIntArrayRegion=D(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setLongArrayRegion=D(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setFloatArrayRegion=D(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.setDoubleArrayRegion=D(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});A.prototype.registerNatives=D(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});A.prototype.monitorEnter=D(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.monitorExit=D(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.getDirectBufferAddress=D(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});A.prototype.getObjectRefType=D(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var xi=new Map;function Tn(t,e,n,r){return Mr(this,"p",Id,t,e,n,r)}function xr(t,e,n,r){return Mr(this,"v",Ad,t,e,n,r)}function Td(t,e,n,r){return Mr(this,"n",Ld,t,e,n,r)}function Mr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=xi.get(l);return a===void 0&&(a=n(t,r,o,i,Mi),xi.set(l,a)),a}function Id(t,e,n,r,o){return new NativeFunction(Sn(t).add(e*En).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Ad(t,e,n,r,o){return new NativeFunction(Sn(t).add(e*En).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function Ld(t,e,n,r,o){return new NativeFunction(Sn(t).add(e*En).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}A.prototype.constructor=function(t,e){return xr.call(this,rc,"pointer",t,e)};A.prototype.vaMethod=function(t,e,n){let r=_d[t];if(r===void 0)throw new Error("Unsupported type: "+t);return xr.call(this,r,t,e,n)};A.prototype.nonvirtualVaMethod=function(t,e,n){let r=gd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Td.call(this,r,t,e,n)};A.prototype.staticVaMethod=function(t,e,n){let r=yd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return xr.call(this,r,t,e,n)};A.prototype.getField=function(t){let e=vd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Tn.call(this,e,t,[])};A.prototype.getStaticField=function(t){let e=wd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Tn.call(this,e,t,[])};A.prototype.setField=function(t){let e=bd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Tn.call(this,e,"void",[t])};A.prototype.setStaticField=function(t){let e=Ed[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Tn.call(this,e,"void",[t])};var br=null;A.prototype.javaLangClass=function(){if(br===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);br={handle:gt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return br};var wr=null;A.prototype.javaLangObject=function(){if(wr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);wr={handle:gt(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return wr};var Er=null;A.prototype.javaLangReflectConstructor=function(){if(Er===null){let t=this.findClass("java/lang/reflect/Constructor");try{Er={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Er};var Sr=null;A.prototype.javaLangReflectMethod=function(){if(Sr===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Sr={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Sr};var Tr=null;A.prototype.javaLangReflectField=function(){if(Tr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Tr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Tr};var Ir=null;A.prototype.javaLangReflectTypeVariable=function(){if(Ir===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Ir={handle:gt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Ir};var Ar=null;A.prototype.javaLangReflectWildcardType=function(){if(Ar===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Ar={handle:gt(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Ar};var Lr=null;A.prototype.javaLangReflectGenericArrayType=function(){if(Lr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Lr={handle:gt(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Lr};var Cr=null;A.prototype.javaLangReflectParameterizedType=function(){if(Cr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Cr={handle:gt(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Cr};var kr=null;A.prototype.javaLangString=function(){if(kr===null){let t=this.findClass("java/lang/String");try{kr={handle:gt(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return kr};A.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};A.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};A.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};A.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};A.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};A.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};A.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var Pi=65542,Lt=Process.pointerSize,Pr=Process.getCurrentThreadId(),yt=new Map,Gt=new Map;function Ye(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*Lt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*Lt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*Lt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),u=d!==null;u||(d=this.attachCurrentThread(),yt.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===Pr;if(f||this.unlink(a),!u&&!f){let p=yt.get(a);yt.delete(a),p&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(Lt);return Ae("VM::AttachCurrentThread",n(e,l,NULL)),new A(l.readPointer(),this)},this.detachCurrentThread=function(){Ae("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();yt.has(l)&&yt.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(Lt),c=o(e,a,Pi);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return Ae("VM::GetEnv",c),new A(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(Pi);return l===null?null:new A(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(Lt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Gt.get(l);c===void 0?Gt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Gt.get(l);a[1]===1?Gt.delete(l):a[1]--};function s(l){let a=Gt.get(l);return a===void 0?null:a[0]}i.call(this)}Ye.dispose=function(t){yt.get(Pr)===!0&&(yt.delete(Pr),t.detachCurrentThread())};var Cd=4,R=Process.pointerSize,{readU32:kd,readPointer:Nd,writeU32:xd,writePointer:Md}=NativePointer.prototype,Pd=1,Rd=8,Od=16,Cn=256,Fd=524288,jd=2097152,Ki=1073741824,$d=524288,Dd=134217728,Ri=1048576,Vd=2097152,Bd=268435456,Ud=268435456,zd=0,Gr=3,Jr=5,to=ptr(1).not(),Gd=2147467263,Jd=4294963200,On=17*R,Hd=18*R,Yi=12,Zd=112,Wd=116,qd=0,Or=56,Oi=4,Kd=8,Yd=10,Qd=12,Xd=14,eu=28,tu=36,nu=0,ru=1,ou=2,iu=3,su=4,au=5,lu=6,cu=7,Fi=2147483648,du=28,Wt=3*R,uu=3*R,pu=1,fu=1,Qi=Se(Tu),hu=Se(ju),Me=Se(Du),kt=Se(Vu),mu=Se(Bu),_u=Se(Ku),Yt=Se(Ju),Xi=Se(Hu),me=Se(Zu),no=Se(Wu),gu=Se(ep),yu=Process.arch==="ia32"?Vp:Dp,ce={exceptions:"propagate"},Jt={},Fr=null,jr=null,es=null,ye=null,ro=[],kn=new Map,ts=[],$r=null,ji=0,$i=!1,Di=!1,Ht=null,vu=[],Dr=null,In=null;function Q(){return Fr===null&&(Fr=bu()),Fr}function bu(){let t=Process.enumerateModules().filter(p=>/^lib(art|dvm).so$/.test(p.name)).filter(p=>!/\/system\/fake-libs/.test(p.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(p){let{module:m}=this,h=m.findExportByName(p);return h===null&&(h=m.findSymbolByName(p)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(p){this.artInterpreterToCompiledCodeBridge=p},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(p){this["art::IndirectReferenceTable::Add"]=new NativeFunction(p,"pointer",["pointer","uint","pointer"],ce)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(p){this["art::IndirectReferenceTable::Add"]=new NativeFunction(p,"pointer",["pointer","uint","pointer"],ce)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(p){let m;me()>=26?m=yu(p,["pointer","pointer"]):m=new NativeFunction(p,"pointer",["pointer","pointer"],ce),this["art::JavaVMExt::DecodeGlobal"]=function(h,g,y){return m(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(p){let m=new NativeFunction(p,"void",["pointer"],ce);this["art::ThreadList::SuspendAll"]=function(h,g,y){return m(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(p){let m=new NativeFunction(p,"void",["pointer","pointer","pointer"],ce);this["art::ClassLinker::VisitClasses"]=function(h,g){m(h,g,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(p){let m=new NativeFunction(p,"void",["pointer","pointer","pointer","bool","int","pointer"],ce);this["art::gc::Heap::GetInstances"]=function(h,g,y,b,w){m(h,g,y,0,b,w)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(p){this["art::StackVisitor::DescribeLocation"]=Ln(p,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(p){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Xu(p)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(p){this["art::mirror::Class::GetDescriptor"]=p},_ZN3art6mirror5Class11GetLocationEv:function(p){this["art::mirror::Class::GetLocation"]=Ln(p,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(p){this["art::ArtMethod::PrettyMethod"]=Ln(p,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(p){this["art::ArtMethod::PrettyMethodNullSafe"]=Ln(p,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(p){this["art::mirror::Object::Clone"]=new NativeFunction(p,"pointer",["pointer","pointer"],ce)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(p){let m=new NativeFunction(p,"pointer",["pointer","pointer","pointer"],ce);this["art::mirror::Object::Clone"]=function(h,g){let y=NULL;return m(h,g,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(p){let m=new NativeFunction(p,"pointer",["pointer","pointer","uint"],ce);this["art::mirror::Object::Clone"]=function(h,g){return m(h,g,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(p){let m=new NativeFunction(p,"void",["pointer"],ce);this["art::Instrumentation::DeoptimizeEverything"]=function(h,g){m(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(p){this.isJdwpStarted=()=>!p.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(p){this.isDebuggerActive=()=>!!p.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(p){this.gDvmJni=p},gDvm:function(p){this.gDvm=p}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[p,m]of Object.entries(s)){let h=o.find(p);h!==null?typeof m=="function"?m.call(o,h):o[m[0]]=new NativeFunction(h,m[1],m[2],ce):a.has(p)||c.push(p)}for(let[p,m]of Object.entries(l)){let h=o.find(p);h!==null?m.call(o,h):a.has(p)||c.push(p)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(R),u=Memory.alloc(Cd);if(Ae("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,u)),u.readInt()===0)return null;if(o.vm=d.readPointer(),r){let p=me(),m;p>=27?m=33554432:p>=24?m=16777216:m=0,o.kAccCompileDontBother=m;let h=o.vm.add(R).readPointer();o.artRuntime=h;let g=Qi(o),y=g.offset,b=y.instrumentation;o.artInstrumentation=b!==null?h.add(b):null,no()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let S=h.add(y.classLinker).readPointer(),x=$u(h,g).offset,L=S.add(x.quickResolutionTrampoline).readPointer(),M=S.add(x.quickImtConflictTrampoline).readPointer(),P=S.add(x.quickGenericJniTrampoline).readPointer(),E=S.add(x.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:S,quickResolutionTrampoline:L,quickImtConflictTrampoline:M,quickGenericJniTrampoline:P,quickToInterpreterBridgeTrampoline:E};let I=new Ye(o);o.artQuickGenericJniTrampoline=Vr(P,I),o.artQuickToInterpreterBridge=Vr(E,I),o.artQuickResolutionTrampoline=Vr(L,I),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Pp(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Rp(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ye=rp(o,I),$p(o);let C=null;Object.defineProperty(o,"jvmti",{get(){return C===null&&(C=[wu(I,this.artRuntime)]),C[0]}})}let f=e.enumerateImports().filter(p=>p.name.indexOf("_Z")===0).reduce((p,m)=>(p[m.name]=m.address,p),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],ce),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],ce),es=r?Yr:Qr,o}function wu(t,e){let n=null;return t.perform(()=>{let r=Q().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(R);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=bn.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new ot(a,t);let c=Memory.alloc(8);c.writeU64(wn.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Eu(t,e){Q().flavor==="art"&&t.getClassName(e)}function Su(t){return{offset:R===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Tu(t){let e=t.vm,n=t.artRuntime,r=R===4?200:384,o=r+100*R,i=me(),s=Xi(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=R)if(n.add(d).readPointer().equals(e)){let f,p=null;i>=33||s==="Tiramisu"||l?(f=[d-4*R],p=d-R):i>=30||s==="R"?(f=[d-3*R,d-4*R],p=d-R):i>=29?f=[d-2*R]:i>=27?f=[d-Wt-3*R]:f=[d-Wt-2*R];for(let m of f){let h=m-R,g=h-R,y;l?y=g-9*R:i>=24?y=g-8*R:i>=23?y=g-7*R:y=g-4*R;let b={offset:{heap:y,threadList:g,internTable:h,classLinker:m,jniIdManager:p}};if(ns(n,b)!==null){a=b;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=no()>=36e7;return a.offset.instrumentation=c?Nu(t):Au(t),a.offset.jniIdsIndirection=Ru(t),a}var Iu={ia32:Vi,x64:Vi,arm:Lu,arm64:Cu};function Au(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:it(e,Iu[Process.arch],{limit:30})}function Vi(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Lu(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function Cu(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var ku={ia32:Bi,x64:Bi,arm:xu,arm64:Mu};function Nu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:it(e,ku[Process.arch],{limit:30})}function Bi(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function xu(t){return null}function Mu(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Pu={ia32:Ui,x64:Ui,arm:Ou,arm64:Fu};function Ru(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=it(e,Pu[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Ui(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Ou(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Fu(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function ju(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${R}-${me()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function $u(t,e){let n=ns(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function ns(t,e){if(jr!==null)return jr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=R===4?100:200,l=s+100*R,a=me(),c=null;for(let d=s;d!==l;d+=R)if(o.add(d).readPointer().equals(i)){let f;a>=30||Xi()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let p=d+f*R,m;a>=23?m=p-2*R:m=p-3*R,c={offset:{quickResolutionTrampoline:m,quickImtConflictTrampoline:p-R,quickGenericJniTrampoline:p,quickToInterpreterBridgeTrampoline:p+R}};break}return c!==null&&(jr=c),c}function oo(t){let n=null;return t.perform(r=>{let o=Fn(t),i=Me(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:R,artArrayEntrySize:i.size,artArrayMax:100},a=(f,p,m)=>{let h=f.add(p).readPointer();if(h.isNull())return null;let g=m===4?h.readU32():h.readU64().valueOf();return g<=0?null:{length:g,data:h.add(m)}},c=(f,p,m,h)=>{try{let g=a(f,p,h.artArrayLengthSize);if(g===null)return!1;let y=Math.min(g.length,h.artArrayMax);for(let b=0;b!==y;b++)if(g.data.add(b*h.artArrayEntrySize).equals(m))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),u=r.newGlobalRef(d);try{let f;$e(t,r,P=>{f=Q()["art::JavaVMExt::DecodeGlobal"](t,P,u)});let p=Ji(r.getFieldId(u,"name","Ljava/lang/String;")),m=Ji(r.getStaticFieldId(u,"MAX_PRIORITY","I")),h=-1,g=-1;for(let P=0;P!==256;P+=4)h===-1&&c(f,P,m,s)&&(h=P),g===-1&&c(f,P,p,s)&&(g=P);if(g===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=g!==h?h:0,b=g,w=-1,S=po(r.getMethodId(u,"getName","()Ljava/lang/String;"));for(let P=0;P!==256;P+=4)w===-1&&c(f,P,S,l)&&(w=P);if(w===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let x=-1,M=a(f,w,l.artArrayLengthSize).length;for(let P=w;P!==256;P+=4)if(f.add(P).readU16()===M){x=P;break}if(x===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:b,methods:w,sfields:y,copiedMethodsOffset:x}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(u)}}),n}function Du(t){let e=Q(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=po(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=me(),d=c<=21?8:R,u=Pd|Rd|Od|Cn,f=~(Ki|Bd|Vd)>>>0,p=null,m=null,h=2;for(let b=0;b!==64&&h!==0;b+=4){let w=i.add(b);if(p===null){let S=w.readPointer();S.compare(l)>=0&&S.compare(a)<0&&(p=b,h--)}m===null&&(w.readU32()&f)===u&&(m=b,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let g=p+d;n={size:c<=21?g+32:g+R,offset:{jniCode:p,quickCode:g,accessFlags:m}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=p-d)}),n}function Fn(t){let e=me();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Vu(t){let e=me(),n;return t.perform(r=>{let o=jn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,u=null;for(let f=144;f!==256;f+=R)if(o.add(f).readPointer().equals(i)){l=f-6*R,d=f-4*R,u=f+2*R,e<=22&&(l-=R,s=l-R-9*8-3*4,a=f+6*R,d-=R,u-=R),c=f+9*R,e<=22&&(c+=2*R+4,R===8&&(c+=4)),e>=23&&(c+=R);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:u}}}),n}function Bu(){return me()>=23?{offset:{topQuickFrame:0,link:R}}:{offset:{topQuickFrame:2*R,link:0}}}var Uu={ia32:zi,x64:zi,arm:zu,arm64:Gu};function Vr(t,e){let n;return e.perform(r=>{let o=jn(r),i=Uu[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function zi(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function zu(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Gu(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function jn(t){return t.handle.add(R).readPointer()}function Ju(){return io("ro.build.version.release")}function Hu(){return io("ro.build.version.codename")}function Zu(){return parseInt(io("ro.build.version.sdk"),10)}function Wu(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Gi()}catch{return Gi()}}function Gi(){return me()*1e7}var Br=null,qu=92;function io(t){Br===null&&(Br=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ce));let e=Memory.alloc(qu);return Br(Memory.allocUtf8String(t),e),e.readUtf8String()}function $e(t,e,n){let r=_u(t,e),o=jn(e).toString();if(Jt[o]=n,r(e.handle),Jt[o]!==void 0)throw delete Jt[o],new Error("Unable to perform state transition; please file a bug")}function Ku(t,e){let n=new NativeCallback(Yu,"void",["pointer"]);return is(t,e,n)}function Yu(t){let e=t.toString(),n=Jt[e];delete Jt[e],n(t)}function so(t){let e=Q(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Hr=class{constructor(e){let n=Memory.alloc(4*R),r=n.add(R);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*R).writePointer(o),this.handle=n,this._onVisit=o}};function ao(t){return Q()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Hr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Zr=class{constructor(e){let n=Memory.alloc(4*R),r=n.add(R);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*R).writePointer(o),this.handle=n,this._onVisit=o}};function lo(t){return new Zr(t)}var Qu={"include-inlined-frames":0,"skip-inlined-frames":1},Wr=class{constructor(e,n,r,o=0,i=!0){let s=Q(),l=512,a=3*R,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,Qu[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let u=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*R).writePointer(u),this.handle=c,this._onVisitFrame=u;let f=c.add(R===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(R),this._curQuickFramePc=f.add(2*R),this._curOatQuickMethodHeader=f.add(3*R),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Q()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Nn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Pn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Nn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Pn;return Q()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Xu(t){return function(e){let n=Memory.alloc(12);return gu(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function ep(t){let e=NULL;switch(Process.arch){case"ia32":e=Ct(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=Ct(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=Ct(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=Ct(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ce)}var tp={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},qr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function Ct(t,e){$r===null&&($r=Memory.alloc(Process.pageSize));let n=$r.add(ji),r=Process.arch,o=qr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),ji+=t,r==="arm"?n.or(1):n}function np(t,e){op(e),cp(e)}function rp(t,e){let n=kt(e).offset,r=mu().offset,o=`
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
`,i=8,s=R,l=R,a=R,d=Memory.alloc(i+s+l+a),u=d.add(i),f=u.add(s),p=f.add(l),m=t.find(R===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:u,replacements:f,last_seen_art_method:p,get_oat_quick_method_header_impl:m??ptr("0xdeadbeef")}),g={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],g),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],g),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],g),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],g),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],g),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],g),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:m,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function op(t){Di||(Di=!0,ip(t),sp(),ap(),lp())}function ip(t){let e=Q();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Mn(r);o.activate(t),ts.push(o)})}function sp(){let t=Q(),e=me(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ye.hooks.Interpreter.doCall)}function ap(){let t=Q(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Me(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ye.replacedMethods.synchronize(i,r,o)}})}function lp(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Q(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Me(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ye.replacedMethods.synchronize(c,l,a)});return}}function cp(t){if($i)return;if($i=!0,!up()){let{getOatQuickMethodHeaderImpl:i}=ye;if(i===null)return;try{Interceptor.replace(i,ye.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=me(),n=null,r=Q();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ye.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ye.hooks.Gc.runFlip)}var dp={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Ur},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Ur},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Ur}],instrument:fp},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:zr},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:zr},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:zr}],instrument:hp}};function Ur({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,u;return l.mnemonic==="beq"?(d=c,u=a):(d=a,u=c),it(d.or(1),f,{limit:3});function f(p){let{mnemonic:m}=p;if(!(m==="ldr"||m==="ldr.w"))return null;let{base:h,disp:g}=p.operands[1].value;return h===i&&g===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:u}}:null}}function zr({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),it(c,u,{limit:3});function u(f){if(f.mnemonic!=="ldr")return null;let{base:p,disp:m}=f.operands[1].value;return p===o&&m===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function up(){if(me()<31)return!1;let t=dp[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=pp})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Q().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function pp(){return{}}var xn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function fp({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let u=["r0","r1","r2","r3"];a.putPushRegs(u),a.putCallAddressWithArguments(ye.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(u);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(p?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let m=c.readOne();if(m===0){s=10;break}s=m}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(p?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),ro.push(new xn(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function hp({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],u=d.length;for(let m=0;m!==u;m+=2)a.putPushRegReg(d[m],d[m+1]);a.putCallAddressWithArguments(ye.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let m=u-2;m>=0;m-=2)a.putPopRegReg(d[m],d[m+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,p=f.address.equals(i.whenRegularMethod);a.putLabel(p?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(p?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),ro.push(new xn(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function mp(t){return new es(t)}function _p(t){return ye.replacedMethods.translate(t)}function co(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Ht===null&&(Ht=gp(t,r)),Ht.backtrace(r,n)}function gp(t,e){let n=Q(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ye.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ce),s=new NativeFunction(o._destroy,"void",["pointer"],ce),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=is(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,p)=>{let m=i(f,p),h=new Kr(m);return Script.bindWeak(h,u.bind(null,m)),h};function u(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var Kr=class{constructor(e){this.handle=e}get id(){return Ht.getId(this.handle)}get frames(){return Ht.getFrames(this.handle)}};function uo(){kn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),kn.clear();for(let t of ts.splice(0))t.deactivate();for(let t of ro.splice(0))t.revert()}function po(t){return rs(t,"art::jni::JniIdManager::DecodeMethodId")}function Ji(t){return rs(t,"art::jni::JniIdManager::DecodeFieldId")}function rs(t,e){let n=Q(),r=Qi(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==zd){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var yp={ia32:vp,x64:bp,arm:wp,arm64:Ep};function vp(t,e,n,r,o){let i=kt(o).offset,s=Me(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),u=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(u),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ye.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function bp(t,e,n,r,o){let i=kt(o).offset,s=Me(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),u=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(u),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ye.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function wp(t,e,n,r,o){let i=Me(o).offset,s=e.and(to),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),u=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(u),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ye.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Ep(t,e,n,{availableScratchRegs:r},o){let i=Me(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ye.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Sp={ia32:Hi,x64:Hi,arm:Tp,arm64:Ip};function Hi(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function Tp(t,e,n){let r=t.and(to);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Ip(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Ap={ia32:5,x64:16,arm:8,arm64:16},Mn=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(to):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=qr[Process.arch],o=tp[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),u=new Set(c),{read:f,written:p}=l.input.regsAccessed;for(let m of[f,p])for(let h of m){let g;h.startsWith("w")?g="x"+h.substring(1):g=h,u.delete(g)}if(u.size===0)break;a=d,c=u}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){In===null&&(In=yr(R===4?128:256));let e=Ap[Process.arch],n,r,o=1,i={};if(R===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Gd):Process.arch==="arm64"&&(n=8,s=Jd,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=In.allocateSlice(r,o),i}_destroyTrampoline(){In.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=yp[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Sp[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=qr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Lp(t){let e=Q(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Yr=class{constructor(e){let n=po(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Zi(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Ud)!==0&&Cp()){let p=this.originalMethod.jniCode;this.hookedMethodId=p.add(2*R).readPointer(),this.originalMethod=Zi(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=Np(c,o);this.replacementMethodId=d,An(d,{jniCode:e,accessFlags:(a&~(jd|Fd|Ri)|Cn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let u=Ki|Dd|Ri;(a&Cn)===0&&(u|=$d),An(c,{accessFlags:(a&~u|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&An(c,{quickCode:i.artQuickToInterpreterBridge},o),!Lp(f)){let p=new Mn(f);p.activate(o),this.interceptor=p}ye.replacedMethods.set(c,d),np(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;An(n,this.originalMethod,e),ye.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function Cp(){return me()<28}function Zi(t,e){let r=Me(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?kd:Nd;return o[i]=a.call(l),o},{})}function An(t,e,n){let o=Me(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?xd:Md).call(l,e[i])})}var Qr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Or);let l=r.reduce((f,p)=>f+p.size,0);n&&l++;let a=(s.add(Oi).readU32()|Cn)>>>0,c=l,d=0,u=l;s.add(Oi).writeU32(a),s.add(Yd).writeU16(c),s.add(Qd).writeU16(d),s.add(Xd).writeU16(u),s.add(tu).writeU32(kp(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Or)}resolveTarget(e,n,r,o){let i=r.handle.add(Yi).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;n?l=s.add(qd).readPointer():l=s;let a=l.toString(16),c=kn.get(a);if(c===void 0){let f=l.add(Wd),p=l.add(Zd),m=f.readPointer(),h=p.readS32(),g=h*R,y=Memory.alloc(2*g);Memory.copy(y,m,g),f.writePointer(y),c={classObject:l,vtablePtr:f,vtableCountPtr:p,vtable:m,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},kn.set(a,c)}let d=this.methodId.toString(16),u=c.targetMethods.get(d);if(u===void 0){u=Memory.dup(this.originalMethod,Or);let f=c.shadowVtableCount++;c.shadowVtable.add(f*R).writePointer(u),u.add(Kd).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,u)}return u}};function kp(t){if(Process.arch!=="ia32")return Fi;let e=t.add(eu).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Fi;let n;switch(e[0]){case"V":n=nu;break;case"F":n=ru;break;case"D":n=ou;break;case"J":n=iu;break;case"Z":case"B":n=cu;break;case"C":n=lu;break;case"S":n=au;break;default:n=su;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<du|r}function Np(t,e){let n=Q();if(me()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Me(e).size)}function fo(t,e,n){os(t,e,Jr,n)}function ho(t,e){os(t,e,Gr)}function mo(t,e){let n=Q();if(me()<26)throw new Error("This API is only available on Android >= 8.0");$e(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function os(t,e,n,r){let o=Q();if(me()<24)throw new Error("This API is only available on Android >= 7.0");$e(t,e,i=>{if(me()<30){if(!o.isJdwpStarted()){let l=xp(o);vu.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+R);switch(s.writeU32(n),n){case Gr:break;case Jr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(hu().offset.deoptimizationEnabled).readU8()||l(s)),n){case Gr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Jr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Xr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Wi(),i=Wi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function xp(t){let e=new Xr;t["art::Dbg::SetJdwpAllowed"](1);let n=Mp();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Mp(){let t=me()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Wt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Wt).writeU16(i),l}function Wi(){Dr===null&&(Dr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Dr(pu,fu,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Pp(t){let e=Su().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Rp(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Op={ia32:qi,x64:qi,arm:Fp,arm64:jp};function is(t,e,n){let r=Q(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(On).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Hd).readPointer();let c=Op[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,u=kt(t).offset,f=u.exception,p=new Set,m=u.isExceptionReportedToInstrumentation;m!==null&&p.add(m);let h=u.throwLocation;h!==null&&(p.add(h),p.add(h+R),p.add(h+2*R));let g=65536,y=Memory.alloc(g);return Memory.patchCode(y,g,b=>{d=c(b,y,i,l,f,p,n)}),d._code=y,d._callback=n,d}function qi(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:x,end:L})=>h.compare(x)>=0&&h.compare(L)<0))continue;let y=h.toString(),b={begin:h},w=null,S=!1;do{if(h.equals(r)){S=!0;break}let x=Instruction.parse(h);w=x;let L=l[x.address.toString()];if(L!==void 0){delete l[L.begin.toString()],l[y]=L,L.begin=b.begin,b=null;break}let M=null;switch(x.mnemonic){case"jmp":M=ptr(x.operands[0].value),S=!0;break;case"je":case"jg":case"jle":case"jne":case"js":M=ptr(x.operands[0].value);break;case"ret":S=!0;break}M!==null&&(a.add(M.toString()),c.push(M),c.sort((P,E)=>P.compare(E))),h=x.next}while(!S);b!==null&&(b.end=w.address.add(w.size),l[y]=b)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,g)=>h.begin.compare(g.begin));let u=l[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let f=new X86Writer(t,{pc:e}),p=!1,m=null;return d.forEach(h=>{let g=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,f),b;for(;(b=y.readOne())!==0;){let w=y.input,{mnemonic:S}=w,x=w.address.toString();a.has(x)&&f.putLabel(x);let L=!0;switch(S){case"jmp":f.putJmpNearLabel(Ne(w.operands[0])),L=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(S,Ne(w.operands[0]),"no-hint"),L=!1;break;case"mov":{let[M,P]=w.operands;if(M.type==="mem"&&P.type==="imm"){let E=M.value,I=E.disp;if(I===o&&P.value.valueOf()===0){if(m=E.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),R===4)f.putAndRegU32("esp",4294967280);else{let C=m!=="rdi"?"rdi":"rsi";f.putMovRegU64(C,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",C)}f.putCallAddressWithAlignedArguments(s,[m]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),p=!0,L=!1}else i.has(I)&&E.base===m&&(L=!1)}break}case"call":{let M=w.operands[0];M.type==="mem"&&M.value.disp===On&&(R===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),p=!0,L=!1);break}}if(L?y.writeAll():y.skipOne(),b===g)break}y.dispose()}),f.dispose(),p||_o(),new NativeFunction(e,"void",["pointer"],ce)}function Fp(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(l).some(({begin:I,end:C})=>y.compare(I)>=0&&y.compare(C)<0))continue;let w=y.and(c),S=w.toString(),x=y.and(1),L={begin:w},M=null,P=!1,E=0;do{if(y.equals(r)){P=!0;break}let I=Instruction.parse(y),{mnemonic:C}=I;M=I;let T=y.and(c).toString(),j=l[T];if(j!==void 0){delete l[j.begin.toString()],l[S]=j,j.begin=L.begin,L=null;break}let $=E===0,V=null;switch(C){case"b":V=ptr(I.operands[0].value),P=$;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":V=ptr(I.operands[0].value);break;case"cbz":case"cbnz":V=ptr(I.operands[1].value);break;case"pop.w":$&&(P=I.operands.filter(B=>B.value==="pc").length===1);break}switch(C){case"it":E=1;break;case"itt":E=2;break;case"ittt":E=3;break;case"itttt":E=4;break;default:E>0&&E--;break}V!==null&&(a.add(V.toString()),d.push(V.or(x)),d.sort((B,G)=>B.compare(G))),y=I.next}while(!P);L!==null&&(L.end=M.address.add(M.size),l[S]=L)}let u=Object.keys(l).map(y=>l[y]);u.sort((y,b)=>y.begin.compare(b.begin));let f=l[n.and(c).toString()];u.splice(u.indexOf(f),1),u.unshift(f);let p=new ThumbWriter(t,{pc:e}),m=!1,h=null,g=null;return u.forEach(y=>{let b=new ThumbRelocator(y.begin,p),w=y.begin,S=y.end,x=0;do{if(b.readOne()===0)throw new Error("Unexpected end of block");let M=b.input;w=M.address,x=M.size;let{mnemonic:P}=M,E=w.toString();a.has(E)&&p.putLabel(E);let I=!0;switch(P){case"b":p.putBLabel(Ne(M.operands[0])),I=!1;break;case"beq.w":p.putBCondLabelWide("eq",Ne(M.operands[0])),I=!1;break;case"bne.w":p.putBCondLabelWide("ne",Ne(M.operands[0])),I=!1;break;case"beq":case"bne":case"bgt":p.putBCondLabelWide(P.substr(1),Ne(M.operands[0])),I=!1;break;case"cbz":{let C=M.operands;p.putCbzRegLabel(C[0].value,Ne(C[1])),I=!1;break}case"cbnz":{let C=M.operands;p.putCbnzRegLabel(C[0].value,Ne(C[1])),I=!1;break}case"str":case"str.w":{let C=M.operands[1].value,N=C.disp;if(N===o){h=C.base;let T=h!=="r4"?"r4":"r5",j=["r0","r1","r2","r3",T,"r9","r12","lr"];p.putPushRegs(j),p.putMrsRegReg(T,"apsr-nzcvq"),p.putCallAddressWithArguments(s,[h]),p.putMsrRegReg("apsr-nzcvq",T),p.putPopRegs(j),m=!0,I=!1}else i.has(N)&&C.base===h&&(I=!1);break}case"ldr":{let[C,N]=M.operands;if(N.type==="mem"){let T=N.value;T.base[0]==="r"&&T.disp===On&&(g=C.value)}break}case"blx":M.operands[0].value===g&&(p.putLdrRegRegOffset("r0","r0",4),p.putCallAddressWithArguments(s,["r0"]),m=!0,g=null,I=!1);break}I?b.writeAll():b.skipOne()}while(!w.add(x).equals(S));b.dispose()}),p.dispose(),m||_o(),new NativeFunction(e.or(1),"void",["pointer"],ce)}function jp(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let y=c.shift();if(Object.values(l).some(({begin:M,end:P})=>y.compare(M)>=0&&y.compare(P)<0))continue;let w=y.toString(),S={begin:y},x=null,L=!1;do{if(y.equals(r)){L=!0;break}let M;try{M=Instruction.parse(y)}catch(I){if(y.readU32()===0){L=!0;break}else throw I}x=M;let P=l[M.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[w]=P,P.begin=S.begin,S=null;break}let E=null;switch(M.mnemonic){case"b":E=ptr(M.operands[0].value),L=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":E=ptr(M.operands[0].value);break;case"cbz":case"cbnz":E=ptr(M.operands[1].value);break;case"tbz":case"tbnz":E=ptr(M.operands[2].value);break;case"ret":L=!0;break}E!==null&&(a.add(E.toString()),c.push(E),c.sort((I,C)=>I.compare(C))),y=M.next}while(!L);S!==null&&(S.end=x.address.add(x.size),l[w]=S)}let d=Object.keys(l).map(y=>l[y]);d.sort((y,b)=>y.begin.compare(b.begin));let u=l[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let p=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let m=!1,h=null,g=null;return d.forEach(y=>{let b=y.end.sub(y.begin).toInt32(),w=new Arm64Relocator(y.begin,f),S;for(;(S=w.readOne())!==0;){let x=w.input,{mnemonic:L}=x,M=x.address.toString();a.has(M)&&f.putLabel(M);let P=!0;switch(L){case"b":f.putBLabel(Ne(x.operands[0])),P=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(L.substr(2),Ne(x.operands[0])),P=!1;break;case"cbz":{let E=x.operands;f.putCbzRegLabel(E[0].value,Ne(E[1])),P=!1;break}case"cbnz":{let E=x.operands;f.putCbnzRegLabel(E[0].value,Ne(E[1])),P=!1;break}case"tbz":{let E=x.operands;f.putTbzRegImmLabel(E[0].value,E[1].value.valueOf(),Ne(E[2])),P=!1;break}case"tbnz":{let E=x.operands;f.putTbnzRegImmLabel(E[0].value,E[1].value.valueOf(),Ne(E[2])),P=!1;break}case"str":{let E=x.operands,I=E[0].value,C=E[1].value,N=C.disp;I==="xzr"&&N===o?(h=C.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(p),f.putPopRegReg("x0","lr"),m=!0,P=!1):i.has(N)&&C.base===h&&(P=!1);break}case"ldr":{let E=x.operands,I=E[1].value;I.base[0]==="x"&&I.disp===On&&(g=E[0].value);break}case"blr":x.operands[0].value===g&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),m=!0,g=null,P=!1);break}if(P?w.writeAll():w.skipOne(),S===b)break}w.dispose()}),f.dispose(),m||_o(),new NativeFunction(e,"void",["pointer"],ce)}function _o(){throw new Error("Unable to parse ART internals; please file a bug")}function $p(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ye.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ne(t){return ptr(t.value).toString()}function Dp(t,e){return new NativeFunction(t,"pointer",e,ce)}function Vp(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ce);return function(){let r=Memory.alloc(R);return n(r,...arguments),r.readPointer()}}function Ln(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=Ct(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=Ct(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ce),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ce);return r.impl=t,r}}}var Pn=class{constructor(){this.handle=Memory.alloc(Wt)}dispose(){let[e,n]=this._getData();n||Q().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*R).readPointer(),n]}},eo=class{$delete(){this.dispose(),Q().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(R),this._storage=e.add(2*R),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Q().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},qt=class t extends eo{static $new(){let e=new t(Q().$new(uu));return e.init(),e}constructor(e){super(e,R)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(R);return e}},Bp=0,ss=R,as=ss+4,Up=-1,Rn=class t{$delete(){this.dispose(),Q().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Bp),this._numberOfReferences=e.add(ss)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},ls=Hp(as),cs=ls+R,zp=cs+R,Kt=class t extends Rn{static $new(e,n){let r=new t(Q().$new(zp));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(ls),this._currentScope=e.add(cs);let o=(64-R-4-4)/4;this._scopeLayout=Zt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(kt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Up),this.self=e,this.currentScope=Zt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Zt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Zt=class t extends Rn{static $new(e){let n=new t(Q().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=as,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Gp={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,u)=>{c.add(u*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,u)=>{c.add(u*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function go(t,e){return(Gp[Process.arch]||Jp)(t,e)}function Jp(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Hp(t){let e=t%R;return e!==0?t+R-e:t}var Zp=4,{pointerSize:q}=Process,Wp=256,qp=65536,Kp=131072,Yp=33554432,Qp=67108864,Xp=134217728,vt={exceptions:"propagate"},fs=Se(ff),ef=Se(mf),tf=Se(df),yo=null,vo=!1,Dn=new Map,Qt=new Map;function Qe(){return yo===null&&(yo=nf()),yo}function nf(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],vt);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],vt),d=0;this["Method::clear_code"]=function(u){c(u,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],vt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],vt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,f){c(d,u,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],vt)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},u=a.variables||{},f=new Set(a.optionals||[]),p=c.enumerateExports().reduce(function(h,g){return h[g.name]=g,h},{}),m=c.enumerateSymbols().reduce(function(h,g){return h[g.name]=g,h},p);Object.keys(d).forEach(function(h){let g=m[h];if(g!==void 0){let y=d[h];typeof y=="function"?y.call(n,g.address):n[y[0]]=new NativeFunction(g.address,y[1],y[2],vt)}else f.has(h)||o.push(h)}),Object.keys(u).forEach(function(h){let g=m[h];g!==void 0?u[h].call(n,g.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(q),s=Memory.alloc(Zp);if(Ae("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,u]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(f,d,u,vt)}return n.jvmti=rf(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=sf(n)),n}function rf(t){let e=new Ye(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(bn.v1_0);if(r===null)throw new Error("JVMTI not available");n=new ot(r,e);let o=Memory.alloc(8);o.writeU64(wn.canTagObjects);let i=n.addCapabilities(o);Ae("getEnvJvmti::AddCapabilities",i)}),n}var of={x64:af};function sf(t){let e=null,n=of[Process.arch];if(n!==void 0){let o=new Ye(t).perform(i=>i.handle.readPointer().add(6*q).readPointer());e=it(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function af(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function hs(t,e){}var bo=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Qt.get(s);l!==void 0&&(Qt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Dn.set(s,this),ds(o)}revert(e){let{key:n}=this;Dn.delete(n),Qt.set(n,this),ds(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(q);return c.writePointer(this.method),this.resolved=c,c}};function ds(t){vo||(vo=!0,Script.nextTick(lf,t))}function lf(t){let e=new Map(Dn),n=new Map(Qt);Dn.clear(),Qt.clear(),vo=!1,t.perform(r=>{let o=Qe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;ms(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:u,newMethod:f}=l;c===null?(l.originalMethod=gs(a),l.newMethod=uf(a,d,i),us(l.newMethod,u,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){pf(a);let u=a.oldMethod;u.oldMethod=d,us(u,c,i),s=!0}})}),s&&cf(r.handle)})}function cf(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Qe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||ms(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function ms(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=tf(),c=Memory.dup(o,i),d=Memory.alloc(q*25);d.writePointer(c);let u=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(u);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let p=null;n!==void 0&&(p=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(p)),r(d)}function df(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Qe(),c=t.add(2*q),d=15*q,u=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),p,m,h;for(let g=0;g!==d;g+=q){let y=u.add(g),b=y.readPointer();o!==void 0&&b.equals(o)||s!==void 0&&b.equals(s)||l!==void 0&&b.equals(l)?y.writePointer(f):b.equals(e)?p=g:b.equals(n)?(m=g,y.writePointer(i)):b.equals(r)&&(h=g,y.writePointer(f))}return{execute:a,emptyCallback:f,vtable:u,vtableSize:d,doItOffset:p,prologueOffset:m,epilogueOffset:h}}function _s(t){return new bo(t)}function us(t,e,n){let{method:r,oldMethod:o}=t,i=Qe();t.methodsArray.add(t.methodIndex*q).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*q).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|qp|Kp)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:m}=t;m.isNull()||s(m)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*q),u=Memory.alloc(q);u.writePointer(i.doKlass),d.writePointer(u),d.add(q).writePointer(n),d.add(2*q).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:m}=t;if(!m.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(m,t.instanceKlass,c)}}let p=i["ClassLoaderDataGraph::clean_deallocate_lists"];p!==void 0&&p(0)}function uf(t,e,n){let r=Qe(),o=gs(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Wp|Yp|Qp|Xp)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*q);s.writePointer(o.method),s.add(q).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function gs(t){let e=fs(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*q,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=ps(i,o,r),l=ps(t,n,r);return s.oldMethod=l,s}function ps(t,e,n){let r=Qe(),o=fs(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),u=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),p=e.add(o.constMethod.constantPoolOffset).readPointer(),m=e.add(o.constMethod.stackmapDataOffset),h=p.add(o.constantPool.instanceKlassOffset).readPointer(),g=p.add(o.constantPool.cacheOffset).readPointer(),y=ef(),b=h.add(y.methodsOffset).readPointer(),w=b.readS32(),S=b.add(q),x=e.add(o.constMethod.methodIdnumOffset).readU16(),L=t.add(o.method.vtableIndexOffset),M=L.readS32(),P=h.add(y.vtableOffset),E=h.add(y.oopMapCacheOffset).readPointer(),I=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:m,instanceKlass:h,methodsArray:S,methodsCount:w,methodIndex:x,vtableIndex:M,vtableIndexPtr:L,vtable:P,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:u,signatureHandler:f,memberNames:I,cache:g,oopMapCache:E}}function pf(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function ff(){let t=Qe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*q,i=q,s=2*q,l=3*q,a=4*q,c=n==="method:early"?q:0,d=a+c,u=d+4,f=u+4+8,p=f+q,m=c!==0?a:p,h=o-2*q,g=o-q,y=8,b=y+q,w=b+q,S=n==="const-method"?q:0,x=w+S,L=x+14,M=2*q,P=3*q;return{getAdapterPointer:S!==0?function(I,C){return C.add(w)}:function(I,C){return I.add(m)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:u,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:g},constMethod:{constantPoolOffset:y,stackmapDataOffset:b,sizeOffset:x,methodIdnumOffset:L},constantPool:{cacheOffset:M,instanceKlassOffset:P}}}var hf={x64:_f};function mf(){let{version:t,createNewDefaultVtableIndices:e}=Qe(),n=hf[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=it(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*q,s=r-17*q,l=r-o*q;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function _f(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var ys=Q;try{Yt()}catch{ys=Qe}var Xt=ys;var gf=`#include <json-glib/json-glib.h>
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
`,yf=/(.+)!([^/]+)\/?([isu]+)?/,De=null,bs=null,bt=class t{static build(e,n){return vs(n),bs(e,n,r=>new t(De.new(e,r,n)))}static enumerateMethods(e,n,r){vs(r);let o=e.match(yf);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let u;if(n.jvmti!==null){let f=De.enumerateMethodsJvm(i,s,Nt(l),Nt(a),Nt(c),r);try{u=JSON.parse(f.readUtf8String()).map(p=>{let m=ptr(p.loader);return p.loader=m.isNull()?null:m,p})}finally{De.dealloc(f)}}else $e(r.vm,r,f=>{let p=De.enumerateMethodsArt(i,s,Nt(l),Nt(a),Nt(c));try{let m=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;u=JSON.parse(p.readUtf8String()).map(g=>{let y=g.loader;return g.loader=y!==0?m(h,f,ptr(y)):null,g})}finally{De.dealloc(p)}});return u}constructor(e){this.handle=e}has(e){return De.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return De.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=De.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{De.dealloc(e)}}};function vs(t){De===null&&(De=vf(t),bs=bf(De,t.vm))}function vf(t){let e=Xt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),u=d.add(o),f=u.add(i),{getDeclaredMethods:p,getDeclaredFields:m}=t.javaLangClass(),h=t.javaLangReflectMethod(),g=t.javaLangReflectField(),y=f;[n!==null?n:NULL,p,m,h.getName,h.getModifiers,g.getName,g.getModifiers].forEach(M=>{y=y.writePointer(M).add(r)});let b=f.add(s),{vm:w}=t;if(e.flavor==="art"){let M;if(n!==null)M=[0,0,0,0];else{let C=oo(w).offset;M=[C.ifields,C.methods,C.sfields,C.copiedMethodsOffset]}let P=Me(w),E=Fn(w),I=b;[1,...M,P.size,P.offset.accessFlags,E.size,E.offset.accessFlags,4294967295].forEach(C=>{I=I.writeUInt(C).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((C,N)=>{C===void 0&&(C=NULL),I=I.writePointer(C).add(r)})}let S=new CModule(gf,{lock:d,models:u,java_api:f,art_api:b}),x={exceptions:"propagate"},L={exceptions:"propagate",scheduling:"exclusive"};return{handle:S,new:new NativeFunction(S.model_new,"pointer",["pointer","pointer","pointer"],x),has:new NativeFunction(S.model_has,"bool",["pointer","pointer"],L),find:new NativeFunction(S.model_find,"pointer",["pointer","pointer"],L),list:new NativeFunction(S.model_list,"pointer",["pointer"],L),enumerateMethodsArt:new NativeFunction(S.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],x),enumerateMethodsJvm:new NativeFunction(S.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],x),dealloc:new NativeFunction(S.dealloc,"void",["pointer"],L)}}function bf(t,e){let n=Xt();if(n.flavor!=="art")return wf;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return $e(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function wf(t,e,n){return n(NULL)}function Nt(t){return t?1:0}var en=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var tn=1,So=256,ws=65536,Ef=305419896,Es=32,Ss=12,Ts=8,Is=8,As=4,Ls=4,Cs=12,Sf=0,Tf=1,If=2,Af=3,Lf=4,Cf=5,kf=6,Nf=4096,xf=4097,Mf=4099,Pf=8192,Rf=8193,Of=8194,Ff=8195,jf=8196,$f=8198,Df=24,Vf=28,Bf=2,Uf=24,ks=v.from([3,0,7,14,0]),wo="Ldalvik/annotation/Throws;",zf=v.from([0]);function Gf(t){let e=new To,n=Object.assign({},t);return e.addClass(n),e.build()}var To=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Zf(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:u,strings:f}=e,p=0,m=0,h=8,g=12,y=20,b=112;p+=b;let w=p,S=f.length*Ls;p+=S;let x=p,L=u.length*As;p+=L;let M=p,P=s.length*Ss;p+=P;let E=p,I=o.length*Ts;p+=I;let C=p,N=i.length*Is;p+=N;let T=p,j=n.length*Es;p+=j;let $=p,V=c.map(O=>{let U=p;return O.offset=U,p+=4+O.items.length*4,U}),B=n.reduce((O,U)=>(U.classData.constructorMethods.forEach(X=>{let[,te,ne]=X;(te&So)===0&&ne>=0&&(X.push(p),O.push({offset:p,superConstructor:ne}),p+=Uf)}),O),[]);a.forEach(O=>{O.offset=p,p+=16+O.methods.length*8});let G=r.map(O=>{p=Eo(p,4);let U=p;return O.offset=U,p+=4+2*O.types.length,U}),J=l.map(O=>{p=Eo(p,4);let U=p;return O.offset=U,p+=4+2*O.types.length,U}),se=[],H=f.map(O=>{let U=p,z=v.from(Pe(O.length)),X=v.from(O,"utf8"),te=v.concat([z,X,zf]);return se.push(te),p+=te.length,U}),le=B.map(O=>{let U=p;return p+=ks.length,U}),K=d.map(O=>{let U=Hf(O);return O.offset=p,p+=U.length,U}),oe=n.map((O,U)=>{O.classData.offset=p;let z=Jf(O);return p+=z.length,z}),ue=0,ve=0;p=Eo(p,4);let W=p,fe=r.length+l.length,he=4+(o.length>0?1:0)+2+c.length+B.length+a.length+(fe>0?1:0)+1+le.length+d.length+n.length+1,Ge=4+he*Cs;p+=Ge;let Te=p-$,be=p,F=v.alloc(be);F.write(`dex
035`),F.writeUInt32LE(be,32),F.writeUInt32LE(b,36),F.writeUInt32LE(Ef,40),F.writeUInt32LE(ue,44),F.writeUInt32LE(ve,48),F.writeUInt32LE(W,52),F.writeUInt32LE(f.length,56),F.writeUInt32LE(w,60),F.writeUInt32LE(u.length,64),F.writeUInt32LE(x,68),F.writeUInt32LE(s.length,72),F.writeUInt32LE(M,76),F.writeUInt32LE(o.length,80),F.writeUInt32LE(o.length>0?E:0,84),F.writeUInt32LE(i.length,88),F.writeUInt32LE(C,92),F.writeUInt32LE(n.length,96),F.writeUInt32LE(T,100),F.writeUInt32LE(Te,104),F.writeUInt32LE($,108),H.forEach((O,U)=>{F.writeUInt32LE(O,w+U*Ls)}),u.forEach((O,U)=>{F.writeUInt32LE(O,x+U*As)}),s.forEach((O,U)=>{let[z,X,te]=O,ne=M+U*Ss;F.writeUInt32LE(z,ne),F.writeUInt32LE(X,ne+4),F.writeUInt32LE(te!==null?te.offset:0,ne+8)}),o.forEach((O,U)=>{let[z,X,te]=O,ne=E+U*Ts;F.writeUInt16LE(z,ne),F.writeUInt16LE(X,ne+2),F.writeUInt32LE(te,ne+4)}),i.forEach((O,U)=>{let[z,X,te]=O,ne=C+U*Is;F.writeUInt16LE(z,ne),F.writeUInt16LE(X,ne+2),F.writeUInt32LE(te,ne+4)}),n.forEach((O,U)=>{let{interfaces:z,annotationsDirectory:X}=O,te=z!==null?z.offset:0,ne=X!==null?X.offset:0,Je=0,ge=T+U*Es;F.writeUInt32LE(O.index,ge),F.writeUInt32LE(O.accessFlags,ge+4),F.writeUInt32LE(O.superClassIndex,ge+8),F.writeUInt32LE(te,ge+12),F.writeUInt32LE(O.sourceFileIndex,ge+16),F.writeUInt32LE(ne,ge+20),F.writeUInt32LE(O.classData.offset,ge+24),F.writeUInt32LE(Je,ge+28)}),c.forEach((O,U)=>{let{items:z}=O,X=V[U];F.writeUInt32LE(z.length,X),z.forEach((te,ne)=>{F.writeUInt32LE(te.offset,X+4+ne*4)})}),B.forEach((O,U)=>{let{offset:z,superConstructor:X}=O,te=1,ne=1,Je=1,ge=0,et=4;F.writeUInt16LE(te,z),F.writeUInt16LE(ne,z+2),F.writeUInt16LE(Je,z+4),F.writeUInt16LE(ge,z+6),F.writeUInt32LE(le[U],z+8),F.writeUInt32LE(et,z+12),F.writeUInt16LE(4208,z+16),F.writeUInt16LE(X,z+18),F.writeUInt16LE(0,z+20),F.writeUInt16LE(14,z+22)}),a.forEach(O=>{let U=O.offset,z=0,X=0,te=O.methods.length,ne=0;F.writeUInt32LE(z,U),F.writeUInt32LE(X,U+4),F.writeUInt32LE(te,U+8),F.writeUInt32LE(ne,U+12),O.methods.forEach((Je,ge)=>{let et=U+16+ge*8,[yn,we]=Je;F.writeUInt32LE(yn,et),F.writeUInt32LE(we.offset,et+4)})}),r.forEach((O,U)=>{let z=G[U];F.writeUInt32LE(O.types.length,z),O.types.forEach((X,te)=>{F.writeUInt16LE(X,z+4+te*2)})}),l.forEach((O,U)=>{let z=J[U];F.writeUInt32LE(O.types.length,z),O.types.forEach((X,te)=>{F.writeUInt16LE(X,z+4+te*2)})}),se.forEach((O,U)=>{O.copy(F,H[U])}),le.forEach(O=>{ks.copy(F,O)}),K.forEach((O,U)=>{O.copy(F,d[U].offset)}),oe.forEach((O,U)=>{O.copy(F,n[U].classData.offset)}),F.writeUInt32LE(he,W);let Y=[[Sf,1,m],[Tf,f.length,w],[If,u.length,x],[Af,s.length,M]];o.length>0&&Y.push([Lf,o.length,E]),Y.push([Cf,i.length,C]),Y.push([kf,n.length,T]),c.forEach((O,U)=>{Y.push([Mf,O.items.length,V[U]])}),B.forEach(O=>{Y.push([Rf,1,O.offset])}),a.forEach(O=>{Y.push([$f,1,O.offset])}),fe>0&&Y.push([xf,fe,G.concat(J)[0]]),Y.push([Of,f.length,H[0]]),le.forEach(O=>{Y.push([Ff,1,O])}),d.forEach(O=>{Y.push([jf,1,O.offset])}),n.forEach(O=>{Y.push([Pf,1,O.classData.offset])}),Y.push([Nf,1,W]),Y.forEach((O,U)=>{let[z,X,te]=O,ne=W+4+U*Cs;F.writeUInt16LE(z,ne),F.writeUInt32LE(X,ne+4),F.writeUInt32LE(te,ne+8)});let Re=new Checksum("sha1");return Re.update(F.slice(g+y)),v.from(Re.getDigest()).copy(F,g),F.writeUInt32LE(Xf(F,g),h),F}};function Jf(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return v.from([0].concat(Pe(e.length)).concat(Pe(n.length)).concat(Pe(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Pe(s)).concat(Pe(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Pe(s)).concat(Pe(l)).concat(Pe(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Pe(s)).concat(Pe(l)).concat([0]),[])))}function Hf(t){let{thrownTypes:e}=t;return v.from([Bf].concat(Pe(t.type)).concat([1]).concat(Pe(t.value)).concat([Vf,e.length]).concat(e.reduce((n,r)=>(n.push(Df,r),n),[])))}function Zf(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(N=>{let{name:T,superClass:j,sourceFileName:$}=N;e.add("this"),e.add(T),n.add(T),e.add(j),n.add(j),e.add($),N.interfaces.forEach(V=>{e.add(V),n.add(V)}),N.fields.forEach(V=>{let[B,G]=V;e.add(B),e.add(G),n.add(G),o.push([N.name,G,B])}),N.methods.some(([V])=>V==="<init>")||(N.methods.unshift(["<init>","V",[]]),l.add(T)),N.methods.forEach(V=>{let[B,G,J,se=[],H]=V;e.add(B);let le=c(G,J),K=null;if(se.length>0){let oe=se.slice();oe.sort(),K=oe.join("|");let ue=s[K];ue===void 0&&(ue={id:K,types:oe},s[K]=ue),e.add(wo),n.add(wo),se.forEach(ve=>{e.add(ve),n.add(ve)}),e.add("value")}if(i.push([N.name,le,B,K,H]),B==="<init>"){a.add(T+"|"+le);let oe=j+"|"+le;l.has(T)&&!a.has(oe)&&(i.push([j,le,B,null,0]),a.add(oe))}})});function c(N,T){let j=[N].concat(T),$=j.join("|");if(r[$]!==void 0)return $;e.add(N),n.add(N),T.forEach(B=>{e.add(B),n.add(B)});let V=j.map(Qf).join("");return e.add(V),r[$]=[$,V,N,T],$}let d=Array.from(e);d.sort();let u=d.reduce((N,T,j)=>(N[T]=j,N),{}),f=Array.from(n).map(N=>u[N]);f.sort(Ns);let p=f.reduce((N,T,j)=>(N[d[T]]=j,N),{}),m=Object.keys(r).map(N=>r[N]);m.sort(qf);let h={},g=m.map(N=>{let[,T,j,$]=N,V;if($.length>0){let B=$.join("|");V=h[B],V===void 0&&(V={types:$.map(G=>p[G]),offset:-1},h[B]=V)}else V=null;return[u[T],p[j],V]}),y=m.reduce((N,T,j)=>{let[$]=T;return N[$]=j,N},{}),b=Object.keys(h).map(N=>h[N]),w=o.map(N=>{let[T,j,$]=N;return[p[T],p[j],u[$]]});w.sort(Kf);let S=i.map(N=>{let[T,j,$,V,B]=N;return[p[T],y[j],u[$],V,B]});S.sort(Yf);let x=Object.keys(s).map(N=>s[N]).map(N=>({id:N.id,type:p[wo],value:u.value,thrownTypes:N.types.map(T=>p[T]),offset:-1})),L=x.map(N=>({id:N.id,items:[N],offset:-1})),M=L.reduce((N,T,j)=>(N[T.id]=j,N),{}),P={},E=[],I=t.map(N=>{let T=p[N.name],j=tn,$=p[N.superClass],V,B=N.interfaces.map(W=>p[W]);if(B.length>0){B.sort(Ns);let W=B.join("|");V=P[W],V===void 0&&(V={types:B,offset:-1},P[W]=V)}else V=null;let G=u[N.sourceFileName],J=S.reduce((W,fe,he)=>{let[Ge,Te,be,F,Y]=fe;return Ge===T&&W.push([he,be,F,Te,Y]),W},[]),se=null,H=J.filter(([,,W])=>W!==null).map(([W,,fe])=>[W,L[M[fe]]]);H.length>0&&(se={methods:H,offset:-1},E.push(se));let le=w.reduce((W,fe,he)=>{let[Ge]=fe;return Ge===T&&W.push([he>0?1:0,tn]),W},[]),K=u["<init>"],oe=J.filter(([,W])=>W===K).map(([W,,,fe])=>{if(l.has(N.name)){let he=-1,Ge=S.length;for(let Te=0;Te!==Ge;Te++){let[be,F,Y]=S[Te];if(be===$&&Y===K&&F===fe){he=Te;break}}return[W,tn|ws,he]}else return[W,tn|ws|So,-1]}),ue=Wf(J.filter(([,W])=>W!==K).map(([W,,,,fe])=>[W,fe|tn|So]));return{index:T,accessFlags:j,superClassIndex:$,interfaces:V,sourceFileIndex:G,annotationsDirectory:se,classData:{instanceFields:le,constructorMethods:oe,virtualMethods:ue,offset:-1}}}),C=Object.keys(P).map(N=>P[N]);return{classes:I,interfaces:C,fields:w,methods:S,protos:g,parameters:b,annotationDirectories:E,annotationSets:L,throwsAnnotations:x,types:f,strings:d}}function Wf(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Ns(t,e){return t-e}function qf(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Kf(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Yf(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Qf(t){let e=t[0];return e==="L"||e==="["?"L":t}function Pe(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Eo(t,e){let n=t%e;return n===0?t:t+e-n}function Xf(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var xs=Gf;var eh=1,Io=null,Ms=null;function Ps(t){Io=t}function Ao(t,e,n){let r=xt(t);return r===null&&(t.indexOf("[")===0?r=Lo(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=nh(t,e,n))),Object.assign({className:t},r)}var Rs={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ve,toJni:Ve,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ve,toJni:Ve,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ve,toJni:Ve,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ve,toJni:Ve,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ve,toJni:Ve,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ve,toJni:Ve,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},th=new Set(Object.values(Rs).map(t=>t.name));function xt(t){let e=Rs[t];return e!==void 0?e:null}function nh(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=rh(n):o=oh(t,e,n),r[t]=o),o}function rh(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function oh(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:wt(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,u){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),u)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var ih=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=sh("["+e,n),t),{});function sh(t,e){let n=A.prototype,r=uh(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return dh(i,e)},fromJni(i,s,l){return lh(i,o,s,l)},toJni(i,s){return ch(i,o,s)}}}function Lo(t,e,n){let r=ih[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Ao(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");th.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(u){return i.isCompatible(u)})},fromJni(d,u,f){if(d.isNull())return null;let p=[],m=u.getArrayLength(d);for(let h=0;h!==m;h++){let g=u.getObjectArrayElement(d,h);try{p.push(i.fromJni(g,u))}finally{u.deleteLocalRef(g)}}try{p.$w=n.cast(d,n.use(c),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),p.$w=n.cast(d,n.use(c),f)}return p.$dispose=ah,p},toJni(d,u){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let p=d.length,h=n.use(o).$borrowClassHandle(u);try{let g=u.newObjectArray(p,h.value,NULL);u.throwIfExceptionPending();for(let y=0;y!==p;y++){let b=i.toJni(d[y],u);try{u.setObjectArrayElement(g,y,b)}finally{i.type==="pointer"&&u.getObjectRefType(b)===eh&&u.deleteLocalRef(b)}u.throwIfExceptionPending()}return g}finally{h.unref(u)}}}}function ah(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function lh(t,e,n,r){if(t.isNull())return null;let o=xt(e.typeName),i=n.getArrayLength(t);return new Vn(t,e,o,i,n,r)}function ch(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=xt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let u=0;u!==o;u++)a(d.add(u*l),c(t[u]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function dh(t,e){if(t===null)return!0;if(t instanceof Vn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=xt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Vn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Ms)}Ms={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Vn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Vn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Io.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Io.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function wt(t){return"L"+t.replace(/\./g,"/")+";"}function uh(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ve(t){return t}var ph=4,{ensureClassInitialized:Os,makeMethodMangler:Bs}=$n,fh=8,No=1,rn=2,st=3,Co=1,xo=2,Bn=1,Us=2,Fs=Symbol("PENDING_USE"),js="/data/local/tmp",{getCurrentThreadId:zn,pointerSize:nn}=Process,Le={state:"empty",factories:[],loaders:null,Integer:null},ee=null,de=null,zs=null,Gs=null,Js=null,Hs=null,Zs=null,$s=null,ko=null,Pt=new Map,ut=class t{static _initialize(e,n){ee=e,de=n,zs=n.flavor==="art",n.flavor==="jvm"&&(Os=hs,Bs=_s)}static _disposeAll(e){Le.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Ph(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Ro(i,e),i}constructor(){this.cacheDir=js,this.codeCacheDir=js+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new en(10,mh),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Le.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),uo(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Le.state==="ready"&&this===Le.factories[0]&&Ro(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=ee.getEnv(),{_loader:s}=this,l=s!==null?gh(e,s,i):_h(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Fs;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Fs),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=hh(),i=Object.create(Fo.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Os(r,a),i.$l=bt.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=ee.getEnv();return e.$clone(n)}cast(e,n,r){let o=ee.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Bn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Bn,r,!1);return i.$r=Script.bindWeak(i,ee.makeHandleDestructor(e)),i}array(e,n){let r=ee.getEnv(),o=xt(e);o!==null&&(e=o.name);let i=Lo("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=ee.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],u=[],f={name:wt(l),sourceFileName:Oh(l),superClass:wt(c.$n),interfaces:a.map(E=>wt(E.$n)),fields:d,methods:u},p=a.slice();a.forEach(E=>{Array.prototype.slice.call(E.class.getInterfaces()).forEach(I=>{let C=this.cast(I,o).getCanonicalName();p.push(this.use(C))})});let m=e.fields||{};Object.getOwnPropertyNames(m).forEach(E=>{let I=this._getType(m[E]);d.push([E,I.name])});let h={},g={};p.forEach(E=>{let I=E.$borrowClassHandle(n);r.push(I);let C=I.value;E.$ownMembers.filter(N=>E[N].overloads!==void 0).forEach(N=>{let T=E[N],j=T.overloads,$=j.map(V=>Ds(N,V.returnType,V.argumentTypes));h[N]=[T,$,C],j.forEach((V,B)=>{let G=$[B];g[G]=[V,C]})})});let y=e.methods||{},w=Object.keys(y).reduce((E,I)=>{let C=y[I],N=I==="$init"?"<init>":I;return C instanceof Array?E.push(...C.map(T=>[N,T])):E.push([N,C]),E},[]),S=[];w.forEach(([E,I])=>{let C=st,N,T,j=[],$;if(typeof I=="function"){let J=h[E];if(J!==void 0&&Array.isArray(J)){let[se,H,le]=J;if(H.length>1)throw new Error(`More than one overload matching '${E}': signature must be specified`);delete g[H[0]];let K=se.overloads[0];C=K.type,N=K.returnType,T=K.argumentTypes,$=I;let oe=n.toReflectedMethod(le,K.handle,0),ue=s(n.handle,oe,i.getGenericExceptionTypes);j=Oo(n,ue).map(wt),n.deleteLocalRef(ue),n.deleteLocalRef(oe)}else N=this._getType("void"),T=[],$=I}else{if(I.isStatic&&(C=rn),N=this._getType(I.returnType||"void"),T=(I.argumentTypes||[]).map(H=>this._getType(H)),$=I.implementation,typeof $!="function")throw new Error("Expected a function implementation for method: "+E);let J=Ds(E,N,T),se=g[J];if(se!==void 0){let[H,le]=se;delete g[J],C=H.type,N=H.returnType,T=H.argumentTypes;let K=n.toReflectedMethod(le,H.handle,0),oe=s(n.handle,K,i.getGenericExceptionTypes);j=Oo(n,oe).map(wt),n.deleteLocalRef(oe),n.deleteLocalRef(K)}}let V=N.name,B=T.map(J=>J.name),G="("+B.join("")+")"+V;u.push([E,V,B,j,C===rn?fh:0]),S.push([E,G,C,N,T,$])});let x=Object.keys(g);if(x.length>0)throw new Error("Missing implementation for: "+x.join(", "));let L=Un.fromBuffer(xs(f),this);try{L.load()}finally{L.file.delete()}let M=this.use(e.name),P=w.length;if(P>0){let E=3*nn,I=Memory.alloc(P*E),C=[],N=[];S.forEach(([$,V,B,G,J,se],H)=>{let le=Memory.allocUtf8String($),K=Memory.allocUtf8String(V),oe=Ws($,M,B,G,J,se);I.add(H*E).writePointer(le),I.add(H*E+nn).writePointer(K),I.add(H*E+2*nn).writePointer(oe),N.push(le,K),C.push(oe)});let T=M.$borrowClassHandle(n);r.push(T);let j=T.value;n.registerNatives(j,I,P),n.throwIfExceptionPending(),M.$nativeMethods=C}return M}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=ee.getEnv(),{flavor:o}=de;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=de["art::gc::Heap::VisitObjects"]===void 0;if(i&&de["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);$e(ee,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=de,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((y,b,w,S)=>(w.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let u=Memory.alloc(8);u.writeS64(c);let f=Memory.alloc(ph),p=Memory.alloc(nn);i.getObjectsWithTags(1,u,f,p,NULL);let m=f.readS32(),h=p.readPointer(),g=[];for(let y=0;y!==m;y++)g.push(h.add(y*nn).readPointer());i.deallocate(h);try{for(let y of g){let b=this.cast(y,o);if(r.onMatch(b)==="stop")break}r.onComplete()}finally{g.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Kt.$new(r,ee),l,a=i.$borrowClassHandle(n);try{let f=de["art::JavaVMExt::DecodeGlobal"](de.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(n)}let c=0,d=qt.$new();de["art::gc::Heap::GetInstances"](de.artHeap,s,l,c,d);let u=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of u){let p=this.cast(f,i);if(o.onMatch(p)==="stop")break}o.onComplete()}finally{u.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=de["art::JavaVMExt::AddGlobalRef"],a=de.vm,c,d=i.$borrowClassHandle(n);try{c=de["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let u=go(c,f=>{s.push(l(a,r,f))});de["art::gc::Heap::VisitObjects"](de.artHeap,u,NULL);try{for(let f of s){let p=this.cast(f,i);if(o.onMatch(p)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(de.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let u=Memory.alloc(Process.pageSize);Memory.patchCode(u,16,f=>{let p=new X86Writer(f,{pc:u});p.putMovRegRegOffsetPtr("eax","esp",4),p.putMovRegRegOffsetPtr("edx","esp",8),p.putJmpAddress(a),p.flush()}),d=new NativeFunction(u,"pointer",["pointer","pointer"]),d._thunk=u}return de.addLocalReference=d,ee.perform(u=>{i(this,u)}),"stop"},onError(a){},onComplete(){de.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=$n,c=l.handle.add(a).readPointer(),d,u=o.$borrowClassHandle(l);try{d=de.dvmDecodeIndirectRef(c,u.value)}finally{u.unref(l)}let f=d.toMatchPattern(),p=de.dvmHeapSourceGetBase(),h=de.dvmHeapSourceGetLimit().sub(p).toInt32();Memory.scan(p,h,f,{onMatch:(g,y)=>{de.dvmIsValidObject(g)&&ee.perform(b=>{let w=b.handle.add(a).readPointer(),S,x=de.addLocalReference(w,g);try{S=s.cast(x,o)}finally{b.deleteLocalRef(x)}if(r.onMatch(S)==="stop")return"stop"})},onError(g){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Un(e,null,this)}_getType(e,n=!0){return Ao(e,n,this)}};function hh(){return function(t,e,n,r){return Fo.call(this,t,e,n,r)}}function Fo(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,ee.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Gs)}Gs={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Fo.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=ee.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=ee.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:ee.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=ee.getEnv(),e=this.$s.$C;return new e(this.$h,Us,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=ee.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=yh(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return ee.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=ee.getEnv(),o=this.$borrowClassHandle(r);try{n=vh(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new jo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=ee.getEnv(),l=this.$borrowClassHandle(s);try{n=bh(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function jo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}jo.prototype.ref=function(){return this.refs++,this};jo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function mh(t,e){t.unref(e)}function _h(t){let e=t.replace(/\./g,"/");return function(n){let r=zn();Ks(r);try{return n.findClass(e)}finally{Ys(r)}}}function gh(t,e,n){return ko===null&&($s=n.vaMethod("pointer",["pointer"]),ko=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=zn();Ks(i);try{let s=$s(r.handle,e.$h,ko,o);return r.throwIfExceptionPending(),s}finally{Ys(i),r.deleteLocalRef(o)}}}function yh(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function vh(t,e,n){let{$n:r,$f:o}=e,i=Rh(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],u=[],f=o._getType(r,!1),p=o._getType("void",!1),m=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(m);if(h!==0)for(let g=0;g!==h;g++){let y,b,w=n.getObjectArrayElement(m,g);try{y=n.fromReflectedMethod(w),b=a(n.handle,w,l.getGenericParameterTypes)}finally{n.deleteLocalRef(w)}let S;try{S=Oo(n,b).map(x=>o._getType(x))}finally{n.deleteLocalRef(b)}d.push(Mt(i,e,No,y,f,S,n)),u.push(Mt(i,e,st,y,p,S,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),b=n.getMethodId(y,"<init>","()V");d.push(Mt(i,e,No,b,f,[],n)),u.push(Mt(i,e,st,b,p,[],n))}}finally{n.deleteLocalRef(m)}if(u.length===0)throw new Error("no supported overloads");return{allocAndInit:Mo(d),initOnly:Mo(u)}}function bh(t,e,n,r,o){return e.startsWith("m")?wh(t,e,n,r,o):Nh(t,e,n,r,o)}function wh(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let p=f[0]==="s"?rn:st,m=ptr(f.substr(1)),h,g=[],y=o.toReflectedMethod(n,m,p===rn?1:0);try{let b=!!c(o.handle,y,l.isVarArgs),w=a(o.handle,y,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(w))}finally{o.deleteLocalRef(w)}let S=a(o.handle,y,l.getParameterTypes);try{let x=o.getArrayLength(S);for(let L=0;L!==x;L++){let M=o.getObjectArrayElement(S,L),P;try{P=b&&L===x-1?o.getArrayTypeName(M):o.getTypeName(M)}finally{o.deleteLocalRef(M)}let E=i._getType(P);g.push(E)}}finally{o.deleteLocalRef(S)}}catch{return null}finally{o.deleteLocalRef(y)}return Mt(t,r,p,m,h,g,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Lh(d);let u=Mo(d);return function(f){return u}}function Mo(t){let e=Eh();return Object.setPrototypeOf(e,Js),e._o=t,e}function Eh(){let t=function(){return t.invoke(this,arguments)};return t}Js=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Po(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Et(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Et(this),this._o[0].implementation},set(t){Et(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Et(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Et(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Et(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Et(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===st&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Po(this.methodName,this.overloads,"argument types do not match any of:")}}});function Ds(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Et(t){let e=t._o;e.length>1&&Po(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Po(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function Mt(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=ee.getEnv());let d,u;return n===st?(d=s.vaMethod(a,c,l),u=s.nonvirtualVaMethod(a,c,l)):n===rn?(d=s.staticVaMethod(a,c,l),u=d):(d=s.constructor(c,l),u=d),Sh([t,e,n,r,o,i,d,u])}function Sh(t){let e=Th();return Object.setPrototypeOf(e,Hs),e._p=t,e}function Th(){let t=function(){return t.invoke(this,arguments)};return t}Hs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===No)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(ee),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,u=Ws(i,s,l,c,d,t,this),f=Bs(a);u._m=f,this._r=u,f.replace(u,l===st,d,ee,de),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return Mt(...e,null,t)}},invoke:{value(t,e){let n=ee.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===st,c=e.length,d=2+c;n.pushLocalFrame(d);let u=null;try{let f;a?f=t.$getHandle():(u=t.$borrowClassHandle(n),f=u.value);let p,m=t.$t;l===void 0?p=r[3]:(p=l._m.resolveTarget(t,a,n,de),zs&&l._c.has(zn())&&(m=Us));let h=[n.handle,f,p];for(let b=0;b!==c;b++)h.push(s[b].toJni(e[b],n));let g;m===Bn?g=r[6]:(g=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=g.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{u!==null&&u.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Ws(t,e,n,r,o,i,s=null){let l=new Set,a=Ih([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function Ih(t){return function(){return Ah(arguments,t)}}function Ah(t,e){let n=new A(t[0],ee),[r,o,i,s,l,a,c,d]=e,u=[],f;if(i===st){let h=o.$C;f=new h(t[1],Bn,n,!1)}else f=o;let p=zn();n.pushLocalFrame(3);let m=!0;ee.link(p,n);try{d.add(p);let h;c===null||!Pt.has(p)?h=a:h=c;let g=[],y=t.length-2;for(let S=0;S!==y;S++){let L=l[S].fromJni(t[2+S],n,!1);g.push(L),u.push(L)}let b=h.apply(f,g);if(!s.isCompatible(b))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let w=s.toJni(b,n);return s.type==="pointer"&&(w=n.popLocalFrame(w),m=!1,u.push(b)),w}catch(h){let g=h.$h;return g!==void 0?n.throw(g):Script.nextTick(()=>{throw h}),s.defaultValue}finally{ee.unlink(p),m&&n.popLocalFrame(NULL),d.delete(p),u.forEach(h=>{if(h===null)return;let g=h.$dispose;g!==void 0&&g.call(h)})}}function Lh(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Ch([e,n]))}function Ch(t){let e=kh();return Object.setPrototypeOf(e,Zs),e._p=t,e}function kh(){return function(){return this}}Zs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function Nh(t,e,n,r,o){let i=e[2]==="s"?Co:xo,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Co?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let u,f,p=d.type;return i===Co?(u=o.getStaticField(p),f=o.setStaticField(p)):(u=o.getField(p),f=o.setField(p)),xh([i,d,s,u,f])}function xh(t){return function(e){return new qs([e].concat(t))}}function qs(t){this._p=t}Object.defineProperties(qs.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=ee.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===xo){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=ee.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===xo){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Un=class t{static fromBuffer(e,n){let r=Vs(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Mh(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),ee.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Vs(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Vs(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Mh(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Ph(){switch(Le.state){case"empty":{Le.state="pending";let t=Le.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Le.loaders=e.$new(),Le.Integer=n;let r=t.loader;return r!==null&&Ro(t,r),Le.state="ready",Le}case"pending":do Thread.sleep(.05);while(Le.state==="pending");return Le;case"ready":return Le}}function Ro(t,e){let{factories:n,loaders:r,Integer:o}=Le,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Ks(t){let e=Pt.get(t);e===void 0&&(e=0),e++,Pt.set(t,e)}function Ys(t){let e=Pt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?Pt.delete(t):Pt.set(t,e)}function Rh(t){return t.slice(t.lastIndexOf(".")+1)}function Oo(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Oh(t){let e=t.split(".");return e[e.length-1]+".java"}var Fh=4,Qs=Process.pointerSize,$o=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=ut,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Xt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Ye(e);return this.vm=n,Ps(n),ut._initialize(n,e),this.classFactory=new ut,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{ut._disposeAll(n),A.dispose(n)}),Script.nextTick(()=>{Ye.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Yt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();Ae("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Fh),l=Memory.alloc(Qs);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let u=0;u!==a;u++)d.push(c.add(u*Qs).readPointer());o.deallocate(c);try{for(let u of d){let f=i.getClassName(u);e.onMatch(f,u)}e.onComplete()}finally{d.forEach(u=>{i.deleteLocalRef(u)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;$e(n,o,l=>{let a=ao(c=>{let d=i(s,l,c);try{let u=o.getClassName(d);e.onMatch(u,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;$e(r,i,u=>{let f=lo(p=>(a.push(c(d,u,p)),!0));so(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(u=>{let f=n.cast(u,l);e.onMatch(f)})}finally{a.forEach(u=>{i.deleteGlobalRef(u)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),u=a*i;for(let f=0;f<u;f+=i){let m=d.add(f).add(4).readPointer();if(m.isNull()||m.equals(r))continue;let g=m.add(24).readPointer().readUtf8String();if(g.startsWith("L")){let y=g.substring(1,g.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return bt.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Xs(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Xs(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(p,m){return i||(i=!0,ea(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[u])=>u-d).map(([d,u])=>u)[0];c.implementation=function(...d){let u=c.call(this,...d);return!i&&s==="early"&&(i=!0,ea(e,u),o._performPendingVmOps()),u}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return co(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return ho(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return mo(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return fo(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Xs(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function ea(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var Do=new $o;Script.bindWeak(Do,()=>{Do._dispose()});var _=Do;function Gn(t,e){try{let r=t[e];if(r!=null){let o=r.value===void 0?r:r.value;return Number(o)}}catch{}let n=t.getClass().getField(e);return n.setAccessible(!0),Number(n.get(t))}function ta(t,e){try{let n=t.getDisplayId();return n<=0?(e("activity_view_display_unavailable reason=virtual_display_null"),-1):(e(`activity_view_display_resolved display_id=${n}`),n)}catch(n){return e(`activity_view_display_resolve_failed error=${n}`),-1}}function na(t){let e=new Map;try{let n=_.use("android.app.ActivityManager"),o=n.getService.overload().call(n).getAllStackInfos();if(o===null)return e;let i=Number(o.size());for(let s=0;s<i;s+=1){let l=o.get(s);e.set(Gn(l,"stackId"),Gn(l,"displayId"))}}catch(n){t(`stack_display_query_failed error=${n}`)}return e}function ra(t){return Gn(t,"stackId")}function oa(t){try{return Gn(t,"displayId")}catch{return-1}}function ia(t,e,n,r){if(n<=0)throw new Error(`Invalid virtual display id: ${n}`);let o=t.getDisplayId();if(o!==n)throw new Error(`ActivityView display changed: expected=${n} actual=${o}`);t.startActivity(e),r(`target_start_dispatched display_id=${n}`)}var sa="lingfans_activityview_overlay",aa="target_component",jh="com.lingfans.activityview.action.STOP_TARGET",$h="target_package",Dh=["com.zzh.superlingfans","com.android.systemui"];function re(t){return`${t.packageName}/${t.activityName}`}function la(t){let n=_.use("android.content.Intent").$new();return n.setClassName(t.packageName,t.activityName),n.addFlags(268435456),n.addFlags(134217728),n.addFlags(32768),n}function Jn(t,e){let n=_.use("android.content.Intent"),r=_.use("java.util.ArrayList"),o=_.use("android.content.pm.ResolveInfo"),i=t.getPackageManager(),s=n.$new("android.intent.action.MAIN");s.addCategory("android.intent.category.LAUNCHER");let l=_.cast(i.queryIntentActivities(s,0),r),a=new Set([...Dh,"com.sgmw.lingos.launcher","android","com.topjohnwu.magisk","org.lsposed.manager"]),c=new Map,d=Number(r.size.overload().call(l));for(let f=0;f<d;f+=1){let p=_.cast(r.get.overload("int").call(l,f),o),m=p.activityInfo.value;if(m===null)continue;let h=String(m.packageName.value),g=String(m.name.value);if(a.has(h))continue;let y=p.loadLabel(i),w={label:y===null?h:String(y),packageName:h,activityName:g};c.set(re(w),w)}let u=Array.from(c.values());return u.sort((f,p)=>f.label.localeCompare(p.label,"zh-CN")),e(`launch_targets_loaded count=${u.length}`),u}function ca(t,e,n){let r=t.getSharedPreferences(sa,0),o=String(r.getString(aa,"")),i=e.find(s=>re(s)===o)||null;return n(`target_restore saved=${o||"none"} available=${i!==null}`),i}function da(t,e,n){t.getSharedPreferences(sa,0).edit().putString(aa,re(e)).apply(),n(`target_persisted component=${re(e)} label=${e.label}`)}function on(t,e,n,r){try{let o=_.use("android.app.ActivityManager"),i=_.use("java.util.ArrayList"),s=_.use("android.app.ActivityManager$RunningTaskInfo"),l=_.cast(t.getSystemService("activity"),o),a=o.getService.overload().call(o),c=_.cast(l.getRunningTasks(100),i),d=Number(i.size.overload().call(c)),u=0;for(let f=0;f<d;f+=1){let p=_.cast(i.get.overload("int").call(c,f),s),m=p.baseActivity.value,h=p.topActivity.value,g=m===null?"":String(m.getPackageName()),y=h===null?"":String(h.getPackageName());if(g!==e&&y!==e)continue;let b=Number(p.id.value),w=!!a.removeTask.overload("int").call(a,b);w&&(u+=1),r(`task_remove_result package=${e} task_id=${b} result=${w} reason=${n}`)}return r(`task_remove_complete package=${e} removed=${u} reason=${n}`),u}catch(o){return r(`task_remove_failed package=${e} reason=${n} error=${o}`),0}}function Vo(t,e,n,r){let o={expectedTaskIds:[],unexpectedTasks:[]};try{let i=_.use("android.app.ActivityManager"),s=_.use("java.util.ArrayList"),l=_.use("android.app.ActivityManager$RunningTaskInfo"),a=_.cast(t.getSystemService("activity"),i),c=_.cast(a.getRunningTasks(100),s),d=null,u=Number(s.size.overload().call(c));for(let f=0;f<u;f+=1){let p=_.cast(s.get.overload("int").call(c,f),l),m=p.baseActivity.value,h=p.topActivity.value,g=m===null?"":String(m.getPackageName()),y=h===null?"":String(h.getPackageName());if(g!==e&&y!==e)continue;let b=Number(p.id.value),w=oa(p),S=-1;w<=0&&(S=ra(p),d===null&&(d=na(r)),w=d.get(S)??w,w<=0&&S>0&&(w=n)),w===n?o.expectedTaskIds.push(b):o.unexpectedTasks.push({taskId:b,displayId:w,stackId:S})}}catch(i){r(`task_display_query_failed package=${e} expected_display=${n} error=${i}`)}return o}function Hn(t,e,n,r){if(t.length===0)return 0;try{let o=_.use("android.app.ActivityManager"),i=o.getService.overload().call(o),s=0;for(let l of t){let a=!!i.removeTask.overload("int").call(i,l);a&&(s+=1),r(`task_remove_result package=${e} task_id=${l} result=${a} reason=${n}`)}return s}catch(o){return r(`task_remove_ids_failed package=${e} reason=${n} error=${o}`),0}}function Bo(t,e,n){try{let r=_.use("android.app.ActivityManager"),o=_.use("java.util.ArrayList"),i=_.use("android.app.ActivityManager$RunningAppProcessInfo"),l=_.cast(t.getSystemService("activity"),r).getRunningAppProcesses();if(l===null)return n(`target_process_query_complete package=${e} pids=none`),[];let a=_.cast(l,o),c=Number(o.size.overload().call(a)),d=[];for(let u=0;u<c;u+=1){let f=_.cast(o.get.overload("int").call(a,u),i),p=String(f.processName.value);p!==e&&!p.startsWith(`${e}:`)||d.push(Number(f.pid.value))}return n(`target_process_query_complete package=${e} pids=${d.length===0?"none":d.join(",")}`),d}catch(r){return n(`target_process_query_failed package=${e} error=${r}`),[]}}function ua(t,e,n,r,o,i,s){let l=Date.now(),a=_.use("android.os.Handler"),c=_.use("android.os.Looper"),d=a.$new(c.getMainLooper()),f=_.registerClass({name:`com.lingfans.probe.AlertActivityTargetStopPoll${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){let p=new Set(Bo(t,e,i)),m=n.filter(h=>p.has(h));if(m.length===0){s(!1);return}if(Date.now()-l>=o){i(`target_stop_wait_timeout package=${e} remaining_pids=${m.join(",")}`),s(!0);return}d.postDelayed(f,r)}}}).$new();return d.postDelayed(f,r),[d,f]}function Uo(t,e,n,r){try{let i=_.use("android.content.Intent").$new(jh);i.putExtra($h,e),t.sendBroadcast(i),r(`target_stop_broadcast_sent package=${e} reason=${n}`)}catch(o){r(`target_stop_broadcast_failed package=${e} reason=${n} error=${o}`)}}var Rt=40,pt=40,zo=8,Go=1,pa=112,fa=36,ha=6;function ae(t,e){return Number(_.use("android.graphics.Color").parseColor(e))}function Be(t){let e=t.getResources().getConfiguration(),n=(Number(e.uiMode.value)&48)===32;return n?{night:n,surface:ae(t,"#F51B1E22"),surfaceOpaque:ae(t,"#1B1E22"),text:ae(t,"#F2F4F7"),secondaryText:ae(t,"#ADB5BD"),divider:ae(t,"#343A40"),pressed:ae(t,"#2A3036"),dangerPressed:ae(t,"#593C2025"),selected:ae(t,"#5AA6A8"),selectedFill:ae(t,"#263C5557"),spinner:ae(t,"#C3CAD1"),spinnerTrack:ae(t,"#3B424A"),handleSurface:ae(t,"#B31B1E22"),handleLine:ae(t,"#F2F4F7")}:{night:n,surface:ae(t,"#F5F7F8FA"),surfaceOpaque:ae(t,"#F7F8FA"),text:ae(t,"#1F2328"),secondaryText:ae(t,"#667085"),divider:ae(t,"#D9DEE5"),pressed:ae(t,"#E7EAEE"),dangerPressed:ae(t,"#24C33B45"),selected:ae(t,"#2F7477"),selectedFill:ae(t,"#142F7477"),spinner:ae(t,"#5D6872"),spinnerTrack:ae(t,"#D9DEE5"),handleSurface:ae(t,"#A6FFFFFF"),handleLine:ae(t,"#343A40")}}function ft(t,e,n){let o=_.use("android.graphics.drawable.GradientDrawable").$new();return o.setColor(t),o.setCornerRadius(e),n!==void 0&&o.setStroke.overload("int","int").call(o,1,n),o}function Jo(t){return ft(_.use("android.graphics.Color").TRANSPARENT.value,zo,t.divider)}function Ho(t){return ft(t.surfaceOpaque,zo,t.divider)}function sn(t){return ft(t.surfaceOpaque,zo,t.divider)}function Zo(t){return ft(t.selectedFill,6,t.selected)}function Wo(t){return ft(t.handleSurface,9,t.handleLine)}function qo(t){return ft(t.handleLine,3)}function He(t,e=!1,n=6){let o=_.use("android.graphics.drawable.StateListDrawable").$new();return o.addState(_.array("int",[16842919]),ft(e?t.dangerPressed:t.pressed,n)),o.addState(_.array("int",[]),ft(_.use("android.graphics.Color").TRANSPARENT.value,n)),o}function St(t,e,n,r,o){let i=_.use("android.graphics.Bitmap"),s=_.use("android.graphics.Bitmap$Config"),l=_.use("android.graphics.Canvas"),a=_.use("android.graphics.Paint"),c=_.use("android.graphics.Paint$Style"),d=_.use("android.graphics.Paint$Cap"),u=i.createBitmap(r,o,s.ARGB_8888.value),f=l.$new(u),p=r/2,m=o/2,h=Math.min(r,o),g=a.$new(3);if(g.setStyle(c.STROKE.value),g.setStrokeCap(d.ROUND.value),g.setColor(e),g.setStrokeWidth(Math.max(1.5,h*.075)),t==="close"){let y=h*.34;f.drawLine(p-y,m-y,p+y,m+y,g),f.drawLine(p+y,m-y,p-y,m+y,g)}else if(t==="handle")g.setStrokeWidth(Math.max(2,o*.25)),f.drawLine(p-r*.32,m,p+r*.32,m,g);else if(t==="resize"){g.setStrokeWidth(Math.max(1.5,h*.055));for(let y=0;y<3;y+=1){let b=h*(.17+y*.16);f.drawLine(p+h*.48-b,m+h*.48,p+h*.48,m+h*.48-b,g)}}else if(t==="spinner"){let y=_.use("android.graphics.RectF"),b=h*.12,w=y.$new(p-h/2+b,m-h/2+b,p+h/2-b,m+h/2-b);g.setStrokeWidth(Math.max(2,h*.075)),g.setColor(n),f.drawArc(w,0,360,!1,g),g.setColor(e),f.drawArc(w,-90,96,!1,g)}return u}function Zn(t,e,n,r){let o=_.use("java.lang.String"),i=_.use("android.widget.ImageView"),s=_.use("android.widget.ImageView$ScaleType"),l=i.$new(t),a=St(e,r.secondaryText,r.secondaryText,20,20);return l.setImageBitmap(a),l.setScaleType(s.CENTER.value),l.setBackground(He(r,!0)),l.setContentDescription(o.$new(n)),l.setClickable(!0),l.setFocusable(!1),{view:l,applyPalette(c){let d=a;a=St(e,c.secondaryText,c.secondaryText,20,20),l.setImageBitmap(a),l.setBackground(He(c,!0)),d.recycle()},release(){a.recycle()}}}function Wn(t,e,n){let o=_.use("android.widget.ImageView").$new(t),i=e==="handle"?44:pt,s=e==="handle"?10:pt,l=St(e,n.secondaryText,n.secondaryText,i,s);return o.setImageBitmap(l),{view:o,applyPalette(a){let c=l;l=St(e,a.secondaryText,a.secondaryText,i,s),o.setImageBitmap(l),c.recycle()},release(){l.recycle()}}}var Kn="lingfans_system_alert_activityview_transition";function qn(t,e,n){return Math.max(e,Math.min(t,n))}function an(t,e,n,r){let o=_.use("android.widget.FrameLayout"),i=_.use("android.widget.FrameLayout$LayoutParams"),s=_.use("android.widget.LinearLayout"),l=_.use("android.widget.LinearLayout$LayoutParams"),a=_.use("android.widget.TextView"),c=_.use("android.widget.ImageView"),d=_.use("android.view.Gravity"),u=_.use("java.lang.String"),f=_.use("android.text.TextUtils$TruncateAt"),p=_.use("android.animation.ObjectAnimator"),m=_.use("android.view.animation.LinearInterpolator"),h=Math.min(e,n),g=qn(Math.floor(h*.13),36,58),y=qn(Math.floor(h*.05),14,18),b=qn(Math.floor(h*.04),10,18),w=qn(Math.floor(e*.08),20,64),S=Be(t),x=o.$new(t);x.setTag(u.$new(Kn)),x.setBackgroundColor(S.surface),x.setClickable(!0),x.setFocusable(!0),x.setElevation(96);let L=s.$new(t);L.setOrientation(s.VERTICAL.value),L.setGravity(d.CENTER.value),L.setPadding(w,0,w,0);let M=c.$new(t),P=St("spinner",S.spinner,S.spinnerTrack,g,g);M.setImageBitmap(P),L.addView(M,l.$new(g,g));let E=_.array("float",[0,360]),I=p.ofFloat.overload("java.lang.Object","java.lang.String","[F").call(p,M,"rotation",E);I.setDuration(850),I.setRepeatCount(-1),I.setInterpolator(m.$new()),I.start();let C=a.$new(t);C.setText.overload("java.lang.CharSequence").call(C,u.$new(r)),C.setTextColor(S.text),C.setTextSize.overload("float").call(C,y),C.setGravity(d.CENTER.value),C.setSingleLine(!0),C.setEllipsize(f.END.value);let N=l.$new(-1,-2);N.topMargin.value=b,L.addView(C,N);let T=i.$new(-1,-2);T.gravity.value=d.CENTER.value,x.addView(L,T);let $=_.registerClass({name:`com.lingfans.probe.AlertActivityTransitionTouch${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(){return!0}}}).$new();return x.setOnTouchListener($),{root:x,label:C,indicator:M,release:()=>{P.recycle()},animator:I,applyTheme:()=>{S=Be(t),x.setBackgroundColor(S.surface),C.setTextColor(S.text);let G=P;P=St("spinner",S.spinner,S.spinnerTrack,g,g),M.setImageBitmap(P),G.recycle()},retained:[$,I,P]}}function Yn(t,e){let n=_.use("java.lang.String");t.label.setText.overload("java.lang.CharSequence").call(t.label,n.$new(e))}function ln(t,e){if(e!==null){try{e.animator.cancel()}catch{}try{t.removeView(e.root)}catch{}e.release()}}var Vh=150,Bh=2,Uh=6;function _a(t,e){setTimeout(()=>{_.scheduleOnMainThread(()=>{e()&&t.startPopulation()})},32)}function ga(t,e,n,r){let o=_.use("android.widget.FrameLayout$LayoutParams"),i=an(t,n.width,n.height,r);return e.addView(i.root,o.$new(-1,-1)),i}function ya(t,e){Yn(t,e)}function Ko(t,e){ln(t,e)}function ma(t,e,n){return Math.max(e,Math.min(t,n))}function zh(t,e){try{let n=_.use("android.content.ComponentName");return t.getActivityIcon(n.$new(e.packageName,e.activityName))}catch{try{return t.getApplicationIcon(e.packageName)}catch{return t.getDefaultActivityIcon()}}}function va(t,e,n,r,o,i,s,l,a){let c=_.use("android.widget.FrameLayout"),d=_.use("android.widget.FrameLayout$LayoutParams"),u=_.use("android.widget.LinearLayout"),f=_.use("android.widget.LinearLayout$LayoutParams"),p=_.use("android.widget.GridLayout"),m=_.use("android.widget.GridLayout$LayoutParams"),h=_.use("android.widget.ImageView"),g=_.use("android.widget.ImageView$ScaleType"),y=_.use("android.widget.ScrollView"),b=_.use("android.widget.TextView"),w=_.use("android.view.WindowManager$LayoutParams"),S=_.use("android.graphics.PixelFormat"),x=_.use("android.view.Gravity"),L=_.use("android.graphics.Color"),M=_.use("java.lang.String"),P=_.use("android.text.TextUtils$TruncateAt"),E=Be(t),I=c.$new(t);I.setTag(s),I.setBackground(Ho(E)),I.setClipToOutline(!0),I.setElevation(24);let C=b.$new(t);C.setText.overload("java.lang.CharSequence").call(C,M.$new("\u9009\u62E9\u5E94\u7528")),C.setTextColor(E.text),C.setTextSize.overload("float").call(C,15),C.setGravity(x.CENTER_VERTICAL.value),C.setPadding(16,4,pt+8,0),C.setSingleLine(!0),C.setEllipsize(P.END.value),I.addView(C,d.$new(-1,Rt));let N=Wn(t,"handle",E),T=d.$new(44,10);T.gravity.value=x.TOP.value|x.CENTER_HORIZONTAL.value,I.addView(N.view,T);let j=Zn(t,"close","\u5173\u95ED\u5E94\u7528\u9009\u62E9",E),$=d.$new(pt,Rt);$.gravity.value=x.TOP.value|x.RIGHT.value,$.rightMargin.value=8,I.addView(j.view,$);let V=_.use("android.view.View").$new(t);V.setBackgroundColor(E.divider);let B=d.$new(-1,Go);B.gravity.value=x.TOP.value,B.topMargin.value=Rt-Go,I.addView(V,B);let G=ma(Math.floor((e.width-16)/Vh),Bh,Uh),J=Math.floor((e.width-16)/G),se=e.height<=320,H=ma(Math.floor(J*.48),44,se?60:76),le=H+(se?46:54),K=p.$new(t);K.setColumnCount(G),K.setUseDefaultMargins(!1),K.setPadding(8,8,8,8);let oe=y.$new(t);oe.setFillViewport(!0),oe.setBackgroundColor(L.TRANSPARENT.value),oe.addView(K,d.$new(-1,-2));let ue=d.$new(-1,-1);ue.topMargin.value=Rt,I.addView(oe,ue);let ve=b.$new(t);ve.setText.overload("java.lang.CharSequence").call(ve,M.$new("\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026")),ve.setTextColor(E.secondaryText),ve.setTextSize.overload("float").call(ve,14),ve.setGravity(x.CENTER.value);let W=d.$new(-1,-1);W.topMargin.value=Rt,I.addView(ve,W);let he=_.registerClass({name:`com.lingfans.probe.AlertActivityPickerClose${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){a.onClose()}}}).$new();j.view.setOnClickListener(he);let Te=_.registerClass({name:`com.lingfans.probe.AlertActivityPickerItem${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(we){let pe=String(we.getTag()),qe=n.find(tt=>re(tt)===pe);qe!==void 0&&a.onSelect(qe)}}}).$new(),be=t.getPackageManager(),F=[],Y=[he,Te,j,N,F],Re=null,O=null,U=!1,z=!1,X=!1,te=we=>{let pe=u.$new(t);pe.setOrientation(u.VERTICAL.value),pe.setGravity(x.CENTER.value),pe.setPadding(6,8,6,4),pe.setTag(M.$new(re(we))),pe.setContentDescription(M.$new(we.label)),pe.setClickable(!0),pe.setFocusable(!1);let qe=r!==null&&re(r)===re(we);qe?pe.setBackground(Zo(E)):pe.setBackground(He(E));let tt=h.$new(t);tt.setImageDrawable(zh(be,we)),tt.setScaleType(g.FIT_CENTER.value),tt.setDuplicateParentStateEnabled(!0),pe.addView(tt,f.$new(H,H));let Ie=b.$new(t);Ie.setText.overload("java.lang.CharSequence").call(Ie,M.$new(we.label)),Ie.setTextColor(E.text),Ie.setTextSize.overload("float").call(Ie,e.width<=480?13:15),Ie.setGravity(x.CENTER.value),Ie.setSingleLine(!0),Ie.setEllipsize(P.END.value),Ie.setPadding(2,4,2,0),pe.addView(Ie,f.$new(-1,se?30:34));let nt=m.$new();nt.width.value=J-12,nt.height.value=le,nt.setMargins(6,4,6,4),K.addView(pe,nt),pe.setOnClickListener(Te),F.push({view:pe,label:Ie,selected:qe})},ne=()=>{if(U||X)return;U=!0;let we=Date.now();l(`picker_population_started count=${n.length} batch=${G}`);let pe=0,qe=_.use("android.os.Handler"),tt=_.use("android.os.Looper");Re=qe.$new(tt.getMainLooper()),O=_.registerClass({name:`com.lingfans.probe.AlertActivityPickerPopulate${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(X||z)return;let nt=Math.min(pe+G,n.length);for(;pe<nt;)te(n[pe]),pe+=1;if(pe<n.length){Re.postDelayed(O,16);return}ve.setVisibility(8),l(`picker_population_complete count=${n.length} elapsed_ms=${Date.now()-we}`)}}}).$new(),Y.push(Re,O),Re.postDelayed(O,16)},Je=()=>{z=!0,Re!==null&&O!==null&&Re.removeCallbacks(O)},ge=w.$new(e.width,e.height,o,i,S.TRANSLUCENT.value);ge.gravity.value=x.TOP.value|x.LEFT.value,ge.x.value=e.x,ge.y.value=e.y,ge.setTitle(M.$new("LingFansActivityViewPicker"));let et=()=>{E=Be(t),I.setBackground(Ho(E)),C.setTextColor(E.text),ve.setTextColor(E.secondaryText),V.setBackgroundColor(E.divider),N.applyPalette(E),j.applyPalette(E);for(let we of F)we.label.setTextColor(E.text),we.view.setBackground(we.selected?Zo(E):He(E))},yn=()=>{X=!0,Je(),N.release(),j.release()};return{root:I,params:ge,retained:Y,columns:G,iconSize:H,night:E.night,startPopulation:ne,stopPopulation:Je,applyTheme:et,release:yn}}var ba=100,Gh=300,Jh=1e4,Hh=1200,wa=250,Zh=500,Ea=1500;function Sa(t,e,n,r,o,i,s,l){let a=Date.now(),c=null,d=null,u=null,f=_.use("android.os.Handler"),p=_.use("android.os.Looper"),m=f.$new(p.getMainLooper()),g=_.registerClass({name:`com.lingfans.probe.AlertActivityLaunchPoll${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!r())return;let y=Date.now(),b=Vo(t,e.packageName,n,s);if(b.unexpectedTasks.length>0){let w=b.unexpectedTasks;if(b.expectedTaskIds.length===0){if(d===null)d=y,s(`target_task_wrong_display_pending component=${re(e)} expected_display=${n} actual=${w.map(S=>S.displayId).join(",")} stack=${w.map(S=>S.stackId).join(",")}`);else if(y-d>=Zh){Hn(w.map(S=>S.taskId),e.packageName,"escaped_display",s),s(`target_task_escaped component=${re(e)} expected_display=${n} actual=${w.map(S=>S.displayId).join(",")}`),i("task_wrong_display");return}}else Hn(w.map(S=>S.taskId),e.packageName,"escaped_display_with_expected_task",s)}else d=null;if(b.expectedTaskIds.length>0){if(c===null)c=y,s(`target_task_detected component=${re(e)} display_id=${n}`);else if(y-c>=Gh){o();return}}else c=null;if(l!==void 0&&l()){if(u===null)u=y,s(`target_system_confirmation_pending component=${re(e)} display_id=${n}`);else if(y-u>=Ea){s(`target_system_confirmation_stable component=${re(e)} display_id=${n} stable_ms=${Ea}`),o();return}}else u=null;if(y-a>=Jh){i("task_timeout");return}m.postDelayed(g,ba)}}}).$new();return m.postDelayed(g,ba),[m,g]}function Ta(t){let e=_.use("android.os.Handler"),n=_.use("android.os.Looper"),r=e.$new(n.getMainLooper()),i=_.registerClass({name:`com.lingfans.probe.AlertActivityLaunchFailure${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){t()}}}).$new();return r.postDelayed(i,Hh),[r,i]}function Ia(t,e,n,r,o,i){let s=_.use("android.os.Handler"),l=_.use("android.os.Looper"),a=s.$new(l.getMainLooper()),d=_.registerClass({name:`com.lingfans.probe.AlertActivityDisplayGuard${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!r())return;let u=Vo(t,e.packageName,n,i);if(u.unexpectedTasks.length>0){let f=u.unexpectedTasks;Hn(f.map(m=>m.taskId),e.packageName,"runtime_escaped_display",i);let p=f.map(m=>m.displayId);i(`runtime_task_escaped component=${re(e)} expected_display=${n} actual=${p.join(",")}`),o(p);return}a.postDelayed(d,wa)}}}).$new();return a.postDelayed(d,wa),[a,d]}var Wh=null;function Ot(t,e){let n=t[e];if(n!=null&&"value"in n)return n.value;let r=t.getClass().getDeclaredField(e);return r.setAccessible(!0),r.get(t)}function qh(t,e,n){let r=t[e];if(r!=null&&"value"in r){r.value=n;return}let o=t.getClass().getDeclaredField(e);o.setAccessible(!0),o.set(t,n)}function Kh(t,e,n){let r=_.use("android.app.ActivityView"),o=_.use("android.hardware.display.VirtualDisplay"),i=_.use("android.app.ActivityView$StateCallback"),s=r.$new(t),l=!1,a,c=null,d=null,u=null,f=!1;if(a={view:s,getDisplayId(){let m=Ot(s,"mVirtualDisplay"),h=m===null?null:_.cast(m,o);return h===null?-1:Number(h.getDisplay().getDisplayId())},startActivity(m){s.startActivity.overload("android.content.Intent").call(s,m)},setSurfaceLayer(m){try{let h=Ot(s,"mSurfaceView");if(h===null)return!1;let g=Ot(h,"mSurfaceControl");if(g===null)return!1;let y=_.use("android.view.SurfaceControl"),b=_.cast(g,y);y.openTransaction();try{b.setLayer(m)}finally{y.closeTransaction()}return!0}catch(h){return n(`native_activity_host_surface_layer_failed layer=${m} error=${h}`),!1}},resize(m,h,g){let y=Ot(s,"mVirtualDisplay"),b=y===null?null:_.cast(y,o);return b===null?!1:(b.resize(m,h,g),!0)},release(){if(l)return;l=!0,d!==null&&u!==null&&d.removeCallbacks(u);let m=Ot(s,"mVirtualDisplay");try{s.release()}catch(h){if(m===null)throw h;_.cast(m,o).release(),qh(s,"mVirtualDisplay",null),n(`native_activity_host_release_fallback error=${h}`)}f&&e.onDestroyed(a),n("native_activity_host_released")}},i.class.getDeclaredConstructors().length>0)c=_.registerClass({name:`com.lingfans.probe.AlertActivityHostState${Process.id}_${Date.now()}`,superClass:i,methods:{onActivityViewReady:[{returnType:"void",argumentTypes:["android.app.ActivityView"],implementation(){e.onReady(a)}}],onActivityViewDestroyed:[{returnType:"void",argumentTypes:["android.app.ActivityView"],implementation(){e.onDestroyed(a)}}]}}).$new(),s.setCallback(c),n("native_activity_host_callback_mode=framework_callback");else{let m=_.use("android.os.Handler"),h=_.use("android.os.Looper"),g=_.registerClass({name:`com.lingfans.probe.AlertActivityHostReadyPoll${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!l){try{if(Ot(s,"mVirtualDisplay")!==null){f=!0,e.onReady(a);return}}catch(y){n(`native_activity_host_ready_poll_failed error=${y}`)}d.postDelayed(u,50)}}}});d=m.$new(h.getMainLooper()),u=g.$new(),d.post(u),n("native_activity_host_callback_mode=virtual_display_poll")}return a.callback=c,a.readyHandler=d,a.readyRunnable=u,a}function Aa(t,e,n){return(Wh||Kh)(t,e,n)}function La(t,e){try{if(String(t.getClass().getName())==="android.app.ActivityView")return t.release(),!0;let n=t.getClass().getDeclaredField("mVirtualDisplay");n.setAccessible(!0);let r=n.get(t),o=_.use("android.hardware.display.VirtualDisplay"),i=r===null?null:_.cast(r,o);return i!==null&&(i.release(),n.set(t,null)),!0}catch(n){return e(`embedded_host_view_release_failed class=${t.getClass().getName()} error=${n}`),!1}}function Ca(t,e,n,r,o){let i=_.use("android.widget.FrameLayout"),s=_.use("android.widget.FrameLayout$LayoutParams"),l=_.use("android.view.Gravity"),a=_.use("android.graphics.Color"),c=_.use("java.lang.String"),d=Be(t),u=i.$new(t);u.setTag(n),u.setBackground(Jo(d)),u.setClipToOutline(!0),u.setElevation(24),o("overlay_stage=create_activity_view");let f=Aa(t,e,o);f.view.setTag(r),f.view.setBackgroundColor(a.TRANSPARENT.value);let p=s.$new(-1,-1);u.addView(f.view,p);let m=i.$new(t);m.setContentDescription(c.$new("\u60AC\u6D6E\u753B\u4E2D\u753B\u83DC\u5355")),m.setAlpha(.66),m.setClickable(!0),m.setFocusable(!0),m.setElevation(48);let h=_.use("android.view.View").$new(t);h.setBackground(Wo(d));let g=s.$new(72,17);g.gravity.value=l.CENTER.value,m.addView(h,g);let y=_.use("android.view.View").$new(t);y.setBackground(qo(d));let b=s.$new(56,5);b.gravity.value=l.CENTER.value,m.addView(y,b);let w=s.$new(pa,fa);w.gravity.value=l.TOP.value|l.CENTER_HORIZONTAL.value,w.topMargin.value=ha,u.addView(m,w);let S=Wn(t,"resize",d);S.view.setContentDescription(c.$new("\u8C03\u6574\u5C0F\u7A97\u5927\u5C0F"));let x=s.$new(pt,pt);x.gravity.value=l.BOTTOM.value|l.RIGHT.value,u.addView(S.view,x);let L={applyTheme(){d=Be(t),u.setBackground(Jo(d)),h.setBackground(Wo(d)),y.setBackground(qo(d)),S.applyPalette(d)},release(){S.release()}};return{root:u,activityView:f,handleView:m,resizeView:S.view,chrome:L}}var ka="lingfans_activityview_overlay",Na="display_density_dpi",Yo=240,at=160,cn=360,Qo=20;function Tt(t){return Math.max(at,Math.min(Math.round(t),cn))}function xa(t,e){let n=Number(t.getSharedPreferences(ka,0).getInt(Na,Yo)),r=Tt(n);return e(`activity_view_density_restored dpi=${r} saved=${n}`),r}function Ma(t,e,n){let r=Tt(e);return t.getSharedPreferences(ka,0).edit().putInt(Na,r).apply(),n(`activity_view_density_persisted dpi=${r}`),r}function dn(t,e,n,r,o){if(t===null)return!1;let i=Math.max(1,Math.round(e)),s=Math.max(1,Math.round(n)),l=Tt(r);try{return t.resize(i,s,l)?(o(`activity_view_density_applied dpi=${l} width=${i} height=${s}`),!0):(o(`activity_view_density_deferred dpi=${l} width=${i} height=${s}`),!1)}catch(a){return o(`activity_view_density_apply_failed dpi=${l} width=${i} height=${s} error=${a}`),!1}}function Pa(t,e,n,r,o,i){let s=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensityApply${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){dn(t,e,n,r,i)}}}),l=_.use("android.os.Handler"),a=_.use("android.os.Looper"),c=l.$new(a.getMainLooper()),d=s.$new();return c.postDelayed(d,o),i(`activity_view_density_reapply_scheduled dpi=${Tt(r)} delay_ms=${o}`),[c,d]}function Ra(t,e,n,r,o,i,s,l,a){let c=_.use("android.widget.FrameLayout"),d=_.use("android.widget.FrameLayout$LayoutParams"),u=_.use("android.widget.TextView"),f=_.use("android.widget.ImageView"),p=_.use("android.widget.ImageView$ScaleType"),m=_.use("android.widget.SeekBar"),h=_.use("android.widget.PopupWindow"),g=_.use("android.view.Gravity"),y=_.use("android.content.res.ColorStateList"),b=_.use("java.lang.String"),w=_.use("android.text.TextUtils$TruncateAt"),S=Math.max(1,Math.min(300,r.width-16)),x=224,L=Be(t),M=Tt(o),P=!1,E=!1,I=c.$new(t);I.setBackground(sn(L)),I.setElevation(20);let C=f.$new(t);try{let Oe=_.use("android.content.ComponentName");C.setImageDrawable(t.getPackageManager().getActivityIcon(Oe.$new(e.packageName,e.activityName)))}catch{C.setImageDrawable(t.getPackageManager().getApplicationIcon(e.packageName))}C.setScaleType(p.FIT_CENTER.value);let N=d.$new(32,32);N.setMargins(12,12,0,0),I.addView(C,N);let T=u.$new(t);T.setText.overload("java.lang.CharSequence").call(T,b.$new(e.label)),T.setTextColor(L.text),T.setTextSize.overload("float").call(T,15),T.setGravity(g.CENTER_VERTICAL.value),T.setSingleLine(!0),T.setEllipsize(w.END.value);let j=d.$new(-1,56);j.setMargins(54,0,52,0),I.addView(T,j);let $=Zn(t,"close","\u5173\u95ED\u5C0F\u7A97",L),V=d.$new(40,40);V.gravity.value=g.RIGHT.value,V.setMargins(0,8,8,0),I.addView($.view,V);let B=_.use("android.view.View").$new(t);B.setBackgroundColor(L.divider);let G=d.$new(-1,1);G.setMargins(12,56,12,0),I.addView(B,G);let J=u.$new(t);J.setText.overload("java.lang.CharSequence").call(J,b.$new("\u5207\u6362\u5E94\u7528")),J.setTextColor(L.text),J.setTextSize.overload("float").call(J,15),J.setGravity(g.CENTER_VERTICAL.value),J.setPadding(16,0,16,0),J.setBackground(He(L)),J.setContentDescription(b.$new("\u5207\u6362\u5E94\u7528"));let se=d.$new(-1,48);se.setMargins(4,57,4,0),I.addView(J,se);let H=u.$new(t);H.setText.overload("java.lang.CharSequence").call(H,b.$new(">")),H.setTextColor(L.secondaryText),H.setTextSize.overload("float").call(H,18),H.setGravity(g.CENTER.value);let le=d.$new(40,48);le.gravity.value=g.RIGHT.value,le.setMargins(0,57,8,0),I.addView(H,le);let K=_.use("android.view.View").$new(t);K.setBackgroundColor(L.divider);let oe=d.$new(-1,1);oe.setMargins(12,105,12,0),I.addView(K,oe);let ue=u.$new(t);ue.setText.overload("java.lang.CharSequence").call(ue,b.$new("\u663E\u793A\u7F29\u653E")),ue.setTextColor(L.secondaryText),ue.setTextSize.overload("float").call(ue,12),ue.setGravity(g.CENTER_VERTICAL.value);let ve=d.$new(-1,26);ve.setMargins(16,106,16,0),I.addView(ue,ve);let W=(Oe,ct)=>{let Fe=u.$new(t);return Fe.setText.overload("java.lang.CharSequence").call(Fe,b.$new(Oe)),Fe.setTextColor(L.text),Fe.setTextSize.overload("float").call(Fe,22),Fe.setGravity(g.CENTER.value),Fe.setBackground(He(L)),Fe.setContentDescription(b.$new(ct)),Fe.setClickable(!0),Fe},fe=W("-","\u964D\u4F4E\u663E\u793A\u7F29\u653E"),he=W("+","\u63D0\u9AD8\u663E\u793A\u7F29\u653E"),Ge=d.$new(40,40);Ge.setMargins(8,132,0,0),I.addView(fe,Ge);let Te=d.$new(40,40);Te.gravity.value=g.RIGHT.value,Te.setMargins(0,132,8,0),I.addView(he,Te);let be=u.$new(t);be.setTextColor(L.text),be.setTextSize.overload("float").call(be,14),be.setGravity(g.CENTER.value);let F=d.$new(-1,40);F.setMargins(48,132,48,0),I.addView(be,F);let Y=m.$new(t);Y.setMax(cn-at),Y.setProgress(M-at),Y.setContentDescription(b.$new("\u663E\u793A\u7F29\u653E"));let Re=d.$new(-1,40);Re.setMargins(8,172,8,0),I.addView(Y,Re);let O=()=>{be.setText.overload("java.lang.CharSequence").call(be,b.$new(`${M} DPI`)),fe.setEnabled(M>at),he.setEnabled(M<cn),fe.setAlpha(M>at?1:.38),he.setAlpha(M<cn?1:.38),Number(Y.getProgress())!==M-at&&(P=!0,Y.setProgress(M-at),P=!1)},U=Oe=>{let ct=Tt(Oe);if(ct===M){O();return}M=ct,O(),l(M)};O();let z=h.$new(I,S,x,!1);z.setOutsideTouchable(!0),z.setBackgroundDrawable(sn(L)),z.setElevation(20);let te=_.registerClass({name:`com.lingfans.probe.AlertActivityViewMenuItem${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){i()}}}).$new();J.setOnClickListener(te);let Je=_.registerClass({name:`com.lingfans.probe.AlertActivityViewMenuClose${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){z.dismiss(),s()}}}).$new();$.view.setOnClickListener(Je);let et=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensityDown${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){U(M-Qo)}}}).$new();fe.setOnClickListener(et);let we=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensityUp${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){U(M+Qo)}}}).$new();he.setOnClickListener(we);let qe=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensitySeek${Process.id}_${Date.now()}`,implements:[_.use("android.widget.SeekBar$OnSeekBarChangeListener")],methods:{onProgressChanged(Oe,ct,Fe){if(!Fe||P)return;let El=at+Number(ct);U(Math.round(El/10)*10)},onStartTrackingTouch(Oe){},onStopTrackingTouch(Oe){}}}).$new();Y.setOnSeekBarChangeListener(qe);let Ie=_.registerClass({name:`com.lingfans.probe.AlertActivityViewMenuDismiss${Process.id}_${Date.now()}`,implements:[_.use("android.widget.PopupWindow$OnDismissListener")],methods:{onDismiss(){E||(E=!0,$.release()),a()}}}).$new();z.setOnDismissListener(Ie);let nt={popup:z,applyTheme(){L=Be(t),I.setBackground(sn(L)),T.setTextColor(L.text),$.applyPalette(L),B.setBackgroundColor(L.divider),J.setTextColor(L.text),J.setBackground(He(L)),H.setTextColor(L.secondaryText),K.setBackgroundColor(L.divider),ue.setTextColor(L.secondaryText),be.setTextColor(L.text),fe.setTextColor(L.text),he.setTextColor(L.text),fe.setBackground(He(L)),he.setBackground(He(L));let Oe=y.valueOf(L.selected),ct=y.valueOf(L.divider);Y.setProgressTintList(Oe),Y.setThumbTintList(Oe),Y.setProgressBackgroundTintList(ct),z.setBackgroundDrawable(sn(L))},retained:[I,C,T,$,B,J,H,K,ue,fe,he,be,Y,te,Je,et,we,qe,Ie]};nt.applyTheme();let ir=_.array("int",[0,0]);n.getLocationOnScreen(ir);let _l=Number(ir[0]),pi=Number(ir[1]),gl=Math.max(1,Number(n.getWidth())),yl=Math.max(1,Number(n.getHeight())),vl=Math.round(Math.max(8,Math.min(_l+gl/2-S/2,r.width-S-8))),fi=pi+yl+4,bl=pi-x-4,wl=fi+x<=r.height-8?fi:Math.max(8,bl);return z.showAtLocation(n,g.TOP.value|g.LEFT.value,vl,wl),nt}var ht=72,Yh=220,Da=88,Qh=90,Oa=500,Fa=12,Xh=2038,em=8,tm=32,nm=256,rm=512,om=16777216,im=em|tm|nm|om|rm;function ei(t,e,n){return Math.max(e,Math.min(t,n))}function Xe(t){return Number(_.use("android.graphics.Color").parseColor(t))}function sm(t){let e=t.getResources().getConfiguration();return(Number(e.uiMode.value)&48)===32?{normalFill:Xe("#E6232729"),pressedFill:Xe("#F02D3B3A"),stroke:Xe("#99D7E3E1"),icon:Xe("#58BDB0"),iconCutout:Xe("#232729")}:{normalFill:Xe("#EFFFFFFF"),pressedFill:Xe("#E6D9ECE9"),stroke:Xe("#802D3B3A"),icon:Xe("#187C72"),iconCutout:Xe("#FFFFFF")}}function ja(t,e){let r=_.use("android.graphics.drawable.GradientDrawable").$new();return r.setShape(1),r.setColor(t),r.setStroke.overload("int","int").call(r,1,e),r}function am(t){let n=_.use("android.graphics.drawable.StateListDrawable").$new();return n.addState(_.array("int",[16842919]),ja(t.pressedFill,t.stroke)),n.addState(_.array("int",[]),ja(t.normalFill,t.stroke)),n}function lm(t,e){let n=_.use("android.graphics.Bitmap"),r=_.use("android.graphics.Bitmap$Config"),o=_.use("android.graphics.Canvas"),i=_.use("android.graphics.Paint"),s=_.use("android.graphics.Paint$Style"),l=_.use("android.graphics.Paint$Cap"),a=_.use("android.graphics.Paint$Join"),c=_.use("android.graphics.RectF"),d=n.createBitmap(44,44,r.ARGB_8888.value),u=o.$new(d),f=i.$new(3);f.setAntiAlias(!0),f.setStyle(s.STROKE.value),f.setStrokeWidth(2.6),f.setStrokeCap(l.ROUND.value),f.setStrokeJoin(a.ROUND.value),f.setColor(t),u.drawRoundRect(c.$new(5,8,39,36),3.5,3.5,f);let p=i.$new(3);return p.setAntiAlias(!0),p.setStyle(s.FILL.value),p.setColor(e),u.drawRoundRect(c.$new(19,19,41,38),3.5,3.5,p),u.drawRoundRect(c.$new(21,21,39,36),2.5,2.5,f),d}function cm(t,e,n){_.use("android.view.WindowManagerImpl").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,e,n)}function dm(t,e,n){_.use("android.view.WindowManagerImpl").updateViewLayout.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,e,n)}function $a(t,e,n,r){n.x.value=ei(Number(n.x.value),0,r.width-ht-Da),n.y.value=ei(Number(n.y.value),0,r.height-ht-Qh),dm(t,e,n)}function Xo(t,e){return e.width-ht-Number(t.x.value)}function Va(t,e,n,r,o,i){let s=_.use("android.widget.FrameLayout"),l=_.use("android.widget.FrameLayout$LayoutParams"),a=_.use("android.widget.ImageView"),c=_.use("android.widget.ImageView$ScaleType"),d=_.use("android.view.WindowManager$LayoutParams"),u=_.use("android.graphics.PixelFormat"),f=_.use("android.view.Gravity"),p=_.use("java.lang.String"),m=s.$new(t);m.setTag(r),m.setContentDescription(p.$new("\u6253\u5F00\u753B\u4E2D\u753B")),m.setFocusable(!1),m.setFocusableInTouchMode(!1),m.setDefaultFocusHighlightEnabled(!1),m.setStateListAnimator(null),m.setElevation(10);let h=a.$new(t);h.setScaleType(c.CENTER.value),h.setDuplicateParentStateEnabled(!1),m.addView(h,l.$new(-1,-1));let g=null,y=!1,b=()=>{if(y)return;let V=sm(t),B=g;g=lm(V.icon,V.iconCutout),h.setImageBitmap(g),m.setBackground(am(V)),B!==null&&B.recycle()};b();let w=d.$new(ht,ht,Xh,im,u.TRANSLUCENT.value);w.gravity.value=f.TOP.value|f.RIGHT.value,w.x.value=ei(Yh,0,n.width-ht-Da),w.y.value=Math.round((n.height-ht)/2),w.setTitle(p.$new("LingFansActivityViewLaunchButton"));let S=0,x=0,L=0,M=0,P=!1,E=_.use("android.os.Handler"),I=_.use("android.os.Looper"),C=E.$new(I.getMainLooper()),T=_.registerClass({name:`com.lingfans.probe.AlertActivityViewButtonHold${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){P=!0;try{m.performHapticFeedback(0)}catch{}i(`launch_button_long_press_started x=${Xo(w,n)} y=${w.y.value}`)}}}).$new(),$=_.registerClass({name:`com.lingfans.probe.AlertActivityViewButtonTouch${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(V,B){let G=Number(B.getActionMasked());if(G===0)return m.setPressed(!0),S=Number(B.getRawX()),x=Number(B.getRawY()),L=Number(w.x.value),M=Number(w.y.value),P=!1,C.removeCallbacks(T),C.postDelayed(T,Oa),!0;if(G===2)return P&&(w.x.value=Math.round(L-(Number(B.getRawX())-S)),w.y.value=Math.round(M+Number(B.getRawY())-x),$a(e,m,w,n)),!0;if(G===1||G===3){C.removeCallbacks(T);let J=Number(B.getRawX())-S,se=Number(B.getRawY())-x;return P?($a(e,m,w,n),i(`launch_button_move_finished x=${Xo(w,n)} y=${w.y.value}`)):G===1&&Math.abs(J)<=Fa&&Math.abs(se)<=Fa&&(i("launch_button_clicked"),o()),P=!1,m.setPressed(!1),!0}return!1}}}).$new();return m.setOnTouchListener($),cm(e,m,w),i(`launch_button_added x=${Xo(w,n)} y=${w.y.value} size=${ht} long_press_ms=${Oa}`),{root:m,retained:[$,T,C],applyTheme:b,release(){y||(y=!0,C.removeCallbacks(T),m.setPressed(!1),h.setImageDrawable(null),g!==null&&(g.recycle(),g=null))}}}var um=1500;function Ba(t,e,n){let r=_.use("android.view.Choreographer"),o=_.use("android.os.Handler"),i=_.use("android.os.Looper"),s=o.$new(i.getMainLooper()),l=!1,a=null,c=h=>{l||(l=!0,s.removeCallbacks(m),e(),n(`window_handoff_complete reason=${h}`))},u=_.registerClass({name:`com.lingfans.probe.AlertActivityViewHandoffFrame${Process.id}_${Date.now()}`,implements:[_.use("android.view.Choreographer$FrameCallback")],methods:{doFrame:[{returnType:"void",argumentTypes:["long"],implementation(h){c("first_frame_presented")}}]}}).$new();a=_.registerClass({name:`com.lingfans.probe.AlertActivityViewHandoffPreDraw${Process.id}_${Date.now()}`,implements:[_.use("android.view.ViewTreeObserver$OnPreDrawListener")],methods:{onPreDraw:[{returnType:"boolean",argumentTypes:[],implementation(){try{t.getViewTreeObserver().removeOnPreDrawListener(a)}catch{}return r.getInstance().postFrameCallback(u),n("window_handoff_pre_draw"),!0}}]}}).$new();let m=_.registerClass({name:`com.lingfans.probe.AlertActivityViewHandoffFallback${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){c("fallback_timeout")}}}).$new();return t.getViewTreeObserver().addOnPreDrawListener(a),s.postDelayed(m,um),[a,u,m,s]}var pm="lingfans_floating_activityview_session",Ua="active_packages",za="active_displays",lt=new Set,Ft=new Map;function fm(){return Array.from(lt).sort().join(",")}function hm(){return Array.from(Ft.entries()).filter(([t,e])=>lt.has(t)&&e>0).map(([t,e])=>`${t}=${e}`).join(",")}function Ga(t){return t.getSharedPreferences(pm,0)}function ti(t){Ga(t).edit().putString(Ua,fm()).putString(za,hm()).commit()}function mm(t){return/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/.test(t)}function Ja(t,e){let n=new Set;try{let o=Ga(t);String(o.getString(Ua,"")||"").split(",").forEach(l=>n.add(l.trim())),String(o.getString(za,"")||"").split(",").forEach(l=>{let a=l.lastIndexOf("=");n.add((a>0?l.substring(0,a):l).trim())})}catch(o){e(`residual_target_read_failed error=${o}`)}let r=Array.from(n).filter(mm);return e(`residual_targets_read packages=${r.join(",")||"none"}`),r}function Ha(t,e,n){try{lt.add(e),Ft.delete(e),ti(t),n(`target_session_started packages=${Array.from(lt).join(",")}`)}catch(r){lt.delete(e),n(`target_session_begin_failed package=${e} error=${r}`)}}function Za(t,e,n,r){if(!lt.has(e)||n<=0)return r(`target_display_bind_rejected package=${e} display_id=${n}`),!1;try{return Ft.set(e,n),ti(t),r(`target_display_bound package=${e} display_id=${n}`),!0}catch(o){return Ft.delete(e),r(`target_display_bind_failed package=${e} display_id=${n} error=${o}`),!1}}function Qn(t,e,n){try{e===null?(lt.clear(),Ft.clear()):(lt.delete(e),Ft.delete(e)),ti(t),n(`target_session_ended removed=${e||"all"} remaining=${Array.from(lt).join(",")||"none"}`)}catch(r){n(`target_session_end_failed package=${e||"none"} error=${r}`)}}var _m=1;function Wa(t,e,n,r){return{id:_m++,target:t,geometry:e,density:n,displayId:-1,root:null,windowParams:null,activityView:null,callback:null,listeners:[],transition:null,chrome:null,menu:null,closePending:!1,launchPending:!0,transactionId:r,closeHandler:null,closeRunnable:null}}function Xn(t,e){let n=t.indexOf(e);n>=0&&t.splice(n,1)}function jt(t,e,n=null){return t.some(r=>r!==n&&r.target.packageName===e)}var er="lingfans_system_alert_activityview_stack",gm=512;function qa(t,e,n,r,o,i,s,l,a){let c=_.use("android.widget.FrameLayout"),d=_.use("android.view.WindowManager$LayoutParams"),u=_.use("android.graphics.PixelFormat"),f=_.use("android.view.Gravity"),p=_.use("java.lang.String"),m=c.$new(t);m.setTag(er),m.setClipChildren(!1),m.setClipToPadding(!1);let h=[],g=null,y=null,b=()=>{let T=_.array("int",[0,0]);return m.getLocationOnScreen(T),{x:Number(T[0]),y:Number(T[1])}},S=_.registerClass({name:`com.lingfans.probe.AlertActivityViewPositionSync${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){let T=b();for(let j of h)j.view.setX(j.geometry.x-T.x),j.view.setY(j.geometry.y-T.y);(T.x!==g||T.y!==y)&&(g=T.x,y=T.y,a(`overlay_stack_origin x=${T.x} y=${T.y}`))}}}).$new(),x=()=>{m.removeCallbacks(S),m.post(S)},L=()=>{let T=-h.length,j=h.map(($,V)=>$.setSurfaceLayer(T+V));a(`overlay_surface_layers order=${h.map(($,V)=>T+V).join(",")} applied=${j.join(",")}`)},P=_.registerClass({name:`com.lingfans.probe.AlertActivityViewLayerSync${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){L()}}}).$new(),E=()=>{m.removeCallbacks(P),m.post(P)},C=_.registerClass({name:`com.lingfans.probe.AlertActivityViewStackInsets${Process.id}_${Date.now()}`,implements:[_.use("android.view.ViewTreeObserver$OnComputeInternalInsetsListener")],methods:{onComputeInternalInsets(T){T.setTouchableInsets(3);let j=T.touchableRegion.value;j.setEmpty();let $=b();for(let V of h){let B=V.geometry;j.op(B.x-$.x,B.y-$.y,B.x-$.x+B.width,B.y-$.y+B.height,_.use("android.graphics.Region$Op").UNION.value)}}}}).$new();m.getViewTreeObserver().addOnComputeInternalInsetsListener(C);let N=d.$new(n,r,o,i,u.TRANSLUCENT.value);return N.flags.value=Number(N.flags.value)|gm,N.gravity.value=f.TOP.value|f.LEFT.value,N.x.value=0,N.y.value=0,N.setTitle(p.$new("LingFansActivityViewStack")),s(e,m,N),a(`overlay_stack_added width=${n} height=${r}`),{root:m,add(T,j,$,V){j.width.value=$.width,j.height.value=$.height;let B=b();T.setX($.x-B.x),T.setY($.y-B.y),m.addView(T,j),h.push({view:T,geometry:{...$},setSurfaceLayer:V}),m.requestLayout(),x(),E()},update(T,j,$){j.width.value=$.width,j.height.value=$.height;let V=b();T.setX($.x-V.x),T.setY($.y-V.y),T.setLayoutParams(j);let B=h.find(G=>G.view===T);B!==void 0&&(B.geometry={...$}),m.requestLayout(),x(),E()},promote(T){let j=h.findIndex(V=>V.view===T);if(j<0||j===h.length-1)return;let $=h.splice(j,1)[0];h.push($),T.bringToFront(),m.invalidate(),L(),E()},refreshSurfaceLayers(){L(),E()},remove(T){let j=h.findIndex($=>$.view===T);j>=0&&h.splice(j,1),m.removeView(T),m.requestLayout(),E()},isEmpty(){return h.length===0},release(){try{m.removeCallbacks(P),m.removeCallbacks(S),m.getViewTreeObserver().removeOnComputeInternalInsetsListener(C)}catch{}l(e,m),h.splice(0,h.length),a("overlay_stack_removed")},retained:[C,N,P,S]}}var ni="screen_brightness",Ka=1e3,ym=100,Ya=!1,vm=0;function Qa(t,e){if(!Ya)return-1;try{let n=_.use("android.provider.Settings$System"),r=Number(n.getInt.overload("android.content.ContentResolver","java.lang.String","int").call(n,t.getContentResolver(),ni,-1));return e(`brightness_calibration_read value=${r}`),r}catch(n){return e(`brightness_calibration_read_failed error=${n}`),-1}}function Xa(t,e,n,r){if(!Ya||e<0)return[];if(e<=1)return r(`brightness_calibration_skipped reason=minimum value=${e}`),[];let o=_.use("android.os.Handler"),i=_.use("android.os.Looper"),s=o.$new(i.getMainLooper()),l=++vm,c=_.registerClass({name:`com.lingfans.probe.AlertActivityViewBrightnessCalibrate${Process.id}_${l}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!n()){r(`brightness_calibration_skipped reason=session_inactive serial=${l}`);return}let d=_.use("android.provider.Settings$System"),u=t.getContentResolver(),f=e-1;try{if(!!!d.putInt(u,ni,f)){r(`brightness_calibration_write_failed phase=calibrate value=${f}`);return}r(`brightness_calibration_applied value=${f}`)}catch(m){r(`brightness_calibration_write_failed phase=calibrate error=${m}`);return}let p=_.registerClass({name:`com.lingfans.probe.AlertActivityViewBrightnessRestore${Process.id}_${l}`,implements:[_.use("java.lang.Runnable")],methods:{run(){try{let m=!!d.putInt(u,ni,e);r(m?`brightness_calibration_restored value=${e}`:`brightness_calibration_write_failed phase=restore value=${e}`)}catch(m){r(`brightness_calibration_write_failed phase=restore error=${m}`)}}}});s.postDelayed(p.$new(),ym)}}}).$new();return s.postDelayed(c,Ka),r(`brightness_calibration_scheduled value=${e} delay_ms=${Ka}`),[s,c]}var bm="[LINGFANS_SYSTEM_ALERT_ACTIVITYVIEW]",wm="LINGFANS_ALERT_ACTIVITYVIEW",ri="lingfans_system_alert_activityview_overlay",ol="lingfans_system_alert_activityview_launch_button",il="lingfans_system_alert_activityview_content",oi="lingfans_system_alert_activityview_picker",el="com.zzh.superlingfans",Em=260,Sm=150,Tm=1020,Im=560,mn=300,_n=300,Am=100,Lm=1500,Cm=300,ii=2038,km=8,Nm=32,xm=256,Mm=16777216,sl=km|Nm|xm|Mm,$t=null,Ue=null,mt=null,ci=[],We=null,Ze=!1,Ce=!1,ze=0,rr=null,tl=null,nl=null,nr=Yo,hn=[],ie=[],_e=null,Dt=null,si=null,ai=null,li=null;function al(t){Dt=t,si!==null&&ai!==null&&li!==null&&hl(si,ai,li)}function k(t){console.log(`${bm} ${t}`);try{_.use("android.util.Log").i(wm,t)}catch{}}function Pm(t,e){let n=_.use("android.widget.Toast"),r=_.use("java.lang.String");n.makeText(t,r.$new(e),0).show()}function Rm(t,e){let n=Dt===null?void 0:Dt.targetDisplayProperty;if(n===void 0||e<=0)return!1;try{let r=_.use("android.os.SystemProperties");return String(r.get(n,"")).split(",").some(i=>{let s=i.lastIndexOf("=");return s>0&&i.substring(0,s)===t.packageName&&Number(i.substring(s+1))===e})}catch(r){return k(`target_system_confirmation_failed package=${t.packageName} display_id=${e} error=${r}`),!1}}function Om(t){let e=Dt===null?void 0:Dt.targetDisplayProperty;if(!(e===void 0||t.length===0))try{let n=new Set(t),r=_.use("android.os.SystemProperties"),o=String(r.get(e,"")),s=o.split(",").filter(l=>{let a=l.lastIndexOf("=");return a>0&&!n.has(l.substring(0,a))}).join(",");r.set(e,s),k(`residual_target_mappings_cleared packages=${t.join(",")} before=${o||"none"} after=${s||"none"}`)}catch(n){k(`residual_target_mappings_clear_failed packages=${t.join(",")} error=${n}`)}}function xe(t,e,n){return Math.max(e,Math.min(t,n))}function Fm(t){let e=xe(Tm,mn,t.width),n=xe(Im,_n,t.height);return{x:xe(Em,0,t.width-e),y:xe(Sm,0,t.height-n),width:e,height:n}}function ll(t){let e=Fm(t),n=ie.length*42;return di({x:e.x+n,y:e.y+n,width:e.width,height:e.height},t)}function di(t,e){let n=xe(t.width,mn,e.width),r=xe(t.height,_n,e.height);return{x:xe(t.x,0,e.width-n),y:xe(t.y,0,e.height-r),width:n,height:r}}function jm(t,e){let r=_.use("android.graphics.Point").$new();try{t.getDefaultDisplay().getRealSize(r);let i=Number(r.x.value),s=Number(r.y.value);if(i>0&&s>0)return{width:i,height:s}}catch{}let o=e.getResources().getDisplayMetrics();return{width:Number(o.widthPixels.value),height:Number(o.heightPixels.value)}}function cl(t,e){if(t!==null)try{t.release(),k(`activity_view_released reason=${e}`)}catch(n){k(`activity_view_release_failed reason=${e} error=${n}`)}}function dl(t,e,n){_.use("android.view.WindowManagerImpl").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,e,n)}function ui(t,e){_.use("android.view.WindowManagerImpl").removeViewImmediate.overload("android.view.View").call(t,e)}function or(t,e){if(!(t.closePending||t.root===null||_e===null||ie[ie.length-1]===t))try{_e.promote(t.root),Xn(ie,t),ie.push(t),k(`overlay_promoted id=${t.id} reason=${e} order=${ie.map(n=>n.id).join(",")}`)}catch(n){k(`overlay_promote_failed id=${t.id} reason=${e} error=${n}`)}}function ul(t){if(String(t.getTag())===il){La(t,k);return}try{let e=_.use("android.view.ViewGroup"),n=_.cast(t,e);for(let r=0;r<Number(n.getChildCount());r+=1)ul(n.getChildAt(r))}catch{}}function $m(t){try{let e=_.use("android.view.WindowManagerGlobal"),n=_.use("java.util.ArrayList"),r=_.use("java.lang.Class"),o=_.use("java.lang.reflect.Field");k("previous_windows_stage=resolve_field");let i=r.getDeclaredField.overload("java.lang.String").call(e.class,"mViews"),s=_.cast(i,o);o.setAccessible.overload("boolean").call(s,!0),k("previous_windows_stage=resolve_global");let l=e.getInstance.overload().call(e),a=o.get.overload("java.lang.Object").call(s,l),c=_.cast(a,n),d=_.use("android.view.View"),u=Number(n.size.overload().call(c));k(`previous_windows_stage=scan count=${u}`);for(let f=u-1;f>=0;f-=1){let p=n.get.overload("int").call(c,f),m=_.cast(p,d),h=String(m.getTag());if(!(h!==ri&&h!==ol&&h!==oi&&h!==Kn&&h!==er)){try{let g=_.use("android.view.ViewGroup");if(h===ri||h===oi||h===er){let y=_.cast(m,g),b=y.findViewWithTag(Kn);b!==null&&(y.removeView(b),k(`previous_transition_removed parent=${h}`)),ul(y)}}catch{}ui(t,m),k(`previous_window_removed tag=${h} index=${f}`)}}}catch(e){k(`previous_windows_scan_failed error=${e}`)}}function pl(t,e){if(Ue!==null){We!==null&&(Ko(Ue,We),We=null);try{ui(t,Ue),k(`picker_dismissed reason=${e}`)}catch(n){k(`picker_dismiss_failed reason=${e} error=${n}`)}mt!==null&&mt.release(),Ue=null,mt=null,ci=[]}}function pn(t,e){if(t.menu!==null){try{t.menu.popup.dismiss(),k(`overlay_menu_dismissed id=${t.id} reason=${e}`)}catch(n){k(`overlay_menu_dismiss_failed id=${t.id} reason=${e} error=${n}`)}t.menu=null}}function gn(t,e,n,r,o,i=!0){if(n.closePending){k(`overlay_close_skipped id=${n.id} pending=true reason=${r}`);return}pn(n,r);let s=n.launchPending&&n.transactionId===ze;if(n.closePending=!0,n.launchPending=!1,s&&(ze+=1,Ce=!1,k(`target_launch_cancelled id=${n.id} reason=${r}`)),i&&n.root!==null&&n.transition===null){n.transition=an(t,n.geometry.width,n.geometry.height,"\u6B63\u5728\u5173\u95ED\u2026");let f=_.use("android.widget.FrameLayout$LayoutParams");n.root.addView(n.transition.root,f.$new(-1,-1)),k(`close_transition_shown id=${n.id} reason=${r}`)}let l=n.target,a=Bo(t,l.packageName,k),c=Date.now(),d=f=>{if(k(`target_stop_wait_complete id=${n.id} package=${l.packageName} original_pids=${a.length===0?"none":a.join(",")} timed_out=${f} elapsed_ms=${Date.now()-c}`),on(t,l.packageName,r,k),cl(n.activityView,r),n.root!==null&&n.transition!==null&&(ln(n.root,n.transition),n.transition=null),n.root!==null)try{_e!==null&&_e.remove(n.root),k(`overlay_closed id=${n.id} reason=${r}`)}catch(p){k(`overlay_close_failed id=${n.id} reason=${r} error=${p}`)}n.root=null,n.windowParams=null,n.activityView=null,n.chrome!==null&&(n.chrome.release(),n.chrome=null),n.callback=null,n.listeners=[],n.closeHandler=null,n.closeRunnable=null,n.closePending=!1,Xn(ie,n),_e!==null&&_e.isEmpty()&&(_e.release(),_e=null),Qn(t,l.packageName,k),o!==void 0&&o()};if(Uo(t,l.packageName,r,k),a.length===0){d(!1);return}let u=ua(t,l.packageName,a,Am,Lm,k,d);n.closeHandler=u[0],n.closeRunnable=u[1]}function fl(t,e,n,r,o,i,s){if(Ce||Ze)return k(`target_launch_skipped source=${s} launch_pending=${Ce} create_pending=${Ze}`),!1;if(i===null&&(ie.length>=3||jt(ie,r.packageName)))return k(`target_launch_blocked source=${s} count=${ie.length} duplicate=${jt(ie,r.packageName)}`),!1;rr=r,da(t,r,k),Ce=!0;let l=++ze;return Ue!==null&&(We=ga(t,Ue,o,`\u6B63\u5728\u6253\u5F00 ${r.label}\u2026`),k(`launch_transition_shown location=picker component=${re(r)}`)),i!==null?gn(t,e,i,"switch_target",()=>{rl(t,e,n,r,o,l)},!1):rl(t,e,n,r,o,l),k(`target_launch_dispatched source=${s} component=${re(r)}`),!0}function Vt(t,e,n,r=null){if(Ce||Ze){k(`picker_show_skipped launch_pending=${Ce} create_pending=${Ze}`);return}if(r===null&&ie.length>=3){Pm(t,`\u6700\u591A\u53EF\u540C\u65F6\u6253\u5F00 ${3} \u4E2A\u5C0F\u7A97`),k(`picker_show_blocked limit=${3}`);return}if(Ue!==null){k("picker_show_skipped already_visible=true");return}let i=(hn.length===0?Jn(t,k):hn).filter(a=>!jt(ie,a.packageName,r));k(`launch_targets_cache_hit count=${i.length}`);let s=r===null?ll(n):di(r.geometry,n),l=va(t,s,i,r===null?rr:r.target,ii,sl,oi,k,{onClose(){if(Ce){k("picker_close_skipped launch_pending=true");return}pl(e,"cancel")},onSelect(a){if(Ce){k("picker_select_skipped launch_pending=true");return}l.stopPopulation(),fl(t,e,n,a,s,r,"picker")}});dl(e,l.root,l.params),Ue=l.root,mt=l,ci=l.retained,k(`picker_added count=${i.length} x=${l.params.x.value} y=${l.params.y.value} width=${s.width} height=${s.height} columns=${l.columns} icon=${l.iconSize} night=${l.night}`),_a(l,()=>mt===l)}function fn(t,e,n,r,o){let i=xe(Number(n.width.value),mn,r),s=xe(Number(n.height.value),_n,o),l=xe(t.geometry.x,0,r-i),a=xe(t.geometry.y,0,o-s);n.width.value=i,n.height.value=s,t.geometry={x:l,y:a,width:i,height:s},_e!==null&&_e.update(e,n,t.geometry)}function Dm(t,e,n,r,o,i,s,l){let a=0,c=0,d=0,u=0,f=!1,p=8;try{p=Number(_.use("android.view.ViewConfiguration").get(t).getScaledTouchSlop())}catch{p=8}return _.registerClass({name:`com.lingfans.probe.AlertActivityViewDrag${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(h,g){let y=Number(g.getActionMasked());if(y===0)return or(n,"header_touch"),a=Number(g.getRawX()),c=Number(g.getRawY()),d=n.geometry.x,u=n.geometry.y,f=!1,!0;if(y===2){let b=Number(g.getRawX())-a,w=Number(g.getRawY())-c;return!f&&Math.hypot(b,w)>p&&(f=!0,pn(n,"handle_drag_started")),f&&(n.geometry.x=Math.round(d+b),n.geometry.y=Math.round(u+w),fn(n,r,o,i,s)),!0}return y===1?(fn(n,r,o,i,s),f?k(`move_finished x=${n.geometry.x} y=${n.geometry.y} width=${o.width.value} height=${o.height.value}`):l(),f=!1,!0):y===3?(fn(n,r,o,i,s),f=!1,!0):!1}}}).$new()}function Vm(t,e,n,r,o,i,s){let l=0,a=0,c=0,d=0;return _.registerClass({name:`com.lingfans.probe.AlertActivityViewResize${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(f,p){let m=Number(p.getActionMasked());if(m===0)return or(e,"resize_touch"),l=Number(p.getRawX()),a=Number(p.getRawY()),c=Number(r.width.value),d=Number(r.height.value),!0;if(m===2){let h=o-e.geometry.x,g=i-e.geometry.y;return r.width.value=xe(Math.round(c+Number(p.getRawX())-l),mn,h),r.height.value=xe(Math.round(d+Number(p.getRawY())-a),_n,g),fn(e,n,r,o,i),!0}return m===1||m===3?(fn(e,n,r,o,i),dn(s,Number(r.width.value),Number(r.height.value),e.density,k),k(`resize_finished x=${e.geometry.x} y=${e.geometry.y} width=${r.width.value} height=${r.height.value}`),!0):!1}}}).$new()}function Bm(t,e,n,r,o){if(r.launchPending||r.closePending){k(`overlay_menu_skipped id=${r.id} launch_pending=${r.launchPending} close_pending=${r.closePending}`);return}if(r.menu!==null){pn(r,"toggle");return}for(let i of ie)i!==r&&pn(i,"other_menu_opened");r.menu=Ra(t,r.target,o,n,r.density,()=>{pn(r,"switch_selected"),Vt(t,e,n,r)},()=>{gn(t,e,r,"close")},i=>{nr=Ma(t,i,k),r.density=nr,dn(r.activityView,r.geometry.width,r.geometry.height,r.density,k)},()=>{r.menu=null}),k(`overlay_menu_shown id=${r.id}`)}function Um(){try{$t!==null&&$t.applyTheme(),mt!==null&&mt.applyTheme(),We!==null&&We.applyTheme();for(let t of ie)t.chrome!==null&&t.chrome.applyTheme(),t.transition!==null&&t.transition.applyTheme(),t.menu!==null&&t.menu.applyTheme();k("theme_refreshed")}catch(t){k(`theme_refresh_failed error=${t}`)}}function zm(t){if(tl!==null)return;let e=_.use("android.content.BroadcastReceiver"),r=_.registerClass({name:`com.lingfans.probe.AlertActivityViewTheme${Process.id}_${Date.now()}`,superClass:e,methods:{onReceive:[{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(i,s){(s===null?"":String(s.getAction()))==="android.intent.action.CONFIGURATION_CHANGED"&&Um()}}]}}).$new(),o=_.use("android.content.IntentFilter");t.registerReceiver(r,o.$new("android.intent.action.CONFIGURATION_CHANGED")),tl=r,k("theme_receiver_registered")}function hl(t,e,n){let r=Dt;if(r===null||nl!==null)return;let o=_.use("android.content.BroadcastReceiver"),s=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDebug${Process.id}_${Date.now()}`,superClass:o,methods:{onReceive:[{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(d,u){let f=u===null?"":String(u.getAction());if(f!==r.action)return;let p=_.use("android.os.SystemProperties");if(String(p.get(r.enabledProperty,"0"))!=="1"){k(`debug_command_rejected reason=disabled action=${f}`);return}let m=String(u.getStringExtra("command")||"status");if(m==="status"){let h=ie.map(g=>`${re(g.target)}@${g.displayId}`).join("|")||"none";k(`debug_status instances=${h} picker=${Ue!==null} launch_pending=${Ce} create_pending=${Ze}`);return}if(m==="picker"){Vt(t,e,n),k("debug_command_complete command=picker");return}if(m==="close_all"){let h=ie.slice();for(let g of h)gn(t,e,g,"debug_close_all");k(`debug_command_complete command=close_all count=${h.length}`);return}if(m==="launch"){let h=String(u.getStringExtra("component")||""),g=hn.length===0?Jn(t,k):hn,y=g.find(w=>re(w)===h)||g.find(w=>w.packageName===h)||(h.length===0?rr:null);if(y===null){k(`debug_command_failed command=launch reason=target_not_found requested=${h||"none"}`);return}let b=fl(t,e,n,y,ll(n),null,"debug_broadcast");k(`debug_command_complete command=launch result=${b} component=${re(y)}`);return}k(`debug_command_failed command=${m} reason=unsupported`)}}]}}).$new(),a=_.use("android.content.IntentFilter").$new(r.action),c=_.use("android.os.Build$VERSION");Number(c.SDK_INT.value)>=33?t.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(t,s,a,2):t.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(t,s,a),nl=s,k(`debug_receiver_registered action=${r.action}`)}function Gm(t,e,n){!n.launchPending||n.transactionId!==ze||(n.root!==null&&ln(n.root,n.transition),n.transition=null,n.launchPending=!1,Ce=!1,k(`target_launch_stable id=${n.id} component=${re(n.target)} display_id=${n.displayId} stable_ms=${Cm}`),n.listeners.push(...Ia(t,n.target,n.displayId,()=>n.root!==null&&!n.closePending,r=>{k(`runtime_escape_closing id=${n.id} expected_display=${n.displayId} actual=${r.join(",")}`),gn(t,e,n,"runtime_escape")},k)))}function tr(t,e,n,r,o){!r.launchPending||r.transactionId!==ze||(k(`target_launch_failed id=${r.id} component=${re(r.target)} reason=${o}`),r.transition!==null&&Yn(r.transition,"\u6253\u5F00\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"),We!==null&&ya(We,"\u6253\u5F00\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"),ze+=1,r.listeners.push(...Ta(()=>{if(r.root!==null){gn(t,e,r,"launch_failed",()=>{Ce=!1,Vt(t,e,n)},!1);return}Ue!==null&&(Ko(Ue,We),We=null),Xn(ie,r),Qn(t,r.target.packageName,k),Ce=!1,Vt(t,e,n)})))}function Jm(t,e,n,r){return{onReady(o){try{if(k(`activity_view_ready id=${r.id} component=${re(r.target)}`),_e!==null&&_e.refreshSurfaceLayers(),dn(o,r.geometry.width,r.geometry.height,r.density,k),on(t,r.target.packageName,"before_virtual_display_start",k),!r.launchPending||r.transactionId!==ze){k(`target_start_cancelled id=${r.id} component=${re(r.target)} reason=transaction_inactive`);return}if(r.displayId=ta(o,k),!Za(t,r.target.packageName,r.displayId,k)){tr(t,e,n,r,"display_bind_failed");return}let i=Qa(t,k);ia(o,la(r.target),r.displayId,k),r.listeners.push(...Xa(t,i,()=>ie.includes(r)&&r.root!==null&&!r.closePending&&r.transactionId===ze,k)),r.listeners.push(...Pa(o,r.geometry.width,r.geometry.height,r.density,200,k)),k(`target_start_requested id=${r.id} component=${re(r.target)}`),r.listeners.push(...Sa(t,r.target,r.displayId,()=>r.launchPending&&r.transactionId===ze,()=>Gm(t,e,r),s=>tr(t,e,n,r,s),k,()=>Rm(r.target,r.displayId)))}catch(i){tr(t,e,n,r,`start_error:${i}`)}},onDestroyed(o){k(`activity_view_destroyed id=${r.id}`)},onInteraction(){or(r,"content_touch")}}}function rl(t,e,n,r,o,i){if(Ze||i!==ze){k(`overlay_show_skipped create_pending=${Ze} transaction=${i} active=${ze}`),Ce=!1;return}if(ie.length>=3||jt(ie,r.packageName)){k(`overlay_show_blocked count=${ie.length} duplicate=${jt(ie,r.packageName)}`),Ce=!1,Vt(t,e,n);return}let s=Wa(r,di(o,n),nr,i);ie.push(s),Ha(t,r.packageName,k),on(t,r.packageName,"before_overlay_create",k),Ze=!0;let l=_.registerClass({name:`com.lingfans.probe.AlertActivityViewInstall${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){try{k("overlay_stage=resolve_classes");let d=_.use("android.widget.FrameLayout$LayoutParams");k("overlay_stage=create_child_params");let u=d.$new(s.geometry.width,s.geometry.height);s.windowParams=u;let f=Jm(t,e,n,s),p=Ca(t,f,ri,il,k),m=p.root,h=p.activityView;k("overlay_stage=create_listeners");let g=Dm(t,e,s,m,u,n.width,n.height,()=>{or(s,"menu_click"),Bm(t,e,n,s,p.handleView)}),y=Vm(e,s,m,u,n.width,n.height,h);p.handleView.setOnTouchListener(g),p.resizeView.setOnTouchListener(y),s.chrome=p.chrome,s.transition=an(t,s.geometry.width,s.geometry.height,`\u6B63\u5728\u6253\u5F00 ${s.target.label}\u2026`),m.addView(s.transition.root,d.$new(-1,-1)),k("overlay_stage=add_to_stack"),s.activityView=h,s.callback=f,s.listeners=[g,y,s.chrome],s.listeners.push(...Ba(m,()=>pl(e,"overlay_first_frame"),k)),_e===null&&(_e=qa(t,e,n.width,n.height,ii,sl,dl,ui,k)),_e.add(m,u,s.geometry,b=>h.setSurfaceLayer(b)),s.root=m,Ze=!1,k(`launch_transition_shown location=overlay id=${s.id} component=${re(s.target)}`),k(`overlay_added id=${s.id} count=${ie.length} type=${ii} x=${s.geometry.x} y=${s.geometry.y} width=${u.width.value} height=${u.height.value} min=${mn}x${_n}`)}catch(d){Ze=!1,cl(s.activityView,"create_failed"),s.activityView=null,s.windowParams=null,s.callback=null,s.listeners=[],s.chrome!==null&&(s.chrome.release(),s.chrome=null),s.transition=null,_e!==null&&_e.isEmpty()&&(_e.release(),_e=null);let u=d.stack;k(`overlay_create_failed id=${s.id} error=${d} stack=${u||"none"}`),tr(t,e,n,s,`overlay_create:${d}`)}}}}),a=_.use("android.os.Handler"),c=_.use("android.os.Looper");a.$new(c.getMainLooper()).post(l.$new())}function Hm(t){let e=_.registerClass({name:`com.lingfans.probe.AlertActivityViewController${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){try{let o=_.use("android.content.Context"),i=_.use("android.view.WindowManagerImpl"),s=_.retain(_.cast(t.getSystemService(o.WINDOW_SERVICE.value),i)),l=jm(s,t);si=t,ai=s,li=l,k(`controller_ready window_manager=${s.getClass().getName()} display=${l.width}x${l.height}`),$t!==null&&($t.release(),$t=null),$m(s),ie.splice(0,ie.length),_e=null,Ue=null,mt=null,ci=[],We=null,Ze=!1,Ce=!1,ze+=1,nr=xa(t,k);let a=Jn(t,k);hn=a,rr=ca(t,a,k);let c=Ja(t,k);Om(c);for(let u of c)Uo(t,u,"controller_recovery",k),on(t,u,"controller_recovery",k);Qn(t,null,k),zm(t),hl(t,s,l),$t=Va(t,s,l,ol,()=>Vt(t,s,l),k)}catch(o){let i=o.stack;k(`controller_install_failed error=${o} stack=${i||"none"}`)}}}}),n=_.use("android.os.Handler"),r=_.use("android.os.Looper");n.$new(r.getMainLooper()).post(e.$new())}_.perform(()=>{try{let t=_.use("android.os.Build$VERSION"),e=_.use("android.app.ActivityThread").currentApplication(),n=e===null?"unknown":String(e.getPackageName());if(k(`java_available android=${t.RELEASE.value} pid=${Process.id} package=${n}`),e===null||n!==el){k(`wrong_process package=${n} expected=${el}`);return}Hm(_.retain(e.getApplicationContext()))}catch(t){k(`fatal error=${t}`)}});var ml="opensource-system_alert_activityview_f410s_hook@3dce7e12b81835ae",Zm="F410S",Wm="com.zzh.superlingfans",qm="debug.lf.floating_av_state",Km="debug.lf.floating_av_pid",Ym="debug.lf.floating_av_version",Qm="debug.lf.floating_av_profile";al({action:"com.zzh.superlingfans.action.DEBUG_FLOATING_ACTIVITYVIEW",enabledProperty:"debug.lf.floating_av_debug",targetDisplayProperty:"debug.lf.floating_av_targets"});_.perform(()=>{let t=_.use("android.app.ActivityThread").currentApplication(),e=t===null?"":String(t.getPackageName());if(e!==Wm){console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_F410S] wrong_process package=${e}`);return}try{let n=_.use("android.os.SystemProperties");n.set(qm,"installed"),n.set(Km,String(Process.id)),n.set(Ym,ml),n.set(Qm,Zm)}catch(n){console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_F410S] marker_write_deferred error=${n}`)}console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_F410S] installed version=${ml}`)});})();
/* LINGFANS_SCRIPT_ID: system_alert_activityview_f410s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-system_alert_activityview_f410s_hook@3dce7e12b81835ae */
/* LINGFANS_PLAN_BINDING: plan.floating_av|runtime.floating_av.bb8a938f96c8ae46 */
