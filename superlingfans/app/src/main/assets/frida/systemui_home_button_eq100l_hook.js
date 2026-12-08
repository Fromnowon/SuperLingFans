"use strict";(()=>{var Qa=Object.defineProperty;var Xa=(t,e)=>{for(var n in e)Qa(t,n,{get:e[n],enumerable:!0})};var Oe=[],Le=[],Fn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Fn.length;t<e;++t)Oe[t]=Fn[t],Le[Fn.charCodeAt(t)]=t;Le[45]=62;Le[95]=63;function el(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function tl(t,e,n){return(e+n)*3/4-n}function $o(t){let e=el(t),n=e[0],r=e[1],o=new Uint8Array(tl(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Le[t.charCodeAt(l)]<<18|Le[t.charCodeAt(l+1)]<<12|Le[t.charCodeAt(l+2)]<<6|Le[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Le[t.charCodeAt(l)]<<2|Le[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Le[t.charCodeAt(l)]<<10|Le[t.charCodeAt(l+1)]<<4|Le[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function nl(t){return Oe[t>>18&63]+Oe[t>>12&63]+Oe[t>>6&63]+Oe[t&63]}function rl(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(nl(i))}return r.join("")}function Dn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(rl(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Oe[i>>2]+Oe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Oe[i>>10]+Oe[i>>4&63]+Oe[i<<2&63]+"=")}return r.join("")}function St(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=n?o-1:0,p=n?-1:1,u=t[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function Un(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,m=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=m,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=m,s/=256,c-=8;t[n+u-m]|=h*128}var sl={INSPECT_MAX_BYTES:50},Bn=2147483647;b.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(b.prototype,"parent",{enumerable:!0,get:function(){if(b.isBuffer(this))return this.buffer}});Object.defineProperty(b.prototype,"offset",{enumerable:!0,get:function(){if(b.isBuffer(this))return this.byteOffset}});function De(t){if(t>Bn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,b.prototype),e}function b(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Gn(t)}return Ho(t,e,n)}b.poolSize=8192;function Ho(t,e,n){if(typeof t=="string")return ll(t,e);if(ArrayBuffer.isView(t))return cl(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Vn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return b.from(r,e,n);let o=dl(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return b.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}b.from=function(t,e,n){return Ho(t,e,n)};Object.setPrototypeOf(b.prototype,Uint8Array.prototype);Object.setPrototypeOf(b,Uint8Array);function Jo(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function al(t,e,n){return Jo(t),t<=0?De(t):e!==void 0?typeof n=="string"?De(t).fill(e,n):De(t).fill(e):De(t)}b.alloc=function(t,e,n){return al(t,e,n)};function Gn(t){return Jo(t),De(t<0?0:Hn(t)|0)}b.allocUnsafe=function(t){return Gn(t)};b.allocUnsafeSlow=function(t){return Gn(t)};function ll(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!b.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Zo(t,e)|0,r=De(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function $n(t){let e=t.length<0?0:Hn(t.length)|0,n=De(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function cl(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Vn(e.buffer,e.byteOffset,e.byteLength)}return $n(t)}function Vn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,b.prototype),r}function dl(t){if(b.isBuffer(t)){let e=Hn(t.length)|0,n=De(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?De(0):$n(t);if(t.type==="Buffer"&&Array.isArray(t.data))return $n(t.data)}function Hn(t){if(t>=Bn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Bn.toString(16)+" bytes");return t|0}b.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==b.prototype};b.compare=function(e,n){if(e instanceof Uint8Array&&(e=b.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=b.from(n,n.offset,n.byteLength)),!b.isBuffer(e)||!b.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};b.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};b.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return b.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=b.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(b.isBuffer(s)||(s=b.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(b.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Zo(t,e){if(b.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return zn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return ni(t).length;default:if(o)return r?-1:zn(t).length;e=(""+e).toLowerCase(),o=!0}}b.byteLength=Zo;function ul(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return vl(this,e,n);case"utf8":case"utf-8":return qo(this,e,n);case"ascii":return yl(this,e,n);case"latin1":case"binary":return El(this,e,n);case"base64":return gl(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return wl(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}b.prototype._isBuffer=!0;function qe(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}b.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)qe(this,n,n+1);return this};b.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)qe(this,n,n+3),qe(this,n+1,n+2);return this};b.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)qe(this,n,n+7),qe(this,n+1,n+6),qe(this,n+2,n+5),qe(this,n+3,n+4);return this};b.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?qo(this,0,e):ul.apply(this,arguments)};b.prototype.toLocaleString=b.prototype.toString;b.prototype.equals=function(e){if(!b.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:b.compare(this,e)===0};b.prototype.inspect=function(){let e="",n=sl.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};b.prototype[Symbol.for("nodejs.util.inspect.custom")]=b.prototype.inspect;b.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=b.from(e,e.offset,e.byteLength)),!b.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function Wo(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=b.from(e,r)),b.isBuffer(e))return e.length===0?-1:Vo(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Vo(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Vo(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(t,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}b.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};b.prototype.indexOf=function(e,n,r){return Wo(this,e,n,r,!0)};b.prototype.lastIndexOf=function(e,n,r){return Wo(this,e,n,r,!1)};function fl(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function pl(t,e,n,r){return Wt(zn(e,t.length-n),t,n,r)}function hl(t,e,n,r){return Wt(Ll(e),t,n,r)}function _l(t,e,n,r){return Wt(ni(e),t,n,r)}function ml(t,e,n,r){return Wt(Tl(e,t.length-n),t,n,r)}b.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return fl(this,e,n,r);case"utf8":case"utf-8":return pl(this,e,n,r);case"ascii":case"latin1":case"binary":return hl(this,e,n,r);case"base64":return _l(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ml(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};b.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function gl(t,e,n){return e===0&&n===t.length?Dn(t):Dn(t.slice(e,n))}function qo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return bl(r)}var zo=4096;function bl(t){let e=t.length;if(e<=zo)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=zo));return n}function yl(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function El(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function vl(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Al[t[i]];return o}function wl(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}b.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,b.prototype),o};function de(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}b.prototype.readUintLE=b.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||de(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};b.prototype.readUintBE=b.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||de(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};b.prototype.readUint8=b.prototype.readUInt8=function(e,n){return e=e>>>0,n||de(e,1,this.length),this[e]};b.prototype.readUint16LE=b.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||de(e,2,this.length),this[e]|this[e+1]<<8};b.prototype.readUint16BE=b.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||de(e,2,this.length),this[e]<<8|this[e+1]};b.prototype.readUint32LE=b.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||de(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};b.prototype.readUint32BE=b.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||de(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};b.prototype.readBigUInt64LE=function(e){e=e>>>0,st(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};b.prototype.readBigUInt64BE=function(e){e=e>>>0,st(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};b.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||de(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};b.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||de(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};b.prototype.readInt8=function(e,n){return e=e>>>0,n||de(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};b.prototype.readInt16LE=function(e,n){e=e>>>0,n||de(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};b.prototype.readInt16BE=function(e,n){e=e>>>0,n||de(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};b.prototype.readInt32LE=function(e,n){return e=e>>>0,n||de(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};b.prototype.readInt32BE=function(e,n){return e=e>>>0,n||de(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};b.prototype.readBigInt64LE=function(e){e=e>>>0,st(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};b.prototype.readBigInt64BE=function(e){e=e>>>0,st(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};b.prototype.readFloatLE=function(e,n){return e=e>>>0,n||de(e,4,this.length),St(this,e,!0,23,4)};b.prototype.readFloatBE=function(e,n){return e=e>>>0,n||de(e,4,this.length),St(this,e,!1,23,4)};b.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||de(e,8,this.length),St(this,e,!0,52,8)};b.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||de(e,8,this.length),St(this,e,!1,52,8)};function be(t,e,n,r,o,i){if(!b.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}b.prototype.writeUintLE=b.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;be(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};b.prototype.writeUintBE=b.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;be(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};b.prototype.writeUint8=b.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,1,255,0),this[n]=e&255,n+1};b.prototype.writeUint16LE=b.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};b.prototype.writeUint16BE=b.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};b.prototype.writeUint32LE=b.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};b.prototype.writeUint32BE=b.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Ko(t,e,n,r,o){ti(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Yo(t,e,n,r,o){ti(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}b.prototype.writeBigUInt64LE=function(e,n=0){return Ko(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};b.prototype.writeBigUInt64BE=function(e,n=0){return Yo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};b.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);be(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};b.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);be(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};b.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};b.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};b.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};b.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};b.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||be(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};b.prototype.writeBigInt64LE=function(e,n=0){return Ko(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};b.prototype.writeBigInt64BE=function(e,n=0){return Yo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Qo(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Xo(t,e,n,r,o){return e=+e,n=n>>>0,o||Qo(t,e,n,4,34028234663852886e22,-34028234663852886e22),Un(t,e,n,r,23,4),n+4}b.prototype.writeFloatLE=function(e,n,r){return Xo(this,e,n,!0,r)};b.prototype.writeFloatBE=function(e,n,r){return Xo(this,e,n,!1,r)};function ei(t,e,n,r,o){return e=+e,n=n>>>0,o||Qo(t,e,n,8,17976931348623157e292,-17976931348623157e292),Un(t,e,n,r,52,8),n+8}b.prototype.writeDoubleLE=function(e,n,r){return ei(this,e,n,!0,r)};b.prototype.writeDoubleBE=function(e,n,r){return ei(this,e,n,!1,r)};b.prototype.copy=function(e,n,r,o){if(!b.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};b.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!b.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=b.isBuffer(e)?e:b.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var it={};function Jn(t,e,n){it[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Jn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Jn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Jn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=Go(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=Go(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Go(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Sl(t,e,n){st(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&It(e,t.length-(n+1))}function ti(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new it.ERR_OUT_OF_RANGE("value",l,t)}Sl(r,o,i)}function st(t,e){if(typeof t!="number")throw new it.ERR_INVALID_ARG_TYPE(e,"number",t)}function It(t,e,n){throw Math.floor(t)!==t?(st(t,n),new it.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new it.ERR_BUFFER_OUT_OF_BOUNDS:new it.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Il=/[^+/0-9A-Za-z-_]/g;function Cl(t){if(t=t.split("=")[0],t=t.trim().replace(Il,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function zn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Ll(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Tl(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function ni(t){return $o(Cl(t))}function Wt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Al=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var hn={};Xa(hn,{ArtMethod:()=>sn,ArtStackVisitor:()=>Cr,DVM_JNI_ENV_OFFSET_SELF:()=>Ii,HandleVector:()=>xt,VariableSizedHandleScope:()=>Mt,backtrace:()=>Br,deoptimizeBootImage:()=>Hr,deoptimizeEverything:()=>Gr,deoptimizeMethod:()=>zr,ensureClassInitialized:()=>Yd,getAndroidApiLevel:()=>oe,getAndroidVersion:()=>Rt,getApi:()=>J,getArtApexVersion:()=>Rr,getArtClassSpec:()=>Pr,getArtFieldSpec:()=>fn,getArtMethodSpec:()=>Se,getArtThreadFromEnv:()=>pn,getArtThreadSpec:()=>ct,makeArtClassLoaderVisitor:()=>Ur,makeArtClassVisitor:()=>Dr,makeMethodMangler:()=>Gu,makeObjectVisitorPredicate:()=>Zr,revertGlobalPatches:()=>$r,translateMethod:()=>Hu,withAllArtThreadsSuspended:()=>Fr,withRunnableArtThread:()=>Te});var{pageSize:Zn,pointerSize:Nl}=Process,Wn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Zn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Zn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Zn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=ri(o.sub(e)),l=ri(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function ri(t){let e=Nl===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function qn(t){return new Wn(t)}function me(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var qt={v1_0:805371904,v1_2:805372416},Kt={canTagObjects:1},{pointerSize:kl}=Process,xl={exceptions:"propagate"};function Ue(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Ue.prototype.deallocate=Ct(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Ue.prototype.getLoadedClasses=Ct(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);me("EnvJvmti::getLoadedClasses",r)});Ue.prototype.iterateOverInstancesOfClass=Ct(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);me("EnvJvmti::iterateOverInstancesOfClass",i)});Ue.prototype.getObjectsWithTags=Ct(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);me("EnvJvmti::getObjectsWithTags",s)});Ue.prototype.addCapabilities=Ct(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function Ct(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*kl).readPointer(),e,n,xl));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Be(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function pe(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var Yt=Process.pointerSize,Ge=2,Ml=28,Rl=34,Ol=37,Pl=40,jl=43,Fl=46,Dl=49,Ul=52,Bl=55,$l=58,Vl=61,zl=64,Gl=67,Hl=70,Jl=73,Zl=76,Wl=79,ql=82,Kl=85,Yl=88,Ql=91,Xl=114,ec=117,tc=120,nc=123,rc=126,oc=129,ic=132,sc=135,ac=138,lc=141,cc=95,dc=96,uc=97,fc=98,pc=99,hc=100,_c=101,mc=102,gc=103,bc=104,yc=105,Ec=106,vc=107,wc=108,Sc=109,Ic=110,Cc=111,Lc=112,Tc=145,Ac=146,Nc=147,kc=148,xc=149,Mc=150,Rc=151,Oc=152,Pc=153,jc=154,Fc=155,Dc=156,Uc=157,Bc=158,$c=159,Vc=160,zc=161,Gc=162,Hc={pointer:Rl,uint8:Ol,int8:Pl,uint16:jl,int16:Fl,int32:Dl,int64:Ul,float:Bl,double:$l,void:Vl},Jc={pointer:zl,uint8:Gl,int8:Hl,uint16:Jl,int16:Zl,int32:Wl,int64:ql,float:Kl,double:Yl,void:Ql},Zc={pointer:Xl,uint8:ec,int8:tc,uint16:nc,int16:rc,int32:oc,int64:ic,float:sc,double:ac,void:lc},Wc={pointer:cc,uint8:dc,int8:uc,uint16:fc,int16:pc,int32:hc,int64:_c,float:mc,double:gc},qc={pointer:bc,uint8:yc,int8:Ec,uint16:vc,int16:wc,int32:Sc,int64:Ic,float:Cc,double:Lc},Kc={pointer:Tc,uint8:Ac,int8:Nc,uint16:kc,int16:xc,int32:Mc,int64:Rc,float:Oc,double:Pc},Yc={pointer:jc,uint8:Fc,int8:Dc,uint16:Uc,int16:Bc,int32:$c,int64:Vc,float:zc,double:Gc},ii={exceptions:"propagate"},Kn=null,ar=[];E.dispose=function(t){ar.forEach(t.deleteGlobalRef,t),ar=[]};function Ke(t){return ar.push(t),t}function Qt(t){return Kn===null&&(Kn=t.handle.readPointer()),Kn}function P(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Qt(this).add(t*Yt).readPointer(),e,n,ii));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=P(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=P(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Qc(this.vm,e)),o};function Qc(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=P(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=P(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=P(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=P(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=P(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=P(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=P(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=P(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=P(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=P(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=P(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=P(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=P(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=P(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=P(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=P(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=P(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=P(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=P(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=P(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=P(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=P(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=P(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=P(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=P(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=P(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=P(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=P(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=P(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=P(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=P(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=P(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=P(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=P(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=P(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=P(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=P(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=P(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=P(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=P(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=P(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=P(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=P(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=P(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=P(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=P(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=P(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=P(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=P(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=P(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=P(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=P(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=P(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseByteArrayElements=P(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseCharArrayElements=P(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseShortArrayElements=P(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseIntArrayElements=P(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseLongArrayElements=P(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseFloatArrayElements=P(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseDoubleArrayElements=P(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.getByteArrayRegion=P(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=P(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=P(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=P(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=P(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=P(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=P(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=P(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=P(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=P(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=P(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=P(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=P(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=P(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var oi=new Map;function Xt(t,e,n,r){return cr(this,"p",ed,t,e,n,r)}function lr(t,e,n,r){return cr(this,"v",td,t,e,n,r)}function Xc(t,e,n,r){return cr(this,"n",nd,t,e,n,r)}function cr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=oi.get(l);return a===void 0&&(a=n(t,r,o,i,ii),oi.set(l,a)),a}function ed(t,e,n,r,o){return new NativeFunction(Qt(t).add(e*Yt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function td(t,e,n,r,o){return new NativeFunction(Qt(t).add(e*Yt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function nd(t,e,n,r,o){return new NativeFunction(Qt(t).add(e*Yt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return lr.call(this,Ml,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=Hc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return lr.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=Jc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Xc.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=Zc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return lr.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=Wc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=Kc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,t,[])};E.prototype.setField=function(t){let e=qc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=Yc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,"void",[t])};var Yn=null;E.prototype.javaLangClass=function(){if(Yn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Yn={handle:Ke(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Yn};var Qn=null;E.prototype.javaLangObject=function(){if(Qn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Qn={handle:Ke(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Qn};var Xn=null;E.prototype.javaLangReflectConstructor=function(){if(Xn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Xn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Xn};var er=null;E.prototype.javaLangReflectMethod=function(){if(er===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);er={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return er};var tr=null;E.prototype.javaLangReflectField=function(){if(tr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);tr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return tr};var nr=null;E.prototype.javaLangReflectTypeVariable=function(){if(nr===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);nr={handle:Ke(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return nr};var rr=null;E.prototype.javaLangReflectWildcardType=function(){if(rr===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);rr={handle:Ke(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return rr};var or=null;E.prototype.javaLangReflectGenericArrayType=function(){if(or===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{or={handle:Ke(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return or};var ir=null;E.prototype.javaLangReflectParameterizedType=function(){if(ir===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);ir={handle:Ke(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return ir};var sr=null;E.prototype.javaLangString=function(){if(sr===null){let t=this.findClass("java/lang/String");try{sr={handle:Ke(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return sr};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var si=65542,at=Process.pointerSize,dr=Process.getCurrentThreadId(),Ye=new Map,Lt=new Map;function Pe(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*at).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*at).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*at).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),Ye.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===dr;if(p||this.unlink(a),!f&&!p){let u=Ye.get(a);Ye.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(at);return me("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){me("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();Ye.has(l)&&Ye.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(at),c=o(e,a,si);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return me("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(si);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(at);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Lt.get(l);c===void 0?Lt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Lt.get(l);a[1]===1?Lt.delete(l):a[1]--};function s(l){let a=Lt.get(l);return a===void 0?null:a[0]}i.call(this)}Pe.dispose=function(t){Ye.get(dr)===!0&&(Ye.delete(dr),t.detachCurrentThread())};var rd=4,C=Process.pointerSize,{readU32:od,readPointer:id,writeU32:sd,writePointer:ad}=NativePointer.prototype,ld=1,cd=8,dd=16,rn=256,ud=524288,fd=2097152,Si=1073741824,pd=524288,hd=134217728,ai=1048576,_d=2097152,md=268435456,gd=268435456,bd=0,vr=3,wr=5,Mr=ptr(1).not(),yd=2147467263,Ed=4294963200,un=17*C,vd=18*C,Ii=12,wd=112,Sd=116,Id=0,fr=56,li=4,Cd=8,Ld=10,Td=12,Ad=14,Nd=28,kd=36,xd=0,Md=1,Rd=2,Od=3,Pd=4,jd=5,Fd=6,Dd=7,ci=2147483648,Ud=28,kt=3*C,Bd=3*C,$d=1,Vd=1,Ci=pe(Xd),zd=pe(fu),Se=pe(hu),ct=pe(_u),Gd=pe(mu),Hd=pe(Cu),Rt=pe(Eu),Li=pe(vu),oe=pe(wu),Rr=pe(Su),Jd=pe(Nu),Zd=Process.arch==="ia32"?mf:_f,Q={exceptions:"propagate"},Tt={},pr=null,hr=null,Ti=null,ae=null,Or=[],on=new Map,Ai=[],_r=null,di=0,ui=!1,fi=!1,At=null,Wd=[],mr=null,en=null;function J(){return pr===null&&(pr=qd()),pr}function qd(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:m}=this,h=m.findExportByName(u);return h===null&&(h=m.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let m;oe()>=26?m=Zd(u,["pointer","pointer"]):m=new NativeFunction(u,"pointer",["pointer","pointer"],Q),this["art::JavaVMExt::DecodeGlobal"]=function(h,_,g){return m(h,g)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let m=new NativeFunction(u,"void",["pointer"],Q);this["art::ThreadList::SuspendAll"]=function(h,_,g){return m(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer"],Q);this["art::ClassLinker::VisitClasses"]=function(h,_){m(h,_,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],Q);this["art::gc::Heap::GetInstances"]=function(h,_,g,y,L){m(h,_,g,0,y,L)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=nn(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Au(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=nn(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=nn(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=nn(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],Q)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],Q);this["art::mirror::Object::Clone"]=function(h,_){let g=NULL;return m(h,_,g)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","uint"],Q);this["art::mirror::Object::Clone"]=function(h,_){return m(h,_,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let m=new NativeFunction(u,"void",["pointer"],Q);this["art::Instrumentation::DeoptimizeEverything"]=function(h,_){m(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,m]of Object.entries(s)){let h=o.find(u);h!==null?typeof m=="function"?m.call(o,h):o[m[0]]=new NativeFunction(h,m[1],m[2],Q):a.has(u)||c.push(u)}for(let[u,m]of Object.entries(l)){let h=o.find(u);h!==null?m.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(C),f=Memory.alloc(rd);if(me("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=oe(),m;u>=27?m=33554432:u>=24?m=16777216:m=0,o.kAccCompileDontBother=m;let h=o.vm.add(C).readPointer();o.artRuntime=h;let _=Ci(o),g=_.offset,y=g.instrumentation;o.artInstrumentation=y!==null?h.add(y):null,Rr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(g.heap).readPointer(),o.artThreadList=h.add(g.threadList).readPointer();let I=h.add(g.classLinker).readPointer(),N=pu(h,_).offset,j=I.add(N.quickResolutionTrampoline).readPointer(),A=I.add(N.quickImtConflictTrampoline).readPointer(),k=I.add(N.quickGenericJniTrampoline).readPointer(),S=I.add(N.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:I,quickResolutionTrampoline:j,quickImtConflictTrampoline:A,quickGenericJniTrampoline:k,quickToInterpreterBridgeTrampoline:S};let O=new Pe(o);o.artQuickGenericJniTrampoline=gr(k,O),o.artQuickToInterpreterBridge=gr(S,O),o.artQuickResolutionTrampoline=gr(j,O),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=cf(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=df(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ae=Mu(o,O),hf(o);let F=null;Object.defineProperty(o,"jvmti",{get(){return F===null&&(F=[Kd(O,this.artRuntime)]),F[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,m)=>(u[m.name]=m.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],Q),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],Q),Ti=r?Ar:Nr,o}function Kd(t,e){let n=null;return t.perform(()=>{let r=J().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(C);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=qt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Ue(a,t);let c=Memory.alloc(8);c.writeU64(Kt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Yd(t,e){J().flavor==="art"&&t.getClassName(e)}function Qd(t){return{offset:C===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Xd(t){let e=t.vm,n=t.artRuntime,r=C===4?200:384,o=r+100*C,i=oe(),s=Li(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=C)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*C],u=d-C):i>=30||s==="R"?(p=[d-3*C,d-4*C],u=d-C):i>=29?p=[d-2*C]:i>=27?p=[d-kt-3*C]:p=[d-kt-2*C];for(let m of p){let h=m-C,_=h-C,g;l?g=_-9*C:i>=24?g=_-8*C:i>=23?g=_-7*C:g=_-4*C;let y={offset:{heap:g,threadList:_,internTable:h,classLinker:m,jniIdManager:u}};if(Ni(n,y)!==null){a=y;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=Rr()>=36e7;return a.offset.instrumentation=c?iu(t):tu(t),a.offset.jniIdsIndirection=cu(t),a}var eu={ia32:pi,x64:pi,arm:nu,arm64:ru};function tu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Be(e,eu[Process.arch],{limit:30})}function pi(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function nu(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function ru(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var ou={ia32:hi,x64:hi,arm:su,arm64:au};function iu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Be(e,ou[Process.arch],{limit:30})}function hi(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function su(t){return null}function au(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var lu={ia32:_i,x64:_i,arm:du,arm64:uu};function cu(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Be(e,lu[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function _i(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function du(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function uu(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function fu(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${C}-${oe()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function pu(t,e){let n=Ni(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Ni(t,e){if(hr!==null)return hr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=C===4?100:200,l=s+100*C,a=oe(),c=null;for(let d=s;d!==l;d+=C)if(o.add(d).readPointer().equals(i)){let p;a>=30||Li()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*C,m;a>=23?m=u-2*C:m=u-3*C,c={offset:{quickResolutionTrampoline:m,quickImtConflictTrampoline:u-C,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+C}};break}return c!==null&&(hr=c),c}function Pr(t){let n=null;return t.perform(r=>{let o=fn(t),i=Se(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:C,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,m)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let _=m===4?h.readU32():h.readU64().valueOf();return _<=0?null:{length:_,data:h.add(m)}},c=(p,u,m,h)=>{try{let _=a(p,u,h.artArrayLengthSize);if(_===null)return!1;let g=Math.min(_.length,h.artArrayMax);for(let y=0;y!==g;y++)if(_.data.add(y*h.artArrayEntrySize).equals(m))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Te(t,r,k=>{p=J()["art::JavaVMExt::DecodeGlobal"](t,k,f)});let u=bi(r.getFieldId(f,"name","Ljava/lang/String;")),m=bi(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,_=-1;for(let k=0;k!==256;k+=4)h===-1&&c(p,k,m,s)&&(h=k),_===-1&&c(p,k,u,s)&&(_=k);if(_===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let g=_!==h?h:0,y=_,L=-1,I=Vr(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let k=0;k!==256;k+=4)L===-1&&c(p,k,I,l)&&(L=k);if(L===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let N=-1,A=a(p,L,l.artArrayLengthSize).length;for(let k=L;k!==256;k+=4)if(p.add(k).readU16()===A){N=k;break}if(N===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:y,methods:L,sfields:g,copiedMethodsOffset:N}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function hu(t){let e=J(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Vr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=oe(),d=c<=21?8:C,f=ld|cd|dd|rn,p=~(Si|md|_d)>>>0,u=null,m=null,h=2;for(let y=0;y!==64&&h!==0;y+=4){let L=i.add(y);if(u===null){let I=L.readPointer();I.compare(l)>=0&&I.compare(a)<0&&(u=y,h--)}m===null&&(L.readU32()&p)===f&&(m=y,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let _=u+d;n={size:c<=21?_+32:_+C,offset:{jniCode:u,quickCode:_,accessFlags:m}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function fn(t){let e=oe();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function _u(t){let e=oe(),n;return t.perform(r=>{let o=pn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let p=144;p!==256;p+=C)if(o.add(p).readPointer().equals(i)){l=p-6*C,d=p-4*C,f=p+2*C,e<=22&&(l-=C,s=l-C-9*8-3*4,a=p+6*C,d-=C,f-=C),c=p+9*C,e<=22&&(c+=2*C+4,C===8&&(c+=4)),e>=23&&(c+=C);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),n}function mu(){return oe()>=23?{offset:{topQuickFrame:0,link:C}}:{offset:{topQuickFrame:2*C,link:0}}}var gu={ia32:mi,x64:mi,arm:bu,arm64:yu};function gr(t,e){let n;return e.perform(r=>{let o=pn(r),i=gu[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function mi(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function bu(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function yu(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function pn(t){return t.handle.add(C).readPointer()}function Eu(){return jr("ro.build.version.release")}function vu(){return jr("ro.build.version.codename")}function wu(){return parseInt(jr("ro.build.version.sdk"),10)}function Su(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):gi()}catch{return gi()}}function gi(){return oe()*1e7}var br=null,Iu=92;function jr(t){br===null&&(br=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],Q));let e=Memory.alloc(Iu);return br(Memory.allocUtf8String(t),e),e.readUtf8String()}function Te(t,e,n){let r=Hd(t,e),o=pn(e).toString();if(Tt[o]=n,r(e.handle),Tt[o]!==void 0)throw delete Tt[o],new Error("Unable to perform state transition; please file a bug")}function Cu(t,e){let n=new NativeCallback(Lu,"void",["pointer"]);return Mi(t,e,n)}function Lu(t){let e=t.toString(),n=Tt[e];delete Tt[e],n(t)}function Fr(t){let e=J(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Sr=class{constructor(e){let n=Memory.alloc(4*C),r=n.add(C);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*C).writePointer(o),this.handle=n,this._onVisit=o}};function Dr(t){return J()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Sr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Ir=class{constructor(e){let n=Memory.alloc(4*C),r=n.add(C);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*C).writePointer(o),this.handle=n,this._onVisit=o}};function Ur(t){return new Ir(t)}var Tu={"include-inlined-frames":0,"skip-inlined-frames":1},Cr=class{constructor(e,n,r,o=0,i=!0){let s=J(),l=512,a=3*C,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,Tu[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*C).writePointer(f),this.handle=c,this._onVisitFrame=f;let p=c.add(C===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(C),this._curQuickFramePc=p.add(2*C),this._curOatQuickMethodHeader=p.add(3*C),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){J()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new sn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new cn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},sn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new cn;return J()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Au(t){return function(e){let n=Memory.alloc(12);return Jd(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Nu(t){let e=NULL;switch(Process.arch){case"ia32":e=lt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=lt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=lt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=lt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],Q)}var ku={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Lr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function lt(t,e){_r===null&&(_r=Memory.alloc(Process.pageSize));let n=_r.add(di),r=Process.arch,o=Lr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),di+=t,r==="arm"?n.or(1):n}function xu(t,e){Ru(e),Du(e)}function Mu(t,e){let n=ct(e).offset,r=Gd().offset,o=`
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
`,i=8,s=C,l=C,a=C,d=Memory.alloc(i+s+l+a),f=d.add(i),p=f.add(s),u=p.add(l),m=t.find(C===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:m??ptr("0xdeadbeef")}),_={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],_),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],_),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],_),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],_),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],_),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],_),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:m,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Ru(t){fi||(fi=!0,Ou(t),Pu(),ju(),Fu())}function Ou(t){let e=J();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new ln(r);o.activate(t),Ai.push(o)})}function Pu(){let t=J(),e=oe(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ae.hooks.Interpreter.doCall)}function ju(){let t=J(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Se(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ae.replacedMethods.synchronize(i,r,o)}})}function Fu(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=J(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Se(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ae.replacedMethods.synchronize(c,l,a)});return}}function Du(t){if(ui)return;if(ui=!0,!Bu()){let{getOatQuickMethodHeaderImpl:i}=ae;if(i===null)return;try{Interceptor.replace(i,ae.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=oe(),n=null,r=J();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ae.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ae.hooks.Gc.runFlip)}var Uu={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:yr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:yr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:yr}],instrument:Vu},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Er},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Er},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Er}],instrument:zu}};function yr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),Be(d.or(1),p,{limit:3});function p(u){let{mnemonic:m}=u;if(!(m==="ldr"||m==="ldr.w"))return null;let{base:h,disp:_}=u.operands[1].value;return h===i&&_===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function Er({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Be(c,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:m}=p.operands[1].value;return u===o&&m===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Bu(){if(oe()<31)return!1;let t=Uu[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=$u})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of J().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function $u(){return{}}var an=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Vu({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(ae.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let m=c.readOne();if(m===0){s=10;break}s=m}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Or.push(new an(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function zu({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let m=0;m!==f;m+=2)a.putPushRegReg(d[m],d[m+1]);a.putCallAddressWithArguments(ae.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let m=f-2;m>=0;m-=2)a.putPopRegReg(d[m],d[m+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Or.push(new an(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function Gu(t){return new Ti(t)}function Hu(t){return ae.replacedMethods.translate(t)}function Br(t,e={}){let{limit:n=16}=e,r=t.getEnv();return At===null&&(At=Ju(t,r)),At.backtrace(r,n)}function Ju(t,e){let n=J(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ae.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],Q),s=new NativeFunction(o._destroy,"void",["pointer"],Q),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Mi(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let m=i(p,u),h=new Tr(m);return Script.bindWeak(h,f.bind(null,m)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var Tr=class{constructor(e){this.handle=e}get id(){return At.getId(this.handle)}get frames(){return At.getFrames(this.handle)}};function $r(){on.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),on.clear();for(let t of Ai.splice(0))t.deactivate();for(let t of Or.splice(0))t.revert()}function Vr(t){return ki(t,"art::jni::JniIdManager::DecodeMethodId")}function bi(t){return ki(t,"art::jni::JniIdManager::DecodeFieldId")}function ki(t,e){let n=J(),r=Ci(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==bd){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Zu={ia32:Wu,x64:qu,arm:Ku,arm64:Yu};function Wu(t,e,n,r,o){let i=ct(o).offset,s=Se(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ae.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function qu(t,e,n,r,o){let i=ct(o).offset,s=Se(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ae.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function Ku(t,e,n,r,o){let i=Se(o).offset,s=e.and(Mr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),f=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ae.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Yu(t,e,n,{availableScratchRegs:r},o){let i=Se(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ae.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Qu={ia32:yi,x64:yi,arm:Xu,arm64:ef};function yi(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function Xu(t,e,n){let r=t.and(Mr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function ef(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var tf={ia32:5,x64:16,arm:8,arm64:16},ln=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Mr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Lr[Process.arch],o=ku[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let m of[p,u])for(let h of m){let _;h.startsWith("w")?_="x"+h.substring(1):_=h,f.delete(_)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){en===null&&(en=qn(C===4?128:256));let e=tf[Process.arch],n,r,o=1,i={};if(C===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=yd):Process.arch==="arm64"&&(n=8,s=Ed,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=en.allocateSlice(r,o),i}_destroyTrampoline(){en.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Zu[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Qu[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Lr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function nf(t){let e=J(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Ar=class{constructor(e){let n=Vr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Ei(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&gd)!==0&&rf()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*C).readPointer(),this.originalMethod=Ei(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=sf(c,o);this.replacementMethodId=d,tn(d,{jniCode:e,accessFlags:(a&~(fd|ud|ai)|rn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=Si|hd|ai;(a&rn)===0&&(f|=pd),tn(c,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&tn(c,{quickCode:i.artQuickToInterpreterBridge},o),!nf(p)){let u=new ln(p);u.activate(o),this.interceptor=u}ae.replacedMethods.set(c,d),xu(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;tn(n,this.originalMethod,e),ae.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function rf(){return oe()<28}function Ei(t,e){let r=Se(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?od:id;return o[i]=a.call(l),o},{})}function tn(t,e,n){let o=Se(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?sd:ad).call(l,e[i])})}var Nr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,fr);let l=r.reduce((p,u)=>p+u.size,0);n&&l++;let a=(s.add(li).readU32()|rn)>>>0,c=l,d=0,f=l;s.add(li).writeU32(a),s.add(Ld).writeU16(c),s.add(Td).writeU16(d),s.add(Ad).writeU16(f),s.add(kd).writeU32(of(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,fr)}resolveTarget(e,n,r,o){let i=r.handle.add(Ii).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(Id).readPointer():l=s;let a=l.toString(16),c=on.get(a);if(c===void 0){let p=l.add(Sd),u=l.add(wd),m=p.readPointer(),h=u.readS32(),_=h*C,g=Memory.alloc(2*_);Memory.copy(g,m,_),p.writePointer(g),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:m,vtableCount:h,shadowVtable:g,shadowVtableCount:h,targetMethods:new Map},on.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,fr);let p=c.shadowVtableCount++;c.shadowVtable.add(p*C).writePointer(f),f.add(Cd).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function of(t){if(Process.arch!=="ia32")return ci;let e=t.add(Nd).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return ci;let n;switch(e[0]){case"V":n=xd;break;case"F":n=Md;break;case"D":n=Rd;break;case"J":n=Od;break;case"Z":case"B":n=Dd;break;case"C":n=Fd;break;case"S":n=jd;break;default:n=Pd;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Ud|r}function sf(t,e){let n=J();if(oe()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Se(e).size)}function zr(t,e,n){xi(t,e,wr,n)}function Gr(t,e){xi(t,e,vr)}function Hr(t,e){let n=J();if(oe()<26)throw new Error("This API is only available on Android >= 8.0");Te(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function xi(t,e,n,r){let o=J();if(oe()<24)throw new Error("This API is only available on Android >= 7.0");Te(t,e,i=>{if(oe()<30){if(!o.isJdwpStarted()){let l=af(o);Wd.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+C);switch(s.writeU32(n),n){case vr:break;case wr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(zd().offset.deoptimizationEnabled).readU8()||l(s)),n){case vr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case wr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var kr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=vi(),i=vi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function af(t){let e=new kr;t["art::Dbg::SetJdwpAllowed"](1);let n=lf();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function lf(){let t=oe()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+kt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(kt).writeU16(i),l}function vi(){mr===null&&(mr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(mr($d,Vd,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function cf(t){let e=Qd().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function df(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var uf={ia32:wi,x64:wi,arm:ff,arm64:pf};function Mi(t,e,n){let r=J(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(un).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(vd).readPointer();let c=uf[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=ct(t).offset,p=f.exception,u=new Set,m=f.isExceptionReportedToInstrumentation;m!==null&&u.add(m);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+C),u.add(h+2*C));let _=65536,g=Memory.alloc(_);return Memory.patchCode(g,_,y=>{d=c(y,g,i,l,p,u,n)}),d._code=g,d._callback=n,d}function wi(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:N,end:j})=>h.compare(N)>=0&&h.compare(j)<0))continue;let g=h.toString(),y={begin:h},L=null,I=!1;do{if(h.equals(r)){I=!0;break}let N=Instruction.parse(h);L=N;let j=l[N.address.toString()];if(j!==void 0){delete l[j.begin.toString()],l[g]=j,j.begin=y.begin,y=null;break}let A=null;switch(N.mnemonic){case"jmp":A=ptr(N.operands[0].value),I=!0;break;case"je":case"jg":case"jle":case"jne":case"js":A=ptr(N.operands[0].value);break;case"ret":I=!0;break}A!==null&&(a.add(A.toString()),c.push(A),c.sort((k,S)=>k.compare(S))),h=N.next}while(!I);y!==null&&(y.end=L.address.add(L.size),l[g]=y)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,_)=>h.begin.compare(_.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(t,{pc:e}),u=!1,m=null;return d.forEach(h=>{let _=h.end.sub(h.begin).toInt32(),g=new X86Relocator(h.begin,p),y;for(;(y=g.readOne())!==0;){let L=g.input,{mnemonic:I}=L,N=L.address.toString();a.has(N)&&p.putLabel(N);let j=!0;switch(I){case"jmp":p.putJmpNearLabel(ye(L.operands[0])),j=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(I,ye(L.operands[0]),"no-hint"),j=!1;break;case"mov":{let[A,k]=L.operands;if(A.type==="mem"&&k.type==="imm"){let S=A.value,O=S.disp;if(O===o&&k.value.valueOf()===0){if(m=S.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),C===4)p.putAndRegU32("esp",4294967280);else{let F=m!=="rdi"?"rdi":"rsi";p.putMovRegU64(F,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",F)}p.putCallAddressWithAlignedArguments(s,[m]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,j=!1}else i.has(O)&&S.base===m&&(j=!1)}break}case"call":{let A=L.operands[0];A.type==="mem"&&A.value.disp===un&&(C===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,j=!1);break}}if(j?g.writeAll():g.skipOne(),y===_)break}g.dispose()}),p.dispose(),u||Jr(),new NativeFunction(e,"void",["pointer"],Q)}function ff(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let g=d.shift();if(Object.values(l).some(({begin:O,end:F})=>g.compare(O)>=0&&g.compare(F)<0))continue;let L=g.and(c),I=L.toString(),N=g.and(1),j={begin:L},A=null,k=!1,S=0;do{if(g.equals(r)){k=!0;break}let O=Instruction.parse(g),{mnemonic:F}=O;A=O;let D=g.and(c).toString(),$=l[D];if($!==void 0){delete l[$.begin.toString()],l[I]=$,$.begin=j.begin,j=null;break}let V=S===0,B=null;switch(F){case"b":B=ptr(O.operands[0].value),k=V;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":B=ptr(O.operands[0].value);break;case"cbz":case"cbnz":B=ptr(O.operands[1].value);break;case"pop.w":V&&(k=O.operands.filter(G=>G.value==="pc").length===1);break}switch(F){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}B!==null&&(a.add(B.toString()),d.push(B.or(N)),d.sort((G,re)=>G.compare(re))),g=O.next}while(!k);j!==null&&(j.end=A.address.add(A.size),l[I]=j)}let f=Object.keys(l).map(g=>l[g]);f.sort((g,y)=>g.begin.compare(y.begin));let p=l[n.and(c).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(t,{pc:e}),m=!1,h=null,_=null;return f.forEach(g=>{let y=new ThumbRelocator(g.begin,u),L=g.begin,I=g.end,N=0;do{if(y.readOne()===0)throw new Error("Unexpected end of block");let A=y.input;L=A.address,N=A.size;let{mnemonic:k}=A,S=L.toString();a.has(S)&&u.putLabel(S);let O=!0;switch(k){case"b":u.putBLabel(ye(A.operands[0])),O=!1;break;case"beq.w":u.putBCondLabelWide("eq",ye(A.operands[0])),O=!1;break;case"bne.w":u.putBCondLabelWide("ne",ye(A.operands[0])),O=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(k.substr(1),ye(A.operands[0])),O=!1;break;case"cbz":{let F=A.operands;u.putCbzRegLabel(F[0].value,ye(F[1])),O=!1;break}case"cbnz":{let F=A.operands;u.putCbnzRegLabel(F[0].value,ye(F[1])),O=!1;break}case"str":case"str.w":{let F=A.operands[1].value,T=F.disp;if(T===o){h=F.base;let D=h!=="r4"?"r4":"r5",$=["r0","r1","r2","r3",D,"r9","r12","lr"];u.putPushRegs($),u.putMrsRegReg(D,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",D),u.putPopRegs($),m=!0,O=!1}else i.has(T)&&F.base===h&&(O=!1);break}case"ldr":{let[F,T]=A.operands;if(T.type==="mem"){let D=T.value;D.base[0]==="r"&&D.disp===un&&(_=F.value)}break}case"blx":A.operands[0].value===_&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),m=!0,_=null,O=!1);break}O?y.writeAll():y.skipOne()}while(!L.add(N).equals(I));y.dispose()}),u.dispose(),m||Jr(),new NativeFunction(e.or(1),"void",["pointer"],Q)}function pf(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let g=c.shift();if(Object.values(l).some(({begin:A,end:k})=>g.compare(A)>=0&&g.compare(k)<0))continue;let L=g.toString(),I={begin:g},N=null,j=!1;do{if(g.equals(r)){j=!0;break}let A;try{A=Instruction.parse(g)}catch(O){if(g.readU32()===0){j=!0;break}else throw O}N=A;let k=l[A.address.toString()];if(k!==void 0){delete l[k.begin.toString()],l[L]=k,k.begin=I.begin,I=null;break}let S=null;switch(A.mnemonic){case"b":S=ptr(A.operands[0].value),j=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(A.operands[0].value);break;case"cbz":case"cbnz":S=ptr(A.operands[1].value);break;case"tbz":case"tbnz":S=ptr(A.operands[2].value);break;case"ret":j=!0;break}S!==null&&(a.add(S.toString()),c.push(S),c.sort((O,F)=>O.compare(F))),g=A.next}while(!j);I!==null&&(I.end=N.address.add(N.size),l[L]=I)}let d=Object.keys(l).map(g=>l[g]);d.sort((g,y)=>g.begin.compare(y.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let m=!1,h=null,_=null;return d.forEach(g=>{let y=g.end.sub(g.begin).toInt32(),L=new Arm64Relocator(g.begin,p),I;for(;(I=L.readOne())!==0;){let N=L.input,{mnemonic:j}=N,A=N.address.toString();a.has(A)&&p.putLabel(A);let k=!0;switch(j){case"b":p.putBLabel(ye(N.operands[0])),k=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(j.substr(2),ye(N.operands[0])),k=!1;break;case"cbz":{let S=N.operands;p.putCbzRegLabel(S[0].value,ye(S[1])),k=!1;break}case"cbnz":{let S=N.operands;p.putCbnzRegLabel(S[0].value,ye(S[1])),k=!1;break}case"tbz":{let S=N.operands;p.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),ye(S[2])),k=!1;break}case"tbnz":{let S=N.operands;p.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),ye(S[2])),k=!1;break}case"str":{let S=N.operands,O=S[0].value,F=S[1].value,T=F.disp;O==="xzr"&&T===o?(h=F.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),m=!0,k=!1):i.has(T)&&F.base===h&&(k=!1);break}case"ldr":{let S=N.operands,O=S[1].value;O.base[0]==="x"&&O.disp===un&&(_=S[0].value);break}case"blr":N.operands[0].value===_&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),m=!0,_=null,k=!1);break}if(k?L.writeAll():L.skipOne(),I===y)break}L.dispose()}),p.dispose(),m||Jr(),new NativeFunction(e,"void",["pointer"],Q)}function Jr(){throw new Error("Unable to parse ART internals; please file a bug")}function hf(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ae.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ye(t){return ptr(t.value).toString()}function _f(t,e){return new NativeFunction(t,"pointer",e,Q)}function mf(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),Q);return function(){let r=Memory.alloc(C);return n(r,...arguments),r.readPointer()}}function nn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=lt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=lt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),Q),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),Q);return r.impl=t,r}}}var cn=class{constructor(){this.handle=Memory.alloc(kt)}dispose(){let[e,n]=this._getData();n||J().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*C).readPointer(),n]}},xr=class{$delete(){this.dispose(),J().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(C),this._storage=e.add(2*C),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){J().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},xt=class t extends xr{static $new(){let e=new t(J().$new(Bd));return e.init(),e}constructor(e){super(e,C)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(C);return e}},gf=0,Ri=C,Oi=Ri+4,bf=-1,dn=class t{$delete(){this.dispose(),J().$delete(this)}constructor(e){this.handle=e,this._link=e.add(gf),this._numberOfReferences=e.add(Ri)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Pi=wf(Oi),ji=Pi+C,yf=ji+C,Mt=class t extends dn{static $new(e,n){let r=new t(J().$new(yf));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Pi),this._currentScope=e.add(ji);let o=(64-C-4-4)/4;this._scopeLayout=Nt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(ct(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),bf),this.self=e,this.currentScope=Nt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Nt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Nt=class t extends dn{static $new(e){let n=new t(J().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Oi,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Ef={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function Zr(t,e){return(Ef[Process.arch]||vf)(t,e)}function vf(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function wf(t){let e=t%C;return e!==0?t+C-e:t}var Sf=4,{pointerSize:H}=Process,If=256,Cf=65536,Lf=131072,Tf=33554432,Af=67108864,Nf=134217728,Qe={exceptions:"propagate"},Bi=pe(Vf),kf=pe(Gf),xf=pe(Uf),Wr=null,qr=!1,_n=new Map,Ot=new Map;function je(){return Wr===null&&(Wr=Mf()),Wr}function Mf(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Qe);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Qe),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Qe);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Qe);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Qe)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,_){return h[_.name]=_,h},{}),m=c.enumerateSymbols().reduce(function(h,_){return h[_.name]=_,h},u);Object.keys(d).forEach(function(h){let _=m[h];if(_!==void 0){let g=d[h];typeof g=="function"?g.call(n,_.address):n[g[0]]=new NativeFunction(_.address,g[1],g[2],Qe)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let _=m[h];_!==void 0?f[h].call(n,_.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(H),s=Memory.alloc(Sf);if(me("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,f,Qe)}return n.jvmti=Rf(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Pf(n)),n}function Rf(t){let e=new Pe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(qt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Ue(r,e);let o=Memory.alloc(8);o.writeU64(Kt.canTagObjects);let i=n.addCapabilities(o);me("getEnvJvmti::AddCapabilities",i)}),n}var Of={x64:jf};function Pf(t){let e=null,n=Of[Process.arch];if(n!==void 0){let o=new Pe(t).perform(i=>i.handle.readPointer().add(6*H).readPointer());e=Be(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function jf(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function $i(t,e){}var Kr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Ot.get(s);l!==void 0&&(Ot.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,_n.set(s,this),Fi(o)}revert(e){let{key:n}=this;_n.delete(n),Ot.set(n,this),Fi(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(H);return c.writePointer(this.method),this.resolved=c,c}};function Fi(t){qr||(qr=!0,Script.nextTick(Ff,t))}function Ff(t){let e=new Map(_n),n=new Map(Ot);_n.clear(),Ot.clear(),qr=!1,t.perform(r=>{let o=je(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Vi(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:p}=l;c===null?(l.originalMethod=Gi(a),l.newMethod=Bf(a,d,i),Di(l.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){$f(a);let f=a.oldMethod;f.oldMethod=d,Di(f,c,i),s=!0}})}),s&&Df(r.handle)})}function Df(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=je();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||Vi(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Vi(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=xf(),c=Memory.dup(o,i),d=Memory.alloc(H*25);d.writePointer(c);let f=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function Uf(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=je(),c=t.add(2*H),d=15*H,f=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,m,h;for(let _=0;_!==d;_+=H){let g=f.add(_),y=g.readPointer();o!==void 0&&y.equals(o)||s!==void 0&&y.equals(s)||l!==void 0&&y.equals(l)?g.writePointer(p):y.equals(e)?u=_:y.equals(n)?(m=_,g.writePointer(i)):y.equals(r)&&(h=_,g.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:m,epilogueOffset:h}}function zi(t){return new Kr(t)}function Di(t,e,n){let{method:r,oldMethod:o}=t,i=je();t.methodsArray.add(t.methodIndex*H).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*H).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Cf|Lf)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:m}=t;m.isNull()||s(m)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*H),f=Memory.alloc(H);f.writePointer(i.doKlass),d.writePointer(f),d.add(H).writePointer(n),d.add(2*H).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:m}=t;if(!m.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(m,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Bf(t,e,n){let r=je(),o=Gi(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|If|Tf|Af|Nf)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*H);s.writePointer(o.method),s.add(H).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Gi(t){let e=Bi(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*H,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Ui(i,o,r),l=Ui(t,n,r);return s.oldMethod=l,s}function Ui(t,e,n){let r=je(),o=Bi(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),m=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),_=u.add(o.constantPool.cacheOffset).readPointer(),g=kf(),y=h.add(g.methodsOffset).readPointer(),L=y.readS32(),I=y.add(H),N=e.add(o.constMethod.methodIdnumOffset).readU16(),j=t.add(o.method.vtableIndexOffset),A=j.readS32(),k=h.add(g.vtableOffset),S=h.add(g.oopMapCacheOffset).readPointer(),O=r.version>=10?h.add(g.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:m,instanceKlass:h,methodsArray:I,methodsCount:L,methodIndex:N,vtableIndex:A,vtableIndexPtr:j,vtable:k,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:O,cache:_,oopMapCache:S}}function $f(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Vf(){let t=je(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*H,i=H,s=2*H,l=3*H,a=4*H,c=n==="method:early"?H:0,d=a+c,f=d+4,p=f+4+8,u=p+H,m=c!==0?a:u,h=o-2*H,_=o-H,g=8,y=g+H,L=y+H,I=n==="const-method"?H:0,N=L+I,j=N+14,A=2*H,k=3*H;return{getAdapterPointer:I!==0?function(O,F){return F.add(L)}:function(O,F){return O.add(m)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:_},constMethod:{constantPoolOffset:g,stackmapDataOffset:y,sizeOffset:N,methodIdnumOffset:j},constantPool:{cacheOffset:A,instanceKlassOffset:k}}}var zf={x64:Hf};function Gf(){let{version:t,createNewDefaultVtableIndices:e}=je(),n=zf[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Be(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*H,s=r-17*H,l=r-o*H;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function Hf(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Hi=J;try{Rt()}catch{Hi=je}var Pt=Hi;var Jf=`#include <json-glib/json-glib.h>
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
`,Zf=/(.+)!([^/]+)\/?([isu]+)?/,Ae=null,Zi=null,Xe=class t{static build(e,n){return Ji(n),Zi(e,n,r=>new t(Ae.new(e,r,n)))}static enumerateMethods(e,n,r){Ji(r);let o=e.match(Zf);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let p=Ae.enumerateMethodsJvm(i,s,dt(l),dt(a),dt(c),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let m=ptr(u.loader);return u.loader=m.isNull()?null:m,u})}finally{Ae.dealloc(p)}}else Te(r.vm,r,p=>{let u=Ae.enumerateMethodsArt(i,s,dt(l),dt(a),dt(c));try{let m=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;f=JSON.parse(u.readUtf8String()).map(_=>{let g=_.loader;return _.loader=g!==0?m(h,p,ptr(g)):null,_})}finally{Ae.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return Ae.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ae.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ae.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ae.dealloc(e)}}};function Ji(t){Ae===null&&(Ae=Wf(t),Zi=qf(Ae,t.vm))}function Wf(t){let e=Pt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:m}=t.javaLangClass(),h=t.javaLangReflectMethod(),_=t.javaLangReflectField(),g=p;[n!==null?n:NULL,u,m,h.getName,h.getModifiers,_.getName,_.getModifiers].forEach(A=>{g=g.writePointer(A).add(r)});let y=p.add(s),{vm:L}=t;if(e.flavor==="art"){let A;if(n!==null)A=[0,0,0,0];else{let F=Pr(L).offset;A=[F.ifields,F.methods,F.sfields,F.copiedMethodsOffset]}let k=Se(L),S=fn(L),O=y;[1,...A,k.size,k.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(F=>{O=O.writeUInt(F).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((F,T)=>{F===void 0&&(F=NULL),O=O.writePointer(F).add(r)})}let I=new CModule(Jf,{lock:d,models:f,java_api:p,art_api:y}),N={exceptions:"propagate"},j={exceptions:"propagate",scheduling:"exclusive"};return{handle:I,new:new NativeFunction(I.model_new,"pointer",["pointer","pointer","pointer"],N),has:new NativeFunction(I.model_has,"bool",["pointer","pointer"],j),find:new NativeFunction(I.model_find,"pointer",["pointer","pointer"],j),list:new NativeFunction(I.model_list,"pointer",["pointer"],j),enumerateMethodsArt:new NativeFunction(I.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],N),enumerateMethodsJvm:new NativeFunction(I.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],N),dealloc:new NativeFunction(I.dealloc,"void",["pointer"],j)}}function qf(t,e){let n=Pt();if(n.flavor!=="art")return Kf;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Te(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Kf(t,e,n){return n(NULL)}function dt(t){return t?1:0}var jt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Ft=1,Xr=256,Wi=65536,Yf=305419896,qi=32,Ki=12,Yi=8,Qi=8,Xi=4,es=4,ts=12,Qf=0,Xf=1,ep=2,tp=3,np=4,rp=5,op=6,ip=4096,sp=4097,ap=4099,lp=8192,cp=8193,dp=8194,up=8195,fp=8196,pp=8198,hp=24,_p=28,mp=2,gp=24,ns=b.from([3,0,7,14,0]),Yr="Ldalvik/annotation/Throws;",bp=b.from([0]);function yp(t){let e=new eo,n=Object.assign({},t);return e.addClass(n),e.build()}var eo=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=wp(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:p}=e,u=0,m=0,h=8,_=12,g=20,y=112;u+=y;let L=u,I=p.length*es;u+=I;let N=u,j=f.length*Xi;u+=j;let A=u,k=s.length*Ki;u+=k;let S=u,O=o.length*Yi;u+=O;let F=u,T=i.length*Qi;u+=T;let D=u,$=n.length*qi;u+=$;let V=u,B=c.map(R=>{let U=u;return R.offset=U,u+=4+R.items.length*4,U}),G=n.reduce((R,U)=>(U.classData.constructorMethods.forEach(q=>{let[,Y,K]=q;(Y&Xr)===0&&K>=0&&(q.push(u),R.push({offset:u,superConstructor:K}),u+=gp)}),R),[]);a.forEach(R=>{R.offset=u,u+=16+R.methods.length*8});let re=r.map(R=>{u=Qr(u,4);let U=u;return R.offset=U,u+=4+2*R.types.length,U}),ie=l.map(R=>{u=Qr(u,4);let U=u;return R.offset=U,u+=4+2*R.types.length,U}),ue=[],ee=p.map(R=>{let U=u,z=b.from(Ie(R.length)),q=b.from(R,"utf8"),Y=b.concat([z,q,bp]);return ue.push(Y),u+=Y.length,U}),ce=G.map(R=>{let U=u;return u+=ns.length,U}),te=d.map(R=>{let U=vp(R);return R.offset=u,u+=U.length,U}),se=n.map((R,U)=>{R.classData.offset=u;let z=Ep(R);return u+=z.length,z}),Re=0,vt=0;u=Qr(u,4);let W=u,we=r.length+l.length,Fe=4+(o.length>0?1:0)+2+c.length+G.length+a.length+(we>0?1:0)+1+ce.length+d.length+n.length+1,We=4+Fe*ts;u+=We;let ze=u-V,ot=u,x=b.alloc(ot);x.write(`dex
035`),x.writeUInt32LE(ot,32),x.writeUInt32LE(y,36),x.writeUInt32LE(Yf,40),x.writeUInt32LE(Re,44),x.writeUInt32LE(vt,48),x.writeUInt32LE(W,52),x.writeUInt32LE(p.length,56),x.writeUInt32LE(L,60),x.writeUInt32LE(f.length,64),x.writeUInt32LE(N,68),x.writeUInt32LE(s.length,72),x.writeUInt32LE(A,76),x.writeUInt32LE(o.length,80),x.writeUInt32LE(o.length>0?S:0,84),x.writeUInt32LE(i.length,88),x.writeUInt32LE(F,92),x.writeUInt32LE(n.length,96),x.writeUInt32LE(D,100),x.writeUInt32LE(ze,104),x.writeUInt32LE(V,108),ee.forEach((R,U)=>{x.writeUInt32LE(R,L+U*es)}),f.forEach((R,U)=>{x.writeUInt32LE(R,N+U*Xi)}),s.forEach((R,U)=>{let[z,q,Y]=R,K=A+U*Ki;x.writeUInt32LE(z,K),x.writeUInt32LE(q,K+4),x.writeUInt32LE(Y!==null?Y.offset:0,K+8)}),o.forEach((R,U)=>{let[z,q,Y]=R,K=S+U*Yi;x.writeUInt16LE(z,K),x.writeUInt16LE(q,K+2),x.writeUInt32LE(Y,K+4)}),i.forEach((R,U)=>{let[z,q,Y]=R,K=F+U*Qi;x.writeUInt16LE(z,K),x.writeUInt16LE(q,K+2),x.writeUInt32LE(Y,K+4)}),n.forEach((R,U)=>{let{interfaces:z,annotationsDirectory:q}=R,Y=z!==null?z.offset:0,K=q!==null?q.offset:0,wt=0,Ce=D+U*qi;x.writeUInt32LE(R.index,Ce),x.writeUInt32LE(R.accessFlags,Ce+4),x.writeUInt32LE(R.superClassIndex,Ce+8),x.writeUInt32LE(Y,Ce+12),x.writeUInt32LE(R.sourceFileIndex,Ce+16),x.writeUInt32LE(K,Ce+20),x.writeUInt32LE(R.classData.offset,Ce+24),x.writeUInt32LE(wt,Ce+28)}),c.forEach((R,U)=>{let{items:z}=R,q=B[U];x.writeUInt32LE(z.length,q),z.forEach((Y,K)=>{x.writeUInt32LE(Y.offset,q+4+K*4)})}),G.forEach((R,U)=>{let{offset:z,superConstructor:q}=R,Y=1,K=1,wt=1,Ce=0,Zt=4;x.writeUInt16LE(Y,z),x.writeUInt16LE(K,z+2),x.writeUInt16LE(wt,z+4),x.writeUInt16LE(Ce,z+6),x.writeUInt32LE(ce[U],z+8),x.writeUInt32LE(Zt,z+12),x.writeUInt16LE(4208,z+16),x.writeUInt16LE(q,z+18),x.writeUInt16LE(0,z+20),x.writeUInt16LE(14,z+22)}),a.forEach(R=>{let U=R.offset,z=0,q=0,Y=R.methods.length,K=0;x.writeUInt32LE(z,U),x.writeUInt32LE(q,U+4),x.writeUInt32LE(Y,U+8),x.writeUInt32LE(K,U+12),R.methods.forEach((wt,Ce)=>{let Zt=U+16+Ce*8,[Ka,Ya]=wt;x.writeUInt32LE(Ka,Zt),x.writeUInt32LE(Ya.offset,Zt+4)})}),r.forEach((R,U)=>{let z=re[U];x.writeUInt32LE(R.types.length,z),R.types.forEach((q,Y)=>{x.writeUInt16LE(q,z+4+Y*2)})}),l.forEach((R,U)=>{let z=ie[U];x.writeUInt32LE(R.types.length,z),R.types.forEach((q,Y)=>{x.writeUInt16LE(q,z+4+Y*2)})}),ue.forEach((R,U)=>{R.copy(x,ee[U])}),ce.forEach(R=>{ns.copy(x,R)}),te.forEach((R,U)=>{R.copy(x,d[U].offset)}),se.forEach((R,U)=>{R.copy(x,n[U].classData.offset)}),x.writeUInt32LE(Fe,W);let fe=[[Qf,1,m],[Xf,p.length,L],[ep,f.length,N],[tp,s.length,A]];o.length>0&&fe.push([np,o.length,S]),fe.push([rp,i.length,F]),fe.push([op,n.length,D]),c.forEach((R,U)=>{fe.push([ap,R.items.length,B[U]])}),G.forEach(R=>{fe.push([cp,1,R.offset])}),a.forEach(R=>{fe.push([pp,1,R.offset])}),we>0&&fe.push([sp,we,re.concat(ie)[0]]),fe.push([dp,p.length,ee[0]]),ce.forEach(R=>{fe.push([up,1,R])}),d.forEach(R=>{fe.push([fp,1,R.offset])}),n.forEach(R=>{fe.push([lp,1,R.classData.offset])}),fe.push([ip,1,W]),fe.forEach((R,U)=>{let[z,q,Y]=R,K=W+4+U*ts;x.writeUInt16LE(z,K),x.writeUInt32LE(q,K+4),x.writeUInt32LE(Y,K+8)});let Bo=new Checksum("sha1");return Bo.update(x.slice(_+g)),b.from(Bo.getDigest()).copy(x,_),x.writeUInt32LE(Ap(x,_),h),x}};function Ep(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return b.from([0].concat(Ie(e.length)).concat(Ie(n.length)).concat(Ie(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ie(s)).concat(Ie(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ie(s)).concat(Ie(l)).concat(Ie(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ie(s)).concat(Ie(l)).concat([0]),[])))}function vp(t){let{thrownTypes:e}=t;return b.from([mp].concat(Ie(t.type)).concat([1]).concat(Ie(t.value)).concat([_p,e.length]).concat(e.reduce((n,r)=>(n.push(hp,r),n),[])))}function wp(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(T=>{let{name:D,superClass:$,sourceFileName:V}=T;e.add("this"),e.add(D),n.add(D),e.add($),n.add($),e.add(V),T.interfaces.forEach(B=>{e.add(B),n.add(B)}),T.fields.forEach(B=>{let[G,re]=B;e.add(G),e.add(re),n.add(re),o.push([T.name,re,G])}),T.methods.some(([B])=>B==="<init>")||(T.methods.unshift(["<init>","V",[]]),l.add(D)),T.methods.forEach(B=>{let[G,re,ie,ue=[],ee]=B;e.add(G);let ce=c(re,ie),te=null;if(ue.length>0){let se=ue.slice();se.sort(),te=se.join("|");let Re=s[te];Re===void 0&&(Re={id:te,types:se},s[te]=Re),e.add(Yr),n.add(Yr),ue.forEach(vt=>{e.add(vt),n.add(vt)}),e.add("value")}if(i.push([T.name,ce,G,te,ee]),G==="<init>"){a.add(D+"|"+ce);let se=$+"|"+ce;l.has(D)&&!a.has(se)&&(i.push([$,ce,G,null,0]),a.add(se))}})});function c(T,D){let $=[T].concat(D),V=$.join("|");if(r[V]!==void 0)return V;e.add(T),n.add(T),D.forEach(G=>{e.add(G),n.add(G)});let B=$.map(Tp).join("");return e.add(B),r[V]=[V,B,T,D],V}let d=Array.from(e);d.sort();let f=d.reduce((T,D,$)=>(T[D]=$,T),{}),p=Array.from(n).map(T=>f[T]);p.sort(rs);let u=p.reduce((T,D,$)=>(T[d[D]]=$,T),{}),m=Object.keys(r).map(T=>r[T]);m.sort(Ip);let h={},_=m.map(T=>{let[,D,$,V]=T,B;if(V.length>0){let G=V.join("|");B=h[G],B===void 0&&(B={types:V.map(re=>u[re]),offset:-1},h[G]=B)}else B=null;return[f[D],u[$],B]}),g=m.reduce((T,D,$)=>{let[V]=D;return T[V]=$,T},{}),y=Object.keys(h).map(T=>h[T]),L=o.map(T=>{let[D,$,V]=T;return[u[D],u[$],f[V]]});L.sort(Cp);let I=i.map(T=>{let[D,$,V,B,G]=T;return[u[D],g[$],f[V],B,G]});I.sort(Lp);let N=Object.keys(s).map(T=>s[T]).map(T=>({id:T.id,type:u[Yr],value:f.value,thrownTypes:T.types.map(D=>u[D]),offset:-1})),j=N.map(T=>({id:T.id,items:[T],offset:-1})),A=j.reduce((T,D,$)=>(T[D.id]=$,T),{}),k={},S=[],O=t.map(T=>{let D=u[T.name],$=Ft,V=u[T.superClass],B,G=T.interfaces.map(W=>u[W]);if(G.length>0){G.sort(rs);let W=G.join("|");B=k[W],B===void 0&&(B={types:G,offset:-1},k[W]=B)}else B=null;let re=f[T.sourceFileName],ie=I.reduce((W,we,Fe)=>{let[We,ze,ot,x,fe]=we;return We===D&&W.push([Fe,ot,x,ze,fe]),W},[]),ue=null,ee=ie.filter(([,,W])=>W!==null).map(([W,,we])=>[W,j[A[we]]]);ee.length>0&&(ue={methods:ee,offset:-1},S.push(ue));let ce=L.reduce((W,we,Fe)=>{let[We]=we;return We===D&&W.push([Fe>0?1:0,Ft]),W},[]),te=f["<init>"],se=ie.filter(([,W])=>W===te).map(([W,,,we])=>{if(l.has(T.name)){let Fe=-1,We=I.length;for(let ze=0;ze!==We;ze++){let[ot,x,fe]=I[ze];if(ot===V&&fe===te&&x===we){Fe=ze;break}}return[W,Ft|Wi,Fe]}else return[W,Ft|Wi|Xr,-1]}),Re=Sp(ie.filter(([,W])=>W!==te).map(([W,,,,we])=>[W,we|Ft|Xr]));return{index:D,accessFlags:$,superClassIndex:V,interfaces:B,sourceFileIndex:re,annotationsDirectory:ue,classData:{instanceFields:ce,constructorMethods:se,virtualMethods:Re,offset:-1}}}),F=Object.keys(k).map(T=>k[T]);return{classes:O,interfaces:F,fields:L,methods:I,protos:_,parameters:y,annotationDirectories:S,annotationSets:j,throwsAnnotations:N,types:p,strings:d}}function Sp(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function rs(t,e){return t-e}function Ip(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Cp(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Lp(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Tp(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ie(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Qr(t,e){let n=t%e;return n===0?t:t+e-n}function Ap(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var os=yp;var Np=1,to=null,is=null;function ss(t){to=t}function no(t,e,n){let r=ut(t);return r===null&&(t.indexOf("[")===0?r=ro(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=xp(t,e,n))),Object.assign({className:t},r)}var as={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ne,toJni:Ne,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ne,toJni:Ne,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ne,toJni:Ne,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ne,toJni:Ne,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},kp=new Set(Object.values(as).map(t=>t.name));function ut(t){let e=as[t];return e!==void 0?e:null}function xp(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Mp(n):o=Rp(t,e,n),r[t]=o),o}function Mp(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Rp(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:et(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Op=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Pp("["+e,n),t),{});function Pp(t,e){let n=E.prototype,r=Bp(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Up(i,e)},fromJni(i,s,l){return Fp(i,o,s,l)},toJni(i,s){return Dp(i,o,s)}}}function ro(t,e,n){let r=Op[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=no(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");kp.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],m=f.getArrayLength(d);for(let h=0;h!==m;h++){let _=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(_,f))}finally{f.deleteLocalRef(_)}}try{u.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),p)}return u.$dispose=jp,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=n.use(o).$borrowClassHandle(f);try{let _=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let g=0;g!==u;g++){let y=i.toJni(d[g],f);try{f.setObjectArrayElement(_,g,y)}finally{i.type==="pointer"&&f.getObjectRefType(y)===Np&&f.deleteLocalRef(y)}f.throwIfExceptionPending()}return _}finally{h.unref(f)}}}}function jp(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Fp(t,e,n,r){if(t.isNull())return null;let o=ut(e.typeName),i=n.getArrayLength(t);return new mn(t,e,o,i,n,r)}function Dp(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=ut(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Up(t,e){if(t===null)return!0;if(t instanceof mn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=ut(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function mn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,is)}is={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(mn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new mn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=to.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=to.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function et(t){return"L"+t.replace(/\./g,"/")+";"}function Bp(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ne(t){return t}var $p=4,{ensureClassInitialized:ls,makeMethodMangler:hs}=hn,Vp=8,so=1,Ut=2,$e=3,oo=1,ao=2,gn=1,_s=2,cs=Symbol("PENDING_USE"),ds="/data/local/tmp",{getCurrentThreadId:yn,pointerSize:Dt}=Process,ge={state:"empty",factories:[],loaders:null,Integer:null},Z=null,X=null,ms=null,gs=null,bs=null,ys=null,Es=null,us=null,io=null,pt=new Map,He=class t{static _initialize(e,n){Z=e,X=n,ms=n.flavor==="art",n.flavor==="jvm"&&(ls=$i,hs=zi)}static _disposeAll(e){ge.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=lh(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,uo(i,e),i}constructor(){this.cacheDir=ds,this.codeCacheDir=ds+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new jt(10,Gp),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],ge.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),$r(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&ge.state==="ready"&&this===ge.factories[0]&&uo(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Z.getEnv(),{_loader:s}=this,l=s!==null?Jp(e,s,i):Hp(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===cs;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=cs),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=zp(),i=Object.create(po.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;ls(r,a),i.$l=Xe.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Z.getEnv();return e.$clone(n)}cast(e,n,r){let o=Z.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,gn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,gn,r,!1);return i.$r=Script.bindWeak(i,Z.makeHandleDestructor(e)),i}array(e,n){let r=Z.getEnv(),o=ut(e);o!==null&&(e=o.name);let i=ro("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Z.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:et(l),sourceFileName:dh(l),superClass:et(c.$n),interfaces:a.map(S=>et(S.$n)),fields:d,methods:f},u=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(O=>{let F=this.cast(O,o).getCanonicalName();u.push(this.use(F))})});let m=e.fields||{};Object.getOwnPropertyNames(m).forEach(S=>{let O=this._getType(m[S]);d.push([S,O.name])});let h={},_={};u.forEach(S=>{let O=S.$borrowClassHandle(n);r.push(O);let F=O.value;S.$ownMembers.filter(T=>S[T].overloads!==void 0).forEach(T=>{let D=S[T],$=D.overloads,V=$.map(B=>fs(T,B.returnType,B.argumentTypes));h[T]=[D,V,F],$.forEach((B,G)=>{let re=V[G];_[re]=[B,F]})})});let g=e.methods||{},L=Object.keys(g).reduce((S,O)=>{let F=g[O],T=O==="$init"?"<init>":O;return F instanceof Array?S.push(...F.map(D=>[T,D])):S.push([T,F]),S},[]),I=[];L.forEach(([S,O])=>{let F=$e,T,D,$=[],V;if(typeof O=="function"){let ie=h[S];if(ie!==void 0&&Array.isArray(ie)){let[ue,ee,ce]=ie;if(ee.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete _[ee[0]];let te=ue.overloads[0];F=te.type,T=te.returnType,D=te.argumentTypes,V=O;let se=n.toReflectedMethod(ce,te.handle,0),Re=s(n.handle,se,i.getGenericExceptionTypes);$=fo(n,Re).map(et),n.deleteLocalRef(Re),n.deleteLocalRef(se)}else T=this._getType("void"),D=[],V=O}else{if(O.isStatic&&(F=Ut),T=this._getType(O.returnType||"void"),D=(O.argumentTypes||[]).map(ee=>this._getType(ee)),V=O.implementation,typeof V!="function")throw new Error("Expected a function implementation for method: "+S);let ie=fs(S,T,D),ue=_[ie];if(ue!==void 0){let[ee,ce]=ue;delete _[ie],F=ee.type,T=ee.returnType,D=ee.argumentTypes;let te=n.toReflectedMethod(ce,ee.handle,0),se=s(n.handle,te,i.getGenericExceptionTypes);$=fo(n,se).map(et),n.deleteLocalRef(se),n.deleteLocalRef(te)}}let B=T.name,G=D.map(ie=>ie.name),re="("+G.join("")+")"+B;f.push([S,B,G,$,F===Ut?Vp:0]),I.push([S,re,F,T,D,V])});let N=Object.keys(_);if(N.length>0)throw new Error("Missing implementation for: "+N.join(", "));let j=bn.fromBuffer(os(p),this);try{j.load()}finally{j.file.delete()}let A=this.use(e.name),k=L.length;if(k>0){let S=3*Dt,O=Memory.alloc(k*S),F=[],T=[];I.forEach(([V,B,G,re,ie,ue],ee)=>{let ce=Memory.allocUtf8String(V),te=Memory.allocUtf8String(B),se=vs(V,A,G,re,ie,ue);O.add(ee*S).writePointer(ce),O.add(ee*S+Dt).writePointer(te),O.add(ee*S+2*Dt).writePointer(se),T.push(ce,te),F.push(se)});let D=A.$borrowClassHandle(n);r.push(D);let $=D.value;n.registerNatives($,O,k),n.throwIfExceptionPending(),A.$nativeMethods=F}return A}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Z.getEnv(),{flavor:o}=X;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=X["art::gc::Heap::VisitObjects"]===void 0;if(i&&X["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Te(Z,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=X,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((g,y,L,I)=>(L.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let p=Memory.alloc($p),u=Memory.alloc(Dt);i.getObjectsWithTags(1,f,p,u,NULL);let m=p.readS32(),h=u.readPointer(),_=[];for(let g=0;g!==m;g++)_.push(h.add(g*Dt).readPointer());i.deallocate(h);try{for(let g of _){let y=this.cast(g,o);if(r.onMatch(y)==="stop")break}r.onComplete()}finally{_.forEach(g=>{n.deleteLocalRef(g)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Mt.$new(r,Z),l,a=i.$borrowClassHandle(n);try{let p=X["art::JavaVMExt::DecodeGlobal"](X.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=xt.$new();X["art::gc::Heap::GetInstances"](X.artHeap,s,l,c,d);let f=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=X["art::JavaVMExt::AddGlobalRef"],a=X.vm,c,d=i.$borrowClassHandle(n);try{c=X["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=Zr(c,p=>{s.push(l(a,r,p))});X["art::gc::Heap::VisitObjects"](X.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(X.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return X.addLocalReference=d,Z.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){X.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=hn,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=X.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let p=d.toMatchPattern(),u=X.dvmHeapSourceGetBase(),h=X.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(_,g)=>{X.dvmIsValidObject(_)&&Z.perform(y=>{let L=y.handle.add(a).readPointer(),I,N=X.addLocalReference(L,_);try{I=s.cast(N,o)}finally{y.deleteLocalRef(N)}if(r.onMatch(I)==="stop")return"stop"})},onError(_){},onComplete(){r.onComplete()}})}}openClassFile(e){return new bn(e,null,this)}_getType(e,n=!0){return no(e,n,this)}};function zp(){return function(t,e,n,r){return po.call(this,t,e,n,r)}}function po(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Z.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,gs)}gs={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(po.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Z.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Z.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Z.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Z.getEnv(),e=this.$s.$C;return new e(this.$h,_s,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Z.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Zp(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Z.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Z.getEnv(),o=this.$borrowClassHandle(r);try{n=Wp(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new ho(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Z.getEnv(),l=this.$borrowClassHandle(s);try{n=qp(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function ho(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}ho.prototype.ref=function(){return this.refs++,this};ho.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Gp(t,e){t.unref(e)}function Hp(t){let e=t.replace(/\./g,"/");return function(n){let r=yn();Ss(r);try{return n.findClass(e)}finally{Is(r)}}}function Jp(t,e,n){return io===null&&(us=n.vaMethod("pointer",["pointer"]),io=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=yn();Ss(i);try{let s=us(r.handle,e.$h,io,o);return r.throwIfExceptionPending(),s}finally{Is(i),r.deleteLocalRef(o)}}}function Zp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Wp(t,e,n){let{$n:r,$f:o}=e,i=ch(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),m=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(m);if(h!==0)for(let _=0;_!==h;_++){let g,y,L=n.getObjectArrayElement(m,_);try{g=n.fromReflectedMethod(L),y=a(n.handle,L,l.getGenericParameterTypes)}finally{n.deleteLocalRef(L)}let I;try{I=fo(n,y).map(N=>o._getType(N))}finally{n.deleteLocalRef(y)}d.push(ft(i,e,so,g,p,I,n)),f.push(ft(i,e,$e,g,u,I,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let g=n.javaLangObject(),y=n.getMethodId(g,"<init>","()V");d.push(ft(i,e,so,y,p,[],n)),f.push(ft(i,e,$e,y,u,[],n))}}finally{n.deleteLocalRef(m)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:lo(d),initOnly:lo(f)}}function qp(t,e,n,r,o){return e.startsWith("m")?Kp(t,e,n,r,o):ih(t,e,n,r,o)}function Kp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?Ut:$e,m=ptr(p.substr(1)),h,_=[],g=o.toReflectedMethod(n,m,u===Ut?1:0);try{let y=!!c(o.handle,g,l.isVarArgs),L=a(o.handle,g,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(L))}finally{o.deleteLocalRef(L)}let I=a(o.handle,g,l.getParameterTypes);try{let N=o.getArrayLength(I);for(let j=0;j!==N;j++){let A=o.getObjectArrayElement(I,j),k;try{k=y&&j===N-1?o.getArrayTypeName(A):o.getTypeName(A)}finally{o.deleteLocalRef(A)}let S=i._getType(k);_.push(S)}}finally{o.deleteLocalRef(I)}}catch{return null}finally{o.deleteLocalRef(g)}return ft(t,r,u,m,h,_,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&nh(d);let f=lo(d);return function(p){return f}}function lo(t){let e=Yp();return Object.setPrototypeOf(e,bs),e._o=t,e}function Yp(){let t=function(){return t.invoke(this,arguments)};return t}bs=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}co(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return tt(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return tt(this),this._o[0].implementation},set(t){tt(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return tt(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return tt(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return tt(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return tt(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===$e&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;co(this.methodName,this.overloads,"argument types do not match any of:")}}});function fs(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function tt(t){let e=t._o;e.length>1&&co(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function co(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function ft(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=Z.getEnv());let d,f;return n===$e?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):n===Ut?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),Qp([t,e,n,r,o,i,d,f])}function Qp(t){let e=Xp();return Object.setPrototypeOf(e,ys),e._p=t,e}function Xp(){let t=function(){return t.invoke(this,arguments)};return t}ys=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===so)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Z),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,f=vs(i,s,l,c,d,t,this),p=hs(a);f._m=p,this._r=f,p.replace(f,l===$e,d,Z,X),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return ft(...e,null,t)}},invoke:{value(t,e){let n=Z.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===$e,c=e.length,d=2+c;n.pushLocalFrame(d);let f=null;try{let p;a?p=t.$getHandle():(f=t.$borrowClassHandle(n),p=f.value);let u,m=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,X),ms&&l._c.has(yn())&&(m=_s));let h=[n.handle,p,u];for(let y=0;y!==c;y++)h.push(s[y].toJni(e[y],n));let _;m===gn?_=r[6]:(_=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let g=_.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(g,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function vs(t,e,n,r,o,i,s=null){let l=new Set,a=eh([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function eh(t){return function(){return th(arguments,t)}}function th(t,e){let n=new E(t[0],Z),[r,o,i,s,l,a,c,d]=e,f=[],p;if(i===$e){let h=o.$C;p=new h(t[1],gn,n,!1)}else p=o;let u=yn();n.pushLocalFrame(3);let m=!0;Z.link(u,n);try{d.add(u);let h;c===null||!pt.has(u)?h=a:h=c;let _=[],g=t.length-2;for(let I=0;I!==g;I++){let j=l[I].fromJni(t[2+I],n,!1);_.push(j),f.push(j)}let y=h.apply(p,_);if(!s.isCompatible(y))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let L=s.toJni(y,n);return s.type==="pointer"&&(L=n.popLocalFrame(L),m=!1,f.push(y)),L}catch(h){let _=h.$h;return _!==void 0?n.throw(_):Script.nextTick(()=>{throw h}),s.defaultValue}finally{Z.unlink(u),m&&n.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let _=h.$dispose;_!==void 0&&_.call(h)})}}function nh(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(rh([e,n]))}function rh(t){let e=oh();return Object.setPrototypeOf(e,Es),e._p=t,e}function oh(){return function(){return this}}Es=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function ih(t,e,n,r,o){let i=e[2]==="s"?oo:ao,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===oo?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===oo?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),sh([i,d,s,f,p])}function sh(t){return function(e){return new ws([e].concat(t))}}function ws(t){this._p=t}Object.defineProperties(ws.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Z.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===ao){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Z.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===ao){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var bn=class t{static fromBuffer(e,n){let r=ps(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),ah(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Z.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=ps(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function ps(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function ah(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function lh(){switch(ge.state){case"empty":{ge.state="pending";let t=ge.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");ge.loaders=e.$new(),ge.Integer=n;let r=t.loader;return r!==null&&uo(t,r),ge.state="ready",ge}case"pending":do Thread.sleep(.05);while(ge.state==="pending");return ge;case"ready":return ge}}function uo(t,e){let{factories:n,loaders:r,Integer:o}=ge,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Ss(t){let e=pt.get(t);e===void 0&&(e=0),e++,pt.set(t,e)}function Is(t){let e=pt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?pt.delete(t):pt.set(t,e)}function ch(t){return t.slice(t.lastIndexOf(".")+1)}function fo(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function dh(t){let e=t.split(".");return e[e.length-1]+".java"}var uh=4,Cs=Process.pointerSize,_o=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=He,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Pt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Pe(e);return this.vm=n,ss(n),He._initialize(n,e),this.classFactory=new He,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{He._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Pe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Rt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();me("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(uh),l=Memory.alloc(Cs);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*Cs).readPointer());o.deallocate(c);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Te(n,o,l=>{let a=Dr(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Te(r,i,f=>{let p=Ur(u=>(a.push(c(d,f,u)),!0));Fr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=n.cast(f,l);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let m=d.add(p).add(4).readPointer();if(m.isNull()||m.equals(r))continue;let _=m.add(24).readPointer().readUtf8String();if(_.startsWith("L")){let g=_.substring(1,_.length-1).replace(/\//g,".");e.onMatch(g)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Xe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Ls(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Ls(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,m){return i||(i=!0,Ts(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,Ts(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Br(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Gr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Hr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return zr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Ls(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ts(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var mo=new _o;Script.bindWeak(mo,()=>{mo._dispose()});var v=mo;var fh="iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABi0lEQVR4nO2Z0ZGCMBRF7+7Yx6YUSrETZiuxFOyE7cT9IHdGGQgEEt5L8s4MP4J4z1F/FDAMQxDnjyYZALz80aOxEO/yzUVYkm8mQki++gh75KuNsCY/AHisnKsmQkieVBthjzypLkKMPKkmwhF5UnyEM/Kk2Agp5ElxEVLKk2Ii5JAn6iPklCdqI1whT9RFuFKeqIkgIU/EI0jKE7EIGuTJ5RE0yZPLImiUJ9kjaJYn2SKUIE+SRyhJniSLUKI8OR2hZHlyOEIN8iQ6Qk3yZHeEGuXJZoR+5YKQvMu1NhNrEe7A8rsfkufNRgBdpsExdJi2jJi2rbEUYQCmCnvlY669ivkb2AWunUfoeaLzJ+8bLza/wXhoclpGfG4KfQqAmevNP/j0Rws88eb6LTZDCRZAeoA0FkB6gDQWQHqANBZAeoA0FkB6gDQWQHqANBZAeoA0zQe4bV+yiUtwDzHOBnDQ8bPYYZr/CsQG+MsxoiQclv9g0HR0MUJfUfoTzr/Iz4Hn5uZXeoBhFMY/UBfJFoTHTzoAAAAASUVORK5CYII=",ph="iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAlpJREFUeF7t2911wiAUB/DcbEHy0HYTnaQ6Se0k2kmaTlJfErbw9uAxPZpAhPBxiV4fNQX+PxAipFA8+QuePH/BAJQjQEr5quoXQhyp2kE2Arqu+y6KYqWCI+KuLMsvCggSgOvwfc9TISQH0IWnREgKMBWeCiEZgE14CoQkABPhG0Q8AsBmuAqkmhOiA0yFr6pqrYK3bbunQogKYBO+73kqhGgALuEpEaIAzAlPhRAcwCc8BUJQgBDhUyMEAwgZPiVCEIAY4VMheAPEDJ8CwQsgRfjYCLMBUoaPiTALgCJ8LARnAMrwMRCcAHIIHxrBGiCn8CERrAByDB8K4S5AzuFDIEwCLCG8L4IRYEnhfRC0AEsMPxdhBLDk8HMQbgAeIbwrwj/AI4V3QTgDPGJ4WwRo2/YDAHaa4+mm37cffqaOtSlOcjVttHrLtOUOAFsw9L4x/FVh6kRnK4RorFoR6SIp5QoR96p4RGzqut7qqjIgNCCl3PQFXP5wquetr42Ud1TssAMBYG3qlCGCOn47zwFK8XQ6vZdl+SOEOJgar1E8VlX1liqsrp6u636Lojg/aXIZBQfTKNBlvftb4LrSRwAYIjKAy/DlETA+xl7cHMBfgYEAzwE8BzgI8CTIk+DoYSZeBZZ2K8zLIC+DtwJ8H+CwCuqe6ORJkCfBhW2IBF8F1BaUy9co9LWIqP71xnpHKDRA6Dze5SHi5JYYA3jeB5jOELx7LlQBUUeAOhBBRLULm+1raltc12inG6HLtrKacNQ2+ktuCnVdf7q2yRnAtYLcr2eA3Hsodvv+AJ1R/+gX3AgGAAAAAElFTkSuQmCC",As=64,go=48,Ns=null,ks=null;function xs(t,e){let n=t?ks:Ns;if(n!==null)return n;try{let r=v.use("android.util.Base64"),o=v.use("android.graphics.BitmapFactory"),i=v.use("java.lang.String"),s=t?ph:fh,l=r.decode.overload("java.lang.String","int").call(r,i.$new(s),r.NO_WRAP.value),a=o.decodeByteArray(l,0,l.length);if(a===null||Number(a.getWidth())!==As||Number(a.getHeight())!==As)return e(`home_icon_decode_failed night=${t} reason=invalid_bitmap`),null;let c=v.retain(a);return t?ks=c:Ns=c,c}catch(r){return e(`home_icon_decode_failed night=${t} error=${r}`),null}}function Ms(t,e,n,r){let o=xs(e,r);if(o===null)return null;try{let i=v.use("android.widget.ImageView"),s=v.use("android.widget.ImageView$ScaleType"),l=v.use("java.lang.String"),a=i.$new(t);return a.setScaleType(s.CENTER_INSIDE.value),a.setAdjustViewBounds(!1),a.setImageBitmap(o),a.setTag(l.$new(n)),a.setClickable(!1),a.setFocusable(!1),a}catch(i){return r(`home_icon_view_create_failed night=${e} error=${i}`),null}}function Rs(t,e,n,r){let o=xs(e,r);if(o===null)return!1;try{let i=v.use("android.widget.ImageView"),s=v.cast(t,i);return s.setImageBitmap(o),s.invalidate(),r(`home_icon_bitmap_applied reason=${n} night=${e}`),!0}catch(i){return r(`home_icon_bitmap_apply_failed reason=${n} night=${e} error=${i}`),!1}}var bo="dock_rear_door_panel",yo="dock_rear_door";function Os(t){let e=!1,n=!1;function r(_){try{return!!_()}catch{return!1}}function o(_){try{let g=Number(_.getId());return g>0?String(_.getResources().getResourceName(g)):""}catch{return""}}function i(_,g){let y=o(_);return y===g||y.endsWith(`/${g}`)}function s(_){return i(_,bo)||i(_,yo)}function l(_,g){let y=v.use("android.view.ViewGroup");function L(I){if(I==null)return null;if(i(I,g))return I;try{let N=v.cast(I,y),j=Number(N.getChildCount());for(let A=0;A<j;A+=1){let k=L(N.getChildAt(A));if(k!==null)return k}}catch{}return null}return L(_)}function a(_){return r(()=>_.hasOnClickListeners())}function c(){let _=t.findNavigationBarView();if(_===null)return t.log("rear_door_confirm_forward_failed reason=navigation_bar_missing"),null;let g=l(_,bo),y=l(_,yo);return g!==null&&a(g)?{view:g,target:bo}:y!==null&&a(y)?{view:y,target:yo}:(g===null&&y===null?t.log("rear_door_confirm_forward_failed reason=target_missing"):t.log("rear_door_confirm_forward_failed reason=click_listener_missing"),null)}function d(_){return r(()=>_.isAttachedToWindow())?r(()=>_.isShown())?r(()=>_.isEnabled())?r(()=>_.isClickable())?a(_)?null:"click_listener_missing":"target_not_clickable":"target_disabled":"target_not_shown":"target_detached"}function f(){e=!1}function p(){f();let _=c();if(_===null)return;let g=d(_.view);if(g!==null){t.log(`rear_door_confirm_forward_failed reason=${g} target=${_.target}`);return}n=!0;try{let y=!!_.view.performClick();t.log(`rear_door_confirm_perform_click handled=${y} target=${_.target}`)}catch(y){t.log(`rear_door_confirm_forward_failed reason=perform_click_exception target=${_.target} error=${y}`)}finally{n=!1}}function u(){let _=globalThis,g=_[t.listenersKey];if(g!==void 0)return g;let y=v.use("android.content.DialogInterface$OnClickListener"),L=v.use("android.content.DialogInterface$OnCancelListener"),I=v.registerClass({name:`${t.listenerClassPrefix}Positive${Process.id}`,implements:[y],methods:{onClick(k,S){p()}}}),N=v.registerClass({name:`${t.listenerClassPrefix}Negative${Process.id}`,implements:[y],methods:{onClick(k,S){f(),t.log("rear_door_confirmation_cancelled")}}}),j=v.registerClass({name:`${t.listenerClassPrefix}Cancel${Process.id}`,implements:[L],methods:{onCancel(k){f(),t.log("rear_door_confirmation_dismissed")}}}),A={positive:I.$new(),negative:N.$new(),cancel:j.$new()};return _[t.listenersKey]=A,A}function m(_){if(e)return t.log("rear_door_confirmation_ignored reason=already_showing"),!0;try{let g=v.use("android.app.AlertDialog$Builder"),y=v.use("java.lang.String"),L=v.use("android.view.WindowManager$LayoutParams"),I=u(),N=g.$new(_.getContext());N.setTitle(y.$new("\u786E\u8BA4\u6253\u5F00\u540E\u5907\u7BB1\uFF1F")),N.setMessage(y.$new("\u8BF7\u786E\u8BA4\u8F66\u8F86\u5468\u56F4\u5B89\u5168")),N.setNegativeButton(y.$new("\u53D6\u6D88"),I.negative),N.setPositiveButton(y.$new("\u6253\u5F00"),I.positive);let j=N.create();j.setCanceledOnTouchOutside(!0),j.setOnCancelListener(I.cancel);let A=j.getWindow();return A!==null&&A.setType(t.windowType),e=!0,j.show(),A!==null&&A.setLayout(620,L.WRAP_CONTENT.value),t.log("rear_door_confirmation_shown"),!0}catch(g){return f(),t.log(`rear_door_confirmation_failed error=${g}`),!0}}function h(){let _=globalThis;if(_[t.installFlag]===!0)return;let g=v.use("android.view.View"),y=g.performClick.overload();y.implementation=function(){return!t.isHookEnabled()||n||!s(this)?!!y.call(this):m(this)};let L=g.dispatchTouchEvent.overload("android.view.MotionEvent");L.implementation=function(I){if(!t.isHookEnabled()||n||!s(this))return!!L.call(this,I);let N=v.use("android.view.MotionEvent");return Number(I.getActionMasked())===N.ACTION_UP.value&&m(this),!0},_[t.installFlag]=!0,t.log("hook_installed View.performClick/dispatchTouchEvent rear_door_confirmation")}return{install:h}}var Ps="[LINGFANS_SYSTEMUI_HOME_BUTTON_EQ100L]",Vt="opensource-systemui_home_button_eq100l_hook@1c5fcd3de538ab71",Lo="home_button_eq100l",oa="__LINGFANS_SYSTEMUI_HOME_BUTTON_EQ100L_INSTALLED_VERSION__",ia="debug.lf.systemui_home_eq100l_state",sa="debug.lf.systemui_home_eq100l_pid",aa="debug.lf.systemui_home_eq100l_version",la="debug.lf.systemui_home_eq100l_mode",ca="debug.lf.systemui_home_eq100l_enabled",hh="debug.lf.systemui_home_eq100l_nav_button_found",_h="debug.lf.systemui_home_eq100l_standalone_hidden",mh="debug.lf.systemui_home_eq100l_leading_buttons_compacted",gh="debug.lf.systemui_home_eq100l_home_rect",bh="debug.lf.systemui_home_eq100l_click_delegate_ready",yh="debug.lf.systemui_home_eq100l_sidebar_above_nav",da="installed",Eh="debug.lf.systemui_home_eq100l_sidebar_found",vh="debug.lf.systemui_home_eq100l_standalone_found",wh="debug.lf.systemui_home_eq100l_dock_reattached",Sh="debug.lf.systemui_home_eq100l_icon_only_applied",Ih="debug.lf.systemui_home_eq100l_overlay_removed",Ch="debug.lf.systemui_home_eq100l_takeover_ready",Lh="debug.lf.systemui_left_sidebar_remove_state",Th="debug.lf.systemui_left_sidebar_remove_pid",Ah="debug.lf.systemui_left_sidebar_remove_version",Nh="debug.lf.systemui_left_sidebar_remove_mode",To="com.android.systemui.plugin.dock.NavigationBarView",ua="com.android.systemui.plugin.sidebar.SidebarManager",fa="com.android.systemui.plugin.statusbar.StatusBarIcon",pa="com.android.systemui.plugin.utils.CommonUtil",kh="com.android.systemui.plugin.Constant$StatusBar",ha="DrawerConstraintLayout",xh="already been added to the window manager",Ao="__lf_navbar_left_home_button__",_a="__lf_navbar_left_home_icon__",js="com.desaysv.launcher",Mh="desay.intent.action.click_dock",Rh="desay.intent.action.click_home",ht=102,Fs=42,wn=24,Oh=2,yt=220,ma=102,No=2024,Ph=40,jh="debug.lf.systemui_navbar_white_last_mode",Ds="com.zzh.launcher50s.action.SYSTEMUI_NAVBAR_DAY_NIGHT_CHANGED",Fh="reason",Dh="night",Uh=48,Bh=32,Us=120,$h=2e3,Bs=[1500,3e3,6e3,12e3,24e3,48e3,96e3,192e3],Eo=!1,Sn=!1,Bt="",Ze=null,Je=0,vo=!1,En=!1,wo=null,vn=null,ga=null,ba=null,So="",mt=null,Io="",In=0,Cn=new Set,_t=null,gt=null,le={FULL:"full",LIGHT:"light",VERIFY:"verify"};function ya(){return{navButtonFound:!1,standaloneHidden:!1,leadingButtonsCompacted:!1,homeRect:"",clickDelegateReady:!1,sidebarAboveNav:!1,compactedCount:0,compactedExpected:3,clickDelegate:""}}function w(t){if(console.log(`${Ps} ${t}`),!!v.available)try{v.use("android.util.Log").i(Ps,t)}catch{}}function xe(t){if(t==null)return"";try{return String(t)}catch(e){return`string_error:${e}`}}function Nn(t){return t.toLowerCase()}function M(t){try{return t()}catch(e){return w(`java_op_failed error=${e}`),null}}function ke(t){return M(()=>xe(t.getClass().getName()))??""}function ko(t){return M(()=>{let e=Number(t.getId());return e<=0?"":xe(t.getResources().getResourceName(e))})??""}function xo(t){return M(()=>xe(t.getTag()))??""}function Mo(t){return M(()=>Number(t.getVisibility()))??-1}function he(t){return M(()=>Number(t.getWidth()))??0}function _e(t){return M(()=>Number(t.getHeight()))??0}function Ea(t){return M(()=>Number(t.getAlpha()))??1}function va(t){return M(()=>{let n=v.use("android.graphics.Rect").$new();return t.getGlobalVisibleRect(n)?Number(n.left.value):0})??0}function wa(t){return xe(t)}function Me(t){return M(()=>{let n=v.use("android.graphics.Rect").$new();return`${t.getGlobalVisibleRect(n)?"V":"H"}[${n.left.value},${n.top.value}][${n.right.value},${n.bottom.value}]`})??"rect_error"}function zt(t){return t.startsWith("V[")}function $s(t){return M(()=>{let e=t.getResources().getConfiguration();return(Number(e.uiMode.value??e.uiMode)&Uh)===Bh})}function Vh(){return M(()=>{let t=v.use("android.os.SystemProperties"),e=Nn(String(t.get(jh,"")));return e==="night"?!0:e==="day"?!1:null})}function zh(){return M(()=>{let e=v.use("android.view.WindowManagerGlobal").getInstance(),n=e.getViewRootNames();for(let r=0;r<n.length;r+=1){if(Nn(xe(n[r])).indexOf("navigationbar")<0)continue;let i=e.getRootView(n[r]);if(i!=null)return i}return null})}function Ln(t=null){if(wo!==null)return wo;let e=Vh();if(e!==null)return e;if(t!==null){let r=$s(t);if(r!==null)return r}let n=zh();if(n!==null){let r=$s(n);if(r!==null)return r}return!1}function Gh(t,e){return M(()=>xe(t.getStringExtra(e)))??""}function Hh(t,e){return M(()=>t.hasExtra(e)?!!t.getBooleanExtra(e,!1):null)}function Vs(){if(!En){En=!0;try{let t=v.use("android.app.ActivityThread"),e=v.use("android.content.IntentFilter"),n=v.use("android.content.BroadcastReceiver"),r=t.currentApplication();if(r===null){En=!1,w("daynight_receiver_register_failed reason=no_application_context");return}let o=v.registerClass({name:`com.lingfans.frida.SystemUiHomeCloudDayNightReceiver${Process.id}_${Date.now()}`,superClass:n,methods:{onReceive:[{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(l,a){let c=Gh(a,Fh),d=c.length>0?c:"broadcast",f=Hh(a,Dh);f!==null&&(wo=f),w(`daynight_broadcast_received reason=${d} night=${f}`),$a(`broadcast_${d}`),Zs(`broadcast_${d}_120ms`,120),Zs(`broadcast_${d}_350ms`,350)}}]}}).$new(),i=e.$new(Ds);r.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(r,o,i);let s=globalThis;s.__lingfansSystemUiHomeCloudDayNightReceiver=o,w(`daynight_receiver_registered action=${Ds}`)}catch(t){En=!1,w(`daynight_receiver_register_failed error=${t}`)}}}function kn(t){return t==="startup"||t==="already_installed"||t==="nav_attach"||t.indexOf("daynight")>=0||t.indexOf("sidebar_init_view")>=0||t==="rect_retry"||t.indexOf("duplicate_add")>=0||t.indexOf("add_blocked")>=0?le.FULL:t.indexOf("verify")>=0||t.indexOf("180ms")>=0?le.VERIFY:le.LIGHT}function zs(t){return t===le.FULL?3:t===le.VERIFY?2:1}function Sa(t,e){return zs(t)>=zs(e)?t:e}function Ro(t){return t.length===0||t==="rect_error"||t.startsWith("H[")}function Ia(t,e){return ko(t).endsWith(`/${e}`)}function Ca(t,e=!1){return M(()=>{if(t==null)return!1;let n=Number(t.getWidth()),r=Number(t.getHeight());return n>=(e?0:1)&&r>=(e?0:1)&&n<=yt&&r<=yt})??!1}function La(t){let e={totalDockCount:0,dockHomeCount:0,dockHomeView:null,visibleDockHomeView:null,navigationBarFound:!1};return Oo(t,n=>{let r=Nn(ko(n));return(r.indexOf(":id/dock_")>=0||r.indexOf("/dock_")>=0)&&(e.totalDockCount+=1),Ia(n,"dock_home")&&(e.dockHomeCount+=1,e.dockHomeView=n,Mo(n)===0&&he(n)>0&&_e(n)>0&&(e.visibleDockHomeView=n)),ke(n)===To&&(e.navigationBarFound=!0),!1}),e}function xn(t,e=!1){if(!Ca(t,e))return!1;let n=La(t);return n.totalDockCount!==1||n.dockHomeCount!==1||n.dockHomeView===null||n.navigationBarFound?!1:ke(t).indexOf(ha)>=0}function Oo(t,e){let n=v.use("android.view.ViewGroup");function r(o){if(e(o))return!0;try{let i=v.cast(o,n),s=Number(i.getChildCount());for(let l=0;l<s;l+=1)if(r(i.getChildAt(l)))return!0}catch{}return!1}return r(t)}function Et(t,e){let n=null;return Oo(t,r=>e(r)?(n=r,!0):!1),n}function rt(){return M(()=>{let e=v.use("android.view.WindowManagerGlobal").getInstance(),n=e.getViewRootNames(),r=[];for(let o=0;o<n.length;o+=1){let i=xe(n[o]);try{r.push({name:i,root:e.getRootView(i)})}catch(s){w(`root_read_failed name=${i} error=${s}`)}}return r})??[]}function Mn(){if(vn!==null)return vn;let t=v.enumerateClassLoadersSync();for(let e=0;e<t.length;e+=1){let n=t[e];try{let r=v.ClassFactory.get(n);return r.use(ua),vn=r,w(`plugin_class_loader_matched index=${e} loader=${xe(n)}`),vn}catch{}}throw new Error("plugin_class_loader_not_found")}function Ht(){let t=rt();for(let e=0;e<t.length;e+=1){let n=t[e];if(n.name.indexOf("NavigationBar")<0)continue;let r=Et(n.root,o=>ke(o)===To);if(r!==null)return r}return null}var Gs=Os({log:w,isHookEnabled:Ve,findNavigationBarView:Ht,installFlag:"__lfSystemUiHomeButtonCloudRearDoorConfirmHookInstalled",listenersKey:"__lfSystemUiHomeButtonCloudRearDoorDialogListeners",listenerClassPrefix:"com.lingfans.frida.CloudRearDoorConfirmV7",windowType:No});function Gt(t=!1){let e=rt();for(let n=0;n<e.length;n+=1){let r=e[n];if(!xn(r.root,t))continue;let o=La(r.root),i=o.dockHomeView;if(i===null)continue;let s=M(()=>i.getRootView());if(s!==null&&Ca(s,t))return{name:r.name,root:s,homeView:i,analysis:o}}return null}function Jh(t){if(t!=null)try{ga=v.retain(t)}catch(e){w(`retain_standalone_home_failed error=${e}`)}}function Zh(t,e){if(t==null||!xn(t))return;let n=ve(t);if(!(n.length===0||n===So))try{ba=v.retain(t),So=n,w(`standalone_root_sampled reason=${e} class=${ke(t)} size=${he(t)}x${_e(t)} rect=${Me(t)}`)}catch(r){w(`retain_standalone_root_failed reason=${e} error=${r}`)}}function Ta(t,e){Jh(t);let n=xa(t);n!==null&&Zh(n,e)}function Rn(t){return t==null?null:M(()=>t.getRootView())??t}function Wh(t){ga=null,ba=null,So="",w(`standalone_state_cleared reason=${t}`)}function Aa(){return M(()=>{let t=v.use("android.os.SystemClock");return Number(t.elapsedRealtime())})??Date.now()}function Na(t){let e=ve(t);if(e.length===0)return!1;let n=rt();for(let r=0;r<n.length;r+=1)if(ve(n[r].root)===e)return!0;return!1}function ka(t){let e=Rn(t);return e!==null&&xn(e)}function qh(t,e){return ka(e)?Nn(wa(t)).indexOf(xh)>=0:!1}function xa(t){return M(()=>t.getRootView())}function Ma(){return gt===null?null:Aa()>gt.activeUntilElapsedRealtime?(gt=null,null):gt}function Hs(t){gt={reason:t,activeUntilElapsedRealtime:Aa()+$h,blockedCount:0,sidebarShowTrueLogged:!1}}function Ra(){gt=null}function Kh(t,e){let n=Ma(),r=n?.reason??"no_guard";n!==null&&(n.blockedCount+=1,n.reason==="sidebar_show_true"&&!n.sidebarShowTrueLogged&&(n.sidebarShowTrueLogged=!0,w(`sidebar_show_true_blocked class=${ke(e)} size=${he(e)}x${_e(e)} rect=${Me(e)}`))),w(`${t}_add_blocked reason=${r} class=${ke(e)} size=${he(e)}x${_e(e)} rect=${Me(e)}`),Ra()}function On(t,e){return Et(t,n=>Ia(n,e))}function Tn(t,e){return M(()=>{if(t==null)return null;let n=t.getConstantState();if(n!=null){let r=e!=null?M(()=>e.getResources()):null,o=r!=null?n.newDrawable(r):n.newDrawable();if(o!=null)return o.mutate()}return t})}function Pn(t){return M(()=>{let e=On(t,"dock_rear_door"),n=e===null?ht:Math.max(Number(e.getWidth()),ht),r=e===null?ht:Math.max(Number(e.getHeight()),ht);return{width:n,height:r,leftMargin:Fs}})??{width:ht,height:ht,leftMargin:Fs}}function Po(t){return M(()=>{let e=v.use("android.graphics.Rect");for(let n=0;n<t.length;n+=1){let r=t[n];if(r.name.indexOf("NavigationBar")<0)continue;let o=e.$new();if(r.root.getGlobalVisibleRect(o)&&Number(o.top.value)>0)return Number(o.top.value);let i=_e(r.root),l=v.use("android.util.DisplayMetrics").$new();r.root.getDisplay().getRealMetrics(l);let a=Number(l.heightPixels.value??l.heightPixels);if(i>0&&a>i)return a-i}return 0})??0}function Ee(t,e){try{let n=t[e];return n==null?null:Number(n.value??n)}catch{return null}}function bt(t,e,n){try{let r=t[e];return r==null?!1:(r.value=n,!0)}catch{return!1}}function Oa(t){return M(()=>{let e=v.use("android.view.WindowManagerGlobal").getInstance(),n=e.mViews.value,r=e.mParams.value,o=ve(t),i=Number(n.size());for(let s=0;s<i;s+=1)if(ve(n.get(s))===o)return v.cast(r.get(s),v.use("android.view.WindowManager$LayoutParams"));return null})}function Pa(t){return M(()=>{let e=v.use("android.graphics.drawable.BitmapDrawable"),r=v.cast(t,e).getBitmap(),o=Math.max(0,Math.floor(Number(r.getWidth())/2)),i=Math.max(0,Math.floor(Number(r.getHeight())/2));return Number(r.getPixel(o,i))>>>24&255})}function Yh(t,e){let n=Et(t,r=>ke(r).indexOf("LinearLayoutCompat")>=0&&_e(r)>=500);n!==null&&M(()=>{let o=v.use("android.util.DisplayMetrics").$new();n.getDisplay().getRealMetrics(o);let i=Number(o.heightPixels.value??o.heightPixels),s=Math.round(Ph*i/1080),l=Number(n.getTranslationY());Math.abs(l-s)<1||(n.setTranslationY(s),n.requestLayout(),n.invalidate(),w(`sidebar_buttons_aligned reason=${e} topOffset=${s}`))})}function Qh(t,e){let n=Et(t,i=>ke(i).indexOf(ha)>=0&&_e(i)>=500);if(n===null)return;Yh(n,e),Io=ve(n);let r=M(()=>n.getBackground());if(r===null)return;let o=Pa(r);if(mt===null&&o!==null&&o>0&&o<255){let i=Tn(r,n);i!==null&&(mt=v.retain(i),w(`sidebar_translucent_background_cached reason=${e} centerAlpha=${o}`));return}if(mt!==null&&o===255){let i=Tn(mt,n);i!==null&&(M(()=>n.setBackground(i)),w(`sidebar_translucent_background_restored reason=${e}`))}}function Js(){let t=globalThis;if(t.__lfSystemUiHomeButtonCloudBackgroundHookInstalled===!0)return;let n=v.use("android.view.View").setBackgroundDrawable.overload("android.graphics.drawable.Drawable");n.implementation=function(r){let o=r;if(Ve()&&mt!==null&&Io.length>0&&r!==null&&ve(this)===Io&&Pa(r)===255){let i=Tn(mt,this);i!==null&&(o=i,w("sidebar_opaque_background_replaced"))}n.call(this,o)},t.__lfSystemUiHomeButtonCloudBackgroundHookInstalled=!0,w("hook_installed View.setBackgroundDrawable")}function Xh(t){return M(()=>{let e=rt(),n=null;for(let p=0;p<e.length;p+=1){let u=e[p];u.name.indexOf("SideBar")>=0&&he(u.root)>0&&he(u.root)<=yt&&_e(u.root)>=500&&(n=u.root)}let r=Po(e);if(n===null||r<=0)return w(`sidebar_fit_skipped reason=${t} sidebarFound=${n!==null} navigationTop=${r}`),{sidebarFound:n!==null,layoutUpdated:!1};Qh(n,t);let o=Oa(n);if(o===null)return w(`sidebar_fit_skipped reason=${t} missing=WindowManager.LayoutParams`),{sidebarFound:!0,layoutUpdated:!1};let i=Ee(o,"height")??0,s=Ee(o,"gravity")??0,l=Ee(o,"x")??0,a=Ee(o,"y")??0,c=v.use("android.view.Gravity"),d=c.TOP.value|c.START.value,f=i!==r||s!==d||l!==0||a!==0;if(f){if(!bt(o,"height",r)||!bt(o,"gravity",d)||!bt(o,"x",0)||!bt(o,"y",0))return w(`sidebar_fit_skipped reason=${t} incompatible=WindowManager.LayoutParams`),{sidebarFound:!0,layoutUpdated:!1};let p=v.use("android.view.WindowManagerGlobal"),u=p.updateViewLayout.overload("android.view.View","android.view.ViewGroup$LayoutParams");In+=1;try{u.call(p.getInstance(),n,o)}finally{In-=1}n.requestLayout(),n.invalidate(),w(`sidebar_layout_adjusted reason=${t} from=${i}/${s}/${l},${a} to=${r}/${d}/0,0`)}return{sidebarFound:!0,layoutUpdated:f}})??{sidebarFound:!1,layoutUpdated:!1}}function e_(){let t=rt(),e=Po(t),n=t.filter(r=>r.name.indexOf("SideBar")>=0&&he(r.root)>0&&he(r.root)<=yt&&_e(r.root)>=500);return n.length===0?!0:e<=0?!1:n.every(r=>{let o=Oa(r.root);if(o===null)return!1;let i=Ee(o,"height")??0,s=Ee(o,"x")??0,l=Ee(o,"y")??0;return i===e&&s===0&&l===0&&_e(r.root)===e})}function ja(t,e,n){return M(()=>{if(Rn(t)===null)return!1;let o=rt(),i=Po(o),s=v.cast(e,v.use("android.view.WindowManager$LayoutParams")),l=Ee(s,"width"),a=Ee(s,"type");if(!(l===ma&&a===No)||i<=0)return!1;let d=v.use("android.view.Gravity"),f=d.TOP.value|d.START.value,p=Ee(s,"height")??0,u=Ee(s,"gravity")??0;return!(p!==i||u!==f)||!bt(s,"height",i)||!bt(s,"gravity",f)?!1:(w(`sidebar_layout_constrained reason=${n} height=${i}`),!0)})??!1}function t_(t){return t==null?!1:M(()=>{let e=v.cast(t,v.use("android.view.WindowManager$LayoutParams"));return Ee(e,"width")===ma&&Ee(e,"type")===No})??!1}function Fa(t,e){if(!t_(e))return!1;let n=Rn(t);if(n===null)return!1;let r=ve(n);return rt().some(o=>ve(o.root)===r&&o.name.indexOf("SideBar")>=0)||he(n)>0&&he(n)<=yt&&_e(n)>=500||he(t)>0&&he(t)<=yt&&_e(t)>=500}function Da(t){let e=Pn(t),n=[{suffix:"dock_headlight",label:"dock_headlight"},{suffix:"dock_autohold",label:"dock_autohold"},{suffix:"dock_rear_mirror_adjust",label:"dock_rear_mirror_adjust"}],r=e.leftMargin+e.width+wn,o=0;for(let i=0;i<n.length;i+=1){let s=n[i],l=On(t,s.suffix);l!==null&&n_(l,r,s.label)&&(o+=1),r+=e.width+wn}return{compacted:o===n.length,count:o,expected:n.length}}function n_(t,e,n){return M(()=>{let o=v.use("android.graphics.Rect").$new();if(!t.getGlobalVisibleRect(o))return!1;let i=Number(o.left.value),s=e-i;if(Math.abs(s)>=1){let l=Number(t.getTranslationX());t.setTranslationX(l+s),t.requestLayout(),t.invalidate(),w(`leading_button_shift name=${n} from=${i} to=${e} delta=${s}`)}return!0})??!1}function r_(t){return M(()=>{let n=v.use("android.graphics.Rect").$new();return t.getGlobalVisibleRect(n)?Number(n.left.value):null})}function o_(t){let e=Pn(t),n=["dock_headlight","dock_autohold","dock_rear_mirror_adjust"],r=e.leftMargin+e.width+wn,o=0;for(let i=0;i<n.length;i+=1){let s=On(t,n[i]),l=s===null?null:r_(s);l!==null&&Math.abs(l-r)<=Oh&&(o+=1),r+=e.width+wn}return{compacted:o===n.length,count:o,expected:n.length}}function Ua(){let t=globalThis,e=t.__lfSystemUiHomeButtonCloudClickListenerClass;if(e!==void 0)return e;let n=v.use("android.view.View$OnClickListener"),r=v.registerClass({name:"com.zzh.lingfans.frida.SystemUiHomeButtonCloudClickListenerV7",implements:[n],methods:{onClick(o){E_()}}});return t.__lfSystemUiHomeButtonCloudClickListenerClass=r,r}function i_(){let t=globalThis,e=t.__lfSystemUiHomeButtonCloudLayoutListenerClass;if(e!==void 0)return e;let n=v.use("android.view.View$OnLayoutChangeListener"),r=v.registerClass({name:"com.zzh.lingfans.frida.SystemUiHomeButtonCloudLayoutListenerV6",implements:[n],methods:{onLayoutChange(o,i,s,l,a,c,d,f,p){let u=Me(o);if(!zt(u)){w(`home_rect_pending_layout reason=layout_change rect=${u}`);return}M(()=>o.removeOnLayoutChangeListener(this)),Cn.delete(ve(o));let m=Ht();if(m===null){w(`home_rect_ready reason=layout_change rect=${u} missing=NavigationBarView`);return}let h=Gt()?.homeView??null,_=Fo(m)??o;An("layout_change",m,h,_)}}});return t.__lfSystemUiHomeButtonCloudLayoutListenerClass=r,r}function ve(t){return M(()=>{if(t==null)return"";let e=v.use("java.lang.System");return String(e.identityHashCode(t))})??""}function jo(t){let e=[];return Oo(t,n=>(xo(n)===Ao&&e.push(n),!1)),e}function Fo(t){return jo(t)[0]??null}function Ba(t){return Et(t,e=>xo(e)===_a)}function Do(t,e,n){let r=Ba(t);if(r===null)return!1;let o=Rs(r,e,n,w);return o&&M(()=>t.invalidate()),o}function Zs(t,e){setTimeout(()=>{v.scheduleOnMainThread(()=>{$a(t)})},e)}function $a(t){let e=Ln(),n=0;M(()=>{let o=v.use("android.view.WindowManagerGlobal").getInstance(),i=o.getViewRootNames();for(let s=0;s<i.length;s+=1){let l=o.getRootView(i[s]);if(l==null)continue;let a=Et(l,c=>xo(c)===Ao);a!==null&&Do(a,e,t)&&(n+=1)}}),w(`home_icon_refreshed reason=${t} night=${e} updated=${n}`)}function Va(t){let e=jo(t);if(e.length===0)return;let r=v.use("android.view.ViewGroup").removeView.overload("android.view.View"),o=0;for(let i=0;i<e.length;i+=1){let s=e[i];Cn.delete(ve(s)),(M(()=>(r.call(t,s),!0))??!1)&&(o+=1)}w(`button_removed reason=rebuild removed=${o} found=${e.length}`)}function s_(t,e){let n=ve(t),r=ve(e);return n.length>0&&n===r}function Ws(t,e){return t==null?0:Ee(t,e)??0}function a_(t){return M(()=>!!t.hasOnClickListeners())??!1}function l_(t,e,n){let r=Pn(t),o=M(()=>e.getRootView()),i=M(()=>t.getRootView()),s=o!==null&&i!==null&&s_(o,i),l=M(()=>e.getLayoutParams()),a=Ws(l,"width"),c=Ws(l,"height"),d=Me(e),f=he(e),p=_e(e),u=va(e),m=(a===r.width||f===r.width)&&(c===r.height||p===r.height),h=u>0&&Math.abs(u-r.leftMargin)<=2,_=a_(e),g=s&&Mo(e)===0&&Ea(e)>0&&zt(d)&&m&&h&&_;return w(`button_reuse_check reason=${n} reusable=${g} rootMatches=${s} visible=${zt(d)} sizeOk=${m} leftOk=${h} click=${_} rect=${d} layout=${a}x${c} measured=${f}x${p} left=${u} targetLeft=${r.leftMargin}`),g}function c_(t,e){let n=On(t,"dock_headlight");return n!==null?n:e!==null?xa(e)??e:t}function d_(t,e,n){let r=c_(e,n),o=Tn(M(()=>r.getBackground()),r);o!==null&&M(()=>t.setBackground(o));let i=n===null?null:M(()=>xe(n.getContentDescription())),s=v.use("java.lang.String");i!==null&&i.length>0?M(()=>t.setContentDescription(s.$new(i))):M(()=>t.setContentDescription(s.$new("Home")))}function u_(t){let e=Pn(t),n=v.use("android.widget.FrameLayout$LayoutParams"),r=v.use("android.view.Gravity"),o=n.$new(e.width,e.height);return o.gravity.value=r.START.value|r.CENTER_VERTICAL.value,o.leftMargin.value=e.leftMargin,o.topMargin.value=0,o.bottomMargin.value=0,o}function za(t,e,n){let r=v.use("android.widget.FrameLayout$LayoutParams"),o=v.use("android.view.Gravity"),i=v.use("java.lang.String");d_(t,e,n);let s=Ba(t);if(s===null){let a=M(()=>t.getContext());if(a===null)return w("button_configure_failed reason=context_missing"),null;if(s=Ms(a,Ln(t),_a,w),s===null)return w("button_configure_failed reason=home_icon_decode_failed"),null;M(()=>t.removeAllViews());let c=r.$new(go,go);c.gravity.value=o.CENTER.value,M(()=>t.addView(s,c))}else if(!Do(t,Ln(t),"button_configure"))return w("button_configure_failed reason=home_icon_decode_failed"),null;M(()=>t.setClickable(!0)),M(()=>t.setFocusable(!0)),M(()=>t.setTag(i.$new(Ao))),M(()=>t.bringToFront()),M(()=>t.setForegroundGravity(o.CENTER.value));let l=u_(e);return M(()=>t.setLayoutParams(l)),l}function f_(t,e){let n=M(()=>t.getContext());if(n===null)return w("inject_skipped reason=context_missing"),null;Va(t);let o=v.use("android.widget.FrameLayout").$new(n),i=za(o,t,e);if(i===null)return w("inject_skipped reason=home_icon_decode_failed"),null;let s=Ua().$new();return M(()=>o.setOnClickListener(s)),M(()=>{v.use("android.view.ViewGroup").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,o,i)}),w(`button_added rect=${Me(o)}`),M(()=>t.requestLayout()),M(()=>t.invalidate()),o}function Ga(t,e,n,r){let o=za(e,t,n);if(o===null)return w("button_refresh_failed reason=home_icon_decode_failed"),!1;let i=Ua().$new();return M(()=>e.setOnClickListener(i)),M(()=>e.setLayoutParams(o)),M(()=>e.requestLayout()),M(()=>e.invalidate()),M(()=>t.invalidate()),w(`button_refreshed reason=${r} rect=${Me(e)} left=${va(e)}`),!0}function p_(t,e,n){let r=jo(t),o=r[0]??null;if(r.length===1&&o!==null&&l_(t,o,n))return Ga(t,o,e,n)?{button:o,rebuilt:!1}:(Va(t),{button:null,rebuilt:!1});r.length>1&&w(`button_duplicates_detected count=${r.length}`);let i=f_(t,e);return{button:i,rebuilt:i!==null}}function h_(t,e){let n=v.use("android.view.View"),r=v.use("android.view.WindowManagerGlobal"),o=v.use("android.view.WindowManager$LayoutParams"),i=v.use("android.view.ViewGroup$LayoutParams"),s=t.root,l=t.homeView;if(s===null||!xn(s))return!1;Ta(l,`suppress_${e}`),M(()=>{l.setVisibility(n.GONE.value),l.setAlpha(0),l.setEnabled(!1),l.setClickable(!1),l.setLongClickable(!1),s.setVisibility(n.GONE.value),s.setAlpha(0),s.setEnabled(!1),s.setClickable(!1),s.setLongClickable(!1)});let a=M(()=>s.getLayoutParams());return a!==null&&(M(()=>{try{let d=v.cast(a,o);d.width.value=1,d.height.value=1,d.alpha.value=0,d.x.value=-2048,d.y.value=0}catch{let d=v.cast(a,i);d.width.value=1,d.height.value=1}}),M(()=>r.getInstance().updateViewLayout(s,a))),M(()=>s.requestLayout()),M(()=>s.invalidate()),M(()=>r.getInstance().removeView(s,!1)),!Na(s)?(Wh(`suppressed_${e}`),w(`standalone_root_suppressed reason=${e} root="${t.name}" class=${ke(s)} size=${he(s)}x${_e(s)} rect=${Me(s)}`),!0):(w(`standalone_root_suppress_incomplete reason=${e} root="${t.name}" class=${ke(s)} size=${he(s)}x${_e(s)} rect=${Me(s)}`),!1)}function Ha(t,e,n,r,o){if(t==null)return null;try{let i=t.getClass();for(;i!=null;){try{let s=i.getDeclaredMethods();for(let l=0;l<s.length;l+=1){let a=s[l];if(xe(a.getName())===e&&Number(a.getParameterTypes().length)===n)return a.setAccessible(!0),a}}catch(s){w(`${r}_scan_failed class=${xe(i.getName())} error=${s}`)}i=i.getSuperclass()}o&&w(`${r}_missing`)}catch(i){w(`${r}_failed error=${i}`)}return null}function Ja(t,e){let n=ke(t);if(_t!==null&&_t.className===n&&_t.resolved)return _t.method===null&&e&&w("home_action_nav_reflection_missing"),_t.method;let r=Ha(t,"onHomeClicked",0,"home_action_nav_reflection",e);return _t={className:n,method:r,resolved:!0},r}function __(t){return Ja(t,!1)!==null}function m_(t){let e=Ja(t,!0);if(e===null)return!1;try{return e.invoke(t,v.array("java.lang.Object",[])),w("home_action=nav_reflection"),!0}catch(n){return w(`home_action_nav_reflection_invoke_failed error=${n}`),!1}}function g_(t){if(t==null||M(()=>t.getContext())===null)return!1;try{let n=Mn();return n.use(fa),n.use(pa),!0}catch{return!1}}function b_(t,e,n,r){try{let o=e.use(kh),i=Ha(t,"sendCloseSystemDialogEvent",2,"home_action_manual_close_dialog",!1);if(i===null){w("home_action_manual_close_dialog_failed reason=method_missing");return}i.invoke(t,v.array("java.lang.Object",[o.REASON_HOME_BUTTON.value,r.getTopAppPkgName(n)])),w("home_action_manual_close_dialog_sent")}catch(o){w(`home_action_manual_close_dialog_failed error=${o}`)}}function y_(t){try{let e=M(()=>t.getContext());if(e===null)return w("home_action_manual_dispatch_failed reason=context_missing"),!1;let n=Mn();if(n.use(fa).blockClickedEventForAvm(e))return w("home_action_manual_dispatch_blocked_by_avm"),!0;let o=v.use("android.content.Intent"),i=n.use(pa);return e.sendBroadcast(o.$new(Mh).setPackage(js).putExtra("action_type",2)),e.sendBroadcast(o.$new(Rh).setPackage(js)),i.sendHomeEvent(),b_(t,n,e,i),w("home_action=manual_dispatch"),!0}catch(e){return w(`home_action_manual_dispatch_failed error=${e}`),!1}}function E_(){let t=Ht();if(t===null){w("button_click_failed reason=home_action_unavailable");return}m_(t)||y_(t)||w("button_click_failed reason=home_action_unavailable")}function v_(){let t=Gt(!0);return t===null?!0:Mo(t.root)!==0||Ea(t.root)<=0||he(t.root)<=1||_e(t.root)<=1||!Na(t.root)}function w_(t,e){return t!==null&&__(t)?{ready:!0,delegate:"nav_bar_reflection"}:g_(t)?{ready:!0,delegate:"manual_dispatch"}:{ready:!1,delegate:""}}function S_(t,e,n){let r=ya(),o=o_(t);r.leadingButtonsCompacted=o.compacted,r.compactedCount=o.count,r.compactedExpected=o.expected,r.standaloneHidden=v_(),r.sidebarAboveNav=e_(),n!==null&&(r.navButtonFound=!0,r.homeRect=Me(n));let i=w_(t,e);return r.clickDelegateReady=i.ready,r.clickDelegate=i.delegate,r}function qs(t){return t.navButtonFound&&t.standaloneHidden&&t.sidebarAboveNav&&t.leadingButtonsCompacted&&t.clickDelegateReady&&zt(t.homeRect)}function An(t,e,n,r){let o=S_(e,n,r);return Co(o),o.navButtonFound&&zt(o.homeRect)?w(`home_rect_ready reason=${t} rect=${o.homeRect} standaloneHidden=${o.standaloneHidden} compacted=${o.compactedCount}/${o.compactedExpected} sidebarAboveNav=${o.sidebarAboveNav} clickDelegate=${o.clickDelegate||"none"}`):o.navButtonFound&&Ro(o.homeRect)&&w(`home_rect_pending_layout reason=${t} rect=${o.homeRect} standaloneHidden=${o.standaloneHidden} compacted=${o.compactedCount}/${o.compactedExpected} sidebarAboveNav=${o.sidebarAboveNav} clickDelegate=${o.clickDelegate||"none"}`),o}function Za(t){let e=ve(t);if(e.length===0||Cn.has(e))return;Cn.add(e);let n=i_().$new();M(()=>t.addOnLayoutChangeListener(n)),w(`home_rect_layout_watch_added viewId=${e}`)}function I_(){vo=!1;let t=Ht();if(t===null){w("home_rect_retry_skipped reason=missing_nav_bar");return}let e=Fo(t);if(e!==null){let n=An("rect_retry",t,Gt()?.homeView??null,e);Ro(n.homeRect)&&Za(e);return}jn("rect_retry",le.FULL)}function C_(t){vo||(vo=!0,w(`home_rect_retry_scheduled reason=${t} delayMs=${Us}`),setTimeout(()=>{v.scheduleOnMainThread(()=>{I_()})},Us))}function L_(t){if(Je>=Bs.length){w(`patch_retry_exhausted reason=${t} attempts=${Je}`);return}let e=Bs[Je];Je+=1,w(`patch_retry_scheduled reason=${t} attempt=${Je} delayMs=${e}`),setTimeout(()=>{Jt(`retry_${Je}_${t}`,le.FULL)},e)}function Uo(t){try{t.set(Eh,""),t.set(vh,""),t.set(wh,""),t.set(Sh,""),t.set(Ih,""),t.set(Ch,"")}catch(e){w(`legacy_eq100l_props_clear_failed error=${e}`)}}function Wa(t){try{t.set(Lh,""),t.set(Th,""),t.set(Ah,""),t.set(Nh,"")}catch(e){w(`legacy_rework_marker_clear_failed error=${e}`)}}function T_(t){if(globalThis[oa]===Vt)return!0;try{let n=String(t.get(ia,"")),r=String(t.get(sa,"")),o=String(t.get(aa,"")),i=String(t.get(la,""));return n===da&&r===String(Process.id)&&o===Vt&&i===Lo}catch(n){return w(`hook_mark_read_failed error=${n}`),!1}}function Ks(t){let e=globalThis;e[oa]=Vt;try{t.set(ca,"1"),t.set(ia,da),t.set(sa,String(Process.id)),t.set(aa,Vt),t.set(la,Lo),Uo(t),Wa(t)}catch(n){w(`hook_mark_write_failed error=${n}`)}}function Ve(){try{let t=v.use("android.os.SystemProperties");return String(t.get(ca,"1"))==="1"}catch(t){return w(`enabled_read_failed error=${t}`),!0}}function Co(t){try{let e=v.use("android.os.SystemProperties");e.set(hh,t.navButtonFound?"1":"0"),e.set(_h,t.standaloneHidden?"1":"0"),e.set(mh,t.leadingButtonsCompacted?"1":"0"),e.set(gh,t.homeRect),e.set(bh,t.clickDelegateReady?"1":"0"),e.set(yh,t.sidebarAboveNav?"1":"0"),Uo(e)}catch(e){w(`apply_state_write_failed error=${e}`)}}function qa(t){let e=Gt(),n=e?.homeView??null;return e!==null&&(Ta(n,`patch_${t}`),h_(e,t)?n=null:n=Gt(!0)?.homeView??n),n}function Ys(t,e){Da(t);let n=qa(e),r=Fo(t);return r!==null&&Ga(t,r,n,e),{button:r,sourceHome:n}}function jn(t,e){Eo=!1,Sn=!0;let n=ya(),r=Date.now(),o=e,i=!1,s=!1,l=!1,a=!1,c=!1,d=n;try{if(!Ve()){Co(n),w(`patch_skipped reason=${t} enabled=0`);return}let f=Ht();if(f===null){Co(n),a=!0,w(`patch_skipped reason=${t} missing=NavigationBarView`);return}let p=null,u=null;if(o===le.LIGHT){let m=Ys(f,t);p=m.sourceHome,u=m.button,d.navButtonFound=u!==null,d.homeRect=u===null?"":Me(u),w(`patch_light_applied reason=${t} navButtonFound=${d.navButtonFound} homeRect=${d.homeRect||"none"}`)}else{if(o===le.VERIFY){let m=Ys(f,t);p=m.sourceHome,u=m.button,d=An(`verify_${t}`,f,p,u),l=!0,a=!0,qs(d)?w(`patch_verify_settled reason=${t}`):(o=le.FULL,w(`patch_verify_upgrade reason=${t}`))}if(o===le.FULL){s=Xh(t).layoutUpdated,Da(f),p=qa(t);let h=p_(f,p,t);u=h.button,i=h.rebuilt,d=An(t,f,p,u),l=!0,a=!0,d.standaloneHidden&&Ra(),u!==null&&Ro(d.homeRect)&&(Za(u),C_(t)),u!==null&&Do(u,Ln(u),`patch_${t}`)}}c=qs(d),w(`patch_done reason=${t} mode=${o} navButtonFound=${d.navButtonFound} standaloneHidden=${d.standaloneHidden} compacted=${d.compactedCount}/${d.compactedExpected} clickDelegateReady=${d.clickDelegateReady} clickDelegate=${d.clickDelegate||"none"} homeRect=${d.homeRect}`)}finally{if(w(`patch_duration_ms reason=${t} mode=${o} durationMs=${Date.now()-r} rebuiltButton=${i} layoutUpdated=${s} fullStatePublished=${l}`),Sn=!1,Bt.length>0){let f=Bt,p=Ze??kn(f);Bt="",Ze=null,Je=0,Jt(f,p)}else a&&!c&&Ve()?L_(t):c&&(Je=0)}}function Jt(t,e=kn(t)){if(Sn||Eo){Bt=t,Ze=Ze===null?e:Sa(Ze,e);return}Eo=!0,v.scheduleOnMainThread(()=>{jn(t,e)})}function nt(t,e=kn(t)){if(Sn){Bt=t,Ze=Ze===null?e:Sa(Ze,e);return}if(M(()=>{let r=v.use("android.os.Looper"),o=r.myLooper();return o!==null&&!!o.equals(r.getMainLooper())})??!1){jn(t,e);return}Jt(t,e)}function Qs(t,e=le.FULL){let n=v.use("java.util.concurrent.CountDownLatch"),r=v.use("java.util.concurrent.TimeUnit"),o=n.$new(1);v.scheduleOnMainThread(()=>{try{jn(t,e)}finally{o.countDown()}});let i=!!o.await(2,r.SECONDS.value);w(`patch_sync_wait reason=${t} completed=${i}`)}function $t(t,e,n=kn(t)){setTimeout(()=>{Jt(t,n)},e)}function Xs(){let t=globalThis;if(t.__lfSystemUiHomeButtonCloudSidebarHookInstalled===!0)return;let e=Mn().use(ua),n=e.initView.overload("android.content.Context");n.implementation=function(o){Hs("sidebar_init_view"),n.call(this,o),w("sidebar_init_view"),nt("sidebar_init_view",le.FULL),$t("sidebar_init_view_180ms",180,le.VERIFY)};let r=e.lambda$showOrHideHomeButton$12$SidebarManager.overload("boolean");r.implementation=function(o){if(o){Hs("sidebar_show_true"),w("sidebar_show_true_guard_enter"),r.call(this,o),nt("sidebar_show_true",le.FULL),$t("sidebar_show_true_180ms",180,le.FULL);return}r.call(this,o),w("sidebar_show_or_hide_home_false_repatch"),nt("sidebar_show_or_hide_home_false_repatch"),$t("sidebar_show_false_180ms",180,le.VERIFY)},t.__lfSystemUiHomeButtonCloudSidebarHookInstalled=!0,w("hook_installed SidebarManager.initView/lambda$showOrHideHomeButton$12$SidebarManager")}function ea(t,e){let r=v.use(t).addView?.overloads??[];r.forEach(o=>{o.implementation=function(...i){let s=i[0],l=i[1],a=Rn(s);if(Ve()&&Ma()!==null&&ka(a)){Kh(e,a??s),nt(`${e}_add_blocked`);return}try{let c=!1,d=!1;Ve()&&l!==null&&l!==void 0&&(c=Fa(s,l),d=c&&ja(s,l,`${e}_add`));let f=o.call(this,...i);return c&&(nt("window_add"),d&&$t("window_add_180ms",180,le.VERIFY)),f}catch(c){if(Ve()&&qh(c,a)){w(`duplicate_add_swallowed class=${ke(a??s)} res=${ko(s)} error=${wa(c)}`),nt("duplicate_add_swallowed");return}throw c}}}),w(`hook_installed ${t}.addView overloads=${r.length}`)}function ta(){let t=globalThis;if(t.__lfSystemUiHomeButtonCloudLayoutUpdateHookInstalled===!0)return;let n=v.use("android.view.WindowManagerGlobal").updateViewLayout.overload("android.view.View","android.view.ViewGroup$LayoutParams");n.implementation=function(r,o){let i=!1,s=!1;Ve()&&In===0&&(i=Fa(r,o),s=i&&ja(r,o,"window_update")),n.call(this,r,o),Ve()&&In===0&&i&&(nt("window_update"),s&&$t("window_update_180ms",180,le.VERIFY))},t.__lfSystemUiHomeButtonCloudLayoutUpdateHookInstalled=!0,w("hook_installed WindowManagerGlobal.updateViewLayout")}function na(){let t=globalThis;if(t.__lfSystemUiHomeButtonCloudWindowHookInstalled===!0){ta();return}ea("android.view.WindowManagerImpl","window_impl"),ea("android.view.WindowManagerGlobal","window_global"),ta(),t.__lfSystemUiHomeButtonCloudWindowHookInstalled=!0}function ra(){let t=globalThis;if(t.__lfSystemUiHomeButtonCloudAttachHookInstalled===!0)return;let n=Mn().use(To).onAttachedToWindow.overload();n.implementation=function(){n.call(this),w("nav_bar_attached"),Jt("nav_attach")},t.__lfSystemUiHomeButtonCloudAttachHookInstalled=!0,w("hook_installed NavigationBarView.onAttachedToWindow")}function A_(){let t=v.use("android.os.SystemProperties");if(Uo(t),Wa(t),T_(t)){Ks(t),Vs(),Xs(),Js(),Gs.install(),na(),ra(),w("hooks_already_installed"),Qs("already_installed");return}w(`java_available android=${v.androidVersion} pid=${Process.id} arch=${Process.arch}`),Ks(t),Vs(),Xs(),Js(),Gs.install(),na(),ra(),Qs("startup"),w(`hooks_installed version=${Vt} mode=${Lo}`)}v.available?v.perform(()=>{try{A_()}catch(t){throw w(`fatal error=${t}`),t}}):w(`java_bridge_loaded_but_vm_unavailable pid=${Process.id}`);})();
/* LINGFANS_SCRIPT_ID: systemui_home_button_eq100l_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_home_button_eq100l_hook@1c5fcd3de538ab71 */
/* LINGFANS_PLAN_BINDING: plan.systemui_home_cloud|runtime.systemui_home_cloud.57f0a3b659ed9f94 */
