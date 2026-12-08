"use strict";(()=>{var ks=Object.defineProperty;var Cs=(t,e)=>{for(var n in e)ks(t,n,{get:e[n],enumerable:!0})};var He=[],De=[],Cn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Cn.length;t<e;++t)He[t]=Cn[t],De[Cn.charCodeAt(t)]=t;De[45]=62;De[95]=63;function Ls(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Ns(t,e,n){return(e+n)*3/4-n}function Io(t){let e=Ls(t),n=e[0],r=e[1],o=new Uint8Array(Ns(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=De[t.charCodeAt(l)]<<18|De[t.charCodeAt(l+1)]<<12|De[t.charCodeAt(l+2)]<<6|De[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=De[t.charCodeAt(l)]<<2|De[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=De[t.charCodeAt(l)]<<10|De[t.charCodeAt(l+1)]<<4|De[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function xs(t){return He[t>>18&63]+He[t>>12&63]+He[t>>6&63]+He[t&63]}function Ms(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(xs(i))}return r.join("")}function Ln(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(Ms(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(He[i>>2]+He[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(He[i>>10]+He[i>>4&63]+He[i<<2&63]+"=")}return r.join("")}function Nt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,p=n?o-1:0,f=n?-1:1,u=t[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+p],p+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function Nn(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+p>=1?e+=f/a:e+=f*Math.pow(2,1-p),e*a>=2&&(s++,a/=2),s+p>=d?(l=0,s=d):s+p>=1?(l=(e*a-1)*Math.pow(2,o),s=s+p):(l=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=h*128}var Rs={INSPECT_MAX_BYTES:50},xn=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Qe(t){if(t>xn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Rn(t)}return Co(t,e,n)}y.poolSize=8192;function Co(t,e,n){if(typeof t=="string")return Fs(t,e);if(ArrayBuffer.isView(t))return Ds(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return On(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=Us(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return Co(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function Lo(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function js(t,e,n){return Lo(t),t<=0?Qe(t):e!==void 0?typeof n=="string"?Qe(t).fill(e,n):Qe(t).fill(e):Qe(t)}y.alloc=function(t,e,n){return js(t,e,n)};function Rn(t){return Lo(t),Qe(t<0?0:jn(t)|0)}y.allocUnsafe=function(t){return Rn(t)};y.allocUnsafeSlow=function(t){return Rn(t)};function Fs(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=No(t,e)|0,r=Qe(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Mn(t){let e=t.length<0?0:jn(t.length)|0,n=Qe(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Ds(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return On(e.buffer,e.byteOffset,e.byteLength)}return Mn(t)}function On(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function Us(t){if(y.isBuffer(t)){let e=jn(t.length)|0,n=Qe(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Qe(0):Mn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Mn(t.data)}function jn(t){if(t>=xn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+xn.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function No(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Pn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Uo(t).length;default:if(o)return r?-1:Pn(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=No;function Vs(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Ks(this,e,n);case"utf8":case"utf-8":return Mo(this,e,n);case"ascii":return qs(this,e,n);case"latin1":case"binary":return Ws(this,e,n);case"base64":return Hs(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Qs(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function it(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)it(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)it(this,n,n+3),it(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)it(this,n,n+7),it(this,n+1,n+6),it(this,n+2,n+5),it(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Mo(this,0,e):Vs.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=Rs.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let p=0;p<a;++p)if(c[p]!==d[p]){s=c[p],l=d[p];break}return s<l?-1:l<s?1:0};function xo(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:Ao(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Ao(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Ao(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let p=0;p<l;p++)if(a(t,c+p)!==a(e,p)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return xo(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return xo(this,e,n,r,!1)};function Bs(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function zs(t,e,n,r){return Yt(Pn(e,t.length-n),t,n,r)}function $s(t,e,n,r){return Yt(ta(e),t,n,r)}function Js(t,e,n,r){return Yt(Uo(e),t,n,r)}function Gs(t,e,n,r){return Yt(na(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Bs(this,e,n,r);case"utf8":case"utf-8":return zs(this,e,n,r);case"ascii":case"latin1":case"binary":return $s(this,e,n,r);case"base64":return Js(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Gs(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Hs(t,e,n){return e===0&&n===t.length?Ln(t):Ln(t.slice(e,n))}function Mo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,p;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(p=(i&31)<<6|a&63,p>127&&(s=p));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(p=(i&15)<<12|(a&63)<<6|c&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(p=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return Zs(r)}var To=4096;function Zs(t){let e=t.length;if(e<=To)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=To));return n}function qs(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Ws(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Ks(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=ra[t[i]];return o}function Qs(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function Se(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||Se(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||Se(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||Se(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||Se(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||Se(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||Se(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||Se(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,mt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,mt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||Se(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||Se(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||Se(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||Se(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||Se(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||Se(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||Se(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,mt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,mt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||Se(e,4,this.length),Nt(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||Se(e,4,this.length),Nt(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||Se(e,8,this.length),Nt(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||Se(e,8,this.length),Nt(this,e,!1,52,8)};function Le(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Le(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Le(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Oo(t,e,n,r,o){Do(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Po(t,e,n,r,o){Do(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return Oo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return Po(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Le(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Le(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Le(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return Oo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return Po(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Ro(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function jo(t,e,n,r,o){return e=+e,n=n>>>0,o||Ro(t,e,n,4,34028234663852886e22,-34028234663852886e22),Nn(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return jo(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return jo(this,e,n,!1,r)};function Fo(t,e,n,r,o){return e=+e,n=n>>>0,o||Ro(t,e,n,8,17976931348623157e292,-17976931348623157e292),Nn(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return Fo(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return Fo(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var _t={};function Fn(t,e,n){_t[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Fn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Fn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Fn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=ko(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=ko(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function ko(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Ys(t,e,n){mt(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&xt(e,t.length-(n+1))}function Do(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new _t.ERR_OUT_OF_RANGE("value",l,t)}Ys(r,o,i)}function mt(t,e){if(typeof t!="number")throw new _t.ERR_INVALID_ARG_TYPE(e,"number",t)}function xt(t,e,n){throw Math.floor(t)!==t?(mt(t,n),new _t.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new _t.ERR_BUFFER_OUT_OF_BOUNDS:new _t.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Xs=/[^+/0-9A-Za-z-_]/g;function ea(t){if(t=t.split("=")[0],t=t.trim().replace(Xs,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Pn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function ta(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function na(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Uo(t){return Io(ea(t))}function Yt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var ra=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var yn={};Cs(yn,{ArtMethod:()=>dn,ArtStackVisitor:()=>mr,DVM_JNI_ENV_OFFSET_SELF:()=>ai,HandleVector:()=>Dt,VariableSizedHandleScope:()=>Ut,backtrace:()=>xr,deoptimizeBootImage:()=>jr,deoptimizeEverything:()=>Rr,deoptimizeMethod:()=>Pr,ensureClassInitialized:()=>Tc,getAndroidApiLevel:()=>ye,getAndroidVersion:()=>Vt,getApi:()=>X,getArtApexVersion:()=>Ir,getArtClassSpec:()=>Tr,getArtFieldSpec:()=>mn,getArtMethodSpec:()=>Pe,getArtThreadFromEnv:()=>gn,getArtThreadSpec:()=>bt,makeArtClassLoaderVisitor:()=>Nr,makeArtClassVisitor:()=>Lr,makeMethodMangler:()=>bd,makeObjectVisitorPredicate:()=>Dr,revertGlobalPatches:()=>Mr,translateMethod:()=>Ed,withAllArtThreadsSuspended:()=>Cr,withRunnableArtThread:()=>Ue});var{pageSize:Dn,pointerSize:oa}=Process,Un=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Dn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Dn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),p=o||c.and(l).isNull();if(d&&p)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Dn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Vo(o.sub(e)),l=Vo(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Vo(t){let e=oa===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function Vn(t){return new Un(t)}function ke(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Xt={v1_0:805371904,v1_2:805372416},en={canTagObjects:1},{pointerSize:ia}=Process,sa={exceptions:"propagate"};function Ye(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Ye.prototype.deallocate=Mt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Ye.prototype.getLoadedClasses=Mt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ke("EnvJvmti::getLoadedClasses",r)});Ye.prototype.iterateOverInstancesOfClass=Mt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ke("EnvJvmti::iterateOverInstancesOfClass",i)});Ye.prototype.getObjectsWithTags=Mt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ke("EnvJvmti::getObjectsWithTags",s)});Ye.prototype.addCapabilities=Mt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function Mt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*ia).readPointer(),e,n,sa));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Xe(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function we(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var tn=Process.pointerSize,tt=2,aa=28,la=34,ca=37,da=40,ua=43,pa=46,fa=49,ha=52,_a=55,ma=58,ga=61,ya=64,ba=67,Ea=70,va=73,Sa=76,wa=79,Ia=82,Aa=85,Ta=88,ka=91,Ca=114,La=117,Na=120,xa=123,Ma=126,Oa=129,Pa=132,Ra=135,ja=138,Fa=141,Da=95,Ua=96,Va=97,Ba=98,za=99,$a=100,Ja=101,Ga=102,Ha=103,Za=104,qa=105,Wa=106,Ka=107,Qa=108,Ya=109,Xa=110,el=111,tl=112,nl=145,rl=146,ol=147,il=148,sl=149,al=150,ll=151,cl=152,dl=153,ul=154,pl=155,fl=156,hl=157,_l=158,ml=159,gl=160,yl=161,bl=162,El={pointer:la,uint8:ca,int8:da,uint16:ua,int16:pa,int32:fa,int64:ha,float:_a,double:ma,void:ga},vl={pointer:ya,uint8:ba,int8:Ea,uint16:va,int16:Sa,int32:wa,int64:Ia,float:Aa,double:Ta,void:ka},Sl={pointer:Ca,uint8:La,int8:Na,uint16:xa,int16:Ma,int32:Oa,int64:Pa,float:Ra,double:ja,void:Fa},wl={pointer:Da,uint8:Ua,int8:Va,uint16:Ba,int16:za,int32:$a,int64:Ja,float:Ga,double:Ha},Il={pointer:Za,uint8:qa,int8:Wa,uint16:Ka,int16:Qa,int32:Ya,int64:Xa,float:el,double:tl},Al={pointer:nl,uint8:rl,int8:ol,uint16:il,int16:sl,int32:al,int64:ll,float:cl,double:dl},Tl={pointer:ul,uint8:pl,int8:fl,uint16:hl,int16:_l,int32:ml,int64:gl,float:yl,double:bl},zo={exceptions:"propagate"},Bn=null,Yn=[];E.dispose=function(t){Yn.forEach(t.deleteGlobalRef,t),Yn=[]};function st(t){return Yn.push(t),t}function nn(t){return Bn===null&&(Bn=t.handle.readPointer()),Bn}function N(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(nn(this).add(t*tn).readPointer(),e,n,zo));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=N(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=N(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,kl(this.vm,e)),o};function kl(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=N(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=N(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=N(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=N(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=N(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=N(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=N(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=N(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=N(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=N(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=N(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=N(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=N(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=N(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=N(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=N(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=N(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=N(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=N(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=N(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=N(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=N(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=N(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=N(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=N(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=N(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=N(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=N(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=N(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=N(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=N(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=N(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=N(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=N(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=N(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=N(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=N(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=N(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=N(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=N(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=N(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=N(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=N(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=N(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=N(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=N(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=N(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=N(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=N(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=N(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=N(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=N(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=N(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseByteArrayElements=N(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseCharArrayElements=N(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseShortArrayElements=N(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseIntArrayElements=N(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseLongArrayElements=N(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseFloatArrayElements=N(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.releaseDoubleArrayElements=N(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,tt)});E.prototype.getByteArrayRegion=N(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=N(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=N(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=N(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=N(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=N(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=N(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=N(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=N(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=N(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=N(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=N(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=N(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=N(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Bo=new Map;function rn(t,e,n,r){return er(this,"p",Ll,t,e,n,r)}function Xn(t,e,n,r){return er(this,"v",Nl,t,e,n,r)}function Cl(t,e,n,r){return er(this,"n",xl,t,e,n,r)}function er(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Bo.get(l);return a===void 0&&(a=n(t,r,o,i,zo),Bo.set(l,a)),a}function Ll(t,e,n,r,o){return new NativeFunction(nn(t).add(e*tn).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Nl(t,e,n,r,o){return new NativeFunction(nn(t).add(e*tn).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function xl(t,e,n,r,o){return new NativeFunction(nn(t).add(e*tn).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return Xn.call(this,aa,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=El[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Xn.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=vl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Cl.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=Sl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Xn.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=wl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return rn.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=Al[t];if(e===void 0)throw new Error("Unsupported type: "+t);return rn.call(this,e,t,[])};E.prototype.setField=function(t){let e=Il[t];if(e===void 0)throw new Error("Unsupported type: "+t);return rn.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=Tl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return rn.call(this,e,"void",[t])};var zn=null;E.prototype.javaLangClass=function(){if(zn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);zn={handle:st(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return zn};var $n=null;E.prototype.javaLangObject=function(){if($n===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);$n={handle:st(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return $n};var Jn=null;E.prototype.javaLangReflectConstructor=function(){if(Jn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Jn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Jn};var Gn=null;E.prototype.javaLangReflectMethod=function(){if(Gn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Gn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Gn};var Hn=null;E.prototype.javaLangReflectField=function(){if(Hn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Hn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Hn};var Zn=null;E.prototype.javaLangReflectTypeVariable=function(){if(Zn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Zn={handle:st(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Zn};var qn=null;E.prototype.javaLangReflectWildcardType=function(){if(qn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);qn={handle:st(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return qn};var Wn=null;E.prototype.javaLangReflectGenericArrayType=function(){if(Wn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Wn={handle:st(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Wn};var Kn=null;E.prototype.javaLangReflectParameterizedType=function(){if(Kn===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Kn={handle:st(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Kn};var Qn=null;E.prototype.javaLangString=function(){if(Qn===null){let t=this.findClass("java/lang/String");try{Qn={handle:st(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Qn};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var $o=65542,gt=Process.pointerSize,tr=Process.getCurrentThreadId(),at=new Map,Ot=new Map;function Ze(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*gt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*gt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*gt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),at.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===tr;if(f||this.unlink(a),!p&&!f){let u=at.get(a);at.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(gt);return ke("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){ke("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();at.has(l)&&at.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(gt),c=o(e,a,$o);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ke("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle($o);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(gt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Ot.get(l);c===void 0?Ot.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Ot.get(l);a[1]===1?Ot.delete(l):a[1]--};function s(l){let a=Ot.get(l);return a===void 0?null:a[0]}i.call(this)}Ze.dispose=function(t){at.get(tr)===!0&&(at.delete(tr),t.detachCurrentThread())};var Ml=4,w=Process.pointerSize,{readU32:Ol,readPointer:Pl,writeU32:Rl,writePointer:jl}=NativePointer.prototype,Fl=1,Dl=8,Ul=16,ln=256,Vl=524288,Bl=2097152,si=1073741824,zl=524288,$l=134217728,Jo=1048576,Jl=2097152,Gl=268435456,Hl=268435456,Zl=0,pr=3,fr=5,wr=ptr(1).not(),ql=2147467263,Wl=4294963200,_n=17*w,Kl=18*w,ai=12,Ql=112,Yl=116,Xl=0,rr=56,Go=4,ec=8,tc=10,nc=12,rc=14,oc=28,ic=36,sc=0,ac=1,lc=2,cc=3,dc=4,uc=5,pc=6,fc=7,Ho=2147483648,hc=28,Ft=3*w,_c=3*w,mc=1,gc=1,li=we(Cc),yc=we(Bc),Pe=we($c),bt=we(Jc),bc=we(Gc),Ec=we(ed),Vt=we(Wc),ci=we(Kc),ye=we(Qc),Ir=we(Yc),vc=we(od),Sc=Process.arch==="ia32"?Jd:$d,he={exceptions:"propagate"},Pt={},or=null,ir=null,di=null,ve=null,Ar=[],cn=new Map,ui=[],sr=null,Zo=0,qo=!1,Wo=!1,Rt=null,wc=[],ar=null,on=null;function X(){return or===null&&(or=Ic()),or}function Ic(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],he)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],he)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ye()>=26?_=Sc(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],he),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,g){return _(h,g)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],he);this["art::ThreadList::SuspendAll"]=function(h,m,g){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],he);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],he);this["art::gc::Heap::GetInstances"]=function(h,m,g,v,k){_(h,m,g,0,v,k)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=an(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=rd(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=an(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=an(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=an(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],he)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],he);this["art::mirror::Object::Clone"]=function(h,m){let g=NULL;return _(h,m,g)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],he);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],he);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],he):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(w),p=Memory.alloc(Ml);if(ke("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ye(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(w).readPointer();o.artRuntime=h;let m=li(o),g=m.offset,v=g.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,Ir()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(g.heap).readPointer(),o.artThreadList=h.add(g.threadList).readPointer();let L=h.add(g.classLinker).readPointer(),P=zc(h,m).offset,D=L.add(P.quickResolutionTrampoline).readPointer(),M=L.add(P.quickImtConflictTrampoline).readPointer(),x=L.add(P.quickGenericJniTrampoline).readPointer(),S=L.add(P.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:L,quickResolutionTrampoline:D,quickImtConflictTrampoline:M,quickGenericJniTrampoline:x,quickToInterpreterBridgeTrampoline:S};let C=new Ze(o);o.artQuickGenericJniTrampoline=lr(x,C),o.artQuickToInterpreterBridge=lr(S,C),o.artQuickResolutionTrampoline=lr(D,C),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Fd(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Dd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ve=ad(o,C),zd(o);let R=null;Object.defineProperty(o,"jvmti",{get(){return R===null&&(R=[Ac(C,this.artRuntime)]),R[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],he),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],he),di=r?br:Er,o}function Ac(t,e){let n=null;return t.perform(()=>{let r=X().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(w);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Xt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Ye(a,t);let c=Memory.alloc(8);c.writeU64(en.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Tc(t,e){X().flavor==="art"&&t.getClassName(e)}function kc(t){return{offset:w===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Cc(t){let e=t.vm,n=t.artRuntime,r=w===4?200:384,o=r+100*w,i=ye(),s=ci(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=w)if(n.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||l?(f=[d-4*w],u=d-w):i>=30||s==="R"?(f=[d-3*w,d-4*w],u=d-w):i>=29?f=[d-2*w]:i>=27?f=[d-Ft-3*w]:f=[d-Ft-2*w];for(let _ of f){let h=_-w,m=h-w,g;l?g=m-9*w:i>=24?g=m-8*w:i>=23?g=m-7*w:g=m-4*w;let v={offset:{heap:g,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(pi(n,v)!==null){a=v;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=Ir()>=36e7;return a.offset.instrumentation=c?Pc(t):Nc(t),a.offset.jniIdsIndirection=Dc(t),a}var Lc={ia32:Ko,x64:Ko,arm:xc,arm64:Mc};function Nc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Xe(e,Lc[Process.arch],{limit:30})}function Ko(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function xc(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function Mc(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Oc={ia32:Qo,x64:Qo,arm:Rc,arm64:jc};function Pc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Xe(e,Oc[Process.arch],{limit:30})}function Qo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Rc(t){return null}function jc(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Fc={ia32:Yo,x64:Yo,arm:Uc,arm64:Vc};function Dc(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Xe(e,Fc[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Yo(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Uc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Vc(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Bc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${w}-${ye()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function zc(t,e){let n=pi(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function pi(t,e){if(ir!==null)return ir;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=w===4?100:200,l=s+100*w,a=ye(),c=null;for(let d=s;d!==l;d+=w)if(o.add(d).readPointer().equals(i)){let f;a>=30||ci()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let u=d+f*w,_;a>=23?_=u-2*w:_=u-3*w,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-w,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+w}};break}return c!==null&&(ir=c),c}function Tr(t){let n=null;return t.perform(r=>{let o=mn(t),i=Pe(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:w,artArrayEntrySize:i.size,artArrayMax:100},a=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},c=(f,u,_,h)=>{try{let m=a(f,u,h.artArrayLengthSize);if(m===null)return!1;let g=Math.min(m.length,h.artArrayMax);for(let v=0;v!==g;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;Ue(t,r,x=>{f=X()["art::JavaVMExt::DecodeGlobal"](t,x,p)});let u=ti(r.getFieldId(p,"name","Ljava/lang/String;")),_=ti(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,m=-1;for(let x=0;x!==256;x+=4)h===-1&&c(f,x,_,s)&&(h=x),m===-1&&c(f,x,u,s)&&(m=x);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let g=m!==h?h:0,v=m,k=-1,L=Or(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let x=0;x!==256;x+=4)k===-1&&c(f,x,L,l)&&(k=x);if(k===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let P=-1,M=a(f,k,l.artArrayLengthSize).length;for(let x=k;x!==256;x+=4)if(f.add(x).readU16()===M){P=x;break}if(P===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:k,sfields:g,copiedMethodsOffset:P}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),n}function $c(t){let e=X(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Or(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ye(),d=c<=21?8:w,p=Fl|Dl|Ul|ln,f=~(si|Gl|Jl)>>>0,u=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let k=i.add(v);if(u===null){let L=k.readPointer();L.compare(l)>=0&&L.compare(a)<0&&(u=v,h--)}_===null&&(k.readU32()&f)===p&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+w,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function mn(t){let e=ye();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Jc(t){let e=ye(),n;return t.perform(r=>{let o=gn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,p=null;for(let f=144;f!==256;f+=w)if(o.add(f).readPointer().equals(i)){l=f-6*w,d=f-4*w,p=f+2*w,e<=22&&(l-=w,s=l-w-9*8-3*4,a=f+6*w,d-=w,p-=w),c=f+9*w,e<=22&&(c+=2*w+4,w===8&&(c+=4)),e>=23&&(c+=w);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:p}}}),n}function Gc(){return ye()>=23?{offset:{topQuickFrame:0,link:w}}:{offset:{topQuickFrame:2*w,link:0}}}var Hc={ia32:Xo,x64:Xo,arm:Zc,arm64:qc};function lr(t,e){let n;return e.perform(r=>{let o=gn(r),i=Hc[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function Xo(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function Zc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function qc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function gn(t){return t.handle.add(w).readPointer()}function Wc(){return kr("ro.build.version.release")}function Kc(){return kr("ro.build.version.codename")}function Qc(){return parseInt(kr("ro.build.version.sdk"),10)}function Yc(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):ei()}catch{return ei()}}function ei(){return ye()*1e7}var cr=null,Xc=92;function kr(t){cr===null&&(cr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],he));let e=Memory.alloc(Xc);return cr(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ue(t,e,n){let r=Ec(t,e),o=gn(e).toString();if(Pt[o]=n,r(e.handle),Pt[o]!==void 0)throw delete Pt[o],new Error("Unable to perform state transition; please file a bug")}function ed(t,e){let n=new NativeCallback(td,"void",["pointer"]);return _i(t,e,n)}function td(t){let e=t.toString(),n=Pt[e];delete Pt[e],n(t)}function Cr(t){let e=X(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var hr=class{constructor(e){let n=Memory.alloc(4*w),r=n.add(w);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*w).writePointer(o),this.handle=n,this._onVisit=o}};function Lr(t){return X()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new hr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var _r=class{constructor(e){let n=Memory.alloc(4*w),r=n.add(w);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*w).writePointer(o),this.handle=n,this._onVisit=o}};function Nr(t){return new _r(t)}var nd={"include-inlined-frames":0,"skip-inlined-frames":1},mr=class{constructor(e,n,r,o=0,i=!0){let s=X(),l=512,a=3*w,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,nd[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*w).writePointer(p),this.handle=c,this._onVisitFrame=p;let f=c.add(w===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(w),this._curQuickFramePc=f.add(2*w),this._curOatQuickMethodHeader=f.add(3*w),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){X()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new dn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new fn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},dn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new fn;return X()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function rd(t){return function(e){let n=Memory.alloc(12);return vc(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function od(t){let e=NULL;switch(Process.arch){case"ia32":e=yt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=yt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=yt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=yt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],he)}var id={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},gr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function yt(t,e){sr===null&&(sr=Memory.alloc(Process.pageSize));let n=sr.add(Zo),r=Process.arch,o=gr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Zo+=t,r==="arm"?n.or(1):n}function sd(t,e){ld(e),fd(e)}function ad(t,e){let n=bt(e).offset,r=bc().offset,o=`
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
`,i=8,s=w,l=w,a=w,d=Memory.alloc(i+s+l+a),p=d.add(i),f=p.add(s),u=f.add(l),_=t.find(w===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function ld(t){Wo||(Wo=!0,cd(t),dd(),ud(),pd())}function cd(t){let e=X();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new pn(r);o.activate(t),ui.push(o)})}function dd(){let t=X(),e=ye(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ve.hooks.Interpreter.doCall)}function ud(){let t=X(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Pe(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ve.replacedMethods.synchronize(i,r,o)}})}function pd(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=X(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Pe(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ve.replacedMethods.synchronize(c,l,a)});return}}function fd(t){if(qo)return;if(qo=!0,!_d()){let{getOatQuickMethodHeaderImpl:i}=ve;if(i===null)return;try{Interceptor.replace(i,ve.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ye(),n=null,r=X();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ve.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ve.hooks.Gc.runFlip)}var hd={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:dr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:dr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:dr}],instrument:gd},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:ur},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:ur},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:ur}],instrument:yd}};function dr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,p;return l.mnemonic==="beq"?(d=c,p=a):(d=a,p=c),Xe(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function ur({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Xe(c,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function _d(){if(ye()<31)return!1;let t=hd[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=md})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of X().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function md(){return{}}var un=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function gd({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let p=["r0","r1","r2","r3"];a.putPushRegs(p),a.putCallAddressWithArguments(ve.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(p);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Ar.push(new un(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function yd({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ve.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,u=f.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Ar.push(new un(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function bd(t){return new di(t)}function Ed(t){return ve.replacedMethods.translate(t)}function xr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Rt===null&&(Rt=vd(t,r)),Rt.backtrace(r,n)}function vd(t,e){let n=X(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ve.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],he),s=new NativeFunction(o._destroy,"void",["pointer"],he),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=_i(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new yr(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var yr=class{constructor(e){this.handle=e}get id(){return Rt.getId(this.handle)}get frames(){return Rt.getFrames(this.handle)}};function Mr(){cn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),cn.clear();for(let t of ui.splice(0))t.deactivate();for(let t of Ar.splice(0))t.revert()}function Or(t){return fi(t,"art::jni::JniIdManager::DecodeMethodId")}function ti(t){return fi(t,"art::jni::JniIdManager::DecodeFieldId")}function fi(t,e){let n=X(),r=li(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==Zl){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Sd={ia32:wd,x64:Id,arm:Ad,arm64:Td};function wd(t,e,n,r,o){let i=bt(o).offset,s=Pe(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(p),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ve.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function Id(t,e,n,r,o){let i=bt(o).offset,s=Pe(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(p),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ve.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function Ad(t,e,n,r,o){let i=Pe(o).offset,s=e.and(wr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),p=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(p),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ve.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Td(t,e,n,{availableScratchRegs:r},o){let i=Pe(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ve.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var kd={ia32:ni,x64:ni,arm:Cd,arm64:Ld};function ni(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function Cd(t,e,n){let r=t.and(wr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Ld(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Nd={ia32:5,x64:16,arm:8,arm64:16},pn=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(wr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=gr[Process.arch],o=id[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),p=new Set(c),{read:f,written:u}=l.input.regsAccessed;for(let _ of[f,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,p.delete(m)}if(p.size===0)break;a=d,c=p}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){on===null&&(on=Vn(w===4?128:256));let e=Nd[Process.arch],n,r,o=1,i={};if(w===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=ql):Process.arch==="arm64"&&(n=8,s=Wl,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=on.allocateSlice(r,o),i}_destroyTrampoline(){on.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Sd[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=kd[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=gr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function xd(t){let e=X(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var br=class{constructor(e){let n=Or(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=ri(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Hl)!==0&&Md()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*w).readPointer(),this.originalMethod=ri(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=Pd(c,o);this.replacementMethodId=d,sn(d,{jniCode:e,accessFlags:(a&~(Bl|Vl|Jo)|ln|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=si|$l|Jo;(a&ln)===0&&(p|=zl),sn(c,{accessFlags:(a&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&sn(c,{quickCode:i.artQuickToInterpreterBridge},o),!xd(f)){let u=new pn(f);u.activate(o),this.interceptor=u}ve.replacedMethods.set(c,d),sd(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;sn(n,this.originalMethod,e),ve.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function Md(){return ye()<28}function ri(t,e){let r=Pe(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?Ol:Pl;return o[i]=a.call(l),o},{})}function sn(t,e,n){let o=Pe(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?Rl:jl).call(l,e[i])})}var Er=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,rr);let l=r.reduce((f,u)=>f+u.size,0);n&&l++;let a=(s.add(Go).readU32()|ln)>>>0,c=l,d=0,p=l;s.add(Go).writeU32(a),s.add(tc).writeU16(c),s.add(nc).writeU16(d),s.add(rc).writeU16(p),s.add(ic).writeU32(Od(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,rr)}resolveTarget(e,n,r,o){let i=r.handle.add(ai).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;n?l=s.add(Xl).readPointer():l=s;let a=l.toString(16),c=cn.get(a);if(c===void 0){let f=l.add(Yl),u=l.add(Ql),_=f.readPointer(),h=u.readS32(),m=h*w,g=Memory.alloc(2*m);Memory.copy(g,_,m),f.writePointer(g),c={classObject:l,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:g,shadowVtableCount:h,targetMethods:new Map},cn.set(a,c)}let d=this.methodId.toString(16),p=c.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,rr);let f=c.shadowVtableCount++;c.shadowVtable.add(f*w).writePointer(p),p.add(ec).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,p)}return p}};function Od(t){if(Process.arch!=="ia32")return Ho;let e=t.add(oc).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Ho;let n;switch(e[0]){case"V":n=sc;break;case"F":n=ac;break;case"D":n=lc;break;case"J":n=cc;break;case"Z":case"B":n=fc;break;case"C":n=pc;break;case"S":n=uc;break;default:n=dc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<hc|r}function Pd(t,e){let n=X();if(ye()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Pe(e).size)}function Pr(t,e,n){hi(t,e,fr,n)}function Rr(t,e){hi(t,e,pr)}function jr(t,e){let n=X();if(ye()<26)throw new Error("This API is only available on Android >= 8.0");Ue(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function hi(t,e,n,r){let o=X();if(ye()<24)throw new Error("This API is only available on Android >= 7.0");Ue(t,e,i=>{if(ye()<30){if(!o.isJdwpStarted()){let l=Rd(o);wc.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+w);switch(s.writeU32(n),n){case pr:break;case fr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(yc().offset.deoptimizationEnabled).readU8()||l(s)),n){case pr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case fr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var vr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=oi(),i=oi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Rd(t){let e=new vr;t["art::Dbg::SetJdwpAllowed"](1);let n=jd();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function jd(){let t=ye()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Ft+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Ft).writeU16(i),l}function oi(){ar===null&&(ar=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(ar(mc,gc,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Fd(t){let e=kc().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Dd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Ud={ia32:ii,x64:ii,arm:Vd,arm64:Bd};function _i(t,e,n){let r=X(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(_n).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Kl).readPointer();let c=Ud[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=bt(t).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+w),u.add(h+2*w));let m=65536,g=Memory.alloc(m);return Memory.patchCode(g,m,v=>{d=c(v,g,i,l,f,u,n)}),d._code=g,d._callback=n,d}function ii(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:P,end:D})=>h.compare(P)>=0&&h.compare(D)<0))continue;let g=h.toString(),v={begin:h},k=null,L=!1;do{if(h.equals(r)){L=!0;break}let P=Instruction.parse(h);k=P;let D=l[P.address.toString()];if(D!==void 0){delete l[D.begin.toString()],l[g]=D,D.begin=v.begin,v=null;break}let M=null;switch(P.mnemonic){case"jmp":M=ptr(P.operands[0].value),L=!0;break;case"je":case"jg":case"jle":case"jne":case"js":M=ptr(P.operands[0].value);break;case"ret":L=!0;break}M!==null&&(a.add(M.toString()),c.push(M),c.sort((x,S)=>x.compare(S))),h=P.next}while(!L);v!==null&&(v.end=k.address.add(k.size),l[g]=v)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,m)=>h.begin.compare(m.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),g=new X86Relocator(h.begin,f),v;for(;(v=g.readOne())!==0;){let k=g.input,{mnemonic:L}=k,P=k.address.toString();a.has(P)&&f.putLabel(P);let D=!0;switch(L){case"jmp":f.putJmpNearLabel(Ne(k.operands[0])),D=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(L,Ne(k.operands[0]),"no-hint"),D=!1;break;case"mov":{let[M,x]=k.operands;if(M.type==="mem"&&x.type==="imm"){let S=M.value,C=S.disp;if(C===o&&x.value.valueOf()===0){if(_=S.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),w===4)f.putAndRegU32("esp",4294967280);else{let R=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(R,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",R)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,D=!1}else i.has(C)&&S.base===_&&(D=!1)}break}case"call":{let M=k.operands[0];M.type==="mem"&&M.value.disp===_n&&(w===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,D=!1);break}}if(D?g.writeAll():g.skipOne(),v===m)break}g.dispose()}),f.dispose(),u||Fr(),new NativeFunction(e,"void",["pointer"],he)}function Vd(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let g=d.shift();if(Object.values(l).some(({begin:C,end:R})=>g.compare(C)>=0&&g.compare(R)<0))continue;let k=g.and(c),L=k.toString(),P=g.and(1),D={begin:k},M=null,x=!1,S=0;do{if(g.equals(r)){x=!0;break}let C=Instruction.parse(g),{mnemonic:R}=C;M=C;let U=g.and(c).toString(),J=l[U];if(J!==void 0){delete l[J.begin.toString()],l[L]=J,J.begin=D.begin,D=null;break}let G=S===0,B=null;switch(R){case"b":B=ptr(C.operands[0].value),x=G;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":B=ptr(C.operands[0].value);break;case"cbz":case"cbnz":B=ptr(C.operands[1].value);break;case"pop.w":G&&(x=C.operands.filter(Z=>Z.value==="pc").length===1);break}switch(R){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}B!==null&&(a.add(B.toString()),d.push(B.or(P)),d.sort((Z,fe)=>Z.compare(fe))),g=C.next}while(!x);D!==null&&(D.end=M.address.add(M.size),l[L]=D)}let p=Object.keys(l).map(g=>l[g]);p.sort((g,v)=>g.begin.compare(v.begin));let f=l[n.and(c).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return p.forEach(g=>{let v=new ThumbRelocator(g.begin,u),k=g.begin,L=g.end,P=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let M=v.input;k=M.address,P=M.size;let{mnemonic:x}=M,S=k.toString();a.has(S)&&u.putLabel(S);let C=!0;switch(x){case"b":u.putBLabel(Ne(M.operands[0])),C=!1;break;case"beq.w":u.putBCondLabelWide("eq",Ne(M.operands[0])),C=!1;break;case"bne.w":u.putBCondLabelWide("ne",Ne(M.operands[0])),C=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(x.substr(1),Ne(M.operands[0])),C=!1;break;case"cbz":{let R=M.operands;u.putCbzRegLabel(R[0].value,Ne(R[1])),C=!1;break}case"cbnz":{let R=M.operands;u.putCbnzRegLabel(R[0].value,Ne(R[1])),C=!1;break}case"str":case"str.w":{let R=M.operands[1].value,I=R.disp;if(I===o){h=R.base;let U=h!=="r4"?"r4":"r5",J=["r0","r1","r2","r3",U,"r9","r12","lr"];u.putPushRegs(J),u.putMrsRegReg(U,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",U),u.putPopRegs(J),_=!0,C=!1}else i.has(I)&&R.base===h&&(C=!1);break}case"ldr":{let[R,I]=M.operands;if(I.type==="mem"){let U=I.value;U.base[0]==="r"&&U.disp===_n&&(m=R.value)}break}case"blx":M.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,C=!1);break}C?v.writeAll():v.skipOne()}while(!k.add(P).equals(L));v.dispose()}),u.dispose(),_||Fr(),new NativeFunction(e.or(1),"void",["pointer"],he)}function Bd(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let g=c.shift();if(Object.values(l).some(({begin:M,end:x})=>g.compare(M)>=0&&g.compare(x)<0))continue;let k=g.toString(),L={begin:g},P=null,D=!1;do{if(g.equals(r)){D=!0;break}let M;try{M=Instruction.parse(g)}catch(C){if(g.readU32()===0){D=!0;break}else throw C}P=M;let x=l[M.address.toString()];if(x!==void 0){delete l[x.begin.toString()],l[k]=x,x.begin=L.begin,L=null;break}let S=null;switch(M.mnemonic){case"b":S=ptr(M.operands[0].value),D=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(M.operands[0].value);break;case"cbz":case"cbnz":S=ptr(M.operands[1].value);break;case"tbz":case"tbnz":S=ptr(M.operands[2].value);break;case"ret":D=!0;break}S!==null&&(a.add(S.toString()),c.push(S),c.sort((C,R)=>C.compare(R))),g=M.next}while(!D);L!==null&&(L.end=P.address.add(P.size),l[k]=L)}let d=Object.keys(l).map(g=>l[g]);d.sort((g,v)=>g.begin.compare(v.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(g=>{let v=g.end.sub(g.begin).toInt32(),k=new Arm64Relocator(g.begin,f),L;for(;(L=k.readOne())!==0;){let P=k.input,{mnemonic:D}=P,M=P.address.toString();a.has(M)&&f.putLabel(M);let x=!0;switch(D){case"b":f.putBLabel(Ne(P.operands[0])),x=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(D.substr(2),Ne(P.operands[0])),x=!1;break;case"cbz":{let S=P.operands;f.putCbzRegLabel(S[0].value,Ne(S[1])),x=!1;break}case"cbnz":{let S=P.operands;f.putCbnzRegLabel(S[0].value,Ne(S[1])),x=!1;break}case"tbz":{let S=P.operands;f.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),Ne(S[2])),x=!1;break}case"tbnz":{let S=P.operands;f.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),Ne(S[2])),x=!1;break}case"str":{let S=P.operands,C=S[0].value,R=S[1].value,I=R.disp;C==="xzr"&&I===o?(h=R.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,x=!1):i.has(I)&&R.base===h&&(x=!1);break}case"ldr":{let S=P.operands,C=S[1].value;C.base[0]==="x"&&C.disp===_n&&(m=S[0].value);break}case"blr":P.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,x=!1);break}if(x?k.writeAll():k.skipOne(),L===v)break}k.dispose()}),f.dispose(),_||Fr(),new NativeFunction(e,"void",["pointer"],he)}function Fr(){throw new Error("Unable to parse ART internals; please file a bug")}function zd(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ve.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ne(t){return ptr(t.value).toString()}function $d(t,e){return new NativeFunction(t,"pointer",e,he)}function Jd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),he);return function(){let r=Memory.alloc(w);return n(r,...arguments),r.readPointer()}}function an(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=yt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=yt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),he),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),he);return r.impl=t,r}}}var fn=class{constructor(){this.handle=Memory.alloc(Ft)}dispose(){let[e,n]=this._getData();n||X().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*w).readPointer(),n]}},Sr=class{$delete(){this.dispose(),X().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(w),this._storage=e.add(2*w),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){X().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Dt=class t extends Sr{static $new(){let e=new t(X().$new(_c));return e.init(),e}constructor(e){super(e,w)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(w);return e}},Gd=0,mi=w,gi=mi+4,Hd=-1,hn=class t{$delete(){this.dispose(),X().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Gd),this._numberOfReferences=e.add(mi)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},yi=Kd(gi),bi=yi+w,Zd=bi+w,Ut=class t extends hn{static $new(e,n){let r=new t(X().$new(Zd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(yi),this._currentScope=e.add(bi);let o=(64-w-4-4)/4;this._scopeLayout=jt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(bt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Hd),this.self=e,this.currentScope=jt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new jt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},jt=class t extends hn{static $new(e){let n=new t(X().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=gi,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},qd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function Dr(t,e){return(qd[Process.arch]||Wd)(t,e)}function Wd(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Kd(t){let e=t%w;return e!==0?t+w-e:t}var Qd=4,{pointerSize:W}=Process,Yd=256,Xd=65536,eu=131072,tu=33554432,nu=67108864,ru=134217728,lt={exceptions:"propagate"},wi=we(mu),ou=we(yu),iu=we(fu),Ur=null,Vr=!1,bn=new Map,Bt=new Map;function qe(){return Ur===null&&(Ur=su()),Ur}function su(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],lt);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],lt),d=0;this["Method::clear_code"]=function(p){c(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],lt);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],lt);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],lt)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},p=a.variables||{},f=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=c.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let g=d[h];typeof g=="function"?g.call(n,m.address):n[g[0]]=new NativeFunction(m.address,g[1],g[2],lt)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let m=_[h];m!==void 0?p[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(W),s=Memory.alloc(Qd);if(ke("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,p]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(f,d,p,lt)}return n.jvmti=au(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=cu(n)),n}function au(t){let e=new Ze(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Xt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Ye(r,e);let o=Memory.alloc(8);o.writeU64(en.canTagObjects);let i=n.addCapabilities(o);ke("getEnvJvmti::AddCapabilities",i)}),n}var lu={x64:du};function cu(t){let e=null,n=lu[Process.arch];if(n!==void 0){let o=new Ze(t).perform(i=>i.handle.readPointer().add(6*W).readPointer());e=Xe(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function du(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function Ii(t,e){}var Br=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Bt.get(s);l!==void 0&&(Bt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,bn.set(s,this),Ei(o)}revert(e){let{key:n}=this;bn.delete(n),Bt.set(n,this),Ei(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(W);return c.writePointer(this.method),this.resolved=c,c}};function Ei(t){Vr||(Vr=!0,Script.nextTick(uu,t))}function uu(t){let e=new Map(bn),n=new Map(Bt);bn.clear(),Bt.clear(),Vr=!1,t.perform(r=>{let o=qe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Ai(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:p,newMethod:f}=l;c===null?(l.originalMethod=ki(a),l.newMethod=hu(a,d,i),vi(l.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){_u(a);let p=a.oldMethod;p.oldMethod=d,vi(p,c,i),s=!0}})}),s&&pu(r.handle)})}function pu(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=qe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||Ai(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Ai(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=iu(),c=Memory.dup(o,i),d=Memory.alloc(W*25);d.writePointer(c);let p=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function fu(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=qe(),c=t.add(2*W),d=15*W,p=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=W){let g=p.add(m),v=g.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||l!==void 0&&v.equals(l)?g.writePointer(f):v.equals(e)?u=m:v.equals(n)?(_=m,g.writePointer(i)):v.equals(r)&&(h=m,g.writePointer(f))}return{execute:a,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function Ti(t){return new Br(t)}function vi(t,e,n){let{method:r,oldMethod:o}=t,i=qe();t.methodsArray.add(t.methodIndex*W).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*W).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Xd|eu)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*W),p=Memory.alloc(W);p.writePointer(i.doKlass),d.writePointer(p),d.add(W).writePointer(n),d.add(2*W).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function hu(t,e,n){let r=qe(),o=ki(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Yd|tu|nu|ru)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*W);s.writePointer(o.method),s.add(W).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function ki(t){let e=wi(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*W,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Si(i,o,r),l=Si(t,n,r);return s.oldMethod=l,s}function Si(t,e,n){let r=qe(),o=wi(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),p=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),g=ou(),v=h.add(g.methodsOffset).readPointer(),k=v.readS32(),L=v.add(W),P=e.add(o.constMethod.methodIdnumOffset).readU16(),D=t.add(o.method.vtableIndexOffset),M=D.readS32(),x=h.add(g.vtableOffset),S=h.add(g.oopMapCacheOffset).readPointer(),C=r.version>=10?h.add(g.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:L,methodsCount:k,methodIndex:P,vtableIndex:M,vtableIndexPtr:D,vtable:x,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:C,cache:m,oopMapCache:S}}function _u(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function mu(){let t=qe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*W,i=W,s=2*W,l=3*W,a=4*W,c=n==="method:early"?W:0,d=a+c,p=d+4,f=p+4+8,u=f+W,_=c!==0?a:u,h=o-2*W,m=o-W,g=8,v=g+W,k=v+W,L=n==="const-method"?W:0,P=k+L,D=P+14,M=2*W,x=3*W;return{getAdapterPointer:L!==0?function(C,R){return R.add(k)}:function(C,R){return C.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:g,stackmapDataOffset:v,sizeOffset:P,methodIdnumOffset:D},constantPool:{cacheOffset:M,instanceKlassOffset:x}}}var gu={x64:bu};function yu(){let{version:t,createNewDefaultVtableIndices:e}=qe(),n=gu[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Xe(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*W,s=r-17*W,l=r-o*W;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function bu(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Ci=X;try{Vt()}catch{Ci=qe}var zt=Ci;var Eu=`#include <json-glib/json-glib.h>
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
`,vu=/(.+)!([^/]+)\/?([isu]+)?/,Ve=null,Ni=null,ct=class t{static build(e,n){return Li(n),Ni(e,n,r=>new t(Ve.new(e,r,n)))}static enumerateMethods(e,n,r){Li(r);let o=e.match(vu);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let p;if(n.jvmti!==null){let f=Ve.enumerateMethodsJvm(i,s,Et(l),Et(a),Et(c),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ve.dealloc(f)}}else Ue(r.vm,r,f=>{let u=Ve.enumerateMethodsArt(i,s,Et(l),Et(a),Et(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;p=JSON.parse(u.readUtf8String()).map(m=>{let g=m.loader;return m.loader=g!==0?_(h,f,ptr(g)):null,m})}finally{Ve.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return Ve.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ve.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ve.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ve.dealloc(e)}}};function Li(t){Ve===null&&(Ve=Su(t),Ni=wu(Ve,t.vm))}function Su(t){let e=zt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),g=f;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(M=>{g=g.writePointer(M).add(r)});let v=f.add(s),{vm:k}=t;if(e.flavor==="art"){let M;if(n!==null)M=[0,0,0,0];else{let R=Tr(k).offset;M=[R.ifields,R.methods,R.sfields,R.copiedMethodsOffset]}let x=Pe(k),S=mn(k),C=v;[1,...M,x.size,x.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(R=>{C=C.writeUInt(R).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((R,I)=>{R===void 0&&(R=NULL),C=C.writePointer(R).add(r)})}let L=new CModule(Eu,{lock:d,models:p,java_api:f,art_api:v}),P={exceptions:"propagate"},D={exceptions:"propagate",scheduling:"exclusive"};return{handle:L,new:new NativeFunction(L.model_new,"pointer",["pointer","pointer","pointer"],P),has:new NativeFunction(L.model_has,"bool",["pointer","pointer"],D),find:new NativeFunction(L.model_find,"pointer",["pointer","pointer"],D),list:new NativeFunction(L.model_list,"pointer",["pointer"],D),enumerateMethodsArt:new NativeFunction(L.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],P),enumerateMethodsJvm:new NativeFunction(L.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],P),dealloc:new NativeFunction(L.dealloc,"void",["pointer"],D)}}function wu(t,e){let n=zt();if(n.flavor!=="art")return Iu;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Ue(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Iu(t,e,n){return n(NULL)}function Et(t){return t?1:0}var $t=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Jt=1,Jr=256,xi=65536,Au=305419896,Mi=32,Oi=12,Pi=8,Ri=8,ji=4,Fi=4,Di=12,Tu=0,ku=1,Cu=2,Lu=3,Nu=4,xu=5,Mu=6,Ou=4096,Pu=4097,Ru=4099,ju=8192,Fu=8193,Du=8194,Uu=8195,Vu=8196,Bu=8198,zu=24,$u=28,Ju=2,Gu=24,Ui=y.from([3,0,7,14,0]),zr="Ldalvik/annotation/Throws;",Hu=y.from([0]);function Zu(t){let e=new Gr,n=Object.assign({},t);return e.addClass(n),e.build()}var Gr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Ku(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,m=12,g=20,v=112;u+=v;let k=u,L=f.length*Fi;u+=L;let P=u,D=p.length*ji;u+=D;let M=u,x=s.length*Oi;u+=x;let S=u,C=o.length*Pi;u+=C;let R=u,I=i.length*Ri;u+=I;let U=u,J=n.length*Mi;u+=J;let G=u,B=c.map(A=>{let V=u;return A.offset=V,u+=4+A.items.length*4,V}),Z=n.reduce((A,V)=>(V.classData.constructorMethods.forEach(re=>{let[,K,se]=re;(K&Jr)===0&&se>=0&&(re.push(u),A.push({offset:u,superConstructor:se}),u+=Gu)}),A),[]);a.forEach(A=>{A.offset=u,u+=16+A.methods.length*8});let fe=r.map(A=>{u=$r(u,4);let V=u;return A.offset=V,u+=4+2*A.types.length,V}),oe=l.map(A=>{u=$r(u,4);let V=u;return A.offset=V,u+=4+2*A.types.length,V}),ie=[],le=f.map(A=>{let V=u,H=y.from(Re(A.length)),re=y.from(A,"utf8"),K=y.concat([H,re,Hu]);return ie.push(K),u+=K.length,V}),ce=Z.map(A=>{let V=u;return u+=Ui.length,V}),de=d.map(A=>{let V=Wu(A);return A.offset=u,u+=V.length,V}),me=n.map((A,V)=>{A.classData.offset=u;let H=qu(A);return u+=H.length,H}),je=0,rt=0;u=$r(u,4);let q=u,Ae=r.length+l.length,ze=4+(o.length>0?1:0)+2+c.length+Z.length+a.length+(Ae>0?1:0)+1+ce.length+d.length+n.length+1,We=4+ze*Di;u+=We;let $e=u-G,Ke=u,T=y.alloc(Ke);T.write(`dex
035`),T.writeUInt32LE(Ke,32),T.writeUInt32LE(v,36),T.writeUInt32LE(Au,40),T.writeUInt32LE(je,44),T.writeUInt32LE(rt,48),T.writeUInt32LE(q,52),T.writeUInt32LE(f.length,56),T.writeUInt32LE(k,60),T.writeUInt32LE(p.length,64),T.writeUInt32LE(P,68),T.writeUInt32LE(s.length,72),T.writeUInt32LE(M,76),T.writeUInt32LE(o.length,80),T.writeUInt32LE(o.length>0?S:0,84),T.writeUInt32LE(i.length,88),T.writeUInt32LE(R,92),T.writeUInt32LE(n.length,96),T.writeUInt32LE(U,100),T.writeUInt32LE($e,104),T.writeUInt32LE(G,108),le.forEach((A,V)=>{T.writeUInt32LE(A,k+V*Fi)}),p.forEach((A,V)=>{T.writeUInt32LE(A,P+V*ji)}),s.forEach((A,V)=>{let[H,re,K]=A,se=M+V*Oi;T.writeUInt32LE(H,se),T.writeUInt32LE(re,se+4),T.writeUInt32LE(K!==null?K.offset:0,se+8)}),o.forEach((A,V)=>{let[H,re,K]=A,se=S+V*Pi;T.writeUInt16LE(H,se),T.writeUInt16LE(re,se+2),T.writeUInt32LE(K,se+4)}),i.forEach((A,V)=>{let[H,re,K]=A,se=R+V*Ri;T.writeUInt16LE(H,se),T.writeUInt16LE(re,se+2),T.writeUInt32LE(K,se+4)}),n.forEach((A,V)=>{let{interfaces:H,annotationsDirectory:re}=A,K=H!==null?H.offset:0,se=re!==null?re.offset:0,ot=0,Te=U+V*Mi;T.writeUInt32LE(A.index,Te),T.writeUInt32LE(A.accessFlags,Te+4),T.writeUInt32LE(A.superClassIndex,Te+8),T.writeUInt32LE(K,Te+12),T.writeUInt32LE(A.sourceFileIndex,Te+16),T.writeUInt32LE(se,Te+20),T.writeUInt32LE(A.classData.offset,Te+24),T.writeUInt32LE(ot,Te+28)}),c.forEach((A,V)=>{let{items:H}=A,re=B[V];T.writeUInt32LE(H.length,re),H.forEach((K,se)=>{T.writeUInt32LE(K.offset,re+4+se*4)})}),Z.forEach((A,V)=>{let{offset:H,superConstructor:re}=A,K=1,se=1,ot=1,Te=0,It=4;T.writeUInt16LE(K,H),T.writeUInt16LE(se,H+2),T.writeUInt16LE(ot,H+4),T.writeUInt16LE(Te,H+6),T.writeUInt32LE(ce[V],H+8),T.writeUInt32LE(It,H+12),T.writeUInt16LE(4208,H+16),T.writeUInt16LE(re,H+18),T.writeUInt16LE(0,H+20),T.writeUInt16LE(14,H+22)}),a.forEach(A=>{let V=A.offset,H=0,re=0,K=A.methods.length,se=0;T.writeUInt32LE(H,V),T.writeUInt32LE(re,V+4),T.writeUInt32LE(K,V+8),T.writeUInt32LE(se,V+12),A.methods.forEach((ot,Te)=>{let It=V+16+Te*8,[ft,ht]=ot;T.writeUInt32LE(ft,It),T.writeUInt32LE(ht.offset,It+4)})}),r.forEach((A,V)=>{let H=fe[V];T.writeUInt32LE(A.types.length,H),A.types.forEach((re,K)=>{T.writeUInt16LE(re,H+4+K*2)})}),l.forEach((A,V)=>{let H=oe[V];T.writeUInt32LE(A.types.length,H),A.types.forEach((re,K)=>{T.writeUInt16LE(re,H+4+K*2)})}),ie.forEach((A,V)=>{A.copy(T,le[V])}),ce.forEach(A=>{Ui.copy(T,A)}),de.forEach((A,V)=>{A.copy(T,d[V].offset)}),me.forEach((A,V)=>{A.copy(T,n[V].classData.offset)}),T.writeUInt32LE(ze,q);let ge=[[Tu,1,_],[ku,f.length,k],[Cu,p.length,P],[Lu,s.length,M]];o.length>0&&ge.push([Nu,o.length,S]),ge.push([xu,i.length,R]),ge.push([Mu,n.length,U]),c.forEach((A,V)=>{ge.push([Ru,A.items.length,B[V]])}),Z.forEach(A=>{ge.push([Fu,1,A.offset])}),a.forEach(A=>{ge.push([Bu,1,A.offset])}),Ae>0&&ge.push([Pu,Ae,fe.concat(oe)[0]]),ge.push([Du,f.length,le[0]]),ce.forEach(A=>{ge.push([Uu,1,A])}),d.forEach(A=>{ge.push([Vu,1,A.offset])}),n.forEach(A=>{ge.push([ju,1,A.classData.offset])}),ge.push([Ou,1,q]),ge.forEach((A,V)=>{let[H,re,K]=A,se=q+4+V*Di;T.writeUInt16LE(H,se),T.writeUInt32LE(re,se+4),T.writeUInt32LE(K,se+8)});let pt=new Checksum("sha1");return pt.update(T.slice(m+g)),y.from(pt.getDigest()).copy(T,m),T.writeUInt32LE(np(T,m),h),T}};function qu(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(Re(e.length)).concat(Re(n.length)).concat(Re(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Re(s)).concat(Re(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Re(s)).concat(Re(l)).concat(Re(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Re(s)).concat(Re(l)).concat([0]),[])))}function Wu(t){let{thrownTypes:e}=t;return y.from([Ju].concat(Re(t.type)).concat([1]).concat(Re(t.value)).concat([$u,e.length]).concat(e.reduce((n,r)=>(n.push(zu,r),n),[])))}function Ku(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(I=>{let{name:U,superClass:J,sourceFileName:G}=I;e.add("this"),e.add(U),n.add(U),e.add(J),n.add(J),e.add(G),I.interfaces.forEach(B=>{e.add(B),n.add(B)}),I.fields.forEach(B=>{let[Z,fe]=B;e.add(Z),e.add(fe),n.add(fe),o.push([I.name,fe,Z])}),I.methods.some(([B])=>B==="<init>")||(I.methods.unshift(["<init>","V",[]]),l.add(U)),I.methods.forEach(B=>{let[Z,fe,oe,ie=[],le]=B;e.add(Z);let ce=c(fe,oe),de=null;if(ie.length>0){let me=ie.slice();me.sort(),de=me.join("|");let je=s[de];je===void 0&&(je={id:de,types:me},s[de]=je),e.add(zr),n.add(zr),ie.forEach(rt=>{e.add(rt),n.add(rt)}),e.add("value")}if(i.push([I.name,ce,Z,de,le]),Z==="<init>"){a.add(U+"|"+ce);let me=J+"|"+ce;l.has(U)&&!a.has(me)&&(i.push([J,ce,Z,null,0]),a.add(me))}})});function c(I,U){let J=[I].concat(U),G=J.join("|");if(r[G]!==void 0)return G;e.add(I),n.add(I),U.forEach(Z=>{e.add(Z),n.add(Z)});let B=J.map(tp).join("");return e.add(B),r[G]=[G,B,I,U],G}let d=Array.from(e);d.sort();let p=d.reduce((I,U,J)=>(I[U]=J,I),{}),f=Array.from(n).map(I=>p[I]);f.sort(Vi);let u=f.reduce((I,U,J)=>(I[d[U]]=J,I),{}),_=Object.keys(r).map(I=>r[I]);_.sort(Yu);let h={},m=_.map(I=>{let[,U,J,G]=I,B;if(G.length>0){let Z=G.join("|");B=h[Z],B===void 0&&(B={types:G.map(fe=>u[fe]),offset:-1},h[Z]=B)}else B=null;return[p[U],u[J],B]}),g=_.reduce((I,U,J)=>{let[G]=U;return I[G]=J,I},{}),v=Object.keys(h).map(I=>h[I]),k=o.map(I=>{let[U,J,G]=I;return[u[U],u[J],p[G]]});k.sort(Xu);let L=i.map(I=>{let[U,J,G,B,Z]=I;return[u[U],g[J],p[G],B,Z]});L.sort(ep);let P=Object.keys(s).map(I=>s[I]).map(I=>({id:I.id,type:u[zr],value:p.value,thrownTypes:I.types.map(U=>u[U]),offset:-1})),D=P.map(I=>({id:I.id,items:[I],offset:-1})),M=D.reduce((I,U,J)=>(I[U.id]=J,I),{}),x={},S=[],C=t.map(I=>{let U=u[I.name],J=Jt,G=u[I.superClass],B,Z=I.interfaces.map(q=>u[q]);if(Z.length>0){Z.sort(Vi);let q=Z.join("|");B=x[q],B===void 0&&(B={types:Z,offset:-1},x[q]=B)}else B=null;let fe=p[I.sourceFileName],oe=L.reduce((q,Ae,ze)=>{let[We,$e,Ke,T,ge]=Ae;return We===U&&q.push([ze,Ke,T,$e,ge]),q},[]),ie=null,le=oe.filter(([,,q])=>q!==null).map(([q,,Ae])=>[q,D[M[Ae]]]);le.length>0&&(ie={methods:le,offset:-1},S.push(ie));let ce=k.reduce((q,Ae,ze)=>{let[We]=Ae;return We===U&&q.push([ze>0?1:0,Jt]),q},[]),de=p["<init>"],me=oe.filter(([,q])=>q===de).map(([q,,,Ae])=>{if(l.has(I.name)){let ze=-1,We=L.length;for(let $e=0;$e!==We;$e++){let[Ke,T,ge]=L[$e];if(Ke===G&&ge===de&&T===Ae){ze=$e;break}}return[q,Jt|xi,ze]}else return[q,Jt|xi|Jr,-1]}),je=Qu(oe.filter(([,q])=>q!==de).map(([q,,,,Ae])=>[q,Ae|Jt|Jr]));return{index:U,accessFlags:J,superClassIndex:G,interfaces:B,sourceFileIndex:fe,annotationsDirectory:ie,classData:{instanceFields:ce,constructorMethods:me,virtualMethods:je,offset:-1}}}),R=Object.keys(x).map(I=>x[I]);return{classes:C,interfaces:R,fields:k,methods:L,protos:m,parameters:v,annotationDirectories:S,annotationSets:D,throwsAnnotations:P,types:f,strings:d}}function Qu(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Vi(t,e){return t-e}function Yu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Xu(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function ep(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function tp(t){let e=t[0];return e==="L"||e==="["?"L":t}function Re(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function $r(t,e){let n=t%e;return n===0?t:t+e-n}function np(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Bi=Zu;var rp=1,Hr=null,zi=null;function $i(t){Hr=t}function Zr(t,e,n){let r=vt(t);return r===null&&(t.indexOf("[")===0?r=qr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=ip(t,e,n))),Object.assign({className:t},r)}var Ji={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Be,toJni:Be,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Be,toJni:Be,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Be,toJni:Be,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Be,toJni:Be,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Be,toJni:Be,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Be,toJni:Be,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},op=new Set(Object.values(Ji).map(t=>t.name));function vt(t){let e=Ji[t];return e!==void 0?e:null}function ip(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=sp(n):o=ap(t,e,n),r[t]=o),o}function sp(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function ap(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:dt(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,p){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),p)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var lp=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=cp("["+e,n),t),{});function cp(t,e){let n=E.prototype,r=hp(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return fp(i,e)},fromJni(i,s,l){return up(i,o,s,l)},toJni(i,s){return pp(i,o,s)}}}function qr(t,e,n){let r=lp[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Zr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");op.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let m=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,p))}finally{p.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),f)}return u.$dispose=dp,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=n.use(o).$borrowClassHandle(p);try{let m=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let g=0;g!==u;g++){let v=i.toJni(d[g],p);try{p.setObjectArrayElement(m,g,v)}finally{i.type==="pointer"&&p.getObjectRefType(v)===rp&&p.deleteLocalRef(v)}p.throwIfExceptionPending()}return m}finally{h.unref(p)}}}}function dp(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function up(t,e,n,r){if(t.isNull())return null;let o=vt(e.typeName),i=n.getArrayLength(t);return new En(t,e,o,i,n,r)}function pp(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=vt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)a(d.add(p*l),c(t[p]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function fp(t,e){if(t===null)return!0;if(t instanceof En)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=vt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function En(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,zi)}zi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(En.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new En(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Hr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Hr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function dt(t){return"L"+t.replace(/\./g,"/")+";"}function hp(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Be(t){return t}var _p=4,{ensureClassInitialized:Gi,makeMethodMangler:Qi}=yn,mp=8,Qr=1,Ht=2,et=3,Wr=1,Yr=2,vn=1,Yi=2,Hi=Symbol("PENDING_USE"),Zi="/data/local/tmp",{getCurrentThreadId:wn,pointerSize:Gt}=Process,Ce={state:"empty",factories:[],loaders:null,Integer:null},te=null,_e=null,Xi=null,es=null,ts=null,ns=null,rs=null,qi=null,Kr=null,wt=new Map,nt=class t{static _initialize(e,n){te=e,_e=n,Xi=n.flavor==="art",n.flavor==="jvm"&&(Gi=Ii,Qi=Ti)}static _disposeAll(e){Ce.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=jp(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,to(i,e),i}constructor(){this.cacheDir=Zi,this.codeCacheDir=Zi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new $t(10,yp),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Ce.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Mr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Ce.state==="ready"&&this===Ce.factories[0]&&to(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=te.getEnv(),{_loader:s}=this,l=s!==null?Ep(e,s,i):bp(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Hi;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Hi),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=gp(),i=Object.create(ro.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Gi(r,a),i.$l=ct.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=te.getEnv();return e.$clone(n)}cast(e,n,r){let o=te.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,vn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,vn,r,!1);return i.$r=Script.bindWeak(i,te.makeHandleDestructor(e)),i}array(e,n){let r=te.getEnv(),o=vt(e);o!==null&&(e=o.name);let i=qr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=te.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:dt(l),sourceFileName:Dp(l),superClass:dt(c.$n),interfaces:a.map(S=>dt(S.$n)),fields:d,methods:p},u=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(C=>{let R=this.cast(C,o).getCanonicalName();u.push(this.use(R))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(S=>{let C=this._getType(_[S]);d.push([S,C.name])});let h={},m={};u.forEach(S=>{let C=S.$borrowClassHandle(n);r.push(C);let R=C.value;S.$ownMembers.filter(I=>S[I].overloads!==void 0).forEach(I=>{let U=S[I],J=U.overloads,G=J.map(B=>Wi(I,B.returnType,B.argumentTypes));h[I]=[U,G,R],J.forEach((B,Z)=>{let fe=G[Z];m[fe]=[B,R]})})});let g=e.methods||{},k=Object.keys(g).reduce((S,C)=>{let R=g[C],I=C==="$init"?"<init>":C;return R instanceof Array?S.push(...R.map(U=>[I,U])):S.push([I,R]),S},[]),L=[];k.forEach(([S,C])=>{let R=et,I,U,J=[],G;if(typeof C=="function"){let oe=h[S];if(oe!==void 0&&Array.isArray(oe)){let[ie,le,ce]=oe;if(le.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete m[le[0]];let de=ie.overloads[0];R=de.type,I=de.returnType,U=de.argumentTypes,G=C;let me=n.toReflectedMethod(ce,de.handle,0),je=s(n.handle,me,i.getGenericExceptionTypes);J=no(n,je).map(dt),n.deleteLocalRef(je),n.deleteLocalRef(me)}else I=this._getType("void"),U=[],G=C}else{if(C.isStatic&&(R=Ht),I=this._getType(C.returnType||"void"),U=(C.argumentTypes||[]).map(le=>this._getType(le)),G=C.implementation,typeof G!="function")throw new Error("Expected a function implementation for method: "+S);let oe=Wi(S,I,U),ie=m[oe];if(ie!==void 0){let[le,ce]=ie;delete m[oe],R=le.type,I=le.returnType,U=le.argumentTypes;let de=n.toReflectedMethod(ce,le.handle,0),me=s(n.handle,de,i.getGenericExceptionTypes);J=no(n,me).map(dt),n.deleteLocalRef(me),n.deleteLocalRef(de)}}let B=I.name,Z=U.map(oe=>oe.name),fe="("+Z.join("")+")"+B;p.push([S,B,Z,J,R===Ht?mp:0]),L.push([S,fe,R,I,U,G])});let P=Object.keys(m);if(P.length>0)throw new Error("Missing implementation for: "+P.join(", "));let D=Sn.fromBuffer(Bi(f),this);try{D.load()}finally{D.file.delete()}let M=this.use(e.name),x=k.length;if(x>0){let S=3*Gt,C=Memory.alloc(x*S),R=[],I=[];L.forEach(([G,B,Z,fe,oe,ie],le)=>{let ce=Memory.allocUtf8String(G),de=Memory.allocUtf8String(B),me=os(G,M,Z,fe,oe,ie);C.add(le*S).writePointer(ce),C.add(le*S+Gt).writePointer(de),C.add(le*S+2*Gt).writePointer(me),I.push(ce,de),R.push(me)});let U=M.$borrowClassHandle(n);r.push(U);let J=U.value;n.registerNatives(J,C,x),n.throwIfExceptionPending(),M.$nativeMethods=R}return M}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=te.getEnv(),{flavor:o}=_e;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=_e["art::gc::Heap::VisitObjects"]===void 0;if(i&&_e["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ue(te,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=_e,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((g,v,k,L)=>(k.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let p=Memory.alloc(8);p.writeS64(c);let f=Memory.alloc(_p),u=Memory.alloc(Gt);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),m=[];for(let g=0;g!==_;g++)m.push(h.add(g*Gt).readPointer());i.deallocate(h);try{for(let g of m){let v=this.cast(g,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(g=>{n.deleteLocalRef(g)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Ut.$new(r,te),l,a=i.$borrowClassHandle(n);try{let f=_e["art::JavaVMExt::DecodeGlobal"](_e.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(n)}let c=0,d=Dt.$new();_e["art::gc::Heap::GetInstances"](_e.artHeap,s,l,c,d);let p=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=_e["art::JavaVMExt::AddGlobalRef"],a=_e.vm,c,d=i.$borrowClassHandle(n);try{c=_e["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let p=Dr(c,f=>{s.push(l(a,r,f))});_e["art::gc::Heap::VisitObjects"](_e.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(_e.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return _e.addLocalReference=d,te.perform(p=>{i(this,p)}),"stop"},onError(a){},onComplete(){_e.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=yn,c=l.handle.add(a).readPointer(),d,p=o.$borrowClassHandle(l);try{d=_e.dvmDecodeIndirectRef(c,p.value)}finally{p.unref(l)}let f=d.toMatchPattern(),u=_e.dvmHeapSourceGetBase(),h=_e.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(m,g)=>{_e.dvmIsValidObject(m)&&te.perform(v=>{let k=v.handle.add(a).readPointer(),L,P=_e.addLocalReference(k,m);try{L=s.cast(P,o)}finally{v.deleteLocalRef(P)}if(r.onMatch(L)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Sn(e,null,this)}_getType(e,n=!0){return Zr(e,n,this)}};function gp(){return function(t,e,n,r){return ro.call(this,t,e,n,r)}}function ro(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,te.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,es)}es={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(ro.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=te.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=te.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:te.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=te.getEnv(),e=this.$s.$C;return new e(this.$h,Yi,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=te.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=vp(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return te.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=te.getEnv(),o=this.$borrowClassHandle(r);try{n=Sp(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new oo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=te.getEnv(),l=this.$borrowClassHandle(s);try{n=wp(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function oo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}oo.prototype.ref=function(){return this.refs++,this};oo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function yp(t,e){t.unref(e)}function bp(t){let e=t.replace(/\./g,"/");return function(n){let r=wn();ss(r);try{return n.findClass(e)}finally{as(r)}}}function Ep(t,e,n){return Kr===null&&(qi=n.vaMethod("pointer",["pointer"]),Kr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=wn();ss(i);try{let s=qi(r.handle,e.$h,Kr,o);return r.throwIfExceptionPending(),s}finally{as(i),r.deleteLocalRef(o)}}}function vp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Sp(t,e,n){let{$n:r,$f:o}=e,i=Fp(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let g,v,k=n.getObjectArrayElement(_,m);try{g=n.fromReflectedMethod(k),v=a(n.handle,k,l.getGenericParameterTypes)}finally{n.deleteLocalRef(k)}let L;try{L=no(n,v).map(P=>o._getType(P))}finally{n.deleteLocalRef(v)}d.push(St(i,e,Qr,g,f,L,n)),p.push(St(i,e,et,g,u,L,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let g=n.javaLangObject(),v=n.getMethodId(g,"<init>","()V");d.push(St(i,e,Qr,v,f,[],n)),p.push(St(i,e,et,v,u,[],n))}}finally{n.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:Xr(d),initOnly:Xr(p)}}function wp(t,e,n,r,o){return e.startsWith("m")?Ip(t,e,n,r,o):Op(t,e,n,r,o)}function Ip(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?Ht:et,_=ptr(f.substr(1)),h,m=[],g=o.toReflectedMethod(n,_,u===Ht?1:0);try{let v=!!c(o.handle,g,l.isVarArgs),k=a(o.handle,g,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(k))}finally{o.deleteLocalRef(k)}let L=a(o.handle,g,l.getParameterTypes);try{let P=o.getArrayLength(L);for(let D=0;D!==P;D++){let M=o.getObjectArrayElement(L,D),x;try{x=v&&D===P-1?o.getArrayTypeName(M):o.getTypeName(M)}finally{o.deleteLocalRef(M)}let S=i._getType(x);m.push(S)}}finally{o.deleteLocalRef(L)}}catch{return null}finally{o.deleteLocalRef(g)}return St(t,r,u,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Np(d);let p=Xr(d);return function(f){return p}}function Xr(t){let e=Ap();return Object.setPrototypeOf(e,ts),e._o=t,e}function Ap(){let t=function(){return t.invoke(this,arguments)};return t}ts=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}eo(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return ut(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return ut(this),this._o[0].implementation},set(t){ut(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return ut(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return ut(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return ut(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return ut(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===et&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;eo(this.methodName,this.overloads,"argument types do not match any of:")}}});function Wi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function ut(t){let e=t._o;e.length>1&&eo(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function eo(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function St(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=te.getEnv());let d,p;return n===et?(d=s.vaMethod(a,c,l),p=s.nonvirtualVaMethod(a,c,l)):n===Ht?(d=s.staticVaMethod(a,c,l),p=d):(d=s.constructor(c,l),p=d),Tp([t,e,n,r,o,i,d,p])}function Tp(t){let e=kp();return Object.setPrototypeOf(e,ns),e._p=t,e}function kp(){let t=function(){return t.invoke(this,arguments)};return t}ns=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Qr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(te),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,p=os(i,s,l,c,d,t,this),f=Qi(a);p._m=f,this._r=p,f.replace(p,l===et,d,te,_e),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return St(...e,null,t)}},invoke:{value(t,e){let n=te.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===et,c=e.length,d=2+c;n.pushLocalFrame(d);let p=null;try{let f;a?f=t.$getHandle():(p=t.$borrowClassHandle(n),f=p.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,_e),Xi&&l._c.has(wn())&&(_=Yi));let h=[n.handle,f,u];for(let v=0;v!==c;v++)h.push(s[v].toJni(e[v],n));let m;_===vn?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let g=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(g,n,!0)}finally{p!==null&&p.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function os(t,e,n,r,o,i,s=null){let l=new Set,a=Cp([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function Cp(t){return function(){return Lp(arguments,t)}}function Lp(t,e){let n=new E(t[0],te),[r,o,i,s,l,a,c,d]=e,p=[],f;if(i===et){let h=o.$C;f=new h(t[1],vn,n,!1)}else f=o;let u=wn();n.pushLocalFrame(3);let _=!0;te.link(u,n);try{d.add(u);let h;c===null||!wt.has(u)?h=a:h=c;let m=[],g=t.length-2;for(let L=0;L!==g;L++){let D=l[L].fromJni(t[2+L],n,!1);m.push(D),p.push(D)}let v=h.apply(f,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let k=s.toJni(v,n);return s.type==="pointer"&&(k=n.popLocalFrame(k),_=!1,p.push(v)),k}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{te.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function Np(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(xp([e,n]))}function xp(t){let e=Mp();return Object.setPrototypeOf(e,rs),e._p=t,e}function Mp(){return function(){return this}}rs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function Op(t,e,n,r,o){let i=e[2]==="s"?Wr:Yr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Wr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let p,f,u=d.type;return i===Wr?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),Pp([i,d,s,p,f])}function Pp(t){return function(e){return new is([e].concat(t))}}function is(t){this._p=t}Object.defineProperties(is.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=te.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Yr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=te.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===Yr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Sn=class t{static fromBuffer(e,n){let r=Ki(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Rp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),te.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Ki(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Ki(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Rp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function jp(){switch(Ce.state){case"empty":{Ce.state="pending";let t=Ce.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Ce.loaders=e.$new(),Ce.Integer=n;let r=t.loader;return r!==null&&to(t,r),Ce.state="ready",Ce}case"pending":do Thread.sleep(.05);while(Ce.state==="pending");return Ce;case"ready":return Ce}}function to(t,e){let{factories:n,loaders:r,Integer:o}=Ce,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function ss(t){let e=wt.get(t);e===void 0&&(e=0),e++,wt.set(t,e)}function as(t){let e=wt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?wt.delete(t):wt.set(t,e)}function Fp(t){return t.slice(t.lastIndexOf(".")+1)}function no(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Dp(t){let e=t.split(".");return e[e.length-1]+".java"}var Up=4,ls=Process.pointerSize,io=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=nt,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=zt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Ze(e);return this.vm=n,$i(n),nt._initialize(n,e),this.classFactory=new nt,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{nt._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Ze.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Vt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ke("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Up),l=Memory.alloc(ls);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let p=0;p!==a;p++)d.push(c.add(p*ls).readPointer());o.deallocate(c);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ue(n,o,l=>{let a=Lr(c=>{let d=i(s,l,c);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ue(r,i,p=>{let f=Nr(u=>(a.push(c(d,p,u)),!0));Cr(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(p=>{let f=n.cast(p,l);e.onMatch(f)})}finally{a.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),p=a*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let g=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(g)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return ct.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&cs(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){cs(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,ds(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];c.implementation=function(...d){let p=c.call(this,...d);return!i&&s==="early"&&(i=!0,ds(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return xr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Rr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return jr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Pr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function cs(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function ds(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var so=new io;Script.bindWeak(so,()=>{so._dispose()});var ae=so;var Vp="[LINGFANS_ACTIVITYVIEW_HOOK] profile=A9_F510C",Zt="A9_F510C",In=["com.zzh.launcher50s.alpha"],An=["com.zzh.superlingfans"],Bp="LegacyActivityView",zp="ActivityViewVirtualDisplay",us=1e3,$p="android",Jp=64,Gp=1024,uo="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__",po="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__",fo="debug.lf.av_hook_state",ms="debug.lf.av_hook_pid",gs="debug.lf.av_hook_version",ho="debug.lf.av_hook_methods",ys="debug.lf.av_hook_profile",bs="installed",Hp="debug.lf.floating_av_enabled",Zp="debug.lf.floating_av_displays",qp="debug.lf.floating_av_targets",qt="opensource-activityview_permission_a9_f510c_hook@5bed98c82f61f58d",ao=null;function F(t){console.log(`${Vp} ${t}`);try{ao===null&&(ao=ae.use("android.util.Log")),ao.i("LINGFANS_AV_PERMISSION",`[A9_F510C] ${t}`)}catch{}}function Wp(t){if(t===null)return!1;for(let e=0;e<t.length;e+=1)if(In.indexOf(String(t[e]))>=0)return!0;return!1}function Kp(t){return t==null?!1:In.indexOf(String(t))>=0}function Qp(t){return t!==null&&t.some(e=>An.indexOf(String(e))>=0)}function Yp(t){return t!=null&&An.indexOf(String(t))>=0}function ps(t){if(t==null)return"";try{return String(t.getClass().getName())}catch{return""}}function fs(t){return String(t)===Bp}function Xp(t){return String(t).startsWith(zp)}function ef(t){let e=globalThis;if(e[uo]===qt&&e.__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__===Zt)return!0;try{return String(t.get(fo,""))===bs&&String(t.get(ms,""))===String(Process.id)&&String(t.get(gs,""))===qt&&String(t.get(ys,""))===Zt}catch(n){return F(`hook_marker_read_failed error=${n}`),!1}}function lo(t){if(co()){let e=[];return(t.has("d")||t.has("a9_display_createVirtualDisplayInternal"))&&e.push("d"),(t.has("bd")||t.has("a9_display_handleBinderDiedLocked"))&&e.push("bd"),(t.has("vbd")||t.has("a9_display_virtualDisplayDevice_binderDied"))&&e.push("vbd"),(t.has("a")||t.has("a9_am_isCallerAllowedToLaunchOnDisplay"))&&e.push("a"),(t.has("w")||t.has("a9_wm_isCallerAllowedToLaunchOnDisplay"))&&e.push("w"),(t.has("i")||t.has("a9_input_createInputForwarder"))&&e.push("i"),(t.has("ip")||t.has("a9_input_checkInjectEventsPermission"))&&e.push("ip"),(t.has("c")||t.has("a9_activity_display_capability"))&&e.push("c"),(t.has("t")||t.has("a9_task_display_capability"))&&e.push("t"),t.has("tr")&&e.push("tr"),`a9:${e.join(",")}`}return Array.from(t).sort().join(",")}function hs(t,e){let n=globalThis;n[uo]=qt,n.__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__=Zt;let r=lo(e);n[po]=r;try{t.set(fo,bs),t.set(ms,String(Process.id)),t.set(gs,qt),t.set(ho,r),t.set(ys,Zt)}catch(o){F(`hook_mark_write_failed error=${o}`)}}function tf(t){let n=globalThis[po];if(typeof n!="string")try{n=String(t.get(ho,""))}catch{n=""}let r=new Set;return typeof n!="string"||n.split(",").forEach(o=>{let i=o.trim(),s=i.indexOf(":");s>=0&&s+1<i.length&&(i=i.substring(s+1)),i.length>0&&r.add(i)}),r}function nf(){let e=String(ae.androidVersion||"").split(".")[0],n=Number(e);return Number.isFinite(n)?n:-1}function co(){return nf()===9}function rf(t){try{let e=t;if(e.className!==void 0)return String(e.className);if(e.name!==void 0)return String(e.name)}catch{}return String(t)}function of(t){let e=t.indexOf("android.content.pm.ActivityInfo");if(e<0)return null;let n=[];for(let r=0;r<e;r+=1)t[r]==="int"&&n.push(r);return n.length<3?null:{callingPidIndex:n[0],callingUidIndex:n[1],launchDisplayIdIndex:n[2]}}function _s(t){return(t.has("d")||t.has("a9_display_createVirtualDisplayInternal"))&&(t.has("bd")||t.has("a9_display_handleBinderDiedLocked"))&&(t.has("vbd")||t.has("a9_display_virtualDisplayDevice_binderDied"))&&(t.has("a")||t.has("w")||t.has("a9_am_isCallerAllowedToLaunchOnDisplay")||t.has("a9_wm_isCallerAllowedToLaunchOnDisplay"))&&(t.has("i")||t.has("a9_input_createInputForwarder"))&&(t.has("ip")||t.has("a9_input_checkInjectEventsPermission"))&&t.has("tr")}function sf(){let t=ae.use("android.os.Binder"),e=ae.use("android.app.AppGlobals"),n=ae.use("android.os.SystemProperties"),o=ae.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").class.getDeclaredField("mUniqueIndex");if(o.setAccessible(!0),ef(n)){let b=tf(n);if(co()&&!_s(b))throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(b).sort().join(",")}`);hs(n,b),F("hooks_already_installed");return}let i=e.getPackageManager(),s=Process.getModuleByName("libinputflinger.so").getExportByName("_ZN7android10mainDeviceE"),l=s.readS32(),a=ae.use("com.android.server.input.InputForwarder"),c=a.forwardEvent.overload("android.view.InputEvent"),d=a.class.getDeclaredField("mDisplayId");if(d.setAccessible(!0),String(d.getType().getName())!=="int")throw new Error("InputForwarder.mDisplayId is not int");let p=ae.use("android.hardware.display.DisplayManagerGlobal"),f=p.getDisplayInfo.overload("int"),u=p.getInstance(),_=ae.use("android.view.DisplayInfo"),h=_.class.getField("name"),m=_.class.getField("ownerUid"),g=ae.use("android.view.MotionEvent"),v=ae.use("android.view.MotionEvent$PointerProperties"),k=ae.use("android.view.MotionEvent$PointerCoords");v.$new.overload(),k.$new.overload();let L=g.obtain.overload("long","long","int","int","[Landroid.view.MotionEvent$PointerProperties;","[Landroid.view.MotionEvent$PointerCoords;","int","int","float","float","int","int","int","int"),P=g.addBatch.overload("long","[Landroid.view.MotionEvent$PointerCoords;","int");for(let b of["getPointerCount","getHistorySize","getAction","getDownTime","getEventTime","getMetaState","getButtonState","getXPrecision","getYPrecision","getEdgeFlags","getSource","getFlags","getActionButton","recycle"])g[b].overload();g.getPointerProperties.overload("int","android.view.MotionEvent$PointerProperties"),g.getPointerCoords.overload("int","android.view.MotionEvent$PointerCoords"),g.getHistoricalPointerCoords.overload("int","int","android.view.MotionEvent$PointerCoords"),g.getHistoricalEventTime.overload("int"),g.setAction.overload("int"),g.setActionButton.overload("int");let D=!0,M=16,x=256,S=0,C=null,R=null,I=[],U=[];function J(b){if(!(S===b&&C!==null&&R!==null)){I=[],U=[];for(let O=0;O<b;O+=1)I.push(v.$new()),U.push(k.$new());C=ae.array("android.view.MotionEvent$PointerProperties",I),R=ae.array("android.view.MotionEvent$PointerCoords",U),S=b}}let G=new Set,B=new Map,Z=new Set,fe=new Map,oe=new Set,ie=new Set,le=[],ce=new Map;function de(){n.set(Zp,Array.from(ie).sort((b,O)=>b-O).join(","))}function me(){n.set(qp,Array.from(ce.entries()).filter(([,b])=>ie.has(b)).map(([b,O])=>`${b}=${O}`).join(","))}function je(b){if(b==null)return null;try{return b.asBinder!==void 0?b.asBinder():b}catch{return null}}function rt(b,O){try{let j=je(O);return b==null||j===null?null:b.mVirtualDisplayDevices.value.get(j)}catch{return null}}function q(b){try{return b==null?-1:Number(o.getInt(b))}catch{return-1}}function Ae(b){let O=new Set;try{let j=b.mVirtualDisplayDevices.value,Q=Number(j.size());for(let ne=0;ne<Q;ne+=1){let ee=q(j.valueAt(ne));ee>=0&&O.add(ee)}}catch(j){F(`floating_display_device_snapshot_failed error=${j}`)}return O}function ze(b,O){try{let j=b.mVirtualDisplayDevices.value,Q=Number(j.size()),ne=[];for(let ee=0;ee<Q;ee+=1){let Ge=j.valueAt(ee),Tt=q(Ge);Tt>=0&&!O.has(Tt)&&ne.push(Ge)}if(ne.length===1)return ne[0];F(`floating_display_device_create_delta_invalid count=${ne.length}`)}catch(j){F(`floating_display_device_create_delta_failed error=${j}`)}return null}function We(b,O){let j=q(b);if(j<0||O<=0){F(`floating_display_device_track_skipped displayId=${O} uniqueIndex=${j}`);return}le.push({deviceUniqueIndex:j,displayId:O}),F(`floating_display_device_tracked displayId=${O} uniqueIndex=${j}`)}function $e(b,O){let j=le.findIndex(ee=>ee.deviceUniqueIndex===b);if(j<0){F(`floating_display_cleanup_miss reason=${O} uniqueIndex=${b} tracked=${le.map(ee=>`${ee.displayId}:${ee.deviceUniqueIndex}`).join("|")||"none"}`);return}let ne=le.splice(j,1)[0].displayId;F(`floating_display_device_matched reason=${O} displayId=${ne} uniqueIndex=${b}`),ie.delete(ne);for(let[ee,Ge]of ce.entries())Ge===ne&&(ce.delete(ee),F(`managed_target_unbound package=${ee} displayId=${ne}`));de(),me(),F(`untrack_floating_display reason=${O} displayId=${ne}`)}function Ke(b,O){$e(q(b),O)}function T(){for(let b=0;b<In.length;b+=1){let O=In[b];try{let j=i.getPackageUid(O,0,0);j>=0&&(G.add(j),B.set(j,!0))}catch(j){F(`launcher_uid_resolve_failed package=${O} error=${j}`)}}for(let b=0;b<An.length;b+=1){let O=An[b];try{let j=i.getPackageUid(O,0,0);j>=0&&(Z.add(j),fe.set(j,!0))}catch(j){F(`floating_host_uid_resolve_failed package=${O} error=${j}`)}}}function ge(b){try{let O=i.getPackagesForUid(b);if(O===null)return null;let j=[];for(let Q=0;Q<O.length;Q+=1)j.push(String(O[Q]));return j}catch(O){return F(`packagesForUid_failed uid=${b} error=${O}`),null}}function pt(b){if(G.has(b))return!0;let O=B.get(b);if(O!==void 0)return O;let j=Wp(ge(b));return B.set(b,j),j&&G.add(b),j}function A(b){if(Z.has(b))return!0;let O=fe.get(b);if(O!==void 0)return O;let j=Qp(ge(b));return fe.set(b,j),j&&Z.add(b),j}let V=500,H=!1,re=0;function K(){let b=Date.now();return b-re<V||(re=b,H=String(n.get(Hp,"0"))==="1"),H}function se(b,O){try{if(b==null)return;let j=Number(b),Q=Number.isFinite(j)?j:Number(b.getDisplay().getDisplayId());Q>0&&!oe.has(Q)&&(oe.add(Q),F(`track_legacy_display reason=${O} displayId=${Q}`))}catch(j){F(`track_legacy_display_failed reason=${O} class=${ps(b)} error=${j}`)}}function ot(b,O){try{if(b==null)return;let j=Number(b),Q=Number.isFinite(j)?j:Number(b.getDisplay().getDisplayId());Q>0&&!ie.has(Q)&&(ie.add(Q),de(),F(`track_floating_display reason=${O} displayId=${Q}`))}catch(j){F(`track_floating_display_failed reason=${O} class=${ps(b)} error=${j}`)}}function Te(b){return b>0&&oe.has(b)}function It(b){try{return Number(b.getDisplayId())}catch{return-1}}function ft(b,O){return pt(O)&&Te(b)}function ht(b,O){return K()&&A(O)&&b>0&&ie.has(b)}function Es(b){for(let O of ge(b)||[]){let j=ce.get(O);if(j!==void 0&&ie.has(j))return j}return-1}function _o(b,O){return K()&&b>0&&Es(O)===b}function mo(b,O){return b.length===0||!oe.has(O)&&!ie.has(O)?!1:ce.get(b)===O}function vs(b,O,j){if(b===null||!ft(O,j)&&!ht(O,j))return;let Q=String(b.packageName.value);if(Q.length===0)return;let ne=ce.get(Q);ce.set(Q,O),me(),ne!==O&&F(`managed_target_bound package=${Q} displayId=${O}`)}function Ss(b){if(!b.has("a9_activity_display_capability"))try{let j=ae.use("com.android.server.am.ActivityRecord").canBeLaunchedOnDisplay.overload("int");j.implementation=function(Q){if(j.call(this,Q))return!0;let ne=Number(Q);if(!oe.has(ne)&&!ie.has(ne))return!1;try{let ee=String(this.packageName.value);if(mo(ee,ne))return F(`allow_managed_activity_on_display package=${ee} displayId=${ne}`),!0}catch(ee){F(`managed_activity_display_capability_failed error=${ee}`)}return!1},b.add("a9_activity_display_capability"),F("hook_installed api=android9 method=ActivityRecord.canBeLaunchedOnDisplay")}catch(O){F(`android9_activity_display_capability_unavailable error=${O}`)}}function ws(b){if(!b.has("a9_task_display_capability"))try{let j=ae.use("com.android.server.am.TaskRecord").canBeLaunchedOnDisplay.overload("int");j.implementation=function(Q){if(j.call(this,Q))return!0;let ne=Number(Q);if(!oe.has(ne)&&!ie.has(ne))return!1;try{let ee="",Ge=this.getTopActivity();if(Ge!==null?ee=String(Ge.packageName.value):this.realActivity.value!==null&&(ee=String(this.realActivity.value.getPackageName())),mo(ee,ne))return F(`allow_managed_task_on_display package=${ee} displayId=${ne}`),!0}catch(ee){F(`managed_task_display_capability_failed error=${ee}`)}return!1},b.add("a9_task_display_capability"),F("hook_installed api=android9 method=TaskRecord.canBeLaunchedOnDisplay")}catch(O){F(`android9_task_display_capability_unavailable error=${O}`)}}function Is(b){let O=b.size,j,Q,ne,ee;try{j=ae.use("com.android.server.display.DisplayManagerService")}catch(z){F(`android9_display_service_unavailable error=${z}`)}try{Q=ae.use("com.android.server.am.ActivityStackSupervisor")}catch(z){F(`android9_activity_stack_supervisor_unavailable error=${z}`)}try{ne=ae.use("com.android.server.wm.ActivityTaskSupervisor")}catch(z){F(`android9_activity_task_supervisor_unavailable error=${z}`)}try{ee=ae.use("com.android.server.input.InputManagerService")}catch(z){F(`android9_input_service_unavailable error=${z}`)}if(j!==void 0)try{let z=j.createVirtualDisplayInternal.overload("android.hardware.display.IVirtualDisplayCallback","android.media.projection.IMediaProjection","int","java.lang.String","java.lang.String","int","int","int","android.view.Surface","int","java.lang.String");z.implementation=function(Ie,xe,Wt,Fe,Me,kt,Oe,Ct,Lt,Je,So){let As=Kp(Fe)&&fs(Me),Kt=K()&&Yp(Fe)&&Xp(Me);if(As||Kt){let wo=Kt?this.mVirtualDisplayAdapter.value:null,Ts=Kt?Ae(wo):new Set,kn=Je|Jp|Gp;kn!==Je&&F(`patch_a9_create_virtual_display package=${Fe} name=${Me} flags=${Je} patchedFlags=${kn}`);let Qt=z.call(this,Ie,xe,us,$p,Me,kt,Oe,Ct,Lt,kn,So);return Kt?(ot(Qt,"a9_createVirtualDisplayInternal"),We(ze(wo,Ts),Number(Qt))):se(Qt,"a9_createVirtualDisplayInternal"),Number(Qt)}return Number(z.call(this,Ie,xe,Wt,Fe,Me,kt,Oe,Ct,Lt,Je,So))},b.add("a9_display_createVirtualDisplayInternal"),F("hook_installed api=android9 method=createVirtualDisplayInternal");let Y=ae.use("com.android.server.display.VirtualDisplayAdapter"),$=Y.releaseVirtualDisplayLocked.overload("android.os.IBinder");$.implementation=function(Ie){let xe=$.call(this,Ie);return Ke(xe,"releaseVirtualDisplayLocked"),xe},b.add("a9_display_releaseVirtualDisplayLocked"),F("hook_installed api=android9 method=VirtualDisplayAdapter.releaseVirtualDisplayLocked");let ue=Y.handleBinderDiedLocked.overload("android.os.IBinder");ue.implementation=function(Ie){let xe=rt(this,Ie);try{ue.call(this,Ie)}finally{Ke(xe,"handleBinderDiedLocked")}},b.add("a9_display_handleBinderDiedLocked"),F("hook_installed api=android9 method=VirtualDisplayAdapter.handleBinderDiedLocked");let be=ae.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").binderDied.overload();be.implementation=function(){let Ie=q(this);try{be.call(this)}finally{$e(Ie,"VirtualDisplayDevice.binderDied")}},b.add("a9_display_virtualDisplayDevice_binderDied"),F("hook_installed api=android9 method=VirtualDisplayDevice.binderDied")}catch(z){F(`android9_createVirtualDisplayInternal_hook_unavailable error=${z}`)}if(Q!==void 0)try{let z=Q.isCallerAllowedToLaunchOnDisplay.overload("int","int","int","android.content.pm.ActivityInfo");z.implementation=function(Y,$,ue,pe){return vs(pe,ue,$),z.call(this,Y,$,ue,pe)?!0:ft(ue,$)||ht(ue,$)||_o(ue,$)?(F(`allow_a9_am_activity_start displayId=${ue} uid=${$}`),!0):!1},b.add("a9_am_isCallerAllowedToLaunchOnDisplay"),F("hook_installed api=android9 method=isCallerAllowedToLaunchOnDisplay"),F("android9_am_signature_installed signature=int,int,int,android.content.pm.ActivityInfo")}catch(z){F(`android9_isCallerAllowedToLaunchOnDisplay_hook_unavailable error=${z}`)}try{let z=ae.use("com.android.server.am.ActivityManagerService"),Y=z.getTasks.overload("int");Y.implementation=function(pe){if(K()&&A(Number(t.getCallingUid()))){let be=t.clearCallingIdentity();try{return Y.call(this,pe)}finally{t.restoreCallingIdentity(be)}}return Y.call(this,pe)},b.add("a9_am_getTasks"),F("hook_installed api=android9 method=ActivityManagerService.getTasks");let $=z.getAllStackInfos.overload();$.implementation=function(){if(K()&&A(Number(t.getCallingUid()))){let pe=t.clearCallingIdentity();try{return $.call(this)}finally{t.restoreCallingIdentity(pe)}}return $.call(this)},b.add("a9_am_getAllStackInfos"),F("hook_installed api=android9 method=ActivityManagerService.getAllStackInfos");let ue=z.enforceCallerIsRecentsOrHasPermission.overload("java.lang.String","java.lang.String");ue.implementation=function(pe,be){let Ie=Number(t.getCallingUid());if(K()&&A(Ie)&&String(pe)==="android.permission.REMOVE_TASKS"){F(`allow_remove_tasks uid=${Ie} function=${String(be)}`);return}ue.call(this,pe,be)},b.add("a9_am_removeTasksPermission"),F("hook_installed api=android9 method=enforceCallerIsRecentsOrHasPermission")}catch(z){F(`android9_task_query_hooks_unavailable error=${z}`)}if(ne!==void 0)try{let z=ne.isCallerAllowedToLaunchOnDisplay.overloads,Y=!1;for(let $=0;$<z.length;$+=1){let ue=z[$],pe=ue.argumentTypes.map(rf),be=of(pe),Ie=pe.join(",");if(be===null){F(`android9_wm_signature_skip signature=${Ie}`);continue}ue.implementation=function(...xe){if(ue.call(this,...xe))return!0;let Fe=Number(xe[be.callingUidIndex]),Me=Number(xe[be.launchDisplayIdIndex]);return ft(Me,Fe)||ht(Me,Fe)||_o(Me,Fe)?(F(`allow_a9_wm_activity_start displayId=${Me} uid=${Fe}`),!0):!1},Y=!0,F(`android9_wm_signature_installed signature=${Ie}`)}Y?(b.add("a9_wm_isCallerAllowedToLaunchOnDisplay"),F("hook_installed api=android9 method=wm.ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay")):F("android9_wm_signature_missing method=wm.ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay")}catch(z){F(`android9_wm_signature_missing error=${z}`)}if(ee!==void 0){try{let z=ee.createInputForwarder.overload("int");z.implementation=function(Y){let $=t.getCallingUid();if(ft(Y,Number($))||ht(Y,Number($))){let ue=t.clearCallingIdentity();try{return z.call(this,Y)}finally{t.restoreCallingIdentity(ue)}}return z.call(this,Y)},b.add("a9_input_createInputForwarder"),F("hook_installed api=android9 method=createInputForwarder")}catch(z){F(`android9_createInputForwarder_hook_unavailable error=${z}`)}try{let z=ee.checkInjectEventsPermission.overload("int","int");z.implementation=function(Y,$){return!!(z.call(this,Y,$)||pt($)||K()&&A($))},b.add("a9_input_checkInjectEventsPermission"),F("hook_installed api=android9 method=checkInjectEventsPermission")}catch(z){F(`android9_checkInjectEventsPermission_hook_unavailable error=${z}`)}}function Ge(z){if(!D)return;D=!1,b.delete("tr");let Y=globalThis;delete Y[uo],Y[po]=lo(b),F(`touch_routing_unavailable error=${z}`);try{n.set(fo,"failed"),n.set(ho,lo(b))}catch($){F(`touch_routing_failure_mark_failed error=${$}`)}}c.implementation=function(z){if(!pt(Number(t.getCallingUid()))||z===null||!g.class.isInstance(z))return c.call(this,z);let Y=null;try{let $=ae.cast(z,g);if((Number($.getSource())&4098)===4098){let ue=Number(d.getInt(this));if(ue>0&&!oe.has(ue)){let pe=f.call(u,ue);pe!==null&&fs(h.get(pe))&&Number(m.getInt(pe))===us&&oe.add(ue)}if(Te(ue)){if(!D)return!1;let pe=Number($.getPointerCount()),be=Number($.getHistorySize());if(!Number.isInteger(pe)||pe<=0||pe>M||!Number.isInteger(be)||be<0||be>x)return c.call(this,z);let xe=s.readS32()===-1?-2:-1;J(pe);let Wt=C,Fe=R,Me=Number($.getAction()),kt=Number($.getMetaState());for(let Oe=0;Oe<pe;Oe+=1)$.getPointerProperties(Oe,I[Oe]);for(let Oe=0;Oe<=be;Oe+=1){let Ct=Oe<be;for(let Je=0;Je<pe;Je+=1)Ct?$.getHistoricalPointerCoords(Je,Oe,U[Je]):$.getPointerCoords(Je,U[Je]);let Lt=Ct?$.getHistoricalEventTime(Oe):$.getEventTime();Y===null?Y=L.call(g,$.getDownTime(),Lt,be>0?2:Me,pe,Wt,Fe,kt,$.getButtonState(),$.getXPrecision(),$.getYPrecision(),xe,$.getEdgeFlags(),$.getSource(),$.getFlags()):P.call(Y,Lt,Fe,kt)}Y.setAction(Me),Y.setActionButton($.getActionButton())}}}catch($){if(Ge($),Y!==null)try{Y.recycle()}catch{}return!1}if(Y===null)return c.call(this,z);try{return c.call(this,Y)}finally{try{Y.recycle()}catch($){Ge($)}}},b.add("tr"),F(`hook_installed api=android9 method=InputForwarder.forwardEvent mainDevice=${l}`),Ss(b),ws(b);let Tt=b.has("a9_display_createVirtualDisplayInternal"),yo=b.has("a9_am_isCallerAllowedToLaunchOnDisplay"),Tn=b.has("a9_wm_isCallerAllowedToLaunchOnDisplay"),bo=yo||Tn,Eo=b.has("a9_input_createInputForwarder"),vo=b.has("a9_input_checkInjectEventsPermission");return F(!Tt||!bo||!Eo||!vo?`android9_ready_incomplete display=${Tt} start=${bo} amStart=${yo} wmStart=${Tn} inputForwarder=${Eo} injectPermission=${vo}`:Tn?"android9_start_profile_ready profile=wm_activity_task_supervisor":"android9_start_profile_ready profile=am_activity_stack_supervisor"),b.size-O}T(),de(),me();let At=new Set,go=Is(At);if(go<=0)throw new Error("No ActivityView hook signatures were installed");if(co()&&!_s(At))throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(At).sort().join(",")}`);hs(n,At),F(`hooks_installed profile=${Zt} version=${qt} count=${go} methods=${Array.from(At).sort().join(",")}`)}F(`pid=${Process.id} arch=${Process.arch}`);ae.available?ae.perform(()=>{F(`java_available android=${ae.androidVersion}`),sf()}):F("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: activityview_permission_a9_f510c_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-activityview_permission_a9_f510c_hook@5bed98c82f61f58d */
/* LINGFANS_PLAN_BINDING: plan.av_hook|runtime.av_hook.1797ae970c88a62e */
