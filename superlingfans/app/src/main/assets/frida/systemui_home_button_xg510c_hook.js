"use strict";(()=>{var ll=Object.defineProperty;var cl=(t,e)=>{for(var n in e)ll(t,n,{get:e[n],enumerable:!0})};var Oe=[],Le=[],Yn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Yn.length;t<e;++t)Oe[t]=Yn[t],Le[Yn.charCodeAt(t)]=t;Le[45]=62;Le[95]=63;function dl(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function ul(t,e,n){return(e+n)*3/4-n}function li(t){let e=dl(t),n=e[0],r=e[1],o=new Uint8Array(ul(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Le[t.charCodeAt(l)]<<18|Le[t.charCodeAt(l+1)]<<12|Le[t.charCodeAt(l+2)]<<6|Le[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Le[t.charCodeAt(l)]<<2|Le[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Le[t.charCodeAt(l)]<<10|Le[t.charCodeAt(l+1)]<<4|Le[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function fl(t){return Oe[t>>18&63]+Oe[t>>12&63]+Oe[t>>6&63]+Oe[t&63]}function hl(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(fl(i))}return r.join("")}function Xn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(hl(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Oe[i>>2]+Oe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Oe[i>>10]+Oe[i>>4&63]+Oe[i<<2&63]+"=")}return r.join("")}function Rt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=n?o-1:0,h=n?-1:1,u=t[e+f];for(f+=h,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+f],f+=h,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=h,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function Qn(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,h=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,m=r?1:-1,p=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=h/a:e+=h*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=m,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=m,s/=256,c-=8;t[n+u-m]|=p*128}var ml={INSPECT_MAX_BYTES:50},er=2147483647;b.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(b.prototype,"parent",{enumerable:!0,get:function(){if(b.isBuffer(this))return this.buffer}});Object.defineProperty(b.prototype,"offset",{enumerable:!0,get:function(){if(b.isBuffer(this))return this.byteOffset}});function Ve(t){if(t>er)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,b.prototype),e}function b(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return or(t)}return fi(t,e,n)}b.poolSize=8192;function fi(t,e,n){if(typeof t=="string")return bl(t,e);if(ArrayBuffer.isView(t))return yl(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return nr(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return b.from(r,e,n);let o=El(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return b.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}b.from=function(t,e,n){return fi(t,e,n)};Object.setPrototypeOf(b.prototype,Uint8Array.prototype);Object.setPrototypeOf(b,Uint8Array);function hi(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function gl(t,e,n){return hi(t),t<=0?Ve(t):e!==void 0?typeof n=="string"?Ve(t).fill(e,n):Ve(t).fill(e):Ve(t)}b.alloc=function(t,e,n){return gl(t,e,n)};function or(t){return hi(t),Ve(t<0?0:ir(t)|0)}b.allocUnsafe=function(t){return or(t)};b.allocUnsafeSlow=function(t){return or(t)};function bl(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!b.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=pi(t,e)|0,r=Ve(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function tr(t){let e=t.length<0?0:ir(t.length)|0,n=Ve(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function yl(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return nr(e.buffer,e.byteOffset,e.byteLength)}return tr(t)}function nr(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,b.prototype),r}function El(t){if(b.isBuffer(t)){let e=ir(t.length)|0,n=Ve(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ve(0):tr(t);if(t.type==="Buffer"&&Array.isArray(t.data))return tr(t.data)}function ir(t){if(t>=er)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+er.toString(16)+" bytes");return t|0}b.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==b.prototype};b.compare=function(e,n){if(e instanceof Uint8Array&&(e=b.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=b.from(n,n.offset,n.byteLength)),!b.isBuffer(e)||!b.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};b.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};b.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return b.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=b.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(b.isBuffer(s)||(s=b.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(b.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function pi(t,e){if(b.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return rr(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Si(t).length;default:if(o)return r?-1:rr(t).length;e=(""+e).toLowerCase(),o=!0}}b.byteLength=pi;function vl(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return xl(this,e,n);case"utf8":case"utf-8":return mi(this,e,n);case"ascii":return Nl(this,e,n);case"latin1":case"binary":return kl(this,e,n);case"base64":return Tl(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ml(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}b.prototype._isBuffer=!0;function et(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}b.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)et(this,n,n+1);return this};b.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)et(this,n,n+3),et(this,n+1,n+2);return this};b.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)et(this,n,n+7),et(this,n+1,n+6),et(this,n+2,n+5),et(this,n+3,n+4);return this};b.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?mi(this,0,e):vl.apply(this,arguments)};b.prototype.toLocaleString=b.prototype.toString;b.prototype.equals=function(e){if(!b.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:b.compare(this,e)===0};b.prototype.inspect=function(){let e="",n=ml.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};b.prototype[Symbol.for("nodejs.util.inspect.custom")]=b.prototype.inspect;b.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=b.from(e,e.offset,e.byteLength)),!b.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function _i(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=b.from(e,r)),b.isBuffer(e))return e.length===0?-1:ci(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):ci(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function ci(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(t,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}b.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};b.prototype.indexOf=function(e,n,r){return _i(this,e,n,r,!0)};b.prototype.lastIndexOf=function(e,n,r){return _i(this,e,n,r,!1)};function wl(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function Sl(t,e,n,r){return an(rr(e,t.length-n),t,n,r)}function Cl(t,e,n,r){return an(jl(e),t,n,r)}function Il(t,e,n,r){return an(Si(e),t,n,r)}function Ll(t,e,n,r){return an(Fl(e,t.length-n),t,n,r)}b.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return wl(this,e,n,r);case"utf8":case"utf-8":return Sl(this,e,n,r);case"ascii":case"latin1":case"binary":return Cl(this,e,n,r);case"base64":return Il(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ll(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};b.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Tl(t,e,n){return e===0&&n===t.length?Xn(t):Xn(t.slice(e,n))}function mi(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return Al(r)}var di=4096;function Al(t){let e=t.length;if(e<=di)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=di));return n}function Nl(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function kl(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function xl(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Dl[t[i]];return o}function Ml(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}b.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,b.prototype),o};function ue(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}b.prototype.readUintLE=b.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};b.prototype.readUintBE=b.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};b.prototype.readUint8=b.prototype.readUInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]};b.prototype.readUint16LE=b.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]|this[e+1]<<8};b.prototype.readUint16BE=b.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]<<8|this[e+1]};b.prototype.readUint32LE=b.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};b.prototype.readUint32BE=b.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};b.prototype.readBigUInt64LE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Pt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};b.prototype.readBigUInt64BE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Pt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};b.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};b.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};b.prototype.readInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};b.prototype.readInt16LE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};b.prototype.readInt16BE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};b.prototype.readInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};b.prototype.readInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};b.prototype.readBigInt64LE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Pt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};b.prototype.readBigInt64BE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Pt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};b.prototype.readFloatLE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),Rt(this,e,!0,23,4)};b.prototype.readFloatBE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),Rt(this,e,!1,23,4)};b.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),Rt(this,e,!0,52,8)};b.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),Rt(this,e,!1,52,8)};function ye(t,e,n,r,o,i){if(!b.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}b.prototype.writeUintLE=b.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ye(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};b.prototype.writeUintBE=b.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ye(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};b.prototype.writeUint8=b.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,1,255,0),this[n]=e&255,n+1};b.prototype.writeUint16LE=b.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};b.prototype.writeUint16BE=b.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};b.prototype.writeUint32LE=b.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};b.prototype.writeUint32BE=b.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function gi(t,e,n,r,o){wi(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function bi(t,e,n,r,o){wi(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}b.prototype.writeBigUInt64LE=function(e,n=0){return gi(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};b.prototype.writeBigUInt64BE=function(e,n=0){return bi(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};b.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ye(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};b.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ye(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};b.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};b.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};b.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};b.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};b.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};b.prototype.writeBigInt64LE=function(e,n=0){return gi(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};b.prototype.writeBigInt64BE=function(e,n=0){return bi(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function yi(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Ei(t,e,n,r,o){return e=+e,n=n>>>0,o||yi(t,e,n,4,34028234663852886e22,-34028234663852886e22),Qn(t,e,n,r,23,4),n+4}b.prototype.writeFloatLE=function(e,n,r){return Ei(this,e,n,!0,r)};b.prototype.writeFloatBE=function(e,n,r){return Ei(this,e,n,!1,r)};function vi(t,e,n,r,o){return e=+e,n=n>>>0,o||yi(t,e,n,8,17976931348623157e292,-17976931348623157e292),Qn(t,e,n,r,52,8),n+8}b.prototype.writeDoubleLE=function(e,n,r){return vi(this,e,n,!0,r)};b.prototype.writeDoubleBE=function(e,n,r){return vi(this,e,n,!1,r)};b.prototype.copy=function(e,n,r,o){if(!b.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};b.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!b.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=b.isBuffer(e)?e:b.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var mt={};function sr(t,e,n){mt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}sr("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);sr("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);sr("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=ui(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=ui(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function ui(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Ol(t,e,n){gt(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&Pt(e,t.length-(n+1))}function wi(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new mt.ERR_OUT_OF_RANGE("value",l,t)}Ol(r,o,i)}function gt(t,e){if(typeof t!="number")throw new mt.ERR_INVALID_ARG_TYPE(e,"number",t)}function Pt(t,e,n){throw Math.floor(t)!==t?(gt(t,n),new mt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new mt.ERR_BUFFER_OUT_OF_BOUNDS:new mt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Rl=/[^+/0-9A-Za-z-_]/g;function Pl(t){if(t=t.split("=")[0],t=t.trim().replace(Rl,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function rr(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function jl(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Fl(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Si(t){return li(Pl(t))}function an(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Dl=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var Ln={};cl(Ln,{ArtMethod:()=>bn,ArtStackVisitor:()=>$r,DVM_JNI_ENV_OFFSET_SELF:()=>Gi,HandleVector:()=>Vt,VariableSizedHandleScope:()=>zt,backtrace:()=>eo,deoptimizeBootImage:()=>io,deoptimizeEverything:()=>oo,deoptimizeMethod:()=>ro,ensureClassInitialized:()=>au,getAndroidApiLevel:()=>ie,getAndroidVersion:()=>Ht,getApi:()=>J,getArtApexVersion:()=>Zr,getArtClassSpec:()=>qr,getArtFieldSpec:()=>Cn,getArtMethodSpec:()=>Se,getArtThreadFromEnv:()=>In,getArtThreadSpec:()=>Et,makeArtClassLoaderVisitor:()=>Qr,makeArtClassVisitor:()=>Xr,makeMethodMangler:()=>ef,makeObjectVisitorPredicate:()=>ao,revertGlobalPatches:()=>to,translateMethod:()=>tf,withAllArtThreadsSuspended:()=>Yr,withRunnableArtThread:()=>Te});var{pageSize:ar,pointerSize:$l}=Process,lr=class{constructor(e){this.sliceSize=e,this.slicesPerPage=ar/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<ar){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(ar,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Ci(o.sub(e)),l=Ci(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Ci(t){let e=$l===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function cr(t){return new lr(t)}function ge(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var ln={v1_0:805371904,v1_2:805372416},cn={canTagObjects:1},{pointerSize:Ul}=Process,Bl={exceptions:"propagate"};function ze(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}ze.prototype.deallocate=jt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});ze.prototype.getLoadedClasses=jt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ge("EnvJvmti::getLoadedClasses",r)});ze.prototype.iterateOverInstancesOfClass=jt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ge("EnvJvmti::iterateOverInstancesOfClass",i)});ze.prototype.getObjectsWithTags=jt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ge("EnvJvmti::getObjectsWithTags",s)});ze.prototype.addCapabilities=jt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function jt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Ul).readPointer(),e,n,Bl));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function He(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function _e(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var dn=Process.pointerSize,We=2,Vl=28,zl=34,Hl=37,Gl=40,Jl=43,Zl=46,Wl=49,ql=52,Kl=55,Yl=58,Xl=61,Ql=64,ec=67,tc=70,nc=73,rc=76,oc=79,ic=82,sc=85,ac=88,lc=91,cc=114,dc=117,uc=120,fc=123,hc=126,pc=129,_c=132,mc=135,gc=138,bc=141,yc=95,Ec=96,vc=97,wc=98,Sc=99,Cc=100,Ic=101,Lc=102,Tc=103,Ac=104,Nc=105,kc=106,xc=107,Mc=108,Oc=109,Rc=110,Pc=111,jc=112,Fc=145,Dc=146,$c=147,Uc=148,Bc=149,Vc=150,zc=151,Hc=152,Gc=153,Jc=154,Zc=155,Wc=156,qc=157,Kc=158,Yc=159,Xc=160,Qc=161,ed=162,td={pointer:zl,uint8:Hl,int8:Gl,uint16:Jl,int16:Zl,int32:Wl,int64:ql,float:Kl,double:Yl,void:Xl},nd={pointer:Ql,uint8:ec,int8:tc,uint16:nc,int16:rc,int32:oc,int64:ic,float:sc,double:ac,void:lc},rd={pointer:cc,uint8:dc,int8:uc,uint16:fc,int16:hc,int32:pc,int64:_c,float:mc,double:gc,void:bc},od={pointer:yc,uint8:Ec,int8:vc,uint16:wc,int16:Sc,int32:Cc,int64:Ic,float:Lc,double:Tc},id={pointer:Ac,uint8:Nc,int8:kc,uint16:xc,int16:Mc,int32:Oc,int64:Rc,float:Pc,double:jc},sd={pointer:Fc,uint8:Dc,int8:$c,uint16:Uc,int16:Bc,int32:Vc,int64:zc,float:Hc,double:Gc},ad={pointer:Jc,uint8:Zc,int8:Wc,uint16:qc,int16:Kc,int32:Yc,int64:Xc,float:Qc,double:ed},Li={exceptions:"propagate"},dr=null,vr=[];E.dispose=function(t){vr.forEach(t.deleteGlobalRef,t),vr=[]};function tt(t){return vr.push(t),t}function un(t){return dr===null&&(dr=t.handle.readPointer()),dr}function R(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(un(this).add(t*dn).readPointer(),e,n,Li));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=R(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=R(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,ld(this.vm,e)),o};function ld(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=R(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=R(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=R(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=R(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=R(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=R(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=R(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=R(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=R(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=R(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=R(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=R(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=R(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=R(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=R(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=R(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=R(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=R(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=R(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=R(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=R(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=R(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=R(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=R(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=R(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=R(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=R(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=R(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=R(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=R(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=R(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=R(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=R(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=R(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=R(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=R(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=R(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=R(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=R(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=R(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=R(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=R(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=R(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=R(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=R(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=R(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=R(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=R(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=R(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=R(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=R(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=R(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=R(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseByteArrayElements=R(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseCharArrayElements=R(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseShortArrayElements=R(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseIntArrayElements=R(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseLongArrayElements=R(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseFloatArrayElements=R(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseDoubleArrayElements=R(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.getByteArrayRegion=R(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=R(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=R(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=R(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=R(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=R(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=R(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=R(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=R(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=R(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=R(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=R(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=R(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=R(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Ii=new Map;function fn(t,e,n,r){return Sr(this,"p",dd,t,e,n,r)}function wr(t,e,n,r){return Sr(this,"v",ud,t,e,n,r)}function cd(t,e,n,r){return Sr(this,"n",fd,t,e,n,r)}function Sr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Ii.get(l);return a===void 0&&(a=n(t,r,o,i,Li),Ii.set(l,a)),a}function dd(t,e,n,r,o){return new NativeFunction(un(t).add(e*dn).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function ud(t,e,n,r,o){return new NativeFunction(un(t).add(e*dn).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function fd(t,e,n,r,o){return new NativeFunction(un(t).add(e*dn).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return wr.call(this,Vl,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=td[t];if(r===void 0)throw new Error("Unsupported type: "+t);return wr.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=nd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return cd.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=rd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return wr.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=od[t];if(e===void 0)throw new Error("Unsupported type: "+t);return fn.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=sd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return fn.call(this,e,t,[])};E.prototype.setField=function(t){let e=id[t];if(e===void 0)throw new Error("Unsupported type: "+t);return fn.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=ad[t];if(e===void 0)throw new Error("Unsupported type: "+t);return fn.call(this,e,"void",[t])};var ur=null;E.prototype.javaLangClass=function(){if(ur===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);ur={handle:tt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return ur};var fr=null;E.prototype.javaLangObject=function(){if(fr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);fr={handle:tt(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return fr};var hr=null;E.prototype.javaLangReflectConstructor=function(){if(hr===null){let t=this.findClass("java/lang/reflect/Constructor");try{hr={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return hr};var pr=null;E.prototype.javaLangReflectMethod=function(){if(pr===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);pr={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return pr};var _r=null;E.prototype.javaLangReflectField=function(){if(_r===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);_r={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return _r};var mr=null;E.prototype.javaLangReflectTypeVariable=function(){if(mr===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);mr={handle:tt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return mr};var gr=null;E.prototype.javaLangReflectWildcardType=function(){if(gr===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);gr={handle:tt(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return gr};var br=null;E.prototype.javaLangReflectGenericArrayType=function(){if(br===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{br={handle:tt(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return br};var yr=null;E.prototype.javaLangReflectParameterizedType=function(){if(yr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);yr={handle:tt(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return yr};var Er=null;E.prototype.javaLangString=function(){if(Er===null){let t=this.findClass("java/lang/String");try{Er={handle:tt(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Er};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var Ti=65542,bt=Process.pointerSize,Cr=Process.getCurrentThreadId(),nt=new Map,Ft=new Map;function Re(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*bt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*bt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*bt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),nt.set(a,!0)),this.link(a,d);try{return l(d)}finally{let h=a===Cr;if(h||this.unlink(a),!f&&!h){let u=nt.get(a);nt.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(bt);return ge("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){ge("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();nt.has(l)&&nt.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(bt),c=o(e,a,Ti);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ge("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(Ti);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(bt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Ft.get(l);c===void 0?Ft.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Ft.get(l);a[1]===1?Ft.delete(l):a[1]--};function s(l){let a=Ft.get(l);return a===void 0?null:a[0]}i.call(this)}Re.dispose=function(t){nt.get(Cr)===!0&&(nt.delete(Cr),t.detachCurrentThread())};var hd=4,L=Process.pointerSize,{readU32:pd,readPointer:_d,writeU32:md,writePointer:gd}=NativePointer.prototype,bd=1,yd=8,Ed=16,mn=256,vd=524288,wd=2097152,Hi=1073741824,Sd=524288,Cd=134217728,Ai=1048576,Id=2097152,Ld=268435456,Td=268435456,Ad=0,Pr=3,jr=5,Jr=ptr(1).not(),Nd=2147467263,kd=4294963200,Sn=17*L,xd=18*L,Gi=12,Md=112,Od=116,Rd=0,Lr=56,Ni=4,Pd=8,jd=10,Fd=12,Dd=14,$d=28,Ud=36,Bd=0,Vd=1,zd=2,Hd=3,Gd=4,Jd=5,Zd=6,Wd=7,ki=2147483648,qd=28,Bt=3*L,Kd=3*L,Yd=1,Xd=1,Ji=_e(cu),Qd=_e(wu),Se=_e(Cu),Et=_e(Iu),eu=_e(Lu),tu=_e(Pu),Ht=_e(ku),Zi=_e(xu),ie=_e(Mu),Zr=_e(Ou),nu=_e($u),ru=Process.arch==="ia32"?Lf:If,Q={exceptions:"propagate"},Dt={},Tr=null,Ar=null,Wi=null,ce=null,Wr=[],gn=new Map,qi=[],Nr=null,xi=0,Mi=!1,Oi=!1,$t=null,ou=[],kr=null,hn=null;function J(){return Tr===null&&(Tr=iu()),Tr}function iu(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:m}=this,p=m.findExportByName(u);return p===null&&(p=m.findSymbolByName(u)),p},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let m;ie()>=26?m=ru(u,["pointer","pointer"]):m=new NativeFunction(u,"pointer",["pointer","pointer"],Q),this["art::JavaVMExt::DecodeGlobal"]=function(p,_,g){return m(p,g)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let m=new NativeFunction(u,"void",["pointer"],Q);this["art::ThreadList::SuspendAll"]=function(p,_,g){return m(p)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer"],Q);this["art::ClassLinker::VisitClasses"]=function(p,_){m(p,_,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],Q);this["art::gc::Heap::GetInstances"]=function(p,_,g,y,I){m(p,_,g,0,y,I)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=_n(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Du(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=_n(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=_n(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=_n(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],Q)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],Q);this["art::mirror::Object::Clone"]=function(p,_){let g=NULL;return m(p,_,g)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","uint"],Q);this["art::mirror::Object::Clone"]=function(p,_){return m(p,_,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let m=new NativeFunction(u,"void",["pointer"],Q);this["art::Instrumentation::DeoptimizeEverything"]=function(p,_){m(p)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,m]of Object.entries(s)){let p=o.find(u);p!==null?typeof m=="function"?m.call(o,p):o[m[0]]=new NativeFunction(p,m[1],m[2],Q):a.has(u)||c.push(u)}for(let[u,m]of Object.entries(l)){let p=o.find(u);p!==null?m.call(o,p):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(L),f=Memory.alloc(hd);if(ge("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ie(),m;u>=27?m=33554432:u>=24?m=16777216:m=0,o.kAccCompileDontBother=m;let p=o.vm.add(L).readPointer();o.artRuntime=p;let _=Ji(o),g=_.offset,y=g.instrumentation;o.artInstrumentation=y!==null?p.add(y):null,Zr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=p.add(g.heap).readPointer(),o.artThreadList=p.add(g.threadList).readPointer();let S=p.add(g.classLinker).readPointer(),N=Su(p,_).offset,P=S.add(N.quickResolutionTrampoline).readPointer(),A=S.add(N.quickImtConflictTrampoline).readPointer(),k=S.add(N.quickGenericJniTrampoline).readPointer(),w=S.add(N.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:S,quickResolutionTrampoline:P,quickImtConflictTrampoline:A,quickGenericJniTrampoline:k,quickToInterpreterBridgeTrampoline:w};let M=new Re(o);o.artQuickGenericJniTrampoline=xr(k,M),o.artQuickToInterpreterBridge=xr(w,M),o.artQuickResolutionTrampoline=xr(P,M),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=yf(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Ef(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ce=Vu(o,M),Cf(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[su(M,this.artRuntime)]),j[0]}})}let h=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,m)=>(u[m.name]=m.address,u),{});return o.$new=new NativeFunction(h._Znwm||h._Znwj,"pointer",["ulong"],Q),o.$delete=new NativeFunction(h._ZdlPv,"void",["pointer"],Q),Wi=r?Vr:zr,o}function su(t,e){let n=null;return t.perform(()=>{let r=J().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(L);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=ln.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new ze(a,t);let c=Memory.alloc(8);c.writeU64(cn.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function au(t,e){J().flavor==="art"&&t.getClassName(e)}function lu(t){return{offset:L===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function cu(t){let e=t.vm,n=t.artRuntime,r=L===4?200:384,o=r+100*L,i=ie(),s=Zi(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=L)if(n.add(d).readPointer().equals(e)){let h,u=null;i>=33||s==="Tiramisu"||l?(h=[d-4*L],u=d-L):i>=30||s==="R"?(h=[d-3*L,d-4*L],u=d-L):i>=29?h=[d-2*L]:i>=27?h=[d-Bt-3*L]:h=[d-Bt-2*L];for(let m of h){let p=m-L,_=p-L,g;l?g=_-9*L:i>=24?g=_-8*L:i>=23?g=_-7*L:g=_-4*L;let y={offset:{heap:g,threadList:_,internTable:p,classLinker:m,jniIdManager:u}};if(Ki(n,y)!==null){a=y;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=Zr()>=36e7;return a.offset.instrumentation=c?_u(t):uu(t),a.offset.jniIdsIndirection=yu(t),a}var du={ia32:Ri,x64:Ri,arm:fu,arm64:hu};function uu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:He(e,du[Process.arch],{limit:30})}function Ri(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function fu(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function hu(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var pu={ia32:Pi,x64:Pi,arm:mu,arm64:gu};function _u(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:He(e,pu[Process.arch],{limit:30})}function Pi(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function mu(t){return null}function gu(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var bu={ia32:ji,x64:ji,arm:Eu,arm64:vu};function yu(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=He(e,bu[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function ji(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Eu(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function vu(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function wu(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${L}-${ie()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Su(t,e){let n=Ki(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Ki(t,e){if(Ar!==null)return Ar;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=L===4?100:200,l=s+100*L,a=ie(),c=null;for(let d=s;d!==l;d+=L)if(o.add(d).readPointer().equals(i)){let h;a>=30||Zi()==="R"?h=6:a>=29?h=4:a>=23?h=3:h=5;let u=d+h*L,m;a>=23?m=u-2*L:m=u-3*L,c={offset:{quickResolutionTrampoline:m,quickImtConflictTrampoline:u-L,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+L}};break}return c!==null&&(Ar=c),c}function qr(t){let n=null;return t.perform(r=>{let o=Cn(t),i=Se(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:L,artArrayEntrySize:i.size,artArrayMax:100},a=(h,u,m)=>{let p=h.add(u).readPointer();if(p.isNull())return null;let _=m===4?p.readU32():p.readU64().valueOf();return _<=0?null:{length:_,data:p.add(m)}},c=(h,u,m,p)=>{try{let _=a(h,u,p.artArrayLengthSize);if(_===null)return!1;let g=Math.min(_.length,p.artArrayMax);for(let y=0;y!==g;y++)if(_.data.add(y*p.artArrayEntrySize).equals(m))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let h;Te(t,r,k=>{h=J()["art::JavaVMExt::DecodeGlobal"](t,k,f)});let u=$i(r.getFieldId(f,"name","Ljava/lang/String;")),m=$i(r.getStaticFieldId(f,"MAX_PRIORITY","I")),p=-1,_=-1;for(let k=0;k!==256;k+=4)p===-1&&c(h,k,m,s)&&(p=k),_===-1&&c(h,k,u,s)&&(_=k);if(_===-1||p===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let g=_!==p?p:0,y=_,I=-1,S=no(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let k=0;k!==256;k+=4)I===-1&&c(h,k,S,l)&&(I=k);if(I===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let N=-1,A=a(h,I,l.artArrayLengthSize).length;for(let k=I;k!==256;k+=4)if(h.add(k).readU16()===A){N=k;break}if(N===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:y,methods:I,sfields:g,copiedMethodsOffset:N}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function Cu(t){let e=J(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=no(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ie(),d=c<=21?8:L,f=bd|yd|Ed|mn,h=~(Hi|Ld|Id)>>>0,u=null,m=null,p=2;for(let y=0;y!==64&&p!==0;y+=4){let I=i.add(y);if(u===null){let S=I.readPointer();S.compare(l)>=0&&S.compare(a)<0&&(u=y,p--)}m===null&&(I.readU32()&h)===f&&(m=y,p--)}if(p!==0)throw new Error("Unable to determine ArtMethod field offsets");let _=u+d;n={size:c<=21?_+32:_+L,offset:{jniCode:u,quickCode:_,accessFlags:m}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function Cn(t){let e=ie();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Iu(t){let e=ie(),n;return t.perform(r=>{let o=In(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let h=144;h!==256;h+=L)if(o.add(h).readPointer().equals(i)){l=h-6*L,d=h-4*L,f=h+2*L,e<=22&&(l-=L,s=l-L-9*8-3*4,a=h+6*L,d-=L,f-=L),c=h+9*L,e<=22&&(c+=2*L+4,L===8&&(c+=4)),e>=23&&(c+=L);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),n}function Lu(){return ie()>=23?{offset:{topQuickFrame:0,link:L}}:{offset:{topQuickFrame:2*L,link:0}}}var Tu={ia32:Fi,x64:Fi,arm:Au,arm64:Nu};function xr(t,e){let n;return e.perform(r=>{let o=In(r),i=Tu[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function Fi(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function Au(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Nu(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function In(t){return t.handle.add(L).readPointer()}function ku(){return Kr("ro.build.version.release")}function xu(){return Kr("ro.build.version.codename")}function Mu(){return parseInt(Kr("ro.build.version.sdk"),10)}function Ou(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Di()}catch{return Di()}}function Di(){return ie()*1e7}var Mr=null,Ru=92;function Kr(t){Mr===null&&(Mr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],Q));let e=Memory.alloc(Ru);return Mr(Memory.allocUtf8String(t),e),e.readUtf8String()}function Te(t,e,n){let r=tu(t,e),o=In(e).toString();if(Dt[o]=n,r(e.handle),Dt[o]!==void 0)throw delete Dt[o],new Error("Unable to perform state transition; please file a bug")}function Pu(t,e){let n=new NativeCallback(ju,"void",["pointer"]);return Qi(t,e,n)}function ju(t){let e=t.toString(),n=Dt[e];delete Dt[e],n(t)}function Yr(t){let e=J(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Fr=class{constructor(e){let n=Memory.alloc(4*L),r=n.add(L);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*L).writePointer(o),this.handle=n,this._onVisit=o}};function Xr(t){return J()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Fr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Dr=class{constructor(e){let n=Memory.alloc(4*L),r=n.add(L);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*L).writePointer(o),this.handle=n,this._onVisit=o}};function Qr(t){return new Dr(t)}var Fu={"include-inlined-frames":0,"skip-inlined-frames":1},$r=class{constructor(e,n,r,o=0,i=!0){let s=J(),l=512,a=3*L,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,Fu[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*L).writePointer(f),this.handle=c,this._onVisitFrame=f;let h=c.add(L===4?12:24);this._curShadowFrame=h,this._curQuickFrame=h.add(L),this._curQuickFramePc=h.add(2*L),this._curOatQuickMethodHeader=h.add(3*L),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){J()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new bn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new vn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},bn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new vn;return J()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Du(t){return function(e){let n=Memory.alloc(12);return nu(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function $u(t){let e=NULL;switch(Process.arch){case"ia32":e=yt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=yt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=yt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=yt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],Q)}var Uu={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Ur={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function yt(t,e){Nr===null&&(Nr=Memory.alloc(Process.pageSize));let n=Nr.add(xi),r=Process.arch,o=Ur[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),xi+=t,r==="arm"?n.or(1):n}function Bu(t,e){zu(e),Wu(e)}function Vu(t,e){let n=Et(e).offset,r=eu().offset,o=`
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
`,i=8,s=L,l=L,a=L,d=Memory.alloc(i+s+l+a),f=d.add(i),h=f.add(s),u=h.add(l),m=t.find(L===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),p=new CModule(o,{lock:d,methods:f,replacements:h,last_seen_art_method:u,get_oat_quick_method_header_impl:m??ptr("0xdeadbeef")}),_={exceptions:"propagate",scheduling:"exclusive"};return{handle:p,replacedMethods:{isReplacement:new NativeFunction(p.is_replacement_method,"bool",["pointer"],_),get:new NativeFunction(p.get_replacement_method,"pointer",["pointer"],_),set:new NativeFunction(p.set_replacement_method,"void",["pointer","pointer"],_),synchronize:new NativeFunction(p.synchronize_replacement_methods,"void",["uint","pointer","pointer"],_),delete:new NativeFunction(p.delete_replacement_method,"void",["pointer"],_),translate:new NativeFunction(p.translate_method,"pointer",["pointer"],_),findReplacementFromQuickCode:p.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:m,hooks:{Interpreter:{doCall:p.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:p.on_art_method_get_oat_quick_method_header,prettyMethod:p.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:p.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:p.on_leave_gc_concurrent_copying_copying_phase}}}}}function zu(t){Oi||(Oi=!0,Hu(t),Gu(),Ju(),Zu())}function Hu(t){let e=J();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new En(r);o.activate(t),qi.push(o)})}function Gu(){let t=J(),e=ie(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ce.hooks.Interpreter.doCall)}function Ju(){let t=J(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Se(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ce.replacedMethods.synchronize(i,r,o)}})}function Zu(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=J(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Se(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ce.replacedMethods.synchronize(c,l,a)});return}}function Wu(t){if(Mi)return;if(Mi=!0,!Ku()){let{getOatQuickMethodHeaderImpl:i}=ce;if(i===null)return;try{Interceptor.replace(i,ce.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ie(),n=null,r=J();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ce.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ce.hooks.Gc.runFlip)}var qu={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Or},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Or},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Or}],instrument:Xu},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Rr},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Rr},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Rr}],instrument:Qu}};function Or({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),He(d.or(1),h,{limit:3});function h(u){let{mnemonic:m}=u;if(!(m==="ldr"||m==="ldr.w"))return null;let{base:p,disp:_}=u.operands[1].value;return p===i&&_===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function Rr({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),He(c,f,{limit:3});function f(h){if(h.mnemonic!=="ldr")return null;let{base:u,disp:m}=h.operands[1].value;return u===o&&m===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Ku(){if(ie()<31)return!1;let t=qu[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Yu})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of J().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Yu(){return{}}var yn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Xu({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(ce.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let h=[189,236,16,10];a.putBytes(h),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let m=c.readOne();if(m===0){s=10;break}s=m}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Wr.push(new yn(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Qu({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let m=0;m!==f;m+=2)a.putPushRegReg(d[m],d[m+1]);a.putCallAddressWithArguments(ce.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let m=f-2;m>=0;m-=2)a.putPopRegReg(d[m],d[m+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let h=c.input,u=h.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(h.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Wr.push(new yn(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function ef(t){return new Wi(t)}function tf(t){return ce.replacedMethods.translate(t)}function eo(t,e={}){let{limit:n=16}=e,r=t.getEnv();return $t===null&&($t=nf(t,r)),$t.backtrace(r,n)}function nf(t,e){let n=J(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ce.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],Q),s=new NativeFunction(o._destroy,"void",["pointer"],Q),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Qi(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(h,u)=>{let m=i(h,u),p=new Br(m);return Script.bindWeak(p,f.bind(null,m)),p};function f(h){s(h)}return o.getId=h=>a(h).readUtf8String(),o.getFrames=h=>JSON.parse(c(h).readUtf8String()),o}var Br=class{constructor(e){this.handle=e}get id(){return $t.getId(this.handle)}get frames(){return $t.getFrames(this.handle)}};function to(){gn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),gn.clear();for(let t of qi.splice(0))t.deactivate();for(let t of Wr.splice(0))t.revert()}function no(t){return Yi(t,"art::jni::JniIdManager::DecodeMethodId")}function $i(t){return Yi(t,"art::jni::JniIdManager::DecodeFieldId")}function Yi(t,e){let n=J(),r=Ji(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==Ad){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var rf={ia32:of,x64:sf,arm:af,arm64:lf};function of(t,e,n,r,o){let i=Et(o).offset,s=Se(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],h=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ce.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(h),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function sf(t,e,n,r,o){let i=Et(o).offset,s=Se(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],h=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ce.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(h),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function af(t,e,n,r,o){let i=Se(o).offset,s=e.and(Jr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),f=[45,237,16,10],h=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ce.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(h),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function lf(t,e,n,{availableScratchRegs:r},o){let i=Se(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ce.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var cf={ia32:Ui,x64:Ui,arm:df,arm64:uf};function Ui(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function df(t,e,n){let r=t.and(Jr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function uf(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var ff={ia32:5,x64:16,arm:8,arm64:16},En=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Jr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Ur[Process.arch],o=Uu[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:h,written:u}=l.input.regsAccessed;for(let m of[h,u])for(let p of m){let _;p.startsWith("w")?_="x"+p.substring(1):_=p,f.delete(_)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){hn===null&&(hn=cr(L===4?128:256));let e=ff[Process.arch],n,r,o=1,i={};if(L===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Nd):Process.arch==="arm64"&&(n=8,s=kd,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=hn.allocateSlice(r,o),i}_destroyTrampoline(){hn.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=rf[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=cf[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Ur[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function hf(t){let e=J(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Vr=class{constructor(e){let n=no(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Bi(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Td)!==0&&pf()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*L).readPointer(),this.originalMethod=Bi(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=mf(c,o);this.replacementMethodId=d,pn(d,{jniCode:e,accessFlags:(a&~(wd|vd|Ai)|mn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=Hi|Cd|Ai;(a&mn)===0&&(f|=Sd),pn(c,{accessFlags:(a&~f|s)>>>0},o);let h=this.originalMethod.quickCode;if(l!==null&&h.equals(l)&&pn(c,{quickCode:i.artQuickToInterpreterBridge},o),!hf(h)){let u=new En(h);u.activate(o),this.interceptor=u}ce.replacedMethods.set(c,d),Bu(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;pn(n,this.originalMethod,e),ce.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function pf(){return ie()<28}function Bi(t,e){let r=Se(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?pd:_d;return o[i]=a.call(l),o},{})}function pn(t,e,n){let o=Se(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?md:gd).call(l,e[i])})}var zr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Lr);let l=r.reduce((h,u)=>h+u.size,0);n&&l++;let a=(s.add(Ni).readU32()|mn)>>>0,c=l,d=0,f=l;s.add(Ni).writeU32(a),s.add(jd).writeU16(c),s.add(Fd).writeU16(d),s.add(Dd).writeU16(f),s.add(Ud).writeU32(_f(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Lr)}resolveTarget(e,n,r,o){let i=r.handle.add(Gi).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let h=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,h.value),h.unref(r)}let l;n?l=s.add(Rd).readPointer():l=s;let a=l.toString(16),c=gn.get(a);if(c===void 0){let h=l.add(Od),u=l.add(Md),m=h.readPointer(),p=u.readS32(),_=p*L,g=Memory.alloc(2*_);Memory.copy(g,m,_),h.writePointer(g),c={classObject:l,vtablePtr:h,vtableCountPtr:u,vtable:m,vtableCount:p,shadowVtable:g,shadowVtableCount:p,targetMethods:new Map},gn.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,Lr);let h=c.shadowVtableCount++;c.shadowVtable.add(h*L).writePointer(f),f.add(Pd).writeU16(h),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function _f(t){if(Process.arch!=="ia32")return ki;let e=t.add($d).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return ki;let n;switch(e[0]){case"V":n=Bd;break;case"F":n=Vd;break;case"D":n=zd;break;case"J":n=Hd;break;case"Z":case"B":n=Wd;break;case"C":n=Zd;break;case"S":n=Jd;break;default:n=Gd;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<qd|r}function mf(t,e){let n=J();if(ie()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Se(e).size)}function ro(t,e,n){Xi(t,e,jr,n)}function oo(t,e){Xi(t,e,Pr)}function io(t,e){let n=J();if(ie()<26)throw new Error("This API is only available on Android >= 8.0");Te(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Xi(t,e,n,r){let o=J();if(ie()<24)throw new Error("This API is only available on Android >= 7.0");Te(t,e,i=>{if(ie()<30){if(!o.isJdwpStarted()){let l=gf(o);ou.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+L);switch(s.writeU32(n),n){case Pr:break;case jr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Qd().offset.deoptimizationEnabled).readU8()||l(s)),n){case Pr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case jr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Hr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Vi(),i=Vi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function gf(t){let e=new Hr;t["art::Dbg::SetJdwpAllowed"](1);let n=bf();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function bf(){let t=ie()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Bt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Bt).writeU16(i),l}function Vi(){kr===null&&(kr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(kr(Yd,Xd,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function yf(t){let e=lu().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Ef(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var vf={ia32:zi,x64:zi,arm:wf,arm64:Sf};function Qi(t,e,n){let r=J(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Sn).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(xd).readPointer();let c=vf[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=Et(t).offset,h=f.exception,u=new Set,m=f.isExceptionReportedToInstrumentation;m!==null&&u.add(m);let p=f.throwLocation;p!==null&&(u.add(p),u.add(p+L),u.add(p+2*L));let _=65536,g=Memory.alloc(_);return Memory.patchCode(g,_,y=>{d=c(y,g,i,l,h,u,n)}),d._code=g,d._callback=n,d}function zi(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let p=c.shift();if(Object.values(l).some(({begin:N,end:P})=>p.compare(N)>=0&&p.compare(P)<0))continue;let g=p.toString(),y={begin:p},I=null,S=!1;do{if(p.equals(r)){S=!0;break}let N=Instruction.parse(p);I=N;let P=l[N.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[g]=P,P.begin=y.begin,y=null;break}let A=null;switch(N.mnemonic){case"jmp":A=ptr(N.operands[0].value),S=!0;break;case"je":case"jg":case"jle":case"jne":case"js":A=ptr(N.operands[0].value);break;case"ret":S=!0;break}A!==null&&(a.add(A.toString()),c.push(A),c.sort((k,w)=>k.compare(w))),p=N.next}while(!S);y!==null&&(y.end=I.address.add(I.size),l[g]=y)}let d=Object.keys(l).map(p=>l[p]);d.sort((p,_)=>p.begin.compare(_.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let h=new X86Writer(t,{pc:e}),u=!1,m=null;return d.forEach(p=>{let _=p.end.sub(p.begin).toInt32(),g=new X86Relocator(p.begin,h),y;for(;(y=g.readOne())!==0;){let I=g.input,{mnemonic:S}=I,N=I.address.toString();a.has(N)&&h.putLabel(N);let P=!0;switch(S){case"jmp":h.putJmpNearLabel(Ee(I.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":h.putJccNearLabel(S,Ee(I.operands[0]),"no-hint"),P=!1;break;case"mov":{let[A,k]=I.operands;if(A.type==="mem"&&k.type==="imm"){let w=A.value,M=w.disp;if(M===o&&k.value.valueOf()===0){if(m=w.base,h.putPushfx(),h.putPushax(),h.putMovRegReg("xbp","xsp"),L===4)h.putAndRegU32("esp",4294967280);else{let j=m!=="rdi"?"rdi":"rsi";h.putMovRegU64(j,uint64("0xfffffffffffffff0")),h.putAndRegReg("rsp",j)}h.putCallAddressWithAlignedArguments(s,[m]),h.putMovRegReg("xsp","xbp"),h.putPopax(),h.putPopfx(),u=!0,P=!1}else i.has(M)&&w.base===m&&(P=!1)}break}case"call":{let A=I.operands[0];A.type==="mem"&&A.value.disp===Sn&&(L===4?(h.putPopReg("eax"),h.putMovRegRegOffsetPtr("eax","eax",4),h.putPushReg("eax")):h.putMovRegRegOffsetPtr("rdi","rdi",8),h.putCallAddressWithArguments(s,[]),u=!0,P=!1);break}}if(P?g.writeAll():g.skipOne(),y===_)break}g.dispose()}),h.dispose(),u||so(),new NativeFunction(e,"void",["pointer"],Q)}function wf(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let g=d.shift();if(Object.values(l).some(({begin:M,end:j})=>g.compare(M)>=0&&g.compare(j)<0))continue;let I=g.and(c),S=I.toString(),N=g.and(1),P={begin:I},A=null,k=!1,w=0;do{if(g.equals(r)){k=!0;break}let M=Instruction.parse(g),{mnemonic:j}=M;A=M;let F=g.and(c).toString(),B=l[F];if(B!==void 0){delete l[B.begin.toString()],l[S]=B,B.begin=P.begin,P=null;break}let V=w===0,U=null;switch(j){case"b":U=ptr(M.operands[0].value),k=V;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":U=ptr(M.operands[0].value);break;case"cbz":case"cbnz":U=ptr(M.operands[1].value);break;case"pop.w":V&&(k=M.operands.filter(H=>H.value==="pc").length===1);break}switch(j){case"it":w=1;break;case"itt":w=2;break;case"ittt":w=3;break;case"itttt":w=4;break;default:w>0&&w--;break}U!==null&&(a.add(U.toString()),d.push(U.or(N)),d.sort((H,oe)=>H.compare(oe))),g=M.next}while(!k);P!==null&&(P.end=A.address.add(A.size),l[S]=P)}let f=Object.keys(l).map(g=>l[g]);f.sort((g,y)=>g.begin.compare(y.begin));let h=l[n.and(c).toString()];f.splice(f.indexOf(h),1),f.unshift(h);let u=new ThumbWriter(t,{pc:e}),m=!1,p=null,_=null;return f.forEach(g=>{let y=new ThumbRelocator(g.begin,u),I=g.begin,S=g.end,N=0;do{if(y.readOne()===0)throw new Error("Unexpected end of block");let A=y.input;I=A.address,N=A.size;let{mnemonic:k}=A,w=I.toString();a.has(w)&&u.putLabel(w);let M=!0;switch(k){case"b":u.putBLabel(Ee(A.operands[0])),M=!1;break;case"beq.w":u.putBCondLabelWide("eq",Ee(A.operands[0])),M=!1;break;case"bne.w":u.putBCondLabelWide("ne",Ee(A.operands[0])),M=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(k.substr(1),Ee(A.operands[0])),M=!1;break;case"cbz":{let j=A.operands;u.putCbzRegLabel(j[0].value,Ee(j[1])),M=!1;break}case"cbnz":{let j=A.operands;u.putCbnzRegLabel(j[0].value,Ee(j[1])),M=!1;break}case"str":case"str.w":{let j=A.operands[1].value,T=j.disp;if(T===o){p=j.base;let F=p!=="r4"?"r4":"r5",B=["r0","r1","r2","r3",F,"r9","r12","lr"];u.putPushRegs(B),u.putMrsRegReg(F,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[p]),u.putMsrRegReg("apsr-nzcvq",F),u.putPopRegs(B),m=!0,M=!1}else i.has(T)&&j.base===p&&(M=!1);break}case"ldr":{let[j,T]=A.operands;if(T.type==="mem"){let F=T.value;F.base[0]==="r"&&F.disp===Sn&&(_=j.value)}break}case"blx":A.operands[0].value===_&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),m=!0,_=null,M=!1);break}M?y.writeAll():y.skipOne()}while(!I.add(N).equals(S));y.dispose()}),u.dispose(),m||so(),new NativeFunction(e.or(1),"void",["pointer"],Q)}function Sf(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let g=c.shift();if(Object.values(l).some(({begin:A,end:k})=>g.compare(A)>=0&&g.compare(k)<0))continue;let I=g.toString(),S={begin:g},N=null,P=!1;do{if(g.equals(r)){P=!0;break}let A;try{A=Instruction.parse(g)}catch(M){if(g.readU32()===0){P=!0;break}else throw M}N=A;let k=l[A.address.toString()];if(k!==void 0){delete l[k.begin.toString()],l[I]=k,k.begin=S.begin,S=null;break}let w=null;switch(A.mnemonic){case"b":w=ptr(A.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":w=ptr(A.operands[0].value);break;case"cbz":case"cbnz":w=ptr(A.operands[1].value);break;case"tbz":case"tbnz":w=ptr(A.operands[2].value);break;case"ret":P=!0;break}w!==null&&(a.add(w.toString()),c.push(w),c.sort((M,j)=>M.compare(j))),g=A.next}while(!P);S!==null&&(S.end=N.address.add(N.size),l[I]=S)}let d=Object.keys(l).map(g=>l[g]);d.sort((g,y)=>g.begin.compare(y.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let h=new Arm64Writer(t,{pc:e});h.putBLabel("performTransition");let u=e.add(h.offset);h.putPushAllXRegisters(),h.putCallAddressWithArguments(s,["x0"]),h.putPopAllXRegisters(),h.putRet(),h.putLabel("performTransition");let m=!1,p=null,_=null;return d.forEach(g=>{let y=g.end.sub(g.begin).toInt32(),I=new Arm64Relocator(g.begin,h),S;for(;(S=I.readOne())!==0;){let N=I.input,{mnemonic:P}=N,A=N.address.toString();a.has(A)&&h.putLabel(A);let k=!0;switch(P){case"b":h.putBLabel(Ee(N.operands[0])),k=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":h.putBCondLabel(P.substr(2),Ee(N.operands[0])),k=!1;break;case"cbz":{let w=N.operands;h.putCbzRegLabel(w[0].value,Ee(w[1])),k=!1;break}case"cbnz":{let w=N.operands;h.putCbnzRegLabel(w[0].value,Ee(w[1])),k=!1;break}case"tbz":{let w=N.operands;h.putTbzRegImmLabel(w[0].value,w[1].value.valueOf(),Ee(w[2])),k=!1;break}case"tbnz":{let w=N.operands;h.putTbnzRegImmLabel(w[0].value,w[1].value.valueOf(),Ee(w[2])),k=!1;break}case"str":{let w=N.operands,M=w[0].value,j=w[1].value,T=j.disp;M==="xzr"&&T===o?(p=j.base,h.putPushRegReg("x0","lr"),h.putMovRegReg("x0",p),h.putBlImm(u),h.putPopRegReg("x0","lr"),m=!0,k=!1):i.has(T)&&j.base===p&&(k=!1);break}case"ldr":{let w=N.operands,M=w[1].value;M.base[0]==="x"&&M.disp===Sn&&(_=w[0].value);break}case"blr":N.operands[0].value===_&&(h.putLdrRegRegOffset("x0","x0",8),h.putCallAddressWithArguments(s,["x0"]),m=!0,_=null,k=!1);break}if(k?I.writeAll():I.skipOne(),S===y)break}I.dispose()}),h.dispose(),m||so(),new NativeFunction(e,"void",["pointer"],Q)}function so(){throw new Error("Unable to parse ART internals; please file a bug")}function Cf(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ce.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ee(t){return ptr(t.value).toString()}function If(t,e){return new NativeFunction(t,"pointer",e,Q)}function Lf(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),Q);return function(){let r=Memory.alloc(L);return n(r,...arguments),r.readPointer()}}function _n(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=yt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=yt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),Q),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),Q);return r.impl=t,r}}}var vn=class{constructor(){this.handle=Memory.alloc(Bt)}dispose(){let[e,n]=this._getData();n||J().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*L).readPointer(),n]}},Gr=class{$delete(){this.dispose(),J().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(L),this._storage=e.add(2*L),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){J().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Vt=class t extends Gr{static $new(){let e=new t(J().$new(Kd));return e.init(),e}constructor(e){super(e,L)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(L);return e}},Tf=0,es=L,ts=es+4,Af=-1,wn=class t{$delete(){this.dispose(),J().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Tf),this._numberOfReferences=e.add(es)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},ns=Mf(ts),rs=ns+L,Nf=rs+L,zt=class t extends wn{static $new(e,n){let r=new t(J().$new(Nf));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(ns),this._currentScope=e.add(rs);let o=(64-L-4-4)/4;this._scopeLayout=Ut.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(Et(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Af),this.self=e,this.currentScope=Ut.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Ut(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Ut=class t extends wn{static $new(e){let n=new t(J().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=ts,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},kf={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function ao(t,e){return(kf[Process.arch]||xf)(t,e)}function xf(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Mf(t){let e=t%L;return e!==0?t+L-e:t}var Of=4,{pointerSize:G}=Process,Rf=256,Pf=65536,jf=131072,Ff=33554432,Df=67108864,$f=134217728,rt={exceptions:"propagate"},as=_e(Xf),Uf=_e(eh),Bf=_e(qf),lo=null,co=!1,Tn=new Map,Gt=new Map;function Pe(){return lo===null&&(lo=Vf()),lo}function Vf(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],rt);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],rt),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],rt);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,h){c(d,h)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],rt);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,h){c(d,f,h)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],rt)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},h=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(p,_){return p[_.name]=_,p},{}),m=c.enumerateSymbols().reduce(function(p,_){return p[_.name]=_,p},u);Object.keys(d).forEach(function(p){let _=m[p];if(_!==void 0){let g=d[p];typeof g=="function"?g.call(n,_.address):n[g[0]]=new NativeFunction(_.address,g[1],g[2],rt)}else h.has(p)||o.push(p)}),Object.keys(f).forEach(function(p){let _=m[p];_!==void 0?f[p].call(n,_.address):h.has(p)||o.push(p)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(G),s=Memory.alloc(Of);if(ge("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let h=Module.findGlobalExportByName(c);if(h===null&&(h=DebugSymbol.fromName(c).address,h.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(h,d,f,rt)}return n.jvmti=zf(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Gf(n)),n}function zf(t){let e=new Re(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(ln.v1_0);if(r===null)throw new Error("JVMTI not available");n=new ze(r,e);let o=Memory.alloc(8);o.writeU64(cn.canTagObjects);let i=n.addCapabilities(o);ge("getEnvJvmti::AddCapabilities",i)}),n}var Hf={x64:Jf};function Gf(t){let e=null,n=Hf[Process.arch];if(n!==void 0){let o=new Re(t).perform(i=>i.handle.readPointer().add(6*G).readPointer());e=He(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Jf(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function ls(t,e){}var uo=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Gt.get(s);l!==void 0&&(Gt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Tn.set(s,this),os(o)}revert(e){let{key:n}=this;Tn.delete(n),Gt.set(n,this),os(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(G);return c.writePointer(this.method),this.resolved=c,c}};function os(t){co||(co=!0,Script.nextTick(Zf,t))}function Zf(t){let e=new Map(Tn),n=new Map(Gt);Tn.clear(),Gt.clear(),co=!1,t.perform(r=>{let o=Pe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;cs(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:h}=l;c===null?(l.originalMethod=us(a),l.newMethod=Kf(a,d,i),is(l.newMethod,f,i)):o["Method::set_native_function"](h.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Yf(a);let f=a.oldMethod;f.oldMethod=d,is(f,c,i),s=!0}})}),s&&Wf(r.handle)})}function Wf(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Pe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||cs(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function cs(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Bf(),c=Memory.dup(o,i),d=Memory.alloc(G*25);d.writePointer(c);let f=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(f);let h=null;e!==void 0&&(h=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(h));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function qf(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Pe(),c=t.add(2*G),d=15*G,f=Memory.dup(c,d),h=new NativeCallback(()=>{},"void",["pointer"]),u,m,p;for(let _=0;_!==d;_+=G){let g=f.add(_),y=g.readPointer();o!==void 0&&y.equals(o)||s!==void 0&&y.equals(s)||l!==void 0&&y.equals(l)?g.writePointer(h):y.equals(e)?u=_:y.equals(n)?(m=_,g.writePointer(i)):y.equals(r)&&(p=_,g.writePointer(h))}return{execute:a,emptyCallback:h,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:m,epilogueOffset:p}}function ds(t){return new uo(t)}function is(t,e,n){let{method:r,oldMethod:o}=t,i=Pe();t.methodsArray.add(t.methodIndex*G).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*G).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Pf|jf)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:m}=t;m.isNull()||s(m)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*G),f=Memory.alloc(G);f.writePointer(i.doKlass),d.writePointer(f),d.add(G).writePointer(n),d.add(2*G).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let h=i["ResolvedMethodTable::adjust_method_entries"];if(h!==void 0)h(c);else{let{memberNames:m}=t;if(!m.isNull()){let p=i["MemberNameTable::adjust_method_entries"];p!==void 0&&p(m,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Kf(t,e,n){let r=Pe(),o=us(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Rf|Ff|Df|$f)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*G);s.writePointer(o.method),s.add(G).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function us(t){let e=as(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*G,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=ss(i,o,r),l=ss(t,n,r);return s.oldMethod=l,s}function ss(t,e,n){let r=Pe(),o=as(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),h=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),m=e.add(o.constMethod.stackmapDataOffset),p=u.add(o.constantPool.instanceKlassOffset).readPointer(),_=u.add(o.constantPool.cacheOffset).readPointer(),g=Uf(),y=p.add(g.methodsOffset).readPointer(),I=y.readS32(),S=y.add(G),N=e.add(o.constMethod.methodIdnumOffset).readU16(),P=t.add(o.method.vtableIndexOffset),A=P.readS32(),k=p.add(g.vtableOffset),w=p.add(g.oopMapCacheOffset).readPointer(),M=r.version>=10?p.add(g.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:m,instanceKlass:p,methodsArray:S,methodsCount:I,methodIndex:N,vtableIndex:A,vtableIndexPtr:P,vtable:k,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:h,memberNames:M,cache:_,oopMapCache:w}}function Yf(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Xf(){let t=Pe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*G,i=G,s=2*G,l=3*G,a=4*G,c=n==="method:early"?G:0,d=a+c,f=d+4,h=f+4+8,u=h+G,m=c!==0?a:u,p=o-2*G,_=o-G,g=8,y=g+G,I=y+G,S=n==="const-method"?G:0,N=I+S,P=N+14,A=2*G,k=3*G;return{getAdapterPointer:S!==0?function(M,j){return j.add(I)}:function(M,j){return M.add(m)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:h,nativeFunctionOffset:p,signatureHandlerOffset:_},constMethod:{constantPoolOffset:g,stackmapDataOffset:y,sizeOffset:N,methodIdnumOffset:P},constantPool:{cacheOffset:A,instanceKlassOffset:k}}}var Qf={x64:th};function eh(){let{version:t,createNewDefaultVtableIndices:e}=Pe(),n=Qf[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=He(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*G,s=r-17*G,l=r-o*G;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function th(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var fs=J;try{Ht()}catch{fs=Pe}var Jt=fs;var nh=`#include <json-glib/json-glib.h>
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
`,rh=/(.+)!([^/]+)\/?([isu]+)?/,Ae=null,ps=null,ot=class t{static build(e,n){return hs(n),ps(e,n,r=>new t(Ae.new(e,r,n)))}static enumerateMethods(e,n,r){hs(r);let o=e.match(rh);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let h=Ae.enumerateMethodsJvm(i,s,vt(l),vt(a),vt(c),r);try{f=JSON.parse(h.readUtf8String()).map(u=>{let m=ptr(u.loader);return u.loader=m.isNull()?null:m,u})}finally{Ae.dealloc(h)}}else Te(r.vm,r,h=>{let u=Ae.enumerateMethodsArt(i,s,vt(l),vt(a),vt(c));try{let m=n["art::JavaVMExt::AddGlobalRef"],{vm:p}=n;f=JSON.parse(u.readUtf8String()).map(_=>{let g=_.loader;return _.loader=g!==0?m(p,h,ptr(g)):null,_})}finally{Ae.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return Ae.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ae.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ae.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ae.dealloc(e)}}};function hs(t){Ae===null&&(Ae=oh(t),ps=ih(Ae,t.vm))}function oh(t){let e=Jt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),h=f.add(i),{getDeclaredMethods:u,getDeclaredFields:m}=t.javaLangClass(),p=t.javaLangReflectMethod(),_=t.javaLangReflectField(),g=h;[n!==null?n:NULL,u,m,p.getName,p.getModifiers,_.getName,_.getModifiers].forEach(A=>{g=g.writePointer(A).add(r)});let y=h.add(s),{vm:I}=t;if(e.flavor==="art"){let A;if(n!==null)A=[0,0,0,0];else{let j=qr(I).offset;A=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let k=Se(I),w=Cn(I),M=y;[1,...A,k.size,k.offset.accessFlags,w.size,w.offset.accessFlags,4294967295].forEach(j=>{M=M.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,T)=>{j===void 0&&(j=NULL),M=M.writePointer(j).add(r)})}let S=new CModule(nh,{lock:d,models:f,java_api:h,art_api:y}),N={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:S,new:new NativeFunction(S.model_new,"pointer",["pointer","pointer","pointer"],N),has:new NativeFunction(S.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(S.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(S.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(S.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],N),enumerateMethodsJvm:new NativeFunction(S.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],N),dealloc:new NativeFunction(S.dealloc,"void",["pointer"],P)}}function ih(t,e){let n=Jt();if(n.flavor!=="art")return sh;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Te(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function sh(t,e,n){return n(NULL)}function vt(t){return t?1:0}var Zt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Wt=1,po=256,_s=65536,ah=305419896,ms=32,gs=12,bs=8,ys=8,Es=4,vs=4,ws=12,lh=0,ch=1,dh=2,uh=3,fh=4,hh=5,ph=6,_h=4096,mh=4097,gh=4099,bh=8192,yh=8193,Eh=8194,vh=8195,wh=8196,Sh=8198,Ch=24,Ih=28,Lh=2,Th=24,Ss=b.from([3,0,7,14,0]),fo="Ldalvik/annotation/Throws;",Ah=b.from([0]);function Nh(t){let e=new _o,n=Object.assign({},t);return e.addClass(n),e.build()}var _o=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Mh(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:h}=e,u=0,m=0,p=8,_=12,g=20,y=112;u+=y;let I=u,S=h.length*vs;u+=S;let N=u,P=f.length*Es;u+=P;let A=u,k=s.length*gs;u+=k;let w=u,M=o.length*bs;u+=M;let j=u,T=i.length*ys;u+=T;let F=u,B=n.length*ms;u+=B;let V=u,U=c.map(O=>{let D=u;return O.offset=D,u+=4+O.items.length*4,D}),H=n.reduce((O,D)=>(D.classData.constructorMethods.forEach(K=>{let[,X,Y]=K;(X&po)===0&&Y>=0&&(K.push(u),O.push({offset:u,superConstructor:Y}),u+=Th)}),O),[]);a.forEach(O=>{O.offset=u,u+=16+O.methods.length*8});let oe=r.map(O=>{u=ho(u,4);let D=u;return O.offset=D,u+=4+2*O.types.length,D}),ae=l.map(O=>{u=ho(u,4);let D=u;return O.offset=D,u+=4+2*O.types.length,D}),he=[],te=h.map(O=>{let D=u,z=b.from(Ce(O.length)),K=b.from(O,"utf8"),X=b.concat([z,K,Ah]);return he.push(X),u+=X.length,D}),de=H.map(O=>{let D=u;return u+=Ss.length,D}),ne=d.map(O=>{let D=xh(O);return O.offset=u,u+=D.length,D}),le=n.map((O,D)=>{O.classData.offset=u;let z=kh(O);return u+=z.length,z}),Me=0,Mt=0;u=ho(u,4);let W=u,we=r.length+l.length,Be=4+(o.length>0?1:0)+2+c.length+H.length+a.length+(we>0?1:0)+1+de.length+d.length+n.length+1,Qe=4+Be*ws;u+=Qe;let Ze=u-V,_t=u,x=b.alloc(_t);x.write(`dex
035`),x.writeUInt32LE(_t,32),x.writeUInt32LE(y,36),x.writeUInt32LE(ah,40),x.writeUInt32LE(Me,44),x.writeUInt32LE(Mt,48),x.writeUInt32LE(W,52),x.writeUInt32LE(h.length,56),x.writeUInt32LE(I,60),x.writeUInt32LE(f.length,64),x.writeUInt32LE(N,68),x.writeUInt32LE(s.length,72),x.writeUInt32LE(A,76),x.writeUInt32LE(o.length,80),x.writeUInt32LE(o.length>0?w:0,84),x.writeUInt32LE(i.length,88),x.writeUInt32LE(j,92),x.writeUInt32LE(n.length,96),x.writeUInt32LE(F,100),x.writeUInt32LE(Ze,104),x.writeUInt32LE(V,108),te.forEach((O,D)=>{x.writeUInt32LE(O,I+D*vs)}),f.forEach((O,D)=>{x.writeUInt32LE(O,N+D*Es)}),s.forEach((O,D)=>{let[z,K,X]=O,Y=A+D*gs;x.writeUInt32LE(z,Y),x.writeUInt32LE(K,Y+4),x.writeUInt32LE(X!==null?X.offset:0,Y+8)}),o.forEach((O,D)=>{let[z,K,X]=O,Y=w+D*bs;x.writeUInt16LE(z,Y),x.writeUInt16LE(K,Y+2),x.writeUInt32LE(X,Y+4)}),i.forEach((O,D)=>{let[z,K,X]=O,Y=j+D*ys;x.writeUInt16LE(z,Y),x.writeUInt16LE(K,Y+2),x.writeUInt32LE(X,Y+4)}),n.forEach((O,D)=>{let{interfaces:z,annotationsDirectory:K}=O,X=z!==null?z.offset:0,Y=K!==null?K.offset:0,Ot=0,Ie=F+D*ms;x.writeUInt32LE(O.index,Ie),x.writeUInt32LE(O.accessFlags,Ie+4),x.writeUInt32LE(O.superClassIndex,Ie+8),x.writeUInt32LE(X,Ie+12),x.writeUInt32LE(O.sourceFileIndex,Ie+16),x.writeUInt32LE(Y,Ie+20),x.writeUInt32LE(O.classData.offset,Ie+24),x.writeUInt32LE(Ot,Ie+28)}),c.forEach((O,D)=>{let{items:z}=O,K=U[D];x.writeUInt32LE(z.length,K),z.forEach((X,Y)=>{x.writeUInt32LE(X.offset,K+4+Y*4)})}),H.forEach((O,D)=>{let{offset:z,superConstructor:K}=O,X=1,Y=1,Ot=1,Ie=0,sn=4;x.writeUInt16LE(X,z),x.writeUInt16LE(Y,z+2),x.writeUInt16LE(Ot,z+4),x.writeUInt16LE(Ie,z+6),x.writeUInt32LE(de[D],z+8),x.writeUInt32LE(sn,z+12),x.writeUInt16LE(4208,z+16),x.writeUInt16LE(K,z+18),x.writeUInt16LE(0,z+20),x.writeUInt16LE(14,z+22)}),a.forEach(O=>{let D=O.offset,z=0,K=0,X=O.methods.length,Y=0;x.writeUInt32LE(z,D),x.writeUInt32LE(K,D+4),x.writeUInt32LE(X,D+8),x.writeUInt32LE(Y,D+12),O.methods.forEach((Ot,Ie)=>{let sn=D+16+Ie*8,[sl,al]=Ot;x.writeUInt32LE(sl,sn),x.writeUInt32LE(al.offset,sn+4)})}),r.forEach((O,D)=>{let z=oe[D];x.writeUInt32LE(O.types.length,z),O.types.forEach((K,X)=>{x.writeUInt16LE(K,z+4+X*2)})}),l.forEach((O,D)=>{let z=ae[D];x.writeUInt32LE(O.types.length,z),O.types.forEach((K,X)=>{x.writeUInt16LE(K,z+4+X*2)})}),he.forEach((O,D)=>{O.copy(x,te[D])}),de.forEach(O=>{Ss.copy(x,O)}),ne.forEach((O,D)=>{O.copy(x,d[D].offset)}),le.forEach((O,D)=>{O.copy(x,n[D].classData.offset)}),x.writeUInt32LE(Be,W);let pe=[[lh,1,m],[ch,h.length,I],[dh,f.length,N],[uh,s.length,A]];o.length>0&&pe.push([fh,o.length,w]),pe.push([hh,i.length,j]),pe.push([ph,n.length,F]),c.forEach((O,D)=>{pe.push([gh,O.items.length,U[D]])}),H.forEach(O=>{pe.push([yh,1,O.offset])}),a.forEach(O=>{pe.push([Sh,1,O.offset])}),we>0&&pe.push([mh,we,oe.concat(ae)[0]]),pe.push([Eh,h.length,te[0]]),de.forEach(O=>{pe.push([vh,1,O])}),d.forEach(O=>{pe.push([wh,1,O.offset])}),n.forEach(O=>{pe.push([bh,1,O.classData.offset])}),pe.push([_h,1,W]),pe.forEach((O,D)=>{let[z,K,X]=O,Y=W+4+D*ws;x.writeUInt16LE(z,Y),x.writeUInt32LE(K,Y+4),x.writeUInt32LE(X,Y+8)});let ai=new Checksum("sha1");return ai.update(x.slice(_+g)),b.from(ai.getDigest()).copy(x,_),x.writeUInt32LE(Dh(x,_),p),x}};function kh(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return b.from([0].concat(Ce(e.length)).concat(Ce(n.length)).concat(Ce(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ce(s)).concat(Ce(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ce(s)).concat(Ce(l)).concat(Ce(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ce(s)).concat(Ce(l)).concat([0]),[])))}function xh(t){let{thrownTypes:e}=t;return b.from([Lh].concat(Ce(t.type)).concat([1]).concat(Ce(t.value)).concat([Ih,e.length]).concat(e.reduce((n,r)=>(n.push(Ch,r),n),[])))}function Mh(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(T=>{let{name:F,superClass:B,sourceFileName:V}=T;e.add("this"),e.add(F),n.add(F),e.add(B),n.add(B),e.add(V),T.interfaces.forEach(U=>{e.add(U),n.add(U)}),T.fields.forEach(U=>{let[H,oe]=U;e.add(H),e.add(oe),n.add(oe),o.push([T.name,oe,H])}),T.methods.some(([U])=>U==="<init>")||(T.methods.unshift(["<init>","V",[]]),l.add(F)),T.methods.forEach(U=>{let[H,oe,ae,he=[],te]=U;e.add(H);let de=c(oe,ae),ne=null;if(he.length>0){let le=he.slice();le.sort(),ne=le.join("|");let Me=s[ne];Me===void 0&&(Me={id:ne,types:le},s[ne]=Me),e.add(fo),n.add(fo),he.forEach(Mt=>{e.add(Mt),n.add(Mt)}),e.add("value")}if(i.push([T.name,de,H,ne,te]),H==="<init>"){a.add(F+"|"+de);let le=B+"|"+de;l.has(F)&&!a.has(le)&&(i.push([B,de,H,null,0]),a.add(le))}})});function c(T,F){let B=[T].concat(F),V=B.join("|");if(r[V]!==void 0)return V;e.add(T),n.add(T),F.forEach(H=>{e.add(H),n.add(H)});let U=B.map(Fh).join("");return e.add(U),r[V]=[V,U,T,F],V}let d=Array.from(e);d.sort();let f=d.reduce((T,F,B)=>(T[F]=B,T),{}),h=Array.from(n).map(T=>f[T]);h.sort(Cs);let u=h.reduce((T,F,B)=>(T[d[F]]=B,T),{}),m=Object.keys(r).map(T=>r[T]);m.sort(Rh);let p={},_=m.map(T=>{let[,F,B,V]=T,U;if(V.length>0){let H=V.join("|");U=p[H],U===void 0&&(U={types:V.map(oe=>u[oe]),offset:-1},p[H]=U)}else U=null;return[f[F],u[B],U]}),g=m.reduce((T,F,B)=>{let[V]=F;return T[V]=B,T},{}),y=Object.keys(p).map(T=>p[T]),I=o.map(T=>{let[F,B,V]=T;return[u[F],u[B],f[V]]});I.sort(Ph);let S=i.map(T=>{let[F,B,V,U,H]=T;return[u[F],g[B],f[V],U,H]});S.sort(jh);let N=Object.keys(s).map(T=>s[T]).map(T=>({id:T.id,type:u[fo],value:f.value,thrownTypes:T.types.map(F=>u[F]),offset:-1})),P=N.map(T=>({id:T.id,items:[T],offset:-1})),A=P.reduce((T,F,B)=>(T[F.id]=B,T),{}),k={},w=[],M=t.map(T=>{let F=u[T.name],B=Wt,V=u[T.superClass],U,H=T.interfaces.map(W=>u[W]);if(H.length>0){H.sort(Cs);let W=H.join("|");U=k[W],U===void 0&&(U={types:H,offset:-1},k[W]=U)}else U=null;let oe=f[T.sourceFileName],ae=S.reduce((W,we,Be)=>{let[Qe,Ze,_t,x,pe]=we;return Qe===F&&W.push([Be,_t,x,Ze,pe]),W},[]),he=null,te=ae.filter(([,,W])=>W!==null).map(([W,,we])=>[W,P[A[we]]]);te.length>0&&(he={methods:te,offset:-1},w.push(he));let de=I.reduce((W,we,Be)=>{let[Qe]=we;return Qe===F&&W.push([Be>0?1:0,Wt]),W},[]),ne=f["<init>"],le=ae.filter(([,W])=>W===ne).map(([W,,,we])=>{if(l.has(T.name)){let Be=-1,Qe=S.length;for(let Ze=0;Ze!==Qe;Ze++){let[_t,x,pe]=S[Ze];if(_t===V&&pe===ne&&x===we){Be=Ze;break}}return[W,Wt|_s,Be]}else return[W,Wt|_s|po,-1]}),Me=Oh(ae.filter(([,W])=>W!==ne).map(([W,,,,we])=>[W,we|Wt|po]));return{index:F,accessFlags:B,superClassIndex:V,interfaces:U,sourceFileIndex:oe,annotationsDirectory:he,classData:{instanceFields:de,constructorMethods:le,virtualMethods:Me,offset:-1}}}),j=Object.keys(k).map(T=>k[T]);return{classes:M,interfaces:j,fields:I,methods:S,protos:_,parameters:y,annotationDirectories:w,annotationSets:P,throwsAnnotations:N,types:h,strings:d}}function Oh(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Cs(t,e){return t-e}function Rh(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Ph(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function jh(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Fh(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ce(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function ho(t,e){let n=t%e;return n===0?t:t+e-n}function Dh(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Is=Nh;var $h=1,mo=null,Ls=null;function Ts(t){mo=t}function go(t,e,n){let r=wt(t);return r===null&&(t.indexOf("[")===0?r=bo(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=Bh(t,e,n))),Object.assign({className:t},r)}var As={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ne,toJni:Ne,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ne,toJni:Ne,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ne,toJni:Ne,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ne,toJni:Ne,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Uh=new Set(Object.values(As).map(t=>t.name));function wt(t){let e=As[t];return e!==void 0?e:null}function Bh(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Vh(n):o=zh(t,e,n),r[t]=o),o}function Vh(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function zh(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:it(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Hh=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Gh("["+e,n),t),{});function Gh(t,e){let n=E.prototype,r=Kh(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return qh(i,e)},fromJni(i,s,l){return Zh(i,o,s,l)},toJni(i,s){return Wh(i,o,s)}}}function bo(t,e,n){let r=Hh[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=go(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Uh.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,h){if(d.isNull())return null;let u=[],m=f.getArrayLength(d);for(let p=0;p!==m;p++){let _=f.getObjectArrayElement(d,p);try{u.push(i.fromJni(_,f))}finally{f.deleteLocalRef(_)}}try{u.$w=n.cast(d,n.use(c),h)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),h)}return u.$dispose=Jh,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let h=d.$w;if(h!==void 0)return h.$h;let u=d.length,p=n.use(o).$borrowClassHandle(f);try{let _=f.newObjectArray(u,p.value,NULL);f.throwIfExceptionPending();for(let g=0;g!==u;g++){let y=i.toJni(d[g],f);try{f.setObjectArrayElement(_,g,y)}finally{i.type==="pointer"&&f.getObjectRefType(y)===$h&&f.deleteLocalRef(y)}f.throwIfExceptionPending()}return _}finally{p.unref(f)}}}}function Jh(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Zh(t,e,n,r){if(t.isNull())return null;let o=wt(e.typeName),i=n.getArrayLength(t);return new An(t,e,o,i,n,r)}function Wh(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=wt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function qh(t,e){if(t===null)return!0;if(t instanceof An)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=wt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function An(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Ls)}Ls={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(An.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new An(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=mo.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=mo.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function it(t){return"L"+t.replace(/\./g,"/")+";"}function Kh(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ne(t){return t}var Yh=4,{ensureClassInitialized:Ns,makeMethodMangler:Ps}=Ln,Xh=8,vo=1,Kt=2,Ge=3,yo=1,wo=2,Nn=1,js=2,ks=Symbol("PENDING_USE"),xs="/data/local/tmp",{getCurrentThreadId:xn,pointerSize:qt}=Process,be={state:"empty",factories:[],loaders:null,Integer:null},Z=null,ee=null,Fs=null,Ds=null,$s=null,Us=null,Bs=null,Ms=null,Eo=null,Ct=new Map,qe=class t{static _initialize(e,n){Z=e,ee=n,Fs=n.flavor==="art",n.flavor==="jvm"&&(Ns=ls,Ps=ds)}static _disposeAll(e){be.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=bp(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Io(i,e),i}constructor(){this.cacheDir=xs,this.codeCacheDir=xs+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Zt(10,ep),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],be.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),to(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&be.state==="ready"&&this===be.factories[0]&&Io(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Z.getEnv(),{_loader:s}=this,l=s!==null?np(e,s,i):tp(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===ks;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=ks),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Qh(),i=Object.create(To.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Ns(r,a),i.$l=ot.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Z.getEnv();return e.$clone(n)}cast(e,n,r){let o=Z.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Nn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Nn,r,!1);return i.$r=Script.bindWeak(i,Z.makeHandleDestructor(e)),i}array(e,n){let r=Z.getEnv(),o=wt(e);o!==null&&(e=o.name);let i=bo("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Z.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],h={name:it(l),sourceFileName:Ep(l),superClass:it(c.$n),interfaces:a.map(w=>it(w.$n)),fields:d,methods:f},u=a.slice();a.forEach(w=>{Array.prototype.slice.call(w.class.getInterfaces()).forEach(M=>{let j=this.cast(M,o).getCanonicalName();u.push(this.use(j))})});let m=e.fields||{};Object.getOwnPropertyNames(m).forEach(w=>{let M=this._getType(m[w]);d.push([w,M.name])});let p={},_={};u.forEach(w=>{let M=w.$borrowClassHandle(n);r.push(M);let j=M.value;w.$ownMembers.filter(T=>w[T].overloads!==void 0).forEach(T=>{let F=w[T],B=F.overloads,V=B.map(U=>Os(T,U.returnType,U.argumentTypes));p[T]=[F,V,j],B.forEach((U,H)=>{let oe=V[H];_[oe]=[U,j]})})});let g=e.methods||{},I=Object.keys(g).reduce((w,M)=>{let j=g[M],T=M==="$init"?"<init>":M;return j instanceof Array?w.push(...j.map(F=>[T,F])):w.push([T,j]),w},[]),S=[];I.forEach(([w,M])=>{let j=Ge,T,F,B=[],V;if(typeof M=="function"){let ae=p[w];if(ae!==void 0&&Array.isArray(ae)){let[he,te,de]=ae;if(te.length>1)throw new Error(`More than one overload matching '${w}': signature must be specified`);delete _[te[0]];let ne=he.overloads[0];j=ne.type,T=ne.returnType,F=ne.argumentTypes,V=M;let le=n.toReflectedMethod(de,ne.handle,0),Me=s(n.handle,le,i.getGenericExceptionTypes);B=Lo(n,Me).map(it),n.deleteLocalRef(Me),n.deleteLocalRef(le)}else T=this._getType("void"),F=[],V=M}else{if(M.isStatic&&(j=Kt),T=this._getType(M.returnType||"void"),F=(M.argumentTypes||[]).map(te=>this._getType(te)),V=M.implementation,typeof V!="function")throw new Error("Expected a function implementation for method: "+w);let ae=Os(w,T,F),he=_[ae];if(he!==void 0){let[te,de]=he;delete _[ae],j=te.type,T=te.returnType,F=te.argumentTypes;let ne=n.toReflectedMethod(de,te.handle,0),le=s(n.handle,ne,i.getGenericExceptionTypes);B=Lo(n,le).map(it),n.deleteLocalRef(le),n.deleteLocalRef(ne)}}let U=T.name,H=F.map(ae=>ae.name),oe="("+H.join("")+")"+U;f.push([w,U,H,B,j===Kt?Xh:0]),S.push([w,oe,j,T,F,V])});let N=Object.keys(_);if(N.length>0)throw new Error("Missing implementation for: "+N.join(", "));let P=kn.fromBuffer(Is(h),this);try{P.load()}finally{P.file.delete()}let A=this.use(e.name),k=I.length;if(k>0){let w=3*qt,M=Memory.alloc(k*w),j=[],T=[];S.forEach(([V,U,H,oe,ae,he],te)=>{let de=Memory.allocUtf8String(V),ne=Memory.allocUtf8String(U),le=Vs(V,A,H,oe,ae,he);M.add(te*w).writePointer(de),M.add(te*w+qt).writePointer(ne),M.add(te*w+2*qt).writePointer(le),T.push(de,ne),j.push(le)});let F=A.$borrowClassHandle(n);r.push(F);let B=F.value;n.registerNatives(B,M,k),n.throwIfExceptionPending(),A.$nativeMethods=j}return A}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Z.getEnv(),{flavor:o}=ee;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=ee["art::gc::Heap::VisitObjects"]===void 0;if(i&&ee["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Te(Z,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=ee,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((g,y,I,S)=>(I.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let h=Memory.alloc(Yh),u=Memory.alloc(qt);i.getObjectsWithTags(1,f,h,u,NULL);let m=h.readS32(),p=u.readPointer(),_=[];for(let g=0;g!==m;g++)_.push(p.add(g*qt).readPointer());i.deallocate(p);try{for(let g of _){let y=this.cast(g,o);if(r.onMatch(y)==="stop")break}r.onComplete()}finally{_.forEach(g=>{n.deleteLocalRef(g)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=zt.$new(r,Z),l,a=i.$borrowClassHandle(n);try{let h=ee["art::JavaVMExt::DecodeGlobal"](ee.vm,r,a.value);l=s.newHandle(h)}finally{a.unref(n)}let c=0,d=Vt.$new();ee["art::gc::Heap::GetInstances"](ee.artHeap,s,l,c,d);let f=d.handles.map(h=>n.newGlobalRef(h));d.$delete(),s.$delete();try{for(let h of f){let u=this.cast(h,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(h=>{n.deleteGlobalRef(h)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=ee["art::JavaVMExt::AddGlobalRef"],a=ee.vm,c,d=i.$borrowClassHandle(n);try{c=ee["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=ao(c,h=>{s.push(l(a,r,h))});ee["art::gc::Heap::VisitObjects"](ee.artHeap,f,NULL);try{for(let h of s){let u=this.cast(h,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(h=>{n.deleteGlobalRef(h)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(ee.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,h=>{let u=new X86Writer(h,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return ee.addLocalReference=d,Z.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){ee.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=Ln,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=ee.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let h=d.toMatchPattern(),u=ee.dvmHeapSourceGetBase(),p=ee.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,p,h,{onMatch:(_,g)=>{ee.dvmIsValidObject(_)&&Z.perform(y=>{let I=y.handle.add(a).readPointer(),S,N=ee.addLocalReference(I,_);try{S=s.cast(N,o)}finally{y.deleteLocalRef(N)}if(r.onMatch(S)==="stop")return"stop"})},onError(_){},onComplete(){r.onComplete()}})}}openClassFile(e){return new kn(e,null,this)}_getType(e,n=!0){return go(e,n,this)}};function Qh(){return function(t,e,n,r){return To.call(this,t,e,n,r)}}function To(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Z.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Ds)}Ds={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(To.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Z.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Z.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Z.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Z.getEnv(),e=this.$s.$C;return new e(this.$h,js,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Z.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=rp(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Z.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Z.getEnv(),o=this.$borrowClassHandle(r);try{n=op(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Ao(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Z.getEnv(),l=this.$borrowClassHandle(s);try{n=ip(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Ao(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Ao.prototype.ref=function(){return this.refs++,this};Ao.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function ep(t,e){t.unref(e)}function tp(t){let e=t.replace(/\./g,"/");return function(n){let r=xn();Hs(r);try{return n.findClass(e)}finally{Gs(r)}}}function np(t,e,n){return Eo===null&&(Ms=n.vaMethod("pointer",["pointer"]),Eo=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=xn();Hs(i);try{let s=Ms(r.handle,e.$h,Eo,o);return r.throwIfExceptionPending(),s}finally{Gs(i),r.deleteLocalRef(o)}}}function rp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function op(t,e,n){let{$n:r,$f:o}=e,i=yp(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],f=[],h=o._getType(r,!1),u=o._getType("void",!1),m=a(n.handle,t,s.getDeclaredConstructors);try{let p=n.getArrayLength(m);if(p!==0)for(let _=0;_!==p;_++){let g,y,I=n.getObjectArrayElement(m,_);try{g=n.fromReflectedMethod(I),y=a(n.handle,I,l.getGenericParameterTypes)}finally{n.deleteLocalRef(I)}let S;try{S=Lo(n,y).map(N=>o._getType(N))}finally{n.deleteLocalRef(y)}d.push(St(i,e,vo,g,h,S,n)),f.push(St(i,e,Ge,g,u,S,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let g=n.javaLangObject(),y=n.getMethodId(g,"<init>","()V");d.push(St(i,e,vo,y,h,[],n)),f.push(St(i,e,Ge,y,u,[],n))}}finally{n.deleteLocalRef(m)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:So(d),initOnly:So(f)}}function ip(t,e,n,r,o){return e.startsWith("m")?sp(t,e,n,r,o):_p(t,e,n,r,o)}function sp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(h=>{let u=h[0]==="s"?Kt:Ge,m=ptr(h.substr(1)),p,_=[],g=o.toReflectedMethod(n,m,u===Kt?1:0);try{let y=!!c(o.handle,g,l.isVarArgs),I=a(o.handle,g,l.getGenericReturnType);o.throwIfExceptionPending();try{p=i._getType(o.getTypeName(I))}finally{o.deleteLocalRef(I)}let S=a(o.handle,g,l.getParameterTypes);try{let N=o.getArrayLength(S);for(let P=0;P!==N;P++){let A=o.getObjectArrayElement(S,P),k;try{k=y&&P===N-1?o.getArrayTypeName(A):o.getTypeName(A)}finally{o.deleteLocalRef(A)}let w=i._getType(k);_.push(w)}}finally{o.deleteLocalRef(S)}}catch{return null}finally{o.deleteLocalRef(g)}return St(t,r,u,m,p,_,o)}).filter(h=>h!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&fp(d);let f=So(d);return function(h){return f}}function So(t){let e=ap();return Object.setPrototypeOf(e,$s),e._o=t,e}function ap(){let t=function(){return t.invoke(this,arguments)};return t}$s=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Co(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return st(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return st(this),this._o[0].implementation},set(t){st(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return st(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return st(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return st(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return st(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Ge&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Co(this.methodName,this.overloads,"argument types do not match any of:")}}});function Os(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function st(t){let e=t._o;e.length>1&&Co(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Co(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function St(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(h=>h.type);s===null&&(s=Z.getEnv());let d,f;return n===Ge?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):n===Kt?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),lp([t,e,n,r,o,i,d,f])}function lp(t){let e=cp();return Object.setPrototypeOf(e,Us),e._p=t,e}function cp(){let t=function(){return t.invoke(this,arguments)};return t}Us=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===vo)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Z),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,f=Vs(i,s,l,c,d,t,this),h=Ps(a);f._m=h,this._r=f,h.replace(f,l===Ge,d,Z,ee),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return St(...e,null,t)}},invoke:{value(t,e){let n=Z.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Ge,c=e.length,d=2+c;n.pushLocalFrame(d);let f=null;try{let h;a?h=t.$getHandle():(f=t.$borrowClassHandle(n),h=f.value);let u,m=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,ee),Fs&&l._c.has(xn())&&(m=js));let p=[n.handle,h,u];for(let y=0;y!==c;y++)p.push(s[y].toJni(e[y],n));let _;m===Nn?_=r[6]:(_=r[7],a&&p.splice(2,0,t.$copyClassHandle(n)));let g=_.apply(null,p);return n.throwIfExceptionPending(),i.fromJni(g,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Vs(t,e,n,r,o,i,s=null){let l=new Set,a=dp([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function dp(t){return function(){return up(arguments,t)}}function up(t,e){let n=new E(t[0],Z),[r,o,i,s,l,a,c,d]=e,f=[],h;if(i===Ge){let p=o.$C;h=new p(t[1],Nn,n,!1)}else h=o;let u=xn();n.pushLocalFrame(3);let m=!0;Z.link(u,n);try{d.add(u);let p;c===null||!Ct.has(u)?p=a:p=c;let _=[],g=t.length-2;for(let S=0;S!==g;S++){let P=l[S].fromJni(t[2+S],n,!1);_.push(P),f.push(P)}let y=p.apply(h,_);if(!s.isCompatible(y))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let I=s.toJni(y,n);return s.type==="pointer"&&(I=n.popLocalFrame(I),m=!1,f.push(y)),I}catch(p){let _=p.$h;return _!==void 0?n.throw(_):Script.nextTick(()=>{throw p}),s.defaultValue}finally{Z.unlink(u),m&&n.popLocalFrame(NULL),d.delete(u),f.forEach(p=>{if(p===null)return;let _=p.$dispose;_!==void 0&&_.call(p)})}}function fp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(hp([e,n]))}function hp(t){let e=pp();return Object.setPrototypeOf(e,Bs),e._p=t,e}function pp(){return function(){return this}}Bs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function _p(t,e,n,r,o){let i=e[2]==="s"?yo:wo,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===yo?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,h,u=d.type;return i===yo?(f=o.getStaticField(u),h=o.setStaticField(u)):(f=o.getField(u),h=o.setField(u)),mp([i,d,s,f,h])}function mp(t){return function(e){return new zs([e].concat(t))}}function zs(t){this._p=t}Object.defineProperties(zs.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Z.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===wo){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Z.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===wo){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var kn=class t{static fromBuffer(e,n){let r=Rs(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),gp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Z.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Rs(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Rs(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function gp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function bp(){switch(be.state){case"empty":{be.state="pending";let t=be.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");be.loaders=e.$new(),be.Integer=n;let r=t.loader;return r!==null&&Io(t,r),be.state="ready",be}case"pending":do Thread.sleep(.05);while(be.state==="pending");return be;case"ready":return be}}function Io(t,e){let{factories:n,loaders:r,Integer:o}=be,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Hs(t){let e=Ct.get(t);e===void 0&&(e=0),e++,Ct.set(t,e)}function Gs(t){let e=Ct.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?Ct.delete(t):Ct.set(t,e)}function yp(t){return t.slice(t.lastIndexOf(".")+1)}function Lo(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Ep(t){let e=t.split(".");return e[e.length-1]+".java"}var vp=4,Js=Process.pointerSize,No=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=qe,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Jt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Re(e);return this.vm=n,Ts(n),qe._initialize(n,e),this.classFactory=new qe,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{qe._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Re.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Ht()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ge("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(vp),l=Memory.alloc(Js);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*Js).readPointer());o.deallocate(c);try{for(let f of d){let h=i.getClassName(f);e.onMatch(h,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Te(n,o,l=>{let a=Xr(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Te(r,i,f=>{let h=Qr(u=>(a.push(c(d,f,u)),!0));Yr(()=>{s(o.artClassLinker.address,h)})});try{a.forEach(f=>{let h=n.cast(f,l);e.onMatch(h)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let h=0;h<f;h+=i){let m=d.add(h).add(4).readPointer();if(m.isNull()||m.equals(r))continue;let _=m.add(24).readPointer().readUtf8String();if(_.startsWith("L")){let g=_.substring(1,_.length-1).replace(/\//g,".");e.onMatch(g)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return ot.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Zs(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Zs(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let h=e.use("android.app.LoadedApk").makeApplication;h.implementation=function(u,m){return i||(i=!0,Ws(e,this),o._performPendingVmOps()),h.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,Ws(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return eo(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return oo(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return io(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return ro(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Zs(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ws(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var ko=new No;Script.bindWeak(ko,()=>{ko._dispose()});var C=ko;var wp="iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABi0lEQVR4nO2Z0ZGCMBRF7+7Yx6YUSrETZiuxFOyE7cT9IHdGGQgEEt5L8s4MP4J4z1F/FDAMQxDnjyYZALz80aOxEO/yzUVYkm8mQki++gh75KuNsCY/AHisnKsmQkieVBthjzypLkKMPKkmwhF5UnyEM/Kk2Agp5ElxEVLKk2Ii5JAn6iPklCdqI1whT9RFuFKeqIkgIU/EI0jKE7EIGuTJ5RE0yZPLImiUJ9kjaJYn2SKUIE+SRyhJniSLUKI8OR2hZHlyOEIN8iQ6Qk3yZHeEGuXJZoR+5YKQvMu1NhNrEe7A8rsfkufNRgBdpsExdJi2jJi2rbEUYQCmCnvlY669ivkb2AWunUfoeaLzJ+8bLza/wXhoclpGfG4KfQqAmevNP/j0Rws88eb6LTZDCRZAeoA0FkB6gDQWQHqANBZAeoA0FkB6gDQWQHqANBZAeoA0zQe4bV+yiUtwDzHOBnDQ8bPYYZr/CsQG+MsxoiQclv9g0HR0MUJfUfoTzr/Iz4Hn5uZXeoBhFMY/UBfJFoTHTzoAAAAASUVORK5CYII=",Sp="iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAlpJREFUeF7t2911wiAUB/DcbEHy0HYTnaQ6Se0k2kmaTlJfErbw9uAxPZpAhPBxiV4fNQX+PxAipFA8+QuePH/BAJQjQEr5quoXQhyp2kE2Arqu+y6KYqWCI+KuLMsvCggSgOvwfc9TISQH0IWnREgKMBWeCiEZgE14CoQkABPhG0Q8AsBmuAqkmhOiA0yFr6pqrYK3bbunQogKYBO+73kqhGgALuEpEaIAzAlPhRAcwCc8BUJQgBDhUyMEAwgZPiVCEIAY4VMheAPEDJ8CwQsgRfjYCLMBUoaPiTALgCJ8LARnAMrwMRCcAHIIHxrBGiCn8CERrAByDB8K4S5AzuFDIEwCLCG8L4IRYEnhfRC0AEsMPxdhBLDk8HMQbgAeIbwrwj/AI4V3QTgDPGJ4WwRo2/YDAHaa4+mm37cffqaOtSlOcjVttHrLtOUOAFsw9L4x/FVh6kRnK4RorFoR6SIp5QoR96p4RGzqut7qqjIgNCCl3PQFXP5wquetr42Ud1TssAMBYG3qlCGCOn47zwFK8XQ6vZdl+SOEOJgar1E8VlX1liqsrp6u636Lojg/aXIZBQfTKNBlvftb4LrSRwAYIjKAy/DlETA+xl7cHMBfgYEAzwE8BzgI8CTIk+DoYSZeBZZ2K8zLIC+DtwJ8H+CwCuqe6ORJkCfBhW2IBF8F1BaUy9co9LWIqP71xnpHKDRA6Dze5SHi5JYYA3jeB5jOELx7LlQBUUeAOhBBRLULm+1raltc12inG6HLtrKacNQ2+ktuCnVdf7q2yRnAtYLcr2eA3Hsodvv+AJ1R/+gX3AgGAAAAAElFTkSuQmCC",qs=64,Yt=48,Ks=null,Ys=null;function Xs(t,e){let n=t?Ys:Ks;if(n!==null)return n;try{let r=C.use("android.util.Base64"),o=C.use("android.graphics.BitmapFactory"),i=C.use("java.lang.String"),s=t?Sp:wp,l=r.decode.overload("java.lang.String","int").call(r,i.$new(s),r.NO_WRAP.value),a=o.decodeByteArray(l,0,l.length);if(a===null||Number(a.getWidth())!==qs||Number(a.getHeight())!==qs)return e(`home_icon_decode_failed night=${t} reason=invalid_bitmap`),null;let c=C.retain(a);return t?Ys=c:Ks=c,c}catch(r){return e(`home_icon_decode_failed night=${t} error=${r}`),null}}function xo(t,e,n,r){let o=Xs(e,r);if(o===null)return null;try{let i=C.use("android.widget.ImageView"),s=C.use("android.widget.ImageView$ScaleType"),l=C.use("java.lang.String"),a=i.$new(t);return a.setScaleType(s.CENTER_INSIDE.value),a.setAdjustViewBounds(!1),a.setImageBitmap(o),a.setTag(l.$new(n)),a.setClickable(!1),a.setFocusable(!1),a}catch(i){return r(`home_icon_view_create_failed night=${e} error=${i}`),null}}function Qs(t,e,n,r){let o=Xs(e,r);if(o===null)return!1;try{let i=C.use("android.widget.ImageView"),s=C.cast(t,i);return s.setImageBitmap(o),s.invalidate(),r(`home_icon_bitmap_applied reason=${n} night=${e}`),!0}catch(i){return r(`home_icon_bitmap_apply_failed reason=${n} night=${e} error=${i}`),!1}}var Mo="dock_rear_door_panel",Oo="dock_rear_door";function ea(t){let e=!1,n=!1;function r(_){try{return!!_()}catch{return!1}}function o(_){try{let g=Number(_.getId());return g>0?String(_.getResources().getResourceName(g)):""}catch{return""}}function i(_,g){let y=o(_);return y===g||y.endsWith(`/${g}`)}function s(_){return i(_,Mo)||i(_,Oo)}function l(_,g){let y=C.use("android.view.ViewGroup");function I(S){if(S==null)return null;if(i(S,g))return S;try{let N=C.cast(S,y),P=Number(N.getChildCount());for(let A=0;A<P;A+=1){let k=I(N.getChildAt(A));if(k!==null)return k}}catch{}return null}return I(_)}function a(_){return r(()=>_.hasOnClickListeners())}function c(){let _=t.findNavigationBarView();if(_===null)return t.log("rear_door_confirm_forward_failed reason=navigation_bar_missing"),null;let g=l(_,Mo),y=l(_,Oo);return g!==null&&a(g)?{view:g,target:Mo}:y!==null&&a(y)?{view:y,target:Oo}:(g===null&&y===null?t.log("rear_door_confirm_forward_failed reason=target_missing"):t.log("rear_door_confirm_forward_failed reason=click_listener_missing"),null)}function d(_){return r(()=>_.isAttachedToWindow())?r(()=>_.isShown())?r(()=>_.isEnabled())?r(()=>_.isClickable())?a(_)?null:"click_listener_missing":"target_not_clickable":"target_disabled":"target_not_shown":"target_detached"}function f(){e=!1}function h(){f();let _=c();if(_===null)return;let g=d(_.view);if(g!==null){t.log(`rear_door_confirm_forward_failed reason=${g} target=${_.target}`);return}n=!0;try{let y=!!_.view.performClick();t.log(`rear_door_confirm_perform_click handled=${y} target=${_.target}`)}catch(y){t.log(`rear_door_confirm_forward_failed reason=perform_click_exception target=${_.target} error=${y}`)}finally{n=!1}}function u(){let _=globalThis,g=_[t.listenersKey];if(g!==void 0)return g;let y=C.use("android.content.DialogInterface$OnClickListener"),I=C.use("android.content.DialogInterface$OnCancelListener"),S=C.registerClass({name:`${t.listenerClassPrefix}Positive${Process.id}`,implements:[y],methods:{onClick(k,w){h()}}}),N=C.registerClass({name:`${t.listenerClassPrefix}Negative${Process.id}`,implements:[y],methods:{onClick(k,w){f(),t.log("rear_door_confirmation_cancelled")}}}),P=C.registerClass({name:`${t.listenerClassPrefix}Cancel${Process.id}`,implements:[I],methods:{onCancel(k){f(),t.log("rear_door_confirmation_dismissed")}}}),A={positive:S.$new(),negative:N.$new(),cancel:P.$new()};return _[t.listenersKey]=A,A}function m(_){if(e)return t.log("rear_door_confirmation_ignored reason=already_showing"),!0;try{let g=C.use("android.app.AlertDialog$Builder"),y=C.use("java.lang.String"),I=C.use("android.view.WindowManager$LayoutParams"),S=u(),N=g.$new(_.getContext());N.setTitle(y.$new("\u786E\u8BA4\u6253\u5F00\u540E\u5907\u7BB1\uFF1F")),N.setMessage(y.$new("\u8BF7\u786E\u8BA4\u8F66\u8F86\u5468\u56F4\u5B89\u5168")),N.setNegativeButton(y.$new("\u53D6\u6D88"),S.negative),N.setPositiveButton(y.$new("\u6253\u5F00"),S.positive);let P=N.create();P.setCanceledOnTouchOutside(!0),P.setOnCancelListener(S.cancel);let A=P.getWindow();return A!==null&&A.setType(t.windowType),e=!0,P.show(),A!==null&&A.setLayout(620,I.WRAP_CONTENT.value),t.log("rear_door_confirmation_shown"),!0}catch(g){return f(),t.log(`rear_door_confirmation_failed error=${g}`),!0}}function p(){let _=globalThis;if(_[t.installFlag]===!0)return;let g=C.use("android.view.View"),y=g.performClick.overload();y.implementation=function(){return!t.isHookEnabled()||n||!s(this)?!!y.call(this):m(this)};let I=g.dispatchTouchEvent.overload("android.view.MotionEvent");I.implementation=function(S){if(!t.isHookEnabled()||n||!s(this))return!!I.call(this,S);let N=C.use("android.view.MotionEvent");return Number(S.getActionMasked())===N.ACTION_UP.value&&m(this),!0},_[t.installFlag]=!0,t.log("hook_installed View.performClick/dispatchTouchEvent rear_door_confirmation")}return{install:p}}var ta="LF_HOME_XG510C",xt="opensource-systemui_home_button_xg510c_hook@fea70d17fa64ed54",Jn="home_button_xg510c",Ta="__LINGFANS_SYSTEMUI_HOME_BUTTON_XG510C_INSTALLED_VERSION__",Uo="debug.lf.systemui_home_xg510c_state",Bo="debug.lf.systemui_home_xg510c_pid",Vo="debug.lf.systemui_home_xg510c_version",zo="debug.lf.systemui_home_xg510c_mode",Aa="debug.lf.systemui_home_xg510c_enabled",Cp="debug.lf.systemui_home_xg510c_nav_button_found",Ip="debug.lf.systemui_home_xg510c_side_home_hidden",Lp="debug.lf.systemui_home_xg510c_leading_buttons_compacted",Tp="debug.lf.systemui_home_xg510c_home_rect",Ap="debug.lf.systemui_home_xg510c_click_delegate_ready",Np="debug.lf.systemui_home_xg510c_sidebar_translucent",kp="debug.lf.systemui_home_xg510c_sidebar_above_nav",Ho="installed",xp="debug.lf.systemui_home_cloud_state",Mp="debug.lf.systemui_home_cloud_pid",Op="debug.lf.systemui_home_cloud_version",Rp="debug.lf.systemui_home_cloud_mode",Pp="debug.lf.systemui_home_cloud_enabled",jp="debug.lf.systemui_home_cloud_nav_button_found",Fp="debug.lf.systemui_home_cloud_standalone_hidden",Dp="debug.lf.systemui_home_cloud_leading_buttons_compacted",$p="debug.lf.systemui_home_cloud_home_rect",Up="debug.lf.systemui_home_cloud_click_delegate_ready",Bp="debug.lf.systemui_home_cloud_sidebar_found",Vp="debug.lf.systemui_home_cloud_standalone_found",zp="debug.lf.systemui_home_cloud_dock_reattached",Hp="debug.lf.systemui_home_cloud_icon_only_applied",Gp="debug.lf.systemui_home_cloud_overlay_removed",Jp="debug.lf.systemui_home_cloud_takeover_ready",Go="com.android.systemui.plugin.dock.NavigationBarView",Zp="com.android.systemui.plugin.sidebar.SidebarManager",Na="com.android.systemui.plugin.statusbar.StatusBarIcon",ka="com.android.systemui.plugin.utils.CommonUtil",Wp="com.android.systemui.plugin.Constant$StatusBar",dt="DrawerConstraintLayout",Jo="__lf_navbar_left_home_xg510c__",Zo="__lf_navbar_left_home_icon__",It=102,qp=102,$n=1,Kp=42,kt=102,Ye=160,en=2021,xa=2024,Yp=40,Xp="debug.lf.systemui_navbar_white_last_mode",na="com.zzh.launcher50s.action.SYSTEMUI_NAVBAR_DAY_NIGHT_CHANGED",Qp="reason",e_="night",t_=48,n_=32,r_="Home",o_="desay.intent.action.click_dock",i_="desay.intent.action.click_home",ra="com.desaysv.launcher",ct=2,oa=[1500,3e3,6e3,12e3,24e3,48e3,96e3,192e3],Ro=!1,jo=!1,Mn="",Lt=null,Fn="",Xt=null,Ke=0,Un=0,On=!1,Fo=null,Rn=null,Pn=null,jn=null,Qt=null,Do="",Ma=null,s_=null,ia="",Bn="",Vn=new Set,Oa=null,Ra=null,sa=!1,at=null,Tt=null,me={FULL:"full",RECOVER:"recover",LIGHT:"light",VERIFY:"verify"},At=new Map,lt=new Map,Nt=new Map;function Pa(){return{navButtonFound:!1,sideHomeHidden:!1,sidebarTranslucent:!1,sidebarAboveNav:!1,leadingButtonsCompacted:!1,homeRect:"",clickDelegateReady:!1,compactedCount:0,compactedExpected:4,clickDelegate:""}}function v(t){if(console.log(`${ta} ${t}`),!!C.available)try{C.use("android.util.Log").i(ta,t)}catch{}}function Fe(t){if(t==null)return"";try{return String(t)}catch(e){return`string_error:${e}`}}function ja(t){return t.toLowerCase()}function $(t){try{return t()}catch(e){return v(`java_op_failed error=${e}`),null}}function ve(t){return $(()=>Fe(t.getClass().getName()))??""}function a_(t){return $(()=>{let e=Number(t.getId());return e<=0?"":Fe(t.getResources().getResourceName(e))})??""}function Wo(t){return $(()=>Fe(t.getTag()))??""}function De(t){return $(()=>Number(t.getWidth()))??0}function nn(t){return $(()=>Number(t.getHeight()))??0}function l_(t){return $(()=>Number(t.getLeft()))??0}function ft(t){return $(()=>Number(t.getVisibility()))??-1}function rn(t){return $(()=>Number(t.getAlpha()))??1}function qo(t){return $(()=>Number(t.getTranslationX()))??0}function c_(t){return $(()=>Number(t.getTranslationY()))??0}function d_(t){return $(()=>!!t.isEnabled())??!1}function u_(t){return $(()=>!!t.isClickable())??!1}function f_(t){return $(()=>!!t.isLongClickable())??!1}function Ko(t){return $(()=>!!t.isAttachedToWindow())??!1}function se(t){return $(()=>Fe(t.hashCode()))??""}function zn(t){try{return C.retain(t)}catch{return t}}function h_(t,e){if(t==null)return;let n=se(t);n.length===0||At.has(n)||(At.set(n,{view:zn(t),visibility:ft(t),alpha:rn(t),enabled:d_(t),clickable:u_(t),longClickable:f_(t)}),v(`sidebar_home_state_cached reason=${e} identity=${n}`))}function Yo(t,e){if(t==null)return;let n=se(t);n.length===0||Nt.has(n)||(Nt.set(n,{view:zn(t),translationX:qo(t),translationY:c_(t)}),v(`view_translation_cached reason=${e} identity=${n}`))}function Fa(){return C.use("android.graphics.Rect").$new()}function ht(t){return $(()=>{let e=Fa();return`${t.getGlobalVisibleRect(e)?"V":"H"}[${e.left.value},${e.top.value}][${e.right.value},${e.bottom.value}]`})??"rect_error"}function Hn(t){return t.startsWith("V[")}function aa(t){return $(()=>{let e=t.getResources().getConfiguration();return(Number(e.uiMode.value??e.uiMode)&t_)===n_})}function p_(){return $(()=>{let t=C.use("android.os.SystemProperties"),e=ja(String(t.get(Xp,"")));return e==="night"?!0:e==="day"?!1:null})}function __(){return $(()=>{let e=C.use("android.view.WindowManagerGlobal").getInstance(),n=e.getViewRootNames();for(let r=0;r<n.length;r+=1){if(ja(Fe(n[r])).indexOf("navigationbar")<0)continue;let i=e.getRootView(n[r]);if(i!=null)return i}return null})}function Xe(t=null){if(Fo!==null)return Fo;let e=p_();if(e!==null)return e;if(t!==null){let r=aa(t);if(r!==null)return r}let n=__();if(n!==null){let r=aa(n);if(r!==null)return r}return!1}function m_(t,e){return $(()=>Fe(t.getStringExtra(e)))??""}function g_(t,e){return $(()=>t.hasExtra(e)?!!t.getBooleanExtra(e,!1):null)}function la(){if(!On){On=!0;try{let t=C.use("android.app.ActivityThread"),e=C.use("android.content.IntentFilter"),n=C.use("android.content.BroadcastReceiver"),r=t.currentApplication();if(r===null){On=!1,v("daynight_receiver_register_failed reason=no_application_context");return}let o=C.registerClass({name:`com.lingfans.frida.SystemUiHomeXg510cDayNightReceiver${Process.id}_${Date.now()}`,superClass:n,methods:{onReceive:[{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(l,a){let c=m_(a,Qp),d=c.length>0?c:"broadcast",f=g_(a,e_);f!==null&&(Fo=f),v(`daynight_broadcast_received reason=${d} night=${f}`),Va(`broadcast_${d}`),xe(`daynight_${d}`,me.RECOVER),fa(`broadcast_${d}_120ms`,120),fa(`broadcast_${d}_350ms`,350),Kn(`daynight_${d}_350ms`,350,me.RECOVER)}}]}}).$new(),i=e.$new(na);r.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(r,o,i);let s=globalThis;s.__lingfansSystemUiHomeXg510cDayNightReceiver=o,v(`daynight_receiver_registered action=${na}`)}catch(t){On=!1,v(`daynight_receiver_register_failed error=${t}`)}}}function ke(t){return $(()=>{let e=Fa();return t.getGlobalVisibleRect(e)?Number(e.left.value):0})??0}function $e(t,e){return a_(t).endsWith(`/${e}`)}function b_(t,e){let n=C.use("android.view.ViewGroup");function r(o){if(e(o))return!0;try{let i=C.cast(o,n),s=Number(i.getChildCount());for(let l=0;l<s;l+=1)if(r(i.getChildAt(l)))return!0}catch{}return!1}return r(t)}function fe(t,e){let n=null;return b_(t,r=>e(r)?(n=r,!0):!1),n}function Je(){return $(()=>{let e=C.use("android.view.WindowManagerGlobal").getInstance(),n=e.getViewRootNames(),r=[];for(let o=0;o<n.length;o+=1){let i=Fe(n[o]);try{r.push({name:i,root:e.getRootView(i)})}catch(s){v(`root_read_failed name=${i} error=${s}`)}}return r})??[]}function Zn(){if(Rn!==null)return Rn;let t=C.enumerateClassLoadersSync();for(let e=0;e<t.length;e+=1){let n=t[e];try{let r=C.ClassFactory.get(n);return r.use(Go),Rn=r,v(`plugin_class_loader_matched index=${e} loader=${Fe(n)}`),Rn}catch{}}throw new Error("plugin_class_loader_not_found")}function Wn(){let t=Je();for(let e=0;e<t.length;e+=1){let n=t[e];if(n.name.indexOf("NavigationBar")<0)continue;let r=fe(n.root,o=>ve(o)===Go);if(r!==null)return r}return null}var ca=ea({log:v,isHookEnabled:Ue,findNavigationBarView:Wn,installFlag:"__lfSystemUiHomeButtonXg510cRearDoorConfirmHookInstalled",listenersKey:"__lfSystemUiHomeButtonXg510cRearDoorDialogListeners",listenerClassPrefix:"com.lingfans.frida.Xg510cRearDoorConfirmV3",windowType:xa});function Da(t){return t==null?null:$(()=>t.getRootView())??t}function y_(t){if(t!=null)try{Ma=C.retain(t)}catch(e){v(`retain_sidebar_home_failed error=${e}`)}}function E_(t,e){if(t==null)return;let n=se(t);if(!(n.length===0||n===ia))try{s_=C.retain(t),ia=n,Bn="",v(`sidebar_root_bound reason=${e} class=${ve(t)} size=${De(t)}x${nn(t)} rect=${ht(t)}`)}catch(r){v(`retain_sidebar_root_failed reason=${e} error=${r}`)}}function Xo(t,e){E_(t.root,e),t.homeView!==null&&(y_(t.homeView),h_(t.homeView,e))}function Gn(t){return t==="startup"||t==="already_installed"||t==="nav_attach"||t.indexOf("daynight")>=0||t.indexOf("sidebar_init_view")>=0?me.FULL:t.indexOf("verify")>=0||t.indexOf("180ms")>=0?me.VERIFY:me.LIGHT}function da(t){return t===me.FULL?4:t===me.RECOVER?3:t===me.VERIFY?2:1}function ua(t,e){return da(t)>=da(e)?t:e}function v_(t){return t.navButtonFound&&t.sideHomeHidden&&t.sidebarTranslucent&&t.sidebarAboveNav&&t.leadingButtonsCompacted&&t.clickDelegateReady&&Hn(t.homeRect)}function $a(t){return fe(t,e=>$e(e,"dock_rear_door_panel"))}function Qo(t){return fe(t,e=>$e(e,"dock_rear_door"))}function Ua(t){return fe(t,e=>$e(e,"hvac_ac_panel"))}function ei(t){return fe(t,e=>$e(e,"hvac_ac"))}function Ba(t){return fe(t,e=>$e(e,"hvac_wind_loop"))}function ut(t){return fe(t,e=>Wo(e)===Jo)}function ti(t){return fe(t,e=>Wo(e)===Zo)}function qn(t,e,n){let r=ti(t);if(r===null)return!1;let o=Qs(r,e,n,v);return o&&$(()=>t.invalidate()),o}function fa(t,e){setTimeout(()=>{C.scheduleOnMainThread(()=>{Va(t)})},e)}function Va(t){let e=Xe(),n=0;$(()=>{let o=C.use("android.view.WindowManagerGlobal").getInstance(),i=o.getViewRootNames();for(let s=0;s<i.length;s+=1){let l=o.getRootView(i[s]);if(l==null)continue;let a=fe(l,c=>Wo(c)===Jo);a!==null&&qn(a,e,t)&&(n+=1)}}),v(`home_icon_refreshed reason=${t} night=${e} updated=${n}`)}function tn(t){if(t==null)return null;try{let e=t.getConstantState();if(e!=null){let n=e.newDrawable();if(n!=null)return n.mutate()}}catch{}return t}function za(t){let e=t??Ma;if(e==null)return null;try{let n=e.getBackground();if(n!=null)return tn(n)}catch{}try{let n=e.getRootView().getBackground();if(n!=null)return tn(n)}catch{}return null}function q(t,e){try{let n=t[e];return n==null?null:Number(n.value??n)}catch{return null}}function w_(t,e,n){try{let r=t[e];return r==null?!1:(r.value=n,!0)}catch{return!1}}function je(t,e,n){try{return t[e].value=n,!0}catch{return w_(t,e,n)}}function S_(t,e,n){if(t==null||e===null||e===void 0)return;let r=se(t);r.length===0||lt.has(r)||(lt.set(r,{root:zn(t),params:zn(e),width:q(e,"width")??0,height:q(e,"height")??0,gravity:q(e,"gravity")??0,x:q(e,"x")??0,y:q(e,"y")??0}),v(`sidebar_layout_state_cached reason=${n} identity=${r}`))}function Ha(t){return $(()=>{let e=C.use("android.view.WindowManagerGlobal").getInstance(),n=e.mViews.value,r=e.mParams.value,o=se(t),i=Number(n.size());for(let s=0;s<i;s+=1)if(se(n.get(s))===o)return C.cast(r.get(s),C.use("android.view.WindowManager$LayoutParams"));return null})}function ni(t){if(t==null)return!1;try{let e=C.cast(t,C.use("android.view.WindowManager$LayoutParams")),n=q(e,"width")??0,r=q(e,"type")??0;return n>=kt&&n<=Ye&&(r===xa||r===en)}catch{return!1}}function Ga(t,e=null){let n=t===null?0:q(t,"width")??0;if(n>=kt&&n<=Ye)return n;let r=e===null?0:De(e);return r>=kt&&r<=Ye?r:kt}function ri(t){return $(()=>{let e=C.use("android.graphics.Rect");for(let n=0;n<t.length;n+=1){let r=t[n];if(r.name.indexOf("NavigationBar")<0)continue;let o=e.$new();if(r.root.getGlobalVisibleRect(o)&&Number(o.top.value)>0)return Number(o.top.value);let i=nn(r.root),l=C.use("android.util.DisplayMetrics").$new(),a=r.root.getDisplay();if(a==null)continue;a.getRealMetrics(l);let c=Number(l.heightPixels.value??l.heightPixels);if(i>0&&c>i)return c-i}return 0})??0}function C_(t){return fe(t,e=>ve(e).indexOf(dt)>=0)??t}function pt(t=Je()){let e=[];for(let n=0;n<t.length;n+=1){let r=t[n];if(r.name.indexOf("SideBar")<0)continue;let o=Ha(r.root);if(!ni(o))continue;let i=De(r.root);if(i>0&&(i<kt||i>Ye))continue;let s=C_(r.root);e.push({name:r.name,root:r.root,content:s,homeView:fe(r.root,l=>$e(l,"dock_home")),params:o})}return e.sort((n,r)=>ha(r)-ha(n)),e}function ha(t){let e=q(t.params,"type")??0,n=ve(t.root),r=ve(t.content),o=0;return e===en&&(o+=100),n.indexOf(dt)>=0&&(o+=40),r.indexOf(dt)>=0&&(o+=20),t.homeView!==null&&(o+=10),o+=Math.min(9,Math.max(0,De(t.root)-kt)),o}function Dn(t){if(t==null)return null;try{let e=C.use("android.graphics.drawable.BitmapDrawable"),r=C.cast(t,e).getBitmap(),o=Math.max(0,Math.floor(Number(r.getWidth())/2)),i=Math.max(0,Math.floor(Number(r.getHeight())/2));return Number(r.getPixel(o,i))>>>24&255}catch{}try{let e=C.use("android.graphics.Bitmap"),n=C.use("android.graphics.Canvas"),r=C.use("android.graphics.Rect"),o=e.createBitmap(1,1,e.Config.ARGB_8888.value),i=n.$new(o),s=r.$new();t.copyBounds(s),t.setBounds(0,0,1,1),t.draw(i),t.setBounds(s);let l=Number(o.getPixel(0,0));return o.recycle(),l>>>24&255}catch{}try{return Number(t.getAlpha())}catch{return null}}function Ja(t){return t?Ra:Oa}function I_(t,e,n,r,o){let i=tn(e);if(i===null)return;let s=C.retain(i);t?Ra=s:Oa=s,v(`sidebar_bg_cached reason=${r} night=${t} alpha=${o} content=${se(n)}`)}function pa(t,e,n){let r=se(t);r.length>0&&!Vn.has(r)&&(Vn.add(r),Bn=r,v(`sidebar_content_bound reason=${n} content=${r} root=${se(e)}`))}function Za(t){let e=new Set,n=[t.content,t.root];for(let r=0;r<n.length;r+=1){let o=n[r];if(o==null)continue;let i=se(o);if(i.length>0&&e.has(i))continue;i.length>0&&e.add(i);let s=$(()=>o.getBackground()),l=Dn(s);if(s!==null&&l!==null)return{view:o,drawable:s,alpha:l}}return fe(t.root,r=>{let o=se(r);if(o.length>0&&e.has(o))return!1;o.length>0&&e.add(o);let i=$(()=>r.getBackground()),s=Dn(i);return i!==null&&s!==null})===null?null:(()=>{let r=null;return fe(t.root,o=>{let i=$(()=>o.getBackground()),s=Dn(i);return i!==null&&s!==null?(r={view:o,drawable:i,alpha:s},!0):!1}),r})()}function L_(t,e){let n=fe(t,r=>ve(r).indexOf("LinearLayoutCompat")>=0&&nn(r)>=500);n!==null&&$(()=>{let o=C.use("android.util.DisplayMetrics").$new(),i=n.getDisplay();if(i==null)return;i.getRealMetrics(o);let s=Number(o.heightPixels.value??o.heightPixels),l=Math.round(Yp*s/1080),a=Number(n.getTranslationY());Math.abs(a-l)<1||(Yo(n,`sidebar_buttons_${e}`),n.setTranslationY(l),n.requestLayout(),n.invalidate(),v(`sidebar_buttons_aligned reason=${e} topOffset=${l}`))})}function Wa(t,e){L_(t.content,e);let n=Xe(t.content),r=Za(t);if(r===null)return pa(t.content,t.root,e),v(`sidebar_bg_sample_failed reason=${e} night=${n} alpha=unknown`),!1;pa(r.view,t.root,e);let o=r.drawable,i=r.alpha;if(i!==null&&i>=0&&i<255)return I_(n,o,r.view,e,i),!0;if(i===255){let s=Ja(n);if(s!==null){let l=tn(s);if(l!==null)return $(()=>r.view.setBackground(l)),v(`sidebar_bg_replaced reason=${e} night=${n}`),!0}return v(`sidebar_bg_replace_failed reason=${e} night=${n} missing=cached_translucent`),!1}return v(`sidebar_bg_sample_failed reason=${e} night=${n} alpha=${i===null?"unknown":i}`),!1}function _a(t){try{let n=C.use("android.view.View")[t].overload("android.graphics.drawable.Drawable");return n.implementation=function(r){let o=r;if(Ue()&&(Bn.length>0||Vn.size>0)&&r!==null&&(se(this)===Bn||Vn.has(se(this)))&&Dn(r)===255){let i=Ja(Xe(this)),s=i===null?null:tn(i);s!==null&&(o=s,v(`sidebar_bg_replaced method=${t}`))}n.call(this,o)},!0}catch(e){return v(`background_hook_missing method=${t} error=${e}`),!1}}function ma(){let t=globalThis;t.__lfSystemUiHomeButtonXg510cBackgroundHookInstalled!==!0&&(_a("setBackgroundDrawable"),_a("setBackground"),t.__lfSystemUiHomeButtonXg510cBackgroundHookInstalled=!0,v("hook_installed View.background"))}function T_(t,e){if(t.homeView===null)return v(`sidebar_home_missing reason=${e} treated=already_hidden`),!0;let n=C.use("android.view.View");$(()=>{t.homeView.setVisibility(n.GONE.value),t.homeView.setAlpha(0),t.homeView.setEnabled(!1),t.homeView.setClickable(!1),t.homeView.setLongClickable(!1),t.homeView.requestLayout(),t.homeView.invalidate()});let r=ft(t.homeView)!==0||rn(t.homeView)<=0;return v(`sidebar_home_hidden reason=${e} hidden=${r} rect=${ht(t.homeView)}`),r}function oi(t,e,n){return $(()=>{if(!ni(e))return!1;let r=Je(),o=ri(r);if(o<=0)return v(`sidebar_layout_skip reason=${n} navigationTop=${o}`),!1;let i=Da(t);if(!(i===null||Je().some(F=>se(F.root)===se(i)&&F.name.indexOf("SideBar")>=0)||De(i)<=Ye&&(fe(i,F=>$e(F,"dock_home"))!==null||ve(i).indexOf(dt)>=0)||De(t)<=Ye&&(fe(t,F=>$e(F,"dock_home"))!==null||ve(t).indexOf(dt)>=0)))return!1;S_(i??t,e,n);let l=Ga(e,i),a=C.use("android.view.Gravity"),c=a.TOP.value|a.START.value,d=C.cast(e,C.use("android.view.WindowManager$LayoutParams")),f=q(d,"type")??0,h=q(d,"width")??0,u=q(d,"height")??0,m=q(d,"gravity")??0,p=q(d,"x")??0,_=q(d,"y")??0,g=u>0?u:Math.max(1,nn(i??t)),y=f===en?Math.min(o,Math.max(1,g)):o,I=f===en?Math.max(0,o-y):0,S=h!==l,N=q(d,"height")!==y,P=q(d,"gravity")!==c,A=p!==0,k=_!==I,w=S||N||P||A||k;je(d,"width",l),je(d,"height",y),je(d,"gravity",c),je(d,"x",0),je(d,"y",I);let M=q(d,"width")??0,j=q(d,"height")??0,T=q(d,"gravity")??0;return w&&v(`sidebar_layout_constrained reason=${n} type=${f} width=${l} height=${y} y=${I} changedWidth=${S} changedHeight=${N} changedGravity=${P} changedY=${k} before=${h}x${u}/${m}/${p},${_} after=${M}x${j}/${T}/0,${I}`),w})??!1}function qa(t,e){if(!ni(e))return!1;let n=Da(t),r=n===null?"":se(n);return n===null?!1:Je().some(o=>se(o.root)===r&&o.name.indexOf("SideBar")>=0)||De(n)<=Ye&&(fe(n,o=>$e(o,"dock_home"))!==null||ve(n).indexOf(dt)>=0)||De(t)<=Ye&&(fe(t,o=>$e(o,"dock_home"))!==null||ve(t).indexOf(dt)>=0)}function Ka(t,e,n){return $(()=>{let r=C.use("android.view.WindowManagerGlobal"),o=r.updateViewLayout.overload("android.view.View","android.view.ViewGroup$LayoutParams"),i=r.getInstance();Un+=1;try{o.call(i,t,e)}finally{Un-=1}return v(`sidebar_layout_update_called reason=${n}`),!0})??!1}function A_(t){return At.forEach((e,n)=>{if(!Ko(e.view)){At.delete(n),v(`sidebar_home_state_discarded reason=${t} identity=${n} detached=true`);return}let r=$(()=>(e.view.setVisibility(e.visibility),e.view.setAlpha(e.alpha),e.view.setEnabled(e.enabled),e.view.setClickable(e.clickable),e.view.setLongClickable(e.longClickable),e.view.requestLayout(),e.view.invalidate(),!0))===!0;r&&At.delete(n),v(`sidebar_home_state_restored reason=${t} identity=${n} restored=${r}`)}),At.size===0}function N_(t){return lt.forEach((e,n)=>{if(!Ko(e.root)){lt.delete(n),v(`sidebar_layout_state_discarded reason=${t} identity=${n} detached=true`);return}let r=Ha(e.root);if(r===null){lt.delete(n),v(`sidebar_layout_state_discarded reason=${t} identity=${n} managed=false`);return}let i=je(r,"width",e.width)&&je(r,"height",e.height)&&je(r,"gravity",e.gravity)&&je(r,"x",e.x)&&je(r,"y",e.y)&&Ka(e.root,r,`restore_${t}_${n}`);i&&lt.delete(n),v(`sidebar_layout_state_restored reason=${t} identity=${n} restored=${i}`)}),lt.size===0}function k_(t){return Nt.forEach((e,n)=>{if(!Ko(e.view)){Nt.delete(n),v(`view_translation_discarded reason=${t} identity=${n} detached=true`);return}let r=$(()=>(e.view.setTranslationX(e.translationX),e.view.setTranslationY(e.translationY),e.view.requestLayout(),e.view.invalidate(),!0))===!0;r&&Nt.delete(n),v(`view_translation_restored reason=${t} identity=${n} restored=${r}`)}),Nt.size===0}function x_(t){let e=Je(),n=pt(e),r=ri(e);if(n.length===0||r<=0)return v(`sidebar_fit_skipped reason=${t} sidebarFound=${n.length>0} navigationTop=${r}`),{sidebarFound:n.length>0,layoutUpdated:!1,entries:n};let o=!1;for(let i=0;i<n.length;i+=1){let s=n[i],l=q(s.params,"type")??0;Xo(s,`${t}_${l}_${i}`),Wa(s,`${t}_${l}_${i}`),oi(s.root,s.params,`fit_${t}_${l}_${i}`)&&(o=Ka(s.root,s.params,`fit_${t}_${l}_${i}`)||o)}return{sidebarFound:!0,layoutUpdated:o,entries:n}}function M_(t=pt(),e=Je()){if(t.length===0)return!1;let n=ri(e);return $(()=>t.every(r=>{let o=Ga(r.params,r.root),i=q(r.params,"type")??0,s=q(r.params,"width")??0,l=q(r.params,"height")??0,a=q(r.params,"x")??0,c=q(r.params,"y")??0;return n<=0||ft(r.root)!==0?!1:i===en?a===0&&c>=0&&s===o&&l>0&&c+l===n:a===0&&c===0&&s===o&&l===n}))??!1}function O_(t=pt()){return t.length===0?!1:t.every(e=>{let n=Za(e),r=n===null?null:n.alpha;return r!==null&&r>=0&&r<255})}function R_(t=pt()){return t.length===0?!1:t.every(e=>e.homeView===null||ft(e.homeView)!==0||rn(e.homeView)<=0)}function on(t){let e=$a(t),n=Qo(t),r=Ua(t),o=ei(t),i=Ba(t),s=i===null?0:ke(i),l=n===null?It:Math.max(De(n),It),a=Kp,c=a,d=c+It+24,f=d+l+24,h=s;if(s>0){let u=s-c-It-l*2;if(u>=0){let m=Math.floor(u/3),p=u-m*3,_=m+(p>0?1:0),g=m,y=m+(p>1?1:0);d=c+It+_,f=d+l+g,h=f+l+y}}return{width:It,height:qp,leftMargin:Math.max(0,c),safeLeft:a,currentWindLoopLeft:s,targetHomeLeft:c,targetRearDoorLeft:d,targetAcLeft:f,targetWindLoopLeft:h,rearDoorPanelLeft:e===null?0:ke(e),acPanelLeft:r===null?0:ke(r)}}function P_(t,e,n){if(t==null)return!1;let r=ke(t);if(r<=0)return!1;let o=e-r;if(Math.abs(o)<=ct)return!0;Yo(t,`leading_${n}`);let i=qo(t);return t.setTranslationX(i+o),t.requestLayout(),t.invalidate(),v(`leading_button_shift name=${n} from=${r} to=${e} delta=${o}`),!0}function ga(t,e,n,r){if(t===null||e===null)return!1;let o=ke(e);if(o<=0)return!1;let i=n-o;if(Math.abs(i)<=ct)return!0;Yo(t,`leading_${r}`);let s=qo(t);return t.setTranslationX(s+i),t.requestLayout(),t.invalidate(),v(`leading_panel_shift name=${r} button=${o}->${n} delta=${i}`),!0}function Ya(t,e){let n=on(t);P_(ut(t),n.targetHomeLeft,"home"),ga($a(t),Qo(t),n.targetRearDoorLeft,"dock_rear_door_panel"),ga(Ua(t),ei(t),n.targetAcLeft,"hvac_ac_panel"),v(`leading_panel_compact reason=${e} safeLeft=${n.safeLeft} targetHome=${n.targetHomeLeft} targetRearDoor=${n.targetRearDoorLeft} targetAc=${n.targetAcLeft} windLoop=${n.currentWindLoopLeft}->${n.targetWindLoopLeft} rearDoorPanelLeft=${n.rearDoorPanelLeft} acPanelLeft=${n.acPanelLeft}`)}function j_(t){let e=on(t),n=ut(t),r=Qo(t),o=ei(t),i=Ba(t),s=0,l=4;return n!==null&&Math.abs(ke(n)-e.targetHomeLeft)<=ct&&(s+=1),r!==null&&Math.abs(ke(r)-e.targetRearDoorLeft)<=ct&&(s+=1),o!==null&&Math.abs(ke(o)-e.targetAcLeft)<=ct&&(s+=1),i!==null&&Math.abs(ke(i)-e.targetWindLoopLeft)<=ct&&(s+=1),{compacted:s===l,count:s,expected:l}}function F_(){if(jn!==null)return jn;let t=C.use("android.view.View$OnLayoutChangeListener");return jn=C.registerClass({name:`com.zzh.lingfans.frida.SystemUiHomeButtonXg510cLayoutListener_${Process.id}`,implements:[t],methods:{onLayoutChange(e,n,r,o,i,s,l,a,c){if(Ue()){Ya(e,"layout_change");let d=ut(e);d!==null&&qn(d,Xe(d),"layout_change")}}}}),jn}function D_(t){let e=se(t);e.length===0||e===Do||(Qt===null&&(Qt=F_().$new()),t.addOnLayoutChangeListener(Qt),Do=e,v(`leading_panel_layout_listener_attached host=${e}`))}function $_(t){t!==null&&Qt!==null&&$(()=>t.removeOnLayoutChangeListener(Qt)),Do=""}function Xa(t){let e=C.use("android.widget.FrameLayout$LayoutParams"),n=C.use("android.view.Gravity"),r=e.$new(t.width,t.height);return r.gravity.value=n.START.value|n.CENTER_VERTICAL.value,r.leftMargin.value=t.leftMargin,r.topMargin.value=0,r.bottomMargin.value=0,r}function ba(t){let e=C.use("android.view.View");try{t.setTag(null),t.setAlpha(0),t.setVisibility(e.GONE.value)}catch(n){v(`button_clear_failed error=${n}`)}}function ii(t){let e=ut(t);if(e===null)return;let n=e.getParent();if(n==null){ba(e),v(`button_removed mode=clear class=${ve(e)}`);return}try{let r=C.use("android.view.ViewGroup");C.cast(n,r).removeView(e),v(`button_removed mode=detach class=${ve(e)}`)}catch{ba(e),v(`button_removed mode=clear class=${ve(e)}`)}}function U_(t,e){return se(t)===se(e)}function ya(t,e){return t==null?0:q(t,e)??0}function $o(t){return $(()=>!!t.hasOnClickListeners())??!1}function B_(t,e,n){let r=on(t),o=$(()=>e.getRootView()),i=$(()=>t.getRootView()),s=o!==null&&i!==null&&U_(o,i),l=$(()=>e.getLayoutParams()),a=ya(l,"width"),c=ya(l,"height"),d=ht(e),f=De(e),h=nn(e),u=ke(e),m=(a===r.width||f===r.width)&&(c===r.height||h===r.height),p=u>0&&Math.abs(u-r.targetHomeLeft)<=ct,_=s&&ft(e)===0&&rn(e)>0&&Hn(d)&&m&&p&&$o(e);return v(`button_reuse_check reason=${n} reusable=${_} rootMatches=${s} visible=${Hn(d)} sizeOk=${m} leftOk=${p} click=${$o(e)} rect=${d} layout=${a}x${c} measured=${f}x${h} left=${u} targetLeft=${r.targetHomeLeft}`),_}function Qa(){if(Pn!==null)return Pn;let t=C.use("android.view.View$OnClickListener");return Pn=C.registerClass({name:`com.zzh.lingfans.frida.SystemUiHomeButtonXg510cClickListener_${Process.id}`,implements:[t],methods:{onClick(e){K_()}}}),Pn}function V_(t,e,n,r){let o=on(t),i=Xa(o),s=Qa().$new();e.setOnClickListener(s);let l=za(n);l!==null&&e.setBackground(l);let a=ti(e);if(a===null){let c=$(()=>t.getContext());if(c===null)return v("button_refresh_failed reason=context_missing"),!1;if(a=xo(c,Xe(e),Zo,v),a===null)return v("button_refresh_failed reason=home_icon_decode_failed"),!1;e.removeAllViews();let d=C.use("android.widget.FrameLayout$LayoutParams"),f=C.use("android.view.Gravity"),h=d.$new(Yt,Yt);h.gravity.value=f.CENTER.value,e.addView(a,h)}else if(!qn(e,Xe(e),`button_refresh_${r}`))return v("button_refresh_failed reason=home_icon_decode_failed"),!1;return e.setLayoutParams(i),e.setScaleX($n),e.setScaleY($n),e.setClickable(!0),e.setFocusable(!0),e.bringToFront(),e.requestLayout(),e.invalidate(),v(`button_refreshed reason=${r} rect=${ht(e)} left=${ke(e)}`),!0}function z_(t,e,n){let r=on(t),o=$(()=>t.getContext());if(o===null)return v("button_attach_skipped reason=context_missing"),null;ii(t);let i=xo(o,Xe(t),Zo,v);if(i===null)return v("button_attach_skipped reason=home_icon_decode_failed"),null;let s=C.use("android.widget.FrameLayout").$new(o),l=Qa().$new();s.setOnClickListener(l);let a=C.use("android.view.ViewGroup"),c=Xa(r);a.addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,s,c);let d=C.use("android.widget.FrameLayout$LayoutParams"),f=C.use("android.view.Gravity"),h=C.use("java.lang.String");s.removeAllViews();let u=za(e);u!==null&&s.setBackground(u);let m=d.$new(Yt,Yt);m.gravity.value=f.CENTER.value,s.addView(i,m),s.setClickable(!0),s.setFocusable(!0),s.setTag(h.$new(Jo)),s.setContentDescription(h.$new(r_)),s.setLayoutParams(c),s.setScaleX($n),s.setScaleY($n),s.bringToFront();let p=C.use("android.view.View$MeasureSpec"),_=1073741824,g=p.makeMeasureSpec(r.width,_),y=p.makeMeasureSpec(r.height,_);return s.measure(g,y),s.layout(c.leftMargin.value,0,c.leftMargin.value+r.width,r.height),t.requestLayout(),t.invalidate(),s.requestLayout(),s.invalidate(),v(`button_ready reason=${n} rect=${ht(s)} left=${l_(s)} visibility=${ft(s)}`),s}function H_(t,e,n){let r=ut(t);if(r!==null&&B_(t,r,n))return V_(t,r,e,n)?{button:r,rebuilt:!1}:(ii(t),{button:null,rebuilt:!1});let o=z_(t,e,n)??ut(t);return{button:o,rebuilt:o!==null}}function el(t,e,n,r,o){try{let i=t.getClass();for(;i!=null;){try{let s=i.getDeclaredMethods();for(let l=0;l<s.length;l+=1){let a=s[l];if(Fe(a.getName())===e&&a.getParameterTypes().length===n)return a.setAccessible(!0),a}}catch(s){v(`${r}_scan_failed class=${Fe(i.getName())} error=${s}`)}i=i.getSuperclass()}}catch(i){v(`${r}_resolve_failed error=${i}`)}return o&&v(`${r}_missing`),null}function tl(t,e){let n=ve(t);if(Tt!==null&&Tt.className===n&&Tt.resolved)return Tt.method===null&&e&&v("home_action_nav_reflection_missing"),Tt.method;let r=el(t,"onHomeClicked",0,"home_action_nav_reflection",e);return Tt={className:n,method:r,resolved:!0},r}function G_(t){return tl(t,!1)!==null}function J_(t){let e=tl(t,!0);if(e===null)return!1;try{return e.invoke(t,C.array("java.lang.Object",[])),v("home_action=nav_reflection"),!0}catch(n){return v(`home_action_nav_reflection_invoke_failed error=${n}`),!1}}function Z_(t){if(t==null||$(()=>t.getContext())===null)return!1;try{let n=Zn();return n.use(Na),n.use(ka),!0}catch{return!1}}function W_(t,e,n,r){try{let o=e.use(Wp),i=el(t,"sendCloseSystemDialogEvent",2,"home_action_manual_close_dialog",!1);if(i===null){v("home_action_manual_close_dialog_failed reason=method_missing");return}i.invoke(t,C.array("java.lang.Object",[o.REASON_HOME_BUTTON.value,r.getTopAppPkgName(n)])),v("home_action_manual_close_dialog_sent")}catch(o){v(`home_action_manual_close_dialog_failed error=${o}`)}}function q_(t){try{let e=$(()=>t.getContext());if(e===null)return v("home_action_manual_dispatch_failed reason=context_missing"),!1;let n=Zn();if(n.use(Na).blockClickedEventForAvm(e))return v("home_action_manual_dispatch_blocked_by_avm"),!0;let o=C.use("android.content.Intent"),i=n.use(ka);return e.sendBroadcast(o.$new(o_).setPackage(ra).putExtra("action_type",2)),e.sendBroadcast(o.$new(i_).setPackage(ra)),i.sendHomeEvent(),W_(t,n,e,i),v("home_action=manual_dispatch"),!0}catch(e){return v(`home_action_manual_dispatch_failed error=${e}`),!1}}function K_(){let t=Wn();if(t===null){v("button_click_failed reason=home_action_unavailable");return}J_(t)||q_(t)||v("button_click_failed reason=home_action_unavailable")}function nl(t){return t!==null&&G_(t)?{ready:!0,delegate:"nav_bar_reflection"}:Z_(t)?{ready:!0,delegate:"manual_dispatch"}:{ready:!1,delegate:""}}function Ea(t,e,n){if(e===null)return v(`button_validation_failed reason=${n} stage=missing`),!1;let o=ti(e)!==null&&qn(e,Xe(e),`validate_${n}`),i=ht(e),s=ft(e)===0&&rn(e)>0&&Hn(i),l=$o(e),a=nl(t),c=o&&s&&l&&a.ready;return v(`button_validation reason=${n} ready=${c} icon=${o} visible=${s} listener=${l} clickDelegate=${a.delegate||"none"} rect=${i}`),c}function Po(t,e=null){let n=e??Wn();$_(n),n!==null&&ii(n);let r=k_(t),o=N_(t),i=A_(t),s=r&&o&&i;return ol(Pa()),v(`original_ui_restored reason=${t} restored=${s} translations=${r} layout=${o} homes=${i}`),s}function rl(t){return t.some(e=>e.name.indexOf("SideBar")>=0)}function Y_(t,e){let n=Pa(),r=Je(),o=pt(r),i=rl(r),s=j_(t);n.leadingButtonsCompacted=s.compacted,n.compactedCount=s.count,n.compactedExpected=s.expected,n.sideHomeHidden=!i||R_(o),n.sidebarTranslucent=!i||O_(o),n.sidebarAboveNav=!i||M_(o,r),e!==null&&(n.navButtonFound=!0,n.homeRect=ht(e));let l=nl(t);return n.clickDelegateReady=l.ready,n.clickDelegate=l.delegate,n}function X_(t){try{t.set(xp,""),t.set(Mp,""),t.set(Op,""),t.set(Rp,""),t.set(Pp,""),t.set(jp,""),t.set(Fp,""),t.set(Dp,""),t.set($p,""),t.set(Up,""),t.set(Bp,""),t.set(Vp,""),t.set(zp,""),t.set(Hp,""),t.set(Gp,""),t.set(Jp,"")}catch(e){v(`legacy_cloud_props_clear_failed error=${e}`)}}function si(t){X_(t)}function ol(t){try{let e=C.use("android.os.SystemProperties");tm(e),e.set(Cp,t.navButtonFound?"1":"0"),e.set(Ip,t.sideHomeHidden?"1":"0"),e.set(Np,t.sidebarTranslucent?"1":"0"),e.set(kp,t.sidebarAboveNav?"1":"0"),e.set(Lp,t.leadingButtonsCompacted?"1":"0"),e.set(Tp,t.homeRect),e.set(Ap,t.clickDelegateReady?"1":"0"),si(e)}catch(e){v(`apply_state_write_failed error=${e}`)}}function il(t,e,n){let r=Y_(e,n);return ol(r),v(`patch_observed reason=${t} navButtonFound=${r.navButtonFound} sideHomeHidden=${r.sideHomeHidden} sidebarTranslucent=${r.sidebarTranslucent} sidebarAboveNav=${r.sidebarAboveNav} compacted=${r.compactedCount}/${r.compactedExpected} clickDelegate=${r.clickDelegate||"none"} homeRect=${r.homeRect||"none"}`),r}function Q_(t,e,n=pt()){let r=null;if(n.length===0)return null;for(let o=0;o<n.length;o+=1){let i=n[o],s=q(i.params,"type")??0;Xo(i,`patch_${t}_${s}_${o}`),T_(i,`${t}_${s}_${o}`),e&&Wa(i,`${t}_${s}_${o}`),r===null&&i.homeView!==null&&(r=i.homeView)}return r}function em(t){if(globalThis[Ta]===xt)return!0;try{let n=String(t.get(Uo,"")),r=String(t.get(Bo,"")),o=String(t.get(Vo,"")),i=String(t.get(zo,""));return n===Ho&&r===String(Process.id)&&o===xt&&i===Jn}catch(n){return v(`hook_mark_read_failed error=${n}`),!1}}function va(t){let e=globalThis;e[Ta]=xt;try{t.set(Aa,"1"),t.set(Uo,Ho),t.set(Bo,String(Process.id)),t.set(Vo,xt),t.set(zo,Jn),si(t)}catch(n){v(`hook_mark_write_failed error=${n}`)}}function tm(t){try{t.set(Uo,Ho),t.set(Bo,String(Process.id)),t.set(Vo,xt),t.set(zo,Jn)}catch(e){v(`hook_identity_write_failed error=${e}`)}}function Ue(){try{let t=C.use("android.os.SystemProperties");return String(t.get(Aa,"1"))==="1"}catch(t){return v(`enabled_read_failed error=${t}`),!0}}function nm(t,e){jo=!0;let n=Date.now(),r=!1,o=!1,i=!1,s=!1,l=null;try{if(!Ue()){Po(`disabled_${t}`),v(`patch_disabled_restored reason=${t}`);return}if(l=Wn(),l===null){Po(`missing_nav_${t}`),v(`patch_skipped reason=${t} missing=NavigationBarView`);return}let a=Je(),c=pt(a);for(let _=0;_<c.length;_+=1)Xo(c[_],`prepare_${t}_${_}`);let d=rl(a),f=c.find(_=>_.homeView!==null)??null;if(f===null&&d)throw new Error("sidebar_home_missing");let h=H_(l,f===null?null:f.homeView,`prepare_${t}`);r=h.rebuilt;let u=h.button;if(!Ea(l,u,`prepare_${t}`))throw new Error("prepared_home_validation_failed");let m=x_(t);if(o=m.layoutUpdated,!m.sidebarFound&&d)throw new Error("sidebar_layout_missing");D_(l),Ya(l,t),Q_(t,!1,m.entries);let p=il(`sidebar_${t}`,l,u);if(i=!0,!Ea(l,u,`committed_${t}`)||!v_(p))throw new Error(`committed_state_invalid nav=${p.navButtonFound} side=${p.sideHomeHidden} sidebar=${p.sidebarAboveNav} compact=${p.compactedCount}/${p.compactedExpected}`);v(`patch_done reason=${t} mode=${e} navButtonFound=${p.navButtonFound} sideHomeHidden=${p.sideHomeHidden} sidebarTranslucent=${p.sidebarTranslucent} sidebarAboveNav=${p.sidebarAboveNav} compacted=${p.compactedCount}/${p.compactedExpected} clickDelegateReady=${p.clickDelegateReady} clickDelegate=${p.clickDelegate||"none"} homeRect=${p.homeRect}`),s=!0}catch(a){v(`patch_aborted reason=${t} mode=${e} error=${a}`),Po(`abort_${t}`,l)}finally{if(v(`patch_duration_ms reason=${t} mode=${e} durationMs=${Date.now()-n} rebuiltButton=${r} layoutUpdated=${o} fullStatePublished=${i}`),jo=!1,Fn.length>0){let a=Fn,c=Xt??Gn(a);Fn="",Xt=null,Ke=0,xe(a,c)}else s?Ke=0:Ue()&&rm(t)}}function xe(t,e=Gn(t)){if(jo){Fn=t,Xt=Xt===null?e:ua(Xt,e);return}if(Ro){Mn=t,Lt=Lt===null?e:ua(Lt,e);return}Ro=!0,Mn=t,Lt=e,C.scheduleOnMainThread(()=>{let n=Mn,r=Lt??Gn(n);Ro=!1,Mn="",Lt=null,nm(n,r)})}function Kn(t,e,n=Gn(t)){setTimeout(()=>{xe(t,n)},e)}function rm(t){if(Ke>=oa.length){v(`patch_retry_exhausted reason=${t} attempts=${Ke}`);return}let e=oa[Ke];Ke+=1,v(`patch_retry_scheduled reason=${t} attempt=${Ke} delayMs=${e}`),Kn(`retry_${Ke}_${t}`,e,me.RECOVER)}function wa(){sa||(sa=!0,at=Ue(),setInterval(()=>{C.perform(()=>{let t=Ue();if(at===null){at=t;return}if(t===at)return;let e=at;at=t,v(`enabled_changed from=${e?1:0} to=${t?1:0}`),xe(t?"enabled_0_to_1":"enabled_1_to_0",me.FULL)})},250),v(`enabled_monitor_started initial=${at?1:0}`))}function Sa(){let t=globalThis;if(t.__lfSystemUiHomeButtonXg510cSidebarHookInstalled===!0)return;let e=Zn().use(Zp),n=e.initView.overload("android.content.Context");n.implementation=function(o){n.call(this,o),v("sidebar_init_view"),xe("sidebar_init_view",me.RECOVER),Kn("sidebar_init_view_1500ms",1500,me.FULL)};let r=e.lambda$showOrHideHomeButton$12$SidebarManager.overload("boolean");r.implementation=function(o){r.call(this,o),v(`sidebar_show_or_hide_home_repatch show=${o}`),o?xe("sidebar_show_true",me.RECOVER):v("sidebar_hidden")},t.__lfSystemUiHomeButtonXg510cSidebarHookInstalled=!0,v("hook_installed SidebarManager.initView/lambda$showOrHideHomeButton$12$SidebarManager")}function om(t,e){let r=C.use(t).addView?.overloads??[];r.forEach(o=>{o.implementation=function(...i){let s=i[0],l=i[1],a=!1;Ue()&&l!==null&&l!==void 0&&(a=qa(s,l),a&&oi(s,l,`${e}_add`));let c=o.call(this,...i);return a&&xe("window_add",me.RECOVER),c}}),v(`hook_installed ${t}.addView overloads=${r.length}`)}function Ca(){let t=globalThis;if(t.__lfSystemUiHomeButtonXg510cLayoutUpdateHookInstalled===!0)return;let n=C.use("android.view.WindowManagerGlobal").updateViewLayout?.overloads??[];n.forEach(r=>{r.implementation=function(o,i){let s=!1;Ue()&&Un===0&&(s=qa(o,i)&&oi(o,i,"window_global_update")),r.call(this,o,i),Ue()&&Un===0&&s&&xe("window_update",me.LIGHT)}}),v(`hook_installed android.view.WindowManagerGlobal.updateViewLayout overloads=${n.length}`),t.__lfSystemUiHomeButtonXg510cLayoutUpdateHookInstalled=!0}function Ia(){let t=globalThis;if(t.__lfSystemUiHomeButtonXg510cWindowHookInstalled===!0){Ca();return}om("android.view.WindowManagerGlobal","window_global"),Ca(),t.__lfSystemUiHomeButtonXg510cWindowHookInstalled=!0}function La(){let t=globalThis;if(t.__lfSystemUiHomeButtonXg510cAttachHookInstalled===!0)return;let n=Zn().use(Go).onAttachedToWindow.overload();n.implementation=function(){n.call(this),v("nav_bar_attached"),il("nav_attach",this,ut(this)),xe("nav_attach"),Kn("nav_attach_1500ms",1500,me.FULL)},t.__lfSystemUiHomeButtonXg510cAttachHookInstalled=!0,v("hook_installed NavigationBarView.onAttachedToWindow")}function im(){let t=C.use("android.os.SystemProperties");if(si(t),v(`java_available android=${C.androidVersion} pid=${Process.id} arch=${Process.arch}`),em(t)){va(t),wa(),la(),Sa(),ma(),Ia(),ca.install(),La(),v("java_ready_logged=true"),v("hooks_already_installed"),xe("already_installed");return}va(t),wa(),la(),Sa(),ma(),Ia(),ca.install(),La(),v("java_ready_logged=true"),xe("startup"),v(`hooks_installed version=${xt} mode=${Jn}`)}C.available?C.perform(()=>{try{im()}catch(t){throw v(`fatal error=${t}`),t}}):v(`java_bridge_loaded_but_vm_unavailable pid=${Process.id}`);})();
/* LINGFANS_SCRIPT_ID: systemui_home_button_xg510c_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_home_button_xg510c_hook@fea70d17fa64ed54 */
/* LINGFANS_PLAN_BINDING: plan.systemui_home_xg510c|runtime.systemui_home_xg510c.2d331b08028c4b8a */
