"use strict";(()=>{var Ls=Object.defineProperty;var xs=(t,e)=>{for(var n in e)Ls(t,n,{get:e[n],enumerable:!0})};var Ne=[],Ce=[],Cn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Cn.length;t<e;++t)Ne[t]=Cn[t],Ce[Cn.charCodeAt(t)]=t;Ce[45]=62;Ce[95]=63;function Ns(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Ms(t,e,n){return(e+n)*3/4-n}function mo(t){let e=Ns(t),n=e[0],r=e[1],o=new Uint8Array(Ms(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Ce[t.charCodeAt(l)]<<18|Ce[t.charCodeAt(l+1)]<<12|Ce[t.charCodeAt(l+2)]<<6|Ce[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Ce[t.charCodeAt(l)]<<2|Ce[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Ce[t.charCodeAt(l)]<<10|Ce[t.charCodeAt(l+1)]<<4|Ce[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Os(t){return Ne[t>>18&63]+Ne[t>>12&63]+Ne[t>>6&63]+Ne[t&63]}function Ps(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Os(i))}return r.join("")}function Tn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(Ps(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Ne[i>>2]+Ne[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Ne[i>>10]+Ne[i>>4&63]+Ne[i<<2&63]+"=")}return r.join("")}function bt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=n?o-1:0,p=n?-1:1,u=t[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function An(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,m=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=m,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=m,s/=256,c-=8;t[n+u-m]|=h*128}var Fs={INSPECT_MAX_BYTES:50},kn=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function je(t){if(t>kn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Mn(t)}return Eo(t,e,n)}y.poolSize=8192;function Eo(t,e,n){if(typeof t=="string")return Us(t,e);if(ArrayBuffer.isView(t))return Vs(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return xn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=Bs(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return Eo(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function vo(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Ds(t,e,n){return vo(t),t<=0?je(t):e!==void 0?typeof n=="string"?je(t).fill(e,n):je(t).fill(e):je(t)}y.alloc=function(t,e,n){return Ds(t,e,n)};function Mn(t){return vo(t),je(t<0?0:On(t)|0)}y.allocUnsafe=function(t){return Mn(t)};y.allocUnsafeSlow=function(t){return Mn(t)};function Us(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=So(t,e)|0,r=je(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Ln(t){let e=t.length<0?0:On(t.length)|0,n=je(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Vs(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return xn(e.buffer,e.byteOffset,e.byteLength)}return Ln(t)}function xn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function Bs(t){if(y.isBuffer(t)){let e=On(t.length)|0,n=je(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?je(0):Ln(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Ln(t.data)}function On(t){if(t>=kn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+kn.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function So(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Nn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return No(t).length;default:if(o)return r?-1:Nn(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=So;function $s(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Ys(this,e,n);case"utf8":case"utf-8":return Io(this,e,n);case"ascii":return Ks(this,e,n);case"latin1":case"binary":return Qs(this,e,n);case"base64":return Ws(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Xs(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function Ze(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)Ze(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)Ze(this,n,n+3),Ze(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)Ze(this,n,n+7),Ze(this,n+1,n+6),Ze(this,n+2,n+5),Ze(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Io(this,0,e):$s.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=Fs.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function wo(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:go(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):go(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function go(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(t,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return wo(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return wo(this,e,n,r,!1)};function zs(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function Js(t,e,n,r){return $t(Nn(e,t.length-n),t,n,r)}function Gs(t,e,n,r){return $t(ra(e),t,n,r)}function Hs(t,e,n,r){return $t(No(e),t,n,r)}function Zs(t,e,n,r){return $t(oa(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return zs(this,e,n,r);case"utf8":case"utf-8":return Js(this,e,n,r);case"ascii":case"latin1":case"binary":return Gs(this,e,n,r);case"base64":return Hs(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Zs(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Ws(t,e,n){return e===0&&n===t.length?Tn(t):Tn(t.slice(e,n))}function Io(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return qs(r)}var yo=4096;function qs(t){let e=t.length;if(e<=yo)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=yo));return n}function Ks(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Qs(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Ys(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=ia[t[i]];return o}function Xs(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function ue(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,ot(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Et(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,ot(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Et(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,ot(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Et(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,ot(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Et(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),bt(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),bt(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),bt(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),bt(this,e,!1,52,8)};function ye(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ye(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ye(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Co(t,e,n,r,o){xo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function To(t,e,n,r,o){xo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return Co(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return To(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ye(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ye(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return Co(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return To(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Ao(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function ko(t,e,n,r,o){return e=+e,n=n>>>0,o||Ao(t,e,n,4,34028234663852886e22,-34028234663852886e22),An(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return ko(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return ko(this,e,n,!1,r)};function Lo(t,e,n,r,o){return e=+e,n=n>>>0,o||Ao(t,e,n,8,17976931348623157e292,-17976931348623157e292),An(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return Lo(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return Lo(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var rt={};function Pn(t,e,n){rt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Pn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Pn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Pn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=bo(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=bo(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function bo(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function ea(t,e,n){ot(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&Et(e,t.length-(n+1))}function xo(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new rt.ERR_OUT_OF_RANGE("value",l,t)}ea(r,o,i)}function ot(t,e){if(typeof t!="number")throw new rt.ERR_INVALID_ARG_TYPE(e,"number",t)}function Et(t,e,n){throw Math.floor(t)!==t?(ot(t,n),new rt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new rt.ERR_BUFFER_OUT_OF_BOUNDS:new rt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var ta=/[^+/0-9A-Za-z-_]/g;function na(t){if(t=t.split("=")[0],t=t.trim().replace(ta,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Nn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function ra(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function oa(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function No(t){return mo(na(t))}function $t(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var ia=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var ln={};xs(ln,{ArtMethod:()=>Xt,ArtStackVisitor:()=>pr,DVM_JNI_ENV_OFFSET_SELF:()=>Xo,HandleVector:()=>At,VariableSizedHandleScope:()=>kt,backtrace:()=>kr,deoptimizeBootImage:()=>Or,deoptimizeEverything:()=>Mr,deoptimizeMethod:()=>Nr,ensureClassInitialized:()=>kc,getAndroidApiLevel:()=>ie,getAndroidVersion:()=>Lt,getApi:()=>H,getArtApexVersion:()=>vr,getArtClassSpec:()=>wr,getArtFieldSpec:()=>sn,getArtMethodSpec:()=>Se,getArtThreadFromEnv:()=>an,getArtThreadSpec:()=>at,makeArtClassLoaderVisitor:()=>Ar,makeArtClassVisitor:()=>Tr,makeMethodMangler:()=>vd,makeObjectVisitorPredicate:()=>Rr,revertGlobalPatches:()=>Lr,translateMethod:()=>Sd,withAllArtThreadsSuspended:()=>Cr,withRunnableArtThread:()=>Te});var{pageSize:Rn,pointerSize:sa}=Process,jn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Rn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Rn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Rn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Mo(o.sub(e)),l=Mo(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Mo(t){let e=sa===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function Fn(t){return new jn(t)}function me(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var zt={v1_0:805371904,v1_2:805372416},Jt={canTagObjects:1},{pointerSize:aa}=Process,la={exceptions:"propagate"};function Fe(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Fe.prototype.deallocate=vt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Fe.prototype.getLoadedClasses=vt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);me("EnvJvmti::getLoadedClasses",r)});Fe.prototype.iterateOverInstancesOfClass=vt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);me("EnvJvmti::iterateOverInstancesOfClass",i)});Fe.prototype.getObjectsWithTags=vt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);me("EnvJvmti::getObjectsWithTags",s)});Fe.prototype.addCapabilities=vt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function vt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*aa).readPointer(),e,n,la));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function De(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function he(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var Gt=Process.pointerSize,$e=2,ca=28,da=34,ua=37,fa=40,pa=43,ha=46,_a=49,ma=52,ga=55,ya=58,ba=61,Ea=64,va=67,Sa=70,wa=73,Ia=76,Ca=79,Ta=82,Aa=85,ka=88,La=91,xa=114,Na=117,Ma=120,Oa=123,Pa=126,Ra=129,ja=132,Fa=135,Da=138,Ua=141,Va=95,Ba=96,$a=97,za=98,Ja=99,Ga=100,Ha=101,Za=102,Wa=103,qa=104,Ka=105,Qa=106,Ya=107,Xa=108,el=109,tl=110,nl=111,rl=112,ol=145,il=146,sl=147,al=148,ll=149,cl=150,dl=151,ul=152,fl=153,pl=154,hl=155,_l=156,ml=157,gl=158,yl=159,bl=160,El=161,vl=162,Sl={pointer:da,uint8:ua,int8:fa,uint16:pa,int16:ha,int32:_a,int64:ma,float:ga,double:ya,void:ba},wl={pointer:Ea,uint8:va,int8:Sa,uint16:wa,int16:Ia,int32:Ca,int64:Ta,float:Aa,double:ka,void:La},Il={pointer:xa,uint8:Na,int8:Ma,uint16:Oa,int16:Pa,int32:Ra,int64:ja,float:Fa,double:Da,void:Ua},Cl={pointer:Va,uint8:Ba,int8:$a,uint16:za,int16:Ja,int32:Ga,int64:Ha,float:Za,double:Wa},Tl={pointer:qa,uint8:Ka,int8:Qa,uint16:Ya,int16:Xa,int32:el,int64:tl,float:nl,double:rl},Al={pointer:ol,uint8:il,int8:sl,uint16:al,int16:ll,int32:cl,int64:dl,float:ul,double:fl},kl={pointer:pl,uint8:hl,int8:_l,uint16:ml,int16:gl,int32:yl,int64:bl,float:El,double:vl},Po={exceptions:"propagate"},Dn=null,qn=[];E.dispose=function(t){qn.forEach(t.deleteGlobalRef,t),qn=[]};function We(t){return qn.push(t),t}function Ht(t){return Dn===null&&(Dn=t.handle.readPointer()),Dn}function O(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Ht(this).add(t*Gt).readPointer(),e,n,Po));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=O(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=O(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Ll(this.vm,e)),o};function Ll(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=O(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=O(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=O(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=O(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=O(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=O(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=O(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=O(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=O(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=O(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=O(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=O(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=O(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=O(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=O(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=O(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=O(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=O(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=O(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=O(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=O(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=O(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=O(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=O(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=O(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=O(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=O(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=O(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=O(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=O(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=O(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=O(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=O(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=O(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=O(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=O(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=O(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=O(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=O(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=O(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=O(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=O(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=O(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=O(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=O(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=O(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=O(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=O(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=O(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=O(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=O(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=O(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=O(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseByteArrayElements=O(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseCharArrayElements=O(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseShortArrayElements=O(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseIntArrayElements=O(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseLongArrayElements=O(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseFloatArrayElements=O(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.releaseDoubleArrayElements=O(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,$e)});E.prototype.getByteArrayRegion=O(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=O(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=O(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=O(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=O(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=O(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=O(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=O(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=O(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=O(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=O(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=O(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=O(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=O(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Oo=new Map;function Zt(t,e,n,r){return Qn(this,"p",Nl,t,e,n,r)}function Kn(t,e,n,r){return Qn(this,"v",Ml,t,e,n,r)}function xl(t,e,n,r){return Qn(this,"n",Ol,t,e,n,r)}function Qn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Oo.get(l);return a===void 0&&(a=n(t,r,o,i,Po),Oo.set(l,a)),a}function Nl(t,e,n,r,o){return new NativeFunction(Ht(t).add(e*Gt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Ml(t,e,n,r,o){return new NativeFunction(Ht(t).add(e*Gt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function Ol(t,e,n,r,o){return new NativeFunction(Ht(t).add(e*Gt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return Kn.call(this,ca,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=Sl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Kn.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=wl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return xl.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=Il[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Kn.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=Cl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Zt.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=Al[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Zt.call(this,e,t,[])};E.prototype.setField=function(t){let e=Tl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Zt.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=kl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Zt.call(this,e,"void",[t])};var Un=null;E.prototype.javaLangClass=function(){if(Un===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Un={handle:We(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Un};var Vn=null;E.prototype.javaLangObject=function(){if(Vn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Vn={handle:We(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Vn};var Bn=null;E.prototype.javaLangReflectConstructor=function(){if(Bn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Bn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Bn};var $n=null;E.prototype.javaLangReflectMethod=function(){if($n===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);$n={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return $n};var zn=null;E.prototype.javaLangReflectField=function(){if(zn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);zn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return zn};var Jn=null;E.prototype.javaLangReflectTypeVariable=function(){if(Jn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Jn={handle:We(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Jn};var Gn=null;E.prototype.javaLangReflectWildcardType=function(){if(Gn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Gn={handle:We(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Gn};var Hn=null;E.prototype.javaLangReflectGenericArrayType=function(){if(Hn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Hn={handle:We(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Hn};var Zn=null;E.prototype.javaLangReflectParameterizedType=function(){if(Zn===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Zn={handle:We(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Zn};var Wn=null;E.prototype.javaLangString=function(){if(Wn===null){let t=this.findClass("java/lang/String");try{Wn={handle:We(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Wn};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var Ro=65542,it=Process.pointerSize,Yn=Process.getCurrentThreadId(),qe=new Map,St=new Map;function Me(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*it).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*it).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*it).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),qe.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===Yn;if(p||this.unlink(a),!f&&!p){let u=qe.get(a);qe.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(it);return me("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){me("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();qe.has(l)&&qe.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(it),c=o(e,a,Ro);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return me("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(Ro);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(it);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=St.get(l);c===void 0?St.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=St.get(l);a[1]===1?St.delete(l):a[1]--};function s(l){let a=St.get(l);return a===void 0?null:a[0]}i.call(this)}Me.dispose=function(t){qe.get(Yn)===!0&&(qe.delete(Yn),t.detachCurrentThread())};var Pl=4,w=Process.pointerSize,{readU32:Rl,readPointer:jl,writeU32:Fl,writePointer:Dl}=NativePointer.prototype,Ul=1,Vl=8,Bl=16,Qt=256,$l=524288,zl=2097152,Yo=1073741824,Jl=524288,Gl=134217728,jo=1048576,Hl=2097152,Zl=268435456,Wl=268435456,ql=0,cr=3,dr=5,Er=ptr(1).not(),Kl=2147467263,Ql=4294963200,on=17*w,Yl=18*w,Xo=12,Xl=112,ec=116,tc=0,er=56,Fo=4,nc=8,rc=10,oc=12,ic=14,sc=28,ac=36,lc=0,cc=1,dc=2,uc=3,fc=4,pc=5,hc=6,_c=7,Do=2147483648,mc=28,Tt=3*w,gc=3*w,yc=1,bc=1,ei=he(xc),Ec=he(zc),Se=he(Gc),at=he(Hc),vc=he(Zc),Sc=he(nd),Lt=he(Qc),ti=he(Yc),ie=he(Xc),vr=he(ed),wc=he(sd),Ic=Process.arch==="ia32"?Hd:Gd,X={exceptions:"propagate"},wt={},tr=null,nr=null,ni=null,le=null,Sr=[],Yt=new Map,ri=[],rr=null,Uo=0,Vo=!1,Bo=!1,It=null,Cc=[],or=null,Wt=null;function H(){return tr===null&&(tr=Tc()),tr}function Tc(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:m}=this,h=m.findExportByName(u);return h===null&&(h=m.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],X)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],X)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let m;ie()>=26?m=Ic(u,["pointer","pointer"]):m=new NativeFunction(u,"pointer",["pointer","pointer"],X),this["art::JavaVMExt::DecodeGlobal"]=function(h,_,g){return m(h,g)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let m=new NativeFunction(u,"void",["pointer"],X);this["art::ThreadList::SuspendAll"]=function(h,_,g){return m(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer"],X);this["art::ClassLinker::VisitClasses"]=function(h,_){m(h,_,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],X);this["art::gc::Heap::GetInstances"]=function(h,_,g,b,v){m(h,_,g,0,b,v)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Kt(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=id(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Kt(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Kt(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Kt(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],X)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],X);this["art::mirror::Object::Clone"]=function(h,_){let g=NULL;return m(h,_,g)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","uint"],X);this["art::mirror::Object::Clone"]=function(h,_){return m(h,_,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let m=new NativeFunction(u,"void",["pointer"],X);this["art::Instrumentation::DeoptimizeEverything"]=function(h,_){m(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,m]of Object.entries(s)){let h=o.find(u);h!==null?typeof m=="function"?m.call(o,h):o[m[0]]=new NativeFunction(h,m[1],m[2],X):a.has(u)||c.push(u)}for(let[u,m]of Object.entries(l)){let h=o.find(u);h!==null?m.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(w),f=Memory.alloc(Pl);if(me("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ie(),m;u>=27?m=33554432:u>=24?m=16777216:m=0,o.kAccCompileDontBother=m;let h=o.vm.add(w).readPointer();o.artRuntime=h;let _=ei(o),g=_.offset,b=g.instrumentation;o.artInstrumentation=b!==null?h.add(b):null,vr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(g.heap).readPointer(),o.artThreadList=h.add(g.threadList).readPointer();let S=h.add(g.classLinker).readPointer(),L=Jc(h,_).offset,R=S.add(L.quickResolutionTrampoline).readPointer(),x=S.add(L.quickImtConflictTrampoline).readPointer(),P=S.add(L.quickGenericJniTrampoline).readPointer(),C=S.add(L.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:S,quickResolutionTrampoline:R,quickImtConflictTrampoline:x,quickGenericJniTrampoline:P,quickToInterpreterBridgeTrampoline:C};let M=new Me(o);o.artQuickGenericJniTrampoline=ir(P,M),o.artQuickToInterpreterBridge=ir(C,M),o.artQuickResolutionTrampoline=ir(R,M),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Ud(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Vd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),le=cd(o,M),Jd(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[Ac(M,this.artRuntime)]),j[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,m)=>(u[m.name]=m.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],X),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],X),ni=r?mr:gr,o}function Ac(t,e){let n=null;return t.perform(()=>{let r=H().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(w);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=zt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Fe(a,t);let c=Memory.alloc(8);c.writeU64(Jt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function kc(t,e){H().flavor==="art"&&t.getClassName(e)}function Lc(t){return{offset:w===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function xc(t){let e=t.vm,n=t.artRuntime,r=w===4?200:384,o=r+100*w,i=ie(),s=ti(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=w)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*w],u=d-w):i>=30||s==="R"?(p=[d-3*w,d-4*w],u=d-w):i>=29?p=[d-2*w]:i>=27?p=[d-Tt-3*w]:p=[d-Tt-2*w];for(let m of p){let h=m-w,_=h-w,g;l?g=_-9*w:i>=24?g=_-8*w:i>=23?g=_-7*w:g=_-4*w;let b={offset:{heap:g,threadList:_,internTable:h,classLinker:m,jniIdManager:u}};if(oi(n,b)!==null){a=b;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=vr()>=36e7;return a.offset.instrumentation=c?jc(t):Mc(t),a.offset.jniIdsIndirection=Vc(t),a}var Nc={ia32:$o,x64:$o,arm:Oc,arm64:Pc};function Mc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:De(e,Nc[Process.arch],{limit:30})}function $o(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Oc(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function Pc(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Rc={ia32:zo,x64:zo,arm:Fc,arm64:Dc};function jc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:De(e,Rc[Process.arch],{limit:30})}function zo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Fc(t){return null}function Dc(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Uc={ia32:Jo,x64:Jo,arm:Bc,arm64:$c};function Vc(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=De(e,Uc[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Jo(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Bc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function $c(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function zc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${w}-${ie()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Jc(t,e){let n=oi(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function oi(t,e){if(nr!==null)return nr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=w===4?100:200,l=s+100*w,a=ie(),c=null;for(let d=s;d!==l;d+=w)if(o.add(d).readPointer().equals(i)){let p;a>=30||ti()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*w,m;a>=23?m=u-2*w:m=u-3*w,c={offset:{quickResolutionTrampoline:m,quickImtConflictTrampoline:u-w,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+w}};break}return c!==null&&(nr=c),c}function wr(t){let n=null;return t.perform(r=>{let o=sn(t),i=Se(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:w,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,m)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let _=m===4?h.readU32():h.readU64().valueOf();return _<=0?null:{length:_,data:h.add(m)}},c=(p,u,m,h)=>{try{let _=a(p,u,h.artArrayLengthSize);if(_===null)return!1;let g=Math.min(_.length,h.artArrayMax);for(let b=0;b!==g;b++)if(_.data.add(b*h.artArrayEntrySize).equals(m))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Te(t,r,P=>{p=H()["art::JavaVMExt::DecodeGlobal"](t,P,f)});let u=Zo(r.getFieldId(f,"name","Ljava/lang/String;")),m=Zo(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,_=-1;for(let P=0;P!==256;P+=4)h===-1&&c(p,P,m,s)&&(h=P),_===-1&&c(p,P,u,s)&&(_=P);if(_===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let g=_!==h?h:0,b=_,v=-1,S=xr(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let P=0;P!==256;P+=4)v===-1&&c(p,P,S,l)&&(v=P);if(v===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let L=-1,x=a(p,v,l.artArrayLengthSize).length;for(let P=v;P!==256;P+=4)if(p.add(P).readU16()===x){L=P;break}if(L===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:b,methods:v,sfields:g,copiedMethodsOffset:L}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function Gc(t){let e=H(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=xr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ie(),d=c<=21?8:w,f=Ul|Vl|Bl|Qt,p=~(Yo|Zl|Hl)>>>0,u=null,m=null,h=2;for(let b=0;b!==64&&h!==0;b+=4){let v=i.add(b);if(u===null){let S=v.readPointer();S.compare(l)>=0&&S.compare(a)<0&&(u=b,h--)}m===null&&(v.readU32()&p)===f&&(m=b,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let _=u+d;n={size:c<=21?_+32:_+w,offset:{jniCode:u,quickCode:_,accessFlags:m}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function sn(t){let e=ie();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Hc(t){let e=ie(),n;return t.perform(r=>{let o=an(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let p=144;p!==256;p+=w)if(o.add(p).readPointer().equals(i)){l=p-6*w,d=p-4*w,f=p+2*w,e<=22&&(l-=w,s=l-w-9*8-3*4,a=p+6*w,d-=w,f-=w),c=p+9*w,e<=22&&(c+=2*w+4,w===8&&(c+=4)),e>=23&&(c+=w);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),n}function Zc(){return ie()>=23?{offset:{topQuickFrame:0,link:w}}:{offset:{topQuickFrame:2*w,link:0}}}var Wc={ia32:Go,x64:Go,arm:qc,arm64:Kc};function ir(t,e){let n;return e.perform(r=>{let o=an(r),i=Wc[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function Go(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function qc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Kc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function an(t){return t.handle.add(w).readPointer()}function Qc(){return Ir("ro.build.version.release")}function Yc(){return Ir("ro.build.version.codename")}function Xc(){return parseInt(Ir("ro.build.version.sdk"),10)}function ed(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Ho()}catch{return Ho()}}function Ho(){return ie()*1e7}var sr=null,td=92;function Ir(t){sr===null&&(sr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],X));let e=Memory.alloc(td);return sr(Memory.allocUtf8String(t),e),e.readUtf8String()}function Te(t,e,n){let r=Sc(t,e),o=an(e).toString();if(wt[o]=n,r(e.handle),wt[o]!==void 0)throw delete wt[o],new Error("Unable to perform state transition; please file a bug")}function nd(t,e){let n=new NativeCallback(rd,"void",["pointer"]);return ai(t,e,n)}function rd(t){let e=t.toString(),n=wt[e];delete wt[e],n(t)}function Cr(t){let e=H(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var ur=class{constructor(e){let n=Memory.alloc(4*w),r=n.add(w);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*w).writePointer(o),this.handle=n,this._onVisit=o}};function Tr(t){return H()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new ur(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var fr=class{constructor(e){let n=Memory.alloc(4*w),r=n.add(w);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*w).writePointer(o),this.handle=n,this._onVisit=o}};function Ar(t){return new fr(t)}var od={"include-inlined-frames":0,"skip-inlined-frames":1},pr=class{constructor(e,n,r,o=0,i=!0){let s=H(),l=512,a=3*w,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,od[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*w).writePointer(f),this.handle=c,this._onVisitFrame=f;let p=c.add(w===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(w),this._curQuickFramePc=p.add(2*w),this._curOatQuickMethodHeader=p.add(3*w),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){H()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Xt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new nn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Xt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new nn;return H()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function id(t){return function(e){let n=Memory.alloc(12);return wc(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function sd(t){let e=NULL;switch(Process.arch){case"ia32":e=st(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=st(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=st(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=st(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],X)}var ad={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},hr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function st(t,e){rr===null&&(rr=Memory.alloc(Process.pageSize));let n=rr.add(Uo),r=Process.arch,o=hr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Uo+=t,r==="arm"?n.or(1):n}function ld(t,e){dd(e),_d(e)}function cd(t,e){let n=at(e).offset,r=vc().offset,o=`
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
`,i=8,s=w,l=w,a=w,d=Memory.alloc(i+s+l+a),f=d.add(i),p=f.add(s),u=p.add(l),m=t.find(w===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:m??ptr("0xdeadbeef")}),_={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],_),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],_),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],_),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],_),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],_),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],_),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:m,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function dd(t){Bo||(Bo=!0,ud(t),fd(),pd(),hd())}function ud(t){let e=H();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new tn(r);o.activate(t),ri.push(o)})}function fd(){let t=H(),e=ie(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,le.hooks.Interpreter.doCall)}function pd(){let t=H(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Se(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){le.replacedMethods.synchronize(i,r,o)}})}function hd(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=H(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Se(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){le.replacedMethods.synchronize(c,l,a)});return}}function _d(t){if(Vo)return;if(Vo=!0,!gd()){let{getOatQuickMethodHeaderImpl:i}=le;if(i===null)return;try{Interceptor.replace(i,le.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ie(),n=null,r=H();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,le.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,le.hooks.Gc.runFlip)}var md={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:ar},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:ar},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:ar}],instrument:bd},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:lr},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:lr},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:lr}],instrument:Ed}};function ar({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),De(d.or(1),p,{limit:3});function p(u){let{mnemonic:m}=u;if(!(m==="ldr"||m==="ldr.w"))return null;let{base:h,disp:_}=u.operands[1].value;return h===i&&_===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function lr({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),De(c,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:m}=p.operands[1].value;return u===o&&m===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function gd(){if(ie()<31)return!1;let t=md[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=yd})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of H().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function yd(){return{}}var en=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function bd({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(le.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let m=c.readOne();if(m===0){s=10;break}s=m}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Sr.push(new en(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Ed({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let m=0;m!==f;m+=2)a.putPushRegReg(d[m],d[m+1]);a.putCallAddressWithArguments(le.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let m=f-2;m>=0;m-=2)a.putPopRegReg(d[m],d[m+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Sr.push(new en(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function vd(t){return new ni(t)}function Sd(t){return le.replacedMethods.translate(t)}function kr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return It===null&&(It=wd(t,r)),It.backtrace(r,n)}function wd(t,e){let n=H(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:le.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],X),s=new NativeFunction(o._destroy,"void",["pointer"],X),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=ai(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let m=i(p,u),h=new _r(m);return Script.bindWeak(h,f.bind(null,m)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var _r=class{constructor(e){this.handle=e}get id(){return It.getId(this.handle)}get frames(){return It.getFrames(this.handle)}};function Lr(){Yt.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Yt.clear();for(let t of ri.splice(0))t.deactivate();for(let t of Sr.splice(0))t.revert()}function xr(t){return ii(t,"art::jni::JniIdManager::DecodeMethodId")}function Zo(t){return ii(t,"art::jni::JniIdManager::DecodeFieldId")}function ii(t,e){let n=H(),r=ei(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==ql){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Id={ia32:Cd,x64:Td,arm:Ad,arm64:kd};function Cd(t,e,n,r,o){let i=at(o).offset,s=Se(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(le.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function Td(t,e,n,r,o){let i=at(o).offset,s=Se(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(le.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function Ad(t,e,n,r,o){let i=Se(o).offset,s=e.and(Er),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),f=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(le.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function kd(t,e,n,{availableScratchRegs:r},o){let i=Se(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(le.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Ld={ia32:Wo,x64:Wo,arm:xd,arm64:Nd};function Wo(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function xd(t,e,n){let r=t.and(Er);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Nd(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Md={ia32:5,x64:16,arm:8,arm64:16},tn=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Er):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=hr[Process.arch],o=ad[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let m of[p,u])for(let h of m){let _;h.startsWith("w")?_="x"+h.substring(1):_=h,f.delete(_)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){Wt===null&&(Wt=Fn(w===4?128:256));let e=Md[Process.arch],n,r,o=1,i={};if(w===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Kl):Process.arch==="arm64"&&(n=8,s=Ql,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=Wt.allocateSlice(r,o),i}_destroyTrampoline(){Wt.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Id[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Ld[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=hr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Od(t){let e=H(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var mr=class{constructor(e){let n=xr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=qo(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Wl)!==0&&Pd()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*w).readPointer(),this.originalMethod=qo(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=jd(c,o);this.replacementMethodId=d,qt(d,{jniCode:e,accessFlags:(a&~(zl|$l|jo)|Qt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=Yo|Gl|jo;(a&Qt)===0&&(f|=Jl),qt(c,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&qt(c,{quickCode:i.artQuickToInterpreterBridge},o),!Od(p)){let u=new tn(p);u.activate(o),this.interceptor=u}le.replacedMethods.set(c,d),ld(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;qt(n,this.originalMethod,e),le.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function Pd(){return ie()<28}function qo(t,e){let r=Se(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?Rl:jl;return o[i]=a.call(l),o},{})}function qt(t,e,n){let o=Se(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?Fl:Dl).call(l,e[i])})}var gr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,er);let l=r.reduce((p,u)=>p+u.size,0);n&&l++;let a=(s.add(Fo).readU32()|Qt)>>>0,c=l,d=0,f=l;s.add(Fo).writeU32(a),s.add(rc).writeU16(c),s.add(oc).writeU16(d),s.add(ic).writeU16(f),s.add(ac).writeU32(Rd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,er)}resolveTarget(e,n,r,o){let i=r.handle.add(Xo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(tc).readPointer():l=s;let a=l.toString(16),c=Yt.get(a);if(c===void 0){let p=l.add(ec),u=l.add(Xl),m=p.readPointer(),h=u.readS32(),_=h*w,g=Memory.alloc(2*_);Memory.copy(g,m,_),p.writePointer(g),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:m,vtableCount:h,shadowVtable:g,shadowVtableCount:h,targetMethods:new Map},Yt.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,er);let p=c.shadowVtableCount++;c.shadowVtable.add(p*w).writePointer(f),f.add(nc).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function Rd(t){if(Process.arch!=="ia32")return Do;let e=t.add(sc).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Do;let n;switch(e[0]){case"V":n=lc;break;case"F":n=cc;break;case"D":n=dc;break;case"J":n=uc;break;case"Z":case"B":n=_c;break;case"C":n=hc;break;case"S":n=pc;break;default:n=fc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<mc|r}function jd(t,e){let n=H();if(ie()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Se(e).size)}function Nr(t,e,n){si(t,e,dr,n)}function Mr(t,e){si(t,e,cr)}function Or(t,e){let n=H();if(ie()<26)throw new Error("This API is only available on Android >= 8.0");Te(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function si(t,e,n,r){let o=H();if(ie()<24)throw new Error("This API is only available on Android >= 7.0");Te(t,e,i=>{if(ie()<30){if(!o.isJdwpStarted()){let l=Fd(o);Cc.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+w);switch(s.writeU32(n),n){case cr:break;case dr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Ec().offset.deoptimizationEnabled).readU8()||l(s)),n){case cr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case dr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var yr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Ko(),i=Ko();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Fd(t){let e=new yr;t["art::Dbg::SetJdwpAllowed"](1);let n=Dd();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Dd(){let t=ie()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Tt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Tt).writeU16(i),l}function Ko(){or===null&&(or=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(or(yc,bc,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Ud(t){let e=Lc().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Vd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Bd={ia32:Qo,x64:Qo,arm:$d,arm64:zd};function ai(t,e,n){let r=H(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(on).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Yl).readPointer();let c=Bd[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=at(t).offset,p=f.exception,u=new Set,m=f.isExceptionReportedToInstrumentation;m!==null&&u.add(m);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+w),u.add(h+2*w));let _=65536,g=Memory.alloc(_);return Memory.patchCode(g,_,b=>{d=c(b,g,i,l,p,u,n)}),d._code=g,d._callback=n,d}function Qo(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:L,end:R})=>h.compare(L)>=0&&h.compare(R)<0))continue;let g=h.toString(),b={begin:h},v=null,S=!1;do{if(h.equals(r)){S=!0;break}let L=Instruction.parse(h);v=L;let R=l[L.address.toString()];if(R!==void 0){delete l[R.begin.toString()],l[g]=R,R.begin=b.begin,b=null;break}let x=null;switch(L.mnemonic){case"jmp":x=ptr(L.operands[0].value),S=!0;break;case"je":case"jg":case"jle":case"jne":case"js":x=ptr(L.operands[0].value);break;case"ret":S=!0;break}x!==null&&(a.add(x.toString()),c.push(x),c.sort((P,C)=>P.compare(C))),h=L.next}while(!S);b!==null&&(b.end=v.address.add(v.size),l[g]=b)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,_)=>h.begin.compare(_.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(t,{pc:e}),u=!1,m=null;return d.forEach(h=>{let _=h.end.sub(h.begin).toInt32(),g=new X86Relocator(h.begin,p),b;for(;(b=g.readOne())!==0;){let v=g.input,{mnemonic:S}=v,L=v.address.toString();a.has(L)&&p.putLabel(L);let R=!0;switch(S){case"jmp":p.putJmpNearLabel(be(v.operands[0])),R=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(S,be(v.operands[0]),"no-hint"),R=!1;break;case"mov":{let[x,P]=v.operands;if(x.type==="mem"&&P.type==="imm"){let C=x.value,M=C.disp;if(M===o&&P.value.valueOf()===0){if(m=C.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),w===4)p.putAndRegU32("esp",4294967280);else{let j=m!=="rdi"?"rdi":"rsi";p.putMovRegU64(j,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",j)}p.putCallAddressWithAlignedArguments(s,[m]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,R=!1}else i.has(M)&&C.base===m&&(R=!1)}break}case"call":{let x=v.operands[0];x.type==="mem"&&x.value.disp===on&&(w===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,R=!1);break}}if(R?g.writeAll():g.skipOne(),b===_)break}g.dispose()}),p.dispose(),u||Pr(),new NativeFunction(e,"void",["pointer"],X)}function $d(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let g=d.shift();if(Object.values(l).some(({begin:M,end:j})=>g.compare(M)>=0&&g.compare(j)<0))continue;let v=g.and(c),S=v.toString(),L=g.and(1),R={begin:v},x=null,P=!1,C=0;do{if(g.equals(r)){P=!0;break}let M=Instruction.parse(g),{mnemonic:j}=M;x=M;let F=g.and(c).toString(),V=l[F];if(V!==void 0){delete l[V.begin.toString()],l[S]=V,V.begin=R.begin,R=null;break}let $=C===0,U=null;switch(j){case"b":U=ptr(M.operands[0].value),P=$;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":U=ptr(M.operands[0].value);break;case"cbz":case"cbnz":U=ptr(M.operands[1].value);break;case"pop.w":$&&(P=M.operands.filter(J=>J.value==="pc").length===1);break}switch(j){case"it":C=1;break;case"itt":C=2;break;case"ittt":C=3;break;case"itttt":C=4;break;default:C>0&&C--;break}U!==null&&(a.add(U.toString()),d.push(U.or(L)),d.sort((J,re)=>J.compare(re))),g=M.next}while(!P);R!==null&&(R.end=x.address.add(x.size),l[S]=R)}let f=Object.keys(l).map(g=>l[g]);f.sort((g,b)=>g.begin.compare(b.begin));let p=l[n.and(c).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(t,{pc:e}),m=!1,h=null,_=null;return f.forEach(g=>{let b=new ThumbRelocator(g.begin,u),v=g.begin,S=g.end,L=0;do{if(b.readOne()===0)throw new Error("Unexpected end of block");let x=b.input;v=x.address,L=x.size;let{mnemonic:P}=x,C=v.toString();a.has(C)&&u.putLabel(C);let M=!0;switch(P){case"b":u.putBLabel(be(x.operands[0])),M=!1;break;case"beq.w":u.putBCondLabelWide("eq",be(x.operands[0])),M=!1;break;case"bne.w":u.putBCondLabelWide("ne",be(x.operands[0])),M=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(P.substr(1),be(x.operands[0])),M=!1;break;case"cbz":{let j=x.operands;u.putCbzRegLabel(j[0].value,be(j[1])),M=!1;break}case"cbnz":{let j=x.operands;u.putCbnzRegLabel(j[0].value,be(j[1])),M=!1;break}case"str":case"str.w":{let j=x.operands[1].value,T=j.disp;if(T===o){h=j.base;let F=h!=="r4"?"r4":"r5",V=["r0","r1","r2","r3",F,"r9","r12","lr"];u.putPushRegs(V),u.putMrsRegReg(F,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",F),u.putPopRegs(V),m=!0,M=!1}else i.has(T)&&j.base===h&&(M=!1);break}case"ldr":{let[j,T]=x.operands;if(T.type==="mem"){let F=T.value;F.base[0]==="r"&&F.disp===on&&(_=j.value)}break}case"blx":x.operands[0].value===_&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),m=!0,_=null,M=!1);break}M?b.writeAll():b.skipOne()}while(!v.add(L).equals(S));b.dispose()}),u.dispose(),m||Pr(),new NativeFunction(e.or(1),"void",["pointer"],X)}function zd(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let g=c.shift();if(Object.values(l).some(({begin:x,end:P})=>g.compare(x)>=0&&g.compare(P)<0))continue;let v=g.toString(),S={begin:g},L=null,R=!1;do{if(g.equals(r)){R=!0;break}let x;try{x=Instruction.parse(g)}catch(M){if(g.readU32()===0){R=!0;break}else throw M}L=x;let P=l[x.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[v]=P,P.begin=S.begin,S=null;break}let C=null;switch(x.mnemonic){case"b":C=ptr(x.operands[0].value),R=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":C=ptr(x.operands[0].value);break;case"cbz":case"cbnz":C=ptr(x.operands[1].value);break;case"tbz":case"tbnz":C=ptr(x.operands[2].value);break;case"ret":R=!0;break}C!==null&&(a.add(C.toString()),c.push(C),c.sort((M,j)=>M.compare(j))),g=x.next}while(!R);S!==null&&(S.end=L.address.add(L.size),l[v]=S)}let d=Object.keys(l).map(g=>l[g]);d.sort((g,b)=>g.begin.compare(b.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let m=!1,h=null,_=null;return d.forEach(g=>{let b=g.end.sub(g.begin).toInt32(),v=new Arm64Relocator(g.begin,p),S;for(;(S=v.readOne())!==0;){let L=v.input,{mnemonic:R}=L,x=L.address.toString();a.has(x)&&p.putLabel(x);let P=!0;switch(R){case"b":p.putBLabel(be(L.operands[0])),P=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(R.substr(2),be(L.operands[0])),P=!1;break;case"cbz":{let C=L.operands;p.putCbzRegLabel(C[0].value,be(C[1])),P=!1;break}case"cbnz":{let C=L.operands;p.putCbnzRegLabel(C[0].value,be(C[1])),P=!1;break}case"tbz":{let C=L.operands;p.putTbzRegImmLabel(C[0].value,C[1].value.valueOf(),be(C[2])),P=!1;break}case"tbnz":{let C=L.operands;p.putTbnzRegImmLabel(C[0].value,C[1].value.valueOf(),be(C[2])),P=!1;break}case"str":{let C=L.operands,M=C[0].value,j=C[1].value,T=j.disp;M==="xzr"&&T===o?(h=j.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),m=!0,P=!1):i.has(T)&&j.base===h&&(P=!1);break}case"ldr":{let C=L.operands,M=C[1].value;M.base[0]==="x"&&M.disp===on&&(_=C[0].value);break}case"blr":L.operands[0].value===_&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),m=!0,_=null,P=!1);break}if(P?v.writeAll():v.skipOne(),S===b)break}v.dispose()}),p.dispose(),m||Pr(),new NativeFunction(e,"void",["pointer"],X)}function Pr(){throw new Error("Unable to parse ART internals; please file a bug")}function Jd(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,le.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function be(t){return ptr(t.value).toString()}function Gd(t,e){return new NativeFunction(t,"pointer",e,X)}function Hd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),X);return function(){let r=Memory.alloc(w);return n(r,...arguments),r.readPointer()}}function Kt(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=st(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=st(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),X),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),X);return r.impl=t,r}}}var nn=class{constructor(){this.handle=Memory.alloc(Tt)}dispose(){let[e,n]=this._getData();n||H().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*w).readPointer(),n]}},br=class{$delete(){this.dispose(),H().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(w),this._storage=e.add(2*w),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){H().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},At=class t extends br{static $new(){let e=new t(H().$new(gc));return e.init(),e}constructor(e){super(e,w)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(w);return e}},Zd=0,li=w,ci=li+4,Wd=-1,rn=class t{$delete(){this.dispose(),H().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Zd),this._numberOfReferences=e.add(li)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},di=Yd(ci),ui=di+w,qd=ui+w,kt=class t extends rn{static $new(e,n){let r=new t(H().$new(qd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(di),this._currentScope=e.add(ui);let o=(64-w-4-4)/4;this._scopeLayout=Ct.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(at(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Wd),this.self=e,this.currentScope=Ct.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Ct(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Ct=class t extends rn{static $new(e){let n=new t(H().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=ci,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Kd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function Rr(t,e){return(Kd[Process.arch]||Qd)(t,e)}function Qd(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Yd(t){let e=t%w;return e!==0?t+w-e:t}var Xd=4,{pointerSize:G}=Process,eu=256,tu=65536,nu=131072,ru=33554432,ou=67108864,iu=134217728,Ke={exceptions:"propagate"},_i=he(yu),su=he(Eu),au=he(_u),jr=null,Fr=!1,cn=new Map,xt=new Map;function Oe(){return jr===null&&(jr=lu()),jr}function lu(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Ke);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Ke),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Ke);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ke);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ke)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,_){return h[_.name]=_,h},{}),m=c.enumerateSymbols().reduce(function(h,_){return h[_.name]=_,h},u);Object.keys(d).forEach(function(h){let _=m[h];if(_!==void 0){let g=d[h];typeof g=="function"?g.call(n,_.address):n[g[0]]=new NativeFunction(_.address,g[1],g[2],Ke)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let _=m[h];_!==void 0?f[h].call(n,_.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(G),s=Memory.alloc(Xd);if(me("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,f,Ke)}return n.jvmti=cu(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=uu(n)),n}function cu(t){let e=new Me(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(zt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Fe(r,e);let o=Memory.alloc(8);o.writeU64(Jt.canTagObjects);let i=n.addCapabilities(o);me("getEnvJvmti::AddCapabilities",i)}),n}var du={x64:fu};function uu(t){let e=null,n=du[Process.arch];if(n!==void 0){let o=new Me(t).perform(i=>i.handle.readPointer().add(6*G).readPointer());e=De(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function fu(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function mi(t,e){}var Dr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=xt.get(s);l!==void 0&&(xt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,cn.set(s,this),fi(o)}revert(e){let{key:n}=this;cn.delete(n),xt.set(n,this),fi(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(G);return c.writePointer(this.method),this.resolved=c,c}};function fi(t){Fr||(Fr=!0,Script.nextTick(pu,t))}function pu(t){let e=new Map(cn),n=new Map(xt);cn.clear(),xt.clear(),Fr=!1,t.perform(r=>{let o=Oe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;gi(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:p}=l;c===null?(l.originalMethod=bi(a),l.newMethod=mu(a,d,i),pi(l.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){gu(a);let f=a.oldMethod;f.oldMethod=d,pi(f,c,i),s=!0}})}),s&&hu(r.handle)})}function hu(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Oe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||gi(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function gi(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=au(),c=Memory.dup(o,i),d=Memory.alloc(G*25);d.writePointer(c);let f=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function _u(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Oe(),c=t.add(2*G),d=15*G,f=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,m,h;for(let _=0;_!==d;_+=G){let g=f.add(_),b=g.readPointer();o!==void 0&&b.equals(o)||s!==void 0&&b.equals(s)||l!==void 0&&b.equals(l)?g.writePointer(p):b.equals(e)?u=_:b.equals(n)?(m=_,g.writePointer(i)):b.equals(r)&&(h=_,g.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:m,epilogueOffset:h}}function yi(t){return new Dr(t)}function pi(t,e,n){let{method:r,oldMethod:o}=t,i=Oe();t.methodsArray.add(t.methodIndex*G).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*G).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|tu|nu)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:m}=t;m.isNull()||s(m)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*G),f=Memory.alloc(G);f.writePointer(i.doKlass),d.writePointer(f),d.add(G).writePointer(n),d.add(2*G).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:m}=t;if(!m.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(m,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function mu(t,e,n){let r=Oe(),o=bi(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|eu|ru|ou|iu)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*G);s.writePointer(o.method),s.add(G).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function bi(t){let e=_i(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*G,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=hi(i,o,r),l=hi(t,n,r);return s.oldMethod=l,s}function hi(t,e,n){let r=Oe(),o=_i(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),m=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),_=u.add(o.constantPool.cacheOffset).readPointer(),g=su(),b=h.add(g.methodsOffset).readPointer(),v=b.readS32(),S=b.add(G),L=e.add(o.constMethod.methodIdnumOffset).readU16(),R=t.add(o.method.vtableIndexOffset),x=R.readS32(),P=h.add(g.vtableOffset),C=h.add(g.oopMapCacheOffset).readPointer(),M=r.version>=10?h.add(g.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:m,instanceKlass:h,methodsArray:S,methodsCount:v,methodIndex:L,vtableIndex:x,vtableIndexPtr:R,vtable:P,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:M,cache:_,oopMapCache:C}}function gu(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function yu(){let t=Oe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*G,i=G,s=2*G,l=3*G,a=4*G,c=n==="method:early"?G:0,d=a+c,f=d+4,p=f+4+8,u=p+G,m=c!==0?a:u,h=o-2*G,_=o-G,g=8,b=g+G,v=b+G,S=n==="const-method"?G:0,L=v+S,R=L+14,x=2*G,P=3*G;return{getAdapterPointer:S!==0?function(M,j){return j.add(v)}:function(M,j){return M.add(m)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:_},constMethod:{constantPoolOffset:g,stackmapDataOffset:b,sizeOffset:L,methodIdnumOffset:R},constantPool:{cacheOffset:x,instanceKlassOffset:P}}}var bu={x64:vu};function Eu(){let{version:t,createNewDefaultVtableIndices:e}=Oe(),n=bu[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=De(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*G,s=r-17*G,l=r-o*G;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function vu(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Ei=H;try{Lt()}catch{Ei=Oe}var Nt=Ei;var Su=`#include <json-glib/json-glib.h>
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
`,wu=/(.+)!([^/]+)\/?([isu]+)?/,Ae=null,Si=null,Qe=class t{static build(e,n){return vi(n),Si(e,n,r=>new t(Ae.new(e,r,n)))}static enumerateMethods(e,n,r){vi(r);let o=e.match(wu);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let p=Ae.enumerateMethodsJvm(i,s,lt(l),lt(a),lt(c),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let m=ptr(u.loader);return u.loader=m.isNull()?null:m,u})}finally{Ae.dealloc(p)}}else Te(r.vm,r,p=>{let u=Ae.enumerateMethodsArt(i,s,lt(l),lt(a),lt(c));try{let m=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;f=JSON.parse(u.readUtf8String()).map(_=>{let g=_.loader;return _.loader=g!==0?m(h,p,ptr(g)):null,_})}finally{Ae.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return Ae.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ae.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ae.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ae.dealloc(e)}}};function vi(t){Ae===null&&(Ae=Iu(t),Si=Cu(Ae,t.vm))}function Iu(t){let e=Nt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:m}=t.javaLangClass(),h=t.javaLangReflectMethod(),_=t.javaLangReflectField(),g=p;[n!==null?n:NULL,u,m,h.getName,h.getModifiers,_.getName,_.getModifiers].forEach(x=>{g=g.writePointer(x).add(r)});let b=p.add(s),{vm:v}=t;if(e.flavor==="art"){let x;if(n!==null)x=[0,0,0,0];else{let j=wr(v).offset;x=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let P=Se(v),C=sn(v),M=b;[1,...x,P.size,P.offset.accessFlags,C.size,C.offset.accessFlags,4294967295].forEach(j=>{M=M.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,T)=>{j===void 0&&(j=NULL),M=M.writePointer(j).add(r)})}let S=new CModule(Su,{lock:d,models:f,java_api:p,art_api:b}),L={exceptions:"propagate"},R={exceptions:"propagate",scheduling:"exclusive"};return{handle:S,new:new NativeFunction(S.model_new,"pointer",["pointer","pointer","pointer"],L),has:new NativeFunction(S.model_has,"bool",["pointer","pointer"],R),find:new NativeFunction(S.model_find,"pointer",["pointer","pointer"],R),list:new NativeFunction(S.model_list,"pointer",["pointer"],R),enumerateMethodsArt:new NativeFunction(S.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],L),enumerateMethodsJvm:new NativeFunction(S.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],L),dealloc:new NativeFunction(S.dealloc,"void",["pointer"],R)}}function Cu(t,e){let n=Nt();if(n.flavor!=="art")return Tu;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Te(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Tu(t,e,n){return n(NULL)}function lt(t){return t?1:0}var Mt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Ot=1,Br=256,wi=65536,Au=305419896,Ii=32,Ci=12,Ti=8,Ai=8,ki=4,Li=4,xi=12,ku=0,Lu=1,xu=2,Nu=3,Mu=4,Ou=5,Pu=6,Ru=4096,ju=4097,Fu=4099,Du=8192,Uu=8193,Vu=8194,Bu=8195,$u=8196,zu=8198,Ju=24,Gu=28,Hu=2,Zu=24,Ni=y.from([3,0,7,14,0]),Ur="Ldalvik/annotation/Throws;",Wu=y.from([0]);function qu(t){let e=new $r,n=Object.assign({},t);return e.addClass(n),e.build()}var $r=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Yu(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:p}=e,u=0,m=0,h=8,_=12,g=20,b=112;u+=b;let v=u,S=p.length*Li;u+=S;let L=u,R=f.length*ki;u+=R;let x=u,P=s.length*Ci;u+=P;let C=u,M=o.length*Ti;u+=M;let j=u,T=i.length*Ai;u+=T;let F=u,V=n.length*Ii;u+=V;let $=u,U=c.map(N=>{let D=u;return N.offset=D,u+=4+N.items.length*4,D}),J=n.reduce((N,D)=>(D.classData.constructorMethods.forEach(K=>{let[,Y,Q]=K;(Y&Br)===0&&Q>=0&&(K.push(u),N.push({offset:u,superConstructor:Q}),u+=Zu)}),N),[]);a.forEach(N=>{N.offset=u,u+=16+N.methods.length*8});let re=r.map(N=>{u=Vr(u,4);let D=u;return N.offset=D,u+=4+2*N.types.length,D}),se=l.map(N=>{u=Vr(u,4);let D=u;return N.offset=D,u+=4+2*N.types.length,D}),fe=[],te=p.map(N=>{let D=u,z=y.from(we(N.length)),K=y.from(N,"utf8"),Y=y.concat([z,K,Wu]);return fe.push(Y),u+=Y.length,D}),de=J.map(N=>{let D=u;return u+=Ni.length,D}),ne=d.map(N=>{let D=Qu(N);return N.offset=u,u+=D.length,D}),ae=n.map((N,D)=>{N.classData.offset=u;let z=Ku(N);return u+=z.length,z}),xe=0,gt=0;u=Vr(u,4);let W=u,ve=r.length+l.length,Re=4+(o.length>0?1:0)+2+c.length+J.length+a.length+(ve>0?1:0)+1+de.length+d.length+n.length+1,He=4+Re*xi;u+=He;let Be=u-$,nt=u,A=y.alloc(nt);A.write(`dex
035`),A.writeUInt32LE(nt,32),A.writeUInt32LE(b,36),A.writeUInt32LE(Au,40),A.writeUInt32LE(xe,44),A.writeUInt32LE(gt,48),A.writeUInt32LE(W,52),A.writeUInt32LE(p.length,56),A.writeUInt32LE(v,60),A.writeUInt32LE(f.length,64),A.writeUInt32LE(L,68),A.writeUInt32LE(s.length,72),A.writeUInt32LE(x,76),A.writeUInt32LE(o.length,80),A.writeUInt32LE(o.length>0?C:0,84),A.writeUInt32LE(i.length,88),A.writeUInt32LE(j,92),A.writeUInt32LE(n.length,96),A.writeUInt32LE(F,100),A.writeUInt32LE(Be,104),A.writeUInt32LE($,108),te.forEach((N,D)=>{A.writeUInt32LE(N,v+D*Li)}),f.forEach((N,D)=>{A.writeUInt32LE(N,L+D*ki)}),s.forEach((N,D)=>{let[z,K,Y]=N,Q=x+D*Ci;A.writeUInt32LE(z,Q),A.writeUInt32LE(K,Q+4),A.writeUInt32LE(Y!==null?Y.offset:0,Q+8)}),o.forEach((N,D)=>{let[z,K,Y]=N,Q=C+D*Ti;A.writeUInt16LE(z,Q),A.writeUInt16LE(K,Q+2),A.writeUInt32LE(Y,Q+4)}),i.forEach((N,D)=>{let[z,K,Y]=N,Q=j+D*Ai;A.writeUInt16LE(z,Q),A.writeUInt16LE(K,Q+2),A.writeUInt32LE(Y,Q+4)}),n.forEach((N,D)=>{let{interfaces:z,annotationsDirectory:K}=N,Y=z!==null?z.offset:0,Q=K!==null?K.offset:0,yt=0,Ie=F+D*Ii;A.writeUInt32LE(N.index,Ie),A.writeUInt32LE(N.accessFlags,Ie+4),A.writeUInt32LE(N.superClassIndex,Ie+8),A.writeUInt32LE(Y,Ie+12),A.writeUInt32LE(N.sourceFileIndex,Ie+16),A.writeUInt32LE(Q,Ie+20),A.writeUInt32LE(N.classData.offset,Ie+24),A.writeUInt32LE(yt,Ie+28)}),c.forEach((N,D)=>{let{items:z}=N,K=U[D];A.writeUInt32LE(z.length,K),z.forEach((Y,Q)=>{A.writeUInt32LE(Y.offset,K+4+Q*4)})}),J.forEach((N,D)=>{let{offset:z,superConstructor:K}=N,Y=1,Q=1,yt=1,Ie=0,Bt=4;A.writeUInt16LE(Y,z),A.writeUInt16LE(Q,z+2),A.writeUInt16LE(yt,z+4),A.writeUInt16LE(Ie,z+6),A.writeUInt32LE(de[D],z+8),A.writeUInt32LE(Bt,z+12),A.writeUInt16LE(4208,z+16),A.writeUInt16LE(K,z+18),A.writeUInt16LE(0,z+20),A.writeUInt16LE(14,z+22)}),a.forEach(N=>{let D=N.offset,z=0,K=0,Y=N.methods.length,Q=0;A.writeUInt32LE(z,D),A.writeUInt32LE(K,D+4),A.writeUInt32LE(Y,D+8),A.writeUInt32LE(Q,D+12),N.methods.forEach((yt,Ie)=>{let Bt=D+16+Ie*8,[As,ks]=yt;A.writeUInt32LE(As,Bt),A.writeUInt32LE(ks.offset,Bt+4)})}),r.forEach((N,D)=>{let z=re[D];A.writeUInt32LE(N.types.length,z),N.types.forEach((K,Y)=>{A.writeUInt16LE(K,z+4+Y*2)})}),l.forEach((N,D)=>{let z=se[D];A.writeUInt32LE(N.types.length,z),N.types.forEach((K,Y)=>{A.writeUInt16LE(K,z+4+Y*2)})}),fe.forEach((N,D)=>{N.copy(A,te[D])}),de.forEach(N=>{Ni.copy(A,N)}),ne.forEach((N,D)=>{N.copy(A,d[D].offset)}),ae.forEach((N,D)=>{N.copy(A,n[D].classData.offset)}),A.writeUInt32LE(Re,W);let pe=[[ku,1,m],[Lu,p.length,v],[xu,f.length,L],[Nu,s.length,x]];o.length>0&&pe.push([Mu,o.length,C]),pe.push([Ou,i.length,j]),pe.push([Pu,n.length,F]),c.forEach((N,D)=>{pe.push([Fu,N.items.length,U[D]])}),J.forEach(N=>{pe.push([Uu,1,N.offset])}),a.forEach(N=>{pe.push([zu,1,N.offset])}),ve>0&&pe.push([ju,ve,re.concat(se)[0]]),pe.push([Vu,p.length,te[0]]),de.forEach(N=>{pe.push([Bu,1,N])}),d.forEach(N=>{pe.push([$u,1,N.offset])}),n.forEach(N=>{pe.push([Du,1,N.classData.offset])}),pe.push([Ru,1,W]),pe.forEach((N,D)=>{let[z,K,Y]=N,Q=W+4+D*xi;A.writeUInt16LE(z,Q),A.writeUInt32LE(K,Q+4),A.writeUInt32LE(Y,Q+8)});let _o=new Checksum("sha1");return _o.update(A.slice(_+g)),y.from(_o.getDigest()).copy(A,_),A.writeUInt32LE(of(A,_),h),A}};function Ku(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(we(e.length)).concat(we(n.length)).concat(we(r.length)).concat(e.reduce((i,[s,l])=>i.concat(we(s)).concat(we(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(we(s)).concat(we(l)).concat(we(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(we(s)).concat(we(l)).concat([0]),[])))}function Qu(t){let{thrownTypes:e}=t;return y.from([Hu].concat(we(t.type)).concat([1]).concat(we(t.value)).concat([Gu,e.length]).concat(e.reduce((n,r)=>(n.push(Ju,r),n),[])))}function Yu(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(T=>{let{name:F,superClass:V,sourceFileName:$}=T;e.add("this"),e.add(F),n.add(F),e.add(V),n.add(V),e.add($),T.interfaces.forEach(U=>{e.add(U),n.add(U)}),T.fields.forEach(U=>{let[J,re]=U;e.add(J),e.add(re),n.add(re),o.push([T.name,re,J])}),T.methods.some(([U])=>U==="<init>")||(T.methods.unshift(["<init>","V",[]]),l.add(F)),T.methods.forEach(U=>{let[J,re,se,fe=[],te]=U;e.add(J);let de=c(re,se),ne=null;if(fe.length>0){let ae=fe.slice();ae.sort(),ne=ae.join("|");let xe=s[ne];xe===void 0&&(xe={id:ne,types:ae},s[ne]=xe),e.add(Ur),n.add(Ur),fe.forEach(gt=>{e.add(gt),n.add(gt)}),e.add("value")}if(i.push([T.name,de,J,ne,te]),J==="<init>"){a.add(F+"|"+de);let ae=V+"|"+de;l.has(F)&&!a.has(ae)&&(i.push([V,de,J,null,0]),a.add(ae))}})});function c(T,F){let V=[T].concat(F),$=V.join("|");if(r[$]!==void 0)return $;e.add(T),n.add(T),F.forEach(J=>{e.add(J),n.add(J)});let U=V.map(rf).join("");return e.add(U),r[$]=[$,U,T,F],$}let d=Array.from(e);d.sort();let f=d.reduce((T,F,V)=>(T[F]=V,T),{}),p=Array.from(n).map(T=>f[T]);p.sort(Mi);let u=p.reduce((T,F,V)=>(T[d[F]]=V,T),{}),m=Object.keys(r).map(T=>r[T]);m.sort(ef);let h={},_=m.map(T=>{let[,F,V,$]=T,U;if($.length>0){let J=$.join("|");U=h[J],U===void 0&&(U={types:$.map(re=>u[re]),offset:-1},h[J]=U)}else U=null;return[f[F],u[V],U]}),g=m.reduce((T,F,V)=>{let[$]=F;return T[$]=V,T},{}),b=Object.keys(h).map(T=>h[T]),v=o.map(T=>{let[F,V,$]=T;return[u[F],u[V],f[$]]});v.sort(tf);let S=i.map(T=>{let[F,V,$,U,J]=T;return[u[F],g[V],f[$],U,J]});S.sort(nf);let L=Object.keys(s).map(T=>s[T]).map(T=>({id:T.id,type:u[Ur],value:f.value,thrownTypes:T.types.map(F=>u[F]),offset:-1})),R=L.map(T=>({id:T.id,items:[T],offset:-1})),x=R.reduce((T,F,V)=>(T[F.id]=V,T),{}),P={},C=[],M=t.map(T=>{let F=u[T.name],V=Ot,$=u[T.superClass],U,J=T.interfaces.map(W=>u[W]);if(J.length>0){J.sort(Mi);let W=J.join("|");U=P[W],U===void 0&&(U={types:J,offset:-1},P[W]=U)}else U=null;let re=f[T.sourceFileName],se=S.reduce((W,ve,Re)=>{let[He,Be,nt,A,pe]=ve;return He===F&&W.push([Re,nt,A,Be,pe]),W},[]),fe=null,te=se.filter(([,,W])=>W!==null).map(([W,,ve])=>[W,R[x[ve]]]);te.length>0&&(fe={methods:te,offset:-1},C.push(fe));let de=v.reduce((W,ve,Re)=>{let[He]=ve;return He===F&&W.push([Re>0?1:0,Ot]),W},[]),ne=f["<init>"],ae=se.filter(([,W])=>W===ne).map(([W,,,ve])=>{if(l.has(T.name)){let Re=-1,He=S.length;for(let Be=0;Be!==He;Be++){let[nt,A,pe]=S[Be];if(nt===$&&pe===ne&&A===ve){Re=Be;break}}return[W,Ot|wi,Re]}else return[W,Ot|wi|Br,-1]}),xe=Xu(se.filter(([,W])=>W!==ne).map(([W,,,,ve])=>[W,ve|Ot|Br]));return{index:F,accessFlags:V,superClassIndex:$,interfaces:U,sourceFileIndex:re,annotationsDirectory:fe,classData:{instanceFields:de,constructorMethods:ae,virtualMethods:xe,offset:-1}}}),j=Object.keys(P).map(T=>P[T]);return{classes:M,interfaces:j,fields:v,methods:S,protos:_,parameters:b,annotationDirectories:C,annotationSets:R,throwsAnnotations:L,types:p,strings:d}}function Xu(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Mi(t,e){return t-e}function ef(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function tf(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function nf(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function rf(t){let e=t[0];return e==="L"||e==="["?"L":t}function we(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Vr(t,e){let n=t%e;return n===0?t:t+e-n}function of(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Oi=qu;var sf=1,zr=null,Pi=null;function Ri(t){zr=t}function Jr(t,e,n){let r=ct(t);return r===null&&(t.indexOf("[")===0?r=Gr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=lf(t,e,n))),Object.assign({className:t},r)}var ji={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:ke,toJni:ke,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:ke,toJni:ke,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:ke,toJni:ke,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:ke,toJni:ke,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:ke,toJni:ke,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:ke,toJni:ke,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},af=new Set(Object.values(ji).map(t=>t.name));function ct(t){let e=ji[t];return e!==void 0?e:null}function lf(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=cf(n):o=df(t,e,n),r[t]=o),o}function cf(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function df(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:Ye(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var uf=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=ff("["+e,n),t),{});function ff(t,e){let n=E.prototype,r=gf(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return mf(i,e)},fromJni(i,s,l){return hf(i,o,s,l)},toJni(i,s){return _f(i,o,s)}}}function Gr(t,e,n){let r=uf[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Jr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");af.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],m=f.getArrayLength(d);for(let h=0;h!==m;h++){let _=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(_,f))}finally{f.deleteLocalRef(_)}}try{u.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),p)}return u.$dispose=pf,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=n.use(o).$borrowClassHandle(f);try{let _=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let g=0;g!==u;g++){let b=i.toJni(d[g],f);try{f.setObjectArrayElement(_,g,b)}finally{i.type==="pointer"&&f.getObjectRefType(b)===sf&&f.deleteLocalRef(b)}f.throwIfExceptionPending()}return _}finally{h.unref(f)}}}}function pf(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function hf(t,e,n,r){if(t.isNull())return null;let o=ct(e.typeName),i=n.getArrayLength(t);return new dn(t,e,o,i,n,r)}function _f(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=ct(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function mf(t,e){if(t===null)return!0;if(t instanceof dn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=ct(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function dn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Pi)}Pi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(dn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new dn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=zr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=zr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function Ye(t){return"L"+t.replace(/\./g,"/")+";"}function gf(t){return t.charAt(0).toUpperCase()+t.slice(1)}function ke(t){return t}var yf=4,{ensureClassInitialized:Fi,makeMethodMangler:zi}=ln,bf=8,Wr=1,Rt=2,Ue=3,Hr=1,qr=2,un=1,Ji=2,Di=Symbol("PENDING_USE"),Ui="/data/local/tmp",{getCurrentThreadId:pn,pointerSize:Pt}=Process,ge={state:"empty",factories:[],loaders:null,Integer:null},Z=null,ee=null,Gi=null,Hi=null,Zi=null,Wi=null,qi=null,Vi=null,Zr=null,ut=new Map,ze=class t{static _initialize(e,n){Z=e,ee=n,Gi=n.flavor==="art",n.flavor==="jvm"&&(Fi=mi,zi=yi)}static _disposeAll(e){ge.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Uf(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Yr(i,e),i}constructor(){this.cacheDir=Ui,this.codeCacheDir=Ui+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Mt(10,vf),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],ge.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Lr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&ge.state==="ready"&&this===ge.factories[0]&&Yr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Z.getEnv(),{_loader:s}=this,l=s!==null?wf(e,s,i):Sf(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Di;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Di),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Ef(),i=Object.create(eo.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Fi(r,a),i.$l=Qe.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Z.getEnv();return e.$clone(n)}cast(e,n,r){let o=Z.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,un,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,un,r,!1);return i.$r=Script.bindWeak(i,Z.makeHandleDestructor(e)),i}array(e,n){let r=Z.getEnv(),o=ct(e);o!==null&&(e=o.name);let i=Gr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Z.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:Ye(l),sourceFileName:Bf(l),superClass:Ye(c.$n),interfaces:a.map(C=>Ye(C.$n)),fields:d,methods:f},u=a.slice();a.forEach(C=>{Array.prototype.slice.call(C.class.getInterfaces()).forEach(M=>{let j=this.cast(M,o).getCanonicalName();u.push(this.use(j))})});let m=e.fields||{};Object.getOwnPropertyNames(m).forEach(C=>{let M=this._getType(m[C]);d.push([C,M.name])});let h={},_={};u.forEach(C=>{let M=C.$borrowClassHandle(n);r.push(M);let j=M.value;C.$ownMembers.filter(T=>C[T].overloads!==void 0).forEach(T=>{let F=C[T],V=F.overloads,$=V.map(U=>Bi(T,U.returnType,U.argumentTypes));h[T]=[F,$,j],V.forEach((U,J)=>{let re=$[J];_[re]=[U,j]})})});let g=e.methods||{},v=Object.keys(g).reduce((C,M)=>{let j=g[M],T=M==="$init"?"<init>":M;return j instanceof Array?C.push(...j.map(F=>[T,F])):C.push([T,j]),C},[]),S=[];v.forEach(([C,M])=>{let j=Ue,T,F,V=[],$;if(typeof M=="function"){let se=h[C];if(se!==void 0&&Array.isArray(se)){let[fe,te,de]=se;if(te.length>1)throw new Error(`More than one overload matching '${C}': signature must be specified`);delete _[te[0]];let ne=fe.overloads[0];j=ne.type,T=ne.returnType,F=ne.argumentTypes,$=M;let ae=n.toReflectedMethod(de,ne.handle,0),xe=s(n.handle,ae,i.getGenericExceptionTypes);V=Xr(n,xe).map(Ye),n.deleteLocalRef(xe),n.deleteLocalRef(ae)}else T=this._getType("void"),F=[],$=M}else{if(M.isStatic&&(j=Rt),T=this._getType(M.returnType||"void"),F=(M.argumentTypes||[]).map(te=>this._getType(te)),$=M.implementation,typeof $!="function")throw new Error("Expected a function implementation for method: "+C);let se=Bi(C,T,F),fe=_[se];if(fe!==void 0){let[te,de]=fe;delete _[se],j=te.type,T=te.returnType,F=te.argumentTypes;let ne=n.toReflectedMethod(de,te.handle,0),ae=s(n.handle,ne,i.getGenericExceptionTypes);V=Xr(n,ae).map(Ye),n.deleteLocalRef(ae),n.deleteLocalRef(ne)}}let U=T.name,J=F.map(se=>se.name),re="("+J.join("")+")"+U;f.push([C,U,J,V,j===Rt?bf:0]),S.push([C,re,j,T,F,$])});let L=Object.keys(_);if(L.length>0)throw new Error("Missing implementation for: "+L.join(", "));let R=fn.fromBuffer(Oi(p),this);try{R.load()}finally{R.file.delete()}let x=this.use(e.name),P=v.length;if(P>0){let C=3*Pt,M=Memory.alloc(P*C),j=[],T=[];S.forEach(([$,U,J,re,se,fe],te)=>{let de=Memory.allocUtf8String($),ne=Memory.allocUtf8String(U),ae=Ki($,x,J,re,se,fe);M.add(te*C).writePointer(de),M.add(te*C+Pt).writePointer(ne),M.add(te*C+2*Pt).writePointer(ae),T.push(de,ne),j.push(ae)});let F=x.$borrowClassHandle(n);r.push(F);let V=F.value;n.registerNatives(V,M,P),n.throwIfExceptionPending(),x.$nativeMethods=j}return x}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Z.getEnv(),{flavor:o}=ee;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=ee["art::gc::Heap::VisitObjects"]===void 0;if(i&&ee["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Te(Z,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=ee,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((g,b,v,S)=>(v.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let p=Memory.alloc(yf),u=Memory.alloc(Pt);i.getObjectsWithTags(1,f,p,u,NULL);let m=p.readS32(),h=u.readPointer(),_=[];for(let g=0;g!==m;g++)_.push(h.add(g*Pt).readPointer());i.deallocate(h);try{for(let g of _){let b=this.cast(g,o);if(r.onMatch(b)==="stop")break}r.onComplete()}finally{_.forEach(g=>{n.deleteLocalRef(g)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=kt.$new(r,Z),l,a=i.$borrowClassHandle(n);try{let p=ee["art::JavaVMExt::DecodeGlobal"](ee.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=At.$new();ee["art::gc::Heap::GetInstances"](ee.artHeap,s,l,c,d);let f=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=ee["art::JavaVMExt::AddGlobalRef"],a=ee.vm,c,d=i.$borrowClassHandle(n);try{c=ee["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=Rr(c,p=>{s.push(l(a,r,p))});ee["art::gc::Heap::VisitObjects"](ee.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(ee.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return ee.addLocalReference=d,Z.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){ee.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=ln,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=ee.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let p=d.toMatchPattern(),u=ee.dvmHeapSourceGetBase(),h=ee.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(_,g)=>{ee.dvmIsValidObject(_)&&Z.perform(b=>{let v=b.handle.add(a).readPointer(),S,L=ee.addLocalReference(v,_);try{S=s.cast(L,o)}finally{b.deleteLocalRef(L)}if(r.onMatch(S)==="stop")return"stop"})},onError(_){},onComplete(){r.onComplete()}})}}openClassFile(e){return new fn(e,null,this)}_getType(e,n=!0){return Jr(e,n,this)}};function Ef(){return function(t,e,n,r){return eo.call(this,t,e,n,r)}}function eo(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Z.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Hi)}Hi={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(eo.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Z.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Z.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Z.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Z.getEnv(),e=this.$s.$C;return new e(this.$h,Ji,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Z.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=If(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Z.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Z.getEnv(),o=this.$borrowClassHandle(r);try{n=Cf(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new to(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Z.getEnv(),l=this.$borrowClassHandle(s);try{n=Tf(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function to(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}to.prototype.ref=function(){return this.refs++,this};to.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function vf(t,e){t.unref(e)}function Sf(t){let e=t.replace(/\./g,"/");return function(n){let r=pn();Yi(r);try{return n.findClass(e)}finally{Xi(r)}}}function wf(t,e,n){return Zr===null&&(Vi=n.vaMethod("pointer",["pointer"]),Zr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=pn();Yi(i);try{let s=Vi(r.handle,e.$h,Zr,o);return r.throwIfExceptionPending(),s}finally{Xi(i),r.deleteLocalRef(o)}}}function If(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Cf(t,e,n){let{$n:r,$f:o}=e,i=Vf(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),m=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(m);if(h!==0)for(let _=0;_!==h;_++){let g,b,v=n.getObjectArrayElement(m,_);try{g=n.fromReflectedMethod(v),b=a(n.handle,v,l.getGenericParameterTypes)}finally{n.deleteLocalRef(v)}let S;try{S=Xr(n,b).map(L=>o._getType(L))}finally{n.deleteLocalRef(b)}d.push(dt(i,e,Wr,g,p,S,n)),f.push(dt(i,e,Ue,g,u,S,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let g=n.javaLangObject(),b=n.getMethodId(g,"<init>","()V");d.push(dt(i,e,Wr,b,p,[],n)),f.push(dt(i,e,Ue,b,u,[],n))}}finally{n.deleteLocalRef(m)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:Kr(d),initOnly:Kr(f)}}function Tf(t,e,n,r,o){return e.startsWith("m")?Af(t,e,n,r,o):jf(t,e,n,r,o)}function Af(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?Rt:Ue,m=ptr(p.substr(1)),h,_=[],g=o.toReflectedMethod(n,m,u===Rt?1:0);try{let b=!!c(o.handle,g,l.isVarArgs),v=a(o.handle,g,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(v))}finally{o.deleteLocalRef(v)}let S=a(o.handle,g,l.getParameterTypes);try{let L=o.getArrayLength(S);for(let R=0;R!==L;R++){let x=o.getObjectArrayElement(S,R),P;try{P=b&&R===L-1?o.getArrayTypeName(x):o.getTypeName(x)}finally{o.deleteLocalRef(x)}let C=i._getType(P);_.push(C)}}finally{o.deleteLocalRef(S)}}catch{return null}finally{o.deleteLocalRef(g)}return dt(t,r,u,m,h,_,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Of(d);let f=Kr(d);return function(p){return f}}function Kr(t){let e=kf();return Object.setPrototypeOf(e,Zi),e._o=t,e}function kf(){let t=function(){return t.invoke(this,arguments)};return t}Zi=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Qr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Xe(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Xe(this),this._o[0].implementation},set(t){Xe(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Xe(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Xe(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Xe(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Xe(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Ue&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Qr(this.methodName,this.overloads,"argument types do not match any of:")}}});function Bi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Xe(t){let e=t._o;e.length>1&&Qr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Qr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function dt(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=Z.getEnv());let d,f;return n===Ue?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):n===Rt?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),Lf([t,e,n,r,o,i,d,f])}function Lf(t){let e=xf();return Object.setPrototypeOf(e,Wi),e._p=t,e}function xf(){let t=function(){return t.invoke(this,arguments)};return t}Wi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Wr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Z),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,f=Ki(i,s,l,c,d,t,this),p=zi(a);f._m=p,this._r=f,p.replace(f,l===Ue,d,Z,ee),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return dt(...e,null,t)}},invoke:{value(t,e){let n=Z.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Ue,c=e.length,d=2+c;n.pushLocalFrame(d);let f=null;try{let p;a?p=t.$getHandle():(f=t.$borrowClassHandle(n),p=f.value);let u,m=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,ee),Gi&&l._c.has(pn())&&(m=Ji));let h=[n.handle,p,u];for(let b=0;b!==c;b++)h.push(s[b].toJni(e[b],n));let _;m===un?_=r[6]:(_=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let g=_.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(g,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Ki(t,e,n,r,o,i,s=null){let l=new Set,a=Nf([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function Nf(t){return function(){return Mf(arguments,t)}}function Mf(t,e){let n=new E(t[0],Z),[r,o,i,s,l,a,c,d]=e,f=[],p;if(i===Ue){let h=o.$C;p=new h(t[1],un,n,!1)}else p=o;let u=pn();n.pushLocalFrame(3);let m=!0;Z.link(u,n);try{d.add(u);let h;c===null||!ut.has(u)?h=a:h=c;let _=[],g=t.length-2;for(let S=0;S!==g;S++){let R=l[S].fromJni(t[2+S],n,!1);_.push(R),f.push(R)}let b=h.apply(p,_);if(!s.isCompatible(b))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let v=s.toJni(b,n);return s.type==="pointer"&&(v=n.popLocalFrame(v),m=!1,f.push(b)),v}catch(h){let _=h.$h;return _!==void 0?n.throw(_):Script.nextTick(()=>{throw h}),s.defaultValue}finally{Z.unlink(u),m&&n.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let _=h.$dispose;_!==void 0&&_.call(h)})}}function Of(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Pf([e,n]))}function Pf(t){let e=Rf();return Object.setPrototypeOf(e,qi),e._p=t,e}function Rf(){return function(){return this}}qi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function jf(t,e,n,r,o){let i=e[2]==="s"?Hr:qr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Hr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===Hr?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),Ff([i,d,s,f,p])}function Ff(t){return function(e){return new Qi([e].concat(t))}}function Qi(t){this._p=t}Object.defineProperties(Qi.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Z.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===qr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Z.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===qr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var fn=class t{static fromBuffer(e,n){let r=$i(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Df(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Z.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=$i(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function $i(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Df(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Uf(){switch(ge.state){case"empty":{ge.state="pending";let t=ge.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");ge.loaders=e.$new(),ge.Integer=n;let r=t.loader;return r!==null&&Yr(t,r),ge.state="ready",ge}case"pending":do Thread.sleep(.05);while(ge.state==="pending");return ge;case"ready":return ge}}function Yr(t,e){let{factories:n,loaders:r,Integer:o}=ge,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Yi(t){let e=ut.get(t);e===void 0&&(e=0),e++,ut.set(t,e)}function Xi(t){let e=ut.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?ut.delete(t):ut.set(t,e)}function Vf(t){return t.slice(t.lastIndexOf(".")+1)}function Xr(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Bf(t){let e=t.split(".");return e[e.length-1]+".java"}var $f=4,es=Process.pointerSize,no=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=ze,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Nt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Me(e);return this.vm=n,Ri(n),ze._initialize(n,e),this.classFactory=new ze,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{ze._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Me.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Lt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();me("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc($f),l=Memory.alloc(es);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*es).readPointer());o.deallocate(c);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Te(n,o,l=>{let a=Tr(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Te(r,i,f=>{let p=Ar(u=>(a.push(c(d,f,u)),!0));Cr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=n.cast(f,l);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let m=d.add(p).add(4).readPointer();if(m.isNull()||m.equals(r))continue;let _=m.add(24).readPointer().readUtf8String();if(_.startsWith("L")){let g=_.substring(1,_.length-1).replace(/\//g,".");e.onMatch(g)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Qe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&ts(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){ts(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,m){return i||(i=!0,ns(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,ns(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return kr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Mr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Or(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Nr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function ts(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function ns(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var ro=new no;Script.bindWeak(ro,()=>{ro._dispose()});var I=ro;var zf="content://com.zzh.superlingfans.status",Jf="requestMusicArtwork",Gf="getMusicArtwork",Hf=120;function rs(t){if(t==null)return"";try{return String(t).trim()}catch{return""}}function os(t,e){let n=t.getContentResolver(),r=I.use("android.net.Uri"),o=I.use("android.os.Bundle"),i=I.use("android.graphics.BitmapFactory"),s=I.use("android.os.ParcelFileDescriptor$AutoCloseInputStream"),l=r.parse(zf),a="",c=0,d=null;function f(){d!==null&&clearTimeout(d),d=null}function p(h){let _=h.getParcelable("artworkFd");if(!_)return null;let g=null;try{return g=s.$new(_),i.decodeStream(g)}finally{try{g?g.close():_.close()}catch{}}}function u(h,_,g,b){if(!h||_!==c||g!==a)return!0;let v=Number(h.getLong("requestSerial",-1)),S=rs(h.getString("trackKey",""));if(v!==_||S!==g)return e(`artwork_stale_result_discarded serial=${v} track=${S}`),!0;let L=rs(h.getString("status","failed"));if(L==="ready"){try{let R=p(h);if(R){let x=I.retain(R);I.scheduleOnMainThread(()=>{try{_===c&&g===a&&(b(g,x),e(`artwork_ready_applied serial=${_} track=${g}`))}finally{try{x.$dispose()}catch{}}})}else e(`artwork_decode_failed serial=${_} track=${g}`)}catch(R){e(`artwork_decode_failed serial=${_} track=${g} error=${R}`)}return!0}return L==="failed"||L==="stale"?(e(`artwork_request_${L} serial=${_} track=${g}`),!0):!1}function m(h,_,g){if(!(h!==c||_!==a)){try{let b=o.$new();b.putLong("requestSerial",h),b.putString("trackKey",_);let v=n.call(l,Gf,null,b);if(u(v,h,_,g))return}catch(b){e(`artwork_poll_failed serial=${h} track=${_} error=${b}`)}d=setTimeout(()=>{d=null,I.perform(()=>m(h,_,g))},Hf)}}return{request(h,_,g,b){if(!h||!_||h===a)return;f(),a=h,c+=1;let v=c;try{let S=o.$new();S.putLong("requestSerial",v),S.putString("trackKey",h),S.putString("title",_),S.putString("artist",g);let L=n.call(l,Jf,null,S);if(u(L,v,h,b))return;m(v,h,b)}catch(S){e(`artwork_submit_failed serial=${v} track=${h} error=${S}`)}},reset(){f(),a="",c+=1}}}var Zf="[LINGFANS_SYSTEMUI_3P_MUSIC_F520M0]",ao="opensource-systemui_third_party_music_f520m0_hook@b7405651912e2595",Wf="debug.lf.systemui_3p_music_huaqin_state",qf="debug.lf.systemui_3p_music_huaqin_pid",Kf="debug.lf.systemui_3p_music_huaqin_version",Qf="debug.lf.systemui_3p_music_f520m0_state",Yf="debug.lf.systemui_3p_music_f520m0_pid",Xf="debug.lf.systemui_3p_music_f520m0_version",ep=["com.sgmw.lingos.music","com.sgmw.local.media","com.android.car.media.localmediaplayer","com.android.server.telecom","com.android.systemui","com.android.systemui.plugin"],Le=null,uo=null,q=null,lo="",Dt=null,oo=null,io=!1,is=!1,ss=!1,ft="",as=!1,ls=!1,cs=!1,k={},Pe=null,ds="",Ee=null,us="",so=null,_e=null,tt=null,_n=null,bn="",mn="",gn="",fs=0,ps=0,hs=0,_s=0,En=null,vn=null,_t=null,mt=null,jt=!1,ht="",et="",ms=0,gs=0,ys="",bs=0,Es="",Sn=[];function B(t){console.log(`${Zf} ${t}`);try{I.use("android.util.Log").i("LingFans3pMusic",t)}catch{}}var Ut=null;function ce(t){if(t==null)return"";try{return String(t)}catch{return""}}function Je(){return Date.now()}function Ge(t){return ce(t).replace(/[\r\n\t]+/g," ").replace(/ {2,}/g," ").trim()}function pt(t,e){try{let n=I.use("android.os.SystemProperties");if(n.set(t,e),String(n.get(t,""))===e)return}catch(n){B(`mark_installed_failed name=${t} error=${n}`)}try{let n=I.use("java.lang.Runtime"),r=I.array("java.lang.String",["su","-c",`setprop ${t} ${e}`]);n.getRuntime().exec(r).waitFor()}catch(n){B(`mark_installed_root_fallback_failed name=${t} error=${n}`)}}function tp(){pt(Wf,"installed"),pt(qf,String(Process.id)),pt(Kf,ao),pt(Qf,"installed"),pt(Yf,String(Process.id)),pt(Xf,ao),B("systemui-third-party-music-f520m0-v6")}function Vt(t){try{let e=Number(t.getId());return e>0?ce(t.getResources().getResourceName(e)):""}catch{return""}}function np(t,e){e.endsWith("/media_icon_cover")?k.cover=t:e.endsWith("/media_icon")?k.logo=t:e.endsWith("/media_icon_bg")?k.progress=t:e.endsWith("/media_song_name")?(k.titleCandidates||(k.titleCandidates=[]),k.titleCandidates.push(t)):e.endsWith("/media_singer_name")?(k.artistCandidates||(k.artistCandidates=[]),k.artistCandidates.push(t)):e.endsWith("/media_previous_song")?k.previous=t:e.endsWith("/media_pause_song")?k.play=t:e.endsWith("/media_next_song")?k.next=t:e.endsWith("/media_error_text")?k.error=t:e.endsWith("/media_fun")?k.mediaFun=t:e.endsWith("/rr_media_status")&&(k.root=t)}function rp(t,e){let n=!1,r=-1,o=0,i=0,s=-1,l=-1,a="",c="";try{n=!!t.isShown()}catch{}try{r=Number(t.getVisibility())}catch{}try{o=Number(t.getWidth())}catch{}try{i=Number(t.getHeight())}catch{}try{let d=I.array("int",[0,0]);t.getLocationOnScreen(d),s=Number(d[0]),l=Number(d[1])}catch{}try{a=Ge(ce(t.getText()))}catch{}try{c=ce(t.getClass().getName())}catch{}return{view:t,index:e,shown:n,visibility:r,width:o,height:i,x:s,y:l,text:a,className:c}}function op(){try{let l=function(h){if(Vt(h).endsWith("/rr_media_status")){s=h;return}try{let _=I.cast(h,r);for(let g=0;g<Number(_.getChildCount());g+=1)if(l(_.getChildAt(g)),s)return}catch{}},c=function(h){let _=Vt(h);_&&np(h,_);try{let g=I.cast(h,r);for(let b=0;b<Number(g.getChildCount());b+=1)c(g.getChildAt(b))}catch{}};var t=l,e=c;let n=I.use("android.view.WindowManagerGlobal"),r=I.use("android.view.ViewGroup"),o=n.getInstance(),i=o.getViewRootNames(),s=null;for(let h=0;h<Number(i.length)&&!s;h+=1)try{l(o.getRootView(i[h]))}catch{}if(!s)return!1;k={},c(s);let d=k.titleCandidates||[],f=d.map((h,_)=>rp(h,_)),p=f.filter(h=>h.width>0&&h.height>0&&h.y>=0);p.length>0&&(p.sort((h,_)=>_.y-h.y||_.width-h.width||_.index-h.index),k.title=p[0].view),!k.title&&d.length>0&&(k.title=d[d.length-1]);let u=k.artistCandidates||[];k.artist=u.length>0?u[u.length-1]:null;let m=f.map(h=>`${h.index}:${h.visibility}:${h.width}x${h.height}@${h.x},${h.y}`).join("|");return m!==Es&&(Es=m,B(`view_snapshot titles=${m} selected=${Ve(k.title)} artist_count=${u.length}`)),!!(k.cover&&k.logo&&k.title&&k.artist&&k.progress&&k.previous&&k.play&&k.next)}catch(n){return B(`scan_views_failed error=${n}`),!1}}function hn(t,e){try{return t?ce(t.getString(e)):""}catch{return""}}function ip(t,e){try{return t?Number(t.getLong(e)):0}catch{return 0}}function vs(t,e){try{let n=t?t.getDescription():null;return n?Ge(ce(e==="title"?n.getTitle():n.getSubtitle())):""}catch{return""}}function wn(t,e){let n=hn(t,"android.media.metadata.TITLE")||hn(t,"android.media.metadata.DISPLAY_TITLE")||vs(t,"title")||e,r=hn(t,"android.media.metadata.ARTIST")||hn(t,"android.media.metadata.ALBUM_ARTIST")||vs(t,"subtitle");return{title:Ge(n),artist:Ge(r)}}function In(t){try{let e=t.getPlaybackState();return e?Number(e.getState()):-1}catch{return-1}}function sp(t){let e=0,n=-1;try{let o=t.getPlaybackState();if(o&&(e=Math.max(0,Number(o.getPosition())),n=Number(o.getState()),n===3)){let i=I.use("android.os.SystemClock"),s=Number(o.getLastPositionUpdateTime()),l=Number(o.getPlaybackSpeed());s>0&&l>0&&(e+=Math.max(0,Number(i.elapsedRealtime())-s)*l)}}catch{}let r=0;try{r=ip(t.getMetadata(),"android.media.metadata.DURATION")}catch{}return{position:Math.min(Math.floor(e),Math.max(0,r||2147483647)),duration:Math.max(0,Math.floor(r)),state:n}}function Is(t){return ep.indexOf(t)>=0}function ap(t){try{let e=ce(t.getPackageName()),n=In(t);if(!e||Is(e)||[1,2,3,6,8].indexOf(n)<0)return!1;let r=t.getPlaybackState();return r&&Ge(ce(r.getErrorMessage()))?!1:!!wn(t.getMetadata(),"").title}catch{return!1}}function lp(t){try{let e=t.getSessionToken();return`${ce(t.getPackageName())}|${e?ce(e.hashCode()):"none"}`}catch{return ce(t)}}function fo(){try{let t=uo.getActiveSessions(null),e=t?Number(t.size()):0,n=null,r=Je()-ms>3e3;r&&(ms=Je(),B(`active_session_count=${e}`));let o=I.use("android.media.session.MediaController");for(let i=0;i<e;i+=1){let s=I.cast(t.get(i),o),l=ce(s.getPackageName()),a=In(s),c=s.getMetadata();if(r&&B(`session_candidate index=${i} pkg=${l} state=${a} title="${wn(c,"").title}" blocked=${Is(l)}`),!!ap(s)){if(a===3)return s;n||(n=s)}}return n}catch(t){return B(`choose_controller_failed error=${t}`),null}}function Ss(t){if(!t)return;let e=Ve(t);if(!Sn.some(n=>n.key===e))try{Sn.push({view:t,key:e,visibility:Number(t.getVisibility()),alpha:Number(t.getAlpha()),translationY:Number(t.getTranslationY()),scaleY:Number(t.getScaleY())})}catch{}}function co(){let t=k.titleCandidates||[],e=k.artistCandidates||[];for(let n of t){Ss(n);try{n.setVisibility(8)}catch{}try{n.setAlpha(0)}catch{}try{n.setTranslationY(200)}catch{}try{n.setScaleY(0)}catch{}}for(let n of e){Ss(n);try{n.setVisibility(8)}catch{}try{n.setAlpha(0)}catch{}try{n.setTranslationY(200)}catch{}try{n.setScaleY(0)}catch{}}try{k.title&&k.title.setVisibility(8)}catch{}try{k.artist&&k.artist.setVisibility(8)}catch{}}function cp(){for(let t of Sn)try{t.view.setAlpha(t.alpha),t.view.setTranslationY(t.translationY),t.view.setScaleY(t.scaleY),t.view.setVisibility(t.visibility)}catch{}Sn.length=0;try{tt&&tt.cancel(),Ee&&Ee.setVisibility(8)}catch{}tt=null,_n=null,bn="",mn="",gn=""}function dp(t,e){if(!q||e!==0)return e;let n=Vt(t);return n.endsWith("/media_song_name")||n.endsWith("/media_singer_name")?8:e}function up(){if(as)return;let t=I.use("android.view.View").setVisibility.overload("int");t.implementation=function(e){return t.call(this,dp(this,Number(e)))},as=!0,B("native_text_visibility_guard_installed inactive_path_preserved=true")}function fp(){let t=I.use("android.view.ViewGroup"),e=I.cast(k.mediaFun||k.root,t),n=Ve(e);if(!Ee||us!==n){if(Ee){try{Ee.setVisibility(8)}catch{}try{so&&so.removeView(Ee)}catch{}}let b=I.use("android.widget.FrameLayout"),v=I.use("android.widget.TextView"),S=I.use("android.graphics.Color");Ee=b.$new(Le),us=n,so=e,bn="",mn="",gn="",Ee.setClipChildren(!0),Ee.setBackgroundColor(S.TRANSPARENT.value),_e=v.$new(Le),_e.setSingleLine(!0),_e.setEllipsize(null),_e.setHorizontallyScrolling(!0),_e.setTextColor(S.WHITE.value),_e.setTextSize(24),_e.setGravity(16),_e.setPadding(0,0,0,0),_e.setBackgroundColor(S.TRANSPARENT.value),Ee.addView(_e),e.addView(Ee)}let r=I.use("android.widget.RelativeLayout$LayoutParams"),o=I.array("int",[0,0]),i=I.array("int",[0,0]);k.title.getLocationOnScreen(o),e.getLocationOnScreen(i);let s=Math.max(1,Number(k.title.getWidth())||212),l=Math.max(1,Number(k.title.getHeight())||48),a=0,c=0;try{a=Number(k.title.getTranslationX())||0}catch{}try{c=Number(k.title.getTranslationY())||0}catch{}let d=Math.max(0,Number(o[0])-Number(i[0])-a),f=Math.max(0,Number(o[1])-Number(i[1])-c-10),p=s,u=l,m=`${n}:${s}x${l}`,h=!1;try{h=Number(k.title.getAlpha())<.5||Math.abs(Number(k.title.getTranslationY()))>1||Math.abs(Number(k.title.getScaleY())-1)>.01}catch{}h&&gn.startsWith(`${n}:`)?(d=fs,f=ps,p=hs,u=_s):(gn=m,fs=d,ps=f,hs=p,_s=u);let _=`${n}:${p}x${u}@${d},${f}`,g=!1;if(_!==mn){let b=r.$new(p,u);b.leftMargin.value=d,b.topMargin.value=f,Ee.setLayoutParams(b),mn=_,g=!0}return g&&Ee.bringToFront(),Ee}function pp(t,e){if(!t)return;let n=Ge(e);try{let r=fp();if(n===bn){r.getVisibility()!==(n?0:8)&&r.setVisibility(n?0:8),co();return}let o=I.use("java.lang.String"),i=I.use("android.widget.FrameLayout$LayoutParams"),s=I.use("android.animation.ValueAnimator"),l=I.use("android.view.animation.LinearInterpolator");tt&&tt.cancel(),tt=null,_n=null;let a=Math.max(1,Number(k.title.getWidth())||212),c=Math.ceil(Number(_e.getPaint().measureText(n))),d=Le.getResources().getDisplayMetrics(),f=Number(d.density.value)||1,p=Math.max(24,Math.round(f*24)),u="    ",m=!!(n&&c>a),h=m?`${n}${u}${n}`:n,_=Math.ceil(Number(_e.getPaint().measureText(h))),g=Math.max(1,m?_-c:0);if(_e.setText(o.$new(h)),_e.setTranslationX(0),_e.setVisibility(n?0:8),_e.setLayoutParams(i.$new(Math.max(a,_),-1)),m){let b=Math.max(3500,Math.min(16e3,Math.round(g/(34*f)*1e3))),v=s.ofFloat.overload("[F").call(s,I.array("float",[0,g]));_n=I.registerClass({name:`com.lingfans.frida.HuaqinMusicTicker_${Process.id}_${Je()}`,implements:[I.use("android.animation.ValueAnimator$AnimatorUpdateListener")],methods:{onAnimationUpdate(L){let R=L.getAnimatedValue(),x=Number(R&&R.value!==void 0?R.value:R);Number.isFinite(x)&&_e.setTranslationX(-x)}}}).$new(),v.addUpdateListener(_n),v.setDuration(b),v.setStartDelay(1200),v.setInterpolator(l.$new()),v.setRepeatCount(-1),v.start(),tt=v}r.setVisibility(n?0:8),bn=n,co()}catch(r){B(`set_title_overlay_failed error=${r}`)}}function po(t,e,n){return`${t}|${Ge(e)}|${Ge(n)}`}function hp(){for(let t of[En,vn,_t,mt])try{t&&t.$dispose()}catch{}En=null,vn=null,_t=null,mt=null,jt=!1}function Cs(){if(!jt)return;let t=I.use("android.widget.ImageView");try{_t&&I.cast(_t,t).setImageDrawable(En)}catch(e){B(`restore_native_cover_failed error=${e}`)}try{mt&&I.cast(mt,t).setImageDrawable(vn)}catch(e){B(`restore_native_logo_failed error=${e}`)}hp(),B("native_artwork_restored")}function _p(){if(!k.cover||!k.logo)return;let t=Ve(k.cover),e=Ve(k.logo);if(jt&&Ve(_t)===t&&Ve(mt)===e)return;jt&&Cs();let n=I.use("android.widget.ImageView"),r=I.cast(k.cover,n),o=I.cast(k.logo,n),i=r.getDrawable(),s=o.getDrawable();_t=I.retain(r),mt=I.retain(o),En=i?I.retain(i):null,vn=s?I.retain(s):null,jt=!0,B(`native_artwork_captured cover=${t} logo=${e}`)}function mp(t,e){let n=I.use("android.widget.ImageView");try{if(!q||!k.cover||et===t)return;let r=ce(q.getPackageName()),o=wn(q.getMetadata(),r);if(po(r,o.title,o.artist)!==t)return;I.cast(k.cover,n).setImageBitmap(e)}catch(r){B(`apply_independent_artwork_failed track=${t} error=${r}`)}}function gp(t){if(!t)return null;let e=["android.media.metadata.ALBUM_ART","android.media.metadata.ART","android.media.metadata.DISPLAY_ICON"];for(let n of e)try{let r=t.getBitmap(n);if(r&&Number(r.getWidth())>0&&Number(r.getHeight())>0)return r}catch{}return null}function yp(t){let e=I.use("android.graphics.Bitmap"),n=I.use("android.graphics.Bitmap$Config"),r=I.use("android.graphics.drawable.BitmapDrawable"),o=I.use("android.graphics.Canvas"),i=I.use("android.graphics.Paint"),s=I.use("android.graphics.Color"),l=e.createBitmap(64,64,n.ARGB_8888.value),a=o.$new(l),c=i.$new(1);c.setColor(s.parseColor("#263238")),a.drawRoundRect(0,0,64,64,8,8,c);let d=Le.getPackageManager().getApplicationIcon(t);return d.setBounds(14,14,50,50),d.draw(a),r.$new(Le.getResources(),l)}function bp(t,e,n,r){let o=I.use("android.widget.ImageView");try{if(_p(),I.cast(k.logo,o).setImageDrawable(Le.getPackageManager().getApplicationIcon(t)),!e||e===t)return;let i=po(t,e,n),s=gp(r);i!==ht?(et="",s?(I.cast(k.cover,o).setImageBitmap(s),et=i,B(`track_changed old=${ht||"none"} current=${i} artwork=metadata progress=reset`)):(I.cast(k.cover,o).setImageDrawable(yp(t)),B(`track_changed old=${ht||"none"} current=${i} artwork=placeholder progress=reset`))):s&&et!==i&&(I.cast(k.cover,o).setImageBitmap(s),et=i,B(`artwork_metadata_applied track=${i}`)),!s&&et!==i&&Ut&&Ut.request(i,e,n,mp)}catch(i){B(`update_artwork_failed pkg=${t} error=${i}`)}}function Ve(t){try{return t?ce(t.hashCode()):"none"}catch{return"unknown"}}function Ep(t,e,n){try{let r=I.use("java.lang.String");try{k.progress.setTotalDuration(r.$new(n),e)}catch{}try{k.progress.setPlaybackDuration(t)}catch{}k.progress.setVisibility(0);let o=I.use("android.view.ViewGroup"),i=I.cast(k.mediaFun||k.root,o),s=Ve(i),l=I.use("android.widget.RelativeLayout$LayoutParams");if(!Pe||ds!==s){let u=I.use("android.view.View"),m=I.use("android.graphics.Color");Pe=u.$new(Le),ds=s,Pe.setBackgroundColor(m.parseColor("#ff3b4f")),Pe.setClickable(!1),i.addView(Pe,l.$new(1,5))}let a=Math.max(1,Number(k.progress.getWidth())||200),c=e>0?Math.max(2,Math.min(a,Math.floor(a*t/e))):0,d=l.$new(Math.max(1,c),5),f=I.array("int",[0,0]),p=I.array("int",[0,0]);k.progress.getLocationOnScreen(f),i.getLocationOnScreen(p),d.leftMargin.value=Math.max(0,Number(f[0])-Number(p[0])),d.topMargin.value=Math.max(0,Number(f[1])-Number(p[1])),Pe.setLayoutParams(d),Pe.setVisibility(c>0?0:8),Pe.bringToFront()}catch(r){B(`update_progress_failed error=${r}`)}}function vp(){if(!(!q||!op()))try{let t=ce(q.getPackageName()),e=q.getMetadata(),n=wn(e,t),r=po(t,n.title,n.artist),o=r!==ht,i=sp(q),s=n.artist?`${n.title} - ${n.artist}`:n.title;pp(k.title,s);try{k.error&&k.error.setVisibility(8)}catch{}try{k.mediaFun&&k.mediaFun.setVisibility(0)}catch{}try{k.play.setSelected(i.state===3)}catch{}Ep(o?0:i.position,i.duration,n.title),bp(t,n.title,n.artist,e),ht=r,Je()-gs>3e3&&(gs=Je(),B(`render pkg=${t} state=${i.state} title="${n.title}" artist="${n.artist}" display="${s}" position=${i.position} duration=${i.duration} cover=true logo=true`))}catch(t){B(`render_failed error=${t}`)}}function Sp(){try{q&&Dt&&q.unregisterCallback(Dt)}catch{}}function ws(){Sp(),Cs();try{q&&q.$dispose()}catch{}q=null,lo="",ht="",et="",Ut&&Ut.reset();try{Pe&&Pe.setVisibility(8)}catch{}cp(),B("third_party_inactive original_listeners_preserved=true")}function wp(){if(Dt)return;let t=I.use("android.media.session.MediaController$Callback");Dt=I.registerClass({name:`com.lingfans.frida.HuaqinThirdPartyMusicCallback_${Process.id}_${Je()}`,superClass:t,methods:{onMetadataChanged(){Ft("metadata_changed")},onPlaybackStateChanged(){Ft("playback_state_changed")},onSessionDestroyed(){Ft("session_destroyed")}}}).$new()}function Ip(t){try{wp();let e=I.use("android.os.Handler"),n=I.use("android.os.Looper");t.registerCallback(Dt,e.$new(n.getMainLooper()))}catch(e){B(`register_controller_callback_failed error=${e}`)}}function ho(t){I.perform(()=>{try{let e=fo();if(!e){q&&ws();return}let n=lp(e);(!q||n!==lo)&&(ws(),q=I.retain(e),lo=n,Ip(q),B(`third_party_active pkg=${ce(e.getPackageName())} state=${In(e)} reason=${t}`)),I.scheduleOnMainThread(vp)}catch(e){B(`refresh_failed reason=${t} error=${e}`)}})}function Ft(t,e=0){io||(io=!0,setTimeout(()=>{io=!1,ho(t)},e))}function yn(t){let e=Je();t===ys&&e-bs<300||(ys=t,bs=e,I.perform(()=>{try{let n=q||fo();if(!n)return;let r=In(n),o=n.getTransportControls();t==="previous"?o.skipToPrevious():t==="next"?o.skipToNext():r===3?o.pause():o.play(),B(`control action=${t} pkg=${ce(n.getPackageName())} stateBefore=${r}`),Ft(`control_${t}`,250)}catch(n){B(`control_failed action=${t} error=${n}`)}}))}function Cp(t){let e=Vt(t);if(e.endsWith("/media_previous_song"))return"previous";if(e.endsWith("/media_pause_song"))return"play_pause";if(e.endsWith("/media_next_song"))return"next";if(e.endsWith("/media_icon_cover")||e.endsWith("/media_fun")||e.endsWith("/rr_media_status"))return"launch";try{let n=t;for(let r=0;r<4&&n;r+=1){n=n.getParent();let o=Vt(n);if(o.endsWith("/media_icon_cover")||o.endsWith("/media_fun")||o.endsWith("/rr_media_status"))return"launch"}}catch{}return""}function Tp(t,e){try{return!!t&&!!e&&!!t.equals(e)}catch{return!1}}function Ap(t){if(!t||!k.cover)return!1;try{let e=k.cover;for(;e;){if(Tp(e,t))return!0;e=e.getParent()}}catch{}return!1}function kp(t){if(!k.cover)return!1;try{let e=I.array("int",[0,0]);k.cover.getLocationOnScreen(e);let n=Number(e[0]),r=Number(e[1]),o=n+Number(k.cover.getWidth()),i=r+Number(k.cover.getHeight()),s=Number(t.getRawX()),l=Number(t.getRawY());return o>n&&i>r&&s>=n&&s<o&&l>=r&&l<i}catch{return!1}}function Ts(){try{let t=q||fo();if(!t)return;let e=ce(t.getPackageName()),n=Le.getPackageManager().getLaunchIntentForPackage(e);if(n){n.addFlags(268435456),Le.startActivity(n),B(`launch_active_app pkg=${e} source=package_launch_intent`);return}let r=t.getSessionActivity();r&&r.send()}catch(t){B(`launch_failed error=${t}`)}}function Lp(){if(is)return;let e=I.use("android.view.View").performClick.overload();e.implementation=function(){try{if(q){let n=Cp(this);if(n==="launch")return Ts(),!0;if(n)return yn(n),!0}}catch(n){B(`perform_click_failed error=${n}`)}return e.call(this)},is=!0}function xp(){if(ss)return;function t(i,s){if(!q||!Ap(i))return null;let l=Number(s.getActionMasked()),a=Ve(i);return l===0&&kp(s)?(ft=a,B(`cover_touch_captured pkg=${ce(q.getPackageName())} owner=${a}`),!0):ft!==a?null:(l===1?(ft="",Ts()):l===3&&(ft=""),!0)}let n=I.use("android.view.ViewGroup").dispatchTouchEvent.overload("android.view.MotionEvent");n.implementation=function(i){try{let s=t(this,i);if(s!==null)return s}catch(s){ft="",B(`cover_group_touch_failed error=${s}`)}return n.call(this,i)};let o=I.use("android.view.View").dispatchTouchEvent.overload("android.view.MotionEvent");o.implementation=function(i){try{let s=t(this,i);if(s!==null)return s}catch(s){ft="",B(`cover_view_touch_failed error=${s}`)}return o.call(this,i)},ss=!0,B("cover_touch_installed original_path_preserved_when_inactive=true")}function Np(){if(!ls)try{let t=I.use("com.sgmw.dockbar.island.IslandCardViewModel"),e=t.onPlayAndPause.overload("android.view.View"),n=t.onSkipToPrevious.overload("android.view.View"),r=t.onSkipToNext.overload("android.view.View");e.implementation=function(o){return q?yn("play_pause"):e.call(this,o)},n.implementation=function(o){return q?yn("previous"):n.call(this,o)},r.implementation=function(o){return q?yn("next"):r.call(this,o)},ls=!0,B("island_controls_installed original_path_preserved_when_inactive=true")}catch(t){B(`install_island_controls_failed error=${t}`)}}function Mp(){if(!oo)try{let t=I.use("android.media.session.MediaSessionManager$OnActiveSessionsChangedListener");oo=I.registerClass({name:`com.lingfans.frida.HuaqinThirdPartyMusicSessions_${Process.id}_${Je()}`,implements:[t],methods:{onActiveSessionsChanged(){Ft("active_sessions_changed")}}}).$new();let n=I.use("android.os.Handler"),r=I.use("android.os.Looper");uo.addOnActiveSessionsChangedListener(oo,null,n.$new(r.getMainLooper()))}catch(t){B(`install_sessions_listener_failed error=${t}`)}}function Op(){cs||(setInterval(()=>ho("progress_tick"),1e3),setInterval(()=>{q&&I.scheduleOnMainThread(()=>{q&&co()})},100),cs=!0)}I.perform(()=>{try{let t=I.use("android.os.SystemProperties");B(`java_available android=${t.get("ro.build.version.release","")} sdk=${t.get("ro.build.version.sdk","")} pid=${Process.id}`);let e=I.use("android.app.ActivityThread"),n=e.currentApplication();Le=n?n.getApplicationContext():e.currentActivityThread().getSystemContext(),Ut=os(Le,B);let r=I.use("android.media.session.MediaSessionManager");uo=I.cast(Le.getSystemService("media_session"),r),Lp(),xp(),up(),Np(),Mp(),Op(),ho("startup"),tp(),B(`hooks_installed version=${ao} pid=${Process.id}`)}catch(t){B(`agent_start_failed error=${t}`)}});})();
/* LINGFANS_SCRIPT_ID: systemui_third_party_music_f520m0_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_third_party_music_f520m0_hook@b7405651912e2595 */
/* LINGFANS_PLAN_BINDING: plan.systemui_3p_music_f520m0|runtime.systemui_3p_music_f520m0.ada70e9bd88823 */
