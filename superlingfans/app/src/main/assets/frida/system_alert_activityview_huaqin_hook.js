"use strict";(()=>{var Ol=Object.defineProperty;var Fl=(t,e)=>{for(var n in e)Ol(t,n,{get:e[n],enumerable:!0})};var Ke=[],je=[],cr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=cr.length;t<e;++t)Ke[t]=cr[t],je[cr.charCodeAt(t)]=t;je[45]=62;je[95]=63;function jl(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function $l(t,e,n){return(e+n)*3/4-n}function yi(t){let e=jl(t),n=e[0],r=e[1],o=new Uint8Array($l(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=je[t.charCodeAt(l)]<<18|je[t.charCodeAt(l+1)]<<12|je[t.charCodeAt(l+2)]<<6|je[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=je[t.charCodeAt(l)]<<2|je[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=je[t.charCodeAt(l)]<<10|je[t.charCodeAt(l+1)]<<4|je[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Dl(t){return Ke[t>>18&63]+Ke[t>>12&63]+Ke[t>>6&63]+Ke[t&63]}function Vl(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Dl(i))}return r.join("")}function dr(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(Vl(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Ke[i>>2]+Ke[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Ke[i>>10]+Ke[i>>4&63]+Ke[i<<2&63]+"=")}return r.join("")}function Ut(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,u=n?o-1:0,f=n?-1:1,p=t[e+u];for(u+=f,i=p&(1<<-d)-1,p>>=-d,d+=l;d>0;)i=i*256+t[e+u],u+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+u],u+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(p?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(p?-1:1)*s*Math.pow(2,i-r)}function ur(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,u=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,p=r?0:i-1,h=r?1:-1,m=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+u>=1?e+=f/a:e+=f*Math.pow(2,1-u),e*a>=2&&(s++,a/=2),s+u>=d?(l=0,s=d):s+u>=1?(l=(e*a-1)*Math.pow(2,o),s=s+u):(l=e*Math.pow(2,u-1)*Math.pow(2,o),s=0));o>=8;)t[n+p]=l&255,p+=h,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+p]=s&255,p+=h,s/=256,c-=8;t[n+p-h]|=m*128}var zl={INSPECT_MAX_BYTES:50},pr=2147483647;v.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(v.prototype,"parent",{enumerable:!0,get:function(){if(v.isBuffer(this))return this.buffer}});Object.defineProperty(v.prototype,"offset",{enumerable:!0,get:function(){if(v.isBuffer(this))return this.byteOffset}});function ot(t){if(t>pr)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,v.prototype),e}function v(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return _r(t)}return Ei(t,e,n)}v.poolSize=8192;function Ei(t,e,n){if(typeof t=="string")return Hl(t,e);if(ArrayBuffer.isView(t))return Jl(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return hr(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return v.from(r,e,n);let o=Zl(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return v.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}v.from=function(t,e,n){return Ei(t,e,n)};Object.setPrototypeOf(v.prototype,Uint8Array.prototype);Object.setPrototypeOf(v,Uint8Array);function Si(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Gl(t,e,n){return Si(t),t<=0?ot(t):e!==void 0?typeof n=="string"?ot(t).fill(e,n):ot(t).fill(e):ot(t)}v.alloc=function(t,e,n){return Gl(t,e,n)};function _r(t){return Si(t),ot(t<0?0:gr(t)|0)}v.allocUnsafe=function(t){return _r(t)};v.allocUnsafeSlow=function(t){return _r(t)};function Hl(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!v.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Ti(t,e)|0,r=ot(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function fr(t){let e=t.length<0?0:gr(t.length)|0,n=ot(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Jl(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return hr(e.buffer,e.byteOffset,e.byteLength)}return fr(t)}function hr(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,v.prototype),r}function Zl(t){if(v.isBuffer(t)){let e=gr(t.length)|0,n=ot(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?ot(0):fr(t);if(t.type==="Buffer"&&Array.isArray(t.data))return fr(t.data)}function gr(t){if(t>=pr)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+pr.toString(16)+" bytes");return t|0}v.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==v.prototype};v.compare=function(e,n){if(e instanceof Uint8Array&&(e=v.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=v.from(n,n.offset,n.byteLength)),!v.isBuffer(e)||!v.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};v.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};v.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return v.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=v.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(v.isBuffer(s)||(s=v.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(v.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Ti(t,e){if(v.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return mr(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Pi(t).length;default:if(o)return r?-1:mr(t).length;e=(""+e).toLowerCase(),o=!0}}v.byteLength=Ti;function Wl(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return oc(this,e,n);case"utf8":case"utf-8":return Ai(this,e,n);case"ascii":return nc(this,e,n);case"latin1":case"binary":return rc(this,e,n);case"base64":return ec(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ic(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}v.prototype._isBuffer=!0;function _t(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}v.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)_t(this,n,n+1);return this};v.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)_t(this,n,n+3),_t(this,n+1,n+2);return this};v.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)_t(this,n,n+7),_t(this,n+1,n+6),_t(this,n+2,n+5),_t(this,n+3,n+4);return this};v.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Ai(this,0,e):Wl.apply(this,arguments)};v.prototype.toLocaleString=v.prototype.toString;v.prototype.equals=function(e){if(!v.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:v.compare(this,e)===0};v.prototype.inspect=function(){let e="",n=zl.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};v.prototype[Symbol.for("nodejs.util.inspect.custom")]=v.prototype.inspect;v.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=v.from(e,e.offset,e.byteLength)),!v.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let u=0;u<a;++u)if(c[u]!==d[u]){s=c[u],l=d[u];break}return s<l?-1:l<s?1:0};function Ii(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=v.from(e,r)),v.isBuffer(e))return e.length===0?-1:vi(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):vi(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function vi(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,u){return i===1?d[u]:d.readUInt16BE(u*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let u=0;u<l;u++)if(a(t,c+u)!==a(e,u)){d=!1;break}if(d)return c}return-1}v.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};v.prototype.indexOf=function(e,n,r){return Ii(this,e,n,r,!0)};v.prototype.lastIndexOf=function(e,n,r){return Ii(this,e,n,r,!1)};function ql(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function Kl(t,e,n,r){return wn(mr(e,t.length-n),t,n,r)}function Yl(t,e,n,r){return wn(cc(e),t,n,r)}function Ql(t,e,n,r){return wn(Pi(e),t,n,r)}function Xl(t,e,n,r){return wn(dc(e,t.length-n),t,n,r)}v.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return ql(this,e,n,r);case"utf8":case"utf-8":return Kl(this,e,n,r);case"ascii":case"latin1":case"binary":return Yl(this,e,n,r);case"base64":return Ql(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Xl(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};v.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function ec(t,e,n){return e===0&&n===t.length?dr(t):dr(t.slice(e,n))}function Ai(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,u;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(u=(i&31)<<6|a&63,u>127&&(s=u));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(u=(i&15)<<12|(a&63)<<6|c&63,u>2047&&(u<55296||u>57343)&&(s=u));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(u=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,u>65535&&u<1114112&&(s=u))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return tc(r)}var bi=4096;function tc(t){let e=t.length;if(e<=bi)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=bi));return n}function nc(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function rc(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function oc(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=uc[t[i]];return o}function ic(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}v.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,v.prototype),o};function Ee(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}v.prototype.readUintLE=v.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};v.prototype.readUintBE=v.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};v.prototype.readUint8=v.prototype.readUInt8=function(e,n){return e=e>>>0,n||Ee(e,1,this.length),this[e]};v.prototype.readUint16LE=v.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||Ee(e,2,this.length),this[e]|this[e+1]<<8};v.prototype.readUint16BE=v.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||Ee(e,2,this.length),this[e]<<8|this[e+1]};v.prototype.readUint32LE=v.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};v.prototype.readUint32BE=v.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};v.prototype.readBigUInt64LE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&zt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};v.prototype.readBigUInt64BE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&zt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};v.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};v.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||Ee(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};v.prototype.readInt8=function(e,n){return e=e>>>0,n||Ee(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};v.prototype.readInt16LE=function(e,n){e=e>>>0,n||Ee(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};v.prototype.readInt16BE=function(e,n){e=e>>>0,n||Ee(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};v.prototype.readInt32LE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};v.prototype.readInt32BE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};v.prototype.readBigInt64LE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&zt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};v.prototype.readBigInt64BE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&zt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};v.prototype.readFloatLE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),Ut(this,e,!0,23,4)};v.prototype.readFloatBE=function(e,n){return e=e>>>0,n||Ee(e,4,this.length),Ut(this,e,!1,23,4)};v.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||Ee(e,8,this.length),Ut(this,e,!0,52,8)};v.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||Ee(e,8,this.length),Ut(this,e,!1,52,8)};function ke(t,e,n,r,o,i){if(!v.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}v.prototype.writeUintLE=v.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ke(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};v.prototype.writeUintBE=v.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ke(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};v.prototype.writeUint8=v.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,1,255,0),this[n]=e&255,n+1};v.prototype.writeUint16LE=v.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};v.prototype.writeUint16BE=v.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};v.prototype.writeUint32LE=v.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};v.prototype.writeUint32BE=v.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Li(t,e,n,r,o){Mi(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Ci(t,e,n,r,o){Mi(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}v.prototype.writeBigUInt64LE=function(e,n=0){return Li(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};v.prototype.writeBigUInt64BE=function(e,n=0){return Ci(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};v.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ke(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};v.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ke(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};v.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};v.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};v.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};v.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};v.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ke(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};v.prototype.writeBigInt64LE=function(e,n=0){return Li(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};v.prototype.writeBigInt64BE=function(e,n=0){return Ci(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function ki(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Ni(t,e,n,r,o){return e=+e,n=n>>>0,o||ki(t,e,n,4,34028234663852886e22,-34028234663852886e22),ur(t,e,n,r,23,4),n+4}v.prototype.writeFloatLE=function(e,n,r){return Ni(this,e,n,!0,r)};v.prototype.writeFloatBE=function(e,n,r){return Ni(this,e,n,!1,r)};function xi(t,e,n,r,o){return e=+e,n=n>>>0,o||ki(t,e,n,8,17976931348623157e292,-17976931348623157e292),ur(t,e,n,r,52,8),n+8}v.prototype.writeDoubleLE=function(e,n,r){return xi(this,e,n,!0,r)};v.prototype.writeDoubleBE=function(e,n,r){return xi(this,e,n,!1,r)};v.prototype.copy=function(e,n,r,o){if(!v.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};v.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!v.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=v.isBuffer(e)?e:v.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var It={};function yr(t,e,n){It[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}yr("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);yr("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);yr("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=wi(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=wi(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function wi(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function sc(t,e,n){At(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&zt(e,t.length-(n+1))}function Mi(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new It.ERR_OUT_OF_RANGE("value",l,t)}sc(r,o,i)}function At(t,e){if(typeof t!="number")throw new It.ERR_INVALID_ARG_TYPE(e,"number",t)}function zt(t,e,n){throw Math.floor(t)!==t?(At(t,n),new It.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new It.ERR_BUFFER_OUT_OF_BOUNDS:new It.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var ac=/[^+/0-9A-Za-z-_]/g;function lc(t){if(t=t.split("=")[0],t=t.trim().replace(ac,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function mr(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function cc(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function dc(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Pi(t){return yi(lc(t))}function wn(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var uc=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var Vn={};Fl(Vn,{ArtMethod:()=>Mn,ArtStackVisitor:()=>Yr,DVM_JNI_ENV_OFFSET_SELF:()=>ts,HandleVector:()=>Kt,VariableSizedHandleScope:()=>Yt,backtrace:()=>fo,deoptimizeBootImage:()=>yo,deoptimizeEverything:()=>go,deoptimizeMethod:()=>_o,ensureClassInitialized:()=>Ru,getAndroidApiLevel:()=>me,getAndroidVersion:()=>Qt,getApi:()=>Q,getArtApexVersion:()=>io,getArtClassSpec:()=>ao,getArtFieldSpec:()=>$n,getArtMethodSpec:()=>Me,getArtThreadFromEnv:()=>Dn,getArtThreadSpec:()=>kt,makeArtClassLoaderVisitor:()=>po,makeArtClassVisitor:()=>uo,makeMethodMangler:()=>Lp,makeObjectVisitorPredicate:()=>bo,revertGlobalPatches:()=>ho,translateMethod:()=>Cp,withAllArtThreadsSuspended:()=>co,withRunnableArtThread:()=>$e});var{pageSize:vr,pointerSize:pc}=Process,br=class{constructor(e){this.sliceSize=e,this.slicesPerPage=vr/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<vr){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),u=o||c.and(l).isNull();if(d&&u)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(vr,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Ri(o.sub(e)),l=Ri(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Ri(t){let e=pc===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function wr(t){return new br(t)}function Ae(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var En={v1_0:805371904,v1_2:805372416},Sn={canTagObjects:1},{pointerSize:fc}=Process,hc={exceptions:"propagate"};function it(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}it.prototype.deallocate=Gt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});it.prototype.getLoadedClasses=Gt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);Ae("EnvJvmti::getLoadedClasses",r)});it.prototype.iterateOverInstancesOfClass=Gt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);Ae("EnvJvmti::iterateOverInstancesOfClass",i)});it.prototype.getObjectsWithTags=Gt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);Ae("EnvJvmti::getObjectsWithTags",s)});it.prototype.addCapabilities=Gt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function Gt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*fc).readPointer(),e,n,hc));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function st(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function Se(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function k(t,e){this.handle=t,this.vm=e}var Tn=Process.pointerSize,ut=2,mc=28,_c=34,gc=37,yc=40,vc=43,bc=46,wc=49,Ec=52,Sc=55,Tc=58,Ic=61,Ac=64,Lc=67,Cc=70,kc=73,Nc=76,xc=79,Mc=82,Pc=85,Rc=88,Oc=91,Fc=114,jc=117,$c=120,Dc=123,Vc=126,Bc=129,Uc=132,zc=135,Gc=138,Hc=141,Jc=95,Zc=96,Wc=97,qc=98,Kc=99,Yc=100,Qc=101,Xc=102,ed=103,td=104,nd=105,rd=106,od=107,id=108,sd=109,ad=110,ld=111,cd=112,dd=145,ud=146,pd=147,fd=148,hd=149,md=150,_d=151,gd=152,yd=153,vd=154,bd=155,wd=156,Ed=157,Sd=158,Td=159,Id=160,Ad=161,Ld=162,Cd={pointer:_c,uint8:gc,int8:yc,uint16:vc,int16:bc,int32:wc,int64:Ec,float:Sc,double:Tc,void:Ic},kd={pointer:Ac,uint8:Lc,int8:Cc,uint16:kc,int16:Nc,int32:xc,int64:Mc,float:Pc,double:Rc,void:Oc},Nd={pointer:Fc,uint8:jc,int8:$c,uint16:Dc,int16:Vc,int32:Bc,int64:Uc,float:zc,double:Gc,void:Hc},xd={pointer:Jc,uint8:Zc,int8:Wc,uint16:qc,int16:Kc,int32:Yc,int64:Qc,float:Xc,double:ed},Md={pointer:td,uint8:nd,int8:rd,uint16:od,int16:id,int32:sd,int64:ad,float:ld,double:cd},Pd={pointer:dd,uint8:ud,int8:pd,uint16:fd,int16:hd,int32:md,int64:_d,float:gd,double:yd},Rd={pointer:vd,uint8:bd,int8:wd,uint16:Ed,int16:Sd,int32:Td,int64:Id,float:Ad,double:Ld},Fi={exceptions:"propagate"},Er=null,Pr=[];k.dispose=function(t){Pr.forEach(t.deleteGlobalRef,t),Pr=[]};function gt(t){return Pr.push(t),t}function In(t){return Er===null&&(Er=t.handle.readPointer()),Er}function D(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(In(this).add(t*Tn).readPointer(),e,n,Fi));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}k.prototype.getVersion=D(4,"int32",["pointer"],function(t){return t(this.handle)});k.prototype.findClass=D(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});k.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Od(this.vm,e)),o};function Od(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}k.prototype.fromReflectedMethod=D(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.fromReflectedField=D(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.toReflectedMethod=D(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});k.prototype.getSuperclass=D(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.isAssignableFrom=D(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});k.prototype.toReflectedField=D(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});k.prototype.throw=D(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.exceptionOccurred=D(15,"pointer",["pointer"],function(t){return t(this.handle)});k.prototype.exceptionDescribe=D(16,"void",["pointer"],function(t){t(this.handle)});k.prototype.exceptionClear=D(17,"void",["pointer"],function(t){t(this.handle)});k.prototype.pushLocalFrame=D(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.popLocalFrame=D(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.newGlobalRef=D(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.deleteGlobalRef=D(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});k.prototype.deleteLocalRef=D(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});k.prototype.isSameObject=D(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});k.prototype.newLocalRef=D(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.allocObject=D(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.getObjectClass=D(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.isInstanceOf=D(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});k.prototype.getMethodId=D(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});k.prototype.getFieldId=D(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});k.prototype.getIntField=D(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});k.prototype.getStaticMethodId=D(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});k.prototype.getStaticFieldId=D(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});k.prototype.getStaticIntField=D(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});k.prototype.getStringLength=D(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.getStringChars=D(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.releaseStringChars=D(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});k.prototype.newStringUtf=D(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});k.prototype.getStringUtfChars=D(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.releaseStringUtfChars=D(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});k.prototype.getArrayLength=D(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.newObjectArray=D(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});k.prototype.getObjectArrayElement=D(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});k.prototype.setObjectArrayElement=D(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});k.prototype.newBooleanArray=D(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newByteArray=D(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newCharArray=D(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newShortArray=D(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newIntArray=D(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newLongArray=D(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newFloatArray=D(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.newDoubleArray=D(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});k.prototype.getBooleanArrayElements=D(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getByteArrayElements=D(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getCharArrayElements=D(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getShortArrayElements=D(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getIntArrayElements=D(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getLongArrayElements=D(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getFloatArrayElements=D(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.getDoubleArrayElements=D(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});k.prototype.releaseBooleanArrayElements=D(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseByteArrayElements=D(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseCharArrayElements=D(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseShortArrayElements=D(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseIntArrayElements=D(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseLongArrayElements=D(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseFloatArrayElements=D(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.releaseDoubleArrayElements=D(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ut)});k.prototype.getByteArrayRegion=D(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setBooleanArrayRegion=D(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setByteArrayRegion=D(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setCharArrayRegion=D(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setShortArrayRegion=D(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setIntArrayRegion=D(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setLongArrayRegion=D(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setFloatArrayRegion=D(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.setDoubleArrayRegion=D(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});k.prototype.registerNatives=D(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});k.prototype.monitorEnter=D(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.monitorExit=D(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.getDirectBufferAddress=D(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});k.prototype.getObjectRefType=D(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Oi=new Map;function An(t,e,n,r){return Or(this,"p",jd,t,e,n,r)}function Rr(t,e,n,r){return Or(this,"v",$d,t,e,n,r)}function Fd(t,e,n,r){return Or(this,"n",Dd,t,e,n,r)}function Or(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Oi.get(l);return a===void 0&&(a=n(t,r,o,i,Fi),Oi.set(l,a)),a}function jd(t,e,n,r,o){return new NativeFunction(In(t).add(e*Tn).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function $d(t,e,n,r,o){return new NativeFunction(In(t).add(e*Tn).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function Dd(t,e,n,r,o){return new NativeFunction(In(t).add(e*Tn).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}k.prototype.constructor=function(t,e){return Rr.call(this,mc,"pointer",t,e)};k.prototype.vaMethod=function(t,e,n){let r=Cd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Rr.call(this,r,t,e,n)};k.prototype.nonvirtualVaMethod=function(t,e,n){let r=kd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Fd.call(this,r,t,e,n)};k.prototype.staticVaMethod=function(t,e,n){let r=Nd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Rr.call(this,r,t,e,n)};k.prototype.getField=function(t){let e=xd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return An.call(this,e,t,[])};k.prototype.getStaticField=function(t){let e=Pd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return An.call(this,e,t,[])};k.prototype.setField=function(t){let e=Md[t];if(e===void 0)throw new Error("Unsupported type: "+t);return An.call(this,e,"void",[t])};k.prototype.setStaticField=function(t){let e=Rd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return An.call(this,e,"void",[t])};var Sr=null;k.prototype.javaLangClass=function(){if(Sr===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Sr={handle:gt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Sr};var Tr=null;k.prototype.javaLangObject=function(){if(Tr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Tr={handle:gt(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Tr};var Ir=null;k.prototype.javaLangReflectConstructor=function(){if(Ir===null){let t=this.findClass("java/lang/reflect/Constructor");try{Ir={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Ir};var Ar=null;k.prototype.javaLangReflectMethod=function(){if(Ar===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Ar={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Ar};var Lr=null;k.prototype.javaLangReflectField=function(){if(Lr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Lr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Lr};var Cr=null;k.prototype.javaLangReflectTypeVariable=function(){if(Cr===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Cr={handle:gt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Cr};var kr=null;k.prototype.javaLangReflectWildcardType=function(){if(kr===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);kr={handle:gt(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return kr};var Nr=null;k.prototype.javaLangReflectGenericArrayType=function(){if(Nr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Nr={handle:gt(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Nr};var xr=null;k.prototype.javaLangReflectParameterizedType=function(){if(xr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);xr={handle:gt(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return xr};var Mr=null;k.prototype.javaLangString=function(){if(Mr===null){let t=this.findClass("java/lang/String");try{Mr={handle:gt(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Mr};k.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};k.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};k.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};k.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};k.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};k.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};k.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var ji=65542,Lt=Process.pointerSize,Fr=Process.getCurrentThreadId(),yt=new Map,Ht=new Map;function Ye(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*Lt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*Lt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*Lt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),u=d!==null;u||(d=this.attachCurrentThread(),yt.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===Fr;if(f||this.unlink(a),!u&&!f){let p=yt.get(a);yt.delete(a),p&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(Lt);return Ae("VM::AttachCurrentThread",n(e,l,NULL)),new k(l.readPointer(),this)},this.detachCurrentThread=function(){Ae("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();yt.has(l)&&yt.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(Lt),c=o(e,a,ji);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return Ae("VM::GetEnv",c),new k(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(ji);return l===null?null:new k(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(Lt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Ht.get(l);c===void 0?Ht.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Ht.get(l);a[1]===1?Ht.delete(l):a[1]--};function s(l){let a=Ht.get(l);return a===void 0?null:a[0]}i.call(this)}Ye.dispose=function(t){yt.get(Fr)===!0&&(yt.delete(Fr),t.detachCurrentThread())};var Vd=4,R=Process.pointerSize,{readU32:Bd,readPointer:Ud,writeU32:zd,writePointer:Gd}=NativePointer.prototype,Hd=1,Jd=8,Zd=16,Nn=256,Wd=524288,qd=2097152,es=1073741824,Kd=524288,Yd=134217728,$i=1048576,Qd=2097152,Xd=268435456,eu=268435456,tu=0,Zr=3,Wr=5,oo=ptr(1).not(),nu=2147467263,ru=4294963200,jn=17*R,ou=18*R,ts=12,iu=112,su=116,au=0,$r=56,Di=4,lu=8,cu=10,du=12,uu=14,pu=28,fu=36,hu=0,mu=1,_u=2,gu=3,yu=4,vu=5,bu=6,wu=7,Vi=2147483648,Eu=28,qt=3*R,Su=3*R,Tu=1,Iu=1,ns=Se(Fu),Au=Se(qu),Me=Se(Yu),kt=Se(Qu),Lu=Se(Xu),Cu=Se(lp),Qt=Se(rp),rs=Se(op),me=Se(ip),io=Se(sp),ku=Se(pp),Nu=Process.arch==="ia32"?Qp:Yp,ce={exceptions:"propagate"},Jt={},Dr=null,Vr=null,os=null,ye=null,so=[],xn=new Map,is=[],Br=null,Bi=0,Ui=!1,zi=!1,Zt=null,xu=[],Ur=null,Ln=null;function Q(){return Dr===null&&(Dr=Mu()),Dr}function Mu(){let t=Process.enumerateModules().filter(p=>/^lib(art|dvm).so$/.test(p.name)).filter(p=>!/\/system\/fake-libs/.test(p.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(p){let{module:h}=this,m=h.findExportByName(p);return m===null&&(m=h.findSymbolByName(p)),m},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(p){this.artInterpreterToCompiledCodeBridge=p},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(p){this["art::IndirectReferenceTable::Add"]=new NativeFunction(p,"pointer",["pointer","uint","pointer"],ce)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(p){this["art::IndirectReferenceTable::Add"]=new NativeFunction(p,"pointer",["pointer","uint","pointer"],ce)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(p){let h;me()>=26?h=Nu(p,["pointer","pointer"]):h=new NativeFunction(p,"pointer",["pointer","pointer"],ce),this["art::JavaVMExt::DecodeGlobal"]=function(m,g,y){return h(m,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(p){let h=new NativeFunction(p,"void",["pointer"],ce);this["art::ThreadList::SuspendAll"]=function(m,g,y){return h(m)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(p){let h=new NativeFunction(p,"void",["pointer","pointer","pointer"],ce);this["art::ClassLinker::VisitClasses"]=function(m,g){h(m,g,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(p){let h=new NativeFunction(p,"void",["pointer","pointer","pointer","bool","int","pointer"],ce);this["art::gc::Heap::GetInstances"]=function(m,g,y,b,E){h(m,g,y,0,b,E)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(p){this["art::StackVisitor::DescribeLocation"]=kn(p,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(p){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=up(p)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(p){this["art::mirror::Class::GetDescriptor"]=p},_ZN3art6mirror5Class11GetLocationEv:function(p){this["art::mirror::Class::GetLocation"]=kn(p,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(p){this["art::ArtMethod::PrettyMethod"]=kn(p,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(p){this["art::ArtMethod::PrettyMethodNullSafe"]=kn(p,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(p){this["art::mirror::Object::Clone"]=new NativeFunction(p,"pointer",["pointer","pointer"],ce)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(p){let h=new NativeFunction(p,"pointer",["pointer","pointer","pointer"],ce);this["art::mirror::Object::Clone"]=function(m,g){let y=NULL;return h(m,g,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(p){let h=new NativeFunction(p,"pointer",["pointer","pointer","uint"],ce);this["art::mirror::Object::Clone"]=function(m,g){return h(m,g,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(p){let h=new NativeFunction(p,"void",["pointer"],ce);this["art::Instrumentation::DeoptimizeEverything"]=function(m,g){h(m)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(p){this.isJdwpStarted=()=>!p.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(p){this.isDebuggerActive=()=>!!p.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(p){this.gDvmJni=p},gDvm:function(p){this.gDvm=p}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[p,h]of Object.entries(s)){let m=o.find(p);m!==null?typeof h=="function"?h.call(o,m):o[h[0]]=new NativeFunction(m,h[1],h[2],ce):a.has(p)||c.push(p)}for(let[p,h]of Object.entries(l)){let m=o.find(p);m!==null?h.call(o,m):a.has(p)||c.push(p)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(R),u=Memory.alloc(Vd);if(Ae("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,u)),u.readInt()===0)return null;if(o.vm=d.readPointer(),r){let p=me(),h;p>=27?h=33554432:p>=24?h=16777216:h=0,o.kAccCompileDontBother=h;let m=o.vm.add(R).readPointer();o.artRuntime=m;let g=ns(o),y=g.offset,b=y.instrumentation;o.artInstrumentation=b!==null?m.add(b):null,io()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=m.add(y.heap).readPointer(),o.artThreadList=m.add(y.threadList).readPointer();let I=m.add(y.classLinker).readPointer(),x=Ku(m,g).offset,C=I.add(x.quickResolutionTrampoline).readPointer(),M=I.add(x.quickImtConflictTrampoline).readPointer(),P=I.add(x.quickGenericJniTrampoline).readPointer(),w=I.add(x.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:I,quickResolutionTrampoline:C,quickImtConflictTrampoline:M,quickGenericJniTrampoline:P,quickToInterpreterBridgeTrampoline:w};let S=new Ye(o);o.artQuickGenericJniTrampoline=zr(P,S),o.artQuickToInterpreterBridge=zr(w,S),o.artQuickResolutionTrampoline=zr(C,S),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Hp(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Jp(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ye=mp(o,S),Kp(o);let L=null;Object.defineProperty(o,"jvmti",{get(){return L===null&&(L=[Pu(S,this.artRuntime)]),L[0]}})}let f=e.enumerateImports().filter(p=>p.name.indexOf("_Z")===0).reduce((p,h)=>(p[h.name]=h.address,p),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],ce),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],ce),os=r?eo:to,o}function Pu(t,e){let n=null;return t.perform(()=>{let r=Q().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(R);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=En.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new it(a,t);let c=Memory.alloc(8);c.writeU64(Sn.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Ru(t,e){Q().flavor==="art"&&t.getClassName(e)}function Ou(t){return{offset:R===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Fu(t){let e=t.vm,n=t.artRuntime,r=R===4?200:384,o=r+100*R,i=me(),s=rs(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=R)if(n.add(d).readPointer().equals(e)){let f,p=null;i>=33||s==="Tiramisu"||l?(f=[d-4*R],p=d-R):i>=30||s==="R"?(f=[d-3*R,d-4*R],p=d-R):i>=29?f=[d-2*R]:i>=27?f=[d-qt-3*R]:f=[d-qt-2*R];for(let h of f){let m=h-R,g=m-R,y;l?y=g-9*R:i>=24?y=g-8*R:i>=23?y=g-7*R:y=g-4*R;let b={offset:{heap:y,threadList:g,internTable:m,classLinker:h,jniIdManager:p}};if(ss(n,b)!==null){a=b;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=io()>=36e7;return a.offset.instrumentation=c?Uu(t):$u(t),a.offset.jniIdsIndirection=Ju(t),a}var ju={ia32:Gi,x64:Gi,arm:Du,arm64:Vu};function $u(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:st(e,ju[Process.arch],{limit:30})}function Gi(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Du(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function Vu(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Bu={ia32:Hi,x64:Hi,arm:zu,arm64:Gu};function Uu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:st(e,Bu[Process.arch],{limit:30})}function Hi(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function zu(t){return null}function Gu(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Hu={ia32:Ji,x64:Ji,arm:Zu,arm64:Wu};function Ju(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=st(e,Hu[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Ji(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Zu(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Wu(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function qu(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${R}-${me()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Ku(t,e){let n=ss(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function ss(t,e){if(Vr!==null)return Vr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=R===4?100:200,l=s+100*R,a=me(),c=null;for(let d=s;d!==l;d+=R)if(o.add(d).readPointer().equals(i)){let f;a>=30||rs()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let p=d+f*R,h;a>=23?h=p-2*R:h=p-3*R,c={offset:{quickResolutionTrampoline:h,quickImtConflictTrampoline:p-R,quickGenericJniTrampoline:p,quickToInterpreterBridgeTrampoline:p+R}};break}return c!==null&&(Vr=c),c}function ao(t){let n=null;return t.perform(r=>{let o=$n(t),i=Me(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:R,artArrayEntrySize:i.size,artArrayMax:100},a=(f,p,h)=>{let m=f.add(p).readPointer();if(m.isNull())return null;let g=h===4?m.readU32():m.readU64().valueOf();return g<=0?null:{length:g,data:m.add(h)}},c=(f,p,h,m)=>{try{let g=a(f,p,m.artArrayLengthSize);if(g===null)return!1;let y=Math.min(g.length,m.artArrayMax);for(let b=0;b!==y;b++)if(g.data.add(b*m.artArrayEntrySize).equals(h))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),u=r.newGlobalRef(d);try{let f;$e(t,r,P=>{f=Q()["art::JavaVMExt::DecodeGlobal"](t,P,u)});let p=qi(r.getFieldId(u,"name","Ljava/lang/String;")),h=qi(r.getStaticFieldId(u,"MAX_PRIORITY","I")),m=-1,g=-1;for(let P=0;P!==256;P+=4)m===-1&&c(f,P,h,s)&&(m=P),g===-1&&c(f,P,p,s)&&(g=P);if(g===-1||m===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=g!==m?m:0,b=g,E=-1,I=mo(r.getMethodId(u,"getName","()Ljava/lang/String;"));for(let P=0;P!==256;P+=4)E===-1&&c(f,P,I,l)&&(E=P);if(E===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let x=-1,M=a(f,E,l.artArrayLengthSize).length;for(let P=E;P!==256;P+=4)if(f.add(P).readU16()===M){x=P;break}if(x===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:b,methods:E,sfields:y,copiedMethodsOffset:x}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(u)}}),n}function Yu(t){let e=Q(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=mo(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=me(),d=c<=21?8:R,u=Hd|Jd|Zd|Nn,f=~(es|Xd|Qd)>>>0,p=null,h=null,m=2;for(let b=0;b!==64&&m!==0;b+=4){let E=i.add(b);if(p===null){let I=E.readPointer();I.compare(l)>=0&&I.compare(a)<0&&(p=b,m--)}h===null&&(E.readU32()&f)===u&&(h=b,m--)}if(m!==0)throw new Error("Unable to determine ArtMethod field offsets");let g=p+d;n={size:c<=21?g+32:g+R,offset:{jniCode:p,quickCode:g,accessFlags:h}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=p-d)}),n}function $n(t){let e=me();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Qu(t){let e=me(),n;return t.perform(r=>{let o=Dn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,u=null;for(let f=144;f!==256;f+=R)if(o.add(f).readPointer().equals(i)){l=f-6*R,d=f-4*R,u=f+2*R,e<=22&&(l-=R,s=l-R-9*8-3*4,a=f+6*R,d-=R,u-=R),c=f+9*R,e<=22&&(c+=2*R+4,R===8&&(c+=4)),e>=23&&(c+=R);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:u}}}),n}function Xu(){return me()>=23?{offset:{topQuickFrame:0,link:R}}:{offset:{topQuickFrame:2*R,link:0}}}var ep={ia32:Zi,x64:Zi,arm:tp,arm64:np};function zr(t,e){let n;return e.perform(r=>{let o=Dn(r),i=ep[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function Zi(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function tp(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function np(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Dn(t){return t.handle.add(R).readPointer()}function rp(){return lo("ro.build.version.release")}function op(){return lo("ro.build.version.codename")}function ip(){return parseInt(lo("ro.build.version.sdk"),10)}function sp(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Wi()}catch{return Wi()}}function Wi(){return me()*1e7}var Gr=null,ap=92;function lo(t){Gr===null&&(Gr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ce));let e=Memory.alloc(ap);return Gr(Memory.allocUtf8String(t),e),e.readUtf8String()}function $e(t,e,n){let r=Cu(t,e),o=Dn(e).toString();if(Jt[o]=n,r(e.handle),Jt[o]!==void 0)throw delete Jt[o],new Error("Unable to perform state transition; please file a bug")}function lp(t,e){let n=new NativeCallback(cp,"void",["pointer"]);return cs(t,e,n)}function cp(t){let e=t.toString(),n=Jt[e];delete Jt[e],n(t)}function co(t){let e=Q(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var qr=class{constructor(e){let n=Memory.alloc(4*R),r=n.add(R);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*R).writePointer(o),this.handle=n,this._onVisit=o}};function uo(t){return Q()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new qr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Kr=class{constructor(e){let n=Memory.alloc(4*R),r=n.add(R);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*R).writePointer(o),this.handle=n,this._onVisit=o}};function po(t){return new Kr(t)}var dp={"include-inlined-frames":0,"skip-inlined-frames":1},Yr=class{constructor(e,n,r,o=0,i=!0){let s=Q(),l=512,a=3*R,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,dp[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let u=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*R).writePointer(u),this.handle=c,this._onVisitFrame=u;let f=c.add(R===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(R),this._curQuickFramePc=f.add(2*R),this._curOatQuickMethodHeader=f.add(3*R),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Q()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Mn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new On;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Mn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new On;return Q()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function up(t){return function(e){let n=Memory.alloc(12);return ku(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function pp(t){let e=NULL;switch(Process.arch){case"ia32":e=Ct(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=Ct(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=Ct(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=Ct(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ce)}var fp={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Qr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function Ct(t,e){Br===null&&(Br=Memory.alloc(Process.pageSize));let n=Br.add(Bi),r=Process.arch,o=Qr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Bi+=t,r==="arm"?n.or(1):n}function hp(t,e){_p(e),wp(e)}function mp(t,e){let n=kt(e).offset,r=Lu().offset,o=`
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
`,i=8,s=R,l=R,a=R,d=Memory.alloc(i+s+l+a),u=d.add(i),f=u.add(s),p=f.add(l),h=t.find(R===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),m=new CModule(o,{lock:d,methods:u,replacements:f,last_seen_art_method:p,get_oat_quick_method_header_impl:h??ptr("0xdeadbeef")}),g={exceptions:"propagate",scheduling:"exclusive"};return{handle:m,replacedMethods:{isReplacement:new NativeFunction(m.is_replacement_method,"bool",["pointer"],g),get:new NativeFunction(m.get_replacement_method,"pointer",["pointer"],g),set:new NativeFunction(m.set_replacement_method,"void",["pointer","pointer"],g),synchronize:new NativeFunction(m.synchronize_replacement_methods,"void",["uint","pointer","pointer"],g),delete:new NativeFunction(m.delete_replacement_method,"void",["pointer"],g),translate:new NativeFunction(m.translate_method,"pointer",["pointer"],g),findReplacementFromQuickCode:m.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:h,hooks:{Interpreter:{doCall:m.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:m.on_art_method_get_oat_quick_method_header,prettyMethod:m.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:m.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:m.on_leave_gc_concurrent_copying_copying_phase}}}}}function _p(t){zi||(zi=!0,gp(t),yp(),vp(),bp())}function gp(t){let e=Q();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Rn(r);o.activate(t),is.push(o)})}function yp(){let t=Q(),e=me(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ye.hooks.Interpreter.doCall)}function vp(){let t=Q(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Me(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ye.replacedMethods.synchronize(i,r,o)}})}function bp(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Q(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Me(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ye.replacedMethods.synchronize(c,l,a)});return}}function wp(t){if(Ui)return;if(Ui=!0,!Sp()){let{getOatQuickMethodHeaderImpl:i}=ye;if(i===null)return;try{Interceptor.replace(i,ye.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=me(),n=null,r=Q();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ye.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ye.hooks.Gc.runFlip)}var Ep={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Hr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Hr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Hr}],instrument:Ip},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Jr},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Jr},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Jr}],instrument:Ap}};function Hr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,u;return l.mnemonic==="beq"?(d=c,u=a):(d=a,u=c),st(d.or(1),f,{limit:3});function f(p){let{mnemonic:h}=p;if(!(h==="ldr"||h==="ldr.w"))return null;let{base:m,disp:g}=p.operands[1].value;return m===i&&g===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:u}}:null}}function Jr({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),st(c,u,{limit:3});function u(f){if(f.mnemonic!=="ldr")return null;let{base:p,disp:h}=f.operands[1].value;return p===o&&h===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Sp(){if(me()<31)return!1;let t=Ep[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Tp})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Q().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Tp(){return{}}var Pn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Ip({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let h=0;h!==2;h++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let u=["r0","r1","r2","r3"];a.putPushRegs(u),a.putCallAddressWithArguments(ye.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(u);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(p?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let h=c.readOne();if(h===0){s=10;break}s=h}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(p?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),so.push(new Pn(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Ap({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let h=0;h!==2;h++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],u=d.length;for(let h=0;h!==u;h+=2)a.putPushRegReg(d[h],d[h+1]);a.putCallAddressWithArguments(ye.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let h=u-2;h>=0;h-=2)a.putPopRegReg(d[h],d[h+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,p=f.address.equals(i.whenRegularMethod);a.putLabel(p?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(p?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),so.push(new Pn(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function Lp(t){return new os(t)}function Cp(t){return ye.replacedMethods.translate(t)}function fo(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Zt===null&&(Zt=kp(t,r)),Zt.backtrace(r,n)}function kp(t,e){let n=Q(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ye.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ce),s=new NativeFunction(o._destroy,"void",["pointer"],ce),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=cs(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,p)=>{let h=i(f,p),m=new Xr(h);return Script.bindWeak(m,u.bind(null,h)),m};function u(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var Xr=class{constructor(e){this.handle=e}get id(){return Zt.getId(this.handle)}get frames(){return Zt.getFrames(this.handle)}};function ho(){xn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),xn.clear();for(let t of is.splice(0))t.deactivate();for(let t of so.splice(0))t.revert()}function mo(t){return as(t,"art::jni::JniIdManager::DecodeMethodId")}function qi(t){return as(t,"art::jni::JniIdManager::DecodeFieldId")}function as(t,e){let n=Q(),r=ns(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==tu){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Np={ia32:xp,x64:Mp,arm:Pp,arm64:Rp};function xp(t,e,n,r,o){let i=kt(o).offset,s=Me(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),u=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(u),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ye.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function Mp(t,e,n,r,o){let i=kt(o).offset,s=Me(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),u=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(u),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ye.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function Pp(t,e,n,r,o){let i=Me(o).offset,s=e.and(oo),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),u=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(u),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ye.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Rp(t,e,n,{availableScratchRegs:r},o){let i=Me(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ye.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Op={ia32:Ki,x64:Ki,arm:Fp,arm64:jp};function Ki(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function Fp(t,e,n){let r=t.and(oo);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function jp(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var $p={ia32:5,x64:16,arm:8,arm64:16},Rn=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(oo):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Qr[Process.arch],o=fp[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),u=new Set(c),{read:f,written:p}=l.input.regsAccessed;for(let h of[f,p])for(let m of h){let g;m.startsWith("w")?g="x"+m.substring(1):g=m,u.delete(g)}if(u.size===0)break;a=d,c=u}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){Ln===null&&(Ln=wr(R===4?128:256));let e=$p[Process.arch],n,r,o=1,i={};if(R===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=nu):Process.arch==="arm64"&&(n=8,s=ru,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=Ln.allocateSlice(r,o),i}_destroyTrampoline(){Ln.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Np[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Op[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Qr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Dp(t){let e=Q(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var eo=class{constructor(e){let n=mo(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Yi(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&eu)!==0&&Vp()){let p=this.originalMethod.jniCode;this.hookedMethodId=p.add(2*R).readPointer(),this.originalMethod=Yi(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=Up(c,o);this.replacementMethodId=d,Cn(d,{jniCode:e,accessFlags:(a&~(qd|Wd|$i)|Nn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let u=es|Yd|$i;(a&Nn)===0&&(u|=Kd),Cn(c,{accessFlags:(a&~u|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&Cn(c,{quickCode:i.artQuickToInterpreterBridge},o),!Dp(f)){let p=new Rn(f);p.activate(o),this.interceptor=p}ye.replacedMethods.set(c,d),hp(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Cn(n,this.originalMethod,e),ye.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function Vp(){return me()<28}function Yi(t,e){let r=Me(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?Bd:Ud;return o[i]=a.call(l),o},{})}function Cn(t,e,n){let o=Me(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?zd:Gd).call(l,e[i])})}var to=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,$r);let l=r.reduce((f,p)=>f+p.size,0);n&&l++;let a=(s.add(Di).readU32()|Nn)>>>0,c=l,d=0,u=l;s.add(Di).writeU32(a),s.add(cu).writeU16(c),s.add(du).writeU16(d),s.add(uu).writeU16(u),s.add(fu).writeU32(Bp(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,$r)}resolveTarget(e,n,r,o){let i=r.handle.add(ts).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;n?l=s.add(au).readPointer():l=s;let a=l.toString(16),c=xn.get(a);if(c===void 0){let f=l.add(su),p=l.add(iu),h=f.readPointer(),m=p.readS32(),g=m*R,y=Memory.alloc(2*g);Memory.copy(y,h,g),f.writePointer(y),c={classObject:l,vtablePtr:f,vtableCountPtr:p,vtable:h,vtableCount:m,shadowVtable:y,shadowVtableCount:m,targetMethods:new Map},xn.set(a,c)}let d=this.methodId.toString(16),u=c.targetMethods.get(d);if(u===void 0){u=Memory.dup(this.originalMethod,$r);let f=c.shadowVtableCount++;c.shadowVtable.add(f*R).writePointer(u),u.add(lu).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,u)}return u}};function Bp(t){if(Process.arch!=="ia32")return Vi;let e=t.add(pu).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Vi;let n;switch(e[0]){case"V":n=hu;break;case"F":n=mu;break;case"D":n=_u;break;case"J":n=gu;break;case"Z":case"B":n=wu;break;case"C":n=bu;break;case"S":n=vu;break;default:n=yu;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Eu|r}function Up(t,e){let n=Q();if(me()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Me(e).size)}function _o(t,e,n){ls(t,e,Wr,n)}function go(t,e){ls(t,e,Zr)}function yo(t,e){let n=Q();if(me()<26)throw new Error("This API is only available on Android >= 8.0");$e(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function ls(t,e,n,r){let o=Q();if(me()<24)throw new Error("This API is only available on Android >= 7.0");$e(t,e,i=>{if(me()<30){if(!o.isJdwpStarted()){let l=zp(o);xu.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+R);switch(s.writeU32(n),n){case Zr:break;case Wr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Au().offset.deoptimizationEnabled).readU8()||l(s)),n){case Zr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Wr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var no=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Qi(),i=Qi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function zp(t){let e=new no;t["art::Dbg::SetJdwpAllowed"](1);let n=Gp();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Gp(){let t=me()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+qt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(qt).writeU16(i),l}function Qi(){Ur===null&&(Ur=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Ur(Tu,Iu,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Hp(t){let e=Ou().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Jp(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Zp={ia32:Xi,x64:Xi,arm:Wp,arm64:qp};function cs(t,e,n){let r=Q(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(jn).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(ou).readPointer();let c=Zp[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,u=kt(t).offset,f=u.exception,p=new Set,h=u.isExceptionReportedToInstrumentation;h!==null&&p.add(h);let m=u.throwLocation;m!==null&&(p.add(m),p.add(m+R),p.add(m+2*R));let g=65536,y=Memory.alloc(g);return Memory.patchCode(y,g,b=>{d=c(b,y,i,l,f,p,n)}),d._code=y,d._callback=n,d}function Xi(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let m=c.shift();if(Object.values(l).some(({begin:x,end:C})=>m.compare(x)>=0&&m.compare(C)<0))continue;let y=m.toString(),b={begin:m},E=null,I=!1;do{if(m.equals(r)){I=!0;break}let x=Instruction.parse(m);E=x;let C=l[x.address.toString()];if(C!==void 0){delete l[C.begin.toString()],l[y]=C,C.begin=b.begin,b=null;break}let M=null;switch(x.mnemonic){case"jmp":M=ptr(x.operands[0].value),I=!0;break;case"je":case"jg":case"jle":case"jne":case"js":M=ptr(x.operands[0].value);break;case"ret":I=!0;break}M!==null&&(a.add(M.toString()),c.push(M),c.sort((P,w)=>P.compare(w))),m=x.next}while(!I);b!==null&&(b.end=E.address.add(E.size),l[y]=b)}let d=Object.keys(l).map(m=>l[m]);d.sort((m,g)=>m.begin.compare(g.begin));let u=l[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let f=new X86Writer(t,{pc:e}),p=!1,h=null;return d.forEach(m=>{let g=m.end.sub(m.begin).toInt32(),y=new X86Relocator(m.begin,f),b;for(;(b=y.readOne())!==0;){let E=y.input,{mnemonic:I}=E,x=E.address.toString();a.has(x)&&f.putLabel(x);let C=!0;switch(I){case"jmp":f.putJmpNearLabel(Ne(E.operands[0])),C=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(I,Ne(E.operands[0]),"no-hint"),C=!1;break;case"mov":{let[M,P]=E.operands;if(M.type==="mem"&&P.type==="imm"){let w=M.value,S=w.disp;if(S===o&&P.value.valueOf()===0){if(h=w.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),R===4)f.putAndRegU32("esp",4294967280);else{let L=h!=="rdi"?"rdi":"rsi";f.putMovRegU64(L,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",L)}f.putCallAddressWithAlignedArguments(s,[h]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),p=!0,C=!1}else i.has(S)&&w.base===h&&(C=!1)}break}case"call":{let M=E.operands[0];M.type==="mem"&&M.value.disp===jn&&(R===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),p=!0,C=!1);break}}if(C?y.writeAll():y.skipOne(),b===g)break}y.dispose()}),f.dispose(),p||vo(),new NativeFunction(e,"void",["pointer"],ce)}function Wp(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(l).some(({begin:S,end:L})=>y.compare(S)>=0&&y.compare(L)<0))continue;let E=y.and(c),I=E.toString(),x=y.and(1),C={begin:E},M=null,P=!1,w=0;do{if(y.equals(r)){P=!0;break}let S=Instruction.parse(y),{mnemonic:L}=S;M=S;let A=y.and(c).toString(),O=l[A];if(O!==void 0){delete l[O.begin.toString()],l[I]=O,O.begin=C.begin,C=null;break}let $=w===0,V=null;switch(L){case"b":V=ptr(S.operands[0].value),P=$;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":V=ptr(S.operands[0].value);break;case"cbz":case"cbnz":V=ptr(S.operands[1].value);break;case"pop.w":$&&(P=S.operands.filter(B=>B.value==="pc").length===1);break}switch(L){case"it":w=1;break;case"itt":w=2;break;case"ittt":w=3;break;case"itttt":w=4;break;default:w>0&&w--;break}V!==null&&(a.add(V.toString()),d.push(V.or(x)),d.sort((B,G)=>B.compare(G))),y=S.next}while(!P);C!==null&&(C.end=M.address.add(M.size),l[I]=C)}let u=Object.keys(l).map(y=>l[y]);u.sort((y,b)=>y.begin.compare(b.begin));let f=l[n.and(c).toString()];u.splice(u.indexOf(f),1),u.unshift(f);let p=new ThumbWriter(t,{pc:e}),h=!1,m=null,g=null;return u.forEach(y=>{let b=new ThumbRelocator(y.begin,p),E=y.begin,I=y.end,x=0;do{if(b.readOne()===0)throw new Error("Unexpected end of block");let M=b.input;E=M.address,x=M.size;let{mnemonic:P}=M,w=E.toString();a.has(w)&&p.putLabel(w);let S=!0;switch(P){case"b":p.putBLabel(Ne(M.operands[0])),S=!1;break;case"beq.w":p.putBCondLabelWide("eq",Ne(M.operands[0])),S=!1;break;case"bne.w":p.putBCondLabelWide("ne",Ne(M.operands[0])),S=!1;break;case"beq":case"bne":case"bgt":p.putBCondLabelWide(P.substr(1),Ne(M.operands[0])),S=!1;break;case"cbz":{let L=M.operands;p.putCbzRegLabel(L[0].value,Ne(L[1])),S=!1;break}case"cbnz":{let L=M.operands;p.putCbnzRegLabel(L[0].value,Ne(L[1])),S=!1;break}case"str":case"str.w":{let L=M.operands[1].value,T=L.disp;if(T===o){m=L.base;let A=m!=="r4"?"r4":"r5",O=["r0","r1","r2","r3",A,"r9","r12","lr"];p.putPushRegs(O),p.putMrsRegReg(A,"apsr-nzcvq"),p.putCallAddressWithArguments(s,[m]),p.putMsrRegReg("apsr-nzcvq",A),p.putPopRegs(O),h=!0,S=!1}else i.has(T)&&L.base===m&&(S=!1);break}case"ldr":{let[L,T]=M.operands;if(T.type==="mem"){let A=T.value;A.base[0]==="r"&&A.disp===jn&&(g=L.value)}break}case"blx":M.operands[0].value===g&&(p.putLdrRegRegOffset("r0","r0",4),p.putCallAddressWithArguments(s,["r0"]),h=!0,g=null,S=!1);break}S?b.writeAll():b.skipOne()}while(!E.add(x).equals(I));b.dispose()}),p.dispose(),h||vo(),new NativeFunction(e.or(1),"void",["pointer"],ce)}function qp(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let y=c.shift();if(Object.values(l).some(({begin:M,end:P})=>y.compare(M)>=0&&y.compare(P)<0))continue;let E=y.toString(),I={begin:y},x=null,C=!1;do{if(y.equals(r)){C=!0;break}let M;try{M=Instruction.parse(y)}catch(S){if(y.readU32()===0){C=!0;break}else throw S}x=M;let P=l[M.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[E]=P,P.begin=I.begin,I=null;break}let w=null;switch(M.mnemonic){case"b":w=ptr(M.operands[0].value),C=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":w=ptr(M.operands[0].value);break;case"cbz":case"cbnz":w=ptr(M.operands[1].value);break;case"tbz":case"tbnz":w=ptr(M.operands[2].value);break;case"ret":C=!0;break}w!==null&&(a.add(w.toString()),c.push(w),c.sort((S,L)=>S.compare(L))),y=M.next}while(!C);I!==null&&(I.end=x.address.add(x.size),l[E]=I)}let d=Object.keys(l).map(y=>l[y]);d.sort((y,b)=>y.begin.compare(b.begin));let u=l[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let p=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let h=!1,m=null,g=null;return d.forEach(y=>{let b=y.end.sub(y.begin).toInt32(),E=new Arm64Relocator(y.begin,f),I;for(;(I=E.readOne())!==0;){let x=E.input,{mnemonic:C}=x,M=x.address.toString();a.has(M)&&f.putLabel(M);let P=!0;switch(C){case"b":f.putBLabel(Ne(x.operands[0])),P=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(C.substr(2),Ne(x.operands[0])),P=!1;break;case"cbz":{let w=x.operands;f.putCbzRegLabel(w[0].value,Ne(w[1])),P=!1;break}case"cbnz":{let w=x.operands;f.putCbnzRegLabel(w[0].value,Ne(w[1])),P=!1;break}case"tbz":{let w=x.operands;f.putTbzRegImmLabel(w[0].value,w[1].value.valueOf(),Ne(w[2])),P=!1;break}case"tbnz":{let w=x.operands;f.putTbnzRegImmLabel(w[0].value,w[1].value.valueOf(),Ne(w[2])),P=!1;break}case"str":{let w=x.operands,S=w[0].value,L=w[1].value,T=L.disp;S==="xzr"&&T===o?(m=L.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",m),f.putBlImm(p),f.putPopRegReg("x0","lr"),h=!0,P=!1):i.has(T)&&L.base===m&&(P=!1);break}case"ldr":{let w=x.operands,S=w[1].value;S.base[0]==="x"&&S.disp===jn&&(g=w[0].value);break}case"blr":x.operands[0].value===g&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),h=!0,g=null,P=!1);break}if(P?E.writeAll():E.skipOne(),I===b)break}E.dispose()}),f.dispose(),h||vo(),new NativeFunction(e,"void",["pointer"],ce)}function vo(){throw new Error("Unable to parse ART internals; please file a bug")}function Kp(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ye.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ne(t){return ptr(t.value).toString()}function Yp(t,e){return new NativeFunction(t,"pointer",e,ce)}function Qp(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ce);return function(){let r=Memory.alloc(R);return n(r,...arguments),r.readPointer()}}function kn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=Ct(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=Ct(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ce),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ce);return r.impl=t,r}}}var On=class{constructor(){this.handle=Memory.alloc(qt)}dispose(){let[e,n]=this._getData();n||Q().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*R).readPointer(),n]}},ro=class{$delete(){this.dispose(),Q().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(R),this._storage=e.add(2*R),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Q().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Kt=class t extends ro{static $new(){let e=new t(Q().$new(Su));return e.init(),e}constructor(e){super(e,R)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(R);return e}},Xp=0,ds=R,us=ds+4,ef=-1,Fn=class t{$delete(){this.dispose(),Q().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Xp),this._numberOfReferences=e.add(ds)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},ps=of(us),fs=ps+R,tf=fs+R,Yt=class t extends Fn{static $new(e,n){let r=new t(Q().$new(tf));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(ps),this._currentScope=e.add(fs);let o=(64-R-4-4)/4;this._scopeLayout=Wt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(kt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),ef),this.self=e,this.currentScope=Wt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Wt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Wt=class t extends Fn{static $new(e){let n=new t(Q().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=us,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},nf={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,u)=>{c.add(u*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,u)=>{c.add(u*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function bo(t,e){return(nf[Process.arch]||rf)(t,e)}function rf(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function of(t){let e=t%R;return e!==0?t+R-e:t}var sf=4,{pointerSize:q}=Process,af=256,lf=65536,cf=131072,df=33554432,uf=67108864,pf=134217728,vt={exceptions:"propagate"},gs=Se(If),ff=Se(Lf),hf=Se(Ef),wo=null,Eo=!1,Bn=new Map,Xt=new Map;function Qe(){return wo===null&&(wo=mf()),wo}function mf(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],vt);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],vt),d=0;this["Method::clear_code"]=function(u){c(u,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],vt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],vt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,f){c(d,u,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],vt)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},u=a.variables||{},f=new Set(a.optionals||[]),p=c.enumerateExports().reduce(function(m,g){return m[g.name]=g,m},{}),h=c.enumerateSymbols().reduce(function(m,g){return m[g.name]=g,m},p);Object.keys(d).forEach(function(m){let g=h[m];if(g!==void 0){let y=d[m];typeof y=="function"?y.call(n,g.address):n[y[0]]=new NativeFunction(g.address,y[1],y[2],vt)}else f.has(m)||o.push(m)}),Object.keys(u).forEach(function(m){let g=h[m];g!==void 0?u[m].call(n,g.address):f.has(m)||o.push(m)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(q),s=Memory.alloc(sf);if(Ae("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,u]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(f,d,u,vt)}return n.jvmti=_f(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=yf(n)),n}function _f(t){let e=new Ye(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(En.v1_0);if(r===null)throw new Error("JVMTI not available");n=new it(r,e);let o=Memory.alloc(8);o.writeU64(Sn.canTagObjects);let i=n.addCapabilities(o);Ae("getEnvJvmti::AddCapabilities",i)}),n}var gf={x64:vf};function yf(t){let e=null,n=gf[Process.arch];if(n!==void 0){let o=new Ye(t).perform(i=>i.handle.readPointer().add(6*q).readPointer());e=st(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function vf(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function ys(t,e){}var So=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Xt.get(s);l!==void 0&&(Xt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Bn.set(s,this),hs(o)}revert(e){let{key:n}=this;Bn.delete(n),Xt.set(n,this),hs(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(q);return c.writePointer(this.method),this.resolved=c,c}};function hs(t){Eo||(Eo=!0,Script.nextTick(bf,t))}function bf(t){let e=new Map(Bn),n=new Map(Xt);Bn.clear(),Xt.clear(),Eo=!1,t.perform(r=>{let o=Qe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;vs(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:u,newMethod:f}=l;c===null?(l.originalMethod=ws(a),l.newMethod=Sf(a,d,i),ms(l.newMethod,u,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Tf(a);let u=a.oldMethod;u.oldMethod=d,ms(u,c,i),s=!0}})}),s&&wf(r.handle)})}function wf(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Qe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||vs(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function vs(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=hf(),c=Memory.dup(o,i),d=Memory.alloc(q*25);d.writePointer(c);let u=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(u);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let p=null;n!==void 0&&(p=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(p)),r(d)}function Ef(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Qe(),c=t.add(2*q),d=15*q,u=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),p,h,m;for(let g=0;g!==d;g+=q){let y=u.add(g),b=y.readPointer();o!==void 0&&b.equals(o)||s!==void 0&&b.equals(s)||l!==void 0&&b.equals(l)?y.writePointer(f):b.equals(e)?p=g:b.equals(n)?(h=g,y.writePointer(i)):b.equals(r)&&(m=g,y.writePointer(f))}return{execute:a,emptyCallback:f,vtable:u,vtableSize:d,doItOffset:p,prologueOffset:h,epilogueOffset:m}}function bs(t){return new So(t)}function ms(t,e,n){let{method:r,oldMethod:o}=t,i=Qe();t.methodsArray.add(t.methodIndex*q).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*q).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|lf|cf)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:h}=t;h.isNull()||s(h)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*q),u=Memory.alloc(q);u.writePointer(i.doKlass),d.writePointer(u),d.add(q).writePointer(n),d.add(2*q).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:h}=t;if(!h.isNull()){let m=i["MemberNameTable::adjust_method_entries"];m!==void 0&&m(h,t.instanceKlass,c)}}let p=i["ClassLoaderDataGraph::clean_deallocate_lists"];p!==void 0&&p(0)}function Sf(t,e,n){let r=Qe(),o=ws(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|af|df|uf|pf)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*q);s.writePointer(o.method),s.add(q).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function ws(t){let e=gs(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*q,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=_s(i,o,r),l=_s(t,n,r);return s.oldMethod=l,s}function _s(t,e,n){let r=Qe(),o=gs(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),u=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),p=e.add(o.constMethod.constantPoolOffset).readPointer(),h=e.add(o.constMethod.stackmapDataOffset),m=p.add(o.constantPool.instanceKlassOffset).readPointer(),g=p.add(o.constantPool.cacheOffset).readPointer(),y=ff(),b=m.add(y.methodsOffset).readPointer(),E=b.readS32(),I=b.add(q),x=e.add(o.constMethod.methodIdnumOffset).readU16(),C=t.add(o.method.vtableIndexOffset),M=C.readS32(),P=m.add(y.vtableOffset),w=m.add(y.oopMapCacheOffset).readPointer(),S=r.version>=10?m.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:h,instanceKlass:m,methodsArray:I,methodsCount:E,methodIndex:x,vtableIndex:M,vtableIndexPtr:C,vtable:P,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:u,signatureHandler:f,memberNames:S,cache:g,oopMapCache:w}}function Tf(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function If(){let t=Qe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*q,i=q,s=2*q,l=3*q,a=4*q,c=n==="method:early"?q:0,d=a+c,u=d+4,f=u+4+8,p=f+q,h=c!==0?a:p,m=o-2*q,g=o-q,y=8,b=y+q,E=b+q,I=n==="const-method"?q:0,x=E+I,C=x+14,M=2*q,P=3*q;return{getAdapterPointer:I!==0?function(S,L){return L.add(E)}:function(S,L){return S.add(h)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:u,i2iEntryOffset:f,nativeFunctionOffset:m,signatureHandlerOffset:g},constMethod:{constantPoolOffset:y,stackmapDataOffset:b,sizeOffset:x,methodIdnumOffset:C},constantPool:{cacheOffset:M,instanceKlassOffset:P}}}var Af={x64:Cf};function Lf(){let{version:t,createNewDefaultVtableIndices:e}=Qe(),n=Af[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=st(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*q,s=r-17*q,l=r-o*q;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function Cf(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Es=Q;try{Qt()}catch{Es=Qe}var en=Es;var kf=`#include <json-glib/json-glib.h>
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
`,Nf=/(.+)!([^/]+)\/?([isu]+)?/,De=null,Ts=null,bt=class t{static build(e,n){return Ss(n),Ts(e,n,r=>new t(De.new(e,r,n)))}static enumerateMethods(e,n,r){Ss(r);let o=e.match(Nf);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let u;if(n.jvmti!==null){let f=De.enumerateMethodsJvm(i,s,Nt(l),Nt(a),Nt(c),r);try{u=JSON.parse(f.readUtf8String()).map(p=>{let h=ptr(p.loader);return p.loader=h.isNull()?null:h,p})}finally{De.dealloc(f)}}else $e(r.vm,r,f=>{let p=De.enumerateMethodsArt(i,s,Nt(l),Nt(a),Nt(c));try{let h=n["art::JavaVMExt::AddGlobalRef"],{vm:m}=n;u=JSON.parse(p.readUtf8String()).map(g=>{let y=g.loader;return g.loader=y!==0?h(m,f,ptr(y)):null,g})}finally{De.dealloc(p)}});return u}constructor(e){this.handle=e}has(e){return De.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return De.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=De.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{De.dealloc(e)}}};function Ss(t){De===null&&(De=xf(t),Ts=Mf(De,t.vm))}function xf(t){let e=en(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),u=d.add(o),f=u.add(i),{getDeclaredMethods:p,getDeclaredFields:h}=t.javaLangClass(),m=t.javaLangReflectMethod(),g=t.javaLangReflectField(),y=f;[n!==null?n:NULL,p,h,m.getName,m.getModifiers,g.getName,g.getModifiers].forEach(M=>{y=y.writePointer(M).add(r)});let b=f.add(s),{vm:E}=t;if(e.flavor==="art"){let M;if(n!==null)M=[0,0,0,0];else{let L=ao(E).offset;M=[L.ifields,L.methods,L.sfields,L.copiedMethodsOffset]}let P=Me(E),w=$n(E),S=b;[1,...M,P.size,P.offset.accessFlags,w.size,w.offset.accessFlags,4294967295].forEach(L=>{S=S.writeUInt(L).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((L,T)=>{L===void 0&&(L=NULL),S=S.writePointer(L).add(r)})}let I=new CModule(kf,{lock:d,models:u,java_api:f,art_api:b}),x={exceptions:"propagate"},C={exceptions:"propagate",scheduling:"exclusive"};return{handle:I,new:new NativeFunction(I.model_new,"pointer",["pointer","pointer","pointer"],x),has:new NativeFunction(I.model_has,"bool",["pointer","pointer"],C),find:new NativeFunction(I.model_find,"pointer",["pointer","pointer"],C),list:new NativeFunction(I.model_list,"pointer",["pointer"],C),enumerateMethodsArt:new NativeFunction(I.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],x),enumerateMethodsJvm:new NativeFunction(I.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],x),dealloc:new NativeFunction(I.dealloc,"void",["pointer"],C)}}function Mf(t,e){let n=en();if(n.flavor!=="art")return Pf;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return $e(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Pf(t,e,n){return n(NULL)}function Nt(t){return t?1:0}var tn=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var nn=1,Ao=256,Is=65536,Rf=305419896,As=32,Ls=12,Cs=8,ks=8,Ns=4,xs=4,Ms=12,Of=0,Ff=1,jf=2,$f=3,Df=4,Vf=5,Bf=6,Uf=4096,zf=4097,Gf=4099,Hf=8192,Jf=8193,Zf=8194,Wf=8195,qf=8196,Kf=8198,Yf=24,Qf=28,Xf=2,eh=24,Ps=v.from([3,0,7,14,0]),To="Ldalvik/annotation/Throws;",th=v.from([0]);function nh(t){let e=new Lo,n=Object.assign({},t);return e.addClass(n),e.build()}var Lo=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=ih(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:u,strings:f}=e,p=0,h=0,m=8,g=12,y=20,b=112;p+=b;let E=p,I=f.length*xs;p+=I;let x=p,C=u.length*Ns;p+=C;let M=p,P=s.length*Ls;p+=P;let w=p,S=o.length*Cs;p+=S;let L=p,T=i.length*ks;p+=T;let A=p,O=n.length*As;p+=O;let $=p,V=c.map(F=>{let U=p;return F.offset=U,p+=4+F.items.length*4,U}),B=n.reduce((F,U)=>(U.classData.constructorMethods.forEach(X=>{let[,te,ne]=X;(te&Ao)===0&&ne>=0&&(X.push(p),F.push({offset:p,superConstructor:ne}),p+=eh)}),F),[]);a.forEach(F=>{F.offset=p,p+=16+F.methods.length*8});let G=r.map(F=>{p=Io(p,4);let U=p;return F.offset=U,p+=4+2*F.types.length,U}),H=l.map(F=>{p=Io(p,4);let U=p;return F.offset=U,p+=4+2*F.types.length,U}),se=[],J=f.map(F=>{let U=p,z=v.from(Pe(F.length)),X=v.from(F,"utf8"),te=v.concat([z,X,th]);return se.push(te),p+=te.length,U}),le=B.map(F=>{let U=p;return p+=Ps.length,U}),K=d.map(F=>{let U=oh(F);return F.offset=p,p+=U.length,U}),oe=n.map((F,U)=>{F.classData.offset=p;let z=rh(F);return p+=z.length,z}),ue=0,ve=0;p=Io(p,4);let W=p,fe=r.length+l.length,he=4+(o.length>0?1:0)+2+c.length+B.length+a.length+(fe>0?1:0)+1+le.length+d.length+n.length+1,Ge=4+he*Ms;p+=Ge;let Te=p-$,be=p,j=v.alloc(be);j.write(`dex
035`),j.writeUInt32LE(be,32),j.writeUInt32LE(b,36),j.writeUInt32LE(Rf,40),j.writeUInt32LE(ue,44),j.writeUInt32LE(ve,48),j.writeUInt32LE(W,52),j.writeUInt32LE(f.length,56),j.writeUInt32LE(E,60),j.writeUInt32LE(u.length,64),j.writeUInt32LE(x,68),j.writeUInt32LE(s.length,72),j.writeUInt32LE(M,76),j.writeUInt32LE(o.length,80),j.writeUInt32LE(o.length>0?w:0,84),j.writeUInt32LE(i.length,88),j.writeUInt32LE(L,92),j.writeUInt32LE(n.length,96),j.writeUInt32LE(A,100),j.writeUInt32LE(Te,104),j.writeUInt32LE($,108),J.forEach((F,U)=>{j.writeUInt32LE(F,E+U*xs)}),u.forEach((F,U)=>{j.writeUInt32LE(F,x+U*Ns)}),s.forEach((F,U)=>{let[z,X,te]=F,ne=M+U*Ls;j.writeUInt32LE(z,ne),j.writeUInt32LE(X,ne+4),j.writeUInt32LE(te!==null?te.offset:0,ne+8)}),o.forEach((F,U)=>{let[z,X,te]=F,ne=w+U*Cs;j.writeUInt16LE(z,ne),j.writeUInt16LE(X,ne+2),j.writeUInt32LE(te,ne+4)}),i.forEach((F,U)=>{let[z,X,te]=F,ne=L+U*ks;j.writeUInt16LE(z,ne),j.writeUInt16LE(X,ne+2),j.writeUInt32LE(te,ne+4)}),n.forEach((F,U)=>{let{interfaces:z,annotationsDirectory:X}=F,te=z!==null?z.offset:0,ne=X!==null?X.offset:0,He=0,ge=A+U*As;j.writeUInt32LE(F.index,ge),j.writeUInt32LE(F.accessFlags,ge+4),j.writeUInt32LE(F.superClassIndex,ge+8),j.writeUInt32LE(te,ge+12),j.writeUInt32LE(F.sourceFileIndex,ge+16),j.writeUInt32LE(ne,ge+20),j.writeUInt32LE(F.classData.offset,ge+24),j.writeUInt32LE(He,ge+28)}),c.forEach((F,U)=>{let{items:z}=F,X=V[U];j.writeUInt32LE(z.length,X),z.forEach((te,ne)=>{j.writeUInt32LE(te.offset,X+4+ne*4)})}),B.forEach((F,U)=>{let{offset:z,superConstructor:X}=F,te=1,ne=1,He=1,ge=0,tt=4;j.writeUInt16LE(te,z),j.writeUInt16LE(ne,z+2),j.writeUInt16LE(He,z+4),j.writeUInt16LE(ge,z+6),j.writeUInt32LE(le[U],z+8),j.writeUInt32LE(tt,z+12),j.writeUInt16LE(4208,z+16),j.writeUInt16LE(X,z+18),j.writeUInt16LE(0,z+20),j.writeUInt16LE(14,z+22)}),a.forEach(F=>{let U=F.offset,z=0,X=0,te=F.methods.length,ne=0;j.writeUInt32LE(z,U),j.writeUInt32LE(X,U+4),j.writeUInt32LE(te,U+8),j.writeUInt32LE(ne,U+12),F.methods.forEach((He,ge)=>{let tt=U+16+ge*8,[bn,we]=He;j.writeUInt32LE(bn,tt),j.writeUInt32LE(we.offset,tt+4)})}),r.forEach((F,U)=>{let z=G[U];j.writeUInt32LE(F.types.length,z),F.types.forEach((X,te)=>{j.writeUInt16LE(X,z+4+te*2)})}),l.forEach((F,U)=>{let z=H[U];j.writeUInt32LE(F.types.length,z),F.types.forEach((X,te)=>{j.writeUInt16LE(X,z+4+te*2)})}),se.forEach((F,U)=>{F.copy(j,J[U])}),le.forEach(F=>{Ps.copy(j,F)}),K.forEach((F,U)=>{F.copy(j,d[U].offset)}),oe.forEach((F,U)=>{F.copy(j,n[U].classData.offset)}),j.writeUInt32LE(he,W);let Y=[[Of,1,h],[Ff,f.length,E],[jf,u.length,x],[$f,s.length,M]];o.length>0&&Y.push([Df,o.length,w]),Y.push([Vf,i.length,L]),Y.push([Bf,n.length,A]),c.forEach((F,U)=>{Y.push([Gf,F.items.length,V[U]])}),B.forEach(F=>{Y.push([Jf,1,F.offset])}),a.forEach(F=>{Y.push([Kf,1,F.offset])}),fe>0&&Y.push([zf,fe,G.concat(H)[0]]),Y.push([Zf,f.length,J[0]]),le.forEach(F=>{Y.push([Wf,1,F])}),d.forEach(F=>{Y.push([qf,1,F.offset])}),n.forEach(F=>{Y.push([Hf,1,F.classData.offset])}),Y.push([Uf,1,W]),Y.forEach((F,U)=>{let[z,X,te]=F,ne=W+4+U*Ms;j.writeUInt16LE(z,ne),j.writeUInt32LE(X,ne+4),j.writeUInt32LE(te,ne+8)});let Re=new Checksum("sha1");return Re.update(j.slice(g+y)),v.from(Re.getDigest()).copy(j,g),j.writeUInt32LE(uh(j,g),m),j}};function rh(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return v.from([0].concat(Pe(e.length)).concat(Pe(n.length)).concat(Pe(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Pe(s)).concat(Pe(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Pe(s)).concat(Pe(l)).concat(Pe(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Pe(s)).concat(Pe(l)).concat([0]),[])))}function oh(t){let{thrownTypes:e}=t;return v.from([Xf].concat(Pe(t.type)).concat([1]).concat(Pe(t.value)).concat([Qf,e.length]).concat(e.reduce((n,r)=>(n.push(Yf,r),n),[])))}function ih(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(T=>{let{name:A,superClass:O,sourceFileName:$}=T;e.add("this"),e.add(A),n.add(A),e.add(O),n.add(O),e.add($),T.interfaces.forEach(V=>{e.add(V),n.add(V)}),T.fields.forEach(V=>{let[B,G]=V;e.add(B),e.add(G),n.add(G),o.push([T.name,G,B])}),T.methods.some(([V])=>V==="<init>")||(T.methods.unshift(["<init>","V",[]]),l.add(A)),T.methods.forEach(V=>{let[B,G,H,se=[],J]=V;e.add(B);let le=c(G,H),K=null;if(se.length>0){let oe=se.slice();oe.sort(),K=oe.join("|");let ue=s[K];ue===void 0&&(ue={id:K,types:oe},s[K]=ue),e.add(To),n.add(To),se.forEach(ve=>{e.add(ve),n.add(ve)}),e.add("value")}if(i.push([T.name,le,B,K,J]),B==="<init>"){a.add(A+"|"+le);let oe=O+"|"+le;l.has(A)&&!a.has(oe)&&(i.push([O,le,B,null,0]),a.add(oe))}})});function c(T,A){let O=[T].concat(A),$=O.join("|");if(r[$]!==void 0)return $;e.add(T),n.add(T),A.forEach(B=>{e.add(B),n.add(B)});let V=O.map(dh).join("");return e.add(V),r[$]=[$,V,T,A],$}let d=Array.from(e);d.sort();let u=d.reduce((T,A,O)=>(T[A]=O,T),{}),f=Array.from(n).map(T=>u[T]);f.sort(Rs);let p=f.reduce((T,A,O)=>(T[d[A]]=O,T),{}),h=Object.keys(r).map(T=>r[T]);h.sort(ah);let m={},g=h.map(T=>{let[,A,O,$]=T,V;if($.length>0){let B=$.join("|");V=m[B],V===void 0&&(V={types:$.map(G=>p[G]),offset:-1},m[B]=V)}else V=null;return[u[A],p[O],V]}),y=h.reduce((T,A,O)=>{let[$]=A;return T[$]=O,T},{}),b=Object.keys(m).map(T=>m[T]),E=o.map(T=>{let[A,O,$]=T;return[p[A],p[O],u[$]]});E.sort(lh);let I=i.map(T=>{let[A,O,$,V,B]=T;return[p[A],y[O],u[$],V,B]});I.sort(ch);let x=Object.keys(s).map(T=>s[T]).map(T=>({id:T.id,type:p[To],value:u.value,thrownTypes:T.types.map(A=>p[A]),offset:-1})),C=x.map(T=>({id:T.id,items:[T],offset:-1})),M=C.reduce((T,A,O)=>(T[A.id]=O,T),{}),P={},w=[],S=t.map(T=>{let A=p[T.name],O=nn,$=p[T.superClass],V,B=T.interfaces.map(W=>p[W]);if(B.length>0){B.sort(Rs);let W=B.join("|");V=P[W],V===void 0&&(V={types:B,offset:-1},P[W]=V)}else V=null;let G=u[T.sourceFileName],H=I.reduce((W,fe,he)=>{let[Ge,Te,be,j,Y]=fe;return Ge===A&&W.push([he,be,j,Te,Y]),W},[]),se=null,J=H.filter(([,,W])=>W!==null).map(([W,,fe])=>[W,C[M[fe]]]);J.length>0&&(se={methods:J,offset:-1},w.push(se));let le=E.reduce((W,fe,he)=>{let[Ge]=fe;return Ge===A&&W.push([he>0?1:0,nn]),W},[]),K=u["<init>"],oe=H.filter(([,W])=>W===K).map(([W,,,fe])=>{if(l.has(T.name)){let he=-1,Ge=I.length;for(let Te=0;Te!==Ge;Te++){let[be,j,Y]=I[Te];if(be===$&&Y===K&&j===fe){he=Te;break}}return[W,nn|Is,he]}else return[W,nn|Is|Ao,-1]}),ue=sh(H.filter(([,W])=>W!==K).map(([W,,,,fe])=>[W,fe|nn|Ao]));return{index:A,accessFlags:O,superClassIndex:$,interfaces:V,sourceFileIndex:G,annotationsDirectory:se,classData:{instanceFields:le,constructorMethods:oe,virtualMethods:ue,offset:-1}}}),L=Object.keys(P).map(T=>P[T]);return{classes:S,interfaces:L,fields:E,methods:I,protos:g,parameters:b,annotationDirectories:w,annotationSets:C,throwsAnnotations:x,types:f,strings:d}}function sh(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Rs(t,e){return t-e}function ah(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function lh(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function ch(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function dh(t){let e=t[0];return e==="L"||e==="["?"L":t}function Pe(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Io(t,e){let n=t%e;return n===0?t:t+e-n}function uh(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Os=nh;var ph=1,Co=null,Fs=null;function js(t){Co=t}function ko(t,e,n){let r=xt(t);return r===null&&(t.indexOf("[")===0?r=No(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=hh(t,e,n))),Object.assign({className:t},r)}var $s={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ve,toJni:Ve,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ve,toJni:Ve,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ve,toJni:Ve,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ve,toJni:Ve,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ve,toJni:Ve,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ve,toJni:Ve,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},fh=new Set(Object.values($s).map(t=>t.name));function xt(t){let e=$s[t];return e!==void 0?e:null}function hh(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=mh(n):o=_h(t,e,n),r[t]=o),o}function mh(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function _h(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:wt(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,u){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),u)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var gh=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=yh("["+e,n),t),{});function yh(t,e){let n=k.prototype,r=Sh(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Eh(i,e)},fromJni(i,s,l){return bh(i,o,s,l)},toJni(i,s){return wh(i,o,s)}}}function No(t,e,n){let r=gh[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=ko(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");fh.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(u){return i.isCompatible(u)})},fromJni(d,u,f){if(d.isNull())return null;let p=[],h=u.getArrayLength(d);for(let m=0;m!==h;m++){let g=u.getObjectArrayElement(d,m);try{p.push(i.fromJni(g,u))}finally{u.deleteLocalRef(g)}}try{p.$w=n.cast(d,n.use(c),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),p.$w=n.cast(d,n.use(c),f)}return p.$dispose=vh,p},toJni(d,u){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let p=d.length,m=n.use(o).$borrowClassHandle(u);try{let g=u.newObjectArray(p,m.value,NULL);u.throwIfExceptionPending();for(let y=0;y!==p;y++){let b=i.toJni(d[y],u);try{u.setObjectArrayElement(g,y,b)}finally{i.type==="pointer"&&u.getObjectRefType(b)===ph&&u.deleteLocalRef(b)}u.throwIfExceptionPending()}return g}finally{m.unref(u)}}}}function vh(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function bh(t,e,n,r){if(t.isNull())return null;let o=xt(e.typeName),i=n.getArrayLength(t);return new Un(t,e,o,i,n,r)}function wh(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=xt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let u=0;u!==o;u++)a(d.add(u*l),c(t[u]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Eh(t,e){if(t===null)return!0;if(t instanceof Un)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=xt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Un(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Fs)}Fs={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Un.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Un(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Co.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Co.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function wt(t){return"L"+t.replace(/\./g,"/")+";"}function Sh(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ve(t){return t}var Th=4,{ensureClassInitialized:Ds,makeMethodMangler:Hs}=Vn,Ih=8,Po=1,on=2,at=3,xo=1,Ro=2,zn=1,Js=2,Vs=Symbol("PENDING_USE"),Bs="/data/local/tmp",{getCurrentThreadId:Hn,pointerSize:rn}=Process,Le={state:"empty",factories:[],loaders:null,Integer:null},ee=null,de=null,Zs=null,Ws=null,qs=null,Ks=null,Ys=null,Us=null,Mo=null,Pt=new Map,pt=class t{static _initialize(e,n){ee=e,de=n,Zs=n.flavor==="art",n.flavor==="jvm"&&(Ds=ys,Hs=bs)}static _disposeAll(e){Le.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Hh(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,jo(i,e),i}constructor(){this.cacheDir=Bs,this.codeCacheDir=Bs+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new tn(10,Lh),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Le.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),ho(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Le.state==="ready"&&this===Le.factories[0]&&jo(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=ee.getEnv(),{_loader:s}=this,l=s!==null?kh(e,s,i):Ch(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Vs;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Vs),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Ah(),i=Object.create(Do.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Ds(r,a),i.$l=bt.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=ee.getEnv();return e.$clone(n)}cast(e,n,r){let o=ee.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,zn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,zn,r,!1);return i.$r=Script.bindWeak(i,ee.makeHandleDestructor(e)),i}array(e,n){let r=ee.getEnv(),o=xt(e);o!==null&&(e=o.name);let i=No("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=ee.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],u=[],f={name:wt(l),sourceFileName:Zh(l),superClass:wt(c.$n),interfaces:a.map(w=>wt(w.$n)),fields:d,methods:u},p=a.slice();a.forEach(w=>{Array.prototype.slice.call(w.class.getInterfaces()).forEach(S=>{let L=this.cast(S,o).getCanonicalName();p.push(this.use(L))})});let h=e.fields||{};Object.getOwnPropertyNames(h).forEach(w=>{let S=this._getType(h[w]);d.push([w,S.name])});let m={},g={};p.forEach(w=>{let S=w.$borrowClassHandle(n);r.push(S);let L=S.value;w.$ownMembers.filter(T=>w[T].overloads!==void 0).forEach(T=>{let A=w[T],O=A.overloads,$=O.map(V=>zs(T,V.returnType,V.argumentTypes));m[T]=[A,$,L],O.forEach((V,B)=>{let G=$[B];g[G]=[V,L]})})});let y=e.methods||{},E=Object.keys(y).reduce((w,S)=>{let L=y[S],T=S==="$init"?"<init>":S;return L instanceof Array?w.push(...L.map(A=>[T,A])):w.push([T,L]),w},[]),I=[];E.forEach(([w,S])=>{let L=at,T,A,O=[],$;if(typeof S=="function"){let H=m[w];if(H!==void 0&&Array.isArray(H)){let[se,J,le]=H;if(J.length>1)throw new Error(`More than one overload matching '${w}': signature must be specified`);delete g[J[0]];let K=se.overloads[0];L=K.type,T=K.returnType,A=K.argumentTypes,$=S;let oe=n.toReflectedMethod(le,K.handle,0),ue=s(n.handle,oe,i.getGenericExceptionTypes);O=$o(n,ue).map(wt),n.deleteLocalRef(ue),n.deleteLocalRef(oe)}else T=this._getType("void"),A=[],$=S}else{if(S.isStatic&&(L=on),T=this._getType(S.returnType||"void"),A=(S.argumentTypes||[]).map(J=>this._getType(J)),$=S.implementation,typeof $!="function")throw new Error("Expected a function implementation for method: "+w);let H=zs(w,T,A),se=g[H];if(se!==void 0){let[J,le]=se;delete g[H],L=J.type,T=J.returnType,A=J.argumentTypes;let K=n.toReflectedMethod(le,J.handle,0),oe=s(n.handle,K,i.getGenericExceptionTypes);O=$o(n,oe).map(wt),n.deleteLocalRef(oe),n.deleteLocalRef(K)}}let V=T.name,B=A.map(H=>H.name),G="("+B.join("")+")"+V;u.push([w,V,B,O,L===on?Ih:0]),I.push([w,G,L,T,A,$])});let x=Object.keys(g);if(x.length>0)throw new Error("Missing implementation for: "+x.join(", "));let C=Gn.fromBuffer(Os(f),this);try{C.load()}finally{C.file.delete()}let M=this.use(e.name),P=E.length;if(P>0){let w=3*rn,S=Memory.alloc(P*w),L=[],T=[];I.forEach(([$,V,B,G,H,se],J)=>{let le=Memory.allocUtf8String($),K=Memory.allocUtf8String(V),oe=Qs($,M,B,G,H,se);S.add(J*w).writePointer(le),S.add(J*w+rn).writePointer(K),S.add(J*w+2*rn).writePointer(oe),T.push(le,K),L.push(oe)});let A=M.$borrowClassHandle(n);r.push(A);let O=A.value;n.registerNatives(O,S,P),n.throwIfExceptionPending(),M.$nativeMethods=L}return M}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=ee.getEnv(),{flavor:o}=de;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=de["art::gc::Heap::VisitObjects"]===void 0;if(i&&de["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);$e(ee,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=de,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((y,b,E,I)=>(E.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let u=Memory.alloc(8);u.writeS64(c);let f=Memory.alloc(Th),p=Memory.alloc(rn);i.getObjectsWithTags(1,u,f,p,NULL);let h=f.readS32(),m=p.readPointer(),g=[];for(let y=0;y!==h;y++)g.push(m.add(y*rn).readPointer());i.deallocate(m);try{for(let y of g){let b=this.cast(y,o);if(r.onMatch(b)==="stop")break}r.onComplete()}finally{g.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Yt.$new(r,ee),l,a=i.$borrowClassHandle(n);try{let f=de["art::JavaVMExt::DecodeGlobal"](de.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(n)}let c=0,d=Kt.$new();de["art::gc::Heap::GetInstances"](de.artHeap,s,l,c,d);let u=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of u){let p=this.cast(f,i);if(o.onMatch(p)==="stop")break}o.onComplete()}finally{u.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=de["art::JavaVMExt::AddGlobalRef"],a=de.vm,c,d=i.$borrowClassHandle(n);try{c=de["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let u=bo(c,f=>{s.push(l(a,r,f))});de["art::gc::Heap::VisitObjects"](de.artHeap,u,NULL);try{for(let f of s){let p=this.cast(f,i);if(o.onMatch(p)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(de.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let u=Memory.alloc(Process.pageSize);Memory.patchCode(u,16,f=>{let p=new X86Writer(f,{pc:u});p.putMovRegRegOffsetPtr("eax","esp",4),p.putMovRegRegOffsetPtr("edx","esp",8),p.putJmpAddress(a),p.flush()}),d=new NativeFunction(u,"pointer",["pointer","pointer"]),d._thunk=u}return de.addLocalReference=d,ee.perform(u=>{i(this,u)}),"stop"},onError(a){},onComplete(){de.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=Vn,c=l.handle.add(a).readPointer(),d,u=o.$borrowClassHandle(l);try{d=de.dvmDecodeIndirectRef(c,u.value)}finally{u.unref(l)}let f=d.toMatchPattern(),p=de.dvmHeapSourceGetBase(),m=de.dvmHeapSourceGetLimit().sub(p).toInt32();Memory.scan(p,m,f,{onMatch:(g,y)=>{de.dvmIsValidObject(g)&&ee.perform(b=>{let E=b.handle.add(a).readPointer(),I,x=de.addLocalReference(E,g);try{I=s.cast(x,o)}finally{b.deleteLocalRef(x)}if(r.onMatch(I)==="stop")return"stop"})},onError(g){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Gn(e,null,this)}_getType(e,n=!0){return ko(e,n,this)}};function Ah(){return function(t,e,n,r){return Do.call(this,t,e,n,r)}}function Do(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,ee.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Ws)}Ws={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Do.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=ee.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=ee.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:ee.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=ee.getEnv(),e=this.$s.$C;return new e(this.$h,Js,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=ee.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Nh(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return ee.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=ee.getEnv(),o=this.$borrowClassHandle(r);try{n=xh(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Vo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=ee.getEnv(),l=this.$borrowClassHandle(s);try{n=Mh(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Vo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Vo.prototype.ref=function(){return this.refs++,this};Vo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Lh(t,e){t.unref(e)}function Ch(t){let e=t.replace(/\./g,"/");return function(n){let r=Hn();ea(r);try{return n.findClass(e)}finally{ta(r)}}}function kh(t,e,n){return Mo===null&&(Us=n.vaMethod("pointer",["pointer"]),Mo=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=Hn();ea(i);try{let s=Us(r.handle,e.$h,Mo,o);return r.throwIfExceptionPending(),s}finally{ta(i),r.deleteLocalRef(o)}}}function Nh(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function xh(t,e,n){let{$n:r,$f:o}=e,i=Jh(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],u=[],f=o._getType(r,!1),p=o._getType("void",!1),h=a(n.handle,t,s.getDeclaredConstructors);try{let m=n.getArrayLength(h);if(m!==0)for(let g=0;g!==m;g++){let y,b,E=n.getObjectArrayElement(h,g);try{y=n.fromReflectedMethod(E),b=a(n.handle,E,l.getGenericParameterTypes)}finally{n.deleteLocalRef(E)}let I;try{I=$o(n,b).map(x=>o._getType(x))}finally{n.deleteLocalRef(b)}d.push(Mt(i,e,Po,y,f,I,n)),u.push(Mt(i,e,at,y,p,I,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),b=n.getMethodId(y,"<init>","()V");d.push(Mt(i,e,Po,b,f,[],n)),u.push(Mt(i,e,at,b,p,[],n))}}finally{n.deleteLocalRef(h)}if(u.length===0)throw new Error("no supported overloads");return{allocAndInit:Oo(d),initOnly:Oo(u)}}function Mh(t,e,n,r,o){return e.startsWith("m")?Ph(t,e,n,r,o):Uh(t,e,n,r,o)}function Ph(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let p=f[0]==="s"?on:at,h=ptr(f.substr(1)),m,g=[],y=o.toReflectedMethod(n,h,p===on?1:0);try{let b=!!c(o.handle,y,l.isVarArgs),E=a(o.handle,y,l.getGenericReturnType);o.throwIfExceptionPending();try{m=i._getType(o.getTypeName(E))}finally{o.deleteLocalRef(E)}let I=a(o.handle,y,l.getParameterTypes);try{let x=o.getArrayLength(I);for(let C=0;C!==x;C++){let M=o.getObjectArrayElement(I,C),P;try{P=b&&C===x-1?o.getArrayTypeName(M):o.getTypeName(M)}finally{o.deleteLocalRef(M)}let w=i._getType(P);g.push(w)}}finally{o.deleteLocalRef(I)}}catch{return null}finally{o.deleteLocalRef(y)}return Mt(t,r,p,h,m,g,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Dh(d);let u=Oo(d);return function(f){return u}}function Oo(t){let e=Rh();return Object.setPrototypeOf(e,qs),e._o=t,e}function Rh(){let t=function(){return t.invoke(this,arguments)};return t}qs=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Fo(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Et(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Et(this),this._o[0].implementation},set(t){Et(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Et(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Et(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Et(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Et(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===at&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Fo(this.methodName,this.overloads,"argument types do not match any of:")}}});function zs(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Et(t){let e=t._o;e.length>1&&Fo(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Fo(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function Mt(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=ee.getEnv());let d,u;return n===at?(d=s.vaMethod(a,c,l),u=s.nonvirtualVaMethod(a,c,l)):n===on?(d=s.staticVaMethod(a,c,l),u=d):(d=s.constructor(c,l),u=d),Oh([t,e,n,r,o,i,d,u])}function Oh(t){let e=Fh();return Object.setPrototypeOf(e,Ks),e._p=t,e}function Fh(){let t=function(){return t.invoke(this,arguments)};return t}Ks=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Po)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(ee),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,u=Qs(i,s,l,c,d,t,this),f=Hs(a);u._m=f,this._r=u,f.replace(u,l===at,d,ee,de),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return Mt(...e,null,t)}},invoke:{value(t,e){let n=ee.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===at,c=e.length,d=2+c;n.pushLocalFrame(d);let u=null;try{let f;a?f=t.$getHandle():(u=t.$borrowClassHandle(n),f=u.value);let p,h=t.$t;l===void 0?p=r[3]:(p=l._m.resolveTarget(t,a,n,de),Zs&&l._c.has(Hn())&&(h=Js));let m=[n.handle,f,p];for(let b=0;b!==c;b++)m.push(s[b].toJni(e[b],n));let g;h===zn?g=r[6]:(g=r[7],a&&m.splice(2,0,t.$copyClassHandle(n)));let y=g.apply(null,m);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{u!==null&&u.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Qs(t,e,n,r,o,i,s=null){let l=new Set,a=jh([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function jh(t){return function(){return $h(arguments,t)}}function $h(t,e){let n=new k(t[0],ee),[r,o,i,s,l,a,c,d]=e,u=[],f;if(i===at){let m=o.$C;f=new m(t[1],zn,n,!1)}else f=o;let p=Hn();n.pushLocalFrame(3);let h=!0;ee.link(p,n);try{d.add(p);let m;c===null||!Pt.has(p)?m=a:m=c;let g=[],y=t.length-2;for(let I=0;I!==y;I++){let C=l[I].fromJni(t[2+I],n,!1);g.push(C),u.push(C)}let b=m.apply(f,g);if(!s.isCompatible(b))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let E=s.toJni(b,n);return s.type==="pointer"&&(E=n.popLocalFrame(E),h=!1,u.push(b)),E}catch(m){let g=m.$h;return g!==void 0?n.throw(g):Script.nextTick(()=>{throw m}),s.defaultValue}finally{ee.unlink(p),h&&n.popLocalFrame(NULL),d.delete(p),u.forEach(m=>{if(m===null)return;let g=m.$dispose;g!==void 0&&g.call(m)})}}function Dh(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Vh([e,n]))}function Vh(t){let e=Bh();return Object.setPrototypeOf(e,Ys),e._p=t,e}function Bh(){return function(){return this}}Ys=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function Uh(t,e,n,r,o){let i=e[2]==="s"?xo:Ro,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===xo?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let u,f,p=d.type;return i===xo?(u=o.getStaticField(p),f=o.setStaticField(p)):(u=o.getField(p),f=o.setField(p)),zh([i,d,s,u,f])}function zh(t){return function(e){return new Xs([e].concat(t))}}function Xs(t){this._p=t}Object.defineProperties(Xs.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=ee.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Ro){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=ee.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===Ro){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Gn=class t{static fromBuffer(e,n){let r=Gs(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Gh(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),ee.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Gs(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Gs(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Gh(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Hh(){switch(Le.state){case"empty":{Le.state="pending";let t=Le.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Le.loaders=e.$new(),Le.Integer=n;let r=t.loader;return r!==null&&jo(t,r),Le.state="ready",Le}case"pending":do Thread.sleep(.05);while(Le.state==="pending");return Le;case"ready":return Le}}function jo(t,e){let{factories:n,loaders:r,Integer:o}=Le,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function ea(t){let e=Pt.get(t);e===void 0&&(e=0),e++,Pt.set(t,e)}function ta(t){let e=Pt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?Pt.delete(t):Pt.set(t,e)}function Jh(t){return t.slice(t.lastIndexOf(".")+1)}function $o(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Zh(t){let e=t.split(".");return e[e.length-1]+".java"}var Wh=4,na=Process.pointerSize,Bo=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=pt,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=en(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Ye(e);return this.vm=n,js(n),pt._initialize(n,e),this.classFactory=new pt,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{pt._disposeAll(n),k.dispose(n)}),Script.nextTick(()=>{Ye.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Qt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();Ae("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Wh),l=Memory.alloc(na);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let u=0;u!==a;u++)d.push(c.add(u*na).readPointer());o.deallocate(c);try{for(let u of d){let f=i.getClassName(u);e.onMatch(f,u)}e.onComplete()}finally{d.forEach(u=>{i.deleteLocalRef(u)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;$e(n,o,l=>{let a=uo(c=>{let d=i(s,l,c);try{let u=o.getClassName(d);e.onMatch(u,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;$e(r,i,u=>{let f=po(p=>(a.push(c(d,u,p)),!0));co(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(u=>{let f=n.cast(u,l);e.onMatch(f)})}finally{a.forEach(u=>{i.deleteGlobalRef(u)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),u=a*i;for(let f=0;f<u;f+=i){let h=d.add(f).add(4).readPointer();if(h.isNull()||h.equals(r))continue;let g=h.add(24).readPointer().readUtf8String();if(g.startsWith("L")){let y=g.substring(1,g.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return bt.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&ra(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){ra(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(p,h){return i||(i=!0,oa(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[u])=>u-d).map(([d,u])=>u)[0];c.implementation=function(...d){let u=c.call(this,...d);return!i&&s==="early"&&(i=!0,oa(e,u),o._performPendingVmOps()),u}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return fo(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return go(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return yo(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return _o(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function ra(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function oa(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var Uo=new Bo;Script.bindWeak(Uo,()=>{Uo._dispose()});var _=Uo;var ia=null;function Rt(t,e){let n=t[e];if(n!=null&&"value"in n)return n.value;let r=t.getClass().getDeclaredField(e);return r.setAccessible(!0),r.get(t)}function qh(t,e,n){let r=t[e];if(r!=null&&"value"in r){r.value=n;return}let o=t.getClass().getDeclaredField(e);o.setAccessible(!0),o.set(t,n)}function sa(t){ia=t}function Kh(t,e,n){let r=_.use("android.app.ActivityView"),o=_.use("android.hardware.display.VirtualDisplay"),i=_.use("android.app.ActivityView$StateCallback"),s=r.$new(t),l=!1,a,c=null,d=null,u=null,f=!1;if(a={view:s,getDisplayId(){let h=Rt(s,"mVirtualDisplay"),m=h===null?null:_.cast(h,o);return m===null?-1:Number(m.getDisplay().getDisplayId())},startActivity(h){s.startActivity.overload("android.content.Intent").call(s,h)},setSurfaceLayer(h){try{let m=Rt(s,"mSurfaceView");if(m===null)return!1;let g=Rt(m,"mSurfaceControl");if(g===null)return!1;let y=_.use("android.view.SurfaceControl"),b=_.cast(g,y);y.openTransaction();try{b.setLayer(h)}finally{y.closeTransaction()}return!0}catch(m){return n(`native_activity_host_surface_layer_failed layer=${h} error=${m}`),!1}},resize(h,m,g){let y=Rt(s,"mVirtualDisplay"),b=y===null?null:_.cast(y,o);return b===null?!1:(b.resize(h,m,g),!0)},release(){if(l)return;l=!0,d!==null&&u!==null&&d.removeCallbacks(u);let h=Rt(s,"mVirtualDisplay");try{s.release()}catch(m){if(h===null)throw m;_.cast(h,o).release(),qh(s,"mVirtualDisplay",null),n(`native_activity_host_release_fallback error=${m}`)}f&&e.onDestroyed(a),n("native_activity_host_released")}},i.class.getDeclaredConstructors().length>0)c=_.registerClass({name:`com.lingfans.probe.AlertActivityHostState${Process.id}_${Date.now()}`,superClass:i,methods:{onActivityViewReady:[{returnType:"void",argumentTypes:["android.app.ActivityView"],implementation(){e.onReady(a)}}],onActivityViewDestroyed:[{returnType:"void",argumentTypes:["android.app.ActivityView"],implementation(){e.onDestroyed(a)}}]}}).$new(),s.setCallback(c),n("native_activity_host_callback_mode=framework_callback");else{let h=_.use("android.os.Handler"),m=_.use("android.os.Looper"),g=_.registerClass({name:`com.lingfans.probe.AlertActivityHostReadyPoll${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!l){try{if(Rt(s,"mVirtualDisplay")!==null){f=!0,e.onReady(a);return}}catch(y){n(`native_activity_host_ready_poll_failed error=${y}`)}d.postDelayed(u,50)}}}});d=h.$new(m.getMainLooper()),u=g.$new(),d.post(u),n("native_activity_host_callback_mode=virtual_display_poll")}return a.callback=c,a.readyHandler=d,a.readyRunnable=u,a}function aa(t,e,n){return(ia||Kh)(t,e,n)}function la(t,e){try{if(String(t.getClass().getName())==="android.app.ActivityView")return t.release(),!0;let n=t.getClass().getDeclaredField("mVirtualDisplay");n.setAccessible(!0);let r=n.get(t),o=_.use("android.hardware.display.VirtualDisplay"),i=r===null?null:_.cast(r,o);return i!==null&&(i.release(),n.set(t,null)),!0}catch(n){return e(`embedded_host_view_release_failed class=${t.getClass().getName()} error=${n}`),!1}}var da="LingFansSystemAlertActivityView",ua=da,Jn=!1,Yh=1,Qh=8,Xh=64,em=256,tm=1024,Ot=null;function nm(){if(Ot!==null)return Ot;let t="com.lingfans.activityview.SystemAlertSurfaceHost";try{return Ot=_.use(t),Ot}catch{}return Ot=_.registerClass({name:t,superClass:_.use("android.widget.FrameLayout"),fields:{mVirtualDisplay:"android.hardware.display.VirtualDisplay"},methods:{$init:[{returnType:"void",argumentTypes:["android.content.Context"],implementation(e){this.$super.$init(e)}}]}}),Ot}function ca(t,e){try{return t.setDisplayId(e),!0}catch{try{let r=_.use("android.view.InputEvent"),o=_.use("java.lang.Integer"),i=_.array("java.lang.Class",[o.TYPE.value]),s=r.class.getDeclaredMethod.overload("java.lang.String","[Ljava.lang.Class;").call(r.class,"setDisplayId",i);s.setAccessible(!0);let l=_.array("java.lang.Object",[o.$new(e)]);return s.invoke.overload("java.lang.Object","[Ljava.lang.Object;").call(s,t,l),!0}catch{return!1}}}function rm(t){let e=_.use("android.view.MotionEvent"),n=_.use("android.view.MotionEvent$PointerProperties"),r=_.use("android.view.MotionEvent$PointerCoords"),o=Number(t.getPointerCount()),i=[],s=[];for(let l=0;l<o;l+=1){let a=n.$new();t.getPointerProperties(l,a),i.push(a);let c=r.$new();t.getPointerCoords(l,c),Number(c.pressure.value)<=0&&(c.pressure.value=1),Number(c.size.value)<=0&&(c.size.value=1),s.push(c)}return e.obtain(t.getDownTime(),t.getEventTime(),t.getAction(),o,_.array("android.view.MotionEvent$PointerProperties",i),_.array("android.view.MotionEvent$PointerCoords",s),t.getMetaState(),t.getButtonState(),t.getXPrecision(),t.getYPrecision(),0,0,4098,0)}function om(t,e,n){let r=nm(),o=_.use("android.widget.FrameLayout$LayoutParams"),i=_.use("android.view.TextureView"),s=_.use("android.view.TextureView$SurfaceTextureListener"),l=_.use("android.view.Surface"),a=_.use("android.view.View$OnTouchListener"),c=_.use("android.view.MotionEvent"),d=_.use("android.hardware.input.InputManager"),u=r.$new(t),f=i.$new(t);f.setOpaque(!0),u.addView(f,o.$new(-1,-1));let p=!1,h=null,m=null,g=1,y=1,b=240,E,I=w=>{if(p||u.mVirtualDisplay.value!==null)return;g=Math.max(1,Number(u.getWidth())),y=Math.max(1,Number(u.getHeight()));let S=_.use("android.hardware.display.DisplayManager"),L=_.cast(t.getSystemService("display"),S),T=Yh|Qh|Xh|em|tm,A=L.createVirtualDisplay(ua,g,y,b,w,T);if(A===null)throw new Error("VirtualDisplay creation returned null");u.mVirtualDisplay.value=A;let O=Number(A.getDisplay().getDisplayId()),$=_.use("android.os.Build$VERSION");if(Number($.SDK_INT.value)<33){if(m=_.use("android.hardware.input.InputManager").getInstance().createInputForwarder(O),m===null)throw new Error(`InputForwarder creation returned null display=${O}`);n(`texture_host_input_forwarder_created display_id=${O}`)}n(`surface_host_display_created display_id=${A.getDisplay().getDisplayId()} size=${g}x${y} density=${b} flags=${T}`),e.onReady(E)},C=_.registerClass({name:`com.lingfans.probe.AlertTextureListener${Process.id}_${Date.now()}`,implements:[s],methods:{onSurfaceTextureAvailable(w,S,L){try{h=l.$new(w),I(h)}catch(T){n(`texture_host_display_create_failed error=${T}`)}},onSurfaceTextureSizeChanged(w,S,L){u.mVirtualDisplay.value!==null&&S>0&&L>0&&(S!==g||L!==y)&&(g=S,y=L,u.mVirtualDisplay.value.resize(S,L,b))},onSurfaceTextureDestroyed(w){return h!==null&&(h.release(),h=null),n("texture_host_surface_destroyed"),!0},onSurfaceTextureUpdated(w){}}}).$new();f.setSurfaceTextureListener(C);let P=_.registerClass({name:`com.lingfans.probe.AlertSurfaceTouch${Process.id}_${Date.now()}`,implements:[a],methods:{onTouch(w,S){let L=u.mVirtualDisplay.value;if(p||L===null)return!0;Number(S.getActionMasked())===0&&e.onInteraction!==void 0&&e.onInteraction();let T=m!==null&&Jn?rm(S):c.obtain(S);try{if(T.setSource(4098),m!==null){let A=!1;Jn&&(A=ca(T,Number(L.getDisplay().getDisplayId())));let O=!!m.forwardEvent(T);return Jn&&Number(S.getActionMasked())===c.ACTION_DOWN.value&&n(`texture_host_input_forwarded target_display_id=${L.getDisplay().getDisplayId()} display_bound=${A} accepted=${O}`),O}return ca(T,Number(L.getDisplay().getDisplayId())),!!d.getInstance().injectInputEvent(T,0)}catch(A){return n(`surface_host_input_failed action=${S.getActionMasked()} error=${A}`),!0}finally{T.recycle()}}}}).$new();return f.setOnTouchListener(P),E={view:u,getDisplayId(){let w=u.mVirtualDisplay.value;return w===null?-1:Number(w.getDisplay().getDisplayId())},startActivity(w){let S=E.getDisplayId();if(S<=0)throw new Error("Surface host display is not ready");let T=_.use("android.app.ActivityOptions").makeBasic();T.setLaunchDisplayId(S),t.startActivity(w,T.toBundle())},setSurfaceLayer(w){return!0},resize(w,S,L){g=Math.max(1,Math.round(w)),y=Math.max(1,Math.round(S)),b=Math.max(1,Math.round(L));let T=u.mVirtualDisplay.value;return T===null?!1:(T.resize(g,y,b),!0)},release(){if(p)return;p=!0,f.setOnTouchListener(null),f.setSurfaceTextureListener(null);let w=u.mVirtualDisplay.value;w!==null&&(w.release(),u.mVirtualDisplay.value=null),h!==null&&(h.release(),h=null),m=null,e.onDestroyed(E),n("texture_activity_host_released")}},E.retained=[f,C,P],E}function im(t=da,e=!1){ua=t,Jn=e,sa(om)}im();function Zn(t,e){try{let r=t[e];if(r!=null){let o=r.value===void 0?r:r.value;return Number(o)}}catch{}let n=t.getClass().getField(e);return n.setAccessible(!0),Number(n.get(t))}function pa(t,e){try{let n=t.getDisplayId();return n<=0?(e("activity_view_display_unavailable reason=virtual_display_null"),-1):(e(`activity_view_display_resolved display_id=${n}`),n)}catch(n){return e(`activity_view_display_resolve_failed error=${n}`),-1}}function fa(t){let e=new Map;try{let n=_.use("android.app.ActivityManager"),o=n.getService.overload().call(n).getAllStackInfos();if(o===null)return e;let i=Number(o.size());for(let s=0;s<i;s+=1){let l=o.get(s);e.set(Zn(l,"stackId"),Zn(l,"displayId"))}}catch(n){t(`stack_display_query_failed error=${n}`)}return e}function ha(t){return Zn(t,"stackId")}function ma(t){try{return Zn(t,"displayId")}catch{return-1}}function _a(t,e,n,r){if(n<=0)throw new Error(`Invalid virtual display id: ${n}`);let o=t.getDisplayId();if(o!==n)throw new Error(`ActivityView display changed: expected=${n} actual=${o}`);t.startActivity(e),r(`target_start_dispatched display_id=${n}`)}var ga="lingfans_activityview_overlay",ya="target_component",sm="com.lingfans.activityview.action.STOP_TARGET",am="target_package",lm=["com.zzh.superlingfans","com.android.systemui"];function re(t){return`${t.packageName}/${t.activityName}`}function va(t){let n=_.use("android.content.Intent").$new();return n.setClassName(t.packageName,t.activityName),n.addFlags(268435456),n.addFlags(134217728),n.addFlags(32768),n}function Wn(t,e){let n=_.use("android.content.Intent"),r=_.use("java.util.ArrayList"),o=_.use("android.content.pm.ResolveInfo"),i=t.getPackageManager(),s=n.$new("android.intent.action.MAIN");s.addCategory("android.intent.category.LAUNCHER");let l=_.cast(i.queryIntentActivities(s,0),r),a=new Set([...lm,"com.sgmw.lingos.launcher","android","com.topjohnwu.magisk","org.lsposed.manager"]),c=new Map,d=Number(r.size.overload().call(l));for(let f=0;f<d;f+=1){let p=_.cast(r.get.overload("int").call(l,f),o),h=p.activityInfo.value;if(h===null)continue;let m=String(h.packageName.value),g=String(h.name.value);if(a.has(m))continue;let y=p.loadLabel(i),E={label:y===null?m:String(y),packageName:m,activityName:g};c.set(re(E),E)}let u=Array.from(c.values());return u.sort((f,p)=>f.label.localeCompare(p.label,"zh-CN")),e(`launch_targets_loaded count=${u.length}`),u}function ba(t,e,n){let r=t.getSharedPreferences(ga,0),o=String(r.getString(ya,"")),i=e.find(s=>re(s)===o)||null;return n(`target_restore saved=${o||"none"} available=${i!==null}`),i}function wa(t,e,n){t.getSharedPreferences(ga,0).edit().putString(ya,re(e)).apply(),n(`target_persisted component=${re(e)} label=${e.label}`)}function sn(t,e,n,r){try{let o=_.use("android.app.ActivityManager"),i=_.use("java.util.ArrayList"),s=_.use("android.app.ActivityManager$RunningTaskInfo"),l=_.cast(t.getSystemService("activity"),o),a=o.getService.overload().call(o),c=_.cast(l.getRunningTasks(100),i),d=Number(i.size.overload().call(c)),u=0;for(let f=0;f<d;f+=1){let p=_.cast(i.get.overload("int").call(c,f),s),h=p.baseActivity.value,m=p.topActivity.value,g=h===null?"":String(h.getPackageName()),y=m===null?"":String(m.getPackageName());if(g!==e&&y!==e)continue;let b=Number(p.id.value),E=!!a.removeTask.overload("int").call(a,b);E&&(u+=1),r(`task_remove_result package=${e} task_id=${b} result=${E} reason=${n}`)}return r(`task_remove_complete package=${e} removed=${u} reason=${n}`),u}catch(o){return r(`task_remove_failed package=${e} reason=${n} error=${o}`),0}}function zo(t,e,n,r){let o={expectedTaskIds:[],unexpectedTasks:[]};try{let i=_.use("android.app.ActivityManager"),s=_.use("java.util.ArrayList"),l=_.use("android.app.ActivityManager$RunningTaskInfo"),a=_.cast(t.getSystemService("activity"),i),c=_.cast(a.getRunningTasks(100),s),d=null,u=Number(s.size.overload().call(c));for(let f=0;f<u;f+=1){let p=_.cast(s.get.overload("int").call(c,f),l),h=p.baseActivity.value,m=p.topActivity.value,g=h===null?"":String(h.getPackageName()),y=m===null?"":String(m.getPackageName());if(g!==e&&y!==e)continue;let b=Number(p.id.value),E=ma(p),I=-1;E<=0&&(I=ha(p),d===null&&(d=fa(r)),E=d.get(I)??E,E<=0&&I>0&&(E=n)),E===n?o.expectedTaskIds.push(b):o.unexpectedTasks.push({taskId:b,displayId:E,stackId:I})}}catch(i){r(`task_display_query_failed package=${e} expected_display=${n} error=${i}`)}return o}function qn(t,e,n,r){if(t.length===0)return 0;try{let o=_.use("android.app.ActivityManager"),i=o.getService.overload().call(o),s=0;for(let l of t){let a=!!i.removeTask.overload("int").call(i,l);a&&(s+=1),r(`task_remove_result package=${e} task_id=${l} result=${a} reason=${n}`)}return s}catch(o){return r(`task_remove_ids_failed package=${e} reason=${n} error=${o}`),0}}function Go(t,e,n){try{let r=_.use("android.app.ActivityManager"),o=_.use("java.util.ArrayList"),i=_.use("android.app.ActivityManager$RunningAppProcessInfo"),l=_.cast(t.getSystemService("activity"),r).getRunningAppProcesses();if(l===null)return n(`target_process_query_complete package=${e} pids=none`),[];let a=_.cast(l,o),c=Number(o.size.overload().call(a)),d=[];for(let u=0;u<c;u+=1){let f=_.cast(o.get.overload("int").call(a,u),i),p=String(f.processName.value);p!==e&&!p.startsWith(`${e}:`)||d.push(Number(f.pid.value))}return n(`target_process_query_complete package=${e} pids=${d.length===0?"none":d.join(",")}`),d}catch(r){return n(`target_process_query_failed package=${e} error=${r}`),[]}}function Ea(t,e,n,r,o,i,s){let l=Date.now(),a=_.use("android.os.Handler"),c=_.use("android.os.Looper"),d=a.$new(c.getMainLooper()),f=_.registerClass({name:`com.lingfans.probe.AlertActivityTargetStopPoll${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){let p=new Set(Go(t,e,i)),h=n.filter(m=>p.has(m));if(h.length===0){s(!1);return}if(Date.now()-l>=o){i(`target_stop_wait_timeout package=${e} remaining_pids=${h.join(",")}`),s(!0);return}d.postDelayed(f,r)}}}).$new();return d.postDelayed(f,r),[d,f]}function Ho(t,e,n,r){try{let i=_.use("android.content.Intent").$new(sm);i.putExtra(am,e),t.sendBroadcast(i),r(`target_stop_broadcast_sent package=${e} reason=${n}`)}catch(o){r(`target_stop_broadcast_failed package=${e} reason=${n} error=${o}`)}}var Ft=40,ft=40,Jo=8,Zo=1,Sa=112,Ta=36,Ia=6;function ae(t,e){return Number(_.use("android.graphics.Color").parseColor(e))}function Be(t){let e=t.getResources().getConfiguration(),n=(Number(e.uiMode.value)&48)===32;return n?{night:n,surface:ae(t,"#F51B1E22"),surfaceOpaque:ae(t,"#1B1E22"),text:ae(t,"#F2F4F7"),secondaryText:ae(t,"#ADB5BD"),divider:ae(t,"#343A40"),pressed:ae(t,"#2A3036"),dangerPressed:ae(t,"#593C2025"),selected:ae(t,"#5AA6A8"),selectedFill:ae(t,"#263C5557"),spinner:ae(t,"#C3CAD1"),spinnerTrack:ae(t,"#3B424A"),handleSurface:ae(t,"#B31B1E22"),handleLine:ae(t,"#F2F4F7")}:{night:n,surface:ae(t,"#F5F7F8FA"),surfaceOpaque:ae(t,"#F7F8FA"),text:ae(t,"#1F2328"),secondaryText:ae(t,"#667085"),divider:ae(t,"#D9DEE5"),pressed:ae(t,"#E7EAEE"),dangerPressed:ae(t,"#24C33B45"),selected:ae(t,"#2F7477"),selectedFill:ae(t,"#142F7477"),spinner:ae(t,"#5D6872"),spinnerTrack:ae(t,"#D9DEE5"),handleSurface:ae(t,"#A6FFFFFF"),handleLine:ae(t,"#343A40")}}function ht(t,e,n){let o=_.use("android.graphics.drawable.GradientDrawable").$new();return o.setColor(t),o.setCornerRadius(e),n!==void 0&&o.setStroke.overload("int","int").call(o,1,n),o}function Wo(t){return ht(_.use("android.graphics.Color").TRANSPARENT.value,Jo,t.divider)}function qo(t){return ht(t.surfaceOpaque,Jo,t.divider)}function an(t){return ht(t.surfaceOpaque,Jo,t.divider)}function Ko(t){return ht(t.selectedFill,6,t.selected)}function Yo(t){return ht(t.handleSurface,9,t.handleLine)}function Qo(t){return ht(t.handleLine,3)}function Je(t,e=!1,n=6){let o=_.use("android.graphics.drawable.StateListDrawable").$new();return o.addState(_.array("int",[16842919]),ht(e?t.dangerPressed:t.pressed,n)),o.addState(_.array("int",[]),ht(_.use("android.graphics.Color").TRANSPARENT.value,n)),o}function St(t,e,n,r,o){let i=_.use("android.graphics.Bitmap"),s=_.use("android.graphics.Bitmap$Config"),l=_.use("android.graphics.Canvas"),a=_.use("android.graphics.Paint"),c=_.use("android.graphics.Paint$Style"),d=_.use("android.graphics.Paint$Cap"),u=i.createBitmap(r,o,s.ARGB_8888.value),f=l.$new(u),p=r/2,h=o/2,m=Math.min(r,o),g=a.$new(3);if(g.setStyle(c.STROKE.value),g.setStrokeCap(d.ROUND.value),g.setColor(e),g.setStrokeWidth(Math.max(1.5,m*.075)),t==="close"){let y=m*.34;f.drawLine(p-y,h-y,p+y,h+y,g),f.drawLine(p+y,h-y,p-y,h+y,g)}else if(t==="handle")g.setStrokeWidth(Math.max(2,o*.25)),f.drawLine(p-r*.32,h,p+r*.32,h,g);else if(t==="resize"){g.setStrokeWidth(Math.max(1.5,m*.055));for(let y=0;y<3;y+=1){let b=m*(.17+y*.16);f.drawLine(p+m*.48-b,h+m*.48,p+m*.48,h+m*.48-b,g)}}else if(t==="spinner"){let y=_.use("android.graphics.RectF"),b=m*.12,E=y.$new(p-m/2+b,h-m/2+b,p+m/2-b,h+m/2-b);g.setStrokeWidth(Math.max(2,m*.075)),g.setColor(n),f.drawArc(E,0,360,!1,g),g.setColor(e),f.drawArc(E,-90,96,!1,g)}return u}function Kn(t,e,n,r){let o=_.use("java.lang.String"),i=_.use("android.widget.ImageView"),s=_.use("android.widget.ImageView$ScaleType"),l=i.$new(t),a=St(e,r.secondaryText,r.secondaryText,20,20);return l.setImageBitmap(a),l.setScaleType(s.CENTER.value),l.setBackground(Je(r,!0)),l.setContentDescription(o.$new(n)),l.setClickable(!0),l.setFocusable(!1),{view:l,applyPalette(c){let d=a;a=St(e,c.secondaryText,c.secondaryText,20,20),l.setImageBitmap(a),l.setBackground(Je(c,!0)),d.recycle()},release(){a.recycle()}}}function Yn(t,e,n){let o=_.use("android.widget.ImageView").$new(t),i=e==="handle"?44:ft,s=e==="handle"?10:ft,l=St(e,n.secondaryText,n.secondaryText,i,s);return o.setImageBitmap(l),{view:o,applyPalette(a){let c=l;l=St(e,a.secondaryText,a.secondaryText,i,s),o.setImageBitmap(l),c.recycle()},release(){l.recycle()}}}var Xn="lingfans_system_alert_activityview_transition";function Qn(t,e,n){return Math.max(e,Math.min(t,n))}function ln(t,e,n,r){let o=_.use("android.widget.FrameLayout"),i=_.use("android.widget.FrameLayout$LayoutParams"),s=_.use("android.widget.LinearLayout"),l=_.use("android.widget.LinearLayout$LayoutParams"),a=_.use("android.widget.TextView"),c=_.use("android.widget.ImageView"),d=_.use("android.view.Gravity"),u=_.use("java.lang.String"),f=_.use("android.text.TextUtils$TruncateAt"),p=_.use("android.animation.ObjectAnimator"),h=_.use("android.view.animation.LinearInterpolator"),m=Math.min(e,n),g=Qn(Math.floor(m*.13),36,58),y=Qn(Math.floor(m*.05),14,18),b=Qn(Math.floor(m*.04),10,18),E=Qn(Math.floor(e*.08),20,64),I=Be(t),x=o.$new(t);x.setTag(u.$new(Xn)),x.setBackgroundColor(I.surface),x.setClickable(!0),x.setFocusable(!0),x.setElevation(96);let C=s.$new(t);C.setOrientation(s.VERTICAL.value),C.setGravity(d.CENTER.value),C.setPadding(E,0,E,0);let M=c.$new(t),P=St("spinner",I.spinner,I.spinnerTrack,g,g);M.setImageBitmap(P),C.addView(M,l.$new(g,g));let w=_.array("float",[0,360]),S=p.ofFloat.overload("java.lang.Object","java.lang.String","[F").call(p,M,"rotation",w);S.setDuration(850),S.setRepeatCount(-1),S.setInterpolator(h.$new()),S.start();let L=a.$new(t);L.setText.overload("java.lang.CharSequence").call(L,u.$new(r)),L.setTextColor(I.text),L.setTextSize.overload("float").call(L,y),L.setGravity(d.CENTER.value),L.setSingleLine(!0),L.setEllipsize(f.END.value);let T=l.$new(-1,-2);T.topMargin.value=b,C.addView(L,T);let A=i.$new(-1,-2);A.gravity.value=d.CENTER.value,x.addView(C,A);let $=_.registerClass({name:`com.lingfans.probe.AlertActivityTransitionTouch${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(){return!0}}}).$new();return x.setOnTouchListener($),{root:x,label:L,indicator:M,release:()=>{P.recycle()},animator:S,applyTheme:()=>{I=Be(t),x.setBackgroundColor(I.surface),L.setTextColor(I.text);let G=P;P=St("spinner",I.spinner,I.spinnerTrack,g,g),M.setImageBitmap(P),G.recycle()},retained:[$,S,P]}}function er(t,e){let n=_.use("java.lang.String");t.label.setText.overload("java.lang.CharSequence").call(t.label,n.$new(e))}function cn(t,e){if(e!==null){try{e.animator.cancel()}catch{}try{t.removeView(e.root)}catch{}e.release()}}var cm=150,dm=2,um=6;function La(t,e){setTimeout(()=>{_.scheduleOnMainThread(()=>{e()&&t.startPopulation()})},32)}function Ca(t,e,n,r){let o=_.use("android.widget.FrameLayout$LayoutParams"),i=ln(t,n.width,n.height,r);return e.addView(i.root,o.$new(-1,-1)),i}function ka(t,e){er(t,e)}function Xo(t,e){cn(t,e)}function Aa(t,e,n){return Math.max(e,Math.min(t,n))}function pm(t,e){try{let n=_.use("android.content.ComponentName");return t.getActivityIcon(n.$new(e.packageName,e.activityName))}catch{try{return t.getApplicationIcon(e.packageName)}catch{return t.getDefaultActivityIcon()}}}function Na(t,e,n,r,o,i,s,l,a){let c=_.use("android.widget.FrameLayout"),d=_.use("android.widget.FrameLayout$LayoutParams"),u=_.use("android.widget.LinearLayout"),f=_.use("android.widget.LinearLayout$LayoutParams"),p=_.use("android.widget.GridLayout"),h=_.use("android.widget.GridLayout$LayoutParams"),m=_.use("android.widget.ImageView"),g=_.use("android.widget.ImageView$ScaleType"),y=_.use("android.widget.ScrollView"),b=_.use("android.widget.TextView"),E=_.use("android.view.WindowManager$LayoutParams"),I=_.use("android.graphics.PixelFormat"),x=_.use("android.view.Gravity"),C=_.use("android.graphics.Color"),M=_.use("java.lang.String"),P=_.use("android.text.TextUtils$TruncateAt"),w=Be(t),S=c.$new(t);S.setTag(s),S.setBackground(qo(w)),S.setClipToOutline(!0),S.setElevation(24);let L=b.$new(t);L.setText.overload("java.lang.CharSequence").call(L,M.$new("\u9009\u62E9\u5E94\u7528")),L.setTextColor(w.text),L.setTextSize.overload("float").call(L,15),L.setGravity(x.CENTER_VERTICAL.value),L.setPadding(16,4,ft+8,0),L.setSingleLine(!0),L.setEllipsize(P.END.value),S.addView(L,d.$new(-1,Ft));let T=Yn(t,"handle",w),A=d.$new(44,10);A.gravity.value=x.TOP.value|x.CENTER_HORIZONTAL.value,S.addView(T.view,A);let O=Kn(t,"close","\u5173\u95ED\u5E94\u7528\u9009\u62E9",w),$=d.$new(ft,Ft);$.gravity.value=x.TOP.value|x.RIGHT.value,$.rightMargin.value=8,S.addView(O.view,$);let V=_.use("android.view.View").$new(t);V.setBackgroundColor(w.divider);let B=d.$new(-1,Zo);B.gravity.value=x.TOP.value,B.topMargin.value=Ft-Zo,S.addView(V,B);let G=Aa(Math.floor((e.width-16)/cm),dm,um),H=Math.floor((e.width-16)/G),se=e.height<=320,J=Aa(Math.floor(H*.48),44,se?60:76),le=J+(se?46:54),K=p.$new(t);K.setColumnCount(G),K.setUseDefaultMargins(!1),K.setPadding(8,8,8,8);let oe=y.$new(t);oe.setFillViewport(!0),oe.setBackgroundColor(C.TRANSPARENT.value),oe.addView(K,d.$new(-1,-2));let ue=d.$new(-1,-1);ue.topMargin.value=Ft,S.addView(oe,ue);let ve=b.$new(t);ve.setText.overload("java.lang.CharSequence").call(ve,M.$new("\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026")),ve.setTextColor(w.secondaryText),ve.setTextSize.overload("float").call(ve,14),ve.setGravity(x.CENTER.value);let W=d.$new(-1,-1);W.topMargin.value=Ft,S.addView(ve,W);let he=_.registerClass({name:`com.lingfans.probe.AlertActivityPickerClose${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){a.onClose()}}}).$new();O.view.setOnClickListener(he);let Te=_.registerClass({name:`com.lingfans.probe.AlertActivityPickerItem${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(we){let pe=String(we.getTag()),qe=n.find(nt=>re(nt)===pe);qe!==void 0&&a.onSelect(qe)}}}).$new(),be=t.getPackageManager(),j=[],Y=[he,Te,O,T,j],Re=null,F=null,U=!1,z=!1,X=!1,te=we=>{let pe=u.$new(t);pe.setOrientation(u.VERTICAL.value),pe.setGravity(x.CENTER.value),pe.setPadding(6,8,6,4),pe.setTag(M.$new(re(we))),pe.setContentDescription(M.$new(we.label)),pe.setClickable(!0),pe.setFocusable(!1);let qe=r!==null&&re(r)===re(we);qe?pe.setBackground(Ko(w)):pe.setBackground(Je(w));let nt=m.$new(t);nt.setImageDrawable(pm(be,we)),nt.setScaleType(g.FIT_CENTER.value),nt.setDuplicateParentStateEnabled(!0),pe.addView(nt,f.$new(J,J));let Ie=b.$new(t);Ie.setText.overload("java.lang.CharSequence").call(Ie,M.$new(we.label)),Ie.setTextColor(w.text),Ie.setTextSize.overload("float").call(Ie,e.width<=480?13:15),Ie.setGravity(x.CENTER.value),Ie.setSingleLine(!0),Ie.setEllipsize(P.END.value),Ie.setPadding(2,4,2,0),pe.addView(Ie,f.$new(-1,se?30:34));let rt=h.$new();rt.width.value=H-12,rt.height.value=le,rt.setMargins(6,4,6,4),K.addView(pe,rt),pe.setOnClickListener(Te),j.push({view:pe,label:Ie,selected:qe})},ne=()=>{if(U||X)return;U=!0;let we=Date.now();l(`picker_population_started count=${n.length} batch=${G}`);let pe=0,qe=_.use("android.os.Handler"),nt=_.use("android.os.Looper");Re=qe.$new(nt.getMainLooper()),F=_.registerClass({name:`com.lingfans.probe.AlertActivityPickerPopulate${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(X||z)return;let rt=Math.min(pe+G,n.length);for(;pe<rt;)te(n[pe]),pe+=1;if(pe<n.length){Re.postDelayed(F,16);return}ve.setVisibility(8),l(`picker_population_complete count=${n.length} elapsed_ms=${Date.now()-we}`)}}}).$new(),Y.push(Re,F),Re.postDelayed(F,16)},He=()=>{z=!0,Re!==null&&F!==null&&Re.removeCallbacks(F)},ge=E.$new(e.width,e.height,o,i,I.TRANSLUCENT.value);ge.gravity.value=x.TOP.value|x.LEFT.value,ge.x.value=e.x,ge.y.value=e.y,ge.setTitle(M.$new("LingFansActivityViewPicker"));let tt=()=>{w=Be(t),S.setBackground(qo(w)),L.setTextColor(w.text),ve.setTextColor(w.secondaryText),V.setBackgroundColor(w.divider),T.applyPalette(w),O.applyPalette(w);for(let we of j)we.label.setTextColor(w.text),we.view.setBackground(we.selected?Ko(w):Je(w))},bn=()=>{X=!0,He(),T.release(),O.release()};return{root:S,params:ge,retained:Y,columns:G,iconSize:J,night:w.night,startPopulation:ne,stopPopulation:He,applyTheme:tt,release:bn}}var xa=100,fm=300,hm=1e4,mm=1200,Ma=250,_m=500,Pa=1500;function Ra(t,e,n,r,o,i,s,l){let a=Date.now(),c=null,d=null,u=null,f=_.use("android.os.Handler"),p=_.use("android.os.Looper"),h=f.$new(p.getMainLooper()),g=_.registerClass({name:`com.lingfans.probe.AlertActivityLaunchPoll${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!r())return;let y=Date.now(),b=zo(t,e.packageName,n,s);if(b.unexpectedTasks.length>0){let E=b.unexpectedTasks;if(b.expectedTaskIds.length===0){if(d===null)d=y,s(`target_task_wrong_display_pending component=${re(e)} expected_display=${n} actual=${E.map(I=>I.displayId).join(",")} stack=${E.map(I=>I.stackId).join(",")}`);else if(y-d>=_m){qn(E.map(I=>I.taskId),e.packageName,"escaped_display",s),s(`target_task_escaped component=${re(e)} expected_display=${n} actual=${E.map(I=>I.displayId).join(",")}`),i("task_wrong_display");return}}else qn(E.map(I=>I.taskId),e.packageName,"escaped_display_with_expected_task",s)}else d=null;if(b.expectedTaskIds.length>0){if(c===null)c=y,s(`target_task_detected component=${re(e)} display_id=${n}`);else if(y-c>=fm){o();return}}else c=null;if(l!==void 0&&l()){if(u===null)u=y,s(`target_system_confirmation_pending component=${re(e)} display_id=${n}`);else if(y-u>=Pa){s(`target_system_confirmation_stable component=${re(e)} display_id=${n} stable_ms=${Pa}`),o();return}}else u=null;if(y-a>=hm){i("task_timeout");return}h.postDelayed(g,xa)}}}).$new();return h.postDelayed(g,xa),[h,g]}function Oa(t){let e=_.use("android.os.Handler"),n=_.use("android.os.Looper"),r=e.$new(n.getMainLooper()),i=_.registerClass({name:`com.lingfans.probe.AlertActivityLaunchFailure${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){t()}}}).$new();return r.postDelayed(i,mm),[r,i]}function Fa(t,e,n,r,o,i){let s=_.use("android.os.Handler"),l=_.use("android.os.Looper"),a=s.$new(l.getMainLooper()),d=_.registerClass({name:`com.lingfans.probe.AlertActivityDisplayGuard${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!r())return;let u=zo(t,e.packageName,n,i);if(u.unexpectedTasks.length>0){let f=u.unexpectedTasks;qn(f.map(h=>h.taskId),e.packageName,"runtime_escaped_display",i);let p=f.map(h=>h.displayId);i(`runtime_task_escaped component=${re(e)} expected_display=${n} actual=${p.join(",")}`),o(p);return}a.postDelayed(d,Ma)}}}).$new();return a.postDelayed(d,Ma),[a,d]}function ja(t,e,n,r,o){let i=_.use("android.widget.FrameLayout"),s=_.use("android.widget.FrameLayout$LayoutParams"),l=_.use("android.view.Gravity"),a=_.use("android.graphics.Color"),c=_.use("java.lang.String"),d=Be(t),u=i.$new(t);u.setTag(n),u.setBackground(Wo(d)),u.setClipToOutline(!0),u.setElevation(24),o("overlay_stage=create_activity_view");let f=aa(t,e,o);f.view.setTag(r),f.view.setBackgroundColor(a.TRANSPARENT.value);let p=s.$new(-1,-1);u.addView(f.view,p);let h=i.$new(t);h.setContentDescription(c.$new("\u60AC\u6D6E\u753B\u4E2D\u753B\u83DC\u5355")),h.setAlpha(.66),h.setClickable(!0),h.setFocusable(!0),h.setElevation(48);let m=_.use("android.view.View").$new(t);m.setBackground(Yo(d));let g=s.$new(72,17);g.gravity.value=l.CENTER.value,h.addView(m,g);let y=_.use("android.view.View").$new(t);y.setBackground(Qo(d));let b=s.$new(56,5);b.gravity.value=l.CENTER.value,h.addView(y,b);let E=s.$new(Sa,Ta);E.gravity.value=l.TOP.value|l.CENTER_HORIZONTAL.value,E.topMargin.value=Ia,u.addView(h,E);let I=Yn(t,"resize",d);I.view.setContentDescription(c.$new("\u8C03\u6574\u5C0F\u7A97\u5927\u5C0F"));let x=s.$new(ft,ft);x.gravity.value=l.BOTTOM.value|l.RIGHT.value,u.addView(I.view,x);let C={applyTheme(){d=Be(t),u.setBackground(Wo(d)),m.setBackground(Yo(d)),y.setBackground(Qo(d)),I.applyPalette(d)},release(){I.release()}};return{root:u,activityView:f,handleView:h,resizeView:I.view,chrome:C}}var $a="lingfans_activityview_overlay",Da="display_density_dpi",ei=240,lt=160,dn=360,ti=20;function Tt(t){return Math.max(lt,Math.min(Math.round(t),dn))}function Va(t,e){let n=Number(t.getSharedPreferences($a,0).getInt(Da,ei)),r=Tt(n);return e(`activity_view_density_restored dpi=${r} saved=${n}`),r}function Ba(t,e,n){let r=Tt(e);return t.getSharedPreferences($a,0).edit().putInt(Da,r).apply(),n(`activity_view_density_persisted dpi=${r}`),r}function un(t,e,n,r,o){if(t===null)return!1;let i=Math.max(1,Math.round(e)),s=Math.max(1,Math.round(n)),l=Tt(r);try{return t.resize(i,s,l)?(o(`activity_view_density_applied dpi=${l} width=${i} height=${s}`),!0):(o(`activity_view_density_deferred dpi=${l} width=${i} height=${s}`),!1)}catch(a){return o(`activity_view_density_apply_failed dpi=${l} width=${i} height=${s} error=${a}`),!1}}function Ua(t,e,n,r,o,i){let s=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensityApply${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){un(t,e,n,r,i)}}}),l=_.use("android.os.Handler"),a=_.use("android.os.Looper"),c=l.$new(a.getMainLooper()),d=s.$new();return c.postDelayed(d,o),i(`activity_view_density_reapply_scheduled dpi=${Tt(r)} delay_ms=${o}`),[c,d]}function za(t,e,n,r,o,i,s,l,a){let c=_.use("android.widget.FrameLayout"),d=_.use("android.widget.FrameLayout$LayoutParams"),u=_.use("android.widget.TextView"),f=_.use("android.widget.ImageView"),p=_.use("android.widget.ImageView$ScaleType"),h=_.use("android.widget.SeekBar"),m=_.use("android.widget.PopupWindow"),g=_.use("android.view.Gravity"),y=_.use("android.content.res.ColorStateList"),b=_.use("java.lang.String"),E=_.use("android.text.TextUtils$TruncateAt"),I=Math.max(1,Math.min(300,r.width-16)),x=224,C=Be(t),M=Tt(o),P=!1,w=!1,S=c.$new(t);S.setBackground(an(C)),S.setElevation(20);let L=f.$new(t);try{let Oe=_.use("android.content.ComponentName");L.setImageDrawable(t.getPackageManager().getActivityIcon(Oe.$new(e.packageName,e.activityName)))}catch{L.setImageDrawable(t.getPackageManager().getApplicationIcon(e.packageName))}L.setScaleType(p.FIT_CENTER.value);let T=d.$new(32,32);T.setMargins(12,12,0,0),S.addView(L,T);let A=u.$new(t);A.setText.overload("java.lang.CharSequence").call(A,b.$new(e.label)),A.setTextColor(C.text),A.setTextSize.overload("float").call(A,15),A.setGravity(g.CENTER_VERTICAL.value),A.setSingleLine(!0),A.setEllipsize(E.END.value);let O=d.$new(-1,56);O.setMargins(54,0,52,0),S.addView(A,O);let $=Kn(t,"close","\u5173\u95ED\u5C0F\u7A97",C),V=d.$new(40,40);V.gravity.value=g.RIGHT.value,V.setMargins(0,8,8,0),S.addView($.view,V);let B=_.use("android.view.View").$new(t);B.setBackgroundColor(C.divider);let G=d.$new(-1,1);G.setMargins(12,56,12,0),S.addView(B,G);let H=u.$new(t);H.setText.overload("java.lang.CharSequence").call(H,b.$new("\u5207\u6362\u5E94\u7528")),H.setTextColor(C.text),H.setTextSize.overload("float").call(H,15),H.setGravity(g.CENTER_VERTICAL.value),H.setPadding(16,0,16,0),H.setBackground(Je(C)),H.setContentDescription(b.$new("\u5207\u6362\u5E94\u7528"));let se=d.$new(-1,48);se.setMargins(4,57,4,0),S.addView(H,se);let J=u.$new(t);J.setText.overload("java.lang.CharSequence").call(J,b.$new(">")),J.setTextColor(C.secondaryText),J.setTextSize.overload("float").call(J,18),J.setGravity(g.CENTER.value);let le=d.$new(40,48);le.gravity.value=g.RIGHT.value,le.setMargins(0,57,8,0),S.addView(J,le);let K=_.use("android.view.View").$new(t);K.setBackgroundColor(C.divider);let oe=d.$new(-1,1);oe.setMargins(12,105,12,0),S.addView(K,oe);let ue=u.$new(t);ue.setText.overload("java.lang.CharSequence").call(ue,b.$new("\u663E\u793A\u7F29\u653E")),ue.setTextColor(C.secondaryText),ue.setTextSize.overload("float").call(ue,12),ue.setGravity(g.CENTER_VERTICAL.value);let ve=d.$new(-1,26);ve.setMargins(16,106,16,0),S.addView(ue,ve);let W=(Oe,dt)=>{let Fe=u.$new(t);return Fe.setText.overload("java.lang.CharSequence").call(Fe,b.$new(Oe)),Fe.setTextColor(C.text),Fe.setTextSize.overload("float").call(Fe,22),Fe.setGravity(g.CENTER.value),Fe.setBackground(Je(C)),Fe.setContentDescription(b.$new(dt)),Fe.setClickable(!0),Fe},fe=W("-","\u964D\u4F4E\u663E\u793A\u7F29\u653E"),he=W("+","\u63D0\u9AD8\u663E\u793A\u7F29\u653E"),Ge=d.$new(40,40);Ge.setMargins(8,132,0,0),S.addView(fe,Ge);let Te=d.$new(40,40);Te.gravity.value=g.RIGHT.value,Te.setMargins(0,132,8,0),S.addView(he,Te);let be=u.$new(t);be.setTextColor(C.text),be.setTextSize.overload("float").call(be,14),be.setGravity(g.CENTER.value);let j=d.$new(-1,40);j.setMargins(48,132,48,0),S.addView(be,j);let Y=h.$new(t);Y.setMax(dn-lt),Y.setProgress(M-lt),Y.setContentDescription(b.$new("\u663E\u793A\u7F29\u653E"));let Re=d.$new(-1,40);Re.setMargins(8,172,8,0),S.addView(Y,Re);let F=()=>{be.setText.overload("java.lang.CharSequence").call(be,b.$new(`${M} DPI`)),fe.setEnabled(M>lt),he.setEnabled(M<dn),fe.setAlpha(M>lt?1:.38),he.setAlpha(M<dn?1:.38),Number(Y.getProgress())!==M-lt&&(P=!0,Y.setProgress(M-lt),P=!1)},U=Oe=>{let dt=Tt(Oe);if(dt===M){F();return}M=dt,F(),l(M)};F();let z=m.$new(S,I,x,!1);z.setOutsideTouchable(!0),z.setBackgroundDrawable(an(C)),z.setElevation(20);let te=_.registerClass({name:`com.lingfans.probe.AlertActivityViewMenuItem${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){i()}}}).$new();H.setOnClickListener(te);let He=_.registerClass({name:`com.lingfans.probe.AlertActivityViewMenuClose${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){z.dismiss(),s()}}}).$new();$.view.setOnClickListener(He);let tt=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensityDown${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){U(M-ti)}}}).$new();fe.setOnClickListener(tt);let we=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensityUp${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnClickListener")],methods:{onClick(){U(M+ti)}}}).$new();he.setOnClickListener(we);let qe=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDensitySeek${Process.id}_${Date.now()}`,implements:[_.use("android.widget.SeekBar$OnSeekBarChangeListener")],methods:{onProgressChanged(Oe,dt,Fe){if(!Fe||P)return;let Rl=lt+Number(dt);U(Math.round(Rl/10)*10)},onStartTrackingTouch(Oe){},onStopTrackingTouch(Oe){}}}).$new();Y.setOnSeekBarChangeListener(qe);let Ie=_.registerClass({name:`com.lingfans.probe.AlertActivityViewMenuDismiss${Process.id}_${Date.now()}`,implements:[_.use("android.widget.PopupWindow$OnDismissListener")],methods:{onDismiss(){w||(w=!0,$.release()),a()}}}).$new();z.setOnDismissListener(Ie);let rt={popup:z,applyTheme(){C=Be(t),S.setBackground(an(C)),A.setTextColor(C.text),$.applyPalette(C),B.setBackgroundColor(C.divider),H.setTextColor(C.text),H.setBackground(Je(C)),J.setTextColor(C.secondaryText),K.setBackgroundColor(C.divider),ue.setTextColor(C.secondaryText),be.setTextColor(C.text),fe.setTextColor(C.text),he.setTextColor(C.text),fe.setBackground(Je(C)),he.setBackground(Je(C));let Oe=y.valueOf(C.selected),dt=y.valueOf(C.divider);Y.setProgressTintList(Oe),Y.setThumbTintList(Oe),Y.setProgressBackgroundTintList(dt),z.setBackgroundDrawable(an(C))},retained:[S,L,A,$,B,H,J,K,ue,fe,he,be,Y,te,He,tt,we,qe,Ie]};rt.applyTheme();let lr=_.array("int",[0,0]);n.getLocationOnScreen(lr);let Cl=Number(lr[0]),_i=Number(lr[1]),kl=Math.max(1,Number(n.getWidth())),Nl=Math.max(1,Number(n.getHeight())),xl=Math.round(Math.max(8,Math.min(Cl+kl/2-I/2,r.width-I-8))),gi=_i+Nl+4,Ml=_i-x-4,Pl=gi+x<=r.height-8?gi:Math.max(8,Ml);return z.showAtLocation(n,g.TOP.value|g.LEFT.value,xl,Pl),rt}var et=72,gm=220,ri=88,Wa=90,qa="lingfans_activityview_overlay",Ka="launch_button_x",Ya="launch_button_y",Ga=500,Ha=12,ym=2038,vm=8,bm=32,wm=256,Em=512,Sm=16777216,Tm=vm|bm|wm|Sm|Em;function pn(t,e,n){return Math.max(e,Math.min(t,n))}function Im(t,e){try{let n=t.getSharedPreferences(qa,0),r=Number(n.getInt(Ka,-1)),o=Number(n.getInt(Ya,-1));return r<0||o<0?null:(e(`launch_button_position_restored x=${r} y=${o}`),{x:r,y:o})}catch(n){return e(`launch_button_position_restore_failed error=${n}`),null}}function Am(t,e,n,r){try{t.getSharedPreferences(qa,0).edit().putInt(Ka,e).putInt(Ya,n).apply(),r(`launch_button_position_persisted x=${e} y=${n}`)}catch(o){r(`launch_button_position_persist_failed error=${o}`)}}function Xe(t){return Number(_.use("android.graphics.Color").parseColor(t))}function Lm(t){let e=t.getResources().getConfiguration();return(Number(e.uiMode.value)&48)===32?{normalFill:Xe("#E6232729"),pressedFill:Xe("#F02D3B3A"),stroke:Xe("#99D7E3E1"),icon:Xe("#58BDB0"),iconCutout:Xe("#232729")}:{normalFill:Xe("#EFFFFFFF"),pressedFill:Xe("#E6D9ECE9"),stroke:Xe("#802D3B3A"),icon:Xe("#187C72"),iconCutout:Xe("#FFFFFF")}}function Ja(t,e){let r=_.use("android.graphics.drawable.GradientDrawable").$new();return r.setShape(1),r.setColor(t),r.setStroke.overload("int","int").call(r,1,e),r}function Cm(t){let n=_.use("android.graphics.drawable.StateListDrawable").$new();return n.addState(_.array("int",[16842919]),Ja(t.pressedFill,t.stroke)),n.addState(_.array("int",[]),Ja(t.normalFill,t.stroke)),n}function km(t,e){let n=_.use("android.graphics.Bitmap"),r=_.use("android.graphics.Bitmap$Config"),o=_.use("android.graphics.Canvas"),i=_.use("android.graphics.Paint"),s=_.use("android.graphics.Paint$Style"),l=_.use("android.graphics.Paint$Cap"),a=_.use("android.graphics.Paint$Join"),c=_.use("android.graphics.RectF"),d=n.createBitmap(44,44,r.ARGB_8888.value),u=o.$new(d),f=i.$new(3);f.setAntiAlias(!0),f.setStyle(s.STROKE.value),f.setStrokeWidth(2.6),f.setStrokeCap(l.ROUND.value),f.setStrokeJoin(a.ROUND.value),f.setColor(t),u.drawRoundRect(c.$new(5,8,39,36),3.5,3.5,f);let p=i.$new(3);return p.setAntiAlias(!0),p.setStyle(s.FILL.value),p.setColor(e),u.drawRoundRect(c.$new(19,19,41,38),3.5,3.5,p),u.drawRoundRect(c.$new(21,21,39,36),2.5,2.5,f),d}function Nm(t,e,n){_.use("android.view.WindowManagerImpl").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,e,n)}function xm(t,e,n){_.use("android.view.WindowManagerImpl").updateViewLayout.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,e,n)}function Za(t,e,n,r){n.x.value=pn(Number(n.x.value),0,r.width-et-ri),n.y.value=pn(Number(n.y.value),0,r.height-et-Wa),xm(t,e,n)}function ni(t,e){return e.width-et-Number(t.x.value)}function Qa(t,e,n,r,o,i){let s=_.use("android.widget.FrameLayout"),l=_.use("android.widget.FrameLayout$LayoutParams"),a=_.use("android.widget.ImageView"),c=_.use("android.widget.ImageView$ScaleType"),d=_.use("android.view.WindowManager$LayoutParams"),u=_.use("android.graphics.PixelFormat"),f=_.use("android.view.Gravity"),p=_.use("java.lang.String"),h=s.$new(t);h.setTag(r),h.setContentDescription(p.$new("\u6253\u5F00\u753B\u4E2D\u753B")),h.setFocusable(!1),h.setFocusableInTouchMode(!1),h.setDefaultFocusHighlightEnabled(!1),h.setStateListAnimator(null),h.setElevation(10);let m=a.$new(t);m.setScaleType(c.CENTER.value),m.setDuplicateParentStateEnabled(!1),h.addView(m,l.$new(-1,-1));let g=null,y=!1,b=()=>{if(y)return;let B=Lm(t),G=g;g=km(B.icon,B.iconCutout),m.setImageBitmap(g),h.setBackground(Cm(B)),G!==null&&G.recycle()};b();let E=d.$new(et,et,ym,Tm,u.TRANSLUCENT.value);E.gravity.value=f.TOP.value|f.RIGHT.value;let I=Im(t,i);E.x.value=pn(I!==null?I.x:gm,0,n.width-et-ri),E.y.value=I!==null?pn(I.y,0,n.height-et-Wa):Math.round((n.height-et)/2),E.setTitle(p.$new("LingFansActivityViewLaunchButton"));let x=0,C=0,M=0,P=0,w=!1,S=_.use("android.os.Handler"),L=_.use("android.os.Looper"),T=S.$new(L.getMainLooper()),O=_.registerClass({name:`com.lingfans.probe.AlertActivityViewButtonHold${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){w=!0;try{h.performHapticFeedback(0)}catch{}i(`launch_button_long_press_started x=${ni(E,n)} y=${E.y.value}`)}}}).$new(),V=_.registerClass({name:`com.lingfans.probe.AlertActivityViewButtonTouch${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(B,G){let H=Number(G.getActionMasked());if(H===0)return h.setPressed(!0),x=Number(G.getRawX()),C=Number(G.getRawY()),M=Number(E.x.value),P=Number(E.y.value),w=!1,T.removeCallbacks(O),T.postDelayed(O,Ga),!0;if(H===2)return w&&(E.x.value=Math.round(M-(Number(G.getRawX())-x)),E.y.value=Math.round(P+Number(G.getRawY())-C),Za(e,h,E,n)),!0;if(H===1||H===3){T.removeCallbacks(O);let se=Number(G.getRawX())-x,J=Number(G.getRawY())-C;return w?(Za(e,h,E,n),Am(t,Number(E.x.value),Number(E.y.value),i),i(`launch_button_move_finished x=${ni(E,n)} y=${E.y.value}`)):H===1&&Math.abs(se)<=Ha&&Math.abs(J)<=Ha&&(i("launch_button_clicked"),o()),w=!1,h.setPressed(!1),!0}return!1}}}).$new();return h.setOnTouchListener(V),Nm(e,h,E),i(`launch_button_added x=${ni(E,n)} y=${E.y.value} size=${et} long_press_ms=${Ga}`),{root:h,retained:[V,O,T],applyTheme:b,release(){y||(y=!0,T.removeCallbacks(O),h.setPressed(!1),m.setImageDrawable(null),g!==null&&(g.recycle(),g=null))}}}var Mm=1500;function Xa(t,e,n){let r=_.use("android.view.Choreographer"),o=_.use("android.os.Handler"),i=_.use("android.os.Looper"),s=o.$new(i.getMainLooper()),l=!1,a=null,c=m=>{l||(l=!0,s.removeCallbacks(h),e(),n(`window_handoff_complete reason=${m}`))},u=_.registerClass({name:`com.lingfans.probe.AlertActivityViewHandoffFrame${Process.id}_${Date.now()}`,implements:[_.use("android.view.Choreographer$FrameCallback")],methods:{doFrame:[{returnType:"void",argumentTypes:["long"],implementation(m){c("first_frame_presented")}}]}}).$new();a=_.registerClass({name:`com.lingfans.probe.AlertActivityViewHandoffPreDraw${Process.id}_${Date.now()}`,implements:[_.use("android.view.ViewTreeObserver$OnPreDrawListener")],methods:{onPreDraw:[{returnType:"boolean",argumentTypes:[],implementation(){try{t.getViewTreeObserver().removeOnPreDrawListener(a)}catch{}return r.getInstance().postFrameCallback(u),n("window_handoff_pre_draw"),!0}}]}}).$new();let h=_.registerClass({name:`com.lingfans.probe.AlertActivityViewHandoffFallback${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){c("fallback_timeout")}}}).$new();return t.getViewTreeObserver().addOnPreDrawListener(a),s.postDelayed(h,Mm),[a,u,h,s]}var Pm="lingfans_floating_activityview_session",el="active_packages",tl="active_displays",ct=new Set,jt=new Map;function Rm(){return Array.from(ct).sort().join(",")}function Om(){return Array.from(jt.entries()).filter(([t,e])=>ct.has(t)&&e>0).map(([t,e])=>`${t}=${e}`).join(",")}function nl(t){return t.getSharedPreferences(Pm,0)}function oi(t){nl(t).edit().putString(el,Rm()).putString(tl,Om()).commit()}function Fm(t){return/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/.test(t)}function rl(t,e){let n=new Set;try{let o=nl(t);String(o.getString(el,"")||"").split(",").forEach(l=>n.add(l.trim())),String(o.getString(tl,"")||"").split(",").forEach(l=>{let a=l.lastIndexOf("=");n.add((a>0?l.substring(0,a):l).trim())})}catch(o){e(`residual_target_read_failed error=${o}`)}let r=Array.from(n).filter(Fm);return e(`residual_targets_read packages=${r.join(",")||"none"}`),r}function ol(t,e,n){try{ct.add(e),jt.delete(e),oi(t),n(`target_session_started packages=${Array.from(ct).join(",")}`)}catch(r){ct.delete(e),n(`target_session_begin_failed package=${e} error=${r}`)}}function il(t,e,n,r){if(!ct.has(e)||n<=0)return r(`target_display_bind_rejected package=${e} display_id=${n}`),!1;try{return jt.set(e,n),oi(t),r(`target_display_bound package=${e} display_id=${n}`),!0}catch(o){return jt.delete(e),r(`target_display_bind_failed package=${e} display_id=${n} error=${o}`),!1}}function tr(t,e,n){try{e===null?(ct.clear(),jt.clear()):(ct.delete(e),jt.delete(e)),oi(t),n(`target_session_ended removed=${e||"all"} remaining=${Array.from(ct).join(",")||"none"}`)}catch(r){n(`target_session_end_failed package=${e||"none"} error=${r}`)}}var jm=1;function sl(t,e,n,r){return{id:jm++,target:t,geometry:e,density:n,displayId:-1,root:null,windowParams:null,activityView:null,callback:null,listeners:[],transition:null,chrome:null,menu:null,closePending:!1,launchPending:!0,transactionId:r,closeHandler:null,closeRunnable:null}}function nr(t,e){let n=t.indexOf(e);n>=0&&t.splice(n,1)}function $t(t,e,n=null){return t.some(r=>r!==n&&r.target.packageName===e)}var rr="lingfans_system_alert_activityview_stack",$m=512;function al(t,e,n,r,o,i,s,l,a){let c=_.use("android.widget.FrameLayout"),d=_.use("android.view.WindowManager$LayoutParams"),u=_.use("android.graphics.PixelFormat"),f=_.use("android.view.Gravity"),p=_.use("java.lang.String"),h=c.$new(t);h.setTag(rr),h.setClipChildren(!1),h.setClipToPadding(!1);let m=[],g=null,y=null,b=()=>{let A=_.array("int",[0,0]);return h.getLocationOnScreen(A),{x:Number(A[0]),y:Number(A[1])}},I=_.registerClass({name:`com.lingfans.probe.AlertActivityViewPositionSync${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){let A=b();for(let O of m)O.view.setX(O.geometry.x-A.x),O.view.setY(O.geometry.y-A.y);(A.x!==g||A.y!==y)&&(g=A.x,y=A.y,a(`overlay_stack_origin x=${A.x} y=${A.y}`))}}}).$new(),x=()=>{h.removeCallbacks(I),h.post(I)},C=()=>{let A=-m.length,O=m.map(($,V)=>$.setSurfaceLayer(A+V));a(`overlay_surface_layers order=${m.map(($,V)=>A+V).join(",")} applied=${O.join(",")}`)},P=_.registerClass({name:`com.lingfans.probe.AlertActivityViewLayerSync${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){C()}}}).$new(),w=()=>{h.removeCallbacks(P),h.post(P)},L=_.registerClass({name:`com.lingfans.probe.AlertActivityViewStackInsets${Process.id}_${Date.now()}`,implements:[_.use("android.view.ViewTreeObserver$OnComputeInternalInsetsListener")],methods:{onComputeInternalInsets(A){A.setTouchableInsets(3);let O=A.touchableRegion.value;O.setEmpty();let $=b();for(let V of m){let B=V.geometry;O.op(B.x-$.x,B.y-$.y,B.x-$.x+B.width,B.y-$.y+B.height,_.use("android.graphics.Region$Op").UNION.value)}}}}).$new();h.getViewTreeObserver().addOnComputeInternalInsetsListener(L);let T=d.$new(n,r,o,i,u.TRANSLUCENT.value);return T.flags.value=Number(T.flags.value)|$m,T.gravity.value=f.TOP.value|f.LEFT.value,T.x.value=0,T.y.value=0,T.setTitle(p.$new("LingFansActivityViewStack")),s(e,h,T),a(`overlay_stack_added width=${n} height=${r}`),{root:h,add(A,O,$,V){O.width.value=$.width,O.height.value=$.height;let B=b();A.setX($.x-B.x),A.setY($.y-B.y),h.addView(A,O),m.push({view:A,geometry:{...$},setSurfaceLayer:V}),h.requestLayout(),x(),w()},update(A,O,$){O.width.value=$.width,O.height.value=$.height;let V=b();A.setX($.x-V.x),A.setY($.y-V.y),A.setLayoutParams(O);let B=m.find(G=>G.view===A);B!==void 0&&(B.geometry={...$}),h.requestLayout(),x(),w()},promote(A){let O=m.findIndex(V=>V.view===A);if(O<0||O===m.length-1)return;let $=m.splice(O,1)[0];m.push($),A.bringToFront(),h.invalidate(),C(),w()},refreshSurfaceLayers(){C(),w()},remove(A){let O=m.findIndex($=>$.view===A);O>=0&&m.splice(O,1),h.removeView(A),h.requestLayout(),w()},isEmpty(){return m.length===0},release(){try{h.removeCallbacks(P),h.removeCallbacks(I),h.getViewTreeObserver().removeOnComputeInternalInsetsListener(L)}catch{}l(e,h),m.splice(0,m.length),a("overlay_stack_removed")},retained:[L,T,P,I]}}var ii="screen_brightness",ll=1e3,Dm=100,si=!1,Vm=0;function cl(t){si=t}function dl(t,e){if(!si)return-1;try{let n=_.use("android.provider.Settings$System"),r=Number(n.getInt.overload("android.content.ContentResolver","java.lang.String","int").call(n,t.getContentResolver(),ii,-1));return e(`brightness_calibration_read value=${r}`),r}catch(n){return e(`brightness_calibration_read_failed error=${n}`),-1}}function ul(t,e,n,r){if(!si||e<0)return[];if(e<=1)return r(`brightness_calibration_skipped reason=minimum value=${e}`),[];let o=_.use("android.os.Handler"),i=_.use("android.os.Looper"),s=o.$new(i.getMainLooper()),l=++Vm,c=_.registerClass({name:`com.lingfans.probe.AlertActivityViewBrightnessCalibrate${Process.id}_${l}`,implements:[_.use("java.lang.Runnable")],methods:{run(){if(!n()){r(`brightness_calibration_skipped reason=session_inactive serial=${l}`);return}let d=_.use("android.provider.Settings$System"),u=t.getContentResolver(),f=e-1;try{if(!!!d.putInt(u,ii,f)){r(`brightness_calibration_write_failed phase=calibrate value=${f}`);return}r(`brightness_calibration_applied value=${f}`)}catch(h){r(`brightness_calibration_write_failed phase=calibrate error=${h}`);return}let p=_.registerClass({name:`com.lingfans.probe.AlertActivityViewBrightnessRestore${Process.id}_${l}`,implements:[_.use("java.lang.Runnable")],methods:{run(){try{let h=!!d.putInt(u,ii,e);r(h?`brightness_calibration_restored value=${e}`:`brightness_calibration_write_failed phase=restore value=${e}`)}catch(h){r(`brightness_calibration_write_failed phase=restore error=${h}`)}}}});s.postDelayed(p.$new(),Dm)}}}).$new();return s.postDelayed(c,ll),r(`brightness_calibration_scheduled value=${e} delay_ms=${ll}`),[s,c]}var Bm="[LINGFANS_SYSTEM_ALERT_ACTIVITYVIEW]",Um="LINGFANS_ALERT_ACTIVITYVIEW",ai="lingfans_system_alert_activityview_overlay",_l="lingfans_system_alert_activityview_launch_button",gl="lingfans_system_alert_activityview_content",li="lingfans_system_alert_activityview_picker",pl="com.zzh.superlingfans",zm=260,Gm=150,Hm=1020,Jm=560,gn=300,yn=300,Zm=100,Wm=1500,qm=300,ci=2038,Km=8,Ym=32,Qm=256,Xm=16777216,yl=Km|Ym|Qm|Xm,Dt=null,Ue=null,mt=null,fi=[],We=null,Ze=!1,Ce=!1,ze=0,sr=null,fl=null,hl=null,ir=ei,_n=[],ie=[],_e=null,Vt=null,di=null,ui=null,pi=null;function vl(t){Vt=t,di!==null&&ui!==null&&pi!==null&&Al(di,ui,pi)}function N(t){console.log(`${Bm} ${t}`);try{_.use("android.util.Log").i(Um,t)}catch{}}function e_(t,e){let n=_.use("android.widget.Toast"),r=_.use("java.lang.String");n.makeText(t,r.$new(e),0).show()}function t_(t,e){let n=Vt===null?void 0:Vt.targetDisplayProperty;if(n===void 0||e<=0)return!1;try{let r=_.use("android.os.SystemProperties");return String(r.get(n,"")).split(",").some(i=>{let s=i.lastIndexOf("=");return s>0&&i.substring(0,s)===t.packageName&&Number(i.substring(s+1))===e})}catch(r){return N(`target_system_confirmation_failed package=${t.packageName} display_id=${e} error=${r}`),!1}}function n_(t){let e=Vt===null?void 0:Vt.targetDisplayProperty;if(!(e===void 0||t.length===0))try{let n=new Set(t),r=_.use("android.os.SystemProperties"),o=String(r.get(e,"")),s=o.split(",").filter(l=>{let a=l.lastIndexOf("=");return a>0&&!n.has(l.substring(0,a))}).join(",");r.set(e,s),N(`residual_target_mappings_cleared packages=${t.join(",")} before=${o||"none"} after=${s||"none"}`)}catch(n){N(`residual_target_mappings_clear_failed packages=${t.join(",")} error=${n}`)}}function xe(t,e,n){return Math.max(e,Math.min(t,n))}function r_(t){let e=xe(Hm,gn,t.width),n=xe(Jm,yn,t.height);return{x:xe(zm,0,t.width-e),y:xe(Gm,0,t.height-n),width:e,height:n}}function bl(t){let e=r_(t),n=ie.length*42;return hi({x:e.x+n,y:e.y+n,width:e.width,height:e.height},t)}function hi(t,e){let n=xe(t.width,gn,e.width),r=xe(t.height,yn,e.height);return{x:xe(t.x,0,e.width-n),y:xe(t.y,0,e.height-r),width:n,height:r}}function o_(t,e){let r=_.use("android.graphics.Point").$new();try{t.getDefaultDisplay().getRealSize(r);let i=Number(r.x.value),s=Number(r.y.value);if(i>0&&s>0)return{width:i,height:s}}catch{}let o=e.getResources().getDisplayMetrics();return{width:Number(o.widthPixels.value),height:Number(o.heightPixels.value)}}function wl(t,e){if(t!==null)try{t.release(),N(`activity_view_released reason=${e}`)}catch(n){N(`activity_view_release_failed reason=${e} error=${n}`)}}function El(t,e,n){_.use("android.view.WindowManagerImpl").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,e,n)}function mi(t,e){_.use("android.view.WindowManagerImpl").removeViewImmediate.overload("android.view.View").call(t,e)}function ar(t,e){if(!(t.closePending||t.root===null||_e===null||ie[ie.length-1]===t))try{_e.promote(t.root),nr(ie,t),ie.push(t),N(`overlay_promoted id=${t.id} reason=${e} order=${ie.map(n=>n.id).join(",")}`)}catch(n){N(`overlay_promote_failed id=${t.id} reason=${e} error=${n}`)}}function Sl(t){if(String(t.getTag())===gl){la(t,N);return}try{let e=_.use("android.view.ViewGroup"),n=_.cast(t,e);for(let r=0;r<Number(n.getChildCount());r+=1)Sl(n.getChildAt(r))}catch{}}function i_(t){try{let e=_.use("android.view.WindowManagerGlobal"),n=_.use("java.util.ArrayList"),r=_.use("java.lang.Class"),o=_.use("java.lang.reflect.Field");N("previous_windows_stage=resolve_field");let i=r.getDeclaredField.overload("java.lang.String").call(e.class,"mViews"),s=_.cast(i,o);o.setAccessible.overload("boolean").call(s,!0),N("previous_windows_stage=resolve_global");let l=e.getInstance.overload().call(e),a=o.get.overload("java.lang.Object").call(s,l),c=_.cast(a,n),d=_.use("android.view.View"),u=Number(n.size.overload().call(c));N(`previous_windows_stage=scan count=${u}`);for(let f=u-1;f>=0;f-=1){let p=n.get.overload("int").call(c,f),h=_.cast(p,d),m=String(h.getTag());if(!(m!==ai&&m!==_l&&m!==li&&m!==Xn&&m!==rr)){try{let g=_.use("android.view.ViewGroup");if(m===ai||m===li||m===rr){let y=_.cast(h,g),b=y.findViewWithTag(Xn);b!==null&&(y.removeView(b),N(`previous_transition_removed parent=${m}`)),Sl(y)}}catch{}mi(t,h),N(`previous_window_removed tag=${m} index=${f}`)}}}catch(e){N(`previous_windows_scan_failed error=${e}`)}}function Tl(t,e){if(Ue!==null){We!==null&&(Xo(Ue,We),We=null);try{mi(t,Ue),N(`picker_dismissed reason=${e}`)}catch(n){N(`picker_dismiss_failed reason=${e} error=${n}`)}mt!==null&&mt.release(),Ue=null,mt=null,fi=[]}}function hn(t,e){if(t.menu!==null){try{t.menu.popup.dismiss(),N(`overlay_menu_dismissed id=${t.id} reason=${e}`)}catch(n){N(`overlay_menu_dismiss_failed id=${t.id} reason=${e} error=${n}`)}t.menu=null}}function vn(t,e,n,r,o,i=!0){if(n.closePending){N(`overlay_close_skipped id=${n.id} pending=true reason=${r}`);return}hn(n,r);let s=n.launchPending&&n.transactionId===ze;if(n.closePending=!0,n.launchPending=!1,s&&(ze+=1,Ce=!1,N(`target_launch_cancelled id=${n.id} reason=${r}`)),i&&n.root!==null&&n.transition===null){n.transition=ln(t,n.geometry.width,n.geometry.height,"\u6B63\u5728\u5173\u95ED\u2026");let f=_.use("android.widget.FrameLayout$LayoutParams");n.root.addView(n.transition.root,f.$new(-1,-1)),N(`close_transition_shown id=${n.id} reason=${r}`)}let l=n.target,a=Go(t,l.packageName,N),c=Date.now(),d=f=>{if(N(`target_stop_wait_complete id=${n.id} package=${l.packageName} original_pids=${a.length===0?"none":a.join(",")} timed_out=${f} elapsed_ms=${Date.now()-c}`),sn(t,l.packageName,r,N),wl(n.activityView,r),n.root!==null&&n.transition!==null&&(cn(n.root,n.transition),n.transition=null),n.root!==null)try{_e!==null&&_e.remove(n.root),N(`overlay_closed id=${n.id} reason=${r}`)}catch(p){N(`overlay_close_failed id=${n.id} reason=${r} error=${p}`)}n.root=null,n.windowParams=null,n.activityView=null,n.chrome!==null&&(n.chrome.release(),n.chrome=null),n.callback=null,n.listeners=[],n.closeHandler=null,n.closeRunnable=null,n.closePending=!1,nr(ie,n),_e!==null&&_e.isEmpty()&&(_e.release(),_e=null),tr(t,l.packageName,N),o!==void 0&&o()};if(Ho(t,l.packageName,r,N),a.length===0){d(!1);return}let u=Ea(t,l.packageName,a,Zm,Wm,N,d);n.closeHandler=u[0],n.closeRunnable=u[1]}function Il(t,e,n,r,o,i,s){if(Ce||Ze)return N(`target_launch_skipped source=${s} launch_pending=${Ce} create_pending=${Ze}`),!1;if(i===null&&(ie.length>=3||$t(ie,r.packageName)))return N(`target_launch_blocked source=${s} count=${ie.length} duplicate=${$t(ie,r.packageName)}`),!1;sr=r,wa(t,r,N),Ce=!0;let l=++ze;return Ue!==null&&(We=Ca(t,Ue,o,`\u6B63\u5728\u6253\u5F00 ${r.label}\u2026`),N(`launch_transition_shown location=picker component=${re(r)}`)),i!==null?vn(t,e,i,"switch_target",()=>{ml(t,e,n,r,o,l)},!1):ml(t,e,n,r,o,l),N(`target_launch_dispatched source=${s} component=${re(r)}`),!0}function Bt(t,e,n,r=null){if(Ce||Ze){N(`picker_show_skipped launch_pending=${Ce} create_pending=${Ze}`);return}if(r===null&&ie.length>=3){e_(t,`\u6700\u591A\u53EF\u540C\u65F6\u6253\u5F00 ${3} \u4E2A\u5C0F\u7A97`),N(`picker_show_blocked limit=${3}`);return}if(Ue!==null){N("picker_show_skipped already_visible=true");return}let i=(_n.length===0?Wn(t,N):_n).filter(a=>!$t(ie,a.packageName,r));N(`launch_targets_cache_hit count=${i.length}`);let s=r===null?bl(n):hi(r.geometry,n),l=Na(t,s,i,r===null?sr:r.target,ci,yl,li,N,{onClose(){if(Ce){N("picker_close_skipped launch_pending=true");return}Tl(e,"cancel")},onSelect(a){if(Ce){N("picker_select_skipped launch_pending=true");return}l.stopPopulation(),Il(t,e,n,a,s,r,"picker")}});El(e,l.root,l.params),Ue=l.root,mt=l,fi=l.retained,N(`picker_added count=${i.length} x=${l.params.x.value} y=${l.params.y.value} width=${s.width} height=${s.height} columns=${l.columns} icon=${l.iconSize} night=${l.night}`),La(l,()=>mt===l)}function mn(t,e,n,r,o){let i=xe(Number(n.width.value),gn,r),s=xe(Number(n.height.value),yn,o),l=xe(t.geometry.x,0,r-i),a=xe(t.geometry.y,0,o-s);n.width.value=i,n.height.value=s,t.geometry={x:l,y:a,width:i,height:s},_e!==null&&_e.update(e,n,t.geometry)}function s_(t,e,n,r,o,i,s,l){let a=0,c=0,d=0,u=0,f=!1,p=8;try{p=Number(_.use("android.view.ViewConfiguration").get(t).getScaledTouchSlop())}catch{p=8}return _.registerClass({name:`com.lingfans.probe.AlertActivityViewDrag${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(m,g){let y=Number(g.getActionMasked());if(y===0)return ar(n,"header_touch"),a=Number(g.getRawX()),c=Number(g.getRawY()),d=n.geometry.x,u=n.geometry.y,f=!1,!0;if(y===2){let b=Number(g.getRawX())-a,E=Number(g.getRawY())-c;return!f&&Math.hypot(b,E)>p&&(f=!0,hn(n,"handle_drag_started")),f&&(n.geometry.x=Math.round(d+b),n.geometry.y=Math.round(u+E),mn(n,r,o,i,s)),!0}return y===1?(mn(n,r,o,i,s),f?N(`move_finished x=${n.geometry.x} y=${n.geometry.y} width=${o.width.value} height=${o.height.value}`):l(),f=!1,!0):y===3?(mn(n,r,o,i,s),f=!1,!0):!1}}}).$new()}function a_(t,e,n,r,o,i,s){let l=0,a=0,c=0,d=0;return _.registerClass({name:`com.lingfans.probe.AlertActivityViewResize${Process.id}_${Date.now()}`,implements:[_.use("android.view.View$OnTouchListener")],methods:{onTouch(f,p){let h=Number(p.getActionMasked());if(h===0)return ar(e,"resize_touch"),l=Number(p.getRawX()),a=Number(p.getRawY()),c=Number(r.width.value),d=Number(r.height.value),!0;if(h===2){let m=o-e.geometry.x,g=i-e.geometry.y;return r.width.value=xe(Math.round(c+Number(p.getRawX())-l),gn,m),r.height.value=xe(Math.round(d+Number(p.getRawY())-a),yn,g),mn(e,n,r,o,i),!0}return h===1||h===3?(mn(e,n,r,o,i),un(s,Number(r.width.value),Number(r.height.value),e.density,N),N(`resize_finished x=${e.geometry.x} y=${e.geometry.y} width=${r.width.value} height=${r.height.value}`),!0):!1}}}).$new()}function l_(t,e,n,r,o){if(r.launchPending||r.closePending){N(`overlay_menu_skipped id=${r.id} launch_pending=${r.launchPending} close_pending=${r.closePending}`);return}if(r.menu!==null){hn(r,"toggle");return}for(let i of ie)i!==r&&hn(i,"other_menu_opened");r.menu=za(t,r.target,o,n,r.density,()=>{hn(r,"switch_selected"),Bt(t,e,n,r)},()=>{vn(t,e,r,"close")},i=>{ir=Ba(t,i,N),r.density=ir,un(r.activityView,r.geometry.width,r.geometry.height,r.density,N)},()=>{r.menu=null}),N(`overlay_menu_shown id=${r.id}`)}function c_(){try{Dt!==null&&Dt.applyTheme(),mt!==null&&mt.applyTheme(),We!==null&&We.applyTheme();for(let t of ie)t.chrome!==null&&t.chrome.applyTheme(),t.transition!==null&&t.transition.applyTheme(),t.menu!==null&&t.menu.applyTheme();N("theme_refreshed")}catch(t){N(`theme_refresh_failed error=${t}`)}}function d_(t){if(fl!==null)return;let e=_.use("android.content.BroadcastReceiver"),r=_.registerClass({name:`com.lingfans.probe.AlertActivityViewTheme${Process.id}_${Date.now()}`,superClass:e,methods:{onReceive:[{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(i,s){(s===null?"":String(s.getAction()))==="android.intent.action.CONFIGURATION_CHANGED"&&c_()}}]}}).$new(),o=_.use("android.content.IntentFilter");t.registerReceiver(r,o.$new("android.intent.action.CONFIGURATION_CHANGED")),fl=r,N("theme_receiver_registered")}function Al(t,e,n){let r=Vt;if(r===null||hl!==null)return;let o=_.use("android.content.BroadcastReceiver"),s=_.registerClass({name:`com.lingfans.probe.AlertActivityViewDebug${Process.id}_${Date.now()}`,superClass:o,methods:{onReceive:[{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(d,u){let f=u===null?"":String(u.getAction());if(f!==r.action)return;let p=_.use("android.os.SystemProperties");if(String(p.get(r.enabledProperty,"0"))!=="1"){N(`debug_command_rejected reason=disabled action=${f}`);return}let h=String(u.getStringExtra("command")||"status");if(h==="status"){let m=ie.map(g=>`${re(g.target)}@${g.displayId}`).join("|")||"none";N(`debug_status instances=${m} picker=${Ue!==null} launch_pending=${Ce} create_pending=${Ze}`);return}if(h==="picker"){Bt(t,e,n),N("debug_command_complete command=picker");return}if(h==="close_all"){let m=ie.slice();for(let g of m)vn(t,e,g,"debug_close_all");N(`debug_command_complete command=close_all count=${m.length}`);return}if(h==="launch"){let m=String(u.getStringExtra("component")||""),g=_n.length===0?Wn(t,N):_n,y=g.find(E=>re(E)===m)||g.find(E=>E.packageName===m)||(m.length===0?sr:null);if(y===null){N(`debug_command_failed command=launch reason=target_not_found requested=${m||"none"}`);return}let b=Il(t,e,n,y,bl(n),null,"debug_broadcast");N(`debug_command_complete command=launch result=${b} component=${re(y)}`);return}N(`debug_command_failed command=${h} reason=unsupported`)}}]}}).$new(),a=_.use("android.content.IntentFilter").$new(r.action),c=_.use("android.os.Build$VERSION");Number(c.SDK_INT.value)>=33?t.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(t,s,a,2):t.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(t,s,a),hl=s,N(`debug_receiver_registered action=${r.action}`)}function u_(t,e,n){!n.launchPending||n.transactionId!==ze||(n.root!==null&&cn(n.root,n.transition),n.transition=null,n.launchPending=!1,Ce=!1,N(`target_launch_stable id=${n.id} component=${re(n.target)} display_id=${n.displayId} stable_ms=${qm}`),n.listeners.push(...Fa(t,n.target,n.displayId,()=>n.root!==null&&!n.closePending,r=>{N(`runtime_escape_closing id=${n.id} expected_display=${n.displayId} actual=${r.join(",")}`),vn(t,e,n,"runtime_escape")},N)))}function or(t,e,n,r,o){!r.launchPending||r.transactionId!==ze||(N(`target_launch_failed id=${r.id} component=${re(r.target)} reason=${o}`),r.transition!==null&&er(r.transition,"\u6253\u5F00\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"),We!==null&&ka(We,"\u6253\u5F00\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"),ze+=1,r.listeners.push(...Oa(()=>{if(r.root!==null){vn(t,e,r,"launch_failed",()=>{Ce=!1,Bt(t,e,n)},!1);return}Ue!==null&&(Xo(Ue,We),We=null),nr(ie,r),tr(t,r.target.packageName,N),Ce=!1,Bt(t,e,n)})))}function p_(t,e,n,r){return{onReady(o){try{if(N(`activity_view_ready id=${r.id} component=${re(r.target)}`),_e!==null&&_e.refreshSurfaceLayers(),un(o,r.geometry.width,r.geometry.height,r.density,N),sn(t,r.target.packageName,"before_virtual_display_start",N),!r.launchPending||r.transactionId!==ze){N(`target_start_cancelled id=${r.id} component=${re(r.target)} reason=transaction_inactive`);return}if(r.displayId=pa(o,N),!il(t,r.target.packageName,r.displayId,N)){or(t,e,n,r,"display_bind_failed");return}let i=dl(t,N);_a(o,va(r.target),r.displayId,N),r.listeners.push(...ul(t,i,()=>ie.includes(r)&&r.root!==null&&!r.closePending&&r.transactionId===ze,N)),r.listeners.push(...Ua(o,r.geometry.width,r.geometry.height,r.density,200,N)),N(`target_start_requested id=${r.id} component=${re(r.target)}`),r.listeners.push(...Ra(t,r.target,r.displayId,()=>r.launchPending&&r.transactionId===ze,()=>u_(t,e,r),s=>or(t,e,n,r,s),N,()=>t_(r.target,r.displayId)))}catch(i){or(t,e,n,r,`start_error:${i}`)}},onDestroyed(o){N(`activity_view_destroyed id=${r.id}`)},onInteraction(){ar(r,"content_touch")}}}function ml(t,e,n,r,o,i){if(Ze||i!==ze){N(`overlay_show_skipped create_pending=${Ze} transaction=${i} active=${ze}`),Ce=!1;return}if(ie.length>=3||$t(ie,r.packageName)){N(`overlay_show_blocked count=${ie.length} duplicate=${$t(ie,r.packageName)}`),Ce=!1,Bt(t,e,n);return}let s=sl(r,hi(o,n),ir,i);ie.push(s),ol(t,r.packageName,N),sn(t,r.packageName,"before_overlay_create",N),Ze=!0;let l=_.registerClass({name:`com.lingfans.probe.AlertActivityViewInstall${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){try{N("overlay_stage=resolve_classes");let d=_.use("android.widget.FrameLayout$LayoutParams");N("overlay_stage=create_child_params");let u=d.$new(s.geometry.width,s.geometry.height);s.windowParams=u;let f=p_(t,e,n,s),p=ja(t,f,ai,gl,N),h=p.root,m=p.activityView;N("overlay_stage=create_listeners");let g=s_(t,e,s,h,u,n.width,n.height,()=>{ar(s,"menu_click"),l_(t,e,n,s,p.handleView)}),y=a_(e,s,h,u,n.width,n.height,m);p.handleView.setOnTouchListener(g),p.resizeView.setOnTouchListener(y),s.chrome=p.chrome,s.transition=ln(t,s.geometry.width,s.geometry.height,`\u6B63\u5728\u6253\u5F00 ${s.target.label}\u2026`),h.addView(s.transition.root,d.$new(-1,-1)),N("overlay_stage=add_to_stack"),s.activityView=m,s.callback=f,s.listeners=[g,y,s.chrome],s.listeners.push(...Xa(h,()=>Tl(e,"overlay_first_frame"),N)),_e===null&&(_e=al(t,e,n.width,n.height,ci,yl,El,mi,N)),_e.add(h,u,s.geometry,b=>m.setSurfaceLayer(b)),s.root=h,Ze=!1,N(`launch_transition_shown location=overlay id=${s.id} component=${re(s.target)}`),N(`overlay_added id=${s.id} count=${ie.length} type=${ci} x=${s.geometry.x} y=${s.geometry.y} width=${u.width.value} height=${u.height.value} min=${gn}x${yn}`)}catch(d){Ze=!1,wl(s.activityView,"create_failed"),s.activityView=null,s.windowParams=null,s.callback=null,s.listeners=[],s.chrome!==null&&(s.chrome.release(),s.chrome=null),s.transition=null,_e!==null&&_e.isEmpty()&&(_e.release(),_e=null);let u=d.stack;N(`overlay_create_failed id=${s.id} error=${d} stack=${u||"none"}`),or(t,e,n,s,`overlay_create:${d}`)}}}}),a=_.use("android.os.Handler"),c=_.use("android.os.Looper");a.$new(c.getMainLooper()).post(l.$new())}function f_(t){let e=_.registerClass({name:`com.lingfans.probe.AlertActivityViewController${Process.id}_${Date.now()}`,implements:[_.use("java.lang.Runnable")],methods:{run(){try{let o=_.use("android.content.Context"),i=_.use("android.view.WindowManagerImpl"),s=_.retain(_.cast(t.getSystemService(o.WINDOW_SERVICE.value),i)),l=o_(s,t);di=t,ui=s,pi=l,N(`controller_ready window_manager=${s.getClass().getName()} display=${l.width}x${l.height}`),Dt!==null&&(Dt.release(),Dt=null),i_(s),ie.splice(0,ie.length),_e=null,Ue=null,mt=null,fi=[],We=null,Ze=!1,Ce=!1,ze+=1,ir=Va(t,N);let a=Wn(t,N);_n=a,sr=ba(t,a,N);let c=rl(t,N);n_(c);for(let u of c)Ho(t,u,"controller_recovery",N),sn(t,u,"controller_recovery",N);tr(t,null,N),d_(t),Al(t,s,l),Dt=Qa(t,s,l,_l,()=>Bt(t,s,l),N)}catch(o){let i=o.stack;N(`controller_install_failed error=${o} stack=${i||"none"}`)}}}}),n=_.use("android.os.Handler"),r=_.use("android.os.Looper");n.$new(r.getMainLooper()).post(e.$new())}_.perform(()=>{try{let t=_.use("android.os.Build$VERSION"),e=_.use("android.app.ActivityThread").currentApplication(),n=e===null?"unknown":String(e.getPackageName());if(N(`java_available android=${t.RELEASE.value} pid=${Process.id} package=${n}`),e===null||n!==pl){N(`wrong_process package=${n} expected=${pl}`);return}f_(_.retain(e.getApplicationContext()))}catch(t){N(`fatal error=${t}`)}});var Ll="opensource-system_alert_activityview_huaqin_hook@58470803babdc91f",h_="HUAQIN",m_="com.zzh.superlingfans",__="debug.lf.floating_av_state",g_="debug.lf.floating_av_pid",y_="debug.lf.floating_av_version",v_="debug.lf.floating_av_profile";vl({action:"com.zzh.superlingfans.action.DEBUG_FLOATING_ACTIVITYVIEW",enabledProperty:"debug.lf.floating_av_debug",targetDisplayProperty:"debug.lf.floating_av_targets"});cl(!0);_.perform(()=>{let t=_.use("android.app.ActivityThread").currentApplication(),e=t===null?"":String(t.getPackageName());if(e!==m_){console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_HUAQIN] wrong_process package=${e}`);return}try{let n=_.use("android.os.SystemProperties");n.set(__,"installed"),n.set(g_,String(Process.id)),n.set(y_,Ll),n.set(v_,h_)}catch(n){console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_HUAQIN] marker_write_deferred error=${n}`)}console.log(`[LINGFANS_FLOATING_ACTIVITYVIEW_HUAQIN] installed version=${Ll}`)});})();
/* LINGFANS_SCRIPT_ID: system_alert_activityview_huaqin_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-system_alert_activityview_huaqin_hook@58470803babdc91f */
/* LINGFANS_PLAN_BINDING: plan.floating_av|runtime.floating_av.493e2aded7aff014 */
