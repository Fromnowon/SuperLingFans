"use strict";(()=>{var Ql=Object.defineProperty;var Xl=(t,e)=>{for(var n in e)Ql(t,n,{get:e[n],enumerable:!0})};var Fe=[],Ie=[],Ar="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Ar.length;t<e;++t)Fe[t]=Ar[t],Ie[Ar.charCodeAt(t)]=t;Ie[45]=62;Ie[95]=63;function ec(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function tc(t,e,n){return(e+n)*3/4-n}function ns(t){let e=ec(t),n=e[0],r=e[1],o=new Uint8Array(tc(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Ie[t.charCodeAt(l)]<<18|Ie[t.charCodeAt(l+1)]<<12|Ie[t.charCodeAt(l+2)]<<6|Ie[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Ie[t.charCodeAt(l)]<<2|Ie[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Ie[t.charCodeAt(l)]<<10|Ie[t.charCodeAt(l+1)]<<4|Ie[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function nc(t){return Fe[t>>18&63]+Fe[t>>12&63]+Fe[t>>6&63]+Fe[t&63]}function rc(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(nc(i))}return r.join("")}function Lr(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(rc(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Fe[i>>2]+Fe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Fe[i>>10]+Fe[i>>4&63]+Fe[i<<2&63]+"=")}return r.join("")}function Kt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,u=n?o-1:0,p=n?-1:1,f=t[e+u];for(u+=p,i=f&(1<<-d)-1,f>>=-d,d+=l;d>0;)i=i*256+t[e+u],u+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+u],u+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(f?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(f?-1:1)*s*Math.pow(2,i-r)}function Mr(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,u=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,f=r?0:i-1,m=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+u>=1?e+=p/a:e+=p*Math.pow(2,1-u),e*a>=2&&(s++,a/=2),s+u>=d?(l=0,s=d):s+u>=1?(l=(e*a-1)*Math.pow(2,o),s=s+u):(l=e*Math.pow(2,u-1)*Math.pow(2,o),s=0));o>=8;)t[n+f]=l&255,f+=m,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+f]=s&255,f+=m,s/=256,c-=8;t[n+f-m]|=h*128}var sc={INSPECT_MAX_BYTES:50},kr=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Je(t){if(t>kr)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return jr(t)}return ss(t,e,n)}y.poolSize=8192;function ss(t,e,n){if(typeof t=="string")return lc(t,e);if(ArrayBuffer.isView(t))return cc(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Or(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=dc(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return ss(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function as(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function ac(t,e,n){return as(t),t<=0?Je(t):e!==void 0?typeof n=="string"?Je(t).fill(e,n):Je(t).fill(e):Je(t)}y.alloc=function(t,e,n){return ac(t,e,n)};function jr(t){return as(t),Je(t<0?0:Fr(t)|0)}y.allocUnsafe=function(t){return jr(t)};y.allocUnsafeSlow=function(t){return jr(t)};function lc(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=ls(t,e)|0,r=Je(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Rr(t){let e=t.length<0?0:Fr(t.length)|0,n=Je(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function cc(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Or(e.buffer,e.byteOffset,e.byteLength)}return Rr(t)}function Or(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function dc(t){if(y.isBuffer(t)){let e=Fr(t.length)|0,n=Je(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Je(0):Rr(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Rr(t.data)}function Fr(t){if(t>=kr)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+kr.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function ls(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Pr(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return gs(t).length;default:if(o)return r?-1:Pr(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=ls;function uc(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return vc(this,e,n);case"utf8":case"utf-8":return ds(this,e,n);case"ascii":return bc(this,e,n);case"latin1":case"binary":return Ec(this,e,n);case"base64":return gc(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return wc(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function ct(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)ct(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)ct(this,n,n+3),ct(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)ct(this,n,n+7),ct(this,n+1,n+6),ct(this,n+2,n+5),ct(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?ds(this,0,e):uc.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=sc.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let u=0;u<a;++u)if(c[u]!==d[u]){s=c[u],l=d[u];break}return s<l?-1:l<s?1:0};function cs(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:rs(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):rs(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function rs(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,u){return i===1?d[u]:d.readUInt16BE(u*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let u=0;u<l;u++)if(a(t,c+u)!==a(e,u)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return cs(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return cs(this,e,n,r,!1)};function fc(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function pc(t,e,n,r){return Ln(Pr(e,t.length-n),t,n,r)}function hc(t,e,n,r){return Ln(Cc(e),t,n,r)}function mc(t,e,n,r){return Ln(gs(e),t,n,r)}function _c(t,e,n,r){return Ln(Ic(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return fc(this,e,n,r);case"utf8":case"utf-8":return pc(this,e,n,r);case"ascii":case"latin1":case"binary":return hc(this,e,n,r);case"base64":return mc(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return _c(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function gc(t,e,n){return e===0&&n===t.length?Lr(t):Lr(t.slice(e,n))}function ds(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,u;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(u=(i&31)<<6|a&63,u>127&&(s=u));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(u=(i&15)<<12|(a&63)<<6|c&63,u>2047&&(u<55296||u>57343)&&(s=u));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(u=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,u>65535&&u<1114112&&(s=u))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return yc(r)}var os=4096;function yc(t){let e=t.length;if(e<=os)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=os));return n}function bc(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Ec(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function vc(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=xc[t[i]];return o}function wc(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function he(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||he(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||he(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||he(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||he(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||he(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||he(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||he(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&qt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&qt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||he(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||he(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||he(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||he(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||he(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||he(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||he(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&qt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,At(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&qt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||he(e,4,this.length),Kt(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||he(e,4,this.length),Kt(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||he(e,8,this.length),Kt(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||he(e,8,this.length),Kt(this,e,!1,52,8)};function Ee(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ee(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ee(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function us(t,e,n,r,o){_s(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function fs(t,e,n,r,o){_s(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return us(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return fs(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ee(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ee(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return us(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return fs(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function ps(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function hs(t,e,n,r,o){return e=+e,n=n>>>0,o||ps(t,e,n,4,34028234663852886e22,-34028234663852886e22),Mr(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return hs(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return hs(this,e,n,!1,r)};function ms(t,e,n,r,o){return e=+e,n=n>>>0,o||ps(t,e,n,8,17976931348623157e292,-17976931348623157e292),Mr(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return ms(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return ms(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var xt={};function Dr(t,e,n){xt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Dr("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Dr("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Dr("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=is(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=is(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function is(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Sc(t,e,n){At(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&qt(e,t.length-(n+1))}function _s(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new xt.ERR_OUT_OF_RANGE("value",l,t)}Sc(r,o,i)}function At(t,e){if(typeof t!="number")throw new xt.ERR_INVALID_ARG_TYPE(e,"number",t)}function qt(t,e,n){throw Math.floor(t)!==t?(At(t,n),new xt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new xt.ERR_BUFFER_OUT_OF_BOUNDS:new xt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Tc=/[^+/0-9A-Za-z-_]/g;function Nc(t){if(t=t.split("=")[0],t=t.trim().replace(Tc,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Pr(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Cc(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Ic(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function gs(t){return ns(Nc(t))}function Ln(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var xc=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var Kn={};Xl(Kn,{ArtMethod:()=>Un,ArtStackVisitor:()=>yo,DVM_JNI_ENV_OFFSET_SELF:()=>$s,HandleVector:()=>rn,VariableSizedHandleScope:()=>on,backtrace:()=>Ro,deoptimizeBootImage:()=>Do,deoptimizeEverything:()=>Fo,deoptimizeMethod:()=>jo,ensureClassInitialized:()=>Yu,getAndroidApiLevel:()=>le,getAndroidVersion:()=>sn,getApi:()=>H,getArtApexVersion:()=>Co,getArtClassSpec:()=>xo,getArtFieldSpec:()=>Wn,getArtMethodSpec:()=>Te,getArtThreadFromEnv:()=>Zn,getArtThreadSpec:()=>kt,makeArtClassLoaderVisitor:()=>ko,makeArtClassVisitor:()=>Mo,makeMethodMangler:()=>Jf,makeObjectVisitorPredicate:()=>Vo,revertGlobalPatches:()=>Oo,translateMethod:()=>Hf,withAllArtThreadsSuspended:()=>Lo,withRunnableArtThread:()=>xe});var{pageSize:$r,pointerSize:Ac}=Process,Vr=class{constructor(e){this.sliceSize=e,this.slicesPerPage=$r/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<$r){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),u=o||c.and(l).isNull();if(d&&u)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc($r,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=ys(o.sub(e)),l=ys(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function ys(t){let e=Ac===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function Ur(t){return new Vr(t)}function ye(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Mn={v1_0:805371904,v1_2:805372416},kn={canTagObjects:1},{pointerSize:Lc}=Process,Mc={exceptions:"propagate"};function He(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}He.prototype.deallocate=Yt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});He.prototype.getLoadedClasses=Yt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ye("EnvJvmti::getLoadedClasses",r)});He.prototype.iterateOverInstancesOfClass=Yt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ye("EnvJvmti::iterateOverInstancesOfClass",i)});He.prototype.getObjectsWithTags=Yt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ye("EnvJvmti::getObjectsWithTags",s)});He.prototype.addCapabilities=Yt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function Yt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Lc).readPointer(),e,n,Mc));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function We(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function ge(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function v(t,e){this.handle=t,this.vm=e}var Rn=Process.pointerSize,rt=2,kc=28,Rc=34,Oc=37,Pc=40,jc=43,Fc=46,Dc=49,$c=52,Vc=55,Uc=58,Bc=61,zc=64,Gc=67,Jc=70,Hc=73,Wc=76,Zc=79,Kc=82,qc=85,Yc=88,Qc=91,Xc=114,ed=117,td=120,nd=123,rd=126,od=129,id=132,sd=135,ad=138,ld=141,cd=95,dd=96,ud=97,fd=98,pd=99,hd=100,md=101,_d=102,gd=103,yd=104,bd=105,Ed=106,vd=107,wd=108,Sd=109,Td=110,Nd=111,Cd=112,Id=145,xd=146,Ad=147,Ld=148,Md=149,kd=150,Rd=151,Od=152,Pd=153,jd=154,Fd=155,Dd=156,$d=157,Vd=158,Ud=159,Bd=160,zd=161,Gd=162,Jd={pointer:Rc,uint8:Oc,int8:Pc,uint16:jc,int16:Fc,int32:Dc,int64:$c,float:Vc,double:Uc,void:Bc},Hd={pointer:zc,uint8:Gc,int8:Jc,uint16:Hc,int16:Wc,int32:Zc,int64:Kc,float:qc,double:Yc,void:Qc},Wd={pointer:Xc,uint8:ed,int8:td,uint16:nd,int16:rd,int32:od,int64:id,float:sd,double:ad,void:ld},Zd={pointer:cd,uint8:dd,int8:ud,uint16:fd,int16:pd,int32:hd,int64:md,float:_d,double:gd},Kd={pointer:yd,uint8:bd,int8:Ed,uint16:vd,int16:wd,int32:Sd,int64:Td,float:Nd,double:Cd},qd={pointer:Id,uint8:xd,int8:Ad,uint16:Ld,int16:Md,int32:kd,int64:Rd,float:Od,double:Pd},Yd={pointer:jd,uint8:Fd,int8:Dd,uint16:$d,int16:Vd,int32:Ud,int64:Bd,float:zd,double:Gd},Es={exceptions:"propagate"},Br=null,Xr=[];v.dispose=function(t){Xr.forEach(t.deleteGlobalRef,t),Xr=[]};function dt(t){return Xr.push(t),t}function On(t){return Br===null&&(Br=t.handle.readPointer()),Br}function M(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(On(this).add(t*Rn).readPointer(),e,n,Es));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}v.prototype.getVersion=M(4,"int32",["pointer"],function(t){return t(this.handle)});v.prototype.findClass=M(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});v.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Qd(this.vm,e)),o};function Qd(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}v.prototype.fromReflectedMethod=M(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.fromReflectedField=M(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.toReflectedMethod=M(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getSuperclass=M(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isAssignableFrom=M(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.toReflectedField=M(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.throw=M(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.exceptionOccurred=M(15,"pointer",["pointer"],function(t){return t(this.handle)});v.prototype.exceptionDescribe=M(16,"void",["pointer"],function(t){t(this.handle)});v.prototype.exceptionClear=M(17,"void",["pointer"],function(t){t(this.handle)});v.prototype.pushLocalFrame=M(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.popLocalFrame=M(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newGlobalRef=M(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.deleteGlobalRef=M(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.deleteLocalRef=M(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.isSameObject=M(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.newLocalRef=M(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.allocObject=M(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectClass=M(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isInstanceOf=M(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.getMethodId=M(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getFieldId=M(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getIntField=M(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStaticMethodId=M(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticFieldId=M(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticIntField=M(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStringLength=M(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getStringChars=M(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringChars=M(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.newStringUtf=M(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});v.prototype.getStringUtfChars=M(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringUtfChars=M(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.getArrayLength=M(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newObjectArray=M(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getObjectArrayElement=M(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});v.prototype.setObjectArrayElement=M(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});v.prototype.newBooleanArray=M(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newByteArray=M(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newCharArray=M(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newShortArray=M(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newIntArray=M(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newLongArray=M(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newFloatArray=M(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newDoubleArray=M(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.getBooleanArrayElements=M(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getByteArrayElements=M(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getCharArrayElements=M(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getShortArrayElements=M(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getIntArrayElements=M(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getLongArrayElements=M(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getFloatArrayElements=M(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getDoubleArrayElements=M(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseBooleanArrayElements=M(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseByteArrayElements=M(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseCharArrayElements=M(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseShortArrayElements=M(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseIntArrayElements=M(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseLongArrayElements=M(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseFloatArrayElements=M(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.releaseDoubleArrayElements=M(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,rt)});v.prototype.getByteArrayRegion=M(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setBooleanArrayRegion=M(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setByteArrayRegion=M(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setCharArrayRegion=M(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setShortArrayRegion=M(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setIntArrayRegion=M(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setLongArrayRegion=M(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setFloatArrayRegion=M(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setDoubleArrayRegion=M(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.registerNatives=M(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.monitorEnter=M(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.monitorExit=M(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getDirectBufferAddress=M(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectRefType=M(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var bs=new Map;function Pn(t,e,n,r){return to(this,"p",eu,t,e,n,r)}function eo(t,e,n,r){return to(this,"v",tu,t,e,n,r)}function Xd(t,e,n,r){return to(this,"n",nu,t,e,n,r)}function to(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=bs.get(l);return a===void 0&&(a=n(t,r,o,i,Es),bs.set(l,a)),a}function eu(t,e,n,r,o){return new NativeFunction(On(t).add(e*Rn).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function tu(t,e,n,r,o){return new NativeFunction(On(t).add(e*Rn).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function nu(t,e,n,r,o){return new NativeFunction(On(t).add(e*Rn).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}v.prototype.constructor=function(t,e){return eo.call(this,kc,"pointer",t,e)};v.prototype.vaMethod=function(t,e,n){let r=Jd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return eo.call(this,r,t,e,n)};v.prototype.nonvirtualVaMethod=function(t,e,n){let r=Hd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Xd.call(this,r,t,e,n)};v.prototype.staticVaMethod=function(t,e,n){let r=Wd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return eo.call(this,r,t,e,n)};v.prototype.getField=function(t){let e=Zd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pn.call(this,e,t,[])};v.prototype.getStaticField=function(t){let e=qd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pn.call(this,e,t,[])};v.prototype.setField=function(t){let e=Kd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pn.call(this,e,"void",[t])};v.prototype.setStaticField=function(t){let e=Yd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pn.call(this,e,"void",[t])};var zr=null;v.prototype.javaLangClass=function(){if(zr===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);zr={handle:dt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return zr};var Gr=null;v.prototype.javaLangObject=function(){if(Gr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Gr={handle:dt(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Gr};var Jr=null;v.prototype.javaLangReflectConstructor=function(){if(Jr===null){let t=this.findClass("java/lang/reflect/Constructor");try{Jr={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Jr};var Hr=null;v.prototype.javaLangReflectMethod=function(){if(Hr===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Hr={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Hr};var Wr=null;v.prototype.javaLangReflectField=function(){if(Wr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Wr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Wr};var Zr=null;v.prototype.javaLangReflectTypeVariable=function(){if(Zr===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Zr={handle:dt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Zr};var Kr=null;v.prototype.javaLangReflectWildcardType=function(){if(Kr===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Kr={handle:dt(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Kr};var qr=null;v.prototype.javaLangReflectGenericArrayType=function(){if(qr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{qr={handle:dt(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return qr};var Yr=null;v.prototype.javaLangReflectParameterizedType=function(){if(Yr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Yr={handle:dt(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Yr};var Qr=null;v.prototype.javaLangString=function(){if(Qr===null){let t=this.findClass("java/lang/String");try{Qr={handle:dt(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Qr};v.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};v.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};v.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};v.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};v.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};v.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};v.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var vs=65542,Lt=Process.pointerSize,no=Process.getCurrentThreadId(),ut=new Map,Qt=new Map;function De(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*Lt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*Lt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*Lt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),u=d!==null;u||(d=this.attachCurrentThread(),ut.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===no;if(p||this.unlink(a),!u&&!p){let f=ut.get(a);ut.delete(a),f&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(Lt);return ye("VM::AttachCurrentThread",n(e,l,NULL)),new v(l.readPointer(),this)},this.detachCurrentThread=function(){ye("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();ut.has(l)&&ut.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(Lt),c=o(e,a,vs);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ye("VM::GetEnv",c),new v(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(vs);return l===null?null:new v(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(Lt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Qt.get(l);c===void 0?Qt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Qt.get(l);a[1]===1?Qt.delete(l):a[1]--};function s(l){let a=Qt.get(l);return a===void 0?null:a[0]}i.call(this)}De.dispose=function(t){ut.get(no)===!0&&(ut.delete(no),t.detachCurrentThread())};var ru=4,T=Process.pointerSize,{readU32:ou,readPointer:iu,writeU32:su,writePointer:au}=NativePointer.prototype,lu=1,cu=8,du=16,$n=256,uu=524288,fu=2097152,Ds=1073741824,pu=524288,hu=134217728,ws=1048576,mu=2097152,_u=268435456,gu=268435456,yu=0,ho=3,mo=5,No=ptr(1).not(),bu=2147467263,Eu=4294963200,Hn=17*T,vu=18*T,$s=12,wu=112,Su=116,Tu=0,oo=56,Ss=4,Nu=8,Cu=10,Iu=12,xu=14,Au=28,Lu=36,Mu=0,ku=1,Ru=2,Ou=3,Pu=4,ju=5,Fu=6,Du=7,Ts=2147483648,$u=28,nn=3*T,Vu=3*T,Uu=1,Bu=1,Vs=ge(Xu),zu=ge(pf),Te=ge(mf),kt=ge(_f),Gu=ge(gf),Ju=ge(Cf),sn=ge(vf),Us=ge(wf),le=ge(Sf),Co=ge(Tf),Hu=ge(Lf),Wu=Process.arch==="ia32"?_p:mp,ne={exceptions:"propagate"},Xt={},io=null,so=null,Bs=null,fe=null,Io=[],Vn=new Map,zs=[],ao=null,Ns=0,Cs=!1,Is=!1,en=null,Zu=[],lo=null,jn=null;function H(){return io===null&&(io=Ku()),io}function Ku(){let t=Process.enumerateModules().filter(f=>/^lib(art|dvm).so$/.test(f.name)).filter(f=>!/\/system\/fake-libs/.test(f.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(f){let{module:m}=this,h=m.findExportByName(f);return h===null&&(h=m.findSymbolByName(f)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(f){this.artInterpreterToCompiledCodeBridge=f},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(f){this["art::IndirectReferenceTable::Add"]=new NativeFunction(f,"pointer",["pointer","uint","pointer"],ne)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(f){this["art::IndirectReferenceTable::Add"]=new NativeFunction(f,"pointer",["pointer","uint","pointer"],ne)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(f){let m;le()>=26?m=Wu(f,["pointer","pointer"]):m=new NativeFunction(f,"pointer",["pointer","pointer"],ne),this["art::JavaVMExt::DecodeGlobal"]=function(h,g,_){return m(h,_)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(f){let m=new NativeFunction(f,"void",["pointer"],ne);this["art::ThreadList::SuspendAll"]=function(h,g,_){return m(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(f){let m=new NativeFunction(f,"void",["pointer","pointer","pointer"],ne);this["art::ClassLinker::VisitClasses"]=function(h,g){m(h,g,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(f){let m=new NativeFunction(f,"void",["pointer","pointer","pointer","bool","int","pointer"],ne);this["art::gc::Heap::GetInstances"]=function(h,g,_,E,S){m(h,g,_,0,E,S)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(f){this["art::StackVisitor::DescribeLocation"]=Dn(f,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(f){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Af(f)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(f){this["art::mirror::Class::GetDescriptor"]=f},_ZN3art6mirror5Class11GetLocationEv:function(f){this["art::mirror::Class::GetLocation"]=Dn(f,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(f){this["art::ArtMethod::PrettyMethod"]=Dn(f,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(f){this["art::ArtMethod::PrettyMethodNullSafe"]=Dn(f,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(f){this["art::mirror::Object::Clone"]=new NativeFunction(f,"pointer",["pointer","pointer"],ne)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(f){let m=new NativeFunction(f,"pointer",["pointer","pointer","pointer"],ne);this["art::mirror::Object::Clone"]=function(h,g){let _=NULL;return m(h,g,_)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(f){let m=new NativeFunction(f,"pointer",["pointer","pointer","uint"],ne);this["art::mirror::Object::Clone"]=function(h,g){return m(h,g,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(f){let m=new NativeFunction(f,"void",["pointer"],ne);this["art::Instrumentation::DeoptimizeEverything"]=function(h,g){m(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(f){this.isJdwpStarted=()=>!f.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(f){this.isDebuggerActive=()=>!!f.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(f){this.gDvmJni=f},gDvm:function(f){this.gDvm=f}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[f,m]of Object.entries(s)){let h=o.find(f);h!==null?typeof m=="function"?m.call(o,h):o[m[0]]=new NativeFunction(h,m[1],m[2],ne):a.has(f)||c.push(f)}for(let[f,m]of Object.entries(l)){let h=o.find(f);h!==null?m.call(o,h):a.has(f)||c.push(f)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(T),u=Memory.alloc(ru);if(ye("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,u)),u.readInt()===0)return null;if(o.vm=d.readPointer(),r){let f=le(),m;f>=27?m=33554432:f>=24?m=16777216:m=0,o.kAccCompileDontBother=m;let h=o.vm.add(T).readPointer();o.artRuntime=h;let g=Vs(o),_=g.offset,E=_.instrumentation;o.artInstrumentation=E!==null?h.add(E):null,Co()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(_.heap).readPointer(),o.artThreadList=h.add(_.threadList).readPointer();let w=h.add(_.classLinker).readPointer(),I=hf(h,g).offset,P=w.add(I.quickResolutionTrampoline).readPointer(),R=w.add(I.quickImtConflictTrampoline).readPointer(),k=w.add(I.quickGenericJniTrampoline).readPointer(),N=w.add(I.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:w,quickResolutionTrampoline:P,quickImtConflictTrampoline:R,quickGenericJniTrampoline:k,quickToInterpreterBridgeTrampoline:N};let L=new De(o);o.artQuickGenericJniTrampoline=co(k,L),o.artQuickToInterpreterBridge=co(N,L),o.artQuickResolutionTrampoline=co(P,L),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=cp(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=dp(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),fe=Rf(o,L),hp(o);let O=null;Object.defineProperty(o,"jvmti",{get(){return O===null&&(O=[qu(L,this.artRuntime)]),O[0]}})}let p=e.enumerateImports().filter(f=>f.name.indexOf("_Z")===0).reduce((f,m)=>(f[m.name]=m.address,f),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],ne),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],ne),Bs=r?vo:wo,o}function qu(t,e){let n=null;return t.perform(()=>{let r=H().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(T);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Mn.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new He(a,t);let c=Memory.alloc(8);c.writeU64(kn.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Yu(t,e){H().flavor==="art"&&t.getClassName(e)}function Qu(t){return{offset:T===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Xu(t){let e=t.vm,n=t.artRuntime,r=T===4?200:384,o=r+100*T,i=le(),s=Us(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=T)if(n.add(d).readPointer().equals(e)){let p,f=null;i>=33||s==="Tiramisu"||l?(p=[d-4*T],f=d-T):i>=30||s==="R"?(p=[d-3*T,d-4*T],f=d-T):i>=29?p=[d-2*T]:i>=27?p=[d-nn-3*T]:p=[d-nn-2*T];for(let m of p){let h=m-T,g=h-T,_;l?_=g-9*T:i>=24?_=g-8*T:i>=23?_=g-7*T:_=g-4*T;let E={offset:{heap:_,threadList:g,internTable:h,classLinker:m,jniIdManager:f}};if(Gs(n,E)!==null){a=E;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=Co()>=36e7;return a.offset.instrumentation=c?sf(t):tf(t),a.offset.jniIdsIndirection=df(t),a}var ef={ia32:xs,x64:xs,arm:nf,arm64:rf};function tf(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:We(e,ef[Process.arch],{limit:30})}function xs(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function nf(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function rf(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var of={ia32:As,x64:As,arm:af,arm64:lf};function sf(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:We(e,of[Process.arch],{limit:30})}function As(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function af(t){return null}function lf(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var cf={ia32:Ls,x64:Ls,arm:uf,arm64:ff};function df(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=We(e,cf[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Ls(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function uf(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function ff(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function pf(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${T}-${le()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function hf(t,e){let n=Gs(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Gs(t,e){if(so!==null)return so;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=T===4?100:200,l=s+100*T,a=le(),c=null;for(let d=s;d!==l;d+=T)if(o.add(d).readPointer().equals(i)){let p;a>=30||Us()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let f=d+p*T,m;a>=23?m=f-2*T:m=f-3*T,c={offset:{quickResolutionTrampoline:m,quickImtConflictTrampoline:f-T,quickGenericJniTrampoline:f,quickToInterpreterBridgeTrampoline:f+T}};break}return c!==null&&(so=c),c}function xo(t){let n=null;return t.perform(r=>{let o=Wn(t),i=Te(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:T,artArrayEntrySize:i.size,artArrayMax:100},a=(p,f,m)=>{let h=p.add(f).readPointer();if(h.isNull())return null;let g=m===4?h.readU32():h.readU64().valueOf();return g<=0?null:{length:g,data:h.add(m)}},c=(p,f,m,h)=>{try{let g=a(p,f,h.artArrayLengthSize);if(g===null)return!1;let _=Math.min(g.length,h.artArrayMax);for(let E=0;E!==_;E++)if(g.data.add(E*h.artArrayEntrySize).equals(m))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),u=r.newGlobalRef(d);try{let p;xe(t,r,k=>{p=H()["art::JavaVMExt::DecodeGlobal"](t,k,u)});let f=Rs(r.getFieldId(u,"name","Ljava/lang/String;")),m=Rs(r.getStaticFieldId(u,"MAX_PRIORITY","I")),h=-1,g=-1;for(let k=0;k!==256;k+=4)h===-1&&c(p,k,m,s)&&(h=k),g===-1&&c(p,k,f,s)&&(g=k);if(g===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let _=g!==h?h:0,E=g,S=-1,w=Po(r.getMethodId(u,"getName","()Ljava/lang/String;"));for(let k=0;k!==256;k+=4)S===-1&&c(p,k,w,l)&&(S=k);if(S===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let I=-1,R=a(p,S,l.artArrayLengthSize).length;for(let k=S;k!==256;k+=4)if(p.add(k).readU16()===R){I=k;break}if(I===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:E,methods:S,sfields:_,copiedMethodsOffset:I}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(u)}}),n}function mf(t){let e=H(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Po(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=le(),d=c<=21?8:T,u=lu|cu|du|$n,p=~(Ds|_u|mu)>>>0,f=null,m=null,h=2;for(let E=0;E!==64&&h!==0;E+=4){let S=i.add(E);if(f===null){let w=S.readPointer();w.compare(l)>=0&&w.compare(a)<0&&(f=E,h--)}m===null&&(S.readU32()&p)===u&&(m=E,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let g=f+d;n={size:c<=21?g+32:g+T,offset:{jniCode:f,quickCode:g,accessFlags:m}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=f-d)}),n}function Wn(t){let e=le();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function _f(t){let e=le(),n;return t.perform(r=>{let o=Zn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,u=null;for(let p=144;p!==256;p+=T)if(o.add(p).readPointer().equals(i)){l=p-6*T,d=p-4*T,u=p+2*T,e<=22&&(l-=T,s=l-T-9*8-3*4,a=p+6*T,d-=T,u-=T),c=p+9*T,e<=22&&(c+=2*T+4,T===8&&(c+=4)),e>=23&&(c+=T);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:u}}}),n}function gf(){return le()>=23?{offset:{topQuickFrame:0,link:T}}:{offset:{topQuickFrame:2*T,link:0}}}var yf={ia32:Ms,x64:Ms,arm:bf,arm64:Ef};function co(t,e){let n;return e.perform(r=>{let o=Zn(r),i=yf[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function Ms(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function bf(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Ef(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Zn(t){return t.handle.add(T).readPointer()}function vf(){return Ao("ro.build.version.release")}function wf(){return Ao("ro.build.version.codename")}function Sf(){return parseInt(Ao("ro.build.version.sdk"),10)}function Tf(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):ks()}catch{return ks()}}function ks(){return le()*1e7}var uo=null,Nf=92;function Ao(t){uo===null&&(uo=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ne));let e=Memory.alloc(Nf);return uo(Memory.allocUtf8String(t),e),e.readUtf8String()}function xe(t,e,n){let r=Ju(t,e),o=Zn(e).toString();if(Xt[o]=n,r(e.handle),Xt[o]!==void 0)throw delete Xt[o],new Error("Unable to perform state transition; please file a bug")}function Cf(t,e){let n=new NativeCallback(If,"void",["pointer"]);return Ws(t,e,n)}function If(t){let e=t.toString(),n=Xt[e];delete Xt[e],n(t)}function Lo(t){let e=H(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var _o=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function Mo(t){return H()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new _o(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var go=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function ko(t){return new go(t)}var xf={"include-inlined-frames":0,"skip-inlined-frames":1},yo=class{constructor(e,n,r,o=0,i=!0){let s=H(),l=512,a=3*T,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,xf[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let u=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*T).writePointer(u),this.handle=c,this._onVisitFrame=u;let p=c.add(T===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(T),this._curQuickFramePc=p.add(2*T),this._curOatQuickMethodHeader=p.add(3*T),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){H()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Un(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Gn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Un=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Gn;return H()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Af(t){return function(e){let n=Memory.alloc(12);return Hu(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Lf(t){let e=NULL;switch(Process.arch){case"ia32":e=Mt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=Mt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=Mt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=Mt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ne)}var Mf={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},bo={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function Mt(t,e){ao===null&&(ao=Memory.alloc(Process.pageSize));let n=ao.add(Ns),r=Process.arch,o=bo[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Ns+=t,r==="arm"?n.or(1):n}function kf(t,e){Of(e),$f(e)}function Rf(t,e){let n=kt(e).offset,r=Gu().offset,o=`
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
`,i=8,s=T,l=T,a=T,d=Memory.alloc(i+s+l+a),u=d.add(i),p=u.add(s),f=p.add(l),m=t.find(T===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:u,replacements:p,last_seen_art_method:f,get_oat_quick_method_header_impl:m??ptr("0xdeadbeef")}),g={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],g),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],g),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],g),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],g),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],g),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],g),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:m,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Of(t){Is||(Is=!0,Pf(t),jf(),Ff(),Df())}function Pf(t){let e=H();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new zn(r);o.activate(t),zs.push(o)})}function jf(){let t=H(),e=le(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,fe.hooks.Interpreter.doCall)}function Ff(){let t=H(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Te(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){fe.replacedMethods.synchronize(i,r,o)}})}function Df(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=H(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Te(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){fe.replacedMethods.synchronize(c,l,a)});return}}function $f(t){if(Cs)return;if(Cs=!0,!Uf()){let{getOatQuickMethodHeaderImpl:i}=fe;if(i===null)return;try{Interceptor.replace(i,fe.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=le(),n=null,r=H();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,fe.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,fe.hooks.Gc.runFlip)}var Vf={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:fo},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:fo},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:fo}],instrument:zf},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:po},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:po},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:po}],instrument:Gf}};function fo({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,u;return l.mnemonic==="beq"?(d=c,u=a):(d=a,u=c),We(d.or(1),p,{limit:3});function p(f){let{mnemonic:m}=f;if(!(m==="ldr"||m==="ldr.w"))return null;let{base:h,disp:g}=f.operands[1].value;return h===i&&g===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:u}}:null}}function po({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),We(c,u,{limit:3});function u(p){if(p.mnemonic!=="ldr")return null;let{base:f,disp:m}=p.operands[1].value;return f===o&&m===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Uf(){if(le()<31)return!1;let t=Vf[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Bf})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of H().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Bf(){return{}}var Bn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function zf({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let u=["r0","r1","r2","r3"];a.putPushRegs(u),a.putCallAddressWithArguments(fe.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(u);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(f?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let m=c.readOne();if(m===0){s=10;break}s=m}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(f?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Io.push(new Bn(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Gf({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],u=d.length;for(let m=0;m!==u;m+=2)a.putPushRegReg(d[m],d[m+1]);a.putCallAddressWithArguments(fe.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let m=u-2;m>=0;m-=2)a.putPopRegReg(d[m],d[m+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,f=p.address.equals(i.whenRegularMethod);a.putLabel(f?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(f?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Io.push(new Bn(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function Jf(t){return new Bs(t)}function Hf(t){return fe.replacedMethods.translate(t)}function Ro(t,e={}){let{limit:n=16}=e,r=t.getEnv();return en===null&&(en=Wf(t,r)),en.backtrace(r,n)}function Wf(t,e){let n=H(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:fe.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ne),s=new NativeFunction(o._destroy,"void",["pointer"],ne),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Ws(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,f)=>{let m=i(p,f),h=new Eo(m);return Script.bindWeak(h,u.bind(null,m)),h};function u(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var Eo=class{constructor(e){this.handle=e}get id(){return en.getId(this.handle)}get frames(){return en.getFrames(this.handle)}};function Oo(){Vn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Vn.clear();for(let t of zs.splice(0))t.deactivate();for(let t of Io.splice(0))t.revert()}function Po(t){return Js(t,"art::jni::JniIdManager::DecodeMethodId")}function Rs(t){return Js(t,"art::jni::JniIdManager::DecodeFieldId")}function Js(t,e){let n=H(),r=Vs(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==yu){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Zf={ia32:Kf,x64:qf,arm:Yf,arm64:Qf};function Kf(t,e,n,r,o){let i=kt(o).offset,s=Te(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),u=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(u),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(fe.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function qf(t,e,n,r,o){let i=kt(o).offset,s=Te(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),u=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(u),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(fe.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function Yf(t,e,n,r,o){let i=Te(o).offset,s=e.and(No),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),u=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(u),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(fe.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Qf(t,e,n,{availableScratchRegs:r},o){let i=Te(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(fe.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Xf={ia32:Os,x64:Os,arm:ep,arm64:tp};function Os(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function ep(t,e,n){let r=t.and(No);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function tp(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var np={ia32:5,x64:16,arm:8,arm64:16},zn=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(No):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=bo[Process.arch],o=Mf[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),u=new Set(c),{read:p,written:f}=l.input.regsAccessed;for(let m of[p,f])for(let h of m){let g;h.startsWith("w")?g="x"+h.substring(1):g=h,u.delete(g)}if(u.size===0)break;a=d,c=u}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){jn===null&&(jn=Ur(T===4?128:256));let e=np[Process.arch],n,r,o=1,i={};if(T===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=bu):Process.arch==="arm64"&&(n=8,s=Eu,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=jn.allocateSlice(r,o),i}_destroyTrampoline(){jn.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Zf[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Xf[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=bo[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function rp(t){let e=H(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var vo=class{constructor(e){let n=Po(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Ps(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&gu)!==0&&op()){let f=this.originalMethod.jniCode;this.hookedMethodId=f.add(2*T).readPointer(),this.originalMethod=Ps(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=sp(c,o);this.replacementMethodId=d,Fn(d,{jniCode:e,accessFlags:(a&~(fu|uu|ws)|$n|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let u=Ds|hu|ws;(a&$n)===0&&(u|=pu),Fn(c,{accessFlags:(a&~u|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&Fn(c,{quickCode:i.artQuickToInterpreterBridge},o),!rp(p)){let f=new zn(p);f.activate(o),this.interceptor=f}fe.replacedMethods.set(c,d),kf(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Fn(n,this.originalMethod,e),fe.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function op(){return le()<28}function Ps(t,e){let r=Te(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?ou:iu;return o[i]=a.call(l),o},{})}function Fn(t,e,n){let o=Te(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?su:au).call(l,e[i])})}var wo=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,oo);let l=r.reduce((p,f)=>p+f.size,0);n&&l++;let a=(s.add(Ss).readU32()|$n)>>>0,c=l,d=0,u=l;s.add(Ss).writeU32(a),s.add(Cu).writeU16(c),s.add(Iu).writeU16(d),s.add(xu).writeU16(u),s.add(Lu).writeU32(ip(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,oo)}resolveTarget(e,n,r,o){let i=r.handle.add($s).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(Tu).readPointer():l=s;let a=l.toString(16),c=Vn.get(a);if(c===void 0){let p=l.add(Su),f=l.add(wu),m=p.readPointer(),h=f.readS32(),g=h*T,_=Memory.alloc(2*g);Memory.copy(_,m,g),p.writePointer(_),c={classObject:l,vtablePtr:p,vtableCountPtr:f,vtable:m,vtableCount:h,shadowVtable:_,shadowVtableCount:h,targetMethods:new Map},Vn.set(a,c)}let d=this.methodId.toString(16),u=c.targetMethods.get(d);if(u===void 0){u=Memory.dup(this.originalMethod,oo);let p=c.shadowVtableCount++;c.shadowVtable.add(p*T).writePointer(u),u.add(Nu).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,u)}return u}};function ip(t){if(Process.arch!=="ia32")return Ts;let e=t.add(Au).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Ts;let n;switch(e[0]){case"V":n=Mu;break;case"F":n=ku;break;case"D":n=Ru;break;case"J":n=Ou;break;case"Z":case"B":n=Du;break;case"C":n=Fu;break;case"S":n=ju;break;default:n=Pu;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<$u|r}function sp(t,e){let n=H();if(le()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Te(e).size)}function jo(t,e,n){Hs(t,e,mo,n)}function Fo(t,e){Hs(t,e,ho)}function Do(t,e){let n=H();if(le()<26)throw new Error("This API is only available on Android >= 8.0");xe(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Hs(t,e,n,r){let o=H();if(le()<24)throw new Error("This API is only available on Android >= 7.0");xe(t,e,i=>{if(le()<30){if(!o.isJdwpStarted()){let l=ap(o);Zu.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+T);switch(s.writeU32(n),n){case ho:break;case mo:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(zu().offset.deoptimizationEnabled).readU8()||l(s)),n){case ho:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case mo:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var So=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=js(),i=js();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function ap(t){let e=new So;t["art::Dbg::SetJdwpAllowed"](1);let n=lp();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function lp(){let t=le()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+nn+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(nn).writeU16(i),l}function js(){lo===null&&(lo=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(lo(Uu,Bu,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function cp(t){let e=Qu().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function dp(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var up={ia32:Fs,x64:Fs,arm:fp,arm64:pp};function Ws(t,e,n){let r=H(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Hn).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(vu).readPointer();let c=up[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,u=kt(t).offset,p=u.exception,f=new Set,m=u.isExceptionReportedToInstrumentation;m!==null&&f.add(m);let h=u.throwLocation;h!==null&&(f.add(h),f.add(h+T),f.add(h+2*T));let g=65536,_=Memory.alloc(g);return Memory.patchCode(_,g,E=>{d=c(E,_,i,l,p,f,n)}),d._code=_,d._callback=n,d}function Fs(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:I,end:P})=>h.compare(I)>=0&&h.compare(P)<0))continue;let _=h.toString(),E={begin:h},S=null,w=!1;do{if(h.equals(r)){w=!0;break}let I=Instruction.parse(h);S=I;let P=l[I.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[_]=P,P.begin=E.begin,E=null;break}let R=null;switch(I.mnemonic){case"jmp":R=ptr(I.operands[0].value),w=!0;break;case"je":case"jg":case"jle":case"jne":case"js":R=ptr(I.operands[0].value);break;case"ret":w=!0;break}R!==null&&(a.add(R.toString()),c.push(R),c.sort((k,N)=>k.compare(N))),h=I.next}while(!w);E!==null&&(E.end=S.address.add(S.size),l[_]=E)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,g)=>h.begin.compare(g.begin));let u=l[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let p=new X86Writer(t,{pc:e}),f=!1,m=null;return d.forEach(h=>{let g=h.end.sub(h.begin).toInt32(),_=new X86Relocator(h.begin,p),E;for(;(E=_.readOne())!==0;){let S=_.input,{mnemonic:w}=S,I=S.address.toString();a.has(I)&&p.putLabel(I);let P=!0;switch(w){case"jmp":p.putJmpNearLabel(ve(S.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(w,ve(S.operands[0]),"no-hint"),P=!1;break;case"mov":{let[R,k]=S.operands;if(R.type==="mem"&&k.type==="imm"){let N=R.value,L=N.disp;if(L===o&&k.value.valueOf()===0){if(m=N.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),T===4)p.putAndRegU32("esp",4294967280);else{let O=m!=="rdi"?"rdi":"rsi";p.putMovRegU64(O,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",O)}p.putCallAddressWithAlignedArguments(s,[m]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),f=!0,P=!1}else i.has(L)&&N.base===m&&(P=!1)}break}case"call":{let R=S.operands[0];R.type==="mem"&&R.value.disp===Hn&&(T===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),f=!0,P=!1);break}}if(P?_.writeAll():_.skipOne(),E===g)break}_.dispose()}),p.dispose(),f||$o(),new NativeFunction(e,"void",["pointer"],ne)}function fp(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let _=d.shift();if(Object.values(l).some(({begin:L,end:O})=>_.compare(L)>=0&&_.compare(O)<0))continue;let S=_.and(c),w=S.toString(),I=_.and(1),P={begin:S},R=null,k=!1,N=0;do{if(_.equals(r)){k=!0;break}let L=Instruction.parse(_),{mnemonic:O}=L;R=L;let j=_.and(c).toString(),$=l[j];if($!==void 0){delete l[$.begin.toString()],l[w]=$,$.begin=P.begin,P=null;break}let U=N===0,D=null;switch(O){case"b":D=ptr(L.operands[0].value),k=U;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":D=ptr(L.operands[0].value);break;case"cbz":case"cbnz":D=ptr(L.operands[1].value);break;case"pop.w":U&&(k=L.operands.filter(G=>G.value==="pc").length===1);break}switch(O){case"it":N=1;break;case"itt":N=2;break;case"ittt":N=3;break;case"itttt":N=4;break;default:N>0&&N--;break}D!==null&&(a.add(D.toString()),d.push(D.or(I)),d.sort((G,ae)=>G.compare(ae))),_=L.next}while(!k);P!==null&&(P.end=R.address.add(R.size),l[w]=P)}let u=Object.keys(l).map(_=>l[_]);u.sort((_,E)=>_.begin.compare(E.begin));let p=l[n.and(c).toString()];u.splice(u.indexOf(p),1),u.unshift(p);let f=new ThumbWriter(t,{pc:e}),m=!1,h=null,g=null;return u.forEach(_=>{let E=new ThumbRelocator(_.begin,f),S=_.begin,w=_.end,I=0;do{if(E.readOne()===0)throw new Error("Unexpected end of block");let R=E.input;S=R.address,I=R.size;let{mnemonic:k}=R,N=S.toString();a.has(N)&&f.putLabel(N);let L=!0;switch(k){case"b":f.putBLabel(ve(R.operands[0])),L=!1;break;case"beq.w":f.putBCondLabelWide("eq",ve(R.operands[0])),L=!1;break;case"bne.w":f.putBCondLabelWide("ne",ve(R.operands[0])),L=!1;break;case"beq":case"bne":case"bgt":f.putBCondLabelWide(k.substr(1),ve(R.operands[0])),L=!1;break;case"cbz":{let O=R.operands;f.putCbzRegLabel(O[0].value,ve(O[1])),L=!1;break}case"cbnz":{let O=R.operands;f.putCbnzRegLabel(O[0].value,ve(O[1])),L=!1;break}case"str":case"str.w":{let O=R.operands[1].value,C=O.disp;if(C===o){h=O.base;let j=h!=="r4"?"r4":"r5",$=["r0","r1","r2","r3",j,"r9","r12","lr"];f.putPushRegs($),f.putMrsRegReg(j,"apsr-nzcvq"),f.putCallAddressWithArguments(s,[h]),f.putMsrRegReg("apsr-nzcvq",j),f.putPopRegs($),m=!0,L=!1}else i.has(C)&&O.base===h&&(L=!1);break}case"ldr":{let[O,C]=R.operands;if(C.type==="mem"){let j=C.value;j.base[0]==="r"&&j.disp===Hn&&(g=O.value)}break}case"blx":R.operands[0].value===g&&(f.putLdrRegRegOffset("r0","r0",4),f.putCallAddressWithArguments(s,["r0"]),m=!0,g=null,L=!1);break}L?E.writeAll():E.skipOne()}while(!S.add(I).equals(w));E.dispose()}),f.dispose(),m||$o(),new NativeFunction(e.or(1),"void",["pointer"],ne)}function pp(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let _=c.shift();if(Object.values(l).some(({begin:R,end:k})=>_.compare(R)>=0&&_.compare(k)<0))continue;let S=_.toString(),w={begin:_},I=null,P=!1;do{if(_.equals(r)){P=!0;break}let R;try{R=Instruction.parse(_)}catch(L){if(_.readU32()===0){P=!0;break}else throw L}I=R;let k=l[R.address.toString()];if(k!==void 0){delete l[k.begin.toString()],l[S]=k,k.begin=w.begin,w=null;break}let N=null;switch(R.mnemonic){case"b":N=ptr(R.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":N=ptr(R.operands[0].value);break;case"cbz":case"cbnz":N=ptr(R.operands[1].value);break;case"tbz":case"tbnz":N=ptr(R.operands[2].value);break;case"ret":P=!0;break}N!==null&&(a.add(N.toString()),c.push(N),c.sort((L,O)=>L.compare(O))),_=R.next}while(!P);w!==null&&(w.end=I.address.add(I.size),l[S]=w)}let d=Object.keys(l).map(_=>l[_]);d.sort((_,E)=>_.begin.compare(E.begin));let u=l[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let f=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let m=!1,h=null,g=null;return d.forEach(_=>{let E=_.end.sub(_.begin).toInt32(),S=new Arm64Relocator(_.begin,p),w;for(;(w=S.readOne())!==0;){let I=S.input,{mnemonic:P}=I,R=I.address.toString();a.has(R)&&p.putLabel(R);let k=!0;switch(P){case"b":p.putBLabel(ve(I.operands[0])),k=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(P.substr(2),ve(I.operands[0])),k=!1;break;case"cbz":{let N=I.operands;p.putCbzRegLabel(N[0].value,ve(N[1])),k=!1;break}case"cbnz":{let N=I.operands;p.putCbnzRegLabel(N[0].value,ve(N[1])),k=!1;break}case"tbz":{let N=I.operands;p.putTbzRegImmLabel(N[0].value,N[1].value.valueOf(),ve(N[2])),k=!1;break}case"tbnz":{let N=I.operands;p.putTbnzRegImmLabel(N[0].value,N[1].value.valueOf(),ve(N[2])),k=!1;break}case"str":{let N=I.operands,L=N[0].value,O=N[1].value,C=O.disp;L==="xzr"&&C===o?(h=O.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(f),p.putPopRegReg("x0","lr"),m=!0,k=!1):i.has(C)&&O.base===h&&(k=!1);break}case"ldr":{let N=I.operands,L=N[1].value;L.base[0]==="x"&&L.disp===Hn&&(g=N[0].value);break}case"blr":I.operands[0].value===g&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),m=!0,g=null,k=!1);break}if(k?S.writeAll():S.skipOne(),w===E)break}S.dispose()}),p.dispose(),m||$o(),new NativeFunction(e,"void",["pointer"],ne)}function $o(){throw new Error("Unable to parse ART internals; please file a bug")}function hp(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,fe.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ve(t){return ptr(t.value).toString()}function mp(t,e){return new NativeFunction(t,"pointer",e,ne)}function _p(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ne);return function(){let r=Memory.alloc(T);return n(r,...arguments),r.readPointer()}}function Dn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=Mt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=Mt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ne),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ne);return r.impl=t,r}}}var Gn=class{constructor(){this.handle=Memory.alloc(nn)}dispose(){let[e,n]=this._getData();n||H().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*T).readPointer(),n]}},To=class{$delete(){this.dispose(),H().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(T),this._storage=e.add(2*T),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){H().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},rn=class t extends To{static $new(){let e=new t(H().$new(Vu));return e.init(),e}constructor(e){super(e,T)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(T);return e}},gp=0,Zs=T,Ks=Zs+4,yp=-1,Jn=class t{$delete(){this.dispose(),H().$delete(this)}constructor(e){this.handle=e,this._link=e.add(gp),this._numberOfReferences=e.add(Zs)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},qs=wp(Ks),Ys=qs+T,bp=Ys+T,on=class t extends Jn{static $new(e,n){let r=new t(H().$new(bp));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(qs),this._currentScope=e.add(Ys);let o=(64-T-4-4)/4;this._scopeLayout=tn.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(kt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),yp),this.self=e,this.currentScope=tn.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new tn(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},tn=class t extends Jn{static $new(e){let n=new t(H().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Ks,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Ep={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,u)=>{c.add(u*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,u)=>{c.add(u*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function Vo(t,e){return(Ep[Process.arch]||vp)(t,e)}function vp(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function wp(t){let e=t%T;return e!==0?t+T-e:t}var Sp=4,{pointerSize:J}=Process,Tp=256,Np=65536,Cp=131072,Ip=33554432,xp=67108864,Ap=134217728,ft={exceptions:"propagate"},ta=ge(Bp),Lp=ge(Gp),Mp=ge($p),Uo=null,Bo=!1,qn=new Map,an=new Map;function $e(){return Uo===null&&(Uo=kp()),Uo}function kp(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],ft);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],ft),d=0;this["Method::clear_code"]=function(u){c(u,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],ft);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],ft);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,p){c(d,u,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],ft)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},u=a.variables||{},p=new Set(a.optionals||[]),f=c.enumerateExports().reduce(function(h,g){return h[g.name]=g,h},{}),m=c.enumerateSymbols().reduce(function(h,g){return h[g.name]=g,h},f);Object.keys(d).forEach(function(h){let g=m[h];if(g!==void 0){let _=d[h];typeof _=="function"?_.call(n,g.address):n[_[0]]=new NativeFunction(g.address,_[1],_[2],ft)}else p.has(h)||o.push(h)}),Object.keys(u).forEach(function(h){let g=m[h];g!==void 0?u[h].call(n,g.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(J),s=Memory.alloc(Sp);if(ye("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,u]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,u,ft)}return n.jvmti=Rp(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Pp(n)),n}function Rp(t){let e=new De(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Mn.v1_0);if(r===null)throw new Error("JVMTI not available");n=new He(r,e);let o=Memory.alloc(8);o.writeU64(kn.canTagObjects);let i=n.addCapabilities(o);ye("getEnvJvmti::AddCapabilities",i)}),n}var Op={x64:jp};function Pp(t){let e=null,n=Op[Process.arch];if(n!==void 0){let o=new De(t).perform(i=>i.handle.readPointer().add(6*J).readPointer());e=We(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function jp(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function na(t,e){}var zo=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=an.get(s);l!==void 0&&(an.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,qn.set(s,this),Qs(o)}revert(e){let{key:n}=this;qn.delete(n),an.set(n,this),Qs(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(J);return c.writePointer(this.method),this.resolved=c,c}};function Qs(t){Bo||(Bo=!0,Script.nextTick(Fp,t))}function Fp(t){let e=new Map(qn),n=new Map(an);qn.clear(),an.clear(),Bo=!1,t.perform(r=>{let o=$e(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;ra(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:u,newMethod:p}=l;c===null?(l.originalMethod=ia(a),l.newMethod=Vp(a,d,i),Xs(l.newMethod,u,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Up(a);let u=a.oldMethod;u.oldMethod=d,Xs(u,c,i),s=!0}})}),s&&Dp(r.handle)})}function Dp(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=$e();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||ra(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function ra(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Mp(),c=Memory.dup(o,i),d=Memory.alloc(J*25);d.writePointer(c);let u=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(u);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let f=null;n!==void 0&&(f=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(f)),r(d)}function $p(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=$e(),c=t.add(2*J),d=15*J,u=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),f,m,h;for(let g=0;g!==d;g+=J){let _=u.add(g),E=_.readPointer();o!==void 0&&E.equals(o)||s!==void 0&&E.equals(s)||l!==void 0&&E.equals(l)?_.writePointer(p):E.equals(e)?f=g:E.equals(n)?(m=g,_.writePointer(i)):E.equals(r)&&(h=g,_.writePointer(p))}return{execute:a,emptyCallback:p,vtable:u,vtableSize:d,doItOffset:f,prologueOffset:m,epilogueOffset:h}}function oa(t){return new zo(t)}function Xs(t,e,n){let{method:r,oldMethod:o}=t,i=$e();t.methodsArray.add(t.methodIndex*J).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*J).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Np|Cp)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:m}=t;m.isNull()||s(m)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*J),u=Memory.alloc(J);u.writePointer(i.doKlass),d.writePointer(u),d.add(J).writePointer(n),d.add(2*J).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:m}=t;if(!m.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(m,t.instanceKlass,c)}}let f=i["ClassLoaderDataGraph::clean_deallocate_lists"];f!==void 0&&f(0)}function Vp(t,e,n){let r=$e(),o=ia(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Tp|Ip|xp|Ap)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*J);s.writePointer(o.method),s.add(J).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function ia(t){let e=ta(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*J,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=ea(i,o,r),l=ea(t,n,r);return s.oldMethod=l,s}function ea(t,e,n){let r=$e(),o=ta(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),u=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),f=e.add(o.constMethod.constantPoolOffset).readPointer(),m=e.add(o.constMethod.stackmapDataOffset),h=f.add(o.constantPool.instanceKlassOffset).readPointer(),g=f.add(o.constantPool.cacheOffset).readPointer(),_=Lp(),E=h.add(_.methodsOffset).readPointer(),S=E.readS32(),w=E.add(J),I=e.add(o.constMethod.methodIdnumOffset).readU16(),P=t.add(o.method.vtableIndexOffset),R=P.readS32(),k=h.add(_.vtableOffset),N=h.add(_.oopMapCacheOffset).readPointer(),L=r.version>=10?h.add(_.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:m,instanceKlass:h,methodsArray:w,methodsCount:S,methodIndex:I,vtableIndex:R,vtableIndexPtr:P,vtable:k,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:u,signatureHandler:p,memberNames:L,cache:g,oopMapCache:N}}function Up(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Bp(){let t=$e(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*J,i=J,s=2*J,l=3*J,a=4*J,c=n==="method:early"?J:0,d=a+c,u=d+4,p=u+4+8,f=p+J,m=c!==0?a:f,h=o-2*J,g=o-J,_=8,E=_+J,S=E+J,w=n==="const-method"?J:0,I=S+w,P=I+14,R=2*J,k=3*J;return{getAdapterPointer:w!==0?function(L,O){return O.add(S)}:function(L,O){return L.add(m)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:u,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:g},constMethod:{constantPoolOffset:_,stackmapDataOffset:E,sizeOffset:I,methodIdnumOffset:P},constantPool:{cacheOffset:R,instanceKlassOffset:k}}}var zp={x64:Jp};function Gp(){let{version:t,createNewDefaultVtableIndices:e}=$e(),n=zp[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=We(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*J,s=r-17*J,l=r-o*J;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function Jp(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var sa=H;try{sn()}catch{sa=$e}var ln=sa;var Hp=`#include <json-glib/json-glib.h>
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
`,Wp=/(.+)!([^/]+)\/?([isu]+)?/,Ae=null,la=null,pt=class t{static build(e,n){return aa(n),la(e,n,r=>new t(Ae.new(e,r,n)))}static enumerateMethods(e,n,r){aa(r);let o=e.match(Wp);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let u;if(n.jvmti!==null){let p=Ae.enumerateMethodsJvm(i,s,Rt(l),Rt(a),Rt(c),r);try{u=JSON.parse(p.readUtf8String()).map(f=>{let m=ptr(f.loader);return f.loader=m.isNull()?null:m,f})}finally{Ae.dealloc(p)}}else xe(r.vm,r,p=>{let f=Ae.enumerateMethodsArt(i,s,Rt(l),Rt(a),Rt(c));try{let m=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;u=JSON.parse(f.readUtf8String()).map(g=>{let _=g.loader;return g.loader=_!==0?m(h,p,ptr(_)):null,g})}finally{Ae.dealloc(f)}});return u}constructor(e){this.handle=e}has(e){return Ae.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ae.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ae.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ae.dealloc(e)}}};function aa(t){Ae===null&&(Ae=Zp(t),la=Kp(Ae,t.vm))}function Zp(t){let e=ln(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),u=d.add(o),p=u.add(i),{getDeclaredMethods:f,getDeclaredFields:m}=t.javaLangClass(),h=t.javaLangReflectMethod(),g=t.javaLangReflectField(),_=p;[n!==null?n:NULL,f,m,h.getName,h.getModifiers,g.getName,g.getModifiers].forEach(R=>{_=_.writePointer(R).add(r)});let E=p.add(s),{vm:S}=t;if(e.flavor==="art"){let R;if(n!==null)R=[0,0,0,0];else{let O=xo(S).offset;R=[O.ifields,O.methods,O.sfields,O.copiedMethodsOffset]}let k=Te(S),N=Wn(S),L=E;[1,...R,k.size,k.offset.accessFlags,N.size,N.offset.accessFlags,4294967295].forEach(O=>{L=L.writeUInt(O).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((O,C)=>{O===void 0&&(O=NULL),L=L.writePointer(O).add(r)})}let w=new CModule(Hp,{lock:d,models:u,java_api:p,art_api:E}),I={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:w,new:new NativeFunction(w.model_new,"pointer",["pointer","pointer","pointer"],I),has:new NativeFunction(w.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(w.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(w.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(w.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],I),enumerateMethodsJvm:new NativeFunction(w.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],I),dealloc:new NativeFunction(w.dealloc,"void",["pointer"],P)}}function Kp(t,e){let n=ln();if(n.flavor!=="art")return qp;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return xe(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function qp(t,e,n){return n(NULL)}function Rt(t){return t?1:0}var cn=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var dn=1,Ho=256,ca=65536,Yp=305419896,da=32,ua=12,fa=8,pa=8,ha=4,ma=4,_a=12,Qp=0,Xp=1,eh=2,th=3,nh=4,rh=5,oh=6,ih=4096,sh=4097,ah=4099,lh=8192,ch=8193,dh=8194,uh=8195,fh=8196,ph=8198,hh=24,mh=28,_h=2,gh=24,ga=y.from([3,0,7,14,0]),Go="Ldalvik/annotation/Throws;",yh=y.from([0]);function bh(t){let e=new Wo,n=Object.assign({},t);return e.addClass(n),e.build()}var Wo=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=wh(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:u,strings:p}=e,f=0,m=0,h=8,g=12,_=20,E=112;f+=E;let S=f,w=p.length*ma;f+=w;let I=f,P=u.length*ha;f+=P;let R=f,k=s.length*ua;f+=k;let N=f,L=o.length*fa;f+=L;let O=f,C=i.length*pa;f+=C;let j=f,$=n.length*da;f+=$;let U=f,D=c.map(A=>{let F=f;return A.offset=F,f+=4+A.items.length*4,F}),G=n.reduce((A,F)=>(F.classData.constructorMethods.forEach(Y=>{let[,te,Q]=Y;(te&Ho)===0&&Q>=0&&(Y.push(f),A.push({offset:f,superConstructor:Q}),f+=gh)}),A),[]);a.forEach(A=>{A.offset=f,f+=16+A.methods.length*8});let ae=r.map(A=>{f=Jo(f,4);let F=f;return A.offset=F,f+=4+2*A.types.length,F}),de=l.map(A=>{f=Jo(f,4);let F=f;return A.offset=F,f+=4+2*A.types.length,F}),me=[],ie=p.map(A=>{let F=f,B=y.from(Ne(A.length)),Y=y.from(A,"utf8"),te=y.concat([B,Y,yh]);return me.push(te),f+=te.length,F}),pe=G.map(A=>{let F=f;return f+=ga.length,F}),se=d.map(A=>{let F=vh(A);return A.offset=f,f+=F.length,F}),ue=n.map((A,F)=>{A.classData.offset=f;let B=Eh(A);return f+=B.length,B}),je=0,Wt=0;f=Jo(f,4);let K=f,Se=r.length+l.length,Ge=4+(o.length>0?1:0)+2+c.length+G.length+a.length+(Se>0?1:0)+1+pe.length+d.length+n.length+1,lt=4+Ge*_a;f+=lt;let nt=f-U,It=f,x=y.alloc(It);x.write(`dex
035`),x.writeUInt32LE(It,32),x.writeUInt32LE(E,36),x.writeUInt32LE(Yp,40),x.writeUInt32LE(je,44),x.writeUInt32LE(Wt,48),x.writeUInt32LE(K,52),x.writeUInt32LE(p.length,56),x.writeUInt32LE(S,60),x.writeUInt32LE(u.length,64),x.writeUInt32LE(I,68),x.writeUInt32LE(s.length,72),x.writeUInt32LE(R,76),x.writeUInt32LE(o.length,80),x.writeUInt32LE(o.length>0?N:0,84),x.writeUInt32LE(i.length,88),x.writeUInt32LE(O,92),x.writeUInt32LE(n.length,96),x.writeUInt32LE(j,100),x.writeUInt32LE(nt,104),x.writeUInt32LE(U,108),ie.forEach((A,F)=>{x.writeUInt32LE(A,S+F*ma)}),u.forEach((A,F)=>{x.writeUInt32LE(A,I+F*ha)}),s.forEach((A,F)=>{let[B,Y,te]=A,Q=R+F*ua;x.writeUInt32LE(B,Q),x.writeUInt32LE(Y,Q+4),x.writeUInt32LE(te!==null?te.offset:0,Q+8)}),o.forEach((A,F)=>{let[B,Y,te]=A,Q=N+F*fa;x.writeUInt16LE(B,Q),x.writeUInt16LE(Y,Q+2),x.writeUInt32LE(te,Q+4)}),i.forEach((A,F)=>{let[B,Y,te]=A,Q=O+F*pa;x.writeUInt16LE(B,Q),x.writeUInt16LE(Y,Q+2),x.writeUInt32LE(te,Q+4)}),n.forEach((A,F)=>{let{interfaces:B,annotationsDirectory:Y}=A,te=B!==null?B.offset:0,Q=Y!==null?Y.offset:0,Zt=0,Ce=j+F*da;x.writeUInt32LE(A.index,Ce),x.writeUInt32LE(A.accessFlags,Ce+4),x.writeUInt32LE(A.superClassIndex,Ce+8),x.writeUInt32LE(te,Ce+12),x.writeUInt32LE(A.sourceFileIndex,Ce+16),x.writeUInt32LE(Q,Ce+20),x.writeUInt32LE(A.classData.offset,Ce+24),x.writeUInt32LE(Zt,Ce+28)}),c.forEach((A,F)=>{let{items:B}=A,Y=D[F];x.writeUInt32LE(B.length,Y),B.forEach((te,Q)=>{x.writeUInt32LE(te.offset,Y+4+Q*4)})}),G.forEach((A,F)=>{let{offset:B,superConstructor:Y}=A,te=1,Q=1,Zt=1,Ce=0,An=4;x.writeUInt16LE(te,B),x.writeUInt16LE(Q,B+2),x.writeUInt16LE(Zt,B+4),x.writeUInt16LE(Ce,B+6),x.writeUInt32LE(pe[F],B+8),x.writeUInt32LE(An,B+12),x.writeUInt16LE(4208,B+16),x.writeUInt16LE(Y,B+18),x.writeUInt16LE(0,B+20),x.writeUInt16LE(14,B+22)}),a.forEach(A=>{let F=A.offset,B=0,Y=0,te=A.methods.length,Q=0;x.writeUInt32LE(B,F),x.writeUInt32LE(Y,F+4),x.writeUInt32LE(te,F+8),x.writeUInt32LE(Q,F+12),A.methods.forEach((Zt,Ce)=>{let An=F+16+Ce*8,[ql,Yl]=Zt;x.writeUInt32LE(ql,An),x.writeUInt32LE(Yl.offset,An+4)})}),r.forEach((A,F)=>{let B=ae[F];x.writeUInt32LE(A.types.length,B),A.types.forEach((Y,te)=>{x.writeUInt16LE(Y,B+4+te*2)})}),l.forEach((A,F)=>{let B=de[F];x.writeUInt32LE(A.types.length,B),A.types.forEach((Y,te)=>{x.writeUInt16LE(Y,B+4+te*2)})}),me.forEach((A,F)=>{A.copy(x,ie[F])}),pe.forEach(A=>{ga.copy(x,A)}),se.forEach((A,F)=>{A.copy(x,d[F].offset)}),ue.forEach((A,F)=>{A.copy(x,n[F].classData.offset)}),x.writeUInt32LE(Ge,K);let _e=[[Qp,1,m],[Xp,p.length,S],[eh,u.length,I],[th,s.length,R]];o.length>0&&_e.push([nh,o.length,N]),_e.push([rh,i.length,O]),_e.push([oh,n.length,j]),c.forEach((A,F)=>{_e.push([ah,A.items.length,D[F]])}),G.forEach(A=>{_e.push([ch,1,A.offset])}),a.forEach(A=>{_e.push([ph,1,A.offset])}),Se>0&&_e.push([sh,Se,ae.concat(de)[0]]),_e.push([dh,p.length,ie[0]]),pe.forEach(A=>{_e.push([uh,1,A])}),d.forEach(A=>{_e.push([fh,1,A.offset])}),n.forEach(A=>{_e.push([lh,1,A.classData.offset])}),_e.push([ih,1,K]),_e.forEach((A,F)=>{let[B,Y,te]=A,Q=K+4+F*_a;x.writeUInt16LE(B,Q),x.writeUInt32LE(Y,Q+4),x.writeUInt32LE(te,Q+8)});let ts=new Checksum("sha1");return ts.update(x.slice(g+_)),y.from(ts.getDigest()).copy(x,g),x.writeUInt32LE(xh(x,g),h),x}};function Eh(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(Ne(e.length)).concat(Ne(n.length)).concat(Ne(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ne(s)).concat(Ne(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ne(s)).concat(Ne(l)).concat(Ne(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ne(s)).concat(Ne(l)).concat([0]),[])))}function vh(t){let{thrownTypes:e}=t;return y.from([_h].concat(Ne(t.type)).concat([1]).concat(Ne(t.value)).concat([mh,e.length]).concat(e.reduce((n,r)=>(n.push(hh,r),n),[])))}function wh(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(C=>{let{name:j,superClass:$,sourceFileName:U}=C;e.add("this"),e.add(j),n.add(j),e.add($),n.add($),e.add(U),C.interfaces.forEach(D=>{e.add(D),n.add(D)}),C.fields.forEach(D=>{let[G,ae]=D;e.add(G),e.add(ae),n.add(ae),o.push([C.name,ae,G])}),C.methods.some(([D])=>D==="<init>")||(C.methods.unshift(["<init>","V",[]]),l.add(j)),C.methods.forEach(D=>{let[G,ae,de,me=[],ie]=D;e.add(G);let pe=c(ae,de),se=null;if(me.length>0){let ue=me.slice();ue.sort(),se=ue.join("|");let je=s[se];je===void 0&&(je={id:se,types:ue},s[se]=je),e.add(Go),n.add(Go),me.forEach(Wt=>{e.add(Wt),n.add(Wt)}),e.add("value")}if(i.push([C.name,pe,G,se,ie]),G==="<init>"){a.add(j+"|"+pe);let ue=$+"|"+pe;l.has(j)&&!a.has(ue)&&(i.push([$,pe,G,null,0]),a.add(ue))}})});function c(C,j){let $=[C].concat(j),U=$.join("|");if(r[U]!==void 0)return U;e.add(C),n.add(C),j.forEach(G=>{e.add(G),n.add(G)});let D=$.map(Ih).join("");return e.add(D),r[U]=[U,D,C,j],U}let d=Array.from(e);d.sort();let u=d.reduce((C,j,$)=>(C[j]=$,C),{}),p=Array.from(n).map(C=>u[C]);p.sort(ya);let f=p.reduce((C,j,$)=>(C[d[j]]=$,C),{}),m=Object.keys(r).map(C=>r[C]);m.sort(Th);let h={},g=m.map(C=>{let[,j,$,U]=C,D;if(U.length>0){let G=U.join("|");D=h[G],D===void 0&&(D={types:U.map(ae=>f[ae]),offset:-1},h[G]=D)}else D=null;return[u[j],f[$],D]}),_=m.reduce((C,j,$)=>{let[U]=j;return C[U]=$,C},{}),E=Object.keys(h).map(C=>h[C]),S=o.map(C=>{let[j,$,U]=C;return[f[j],f[$],u[U]]});S.sort(Nh);let w=i.map(C=>{let[j,$,U,D,G]=C;return[f[j],_[$],u[U],D,G]});w.sort(Ch);let I=Object.keys(s).map(C=>s[C]).map(C=>({id:C.id,type:f[Go],value:u.value,thrownTypes:C.types.map(j=>f[j]),offset:-1})),P=I.map(C=>({id:C.id,items:[C],offset:-1})),R=P.reduce((C,j,$)=>(C[j.id]=$,C),{}),k={},N=[],L=t.map(C=>{let j=f[C.name],$=dn,U=f[C.superClass],D,G=C.interfaces.map(K=>f[K]);if(G.length>0){G.sort(ya);let K=G.join("|");D=k[K],D===void 0&&(D={types:G,offset:-1},k[K]=D)}else D=null;let ae=u[C.sourceFileName],de=w.reduce((K,Se,Ge)=>{let[lt,nt,It,x,_e]=Se;return lt===j&&K.push([Ge,It,x,nt,_e]),K},[]),me=null,ie=de.filter(([,,K])=>K!==null).map(([K,,Se])=>[K,P[R[Se]]]);ie.length>0&&(me={methods:ie,offset:-1},N.push(me));let pe=S.reduce((K,Se,Ge)=>{let[lt]=Se;return lt===j&&K.push([Ge>0?1:0,dn]),K},[]),se=u["<init>"],ue=de.filter(([,K])=>K===se).map(([K,,,Se])=>{if(l.has(C.name)){let Ge=-1,lt=w.length;for(let nt=0;nt!==lt;nt++){let[It,x,_e]=w[nt];if(It===U&&_e===se&&x===Se){Ge=nt;break}}return[K,dn|ca,Ge]}else return[K,dn|ca|Ho,-1]}),je=Sh(de.filter(([,K])=>K!==se).map(([K,,,,Se])=>[K,Se|dn|Ho]));return{index:j,accessFlags:$,superClassIndex:U,interfaces:D,sourceFileIndex:ae,annotationsDirectory:me,classData:{instanceFields:pe,constructorMethods:ue,virtualMethods:je,offset:-1}}}),O=Object.keys(k).map(C=>k[C]);return{classes:L,interfaces:O,fields:S,methods:w,protos:g,parameters:E,annotationDirectories:N,annotationSets:P,throwsAnnotations:I,types:p,strings:d}}function Sh(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function ya(t,e){return t-e}function Th(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Nh(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Ch(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Ih(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ne(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Jo(t,e){let n=t%e;return n===0?t:t+e-n}function xh(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var ba=bh;var Ah=1,Zo=null,Ea=null;function va(t){Zo=t}function Ko(t,e,n){let r=Ot(t);return r===null&&(t.indexOf("[")===0?r=qo(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=Mh(t,e,n))),Object.assign({className:t},r)}var wa={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Le,toJni:Le,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Le,toJni:Le,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Le,toJni:Le,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Le,toJni:Le,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Le,toJni:Le,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Le,toJni:Le,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Lh=new Set(Object.values(wa).map(t=>t.name));function Ot(t){let e=wa[t];return e!==void 0?e:null}function Mh(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=kh(n):o=Rh(t,e,n),r[t]=o),o}function kh(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Rh(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:ht(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,u){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),u)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Oh=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Ph("["+e,n),t),{});function Ph(t,e){let n=v.prototype,r=Vh(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return $h(i,e)},fromJni(i,s,l){return Fh(i,o,s,l)},toJni(i,s){return Dh(i,o,s)}}}function qo(t,e,n){let r=Oh[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Ko(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Lh.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(u){return i.isCompatible(u)})},fromJni(d,u,p){if(d.isNull())return null;let f=[],m=u.getArrayLength(d);for(let h=0;h!==m;h++){let g=u.getObjectArrayElement(d,h);try{f.push(i.fromJni(g,u))}finally{u.deleteLocalRef(g)}}try{f.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),f.$w=n.cast(d,n.use(c),p)}return f.$dispose=jh,f},toJni(d,u){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let f=d.length,h=n.use(o).$borrowClassHandle(u);try{let g=u.newObjectArray(f,h.value,NULL);u.throwIfExceptionPending();for(let _=0;_!==f;_++){let E=i.toJni(d[_],u);try{u.setObjectArrayElement(g,_,E)}finally{i.type==="pointer"&&u.getObjectRefType(E)===Ah&&u.deleteLocalRef(E)}u.throwIfExceptionPending()}return g}finally{h.unref(u)}}}}function jh(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Fh(t,e,n,r){if(t.isNull())return null;let o=Ot(e.typeName),i=n.getArrayLength(t);return new Yn(t,e,o,i,n,r)}function Dh(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=Ot(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let u=0;u!==o;u++)a(d.add(u*l),c(t[u]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function $h(t,e){if(t===null)return!0;if(t instanceof Yn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=Ot(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Yn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Ea)}Ea={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Yn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Yn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Zo.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Zo.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function ht(t){return"L"+t.replace(/\./g,"/")+";"}function Vh(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Le(t){return t}var Uh=4,{ensureClassInitialized:Sa,makeMethodMangler:Aa}=Kn,Bh=8,Xo=1,fn=2,Ze=3,Yo=1,ei=2,Qn=1,La=2,Ta=Symbol("PENDING_USE"),Na="/data/local/tmp",{getCurrentThreadId:er,pointerSize:un}=Process,be={state:"empty",factories:[],loaders:null,Integer:null},W=null,re=null,Ma=null,ka=null,Ra=null,Oa=null,Pa=null,Ca=null,Qo=null,jt=new Map,ot=class t{static _initialize(e,n){W=e,re=n,Ma=n.flavor==="art",n.flavor==="jvm"&&(Sa=na,Aa=oa)}static _disposeAll(e){be.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=lm(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,ri(i,e),i}constructor(){this.cacheDir=Na,this.codeCacheDir=Na+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new cn(10,Gh),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],be.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Oo(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&be.state==="ready"&&this===be.factories[0]&&ri(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=W.getEnv(),{_loader:s}=this,l=s!==null?Hh(e,s,i):Jh(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Ta;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Ta),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=zh(),i=Object.create(ii.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Sa(r,a),i.$l=pt.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=W.getEnv();return e.$clone(n)}cast(e,n,r){let o=W.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Qn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Qn,r,!1);return i.$r=Script.bindWeak(i,W.makeHandleDestructor(e)),i}array(e,n){let r=W.getEnv(),o=Ot(e);o!==null&&(e=o.name);let i=qo("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=W.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],u=[],p={name:ht(l),sourceFileName:dm(l),superClass:ht(c.$n),interfaces:a.map(N=>ht(N.$n)),fields:d,methods:u},f=a.slice();a.forEach(N=>{Array.prototype.slice.call(N.class.getInterfaces()).forEach(L=>{let O=this.cast(L,o).getCanonicalName();f.push(this.use(O))})});let m=e.fields||{};Object.getOwnPropertyNames(m).forEach(N=>{let L=this._getType(m[N]);d.push([N,L.name])});let h={},g={};f.forEach(N=>{let L=N.$borrowClassHandle(n);r.push(L);let O=L.value;N.$ownMembers.filter(C=>N[C].overloads!==void 0).forEach(C=>{let j=N[C],$=j.overloads,U=$.map(D=>Ia(C,D.returnType,D.argumentTypes));h[C]=[j,U,O],$.forEach((D,G)=>{let ae=U[G];g[ae]=[D,O]})})});let _=e.methods||{},S=Object.keys(_).reduce((N,L)=>{let O=_[L],C=L==="$init"?"<init>":L;return O instanceof Array?N.push(...O.map(j=>[C,j])):N.push([C,O]),N},[]),w=[];S.forEach(([N,L])=>{let O=Ze,C,j,$=[],U;if(typeof L=="function"){let de=h[N];if(de!==void 0&&Array.isArray(de)){let[me,ie,pe]=de;if(ie.length>1)throw new Error(`More than one overload matching '${N}': signature must be specified`);delete g[ie[0]];let se=me.overloads[0];O=se.type,C=se.returnType,j=se.argumentTypes,U=L;let ue=n.toReflectedMethod(pe,se.handle,0),je=s(n.handle,ue,i.getGenericExceptionTypes);$=oi(n,je).map(ht),n.deleteLocalRef(je),n.deleteLocalRef(ue)}else C=this._getType("void"),j=[],U=L}else{if(L.isStatic&&(O=fn),C=this._getType(L.returnType||"void"),j=(L.argumentTypes||[]).map(ie=>this._getType(ie)),U=L.implementation,typeof U!="function")throw new Error("Expected a function implementation for method: "+N);let de=Ia(N,C,j),me=g[de];if(me!==void 0){let[ie,pe]=me;delete g[de],O=ie.type,C=ie.returnType,j=ie.argumentTypes;let se=n.toReflectedMethod(pe,ie.handle,0),ue=s(n.handle,se,i.getGenericExceptionTypes);$=oi(n,ue).map(ht),n.deleteLocalRef(ue),n.deleteLocalRef(se)}}let D=C.name,G=j.map(de=>de.name),ae="("+G.join("")+")"+D;u.push([N,D,G,$,O===fn?Bh:0]),w.push([N,ae,O,C,j,U])});let I=Object.keys(g);if(I.length>0)throw new Error("Missing implementation for: "+I.join(", "));let P=Xn.fromBuffer(ba(p),this);try{P.load()}finally{P.file.delete()}let R=this.use(e.name),k=S.length;if(k>0){let N=3*un,L=Memory.alloc(k*N),O=[],C=[];w.forEach(([U,D,G,ae,de,me],ie)=>{let pe=Memory.allocUtf8String(U),se=Memory.allocUtf8String(D),ue=ja(U,R,G,ae,de,me);L.add(ie*N).writePointer(pe),L.add(ie*N+un).writePointer(se),L.add(ie*N+2*un).writePointer(ue),C.push(pe,se),O.push(ue)});let j=R.$borrowClassHandle(n);r.push(j);let $=j.value;n.registerNatives($,L,k),n.throwIfExceptionPending(),R.$nativeMethods=O}return R}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=W.getEnv(),{flavor:o}=re;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=re["art::gc::Heap::VisitObjects"]===void 0;if(i&&re["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);xe(W,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=re,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((_,E,S,w)=>(S.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let u=Memory.alloc(8);u.writeS64(c);let p=Memory.alloc(Uh),f=Memory.alloc(un);i.getObjectsWithTags(1,u,p,f,NULL);let m=p.readS32(),h=f.readPointer(),g=[];for(let _=0;_!==m;_++)g.push(h.add(_*un).readPointer());i.deallocate(h);try{for(let _ of g){let E=this.cast(_,o);if(r.onMatch(E)==="stop")break}r.onComplete()}finally{g.forEach(_=>{n.deleteLocalRef(_)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=on.$new(r,W),l,a=i.$borrowClassHandle(n);try{let p=re["art::JavaVMExt::DecodeGlobal"](re.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=rn.$new();re["art::gc::Heap::GetInstances"](re.artHeap,s,l,c,d);let u=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of u){let f=this.cast(p,i);if(o.onMatch(f)==="stop")break}o.onComplete()}finally{u.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=re["art::JavaVMExt::AddGlobalRef"],a=re.vm,c,d=i.$borrowClassHandle(n);try{c=re["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let u=Vo(c,p=>{s.push(l(a,r,p))});re["art::gc::Heap::VisitObjects"](re.artHeap,u,NULL);try{for(let p of s){let f=this.cast(p,i);if(o.onMatch(f)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(re.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let u=Memory.alloc(Process.pageSize);Memory.patchCode(u,16,p=>{let f=new X86Writer(p,{pc:u});f.putMovRegRegOffsetPtr("eax","esp",4),f.putMovRegRegOffsetPtr("edx","esp",8),f.putJmpAddress(a),f.flush()}),d=new NativeFunction(u,"pointer",["pointer","pointer"]),d._thunk=u}return re.addLocalReference=d,W.perform(u=>{i(this,u)}),"stop"},onError(a){},onComplete(){re.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=Kn,c=l.handle.add(a).readPointer(),d,u=o.$borrowClassHandle(l);try{d=re.dvmDecodeIndirectRef(c,u.value)}finally{u.unref(l)}let p=d.toMatchPattern(),f=re.dvmHeapSourceGetBase(),h=re.dvmHeapSourceGetLimit().sub(f).toInt32();Memory.scan(f,h,p,{onMatch:(g,_)=>{re.dvmIsValidObject(g)&&W.perform(E=>{let S=E.handle.add(a).readPointer(),w,I=re.addLocalReference(S,g);try{w=s.cast(I,o)}finally{E.deleteLocalRef(I)}if(r.onMatch(w)==="stop")return"stop"})},onError(g){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Xn(e,null,this)}_getType(e,n=!0){return Ko(e,n,this)}};function zh(){return function(t,e,n,r){return ii.call(this,t,e,n,r)}}function ii(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,W.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,ka)}ka={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(ii.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=W.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=W.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:W.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=W.getEnv(),e=this.$s.$C;return new e(this.$h,La,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=W.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Wh(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return W.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=W.getEnv(),o=this.$borrowClassHandle(r);try{n=Zh(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new si(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=W.getEnv(),l=this.$borrowClassHandle(s);try{n=Kh(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function si(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}si.prototype.ref=function(){return this.refs++,this};si.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Gh(t,e){t.unref(e)}function Jh(t){let e=t.replace(/\./g,"/");return function(n){let r=er();Da(r);try{return n.findClass(e)}finally{$a(r)}}}function Hh(t,e,n){return Qo===null&&(Ca=n.vaMethod("pointer",["pointer"]),Qo=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=er();Da(i);try{let s=Ca(r.handle,e.$h,Qo,o);return r.throwIfExceptionPending(),s}finally{$a(i),r.deleteLocalRef(o)}}}function Wh(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Zh(t,e,n){let{$n:r,$f:o}=e,i=cm(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],u=[],p=o._getType(r,!1),f=o._getType("void",!1),m=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(m);if(h!==0)for(let g=0;g!==h;g++){let _,E,S=n.getObjectArrayElement(m,g);try{_=n.fromReflectedMethod(S),E=a(n.handle,S,l.getGenericParameterTypes)}finally{n.deleteLocalRef(S)}let w;try{w=oi(n,E).map(I=>o._getType(I))}finally{n.deleteLocalRef(E)}d.push(Pt(i,e,Xo,_,p,w,n)),u.push(Pt(i,e,Ze,_,f,w,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let _=n.javaLangObject(),E=n.getMethodId(_,"<init>","()V");d.push(Pt(i,e,Xo,E,p,[],n)),u.push(Pt(i,e,Ze,E,f,[],n))}}finally{n.deleteLocalRef(m)}if(u.length===0)throw new Error("no supported overloads");return{allocAndInit:ti(d),initOnly:ti(u)}}function Kh(t,e,n,r,o){return e.startsWith("m")?qh(t,e,n,r,o):im(t,e,n,r,o)}function qh(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let f=p[0]==="s"?fn:Ze,m=ptr(p.substr(1)),h,g=[],_=o.toReflectedMethod(n,m,f===fn?1:0);try{let E=!!c(o.handle,_,l.isVarArgs),S=a(o.handle,_,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(S))}finally{o.deleteLocalRef(S)}let w=a(o.handle,_,l.getParameterTypes);try{let I=o.getArrayLength(w);for(let P=0;P!==I;P++){let R=o.getObjectArrayElement(w,P),k;try{k=E&&P===I-1?o.getArrayTypeName(R):o.getTypeName(R)}finally{o.deleteLocalRef(R)}let N=i._getType(k);g.push(N)}}finally{o.deleteLocalRef(w)}}catch{return null}finally{o.deleteLocalRef(_)}return Pt(t,r,f,m,h,g,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&nm(d);let u=ti(d);return function(p){return u}}function ti(t){let e=Yh();return Object.setPrototypeOf(e,Ra),e._o=t,e}function Yh(){let t=function(){return t.invoke(this,arguments)};return t}Ra=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}ni(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return mt(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return mt(this),this._o[0].implementation},set(t){mt(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return mt(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return mt(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return mt(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return mt(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Ze&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;ni(this.methodName,this.overloads,"argument types do not match any of:")}}});function Ia(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function mt(t){let e=t._o;e.length>1&&ni(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function ni(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function Pt(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=W.getEnv());let d,u;return n===Ze?(d=s.vaMethod(a,c,l),u=s.nonvirtualVaMethod(a,c,l)):n===fn?(d=s.staticVaMethod(a,c,l),u=d):(d=s.constructor(c,l),u=d),Qh([t,e,n,r,o,i,d,u])}function Qh(t){let e=Xh();return Object.setPrototypeOf(e,Oa),e._p=t,e}function Xh(){let t=function(){return t.invoke(this,arguments)};return t}Oa=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Xo)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(W),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,u=ja(i,s,l,c,d,t,this),p=Aa(a);u._m=p,this._r=u,p.replace(u,l===Ze,d,W,re),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return Pt(...e,null,t)}},invoke:{value(t,e){let n=W.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Ze,c=e.length,d=2+c;n.pushLocalFrame(d);let u=null;try{let p;a?p=t.$getHandle():(u=t.$borrowClassHandle(n),p=u.value);let f,m=t.$t;l===void 0?f=r[3]:(f=l._m.resolveTarget(t,a,n,re),Ma&&l._c.has(er())&&(m=La));let h=[n.handle,p,f];for(let E=0;E!==c;E++)h.push(s[E].toJni(e[E],n));let g;m===Qn?g=r[6]:(g=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let _=g.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(_,n,!0)}finally{u!==null&&u.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function ja(t,e,n,r,o,i,s=null){let l=new Set,a=em([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function em(t){return function(){return tm(arguments,t)}}function tm(t,e){let n=new v(t[0],W),[r,o,i,s,l,a,c,d]=e,u=[],p;if(i===Ze){let h=o.$C;p=new h(t[1],Qn,n,!1)}else p=o;let f=er();n.pushLocalFrame(3);let m=!0;W.link(f,n);try{d.add(f);let h;c===null||!jt.has(f)?h=a:h=c;let g=[],_=t.length-2;for(let w=0;w!==_;w++){let P=l[w].fromJni(t[2+w],n,!1);g.push(P),u.push(P)}let E=h.apply(p,g);if(!s.isCompatible(E))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let S=s.toJni(E,n);return s.type==="pointer"&&(S=n.popLocalFrame(S),m=!1,u.push(E)),S}catch(h){let g=h.$h;return g!==void 0?n.throw(g):Script.nextTick(()=>{throw h}),s.defaultValue}finally{W.unlink(f),m&&n.popLocalFrame(NULL),d.delete(f),u.forEach(h=>{if(h===null)return;let g=h.$dispose;g!==void 0&&g.call(h)})}}function nm(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(rm([e,n]))}function rm(t){let e=om();return Object.setPrototypeOf(e,Pa),e._p=t,e}function om(){return function(){return this}}Pa=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function im(t,e,n,r,o){let i=e[2]==="s"?Yo:ei,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Yo?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let u,p,f=d.type;return i===Yo?(u=o.getStaticField(f),p=o.setStaticField(f)):(u=o.getField(f),p=o.setField(f)),sm([i,d,s,u,p])}function sm(t){return function(e){return new Fa([e].concat(t))}}function Fa(t){this._p=t}Object.defineProperties(Fa.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=W.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===ei){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=W.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===ei){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Xn=class t{static fromBuffer(e,n){let r=xa(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),am(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),W.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=xa(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function xa(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function am(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function lm(){switch(be.state){case"empty":{be.state="pending";let t=be.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");be.loaders=e.$new(),be.Integer=n;let r=t.loader;return r!==null&&ri(t,r),be.state="ready",be}case"pending":do Thread.sleep(.05);while(be.state==="pending");return be;case"ready":return be}}function ri(t,e){let{factories:n,loaders:r,Integer:o}=be,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Da(t){let e=jt.get(t);e===void 0&&(e=0),e++,jt.set(t,e)}function $a(t){let e=jt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?jt.delete(t):jt.set(t,e)}function cm(t){return t.slice(t.lastIndexOf(".")+1)}function oi(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function dm(t){let e=t.split(".");return e[e.length-1]+".java"}var um=4,Va=Process.pointerSize,ai=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=ot,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=ln(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new De(e);return this.vm=n,va(n),ot._initialize(n,e),this.classFactory=new ot,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{ot._disposeAll(n),v.dispose(n)}),Script.nextTick(()=>{De.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return sn()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ye("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(um),l=Memory.alloc(Va);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let u=0;u!==a;u++)d.push(c.add(u*Va).readPointer());o.deallocate(c);try{for(let u of d){let p=i.getClassName(u);e.onMatch(p,u)}e.onComplete()}finally{d.forEach(u=>{i.deleteLocalRef(u)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;xe(n,o,l=>{let a=Mo(c=>{let d=i(s,l,c);try{let u=o.getClassName(d);e.onMatch(u,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;xe(r,i,u=>{let p=ko(f=>(a.push(c(d,u,f)),!0));Lo(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(u=>{let p=n.cast(u,l);e.onMatch(p)})}finally{a.forEach(u=>{i.deleteGlobalRef(u)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),u=a*i;for(let p=0;p<u;p+=i){let m=d.add(p).add(4).readPointer();if(m.isNull()||m.equals(r))continue;let g=m.add(24).readPointer().readUtf8String();if(g.startsWith("L")){let _=g.substring(1,g.length-1).replace(/\//g,".");e.onMatch(_)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return pt.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Ua(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Ua(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(f,m){return i||(i=!0,Ba(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[u])=>u-d).map(([d,u])=>u)[0];c.implementation=function(...d){let u=c.call(this,...d);return!i&&s==="early"&&(i=!0,Ba(e,u),o._performPendingVmOps()),u}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Ro(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Fo(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Do(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return jo(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Ua(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ba(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var li=new ai;Script.bindWeak(li,()=>{li._dispose()});var b=li;var _t=Object.freeze(["metric_power","metric_energy","metric_trip_energy","metric_trip_average_energy","metric_dynamic_range","metric_voltage","metric_trip_distance"]),gt="metric_trip_energy",yt="metric_trip_average_energy",Ft="metric_dynamic_range",fm=Object.freeze({metric_power:"battery",metric_energy:"battery",metric_trip_energy:"trip_efficiency",metric_trip_average_energy:"trip_efficiency",metric_dynamic_range:"trip_efficiency",metric_voltage:"low_voltage",metric_trip_distance:"trip_distance"});function ci(t){return fm[t]||""}var Ke="metric_date_weekday",pm=2,hm=Object.freeze([3,5,10]),di=Object.freeze([..._t,Ke]);function ui(t,e=di){if(typeof t!="string"||t.trim()===""||t.trim()==="off")throw new RangeError("topbar config must be V2 JSON");let n;try{n=JSON.parse(t.trim())}catch{throw new RangeError("invalid V2 JSON")}if(n===null||typeof n!="object"||Array.isArray(n))throw new RangeError("topbar config must be an object");if(Object.keys(n).sort().join(",")!=="hiddenElements,popupAutoCloseSeconds,residentMetrics,schemaVersion,showDateWeekday")throw new RangeError("unknown topbar config field");if(n.schemaVersion!==pm||!Array.isArray(n.residentMetrics)||n.residentMetrics.length<1||n.residentMetrics.length>3||!Array.isArray(n.hiddenElements)||typeof n.showDateWeekday!="boolean"||typeof n.popupAutoCloseSeconds!="number"||!hm.includes(n.popupAutoCloseSeconds))throw new RangeError("invalid topbar config value");let o=new Set(n.residentMetrics);if(o.size!==n.residentMetrics.length||n.residentMetrics.some(c=>!_t.includes(c)))throw new RangeError("invalid resident metric");let i=new Set(e.filter(c=>!_t.includes(c)&&c!==Ke)),s=new Set(n.hiddenElements);if(s.size!==n.hiddenElements.length||n.hiddenElements.some(c=>!i.has(c)))throw new RangeError("invalid hidden element");let l=_t.filter(c=>o.has(c)),a=e.filter(c=>s.has(c));return Object.freeze({schemaVersion:2,residentMetrics:l,popupAutoCloseSeconds:n.popupAutoCloseSeconds,showDateWeekday:n.showDateWeekday,hiddenElements:a})}function mm(t,e){if(!Array.isArray(e))throw new TypeError("allowedTokens must be an array");let n=ui(JSON.stringify(t),e);return JSON.stringify(n)}function fi(t){let e=String(t),n=2166136261;for(let r=0;r<e.length;r+=1)n^=e.charCodeAt(r),n=Math.imul(n,16777619);return(n>>>0).toString(16).padStart(8,"0")}function za(t,e){return fi(mm(t,e))}var _m=Object.freeze(["\u661F\u671F\u65E5","\u661F\u671F\u4E00","\u661F\u671F\u4E8C","\u661F\u671F\u4E09","\u661F\u671F\u56DB","\u661F\u671F\u4E94","\u661F\u671F\u516D"]);function Ga(t,e,n){let r=_m[Number(n)-1];if(!r)throw new RangeError(`invalid dayOfWeek: ${n}`);return`${Number(t)} \u6708 ${Number(e)} \u65E5 ${r}`}function tr(t,e){if(!Array.isArray(t))throw new TypeError("selectedTokens must be an array");let n=new Set(t);if(n.size!==t.length||t.some(o=>typeof o!="string"||!e.includes(o)))throw new RangeError("invalid selected topbar token");let r=0;return e.forEach((o,i)=>{n.has(o)&&(r+=2**i)}),r.toString(16)}var bt=Object.freeze({NORMAL:"normal",AVOIDED:"avoided",NO_SPACE:"no_space"}),Me=Object.freeze({ANCHOR:"anchor",OCCUPIED:"occupied",HIDDEN_SLOT:"hidden_slot",EMPTY:"empty"});function Dt(){return{status:bt.NO_SPACE,left:null}}function gm(t){return t!==null&&typeof t=="object"&&Ve(t.left)&&Ve(t.top)&&Ve(t.right)&&Ve(t.bottom)&&t.right>t.left&&t.bottom>t.top}function Ve(t){return typeof t=="number"&&Number.isFinite(t)}function ym(t,e){return t.top<e.bottom&&t.bottom>e.top}function bm(t,e){return t.left<e.right&&t.right>e.left}function Em(t){let e=[];for(let n of t.sort((r,o)=>r.left-o.left)){let r=e[e.length-1];if(r===void 0||n.left>r.right){e.push({...n});continue}r.right=Math.max(r.right,n.right)}return e}function vm({preferredLeft:t,timeRightBoundary:e,bluetoothRightBoundary:n,metricsWidth:r,metricsTop:o,metricsHeight:i,occupiedRects:s=[],leftBoundary:l=0,safeGap:a=8}={}){if(![t,e,n,r,o,i,l,a].every(Ve)||r<=0||i<=0||a<0||!Array.isArray(s))return Dt();let d=o+i,u=t+r,p=Math.min(e,n),f=Math.min(u,p);if(f<=l)return Dt();let m={left:t,right:u,top:o,bottom:d},h=[];for(let w of s){if(w===null||typeof w!="object"||!Ve(w.left)||!Ve(w.top)||!Ve(w.right)||!Ve(w.bottom)||w.right<=w.left||w.bottom<=w.top)return Dt();let I={left:w.left-a,right:w.right+a,top:w.top-a,bottom:w.bottom+a};!ym(m,I)||I.right<=l||I.left>=f||h.push({left:Math.max(l,I.left),right:Math.min(f,I.right)})}let g=Em(h);if(t>=l&&u<=p&&!g.some(w=>bm(m,w)))return{status:bt.NORMAL,left:t};let E=[],S=l;for(let w of g)w.left>S&&E.push({left:S,right:w.left}),S=Math.max(S,w.right);S<f&&E.push({left:S,right:f});for(let w=E.length-1;w>=0;w-=1){let I=E[w],P=Math.min(I.right-r,t);if(P>=I.left&&P>=l)return{status:bt.AVOIDED,left:P}}return Dt()}function Ja({displayWidth:t,preferredLeft:e,metricsWidth:n,metricsTop:r,metricsHeight:o,nodes:i=[],leftBoundary:s=0,safeGap:l=8,anchorGap:a=0}={}){if(![t,e,n,r,o,s,l,a].every(Ve)||t<=0||a<0||!Array.isArray(i))return{...Dt(),rightBoundary:null,anchorCount:0,occupiedRects:[]};let d=[];for(let h of i){if(h===null||typeof h!="object"||!gm(h.rect))return{...Dt(),rightBoundary:null,anchorCount:0,occupiedRects:[]};d.push(h)}let u=d.filter(h=>h.kind===Me.ANCHOR),p=u.length===0?t:Math.min(...u.map(h=>h.rect.left))-a,f=d.filter(h=>h.kind===Me.OCCUPIED).map(h=>h.rect);return{...vm({preferredLeft:e,timeRightBoundary:t,bluetoothRightBoundary:p,metricsWidth:n,metricsTop:r,metricsHeight:o,occupiedRects:f,leftBoundary:s,safeGap:l}),rightBoundary:p,anchorCount:u.length,occupiedRects:f}}function Ha({enabledTokens:t=[],renderedSelection:e="",containerAttached:n=!1,compact:r=!1,currentCompact:o=!1}={}){return!Array.isArray(t)||!n||e!==t.join(",")?!0:r!==o}var wm=Object.freeze(["dateWeekdaySelected","compact","text","textWidth","containerWidth","maxLines","singleLine","gravity","width","paddingLeft","paddingTop","paddingRight","paddingBottom"]);function pi(t,e){if(e==null)return!1;for(let n of wm)if(t[n]!==e[n])return!1;return!0}var qe=Object.freeze({NORMAL:"layout_n",AVOIDED:"layout_a",NO_SPACE:"layout_h"});function nr({lifecycleHookInstalled:t=!1,carDispatchHookInstalled:e=!1,layoutMethod:n=qe.NORMAL,privacyHookInstalled:r=!1,registerListenersHookInstalled:o=!1,voltageEventRegistered:i=!1,powerTickerInstalled:s=!1,energyTickerInstalled:l=!1}={}){let a=["profile"];return t&&a.push("life"),e&&a.push("car_evt"),a.push("hide","volt","power","energy",n),r&&a.push("privacy"),o&&a.push("car_reg"),i&&a.push("evt"),s&&a.push("tick300"),l&&a.push("tick10s"),a.join(",")}function Wa({dateWeekdaySelected:t=!1,writeDepth:e=0,boundViewKey:n="",activeViewKey:r="",currentText:o="",desiredText:i=""}={}){return!t||e>0||!n||n!==r||!i?!1:o!==i}var Sm="android.intent.action.SCREEN_ON",Tm="android.intent.action.USER_PRESENT";function Nm(t){return Number.isFinite(t)&&t>0&&t<8191}function Za(t,e){return Nm(t)||e===1}function Ka(t,e,n,r,o,i){if(typeof i!="boolean")return{charging:t===!0,energyStartOdometer:e,tripStartEnergy:n,event:"unknown",persist:!1};let l=t===!0!==i;return!i&&!l?{charging:!1,energyStartOdometer:e,tripStartEnergy:n,event:"none",persist:!1}:{charging:i,energyStartOdometer:Number.isFinite(r)&&r>=0?r:e,tripStartEnergy:Number.isFinite(o)&&o>=0?o:n,event:l?i?"started":"ended":"active",persist:l}}function qa(t=[]){let e=[Sm,Tm,...t].map(n=>String(n||"").trim()).filter(n=>n.length>0);return Array.from(new Set(e))}function hi(t,e){return String(t||"").length>0&&String(t)!==String(e||"")}function Ya(t,e,n,r=t){let o=Number.isFinite(t)&&t>=0,i=Number.isFinite(e)&&e>=0&&Number.isFinite(n)&&n>=0;if(!o||!i)return{distanceKm:o?t:Number.NaN,energyKwh:Number.NaN,averageKwhPer100Km:Number.NaN,dynamicRangeKm:Number.NaN};let s=Math.max(0,e-n),l=Number.isFinite(r)&&r>=3&&s>0?s/r*100:Number.NaN,a=Number.isFinite(l)&&l>0?Math.round(n/l*100):Number.NaN,c=Number.isFinite(a)&&a>0&&a<=999?a:Number.NaN;return{distanceKm:t,energyKwh:s,averageKwhPer100Km:l,dynamicRangeKm:c}}var wt="metric_trip_distance",wi=5*60*1e3,Cm=10*1e3,Si=500,Im=.1,xm="lingfans_topbar_trip",pn=3,Xa="state_version",el="trip_valid",yi="trip_start_odometer",bi="trip_start_energy",Ei="energy_start_odometer",tl="charging",nl="trip_date_key",rl="trip_start_wall_ms",ol="last_wake_elapsed",rr=null,mi=null,hn=0,mn=0,_i=0;function ce(t){console.log(`[LINGFANS_TOPBAR_TRIP] ${t}`);try{b.use("android.util.Log").i("LingFansTopbarTrip",t)}catch{}}function Et(t){try{return t==null?"":String(t)}catch{return""}}function or(){if(rr===null&&(rr=b.use("android.app.ActivityThread").currentApplication()),rr===null)throw new Error("app_context_missing");return rr}function il(){if(mi===null){let t=b.use("java.lang.String");mi=or().getSharedPreferences.overload("java.lang.String","int").call(or(),t.$new(xm),0)}return mi}function Ti(){return Number(b.use("android.os.SystemClock").elapsedRealtime())}function gn(){return Number(b.use("android.os.SystemClock").uptimeMillis())}function vi(){return Number(b.use("java.lang.System").currentTimeMillis())}function Ni(){let t=b.use("java.util.Calendar"),e=t.getInstance();return`${Number(e.get(t.YEAR.value))}-${Number(e.get(t.DAY_OF_YEAR.value))}`}function it(t){return Number.isFinite(t)&&t>=Im}function _n(t){return Number.isFinite(t)&&t>=0}function gi(){return{tripValid:!1,tripStartOdometer:Number.NaN,tripStartEnergy:Number.NaN,energyStartOdometer:Number.NaN,charging:!1,tripDateKey:"",tripStartWallMs:0,lastWakeElapsed:0}}function vt(t){try{let e=il().edit();e.putInt(Xa,pn),e.putBoolean(el,t.tripValid),Number.isFinite(t.tripStartOdometer)?e.putFloat(yi,t.tripStartOdometer):e.remove(yi),Number.isFinite(t.tripStartEnergy)?e.putFloat(bi,t.tripStartEnergy):e.remove(bi),Number.isFinite(t.energyStartOdometer)?e.putFloat(Ei,t.energyStartOdometer):e.remove(Ei),e.putBoolean(tl,t.charging===!0),e.putString(nl,t.tripDateKey),e.putLong(rl,t.tripStartWallMs),e.putLong(ol,t.lastWakeElapsed),e.commit()}catch(e){ce(`commit_failed error=${Et(e)}`)}}function sl(){try{let t=il(),e=Number(t.getInt(Xa,0));if(e!==2&&e!==pn){let r=gi();return r.lastWakeElapsed=0,vt(r),r}let n=gi();return n.tripValid=t.getBoolean(el,!1),n.tripStartOdometer=Number(t.getFloat(yi,Number.NaN)),n.tripStartEnergy=Number(t.getFloat(bi,Number.NaN)),n.energyStartOdometer=e===pn?Number(t.getFloat(Ei,Number.NaN)):n.tripStartOdometer,n.charging=e===pn&&t.getBoolean(tl,!1),n.tripDateKey=Et(t.getString(nl,"")),n.tripStartWallMs=Number(t.getLong(rl,0)),n.lastWakeElapsed=Number(t.getLong(ol,0)),e===2&&(vt(n),ce(`state_migrated from=2 to=${pn}`)),n}catch(t){return ce(`load_failed error=${Et(t)}`),gi()}}function ir(t,e){t.tripValid=!1,t.tripStartOdometer=Number.NaN,t.tripStartEnergy=Number.NaN,t.energyStartOdometer=Number.NaN,t.charging=!1,t.tripDateKey="",t.tripStartWallMs=0,t.lastWakeElapsed=e,hn=e,mn=gn(),vt(t),ce(`trip_rotation pending=true elapsed=${e}`)}function sr(t,e,n,r,o){t.tripValid=!0,t.tripStartOdometer=e,t.tripStartEnergy=_n(n)?n:Number.NaN,t.energyStartOdometer=e,t.charging=!1,t.tripDateKey=Ni(),t.tripStartWallMs=o,t.lastWakeElapsed=r,hn=r,mn=gn(),vt(t),ce(`trip_started odometer=${e.toFixed(1)} energy=${_n(n)?n.toFixed(1):"na"} date=${t.tripDateKey} elapsed=${r}`)}function Am(t,e,n,r,o,i){if(t.lastWakeElapsed<=0||r<t.lastWakeElapsed||r-t.lastWakeElapsed>=wi?ir(t,r):t.lastWakeElapsed!==r&&(t.lastWakeElapsed=r,vt(t)),!t.tripValid)return it(e)?(sr(t,e,n,r,i),!0):!1;if(!it(e))return!1;let l=e-t.tripStartOdometer;return l<0||l>Si?(ce(`odometer_jump_rejected delta=${l.toFixed(1)} start=${t.tripStartOdometer.toFixed(1)} now=${e.toFixed(1)}`),sr(t,e,n,r,i),!0):!1}function al(t){let e=Ti(),n=gn(),r=t.lastWakeElapsed<=0||e<t.lastWakeElapsed||e-t.lastWakeElapsed>=wi,o=t.tripValid&&hi(t.tripDateKey,Ni());(r||o)&&(o&&ce(`date_boundary previous=${t.tripDateKey}`),ir(t,e)),hn=e,mn=n}function Ci(t,e,n=Number.NaN){let r=Ti(),o=gn(),i=r-hn-(o-mn);hn=r,mn=o,i>=wi&&(ce(`deep_sleep_detected sleepGapMs=${Math.round(i)}`),ir(t,r));let s=Ni();if(t.tripValid&&hi(t.tripDateKey,s)&&(ce(`date_boundary previous=${t.tripDateKey} current=${s}`),ir(t,r)),!t.tripValid)return it(e)?(sr(t,e,n,r,vi()),!0):(ce(`odometer_invalid value=${Number.isFinite(e)?e:"na"}`),!1);if(!it(e))return ce(`odometer_invalid value=${Number.isFinite(e)?e:"na"}`),!1;let l=e-t.tripStartOdometer;return l<0||l>Si?(ce(`odometer_jump_rejected delta=${l.toFixed(1)} start=${t.tripStartOdometer.toFixed(1)} now=${e.toFixed(1)}`),sr(t,e,n,r,vi()),!0):(!_n(t.tripStartEnergy)&&_n(n)&&(t.tripStartEnergy=n,t.energyStartOdometer=e,vt(t),ce(`trip_energy_started odometer=${e.toFixed(1)} energy=${n.toFixed(1)}`)),!1)}function ll(t,e,n,r){if(!t.tripValid)return"none";let o=Ka(t.charging,t.energyStartOdometer,t.tripStartEnergy,e,n,r);return t.charging=o.charging,t.energyStartOdometer=o.energyStartOdometer,t.tripStartEnergy=o.tripStartEnergy,o.persist&&vt(t),(o.event==="started"||o.event==="ended")&&ce(`charging_${o.event} odometer=${it(e)?e.toFixed(1):"na"} energy=${_n(n)?n.toFixed(1):"na"}`),o.event}function Qa(t){let e=Ti();_i>0&&e-_i<Cm||(_i=e,Am(t,Number.NaN,Number.NaN,e,gn(),vi()))}function cl(t,e){try{let n=or(),r=b.use("android.content.IntentFilter"),i=b.registerClass({name:`com.lingfans.systemui.TopbarTripWakeReceiver_${Process.id}_${Date.now()}`,superClass:b.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(c,d){let u=d===null?"":Et(d.getAction());ce(`wakeup_broadcast action=${u||"unknown"}`),Qa(t)}}}}).$new(),s=r.$new(),l=qa(e);for(let c of l)s.addAction(c);Number(b.use("android.os.Build$VERSION").SDK_INT.value)>=33?n.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(n,i,s,2):n.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(n,i,s),globalThis.__lingfansTopbarTripWakeReceiver=i,ce(`wakeup_broadcast_receiver_registered actions=${l.join("|")}`)}catch(n){ce(`wakeup_broadcast_receiver_register_failed error=${Et(n)}`)}try{let n=or(),r=b.use("java.lang.String"),o=b.use("android.hardware.display.DisplayManager"),i=b.use("android.view.Display"),s=b.use("android.os.Handler"),l=b.use("android.os.Looper"),a=b.registerClass({name:`com.lingfans.systemui.TopbarTripDisplayListener_${Process.id}_${Date.now()}`,implements:[b.use("android.hardware.display.DisplayManager$DisplayListener")],methods:{onDisplayAdded:{returnType:"void",argumentTypes:["int"],implementation(){}},onDisplayRemoved:{returnType:"void",argumentTypes:["int"],implementation(){}},onDisplayChanged:{returnType:"void",argumentTypes:["int"],implementation(u){try{let f=b.cast(n.getSystemService(r.$new("display")),o).getDisplay(Number(u));if(f===null)return;Number(f.getState())===i.STATE_ON.value&&Qa(t)}catch(p){ce(`display_listener_error error=${Et(p)}`)}}}}}),c=b.retain(a.$new());b.cast(n.getSystemService(r.$new("display")),o).registerDisplayListener(c,s.$new(l.getMainLooper())),ce("wake_listener_registered")}catch(n){ce(`wake_listener_register_failed error=${Et(n)}`)}}function Lm(t,e){if(!t.tripValid||!it(e))return Number.NaN;let n=e-t.tripStartOdometer;return!Number.isFinite(n)||n<0||n>Si?Number.NaN:n}function Ii(t){return`v=${t.tripValid?1:0},t=${Number.isFinite(t.tripStartOdometer)?t.tripStartOdometer.toFixed(1):"na"},eo=${Number.isFinite(t.energyStartOdometer)?t.energyStartOdometer.toFixed(1):"na"},e=${Number.isFinite(t.tripStartEnergy)?t.tripStartEnergy.toFixed(1):"na"},c=${t.charging?1:0},d=${t.tripDateKey||"na"},w=${t.lastWakeElapsed}`}function dl(t,e,n){Ci(t,e,n);let r=Lm(t,e),o=it(e)&&it(t.energyStartOdometer)?e-t.energyStartOdometer:Number.NaN;return Ya(r,t.tripStartEnergy,n,o)}var Mm="[LINGFANS_SYSTEMUI_TOPBAR_HUAQIN]",Vi="opensource-systemui_topbar_f511s_hook@6d7fb0a537b32304",km="/data/local/tmp/lf_superlingfans_topbar_config",Tr="com.sgmw.statusbar.StatusBarView",Tl="com.sgmw.statusbar.dialog.SystemDialogManager",Ji="lingfans_systemui_topbar_metrics_f511s",Rm="debug.lf.systemui_topbar_state",Om="debug.lf.systemui_topbar_pid",Pm="debug.lf.systemui_topbar_version",jm="debug.lf.systemui_topbar_profile",Fm="debug.lf.systemui_topbar_config",Nl="debug.lf.systemui_topbar_elements",Dm="debug.lf.systemui_topbar_last_error",Ui="debug.lf.systemui_topbar_methods",pr="debug.lf.systemui_topbar_layout",Cl="debug.lf.systemui_topbar_layout_nodes",Il="debug.lf.systemui_topbar_rebuilds",xl="debug.lf.systemui_topbar_apply_count",Bi="debug.lf.systemui_topbar_owner",wn=`${Process.id}:${Date.now()}:${Math.floor(Math.random()*16777216).toString(16)}`,$m=1e4,Vm=5e3,Um=[6e3,14e3],Bm=150,zm=559939672,Gm=559939677,Jm=559939675,Al=559939601,Ll=559939738,Hm=559939646,Wm=557842451,Zm="android.intent.action.ACTION_BOOT_HU",Km="debug.lf.systemui_topbar_trip",qm="debug.lf.systemui_topbar_trip_render",Ym="debug.lf.systemui_topbar_trip_energy",Qm="debug.lf.systemui_topbar_trip_average_energy",Xm="debug.lf.systemui_topbar_dynamic_range",Ml="debug.lf.systemui_topbar_config_hash",ul="com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",Hi=new Map([["com.sgmw.statusbar.time.TimeView","hide_time"],["com.sgmw.statusbar.traffic.TrafficIconView","hide_traffic"],["com.sgmw.statusbar.wifi.WifiIconView","hide_wifi"],["com.sgmw.statusbar.bt.BtIconView","hide_bluetooth"],["com.sgmw.statusbar.message.MessageIconView","hide_message"],["com.sgmw.statusbar.dvr.DvrIconView","hide_dvr"],["com.sgmw.statusbar.usb.UsbIconView","hide_usb"],["com.sgmw.statusbar.mic.MicIconView","hide_microphone"],["com.sgmw.statusbar.location.LocationIconView","hide_location"],["com.sgmw.statusbar.wirelessCharging.WirelessChargingIconView","hide_wireless_charging"],["com.sgmw.statusbar.upload.UploadIconView","hide_upload"],["com.sgmw.statusbar.adas.AdasIconView","hide_adas"]]),Sn=[...di,...Array.from(Hi.values())],fl=Array.from(Hi.values()),pl=JSON.stringify({schemaVersion:2,residentMetrics:["metric_power","metric_energy","metric_voltage"],popupAutoCloseSeconds:5,showDateWeekday:!0,hiddenElements:["hide_message","hide_microphone","hide_location"]}),e_={metric_power:"\u5B9E\u65F6\u529F\u7387",metric_energy:"\u5269\u4F59\u7535\u91CF",[gt]:"\u672C\u6B21\u80FD\u8017",[yt]:"\u767E\u516C\u91CC\u80FD\u8017",[Ft]:"\u52A8\u6001\u7EED\u822A",metric_voltage:"\u5C0F\u7535\u74F6\u7535\u538B",[wt]:"\u672C\u6B21\u884C\u9A76\u91CC\u7A0B"},we=new Set,gr="",xi=new Map,$t=new Set,Ai=new Map,ar=new Map,lr=new Map,bn=[],Vt=qe.NORMAL,yr=0,br=0,Er=0,En=!1,at=new Map,Wi=[],Pe=null,ee=null,Ue=null,Tt="",Oe=null,cr=null,hr=0,oe=null,zt="",Nn=!1,dr=!1,hl="",Li=0,Mi=0,ke=null,Ut=null,mr="",yn="",ur=null,ki=null,Ri=null,Cn="",Zi=new Map,zi=0,Gi=0,ml="",Be=null,Ye=null,Gt="",Oi=null,Re=null,St=null,Pi=null,ji=null,Fi=null,In=null,xn=[],Tn=new Map,Di=null,kl=0,_l=!0,fr=0,_r=null,vr=!1,vn=new Map;function Nr(){try{if(Di===null){let t=b.use("android.view.View"),e=Pe===null?null:b.cast(Pe,t).getContext();if(e===null)return!0;Di=b.cast(e.getSystemService("power"),b.use("android.os.PowerManager"))}return Di.isInteractive()}catch{return!0}}function z(t){console.log(`${Mm} ${t}`)}function V(t){try{return t==null?"":String(t)}catch{return""}}function et(t){try{return V(t.getClass().getName())}catch{return""}}function Qe(t){try{return`${et(t)}#${V(t.hashCode())}`}catch{return et(t)}}function Ki(t,e){if(t===null||e===null)return!1;try{return!!t.equals(e)}catch{return!1}}function q(t,e){return Math.round(e*Number(t.getResources().getDisplayMetrics().density.value))}function Ht(t){return Number(t.getResources().getDisplayMetrics().widthPixels.value)}function Z(t,e){try{b.use("android.os.SystemProperties").set(t,V(e))}catch(n){z(`property_write_failed name=${t} error=${V(n)}`)}}function Rl(t){try{return V(b.use("android.os.SystemProperties").get(t,""))}catch(e){return z(`property_read_failed name=${t} error=${V(e)}`),null}}function t_(){Z(Bi,wn);let t=Rl(Bi);if(t!==null&&t!==wn)throw new Error(`runtime_owner_claim_failed current=${t||"empty"}`);vr=!1,z(`runtime_owner_claimed id=${wn}`)}function tt(){if(vr)return!1;let t=Rl(Bi);return t===null||t===wn}function n_(t){vr||(vr=!0,_r!==null&&(clearInterval(_r),_r=null),b.scheduleOnMainThread(()=>Bt("ownership_lost")),z(`runtime_owner_lost reason=${t} id=${wn}`))}function ze(t,e){if(!tt())return;let n=`${t}
${e}
${gr}`;n!==hl&&(Z(Rm,t),Z(Om,Process.id),Z(Pm,Vi),Z(jm,"HUAQIN"),Z(Fm,tr(Array.from(we),Sn)),Gt&&Z(Ml,Gt),Z(Dm,e),hl=n)}function r_(t){let e=0;for(let n=0;n<fl.length;n+=1)t.has(fl[n])&&(e|=1<<n);Z(Nl,e.toString(16))}function o_(){try{if(Ut===null&&(Ut=b.use("java.io.File").$new(km)),!Ut.exists())return mr="missing",yn=pl,yn;let t=`${V(Ut.lastModified())}:${V(Ut.length())}`;if(t===mr)return yn;let e=b.use("java.io.BufferedReader").$new(b.use("java.io.FileReader").$new(Ut)),n=e.readLine();return e.close(),mr=t,yn=n===null?"":V(n),yn}catch(t){return z(`config_read_failed error=${V(t)}`),gr||pl}}function Cr(){let t=o_().trim(),e="",n=null,r="";try{t==="off"?r=fi("off"):(n=ui(t,Sn),r=za(n,Sn)),Ye=n,Ye!==null&&(e=[...Ye.residentMetrics,...Ye.showDateWeekday?[Ke]:[],...Ye.hiddenElements].join(","))}catch(o){return z(`config_v2_parse_failed error=${V(o)}`),Ye=null,!1}return e===gr&&r===Gt?!1:(Re!==null&&Jt("config_changed"),Gt=r,gr=e,we=new Set(e?e.split(","):[]),z(`config_changed mask=${tr(Array.from(we),Sn)} selected=${e||"none"}`),!0)}function i_(t){Oi===null&&(Oi=b.registerClass({name:`com.lingfans.topbar.HuaqinConfigReceiver${Process.id}`,superClass:b.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(e,n){let r=V(n.getStringExtra("config_hash")).trim();if(/^[0-9a-f]{8}$/.test(r)){if(mr="",Cr(),Z(Ml,Gt),Gt!==r){ze("unavailable","config_hash_mismatch");return}Nt("broadcast")}}}}}).$new(),t.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(t,Oi,b.use("android.content.IntentFilter").$new(ul),2),z(`runtime_receiver_registered action=${ul}`))}function Jt(t){if(St!==null&&(clearTimeout(St),St=null),Re!==null){try{Re.dismiss()}catch{}Re=null}In=null,xn.length=0,Tn.clear(),z(`popup_closed reason=${t}`)}function Ol(t){let e=t>>16&255,n=t>>8&255,r=t&255;return(e*299+n*587+r*114)/1e3>150?3995083044:4009294330}function gl(t,e,n,r){let o=b.use("android.widget.TextView").$new(t);return o.setText(b.use("java.lang.String").$new(e)),o.setTextColor(r),o.setTextSize(n),o.setSingleLine(!0),o.setIncludeFontPadding(!1),xn.push(o),o}function s_(){if(Re===null||In===null||ee===null)return;let t=Number(ee.getCurrentTextColor());for(let n of xn)n.setTextColor(t);let e=b.use("android.graphics.drawable.GradientDrawable").$new();e.setColor(Ol(t)),e.setCornerRadius(q(ee.getContext(),8)),In.setBackground(e),Re.setBackgroundDrawable(e);for(let[n,r]of Tn.entries()){let o="\u6570\u636E\u51C6\u5907\u4E2D";try{o=`${Xi(n)} ${xr(n)}`}catch{}r.setText(b.use("java.lang.String").$new(o))}}function yl(){if(oe===null||Ye===null)return;if(Re!==null){Jt("toggle");return}if(ee===null||!Nr())return;let t=ee.getContext(),e=b.use("android.widget.LinearLayout"),n=b.use("android.widget.LinearLayout$LayoutParams"),r=b.use("android.view.Gravity"),o=e.$new(t);In=o,xn.length=0,Tn.clear(),o.setOrientation(e.VERTICAL.value),o.setPadding(q(t,18),q(t,14),q(t,18),q(t,14));let i=Number(ee.getCurrentTextColor()),s=b.use("android.graphics.drawable.GradientDrawable").$new();s.setColor(Ol(i)),s.setCornerRadius(q(t,8)),o.setBackground(s);let l=_t.filter(m=>!Ye.residentMetrics.includes(m));for(let m=0;m<Math.min(3,Math.ceil(l.length/2));m+=1){let h=e.$new(t);h.setOrientation(e.HORIZONTAL.value);for(let g=0;g<2;g+=1){let _=l[m*2+g],E=e.$new(t);E.setOrientation(e.VERTICAL.value);let S=n.$new(0,-2,1);if(S.setMargins(g===0?0:q(t,10),q(t,6),0,q(t,6)),_){E.addView.overload("android.view.View").call(E,gl(t,e_[_],14,i));let w="\u6570\u636E\u51C6\u5907\u4E2D";try{w=`${Xi(_)} ${xr(_)}`}catch{}let I=gl(t,w,20,i);E.addView.overload("android.view.View").call(E,I),Tn.set(_,I)}h.addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(h,E,S)}o.addView.overload("android.view.View").call(o,h)}let a=Math.min(q(t,520),Ht(t)-q(t,32)),c=b.use("android.widget.PopupWindow").$new(o,a,-2,!1);c.setOutsideTouchable(!0),c.setBackgroundDrawable(s),Fi===null&&(Fi=b.registerClass({name:`com.lingfans.topbar.HuaqinPopupDismiss${Process.id}`,implements:[b.use("android.widget.PopupWindow$OnDismissListener")],methods:{onDismiss(){Re=null,In=null,xn.length=0,Tn.clear(),St!==null&&(clearTimeout(St),St=null)}}}).$new()),c.setOnDismissListener(Fi),Re=c;let d=b.cast(oe,b.use("android.view.View")),u=b.array("int",[0,0]);d.getLocationOnScreen(u);let p=Number(u[0])+Number(d.getWidth()),f=Number(u[1])+Number(d.getHeight());c.showAtLocation.overload("android.view.View","int","int","int").call(c,d,r.TOP.value|r.LEFT.value,Math.max(q(t,16),p-a),f),St=setTimeout(()=>b.perform(()=>b.scheduleOnMainThread(()=>Jt("timeout"))),Ye.popupAutoCloseSeconds*1e3)}function a_(t){Pi===null&&(Pi=b.registerClass({name:`com.lingfans.topbar.HuaqinPopupClick${Process.id}`,implements:[b.use("android.view.View$OnClickListener")],methods:{onClick(){yl()}}}).$new()),ji===null&&(ji=b.registerClass({name:`com.lingfans.topbar.HuaqinPopupTouch${Process.id}`,implements:[b.use("android.view.View$OnTouchListener")],methods:{onTouch(e,n){return Number(n.getActionMasked())!==1||yl(),!0}}}).$new()),t.setClickable(!0),t.bringToFront(),t.setOnClickListener(Pi),t.setOnTouchListener(ji)}function l_(){let t=b.use("android.view.WindowManagerGlobal").getInstance(),e=t.getViewRootNames();for(let n=0;n<e.length;n+=1){let r=t.getRootView(e[n]);if(et(r)===Tr)return r}return null}function Ir(t,e){let n=b.use("android.view.ViewGroup");e(t);try{let r=b.cast(t,n),o=Number(r.getChildCount());for(let i=0;i<o;i+=1)Ir(r.getChildAt(i),e)}catch{}}function c_(t){return Hi.get(et(t))||null}function wr(t,e){b.cast(t,b.use("android.view.View")).setVisibility(e)}function Xe(t,e=0){try{let n=Number(t&&t.value!==void 0?t.value:t);return Number.isFinite(n)?n:e}catch{return e}}function Pl(t){try{return Number(b.cast(t,b.use("android.view.ViewGroup")).getChildCount())}catch{return 0}}function jl(t){try{if(V(b.cast(t,b.use("android.widget.TextView")).getText()).length>0)return!0}catch{}try{return b.cast(t,b.use("android.widget.ImageView")).getDrawable()!==null}catch{return!1}}function Fl(t){try{if(Number(t.getVisibility())!==0||Xe(t.getAlpha(),1)<=.01)return!1}catch{return!1}if(jl(t))return!0;try{let e=b.cast(t,b.use("android.view.ViewGroup"));for(let n=0;n<Number(e.getChildCount());n+=1)if(Fl(e.getChildAt(n)))return!0}catch{}return!1}function bl(t,e,n=0,r=0){try{let o=b.array("int",[0,0]);t.getLocationOnScreen(o);let i=t.getLayoutParams(),s=Math.max(Number(t.getWidth()),n,i===null?0:Xe(i.width)),l=Math.max(Number(t.getHeight()),r,i===null?0:Xe(i.height));if(s<=0||l<=0)return null;let a=Number(o[0])-Number(e[0]),c=Number(o[1])-Number(e[1]);return{left:a,top:c,right:a+s,bottom:c+l}}catch{return null}}function d_(t){try{let e=b.cast(t.getLayoutParams(),b.use("android.view.ViewGroup$MarginLayoutParams"));return{left:Xe(e.leftMargin),right:Xe(e.rightMargin)}}catch{return{left:0,right:0}}}function El(t,e,n){let r=t.getLayoutParams(),o=r===null?0:Xe(r.width),i=r===null?0:Xe(r.height),s=bl(t,n,o,i);if(s===null)return null;let l=t.getParent(),a=l===null?null:bl(l,n),c=d_(t);return{token:e,className:et(t),key:Qe(t),visibility:Number(t.getVisibility()),alpha:Xe(t.getAlpha(),1),rect:s,parentRect:a,parentClass:l===null?"":et(l),layoutWidth:o,layoutHeight:i,leftMargin:c.left,rightMargin:c.right,hasContent:e==="unknown"?jl(t):Fl(t),childCount:Pl(t)}}function qi(t){return t==="hide_time"||t==="hide_bluetooth"||t==="hide_wifi"||t==="hide_traffic"}function vl(t,e){return e.className===Tr?!1:!e.className.startsWith("android.widget.")&&!e.className.startsWith("android.view.")}function u_(t,e,n){return t.rect.right<=0||t.rect.left>=e?null:n?{kind:Me.ANCHOR,token:t.token,rect:t.rect,source:"slot"}:t.visibility===0&&t.alpha>.01?t.hasContent?{kind:qi(t.token)?Me.ANCHOR:Me.OCCUPIED,token:t.token,rect:t.rect,source:"content"}:{kind:Me.EMPTY,token:t.token,rect:t.rect,source:"empty"}:{kind:Me.HIDDEN_SLOT,token:t.token,rect:t.rect,source:"hidden"}}function Dl(t){let e=new Set,n=[],r=new Set,o=b.array("int",[0,0]);t.getLocationOnScreen(o);let i=Ht(b.cast(t,b.use("android.view.View")).getContext());return Ir(t,s=>{try{let l=c_(s),a=Qe(s);if(l!==null){r.add(a),e.add(l);let f=El(s,l,o),m=lr.get(a);if(f!==null||m!==void 0){f!==null&&(!lr.has(a)||!$t.has(a)&&!we.has(l))&&lr.set(a,f);let h=lr.get(a)||f,g=Number(s.getVisibility()),_=$t.has(a);we.has(l)?((!$t.has(a)||g!==8)&&xi.set(a,g),wr(s,8),$t.add(a)):$t.has(a)&&(wr(s,xi.get(a)??0),$t.delete(a));let E=qi(l)&&!we.has(l),S=we.has(l)?{kind:Me.HIDDEN_SLOT,token:l,rect:h.rect,source:"hidden"}:u_({...h,visibility:_?xi.get(a)??0:g},i,E);S!==null&&n.push(S),z(`node token=${l} class=${h.className} visibility=${g} alpha=${h.alpha.toFixed(2)} bounds=${h.rect.left},${h.rect.top}-${h.rect.right},${h.rect.bottom} parent=${h.parentClass} parentBounds=${h.parentRect===null?"none":`${h.parentRect.left},${h.parentRect.top}-${h.parentRect.right},${h.parentRect.bottom}`} lp=${h.layoutWidth}x${h.layoutHeight} margin=${h.leftMargin},${h.rightMargin} content=${h.hasContent?"yes":"no"} kind=${S?.kind||"none"}`)}return}let c="";try{let f=s.getParent();c=f===null?"":Qe(f)}catch{c=""}if(r.has(c)||V(s.getTag())===Ji){r.add(a);return}let d=Pl(s);if(d>0&&!vl(s,{token:"unknown",className:et(s),key:a,visibility:Number(s.getVisibility()),alpha:Xe(s.getAlpha(),1),rect:{left:0,top:0,right:1,bottom:1},parentRect:null,parentClass:"",layoutWidth:0,layoutHeight:0,leftMargin:0,rightMargin:0,hasContent:!1,childCount:d}))return;let u=El(s,"unknown",o);if(u===null||u.visibility!==0&&!u.hasContent||u.className.startsWith("android.widget.")||u.className.startsWith("android.view.")||!u.hasContent&&!vl(s,u))return;let p=u.rect;p.left<i*.55?n.push({kind:Me.OCCUPIED,token:"unknown",rect:p}):n.push({kind:Me.ANCHOR,token:"unknown",rect:p}),z(`node token=unknown class=${u.className} visibility=${u.visibility} alpha=${u.alpha.toFixed(2)} bounds=${p.left},${p.top}-${p.right},${p.bottom} parent=${u.parentClass} content=${u.hasContent?"yes":"self_draw"}`)}catch(l){z(`node_scan_skipped key=${Qe(s)} error=${V(l)}`)}}),bn=n,e}function f_(t){let e=b.use("android.view.ViewGroup"),n=b.cast(t,e);for(let r=0;r<Number(n.getChildCount());r+=1){let o=n.getChildAt(r);if(V(o.getTag())===Ji)return o}return null}function p_(t){let e=f_(t);e!==null&&b.cast(t,b.use("android.view.ViewGroup")).removeView(e)}function $l(t){let e=null;if(Ir(t,n=>{if(e===null&&et(n)==="android.widget.TextView")try{let r=Number(n.getId());(r>0?V(n.getResources().getResourceEntryName(r)):"")==="time_text"&&(e=n)}catch{}}),e===null)throw new Error("time_text_missing");return b.cast(e,b.use("android.widget.TextView"))}function Yi(t,e){t.setText.overload("java.lang.CharSequence").call(t,e)}function h_(t,e,n){V(t.getText())!==n&&Yi(t,e)}function Sr(t,e,n){if(V(t.getText())!==n){hr+=1;try{Yi(t,e)}finally{hr=Math.max(0,hr-1)}}}function m_(t){let e=null;if(Ir(t,n=>{e===null&&et(n)==="com.sgmw.statusbar.time.TimeView"&&(e=n)}),e===null)throw new Error("time_container_missing");return b.cast(e,b.use("android.view.View"))}function Vl(){let t=new Date,e=t.getMinutes();return{date:Ga(t.getMonth()+1,t.getDate(),t.getDay()+1),clock:`${t.getHours()}:${e<10?"0":""}${e}`}}function Ul(t){if(!we.has(Ke))return"";let e=Vl(),n=t.getContext();return Ht(n)<=q(n,1280)?`${e.date}
${e.clock}`:`${e.date} ${e.clock}`}function Bt(t){if(Ue===null&&Oe===null)return;let e=Tt;if(Ue!==null&&Oe!==null)try{Ue.removeTextChangedListener(Oe)}catch(n){z(`time_guard_remove_failed view=${e} reason=${t} error=${V(n)}`)}if(Oe!==null)try{Oe.$dispose()}catch{}Ue=null,Tt="",Oe=null,z(`time_guard_removed view=${e||"none"} reason=${t}`)}function __(t){if(!tt())return;let e=Ue;if(e!==null)try{let n=Ki(e,ee)?Qe(ee):"",r=Ul(e),o=V(e.getText());if(!Wa({dateWeekdaySelected:we.has(Ke),writeDepth:hr,boundViewKey:t,activeViewKey:n===Tt?n:"",currentText:o,desiredText:r}))return;Sr(e,b.use("java.lang.String").$new(r),r),Cn=r,ke!==null&&ke.dateWeekdaySelected&&(ke={...ke,text:r}),z(`time_guard_restored source=external_write view=${t} replaced=${o}`)}catch(n){z(`time_guard_restore_failed view=${t} error=${V(n)}`)}}function g_(){return cr!==null||(cr=b.registerClass({name:`com.lingfans.systemui.HuaqinTopbarTimeTextWatcherV11_${Process.id}_${Date.now()}`,implements:[b.use("android.text.TextWatcher")],fields:{bindingKey:"java.lang.String"},methods:{beforeTextChanged:[{returnType:"void",argumentTypes:["java.lang.CharSequence","int","int","int"],implementation(t,e,n,r){}}],onTextChanged:[{returnType:"void",argumentTypes:["java.lang.CharSequence","int","int","int"],implementation(t,e,n,r){}}],afterTextChanged:[{returnType:"void",argumentTypes:["android.text.Editable"],implementation(t){__(V(this.bindingKey.value))}}]}})),cr}function Bl(t){if(!we.has(Ke)){Bt("date_weekday_disabled");return}let e=Qe(t);if(Ue!==null&&Oe!==null&&Tt===e&&Ki(Ue,t))return;let n=Tt;(Ue!==null||Oe!==null)&&Bt("view_rebound");let o=g_().$new();o.bindingKey.value=b.use("java.lang.String").$new(e),Ue=t,Tt=e,Oe=b.retain(o);try{t.addTextChangedListener(Oe)}catch(i){throw Bt("install_failed"),i}z(`${n?"time_guard_rebound":"time_guard_installed"} view=${e}${n?` previous=${n}`:""}`)}function y_(t){let e=$l(t);ee=e;let n=m_(t),r=Qe(e),o=Qe(n);Bl(e);let i=e.getLayoutParams(),s=n.getLayoutParams();!Ai.has(r)&&i!==null&&Ai.set(r,{width:Number(i.width.value),maxLines:Number(e.getMaxLines()),gravity:Number(e.getGravity())}),!ar.has(o)&&s!==null&&ar.set(o,Number(s.width.value));let l=Vl(),a=e.getContext(),c=Ht(a)<=q(a,1280);if(we.has(Ke)){let m=b.use("android.view.Gravity"),h=m.RIGHT.value|m.CENTER_VERTICAL.value,g=c?`${l.date}
${l.clock}`:`${l.date} ${l.clock}`,_={dateWeekdaySelected:!0,compact:c,text:g,textWidth:-2,containerWidth:-2,maxLines:c?2:1,singleLine:!c,gravity:h};return pi(_,ke)?!1:(i!==null&&(i.width.value=-2,e.setLayoutParams(i)),s!==null&&(s.width.value=-2,n.setLayoutParams(s)),e.setSingleLine(!c),e.setMaxLines(c?2:1),e.setGravity(h),Sr(e,b.use("java.lang.String").$new(g),g),Cn=g,ke=_,!0)}let d=Ai.get(r),u=V(e.getText());u.includes(" \u6708 ")&&(u=`${l.clock.split(":",1)[0].length<2?"0":""}${l.clock}`);let p={dateWeekdaySelected:!1,compact:c,text:u,textWidth:d===void 0?i===null?-1:Number(i.width.value):d.width,containerWidth:ar.get(o)??(s===null?-1:Number(s.width.value)),maxLines:d===void 0?Number(e.getMaxLines()):d.maxLines,singleLine:d===void 0?Number(e.getSingleLine())!==0:d.maxLines===1,gravity:d===void 0?Number(e.getGravity()):d.gravity};if(pi(p,ke))return!1;d!==void 0&&(i!==null&&(i.width.value=d.width,e.setLayoutParams(i)),e.setSingleLine(d.maxLines===1),e.setMaxLines(d.maxLines),e.setGravity(d.gravity));let f=ar.get(o);return f!==void 0&&s!==null&&(s.width.value=f,n.setLayoutParams(s)),u!==V(e.getText())&&Sr(e,b.use("java.lang.String").$new(u),u),Cn="",ke=p,!0}function zl(t,e,n){return e?`${t}${n?"":" "}${e}`:t}function Gl(t,e,n){let r=b.use("android.text.SpannableString"),o=b.use("android.text.Spanned"),i=b.use("android.text.style.RelativeSizeSpan"),s=b.use("android.text.style.TypefaceSpan"),l=zl(t,e,n),a=t.length+(n?0:1),c=r.$new(b.use("java.lang.String").$new(l)),d=o.SPAN_EXCLUSIVE_EXCLUSIVE.value;return e&&(c.setSpan(i.$new(.7),a,l.length,d),c.setSpan(s.$new("sans-serif-light"),a,l.length,d)),c}function b_(t,e){let n=e?"":" ";return t==="metric_energy"||t===gt?`99.9${n}kWh`:t===yt?`99.9${n}kWh/100km`:t==="metric_voltage"?`99.9${n}V`:t===wt?`999.9${n}km`:t===Ft?`999${n}km`:`-999.9${n}kW`}function Jl(t,e){return q(t,e?10:18)}function Qi(t,e){return Ht(t)<=q(t,1280)||e>=7}function E_(t,e){return q(t,e?13:21)}function Hl(t,e){return t.length>0&&ci(t)!==ci(e)}function v_(t,e,n){let r=b.use("android.view.View"),o=b.use("android.widget.LinearLayout$LayoutParams"),i=r.$new(t),s=o.$new(q(t,1),q(t,n?22:26)),l=q(t,n?6:10);return s.leftMargin.value=l,s.rightMargin.value=l,i.setLayoutParams(s),i.setBackgroundColor(Number(e.getCurrentTextColor())&16777215|1493172224),i}function w_(t,e,n,r,o,i){let s=b.use("android.widget.TextView"),l=b.use("android.widget.LinearLayout$LayoutParams"),a=b.use("android.util.TypedValue"),c=b.use("android.view.Gravity"),d=s.$new(t);Yi(d,Gl(n,r,o)),d.setTextColor(e.getCurrentTextColor()),d.setTypeface(e.getTypeface()),d.setTextSize.overload("int","float").call(d,a.COMPLEX_UNIT_PX.value,Number(e.getTextSize())),d.setSingleLine(!0),d.setIncludeFontPadding(!1),d.setGravity(c.LEFT.value|c.CENTER_VERTICAL.value);let u=l.$new(-2,-2);return u.leftMargin.value=i?Jl(t,o):0,d.setLayoutParams(u),d}function S_(t,e,n,r){let o=0;for(let i=0;i<n.length;i+=1){let s=i>0&&Hl(n[i-1],n[i]);o+=(i===0||s?0:Jl(t,r))+(s?E_(t,r):0)+Math.ceil(Number(e.getPaint().measureText(b_(n[i],r))))}return o+q(t,2)}function st(t){if(ur===null){let e=b.use("android.os.ServiceManager"),n=b.use("android.car.ICar$Stub"),r=b.use("android.car.hardware.property.ICarProperty$Stub"),o=n.asInterface(e.getService("car_service"));ur=r.asInterface(o.getCarService("info"))}ki===null&&(ki=b.use("java.lang.Number"));for(let e of[0,1])try{let n=ur.getProperty(t,e);if(n!==null&&n.getValue()!==null){let r=n.getValue(),o=Number.NaN;try{o=Number(b.cast(r,ki).doubleValue())}catch{let i=V(r.getClass().getName());(i==="[B"||i==="[I"||i==="[S"||i==="[J")&&Number(r.length)>0?(o=Number(r[0]),i==="[B"&&(o&=255)):i==="java.lang.Boolean"?o=b.cast(r,b.use("java.lang.Boolean")).booleanValue()?1:0:o=Number(V(r))}if(Number.isFinite(o))return o}}catch{}throw ur=null,new Error(`property_unavailable_0x${t.toString(16)}`)}function wl(t){try{return st(t)}catch{return null}}function T_(){let t=wl(Hm),e=wl(Wm);return t===null&&e===null?null:Za(t===null?Number.NaN:t,e===null?Number.NaN:e)}function xr(t){return t==="metric_energy"||t===gt?"kWh":t===yt?"kWh/100km":t==="metric_voltage"?"V":t===wt||t===Ft?"km":"kW"}function Xi(t){if(t==="metric_voltage"){Ri===null&&(Ri=b.use(Tl).getInstance());let r=Number(Ri.getCurrentBatteryVoltage());if(!Number.isFinite(r))throw new Error("voltage_unavailable");return r.toFixed(1)}if(t==="metric_energy"||t===wt||t===gt||t===yt||t===Ft){let r=st(Al);if(t==="metric_energy")return r.toFixed(1);if(Be===null)throw new Error("trip_state_missing");let o=st(Ll),i=dl(Be,o,r);return t===wt?Number.isFinite(i.distanceKm)?i.distanceKm.toFixed(1):"--.-":t===gt?Number.isFinite(i.energyKwh)?i.energyKwh.toFixed(1):"--.-":t===yt?Number.isFinite(i.averageKwhPer100Km)?i.averageKwhPer100Km.toFixed(1):"--.-":Number.isFinite(i.dynamicRangeKm)?i.dynamicRangeKm.toFixed(0):"--"}let e=st(Gm),n=st(Jm);return Number.isFinite(e)&&Number.isFinite(n)?(e*n/1e3).toFixed(1):st(zm).toFixed(1)}function Ct(){return _t.filter(t=>we.has(t))}function Sl(){Re!==null&&Jt("rebuild"),Gi+=1,at.clear(),Wi.length=0,Zi.clear(),oe=null,zt="",br=0,Er=0,En=!1}function N_(t){let e="remove";try{p_(t),Sl(),e="selection";let n=Ct();if(n.length===0)return 0;e="source";let r=$l(t),o=r.getContext(),i=b.use("android.widget.LinearLayout"),s=b.use("android.widget.FrameLayout$LayoutParams"),l=b.use("android.view.Gravity"),a=Qi(o,n.length);Nn=a,e="container";let c=i.$new(o);c.setTag(b.use("java.lang.String").$new(Ji)),c.setOrientation(i.HORIZONTAL.value),c.setGravity(l.RIGHT.value|l.CENTER_VERTICAL.value),e="children";for(let u=0;u<n.length;u+=1){let p=n[u],f=u>0&&Hl(n[u-1],p);if(f){e=`divider_${p}`;let h=v_(o,r,a);c.addView.overload("android.view.View").call(c,h),Wi.push(h)}e=`view_${p}`;let m=w_(o,r,"--.-",xr(p),a,u>0&&!f);e=`add_${p}`,c.addView.overload("android.view.View").call(c,m),at.set(p,m)}e="attach";let d=s.$new(S_(o,r,n,a),q(o,80));return d.gravity.value=l.LEFT.value|l.TOP.value,b.cast(t,b.use("android.widget.FrameLayout")).addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,c,d),e="layout",yr=q(o,a?416:470),d.leftMargin.value=yr,d.topMargin.value=0,c.setLayoutParams(d),oe=c,a_(c),br=Number(d.width.value),Er=q(o,80),zt=n.join(","),n.length}catch(n){throw Sl(),new Error(`${e}:${V(n)}`)}}function Wl(t){let e=Ct();if(e.length===0&&oe===null&&zt==="")return!1;let n=b.cast(t,b.use("android.view.View")).getContext(),r=Qi(n,e.length),o=oe!==null&&oe.getParent()!==null;return Ha({enabledTokens:e,renderedSelection:zt,containerAttached:o,compact:Nn,currentCompact:r})?(N_(t),Mi+=1,Z(Il,Mi),z(`metrics_rebuilt count=${Mi}`),!0):!1}function C_(){if(ee===null)return;let t=b.use("android.util.TypedValue");for(let n of at.values())n.setTextColor(ee.getCurrentTextColor()),n.setTypeface(ee.getTypeface()),n.setTextSize.overload("int","float").call(n,t.COMPLEX_UNIT_PX.value,Number(ee.getTextSize()));let e=Number(ee.getCurrentTextColor())&16777215|1493172224;for(let n of Wi)n.setBackgroundColor(e)}function es(t){if(!tt()||Pe===null||oe===null||oe.getParent()===null)return!1;if(!Nr())return Date.now()-fr>=6e4&&(fr=Date.now(),z(`layout_skip reason=${t} screen_off`)),!1;if(Date.now()-kl<Vm)return Date.now()-fr>=6e4&&(fr=Date.now(),z(`layout_skip reason=${t} wake_settling`)),!1;Dl(Pe);let e=oe.getContext(),n=Math.max(Number(oe.getWidth()),br),r=Math.max(Number(oe.getHeight()),Er,q(e,80));if(n<=0)return!1;br=n,Er=r;let o=q(e,24),i=bn.filter(_=>_.kind===Me.ANCHOR),s=i.filter(_=>qi(_.token)),a=vn.size>0&&s.length>0&&s.every(_=>{let E=vn.get(_.token);return E!==void 0&&Math.abs(_.rect.left-E)>Bm}),c,d="live";if(a)c=s.map(_=>vn.get(_.token)).filter(_=>_!==void 0),d="baseline";else{c=i.map(_=>_.rect.left);for(let _ of s)vn.set(_.token,_.rect.left)}if(c.length===0){let _=b.use("android.widget.FrameLayout$LayoutParams"),E=b.cast(oe.getLayoutParams(),_),S=Number(E.leftMargin.value);return Vt=qe.NORMAL,Z(Ui,nr({lifecycleHookInstalled:!0,layoutMethod:Vt})),Z(pr,`${d==="baseline"?"t":"n"},${S},${n},-1,0,0`),z(`layout_keep reason=${t} anchors=0 keepLeft=${S} width=${n}`),!0}let u=Math.min(...c)-o,p=Ja({displayWidth:Ht(e),preferredLeft:Math.max(yr,u-n),metricsWidth:n,metricsTop:0,metricsHeight:r,nodes:bn,safeGap:q(e,8),anchorGap:o}),f=bn.map(_=>`${_.token.replace("hide_","").replace("unknown","u")}:${_.kind.slice(0,1)}:${_.rect.left}-${_.rect.right}`).join("|");if(Z(Cl,f.slice(0,91)),Vt=p.status===bt.AVOIDED&&p.occupiedRects.length>0?qe.AVOIDED:p.status===bt.NO_SPACE?qe.NO_SPACE:qe.NORMAL,Z(Ui,nr({lifecycleHookInstalled:!0,layoutMethod:Vt})),p.status===bt.NO_SPACE)return En||(wr(oe,8),En=!0),Z(pr,`h,${n},${p.rightBoundary??-1},${p.anchorCount},${p.occupiedRects.length}`),z(`layout_h reason=${t} anchors=${p.anchorCount} boundary=${p.rightBoundary??"none"} width=${n} occupied=${p.occupiedRects.length}`),!0;En&&(wr(oe,0),En=!1);let m=b.cast(oe.getLayoutParams(),b.use("android.widget.FrameLayout$LayoutParams")),h=Math.max(0,p.left??yr);Z(pr,`${d==="baseline"?"t":Vt===qe.NORMAL?"n":"a"},${h},${n},${p.rightBoundary??-1},${p.anchorCount},${p.occupiedRects.length}`),Number(m.leftMargin.value)!==h&&(m.leftMargin.value=h,oe.setLayoutParams(m));let g=bn.map(_=>`${_.token}:${_.kind}:${_.rect.left}-${_.rect.right}`).join(";");return z(`${Vt} reason=${t} anchors=${p.anchorCount} boundary=${p.rightBoundary??"none"} width=${n} left=${h} gap=${p.rightBoundary===null?"none":Math.max(0,p.rightBoundary-(h+n))} occupied=${p.occupiedRects.length} nodes=${g||"none"}`),!0}function Zl(){let t=Gi;for(let e of[100,400,1e3])setTimeout(()=>b.perform(()=>b.scheduleOnMainThread(()=>{try{t===Gi&&es(`settle_${e}`)}catch(n){z(`metrics_position_failed delay=${e} error=${V(n)}`)}})),e)}function I_(){let t=new Map,e="";for(let n of Ct())try{t.set(n,Xi(n))}catch(r){e||(e=V(r))}return{timeText:ee===null?"":Ul(ee),metricValues:t,error:e}}function $i(){if(Pe===null||ee===null||zt!==Ct().join(","))return!1;try{if(!Pe.isAttachedToWindow()||ee.getParent()===null||we.has(Ke)&&(Oe===null||Tt!==Qe(ee)||!Ki(Ue,ee))||at.size>0&&(oe===null||oe.getParent()===null))return!1;for(let t of at.values())if(t.getParent()===null)return!1;return!0}catch{return!1}}function x_(){if(oe===null)return!1;try{let t=oe.getContext();return Nn!==Qi(t,Ct().length)}catch{return!1}}function A_(t){ee!==null&&t.timeText&&(Sr(ee,b.use("java.lang.String").$new(t.timeText),t.timeText),Cn=t.timeText,ke!==null&&ke.text!==t.timeText&&(ke={...ke,text:t.timeText}));for(let[e,n]of t.metricValues.entries()){let r=at.get(e);if(r===void 0)continue;let o=xr(e),i=zl(n,o,Nn);h_(r,Gl(n,o,Nn),i),Zi.set(e,n),e===wt&&Z(qm,i),e===gt&&Z(Ym,i),e===yt&&Z(Qm,i),e===Ft&&Z(Xm,i)}s_()}function L_(t){if(t.timeText&&t.timeText!==Cn)return!0;for(let[e,n]of t.metricValues.entries())if(Zi.get(e)!==n)return!0;return!1}function Kl(t){if(!tt())return;let e="config";try{Cr(),t==="display"&&vn.clear(),e="statusbar";let n=l_();if(n===null){Bt("statusbar_missing"),Pe=null,ee=null,ze("waiting","statusbar_missing");return}Pe=n,i_(b.cast(n,b.use("android.view.View")).getContext()),e="elements";let r=Dl(n);r_(r),e="time_area";let o=y_(n);e="metrics";let i=Wl(n);i&&Zl(),C_(),zi=Date.now(),Li+=1,Z(xl,Li);let s=r.size>0;ze(s?"installed":"unavailable",s?"":`incomplete:${r.size}`),z(`apply reason=${t} found=${Array.from(r).join(",")} metrics=${Ct().length} rebuildMetrics=${i?"yes":"no"} timeAreaChanged=${o?"yes":"no"} applyCount=${Li} mask=${tr(Array.from(we),Sn)} complete=${s}`)}catch(n){throw new Error(`${e}:${V(n)}`)}}function Nt(t){tt()&&b.scheduleOnMainThread(()=>{if(tt())try{Kl(t)}catch(e){ze("unavailable",`apply_${t}:${V(e)}`),z(`apply_failed reason=${t} error=${V(e)}`)}})}function M_(){if(Pe===null||!Pe.isAttachedToWindow()||ee===null||ee.getParent()===null||zt!==Ct().join(",")){Re!==null&&Jt("detached"),Bt("cached_view_invalid"),Kl("recover");return}Bl(ee);let t=oe===null||oe.getParent()===null;if(!t&&at.size>0){for(let e of at.values())if(e.getParent()===null){t=!0;break}}if(t)try{Wl(Pe)&&Zl()}catch(e){z(`metrics_recover_failed error=${V(e)}`)}}function k_(){for(let t of Um)setTimeout(()=>b.perform(()=>b.scheduleOnMainThread(()=>{try{if(!tt()||!Nr())return;es(`wake_settled_${t}`)}catch(e){z(`wake_settled_position_failed delay=${t} error=${V(e)}`)}})),t)}function R_(){if(!tt()){n_("poll");return}try{let t=Nr();if(!t&&Re!==null&&Jt("screen_off"),t&&!_l&&(kl=Date.now(),z("screen_wake_detected scheduling_settled_layout"),Nt("wake"),k_()),_l=t,Be!==null)try{let r=st(Ll),o=st(Al);Ci(Be,r,o),ll(Be,r,o,T_());let i=Ii(Be);i!==ml&&(Z(Km,i),ml=i)}catch(r){z(`trip_tick_skipped error=${V(r)}`)}if(Cr()){Nt("config");return}if(x_()){Nt("display");return}if(dr)return;let e=I_(),n=Date.now()-zi>=$m;if(!L_(e)&&!n){ze(e.error?"unavailable":"installed",e.error);return}dr=!0,b.scheduleOnMainThread(()=>{if(!tt()){dr=!1;return}try{$i()||M_(),$i()&&A_(e),n&&$i()&&es("health")&&(zi=Date.now()),ze(e.error?"unavailable":"installed",e.error)}catch(r){ze("unavailable",`text_refresh:${V(r)}`),z(`text_refresh_failed error=${V(r)}`)}finally{dr=!1}})}catch(t){ze("unavailable",`text_read:${V(t)}`),z(`text_read_failed error=${V(t)}`)}}function O_(){let t=b.use(Tr);for(let n of["inflaterView","initView"]){let r=t[n].overload();r.implementation=function(){r.call(this),Nt(n)}}let e=t.onDayNightModeChange.overload("boolean");e.implementation=function(n){e.call(this,n),Nt("daynight")}}function P_(){if(z(`loaded version=${Vi} pid=${Process.id} arch=${Process.arch}`),!b.available){z("java_bridge_loaded_but_vm_unavailable");return}b.perform(()=>{z(`java_available android=${b.androidVersion}`);try{b.use(Tr),b.use(Tl),Cr(),Be=sl(),al(Be),cl(Be,[Zm]),Z(Nl,""),Z(Il,"0"),Z(xl,"0"),Z(Ui,nr({lifecycleHookInstalled:!0,layoutMethod:qe.NORMAL})),O_(),t_(),ze("waiting","initial_apply_pending"),Nt("initial"),Z(pr,""),Z(Cl,""),_r=setInterval(()=>b.perform(R_),1e3),z(`hooks_installed version=${Vi} profile=HUAQIN trip=${Ii(Be)}`)}catch(t){ze("unavailable",V(t)),z(`install_failed error=${V(t)}`)}})}setImmediate(P_);})();
/* LINGFANS_SCRIPT_ID: systemui_topbar_f511s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_topbar_f511s_hook@6d7fb0a537b32304 */
/* LINGFANS_PLAN_BINDING: plan.systemui_topbar|runtime.systemui_topbar.d7866b9ca0b99e87 */
