"use strict";(()=>{var us=Object.defineProperty;var ps=(t,e)=>{for(var n in e)us(t,n,{get:e[n],enumerable:!0})};var Oe=[],Le=[],an="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=an.length;t<e;++t)Oe[t]=an[t],Le[an.charCodeAt(t)]=t;Le[45]=62;Le[95]=63;function fs(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function hs(t,e,n){return(e+n)*3/4-n}function eo(t){let e=fs(t),n=e[0],r=e[1],o=new Uint8Array(hs(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Le[t.charCodeAt(l)]<<18|Le[t.charCodeAt(l+1)]<<12|Le[t.charCodeAt(l+2)]<<6|Le[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Le[t.charCodeAt(l)]<<2|Le[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Le[t.charCodeAt(l)]<<10|Le[t.charCodeAt(l+1)]<<4|Le[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function _s(t){return Oe[t>>18&63]+Oe[t>>12&63]+Oe[t>>6&63]+Oe[t&63]}function ms(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(_s(i))}return r.join("")}function ln(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(ms(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Oe[i>>2]+Oe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Oe[i>>10]+Oe[i>>4&63]+Oe[i<<2&63]+"=")}return r.join("")}function dt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,p=n?o-1:0,f=n?-1:1,u=t[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+p],p+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function cn(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+p>=1?e+=f/a:e+=f*Math.pow(2,1-p),e*a>=2&&(s++,a/=2),s+p>=d?(l=0,s=d):s+p>=1?(l=(e*a-1)*Math.pow(2,o),s=s+p):(l=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=h*128}var bs={INSPECT_MAX_BYTES:50},dn=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Ue(t){if(t>dn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return hn(t)}return oo(t,e,n)}y.poolSize=8192;function oo(t,e,n){if(typeof t=="string")return vs(t,e);if(ArrayBuffer.isView(t))return Ss(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return pn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=Is(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return oo(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function io(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Es(t,e,n){return io(t),t<=0?Ue(t):e!==void 0?typeof n=="string"?Ue(t).fill(e,n):Ue(t).fill(e):Ue(t)}y.alloc=function(t,e,n){return Es(t,e,n)};function hn(t){return io(t),Ue(t<0?0:_n(t)|0)}y.allocUnsafe=function(t){return hn(t)};y.allocUnsafeSlow=function(t){return hn(t)};function vs(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=so(t,e)|0,r=Ue(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function un(t){let e=t.length<0?0:_n(t.length)|0,n=Ue(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Ss(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return pn(e.buffer,e.byteOffset,e.byteLength)}return un(t)}function pn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function Is(t){if(y.isBuffer(t)){let e=_n(t.length)|0,n=Ue(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ue(0):un(t);if(t.type==="Buffer"&&Array.isArray(t.data))return un(t.data)}function _n(t){if(t>=dn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+dn.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function so(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return fn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return mo(t).length;default:if(o)return r?-1:fn(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=so;function ws(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Rs(this,e,n);case"utf8":case"utf-8":return lo(this,e,n);case"ascii":return Ms(this,e,n);case"latin1":case"binary":return Os(this,e,n);case"base64":return ks(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ps(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function He(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)He(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)He(this,n,n+3),He(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)He(this,n,n+7),He(this,n+1,n+6),He(this,n+2,n+5),He(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?lo(this,0,e):ws.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=bs.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let p=0;p<a;++p)if(c[p]!==d[p]){s=c[p],l=d[p];break}return s<l?-1:l<s?1:0};function ao(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:to(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):to(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function to(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let p=0;p<l;p++)if(a(t,c+p)!==a(e,p)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return ao(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return ao(this,e,n,r,!1)};function Ts(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function As(t,e,n,r){return xt(fn(e,t.length-n),t,n,r)}function Ls(t,e,n,r){return xt(Us(e),t,n,r)}function Ns(t,e,n,r){return xt(mo(e),t,n,r)}function Cs(t,e,n,r){return xt(Vs(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Ts(this,e,n,r);case"utf8":case"utf-8":return As(this,e,n,r);case"ascii":case"latin1":case"binary":return Ls(this,e,n,r);case"base64":return Ns(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Cs(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function ks(t,e,n){return e===0&&n===t.length?ln(t):ln(t.slice(e,n))}function lo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,p;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(p=(i&31)<<6|a&63,p>127&&(s=p));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(p=(i&15)<<12|(a&63)<<6|c&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(p=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return xs(r)}var no=4096;function xs(t){let e=t.length;if(e<=no)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=no));return n}function Ms(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Os(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Rs(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Bs[t[i]];return o}function Ps(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function fe(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),dt(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),dt(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),dt(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),dt(this,e,!1,52,8)};function Ee(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ee(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ee(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function co(t,e,n,r,o){_o(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function uo(t,e,n,r,o){_o(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return co(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return uo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ee(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ee(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return co(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return uo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function po(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function fo(t,e,n,r,o){return e=+e,n=n>>>0,o||po(t,e,n,4,34028234663852886e22,-34028234663852886e22),cn(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return fo(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return fo(this,e,n,!1,r)};function ho(t,e,n,r,o){return e=+e,n=n>>>0,o||po(t,e,n,8,17976931348623157e292,-17976931348623157e292),cn(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return ho(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return ho(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var et={};function mn(t,e,n){et[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}mn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);mn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);mn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=ro(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=ro(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function ro(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function js(t,e,n){tt(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&ut(e,t.length-(n+1))}function _o(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new et.ERR_OUT_OF_RANGE("value",l,t)}js(r,o,i)}function tt(t,e){if(typeof t!="number")throw new et.ERR_INVALID_ARG_TYPE(e,"number",t)}function ut(t,e,n){throw Math.floor(t)!==t?(tt(t,n),new et.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new et.ERR_BUFFER_OUT_OF_BOUNDS:new et.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Fs=/[^+/0-9A-Za-z-_]/g;function Ds(t){if(t=t.split("=")[0],t=t.trim().replace(Fs,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function fn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Us(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Vs(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function mo(t){return eo(Ds(t))}function xt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Bs=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var Kt={};ps(Kt,{ArtMethod:()=>zt,ArtStackVisitor:()=>Wn,DVM_JNI_ENV_OFFSET_SELF:()=>Do,HandleVector:()=>yt,VariableSizedHandleScope:()=>bt,backtrace:()=>dr,deoptimizeBootImage:()=>_r,deoptimizeEverything:()=>hr,deoptimizeMethod:()=>fr,ensureClassInitialized:()=>dc,getAndroidApiLevel:()=>ce,getAndroidVersion:()=>Et,getApi:()=>K,getArtApexVersion:()=>rr,getArtClassSpec:()=>ir,getArtFieldSpec:()=>qt,getArtMethodSpec:()=>we,getArtThreadFromEnv:()=>Wt,getArtThreadSpec:()=>ot,makeArtClassLoaderVisitor:()=>cr,makeArtClassVisitor:()=>lr,makeMethodMangler:()=>rd,makeObjectVisitorPredicate:()=>gr,revertGlobalPatches:()=>ur,translateMethod:()=>od,withAllArtThreadsSuspended:()=>ar,withRunnableArtThread:()=>Ne});var{pageSize:gn,pointerSize:zs}=Process,yn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=gn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<gn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),p=o||c.and(l).isNull();if(d&&p)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(gn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=go(o.sub(e)),l=go(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function go(t){let e=zs===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function bn(t){return new yn(t)}function ye(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Mt={v1_0:805371904,v1_2:805372416},Ot={canTagObjects:1},{pointerSize:Js}=Process,$s={exceptions:"propagate"};function Ve(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Ve.prototype.deallocate=pt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Ve.prototype.getLoadedClasses=pt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ye("EnvJvmti::getLoadedClasses",r)});Ve.prototype.iterateOverInstancesOfClass=pt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ye("EnvJvmti::iterateOverInstancesOfClass",i)});Ve.prototype.getObjectsWithTags=pt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ye("EnvJvmti::getObjectsWithTags",s)});Ve.prototype.addCapabilities=pt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function pt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Js).readPointer(),e,n,$s));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Be(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function _e(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function v(t,e){this.handle=t,this.vm=e}var Rt=Process.pointerSize,Je=2,Gs=28,Hs=34,Zs=37,qs=40,Ws=43,Ks=46,Qs=49,Ys=52,Xs=55,ea=58,ta=61,na=64,ra=67,oa=70,ia=73,sa=76,aa=79,la=82,ca=85,da=88,ua=91,pa=114,fa=117,ha=120,_a=123,ma=126,ga=129,ya=132,ba=135,Ea=138,va=141,Sa=95,Ia=96,wa=97,Ta=98,Aa=99,La=100,Na=101,Ca=102,ka=103,xa=104,Ma=105,Oa=106,Ra=107,Pa=108,ja=109,Fa=110,Da=111,Ua=112,Va=145,Ba=146,za=147,Ja=148,$a=149,Ga=150,Ha=151,Za=152,qa=153,Wa=154,Ka=155,Qa=156,Ya=157,Xa=158,el=159,tl=160,nl=161,rl=162,ol={pointer:Hs,uint8:Zs,int8:qs,uint16:Ws,int16:Ks,int32:Qs,int64:Ys,float:Xs,double:ea,void:ta},il={pointer:na,uint8:ra,int8:oa,uint16:ia,int16:sa,int32:aa,int64:la,float:ca,double:da,void:ua},sl={pointer:pa,uint8:fa,int8:ha,uint16:_a,int16:ma,int32:ga,int64:ya,float:ba,double:Ea,void:va},al={pointer:Sa,uint8:Ia,int8:wa,uint16:Ta,int16:Aa,int32:La,int64:Na,float:Ca,double:ka},ll={pointer:xa,uint8:Ma,int8:Oa,uint16:Ra,int16:Pa,int32:ja,int64:Fa,float:Da,double:Ua},cl={pointer:Va,uint8:Ba,int8:za,uint16:Ja,int16:$a,int32:Ga,int64:Ha,float:Za,double:qa},dl={pointer:Wa,uint8:Ka,int8:Qa,uint16:Ya,int16:Xa,int32:el,int64:tl,float:nl,double:rl},bo={exceptions:"propagate"},En=null,xn=[];v.dispose=function(t){xn.forEach(t.deleteGlobalRef,t),xn=[]};function Ze(t){return xn.push(t),t}function Pt(t){return En===null&&(En=t.handle.readPointer()),En}function R(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Pt(this).add(t*Rt).readPointer(),e,n,bo));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}v.prototype.getVersion=R(4,"int32",["pointer"],function(t){return t(this.handle)});v.prototype.findClass=R(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});v.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,ul(this.vm,e)),o};function ul(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}v.prototype.fromReflectedMethod=R(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.fromReflectedField=R(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.toReflectedMethod=R(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getSuperclass=R(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isAssignableFrom=R(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.toReflectedField=R(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.throw=R(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.exceptionOccurred=R(15,"pointer",["pointer"],function(t){return t(this.handle)});v.prototype.exceptionDescribe=R(16,"void",["pointer"],function(t){t(this.handle)});v.prototype.exceptionClear=R(17,"void",["pointer"],function(t){t(this.handle)});v.prototype.pushLocalFrame=R(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.popLocalFrame=R(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newGlobalRef=R(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.deleteGlobalRef=R(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.deleteLocalRef=R(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.isSameObject=R(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.newLocalRef=R(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.allocObject=R(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectClass=R(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isInstanceOf=R(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.getMethodId=R(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getFieldId=R(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getIntField=R(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStaticMethodId=R(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticFieldId=R(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticIntField=R(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStringLength=R(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getStringChars=R(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringChars=R(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.newStringUtf=R(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});v.prototype.getStringUtfChars=R(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringUtfChars=R(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.getArrayLength=R(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newObjectArray=R(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getObjectArrayElement=R(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});v.prototype.setObjectArrayElement=R(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});v.prototype.newBooleanArray=R(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newByteArray=R(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newCharArray=R(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newShortArray=R(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newIntArray=R(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newLongArray=R(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newFloatArray=R(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newDoubleArray=R(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.getBooleanArrayElements=R(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getByteArrayElements=R(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getCharArrayElements=R(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getShortArrayElements=R(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getIntArrayElements=R(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getLongArrayElements=R(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getFloatArrayElements=R(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getDoubleArrayElements=R(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseBooleanArrayElements=R(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseByteArrayElements=R(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseCharArrayElements=R(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseShortArrayElements=R(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseIntArrayElements=R(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseLongArrayElements=R(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseFloatArrayElements=R(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.releaseDoubleArrayElements=R(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Je)});v.prototype.getByteArrayRegion=R(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setBooleanArrayRegion=R(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setByteArrayRegion=R(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setCharArrayRegion=R(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setShortArrayRegion=R(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setIntArrayRegion=R(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setLongArrayRegion=R(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setFloatArrayRegion=R(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setDoubleArrayRegion=R(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.registerNatives=R(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.monitorEnter=R(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.monitorExit=R(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getDirectBufferAddress=R(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectRefType=R(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var yo=new Map;function jt(t,e,n,r){return On(this,"p",fl,t,e,n,r)}function Mn(t,e,n,r){return On(this,"v",hl,t,e,n,r)}function pl(t,e,n,r){return On(this,"n",_l,t,e,n,r)}function On(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=yo.get(l);return a===void 0&&(a=n(t,r,o,i,bo),yo.set(l,a)),a}function fl(t,e,n,r,o){return new NativeFunction(Pt(t).add(e*Rt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function hl(t,e,n,r,o){return new NativeFunction(Pt(t).add(e*Rt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function _l(t,e,n,r,o){return new NativeFunction(Pt(t).add(e*Rt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}v.prototype.constructor=function(t,e){return Mn.call(this,Gs,"pointer",t,e)};v.prototype.vaMethod=function(t,e,n){let r=ol[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Mn.call(this,r,t,e,n)};v.prototype.nonvirtualVaMethod=function(t,e,n){let r=il[t];if(r===void 0)throw new Error("Unsupported type: "+t);return pl.call(this,r,t,e,n)};v.prototype.staticVaMethod=function(t,e,n){let r=sl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Mn.call(this,r,t,e,n)};v.prototype.getField=function(t){let e=al[t];if(e===void 0)throw new Error("Unsupported type: "+t);return jt.call(this,e,t,[])};v.prototype.getStaticField=function(t){let e=cl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return jt.call(this,e,t,[])};v.prototype.setField=function(t){let e=ll[t];if(e===void 0)throw new Error("Unsupported type: "+t);return jt.call(this,e,"void",[t])};v.prototype.setStaticField=function(t){let e=dl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return jt.call(this,e,"void",[t])};var vn=null;v.prototype.javaLangClass=function(){if(vn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);vn={handle:Ze(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return vn};var Sn=null;v.prototype.javaLangObject=function(){if(Sn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Sn={handle:Ze(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Sn};var In=null;v.prototype.javaLangReflectConstructor=function(){if(In===null){let t=this.findClass("java/lang/reflect/Constructor");try{In={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return In};var wn=null;v.prototype.javaLangReflectMethod=function(){if(wn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);wn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return wn};var Tn=null;v.prototype.javaLangReflectField=function(){if(Tn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Tn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Tn};var An=null;v.prototype.javaLangReflectTypeVariable=function(){if(An===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);An={handle:Ze(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return An};var Ln=null;v.prototype.javaLangReflectWildcardType=function(){if(Ln===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Ln={handle:Ze(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Ln};var Nn=null;v.prototype.javaLangReflectGenericArrayType=function(){if(Nn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Nn={handle:Ze(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Nn};var Cn=null;v.prototype.javaLangReflectParameterizedType=function(){if(Cn===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Cn={handle:Ze(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Cn};var kn=null;v.prototype.javaLangString=function(){if(kn===null){let t=this.findClass("java/lang/String");try{kn={handle:Ze(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return kn};v.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};v.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};v.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};v.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};v.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};v.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};v.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var Eo=65542,nt=Process.pointerSize,Rn=Process.getCurrentThreadId(),qe=new Map,ft=new Map;function Re(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*nt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*nt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*nt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),qe.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===Rn;if(f||this.unlink(a),!p&&!f){let u=qe.get(a);qe.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(nt);return ye("VM::AttachCurrentThread",n(e,l,NULL)),new v(l.readPointer(),this)},this.detachCurrentThread=function(){ye("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();qe.has(l)&&qe.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(nt),c=o(e,a,Eo);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ye("VM::GetEnv",c),new v(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(Eo);return l===null?null:new v(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(nt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=ft.get(l);c===void 0?ft.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=ft.get(l);a[1]===1?ft.delete(l):a[1]--};function s(l){let a=ft.get(l);return a===void 0?null:a[0]}i.call(this)}Re.dispose=function(t){qe.get(Rn)===!0&&(qe.delete(Rn),t.detachCurrentThread())};var ml=4,T=Process.pointerSize,{readU32:gl,readPointer:yl,writeU32:bl,writePointer:El}=NativePointer.prototype,vl=1,Sl=8,Il=16,Vt=256,wl=524288,Tl=2097152,Fo=1073741824,Al=524288,Ll=134217728,vo=1048576,Nl=2097152,Cl=268435456,kl=268435456,xl=0,Gn=3,Hn=5,nr=ptr(1).not(),Ml=2147467263,Ol=4294963200,Zt=17*T,Rl=18*T,Do=12,Pl=112,jl=116,Fl=0,jn=56,So=4,Dl=8,Ul=10,Vl=12,Bl=14,zl=28,Jl=36,$l=0,Gl=1,Hl=2,Zl=3,ql=4,Wl=5,Kl=6,Ql=7,Io=2147483648,Yl=28,gt=3*T,Xl=3*T,ec=1,tc=1,Uo=_e(pc),nc=_e(Tc),we=_e(Lc),ot=_e(Nc),rc=_e(Cc),oc=_e(Dc),Et=_e(Oc),Vo=_e(Rc),ce=_e(Pc),rr=_e(jc),ic=_e(zc),sc=Process.arch==="ia32"?Nd:Ld,re={exceptions:"propagate"},ht={},Fn=null,Dn=null,Bo=null,ue=null,or=[],Bt=new Map,zo=[],Un=null,wo=0,To=!1,Ao=!1,_t=null,ac=[],Vn=null,Ft=null;function K(){return Fn===null&&(Fn=lc()),Fn}function lc(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],re)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],re)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ce()>=26?_=sc(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],re),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,b){return _(h,b)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],re);this["art::ThreadList::SuspendAll"]=function(h,m,b){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],re);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],re);this["art::gc::Heap::GetInstances"]=function(h,m,b,I,L){_(h,m,b,0,I,L)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Ut(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Bc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Ut(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Ut(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Ut(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],re)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],re);this["art::mirror::Object::Clone"]=function(h,m){let b=NULL;return _(h,m,b)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],re);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],re);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],re):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(T),p=Memory.alloc(ml);if(ye("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ce(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(T).readPointer();o.artRuntime=h;let m=Uo(o),b=m.offset,I=b.instrumentation;o.artInstrumentation=I!==null?h.add(I):null,rr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(b.heap).readPointer(),o.artThreadList=h.add(b.threadList).readPointer();let x=h.add(b.classLinker).readPointer(),P=Ac(h,m).offset,F=x.add(P.quickResolutionTrampoline).readPointer(),O=x.add(P.quickImtConflictTrampoline).readPointer(),M=x.add(P.quickGenericJniTrampoline).readPointer(),w=x.add(P.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:x,quickResolutionTrampoline:F,quickImtConflictTrampoline:O,quickGenericJniTrampoline:M,quickToInterpreterBridgeTrampoline:w};let C=new Re(o);o.artQuickGenericJniTrampoline=Bn(M,C),o.artQuickToInterpreterBridge=Bn(w,C),o.artQuickResolutionTrampoline=Bn(F,C),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=vd(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Sd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ue=Gc(o,C),Ad(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[cc(C,this.artRuntime)]),j[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],re),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],re),Bo=r?Yn:Xn,o}function cc(t,e){let n=null;return t.perform(()=>{let r=K().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(T);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Mt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Ve(a,t);let c=Memory.alloc(8);c.writeU64(Ot.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function dc(t,e){K().flavor==="art"&&t.getClassName(e)}function uc(t){return{offset:T===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function pc(t){let e=t.vm,n=t.artRuntime,r=T===4?200:384,o=r+100*T,i=ce(),s=Vo(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=T)if(n.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||l?(f=[d-4*T],u=d-T):i>=30||s==="R"?(f=[d-3*T,d-4*T],u=d-T):i>=29?f=[d-2*T]:i>=27?f=[d-gt-3*T]:f=[d-gt-2*T];for(let _ of f){let h=_-T,m=h-T,b;l?b=m-9*T:i>=24?b=m-8*T:i>=23?b=m-7*T:b=m-4*T;let I={offset:{heap:b,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(Jo(n,I)!==null){a=I;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=rr()>=36e7;return a.offset.instrumentation=c?yc(t):hc(t),a.offset.jniIdsIndirection=Sc(t),a}var fc={ia32:Lo,x64:Lo,arm:_c,arm64:mc};function hc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Be(e,fc[Process.arch],{limit:30})}function Lo(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function _c(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function mc(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var gc={ia32:No,x64:No,arm:bc,arm64:Ec};function yc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Be(e,gc[Process.arch],{limit:30})}function No(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function bc(t){return null}function Ec(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var vc={ia32:Co,x64:Co,arm:Ic,arm64:wc};function Sc(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Be(e,vc[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Co(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Ic(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function wc(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Tc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${T}-${ce()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Ac(t,e){let n=Jo(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Jo(t,e){if(Dn!==null)return Dn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=T===4?100:200,l=s+100*T,a=ce(),c=null;for(let d=s;d!==l;d+=T)if(o.add(d).readPointer().equals(i)){let f;a>=30||Vo()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let u=d+f*T,_;a>=23?_=u-2*T:_=u-3*T,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-T,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+T}};break}return c!==null&&(Dn=c),c}function ir(t){let n=null;return t.perform(r=>{let o=qt(t),i=we(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:T,artArrayEntrySize:i.size,artArrayMax:100},a=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},c=(f,u,_,h)=>{try{let m=a(f,u,h.artArrayLengthSize);if(m===null)return!1;let b=Math.min(m.length,h.artArrayMax);for(let I=0;I!==b;I++)if(m.data.add(I*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;Ne(t,r,M=>{f=K()["art::JavaVMExt::DecodeGlobal"](t,M,p)});let u=Mo(r.getFieldId(p,"name","Ljava/lang/String;")),_=Mo(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,m=-1;for(let M=0;M!==256;M+=4)h===-1&&c(f,M,_,s)&&(h=M),m===-1&&c(f,M,u,s)&&(m=M);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let b=m!==h?h:0,I=m,L=-1,x=pr(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let M=0;M!==256;M+=4)L===-1&&c(f,M,x,l)&&(L=M);if(L===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let P=-1,O=a(f,L,l.artArrayLengthSize).length;for(let M=L;M!==256;M+=4)if(f.add(M).readU16()===O){P=M;break}if(P===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:I,methods:L,sfields:b,copiedMethodsOffset:P}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),n}function Lc(t){let e=K(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=pr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ce(),d=c<=21?8:T,p=vl|Sl|Il|Vt,f=~(Fo|Cl|Nl)>>>0,u=null,_=null,h=2;for(let I=0;I!==64&&h!==0;I+=4){let L=i.add(I);if(u===null){let x=L.readPointer();x.compare(l)>=0&&x.compare(a)<0&&(u=I,h--)}_===null&&(L.readU32()&f)===p&&(_=I,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+T,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function qt(t){let e=ce();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Nc(t){let e=ce(),n;return t.perform(r=>{let o=Wt(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,p=null;for(let f=144;f!==256;f+=T)if(o.add(f).readPointer().equals(i)){l=f-6*T,d=f-4*T,p=f+2*T,e<=22&&(l-=T,s=l-T-9*8-3*4,a=f+6*T,d-=T,p-=T),c=f+9*T,e<=22&&(c+=2*T+4,T===8&&(c+=4)),e>=23&&(c+=T);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:p}}}),n}function Cc(){return ce()>=23?{offset:{topQuickFrame:0,link:T}}:{offset:{topQuickFrame:2*T,link:0}}}var kc={ia32:ko,x64:ko,arm:xc,arm64:Mc};function Bn(t,e){let n;return e.perform(r=>{let o=Wt(r),i=kc[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function ko(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function xc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Mc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Wt(t){return t.handle.add(T).readPointer()}function Oc(){return sr("ro.build.version.release")}function Rc(){return sr("ro.build.version.codename")}function Pc(){return parseInt(sr("ro.build.version.sdk"),10)}function jc(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):xo()}catch{return xo()}}function xo(){return ce()*1e7}var zn=null,Fc=92;function sr(t){zn===null&&(zn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],re));let e=Memory.alloc(Fc);return zn(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ne(t,e,n){let r=oc(t,e),o=Wt(e).toString();if(ht[o]=n,r(e.handle),ht[o]!==void 0)throw delete ht[o],new Error("Unable to perform state transition; please file a bug")}function Dc(t,e){let n=new NativeCallback(Uc,"void",["pointer"]);return Ho(t,e,n)}function Uc(t){let e=t.toString(),n=ht[e];delete ht[e],n(t)}function ar(t){let e=K(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Zn=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function lr(t){return K()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Zn(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var qn=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function cr(t){return new qn(t)}var Vc={"include-inlined-frames":0,"skip-inlined-frames":1},Wn=class{constructor(e,n,r,o=0,i=!0){let s=K(),l=512,a=3*T,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,Vc[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*T).writePointer(p),this.handle=c,this._onVisitFrame=p;let f=c.add(T===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(T),this._curQuickFramePc=f.add(2*T),this._curOatQuickMethodHeader=f.add(3*T),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){K()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new zt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Gt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},zt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Gt;return K()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Bc(t){return function(e){let n=Memory.alloc(12);return ic(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function zc(t){let e=NULL;switch(Process.arch){case"ia32":e=rt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=rt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=rt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=rt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],re)}var Jc={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Kn={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function rt(t,e){Un===null&&(Un=Memory.alloc(Process.pageSize));let n=Un.add(wo),r=Process.arch,o=Kn[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),wo+=t,r==="arm"?n.or(1):n}function $c(t,e){Hc(e),Qc(e)}function Gc(t,e){let n=ot(e).offset,r=rc().offset,o=`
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
`,i=8,s=T,l=T,a=T,d=Memory.alloc(i+s+l+a),p=d.add(i),f=p.add(s),u=f.add(l),_=t.find(T===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Hc(t){Ao||(Ao=!0,Zc(t),qc(),Wc(),Kc())}function Zc(t){let e=K();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new $t(r);o.activate(t),zo.push(o)})}function qc(){let t=K(),e=ce(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ue.hooks.Interpreter.doCall)}function Wc(){let t=K(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=we(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ue.replacedMethods.synchronize(i,r,o)}})}function Kc(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=K(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=we(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ue.replacedMethods.synchronize(c,l,a)});return}}function Qc(t){if(To)return;if(To=!0,!Xc()){let{getOatQuickMethodHeaderImpl:i}=ue;if(i===null)return;try{Interceptor.replace(i,ue.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ce(),n=null,r=K();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ue.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ue.hooks.Gc.runFlip)}var Yc={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Jn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Jn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Jn}],instrument:td},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:$n},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:$n},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:$n}],instrument:nd}};function Jn({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,p;return l.mnemonic==="beq"?(d=c,p=a):(d=a,p=c),Be(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function $n({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Be(c,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Xc(){if(ce()<31)return!1;let t=Yc[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=ed})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of K().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function ed(){return{}}var Jt=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function td({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let p=["r0","r1","r2","r3"];a.putPushRegs(p),a.putCallAddressWithArguments(ue.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(p);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),or.push(new Jt(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function nd({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ue.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,u=f.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),or.push(new Jt(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function rd(t){return new Bo(t)}function od(t){return ue.replacedMethods.translate(t)}function dr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return _t===null&&(_t=id(t,r)),_t.backtrace(r,n)}function id(t,e){let n=K(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ue.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],re),s=new NativeFunction(o._destroy,"void",["pointer"],re),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Ho(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new Qn(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var Qn=class{constructor(e){this.handle=e}get id(){return _t.getId(this.handle)}get frames(){return _t.getFrames(this.handle)}};function ur(){Bt.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Bt.clear();for(let t of zo.splice(0))t.deactivate();for(let t of or.splice(0))t.revert()}function pr(t){return $o(t,"art::jni::JniIdManager::DecodeMethodId")}function Mo(t){return $o(t,"art::jni::JniIdManager::DecodeFieldId")}function $o(t,e){let n=K(),r=Uo(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==xl){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var sd={ia32:ad,x64:ld,arm:cd,arm64:dd};function ad(t,e,n,r,o){let i=ot(o).offset,s=we(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(p),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ue.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function ld(t,e,n,r,o){let i=ot(o).offset,s=we(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(p),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ue.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function cd(t,e,n,r,o){let i=we(o).offset,s=e.and(nr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),p=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(p),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ue.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function dd(t,e,n,{availableScratchRegs:r},o){let i=we(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ue.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var ud={ia32:Oo,x64:Oo,arm:pd,arm64:fd};function Oo(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function pd(t,e,n){let r=t.and(nr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function fd(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var hd={ia32:5,x64:16,arm:8,arm64:16},$t=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(nr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Kn[Process.arch],o=Jc[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),p=new Set(c),{read:f,written:u}=l.input.regsAccessed;for(let _ of[f,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,p.delete(m)}if(p.size===0)break;a=d,c=p}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){Ft===null&&(Ft=bn(T===4?128:256));let e=hd[Process.arch],n,r,o=1,i={};if(T===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Ml):Process.arch==="arm64"&&(n=8,s=Ol,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=Ft.allocateSlice(r,o),i}_destroyTrampoline(){Ft.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=sd[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=ud[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Kn[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function _d(t){let e=K(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Yn=class{constructor(e){let n=pr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Ro(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&kl)!==0&&md()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*T).readPointer(),this.originalMethod=Ro(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=yd(c,o);this.replacementMethodId=d,Dt(d,{jniCode:e,accessFlags:(a&~(Tl|wl|vo)|Vt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=Fo|Ll|vo;(a&Vt)===0&&(p|=Al),Dt(c,{accessFlags:(a&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&Dt(c,{quickCode:i.artQuickToInterpreterBridge},o),!_d(f)){let u=new $t(f);u.activate(o),this.interceptor=u}ue.replacedMethods.set(c,d),$c(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Dt(n,this.originalMethod,e),ue.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function md(){return ce()<28}function Ro(t,e){let r=we(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?gl:yl;return o[i]=a.call(l),o},{})}function Dt(t,e,n){let o=we(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?bl:El).call(l,e[i])})}var Xn=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,jn);let l=r.reduce((f,u)=>f+u.size,0);n&&l++;let a=(s.add(So).readU32()|Vt)>>>0,c=l,d=0,p=l;s.add(So).writeU32(a),s.add(Ul).writeU16(c),s.add(Vl).writeU16(d),s.add(Bl).writeU16(p),s.add(Jl).writeU32(gd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,jn)}resolveTarget(e,n,r,o){let i=r.handle.add(Do).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;n?l=s.add(Fl).readPointer():l=s;let a=l.toString(16),c=Bt.get(a);if(c===void 0){let f=l.add(jl),u=l.add(Pl),_=f.readPointer(),h=u.readS32(),m=h*T,b=Memory.alloc(2*m);Memory.copy(b,_,m),f.writePointer(b),c={classObject:l,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:b,shadowVtableCount:h,targetMethods:new Map},Bt.set(a,c)}let d=this.methodId.toString(16),p=c.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,jn);let f=c.shadowVtableCount++;c.shadowVtable.add(f*T).writePointer(p),p.add(Dl).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,p)}return p}};function gd(t){if(Process.arch!=="ia32")return Io;let e=t.add(zl).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Io;let n;switch(e[0]){case"V":n=$l;break;case"F":n=Gl;break;case"D":n=Hl;break;case"J":n=Zl;break;case"Z":case"B":n=Ql;break;case"C":n=Kl;break;case"S":n=Wl;break;default:n=ql;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Yl|r}function yd(t,e){let n=K();if(ce()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,we(e).size)}function fr(t,e,n){Go(t,e,Hn,n)}function hr(t,e){Go(t,e,Gn)}function _r(t,e){let n=K();if(ce()<26)throw new Error("This API is only available on Android >= 8.0");Ne(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Go(t,e,n,r){let o=K();if(ce()<24)throw new Error("This API is only available on Android >= 7.0");Ne(t,e,i=>{if(ce()<30){if(!o.isJdwpStarted()){let l=bd(o);ac.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+T);switch(s.writeU32(n),n){case Gn:break;case Hn:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(nc().offset.deoptimizationEnabled).readU8()||l(s)),n){case Gn:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Hn:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var er=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Po(),i=Po();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function bd(t){let e=new er;t["art::Dbg::SetJdwpAllowed"](1);let n=Ed();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Ed(){let t=ce()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+gt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(gt).writeU16(i),l}function Po(){Vn===null&&(Vn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Vn(ec,tc,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function vd(t){let e=uc().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Sd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Id={ia32:jo,x64:jo,arm:wd,arm64:Td};function Ho(t,e,n){let r=K(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Zt).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Rl).readPointer();let c=Id[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=ot(t).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+T),u.add(h+2*T));let m=65536,b=Memory.alloc(m);return Memory.patchCode(b,m,I=>{d=c(I,b,i,l,f,u,n)}),d._code=b,d._callback=n,d}function jo(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:P,end:F})=>h.compare(P)>=0&&h.compare(F)<0))continue;let b=h.toString(),I={begin:h},L=null,x=!1;do{if(h.equals(r)){x=!0;break}let P=Instruction.parse(h);L=P;let F=l[P.address.toString()];if(F!==void 0){delete l[F.begin.toString()],l[b]=F,F.begin=I.begin,I=null;break}let O=null;switch(P.mnemonic){case"jmp":O=ptr(P.operands[0].value),x=!0;break;case"je":case"jg":case"jle":case"jne":case"js":O=ptr(P.operands[0].value);break;case"ret":x=!0;break}O!==null&&(a.add(O.toString()),c.push(O),c.sort((M,w)=>M.compare(w))),h=P.next}while(!x);I!==null&&(I.end=L.address.add(L.size),l[b]=I)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,m)=>h.begin.compare(m.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),b=new X86Relocator(h.begin,f),I;for(;(I=b.readOne())!==0;){let L=b.input,{mnemonic:x}=L,P=L.address.toString();a.has(P)&&f.putLabel(P);let F=!0;switch(x){case"jmp":f.putJmpNearLabel(ve(L.operands[0])),F=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(x,ve(L.operands[0]),"no-hint"),F=!1;break;case"mov":{let[O,M]=L.operands;if(O.type==="mem"&&M.type==="imm"){let w=O.value,C=w.disp;if(C===o&&M.value.valueOf()===0){if(_=w.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),T===4)f.putAndRegU32("esp",4294967280);else{let j=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(j,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",j)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,F=!1}else i.has(C)&&w.base===_&&(F=!1)}break}case"call":{let O=L.operands[0];O.type==="mem"&&O.value.disp===Zt&&(T===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,F=!1);break}}if(F?b.writeAll():b.skipOne(),I===m)break}b.dispose()}),f.dispose(),u||mr(),new NativeFunction(e,"void",["pointer"],re)}function wd(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let b=d.shift();if(Object.values(l).some(({begin:C,end:j})=>b.compare(C)>=0&&b.compare(j)<0))continue;let L=b.and(c),x=L.toString(),P=b.and(1),F={begin:L},O=null,M=!1,w=0;do{if(b.equals(r)){M=!0;break}let C=Instruction.parse(b),{mnemonic:j}=C;O=C;let D=b.and(c).toString(),$=l[D];if($!==void 0){delete l[$.begin.toString()],l[x]=$,$.begin=F.begin,F=null;break}let Z=w===0,z=null;switch(j){case"b":z=ptr(C.operands[0].value),M=Z;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":z=ptr(C.operands[0].value);break;case"cbz":case"cbnz":z=ptr(C.operands[1].value);break;case"pop.w":Z&&(M=C.operands.filter(q=>q.value==="pc").length===1);break}switch(j){case"it":w=1;break;case"itt":w=2;break;case"ittt":w=3;break;case"itttt":w=4;break;default:w>0&&w--;break}z!==null&&(a.add(z.toString()),d.push(z.or(P)),d.sort((q,ee)=>q.compare(ee))),b=C.next}while(!M);F!==null&&(F.end=O.address.add(O.size),l[x]=F)}let p=Object.keys(l).map(b=>l[b]);p.sort((b,I)=>b.begin.compare(I.begin));let f=l[n.and(c).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return p.forEach(b=>{let I=new ThumbRelocator(b.begin,u),L=b.begin,x=b.end,P=0;do{if(I.readOne()===0)throw new Error("Unexpected end of block");let O=I.input;L=O.address,P=O.size;let{mnemonic:M}=O,w=L.toString();a.has(w)&&u.putLabel(w);let C=!0;switch(M){case"b":u.putBLabel(ve(O.operands[0])),C=!1;break;case"beq.w":u.putBCondLabelWide("eq",ve(O.operands[0])),C=!1;break;case"bne.w":u.putBCondLabelWide("ne",ve(O.operands[0])),C=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(M.substr(1),ve(O.operands[0])),C=!1;break;case"cbz":{let j=O.operands;u.putCbzRegLabel(j[0].value,ve(j[1])),C=!1;break}case"cbnz":{let j=O.operands;u.putCbnzRegLabel(j[0].value,ve(j[1])),C=!1;break}case"str":case"str.w":{let j=O.operands[1].value,A=j.disp;if(A===o){h=j.base;let D=h!=="r4"?"r4":"r5",$=["r0","r1","r2","r3",D,"r9","r12","lr"];u.putPushRegs($),u.putMrsRegReg(D,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",D),u.putPopRegs($),_=!0,C=!1}else i.has(A)&&j.base===h&&(C=!1);break}case"ldr":{let[j,A]=O.operands;if(A.type==="mem"){let D=A.value;D.base[0]==="r"&&D.disp===Zt&&(m=j.value)}break}case"blx":O.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,C=!1);break}C?I.writeAll():I.skipOne()}while(!L.add(P).equals(x));I.dispose()}),u.dispose(),_||mr(),new NativeFunction(e.or(1),"void",["pointer"],re)}function Td(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let b=c.shift();if(Object.values(l).some(({begin:O,end:M})=>b.compare(O)>=0&&b.compare(M)<0))continue;let L=b.toString(),x={begin:b},P=null,F=!1;do{if(b.equals(r)){F=!0;break}let O;try{O=Instruction.parse(b)}catch(C){if(b.readU32()===0){F=!0;break}else throw C}P=O;let M=l[O.address.toString()];if(M!==void 0){delete l[M.begin.toString()],l[L]=M,M.begin=x.begin,x=null;break}let w=null;switch(O.mnemonic){case"b":w=ptr(O.operands[0].value),F=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":w=ptr(O.operands[0].value);break;case"cbz":case"cbnz":w=ptr(O.operands[1].value);break;case"tbz":case"tbnz":w=ptr(O.operands[2].value);break;case"ret":F=!0;break}w!==null&&(a.add(w.toString()),c.push(w),c.sort((C,j)=>C.compare(j))),b=O.next}while(!F);x!==null&&(x.end=P.address.add(P.size),l[L]=x)}let d=Object.keys(l).map(b=>l[b]);d.sort((b,I)=>b.begin.compare(I.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(b=>{let I=b.end.sub(b.begin).toInt32(),L=new Arm64Relocator(b.begin,f),x;for(;(x=L.readOne())!==0;){let P=L.input,{mnemonic:F}=P,O=P.address.toString();a.has(O)&&f.putLabel(O);let M=!0;switch(F){case"b":f.putBLabel(ve(P.operands[0])),M=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(F.substr(2),ve(P.operands[0])),M=!1;break;case"cbz":{let w=P.operands;f.putCbzRegLabel(w[0].value,ve(w[1])),M=!1;break}case"cbnz":{let w=P.operands;f.putCbnzRegLabel(w[0].value,ve(w[1])),M=!1;break}case"tbz":{let w=P.operands;f.putTbzRegImmLabel(w[0].value,w[1].value.valueOf(),ve(w[2])),M=!1;break}case"tbnz":{let w=P.operands;f.putTbnzRegImmLabel(w[0].value,w[1].value.valueOf(),ve(w[2])),M=!1;break}case"str":{let w=P.operands,C=w[0].value,j=w[1].value,A=j.disp;C==="xzr"&&A===o?(h=j.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,M=!1):i.has(A)&&j.base===h&&(M=!1);break}case"ldr":{let w=P.operands,C=w[1].value;C.base[0]==="x"&&C.disp===Zt&&(m=w[0].value);break}case"blr":P.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,M=!1);break}if(M?L.writeAll():L.skipOne(),x===I)break}L.dispose()}),f.dispose(),_||mr(),new NativeFunction(e,"void",["pointer"],re)}function mr(){throw new Error("Unable to parse ART internals; please file a bug")}function Ad(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ue.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ve(t){return ptr(t.value).toString()}function Ld(t,e){return new NativeFunction(t,"pointer",e,re)}function Nd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),re);return function(){let r=Memory.alloc(T);return n(r,...arguments),r.readPointer()}}function Ut(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=rt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=rt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),re),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),re);return r.impl=t,r}}}var Gt=class{constructor(){this.handle=Memory.alloc(gt)}dispose(){let[e,n]=this._getData();n||K().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*T).readPointer(),n]}},tr=class{$delete(){this.dispose(),K().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(T),this._storage=e.add(2*T),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){K().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},yt=class t extends tr{static $new(){let e=new t(K().$new(Xl));return e.init(),e}constructor(e){super(e,T)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(T);return e}},Cd=0,Zo=T,qo=Zo+4,kd=-1,Ht=class t{$delete(){this.dispose(),K().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Cd),this._numberOfReferences=e.add(Zo)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Wo=Rd(qo),Ko=Wo+T,xd=Ko+T,bt=class t extends Ht{static $new(e,n){let r=new t(K().$new(xd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Wo),this._currentScope=e.add(Ko);let o=(64-T-4-4)/4;this._scopeLayout=mt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(ot(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),kd),this.self=e,this.currentScope=mt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new mt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},mt=class t extends Ht{static $new(e){let n=new t(K().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=qo,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Md={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function gr(t,e){return(Md[Process.arch]||Od)(t,e)}function Od(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Rd(t){let e=t%T;return e!==0?t+T-e:t}var Pd=4,{pointerSize:W}=Process,jd=256,Fd=65536,Dd=131072,Ud=33554432,Vd=67108864,Bd=134217728,We={exceptions:"propagate"},ei=_e(eu),zd=_e(nu),Jd=_e(Qd),yr=null,br=!1,Qt=new Map,vt=new Map;function Pe(){return yr===null&&(yr=$d()),yr}function $d(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],We);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],We),d=0;this["Method::clear_code"]=function(p){c(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],We);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],We);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],We)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},p=a.variables||{},f=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=c.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let b=d[h];typeof b=="function"?b.call(n,m.address):n[b[0]]=new NativeFunction(m.address,b[1],b[2],We)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let m=_[h];m!==void 0?p[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(W),s=Memory.alloc(Pd);if(ye("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,p]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(f,d,p,We)}return n.jvmti=Gd(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Zd(n)),n}function Gd(t){let e=new Re(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Mt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Ve(r,e);let o=Memory.alloc(8);o.writeU64(Ot.canTagObjects);let i=n.addCapabilities(o);ye("getEnvJvmti::AddCapabilities",i)}),n}var Hd={x64:qd};function Zd(t){let e=null,n=Hd[Process.arch];if(n!==void 0){let o=new Re(t).perform(i=>i.handle.readPointer().add(6*W).readPointer());e=Be(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function qd(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function ti(t,e){}var Er=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=vt.get(s);l!==void 0&&(vt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Qt.set(s,this),Qo(o)}revert(e){let{key:n}=this;Qt.delete(n),vt.set(n,this),Qo(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(W);return c.writePointer(this.method),this.resolved=c,c}};function Qo(t){br||(br=!0,Script.nextTick(Wd,t))}function Wd(t){let e=new Map(Qt),n=new Map(vt);Qt.clear(),vt.clear(),br=!1,t.perform(r=>{let o=Pe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;ni(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:p,newMethod:f}=l;c===null?(l.originalMethod=oi(a),l.newMethod=Yd(a,d,i),Yo(l.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Xd(a);let p=a.oldMethod;p.oldMethod=d,Yo(p,c,i),s=!0}})}),s&&Kd(r.handle)})}function Kd(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Pe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||ni(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function ni(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Jd(),c=Memory.dup(o,i),d=Memory.alloc(W*25);d.writePointer(c);let p=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function Qd(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Pe(),c=t.add(2*W),d=15*W,p=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=W){let b=p.add(m),I=b.readPointer();o!==void 0&&I.equals(o)||s!==void 0&&I.equals(s)||l!==void 0&&I.equals(l)?b.writePointer(f):I.equals(e)?u=m:I.equals(n)?(_=m,b.writePointer(i)):I.equals(r)&&(h=m,b.writePointer(f))}return{execute:a,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function ri(t){return new Er(t)}function Yo(t,e,n){let{method:r,oldMethod:o}=t,i=Pe();t.methodsArray.add(t.methodIndex*W).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*W).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Fd|Dd)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*W),p=Memory.alloc(W);p.writePointer(i.doKlass),d.writePointer(p),d.add(W).writePointer(n),d.add(2*W).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Yd(t,e,n){let r=Pe(),o=oi(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|jd|Ud|Vd|Bd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*W);s.writePointer(o.method),s.add(W).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function oi(t){let e=ei(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*W,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Xo(i,o,r),l=Xo(t,n,r);return s.oldMethod=l,s}function Xo(t,e,n){let r=Pe(),o=ei(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),p=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),b=zd(),I=h.add(b.methodsOffset).readPointer(),L=I.readS32(),x=I.add(W),P=e.add(o.constMethod.methodIdnumOffset).readU16(),F=t.add(o.method.vtableIndexOffset),O=F.readS32(),M=h.add(b.vtableOffset),w=h.add(b.oopMapCacheOffset).readPointer(),C=r.version>=10?h.add(b.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:x,methodsCount:L,methodIndex:P,vtableIndex:O,vtableIndexPtr:F,vtable:M,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:C,cache:m,oopMapCache:w}}function Xd(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function eu(){let t=Pe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*W,i=W,s=2*W,l=3*W,a=4*W,c=n==="method:early"?W:0,d=a+c,p=d+4,f=p+4+8,u=f+W,_=c!==0?a:u,h=o-2*W,m=o-W,b=8,I=b+W,L=I+W,x=n==="const-method"?W:0,P=L+x,F=P+14,O=2*W,M=3*W;return{getAdapterPointer:x!==0?function(C,j){return j.add(L)}:function(C,j){return C.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:b,stackmapDataOffset:I,sizeOffset:P,methodIdnumOffset:F},constantPool:{cacheOffset:O,instanceKlassOffset:M}}}var tu={x64:ru};function nu(){let{version:t,createNewDefaultVtableIndices:e}=Pe(),n=tu[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Be(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*W,s=r-17*W,l=r-o*W;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function ru(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var ii=K;try{Et()}catch{ii=Pe}var St=ii;var ou=`#include <json-glib/json-glib.h>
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
`,iu=/(.+)!([^/]+)\/?([isu]+)?/,Ce=null,ai=null,Ke=class t{static build(e,n){return si(n),ai(e,n,r=>new t(Ce.new(e,r,n)))}static enumerateMethods(e,n,r){si(r);let o=e.match(iu);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let p;if(n.jvmti!==null){let f=Ce.enumerateMethodsJvm(i,s,it(l),it(a),it(c),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ce.dealloc(f)}}else Ne(r.vm,r,f=>{let u=Ce.enumerateMethodsArt(i,s,it(l),it(a),it(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;p=JSON.parse(u.readUtf8String()).map(m=>{let b=m.loader;return m.loader=b!==0?_(h,f,ptr(b)):null,m})}finally{Ce.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return Ce.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ce.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ce.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ce.dealloc(e)}}};function si(t){Ce===null&&(Ce=su(t),ai=au(Ce,t.vm))}function su(t){let e=St(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),b=f;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(O=>{b=b.writePointer(O).add(r)});let I=f.add(s),{vm:L}=t;if(e.flavor==="art"){let O;if(n!==null)O=[0,0,0,0];else{let j=ir(L).offset;O=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let M=we(L),w=qt(L),C=I;[1,...O,M.size,M.offset.accessFlags,w.size,w.offset.accessFlags,4294967295].forEach(j=>{C=C.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,A)=>{j===void 0&&(j=NULL),C=C.writePointer(j).add(r)})}let x=new CModule(ou,{lock:d,models:p,java_api:f,art_api:I}),P={exceptions:"propagate"},F={exceptions:"propagate",scheduling:"exclusive"};return{handle:x,new:new NativeFunction(x.model_new,"pointer",["pointer","pointer","pointer"],P),has:new NativeFunction(x.model_has,"bool",["pointer","pointer"],F),find:new NativeFunction(x.model_find,"pointer",["pointer","pointer"],F),list:new NativeFunction(x.model_list,"pointer",["pointer"],F),enumerateMethodsArt:new NativeFunction(x.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],P),enumerateMethodsJvm:new NativeFunction(x.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],P),dealloc:new NativeFunction(x.dealloc,"void",["pointer"],F)}}function au(t,e){let n=St();if(n.flavor!=="art")return lu;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Ne(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function lu(t,e,n){return n(NULL)}function it(t){return t?1:0}var It=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var wt=1,Ir=256,li=65536,cu=305419896,ci=32,di=12,ui=8,pi=8,fi=4,hi=4,_i=12,du=0,uu=1,pu=2,fu=3,hu=4,_u=5,mu=6,gu=4096,yu=4097,bu=4099,Eu=8192,vu=8193,Su=8194,Iu=8195,wu=8196,Tu=8198,Au=24,Lu=28,Nu=2,Cu=24,mi=y.from([3,0,7,14,0]),vr="Ldalvik/annotation/Throws;",ku=y.from([0]);function xu(t){let e=new wr,n=Object.assign({},t);return e.addClass(n),e.build()}var wr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Ru(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,m=12,b=20,I=112;u+=I;let L=u,x=f.length*hi;u+=x;let P=u,F=p.length*fi;u+=F;let O=u,M=s.length*di;u+=M;let w=u,C=o.length*ui;u+=C;let j=u,A=i.length*pi;u+=A;let D=u,$=n.length*ci;u+=$;let Z=u,z=c.map(E=>{let k=u;return E.offset=k,u+=4+E.items.length*4,k}),q=n.reduce((E,k)=>(k.classData.constructorMethods.forEach(B=>{let[,H,Q]=B;(H&Ir)===0&&Q>=0&&(B.push(u),E.push({offset:u,superConstructor:Q}),u+=Cu)}),E),[]);a.forEach(E=>{E.offset=u,u+=16+E.methods.length*8});let ee=r.map(E=>{u=Sr(u,4);let k=u;return E.offset=k,u+=4+2*E.types.length,k}),ie=l.map(E=>{u=Sr(u,4);let k=u;return E.offset=k,u+=4+2*E.types.length,k}),ae=[],te=f.map(E=>{let k=u,V=y.from(Te(E.length)),B=y.from(E,"utf8"),H=y.concat([V,B,ku]);return ae.push(H),u+=H.length,k}),le=q.map(E=>{let k=u;return u+=mi.length,k}),ne=d.map(E=>{let k=Ou(E);return E.offset=u,u+=k.length,k}),se=n.map((E,k)=>{E.classData.offset=u;let V=Mu(E);return u+=V.length,V}),Ae=0,Ge=0;u=Sr(u,4);let X=u,ge=r.length+l.length,xe=4+(o.length>0?1:0)+2+c.length+q.length+a.length+(ge>0?1:0)+1+le.length+d.length+n.length+1,he=4+xe*_i;u+=he;let S=u-Z,N=u,g=y.alloc(N);g.write(`dex
035`),g.writeUInt32LE(N,32),g.writeUInt32LE(I,36),g.writeUInt32LE(cu,40),g.writeUInt32LE(Ae,44),g.writeUInt32LE(Ge,48),g.writeUInt32LE(X,52),g.writeUInt32LE(f.length,56),g.writeUInt32LE(L,60),g.writeUInt32LE(p.length,64),g.writeUInt32LE(P,68),g.writeUInt32LE(s.length,72),g.writeUInt32LE(O,76),g.writeUInt32LE(o.length,80),g.writeUInt32LE(o.length>0?w:0,84),g.writeUInt32LE(i.length,88),g.writeUInt32LE(j,92),g.writeUInt32LE(n.length,96),g.writeUInt32LE(D,100),g.writeUInt32LE(S,104),g.writeUInt32LE(Z,108),te.forEach((E,k)=>{g.writeUInt32LE(E,L+k*hi)}),p.forEach((E,k)=>{g.writeUInt32LE(E,P+k*fi)}),s.forEach((E,k)=>{let[V,B,H]=E,Q=O+k*di;g.writeUInt32LE(V,Q),g.writeUInt32LE(B,Q+4),g.writeUInt32LE(H!==null?H.offset:0,Q+8)}),o.forEach((E,k)=>{let[V,B,H]=E,Q=w+k*ui;g.writeUInt16LE(V,Q),g.writeUInt16LE(B,Q+2),g.writeUInt32LE(H,Q+4)}),i.forEach((E,k)=>{let[V,B,H]=E,Q=j+k*pi;g.writeUInt16LE(V,Q),g.writeUInt16LE(B,Q+2),g.writeUInt32LE(H,Q+4)}),n.forEach((E,k)=>{let{interfaces:V,annotationsDirectory:B}=E,H=V!==null?V.offset:0,Q=B!==null?B.offset:0,Se=0,pe=D+k*ci;g.writeUInt32LE(E.index,pe),g.writeUInt32LE(E.accessFlags,pe+4),g.writeUInt32LE(E.superClassIndex,pe+8),g.writeUInt32LE(H,pe+12),g.writeUInt32LE(E.sourceFileIndex,pe+16),g.writeUInt32LE(Q,pe+20),g.writeUInt32LE(E.classData.offset,pe+24),g.writeUInt32LE(Se,pe+28)}),c.forEach((E,k)=>{let{items:V}=E,B=z[k];g.writeUInt32LE(V.length,B),V.forEach((H,Q)=>{g.writeUInt32LE(H.offset,B+4+Q*4)})}),q.forEach((E,k)=>{let{offset:V,superConstructor:B}=E,H=1,Q=1,Se=1,pe=0,Ie=4;g.writeUInt16LE(H,V),g.writeUInt16LE(Q,V+2),g.writeUInt16LE(Se,V+4),g.writeUInt16LE(pe,V+6),g.writeUInt32LE(le[k],V+8),g.writeUInt32LE(Ie,V+12),g.writeUInt16LE(4208,V+16),g.writeUInt16LE(B,V+18),g.writeUInt16LE(0,V+20),g.writeUInt16LE(14,V+22)}),a.forEach(E=>{let k=E.offset,V=0,B=0,H=E.methods.length,Q=0;g.writeUInt32LE(V,k),g.writeUInt32LE(B,k+4),g.writeUInt32LE(H,k+8),g.writeUInt32LE(Q,k+12),E.methods.forEach((Se,pe)=>{let Ie=k+16+pe*8,[Me,De]=Se;g.writeUInt32LE(Me,Ie),g.writeUInt32LE(De.offset,Ie+4)})}),r.forEach((E,k)=>{let V=ee[k];g.writeUInt32LE(E.types.length,V),E.types.forEach((B,H)=>{g.writeUInt16LE(B,V+4+H*2)})}),l.forEach((E,k)=>{let V=ie[k];g.writeUInt32LE(E.types.length,V),E.types.forEach((B,H)=>{g.writeUInt16LE(B,V+4+H*2)})}),ae.forEach((E,k)=>{E.copy(g,te[k])}),le.forEach(E=>{mi.copy(g,E)}),ne.forEach((E,k)=>{E.copy(g,d[k].offset)}),se.forEach((E,k)=>{E.copy(g,n[k].classData.offset)}),g.writeUInt32LE(xe,X);let U=[[du,1,_],[uu,f.length,L],[pu,p.length,P],[fu,s.length,O]];o.length>0&&U.push([hu,o.length,w]),U.push([_u,i.length,j]),U.push([mu,n.length,D]),c.forEach((E,k)=>{U.push([bu,E.items.length,z[k]])}),q.forEach(E=>{U.push([vu,1,E.offset])}),a.forEach(E=>{U.push([Tu,1,E.offset])}),ge>0&&U.push([yu,ge,ee.concat(ie)[0]]),U.push([Su,f.length,te[0]]),le.forEach(E=>{U.push([Iu,1,E])}),d.forEach(E=>{U.push([wu,1,E.offset])}),n.forEach(E=>{U.push([Eu,1,E.classData.offset])}),U.push([gu,1,X]),U.forEach((E,k)=>{let[V,B,H]=E,Q=X+4+k*_i;g.writeUInt16LE(V,Q),g.writeUInt32LE(B,Q+4),g.writeUInt32LE(H,Q+8)});let G=new Checksum("sha1");return G.update(g.slice(m+b)),y.from(G.getDigest()).copy(g,m),g.writeUInt32LE(Vu(g,m),h),g}};function Mu(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(Te(e.length)).concat(Te(n.length)).concat(Te(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Te(s)).concat(Te(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Te(s)).concat(Te(l)).concat(Te(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Te(s)).concat(Te(l)).concat([0]),[])))}function Ou(t){let{thrownTypes:e}=t;return y.from([Nu].concat(Te(t.type)).concat([1]).concat(Te(t.value)).concat([Lu,e.length]).concat(e.reduce((n,r)=>(n.push(Au,r),n),[])))}function Ru(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(A=>{let{name:D,superClass:$,sourceFileName:Z}=A;e.add("this"),e.add(D),n.add(D),e.add($),n.add($),e.add(Z),A.interfaces.forEach(z=>{e.add(z),n.add(z)}),A.fields.forEach(z=>{let[q,ee]=z;e.add(q),e.add(ee),n.add(ee),o.push([A.name,ee,q])}),A.methods.some(([z])=>z==="<init>")||(A.methods.unshift(["<init>","V",[]]),l.add(D)),A.methods.forEach(z=>{let[q,ee,ie,ae=[],te]=z;e.add(q);let le=c(ee,ie),ne=null;if(ae.length>0){let se=ae.slice();se.sort(),ne=se.join("|");let Ae=s[ne];Ae===void 0&&(Ae={id:ne,types:se},s[ne]=Ae),e.add(vr),n.add(vr),ae.forEach(Ge=>{e.add(Ge),n.add(Ge)}),e.add("value")}if(i.push([A.name,le,q,ne,te]),q==="<init>"){a.add(D+"|"+le);let se=$+"|"+le;l.has(D)&&!a.has(se)&&(i.push([$,le,q,null,0]),a.add(se))}})});function c(A,D){let $=[A].concat(D),Z=$.join("|");if(r[Z]!==void 0)return Z;e.add(A),n.add(A),D.forEach(q=>{e.add(q),n.add(q)});let z=$.map(Uu).join("");return e.add(z),r[Z]=[Z,z,A,D],Z}let d=Array.from(e);d.sort();let p=d.reduce((A,D,$)=>(A[D]=$,A),{}),f=Array.from(n).map(A=>p[A]);f.sort(gi);let u=f.reduce((A,D,$)=>(A[d[D]]=$,A),{}),_=Object.keys(r).map(A=>r[A]);_.sort(ju);let h={},m=_.map(A=>{let[,D,$,Z]=A,z;if(Z.length>0){let q=Z.join("|");z=h[q],z===void 0&&(z={types:Z.map(ee=>u[ee]),offset:-1},h[q]=z)}else z=null;return[p[D],u[$],z]}),b=_.reduce((A,D,$)=>{let[Z]=D;return A[Z]=$,A},{}),I=Object.keys(h).map(A=>h[A]),L=o.map(A=>{let[D,$,Z]=A;return[u[D],u[$],p[Z]]});L.sort(Fu);let x=i.map(A=>{let[D,$,Z,z,q]=A;return[u[D],b[$],p[Z],z,q]});x.sort(Du);let P=Object.keys(s).map(A=>s[A]).map(A=>({id:A.id,type:u[vr],value:p.value,thrownTypes:A.types.map(D=>u[D]),offset:-1})),F=P.map(A=>({id:A.id,items:[A],offset:-1})),O=F.reduce((A,D,$)=>(A[D.id]=$,A),{}),M={},w=[],C=t.map(A=>{let D=u[A.name],$=wt,Z=u[A.superClass],z,q=A.interfaces.map(X=>u[X]);if(q.length>0){q.sort(gi);let X=q.join("|");z=M[X],z===void 0&&(z={types:q,offset:-1},M[X]=z)}else z=null;let ee=p[A.sourceFileName],ie=x.reduce((X,ge,xe)=>{let[he,S,N,g,U]=ge;return he===D&&X.push([xe,N,g,S,U]),X},[]),ae=null,te=ie.filter(([,,X])=>X!==null).map(([X,,ge])=>[X,F[O[ge]]]);te.length>0&&(ae={methods:te,offset:-1},w.push(ae));let le=L.reduce((X,ge,xe)=>{let[he]=ge;return he===D&&X.push([xe>0?1:0,wt]),X},[]),ne=p["<init>"],se=ie.filter(([,X])=>X===ne).map(([X,,,ge])=>{if(l.has(A.name)){let xe=-1,he=x.length;for(let S=0;S!==he;S++){let[N,g,U]=x[S];if(N===Z&&U===ne&&g===ge){xe=S;break}}return[X,wt|li,xe]}else return[X,wt|li|Ir,-1]}),Ae=Pu(ie.filter(([,X])=>X!==ne).map(([X,,,,ge])=>[X,ge|wt|Ir]));return{index:D,accessFlags:$,superClassIndex:Z,interfaces:z,sourceFileIndex:ee,annotationsDirectory:ae,classData:{instanceFields:le,constructorMethods:se,virtualMethods:Ae,offset:-1}}}),j=Object.keys(M).map(A=>M[A]);return{classes:C,interfaces:j,fields:L,methods:x,protos:m,parameters:I,annotationDirectories:w,annotationSets:F,throwsAnnotations:P,types:f,strings:d}}function Pu(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function gi(t,e){return t-e}function ju(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Fu(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Du(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Uu(t){let e=t[0];return e==="L"||e==="["?"L":t}function Te(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Sr(t,e){let n=t%e;return n===0?t:t+e-n}function Vu(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var yi=xu;var Bu=1,Tr=null,bi=null;function Ei(t){Tr=t}function Ar(t,e,n){let r=st(t);return r===null&&(t.indexOf("[")===0?r=Lr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=Ju(t,e,n))),Object.assign({className:t},r)}var vi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:ke,toJni:ke,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:ke,toJni:ke,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:ke,toJni:ke,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:ke,toJni:ke,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:ke,toJni:ke,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:ke,toJni:ke,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},zu=new Set(Object.values(vi).map(t=>t.name));function st(t){let e=vi[t];return e!==void 0?e:null}function Ju(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=$u(n):o=Gu(t,e,n),r[t]=o),o}function $u(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Gu(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:Qe(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,p){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),p)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Hu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Zu("["+e,n),t),{});function Zu(t,e){let n=v.prototype,r=Yu(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Qu(i,e)},fromJni(i,s,l){return Wu(i,o,s,l)},toJni(i,s){return Ku(i,o,s)}}}function Lr(t,e,n){let r=Hu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Ar(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");zu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let m=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,p))}finally{p.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),f)}return u.$dispose=qu,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=n.use(o).$borrowClassHandle(p);try{let m=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let b=0;b!==u;b++){let I=i.toJni(d[b],p);try{p.setObjectArrayElement(m,b,I)}finally{i.type==="pointer"&&p.getObjectRefType(I)===Bu&&p.deleteLocalRef(I)}p.throwIfExceptionPending()}return m}finally{h.unref(p)}}}}function qu(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Wu(t,e,n,r){if(t.isNull())return null;let o=st(e.typeName),i=n.getArrayLength(t);return new Yt(t,e,o,i,n,r)}function Ku(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=st(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)a(d.add(p*l),c(t[p]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Qu(t,e){if(t===null)return!0;if(t instanceof Yt)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=st(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Yt(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,bi)}bi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Yt.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Yt(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Tr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Tr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function Qe(t){return"L"+t.replace(/\./g,"/")+";"}function Yu(t){return t.charAt(0).toUpperCase()+t.slice(1)}function ke(t){return t}var Xu=4,{ensureClassInitialized:Si,makeMethodMangler:Ni}=Kt,ep=8,kr=1,At=2,ze=3,Nr=1,xr=2,Xt=1,Ci=2,Ii=Symbol("PENDING_USE"),wi="/data/local/tmp",{getCurrentThreadId:tn,pointerSize:Tt}=Process,be={state:"empty",factories:[],loaders:null,Integer:null},Y=null,oe=null,ki=null,xi=null,Mi=null,Oi=null,Ri=null,Ti=null,Cr=null,lt=new Map,$e=class t{static _initialize(e,n){Y=e,oe=n,ki=n.flavor==="art",n.flavor==="jvm"&&(Si=ti,Ni=ri)}static _disposeAll(e){be.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Ep(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Rr(i,e),i}constructor(){this.cacheDir=wi,this.codeCacheDir=wi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new It(10,np),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],be.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),ur(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&be.state==="ready"&&this===be.factories[0]&&Rr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Y.getEnv(),{_loader:s}=this,l=s!==null?op(e,s,i):rp(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Ii;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Ii),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=tp(),i=Object.create(jr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Si(r,a),i.$l=Ke.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Y.getEnv();return e.$clone(n)}cast(e,n,r){let o=Y.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Xt,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Xt,r,!1);return i.$r=Script.bindWeak(i,Y.makeHandleDestructor(e)),i}array(e,n){let r=Y.getEnv(),o=st(e);o!==null&&(e=o.name);let i=Lr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Y.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:Qe(l),sourceFileName:Sp(l),superClass:Qe(c.$n),interfaces:a.map(w=>Qe(w.$n)),fields:d,methods:p},u=a.slice();a.forEach(w=>{Array.prototype.slice.call(w.class.getInterfaces()).forEach(C=>{let j=this.cast(C,o).getCanonicalName();u.push(this.use(j))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(w=>{let C=this._getType(_[w]);d.push([w,C.name])});let h={},m={};u.forEach(w=>{let C=w.$borrowClassHandle(n);r.push(C);let j=C.value;w.$ownMembers.filter(A=>w[A].overloads!==void 0).forEach(A=>{let D=w[A],$=D.overloads,Z=$.map(z=>Ai(A,z.returnType,z.argumentTypes));h[A]=[D,Z,j],$.forEach((z,q)=>{let ee=Z[q];m[ee]=[z,j]})})});let b=e.methods||{},L=Object.keys(b).reduce((w,C)=>{let j=b[C],A=C==="$init"?"<init>":C;return j instanceof Array?w.push(...j.map(D=>[A,D])):w.push([A,j]),w},[]),x=[];L.forEach(([w,C])=>{let j=ze,A,D,$=[],Z;if(typeof C=="function"){let ie=h[w];if(ie!==void 0&&Array.isArray(ie)){let[ae,te,le]=ie;if(te.length>1)throw new Error(`More than one overload matching '${w}': signature must be specified`);delete m[te[0]];let ne=ae.overloads[0];j=ne.type,A=ne.returnType,D=ne.argumentTypes,Z=C;let se=n.toReflectedMethod(le,ne.handle,0),Ae=s(n.handle,se,i.getGenericExceptionTypes);$=Pr(n,Ae).map(Qe),n.deleteLocalRef(Ae),n.deleteLocalRef(se)}else A=this._getType("void"),D=[],Z=C}else{if(C.isStatic&&(j=At),A=this._getType(C.returnType||"void"),D=(C.argumentTypes||[]).map(te=>this._getType(te)),Z=C.implementation,typeof Z!="function")throw new Error("Expected a function implementation for method: "+w);let ie=Ai(w,A,D),ae=m[ie];if(ae!==void 0){let[te,le]=ae;delete m[ie],j=te.type,A=te.returnType,D=te.argumentTypes;let ne=n.toReflectedMethod(le,te.handle,0),se=s(n.handle,ne,i.getGenericExceptionTypes);$=Pr(n,se).map(Qe),n.deleteLocalRef(se),n.deleteLocalRef(ne)}}let z=A.name,q=D.map(ie=>ie.name),ee="("+q.join("")+")"+z;p.push([w,z,q,$,j===At?ep:0]),x.push([w,ee,j,A,D,Z])});let P=Object.keys(m);if(P.length>0)throw new Error("Missing implementation for: "+P.join(", "));let F=en.fromBuffer(yi(f),this);try{F.load()}finally{F.file.delete()}let O=this.use(e.name),M=L.length;if(M>0){let w=3*Tt,C=Memory.alloc(M*w),j=[],A=[];x.forEach(([Z,z,q,ee,ie,ae],te)=>{let le=Memory.allocUtf8String(Z),ne=Memory.allocUtf8String(z),se=Pi(Z,O,q,ee,ie,ae);C.add(te*w).writePointer(le),C.add(te*w+Tt).writePointer(ne),C.add(te*w+2*Tt).writePointer(se),A.push(le,ne),j.push(se)});let D=O.$borrowClassHandle(n);r.push(D);let $=D.value;n.registerNatives($,C,M),n.throwIfExceptionPending(),O.$nativeMethods=j}return O}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Y.getEnv(),{flavor:o}=oe;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=oe["art::gc::Heap::VisitObjects"]===void 0;if(i&&oe["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ne(Y,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=oe,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((b,I,L,x)=>(L.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let p=Memory.alloc(8);p.writeS64(c);let f=Memory.alloc(Xu),u=Memory.alloc(Tt);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),m=[];for(let b=0;b!==_;b++)m.push(h.add(b*Tt).readPointer());i.deallocate(h);try{for(let b of m){let I=this.cast(b,o);if(r.onMatch(I)==="stop")break}r.onComplete()}finally{m.forEach(b=>{n.deleteLocalRef(b)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=bt.$new(r,Y),l,a=i.$borrowClassHandle(n);try{let f=oe["art::JavaVMExt::DecodeGlobal"](oe.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(n)}let c=0,d=yt.$new();oe["art::gc::Heap::GetInstances"](oe.artHeap,s,l,c,d);let p=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=oe["art::JavaVMExt::AddGlobalRef"],a=oe.vm,c,d=i.$borrowClassHandle(n);try{c=oe["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let p=gr(c,f=>{s.push(l(a,r,f))});oe["art::gc::Heap::VisitObjects"](oe.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(oe.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return oe.addLocalReference=d,Y.perform(p=>{i(this,p)}),"stop"},onError(a){},onComplete(){oe.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=Kt,c=l.handle.add(a).readPointer(),d,p=o.$borrowClassHandle(l);try{d=oe.dvmDecodeIndirectRef(c,p.value)}finally{p.unref(l)}let f=d.toMatchPattern(),u=oe.dvmHeapSourceGetBase(),h=oe.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(m,b)=>{oe.dvmIsValidObject(m)&&Y.perform(I=>{let L=I.handle.add(a).readPointer(),x,P=oe.addLocalReference(L,m);try{x=s.cast(P,o)}finally{I.deleteLocalRef(P)}if(r.onMatch(x)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new en(e,null,this)}_getType(e,n=!0){return Ar(e,n,this)}};function tp(){return function(t,e,n,r){return jr.call(this,t,e,n,r)}}function jr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Y.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,xi)}xi={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(jr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Y.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$s.$C;return new e(this.$h,Ci,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Y.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=ip(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Y.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Y.getEnv(),o=this.$borrowClassHandle(r);try{n=sp(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Fr(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Y.getEnv(),l=this.$borrowClassHandle(s);try{n=ap(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Fr(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Fr.prototype.ref=function(){return this.refs++,this};Fr.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function np(t,e){t.unref(e)}function rp(t){let e=t.replace(/\./g,"/");return function(n){let r=tn();Fi(r);try{return n.findClass(e)}finally{Di(r)}}}function op(t,e,n){return Cr===null&&(Ti=n.vaMethod("pointer",["pointer"]),Cr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=tn();Fi(i);try{let s=Ti(r.handle,e.$h,Cr,o);return r.throwIfExceptionPending(),s}finally{Di(i),r.deleteLocalRef(o)}}}function ip(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function sp(t,e,n){let{$n:r,$f:o}=e,i=vp(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let b,I,L=n.getObjectArrayElement(_,m);try{b=n.fromReflectedMethod(L),I=a(n.handle,L,l.getGenericParameterTypes)}finally{n.deleteLocalRef(L)}let x;try{x=Pr(n,I).map(P=>o._getType(P))}finally{n.deleteLocalRef(I)}d.push(at(i,e,kr,b,f,x,n)),p.push(at(i,e,ze,b,u,x,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let b=n.javaLangObject(),I=n.getMethodId(b,"<init>","()V");d.push(at(i,e,kr,I,f,[],n)),p.push(at(i,e,ze,I,u,[],n))}}finally{n.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:Mr(d),initOnly:Mr(p)}}function ap(t,e,n,r,o){return e.startsWith("m")?lp(t,e,n,r,o):gp(t,e,n,r,o)}function lp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?At:ze,_=ptr(f.substr(1)),h,m=[],b=o.toReflectedMethod(n,_,u===At?1:0);try{let I=!!c(o.handle,b,l.isVarArgs),L=a(o.handle,b,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(L))}finally{o.deleteLocalRef(L)}let x=a(o.handle,b,l.getParameterTypes);try{let P=o.getArrayLength(x);for(let F=0;F!==P;F++){let O=o.getObjectArrayElement(x,F),M;try{M=I&&F===P-1?o.getArrayTypeName(O):o.getTypeName(O)}finally{o.deleteLocalRef(O)}let w=i._getType(M);m.push(w)}}finally{o.deleteLocalRef(x)}}catch{return null}finally{o.deleteLocalRef(b)}return at(t,r,u,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&hp(d);let p=Mr(d);return function(f){return p}}function Mr(t){let e=cp();return Object.setPrototypeOf(e,Mi),e._o=t,e}function cp(){let t=function(){return t.invoke(this,arguments)};return t}Mi=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Or(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Ye(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Ye(this),this._o[0].implementation},set(t){Ye(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Ye(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Ye(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Ye(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Ye(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===ze&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Or(this.methodName,this.overloads,"argument types do not match any of:")}}});function Ai(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Ye(t){let e=t._o;e.length>1&&Or(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Or(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function at(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=Y.getEnv());let d,p;return n===ze?(d=s.vaMethod(a,c,l),p=s.nonvirtualVaMethod(a,c,l)):n===At?(d=s.staticVaMethod(a,c,l),p=d):(d=s.constructor(c,l),p=d),dp([t,e,n,r,o,i,d,p])}function dp(t){let e=up();return Object.setPrototypeOf(e,Oi),e._p=t,e}function up(){let t=function(){return t.invoke(this,arguments)};return t}Oi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===kr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Y),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,p=Pi(i,s,l,c,d,t,this),f=Ni(a);p._m=f,this._r=p,f.replace(p,l===ze,d,Y,oe),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return at(...e,null,t)}},invoke:{value(t,e){let n=Y.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===ze,c=e.length,d=2+c;n.pushLocalFrame(d);let p=null;try{let f;a?f=t.$getHandle():(p=t.$borrowClassHandle(n),f=p.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,oe),ki&&l._c.has(tn())&&(_=Ci));let h=[n.handle,f,u];for(let I=0;I!==c;I++)h.push(s[I].toJni(e[I],n));let m;_===Xt?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let b=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(b,n,!0)}finally{p!==null&&p.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Pi(t,e,n,r,o,i,s=null){let l=new Set,a=pp([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function pp(t){return function(){return fp(arguments,t)}}function fp(t,e){let n=new v(t[0],Y),[r,o,i,s,l,a,c,d]=e,p=[],f;if(i===ze){let h=o.$C;f=new h(t[1],Xt,n,!1)}else f=o;let u=tn();n.pushLocalFrame(3);let _=!0;Y.link(u,n);try{d.add(u);let h;c===null||!lt.has(u)?h=a:h=c;let m=[],b=t.length-2;for(let x=0;x!==b;x++){let F=l[x].fromJni(t[2+x],n,!1);m.push(F),p.push(F)}let I=h.apply(f,m);if(!s.isCompatible(I))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let L=s.toJni(I,n);return s.type==="pointer"&&(L=n.popLocalFrame(L),_=!1,p.push(I)),L}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{Y.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function hp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(_p([e,n]))}function _p(t){let e=mp();return Object.setPrototypeOf(e,Ri),e._p=t,e}function mp(){return function(){return this}}Ri=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function gp(t,e,n,r,o){let i=e[2]==="s"?Nr:xr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Nr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let p,f,u=d.type;return i===Nr?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),yp([i,d,s,p,f])}function yp(t){return function(e){return new ji([e].concat(t))}}function ji(t){this._p=t}Object.defineProperties(ji.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Y.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===xr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Y.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===xr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var en=class t{static fromBuffer(e,n){let r=Li(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),bp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Y.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Li(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Li(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function bp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Ep(){switch(be.state){case"empty":{be.state="pending";let t=be.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");be.loaders=e.$new(),be.Integer=n;let r=t.loader;return r!==null&&Rr(t,r),be.state="ready",be}case"pending":do Thread.sleep(.05);while(be.state==="pending");return be;case"ready":return be}}function Rr(t,e){let{factories:n,loaders:r,Integer:o}=be,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Fi(t){let e=lt.get(t);e===void 0&&(e=0),e++,lt.set(t,e)}function Di(t){let e=lt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?lt.delete(t):lt.set(t,e)}function vp(t){return t.slice(t.lastIndexOf(".")+1)}function Pr(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Sp(t){let e=t.split(".");return e[e.length-1]+".java"}var Ip=4,Ui=Process.pointerSize,Dr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=$e,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=St(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Re(e);return this.vm=n,Ei(n),$e._initialize(n,e),this.classFactory=new $e,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{$e._disposeAll(n),v.dispose(n)}),Script.nextTick(()=>{Re.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Et()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ye("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Ip),l=Memory.alloc(Ui);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let p=0;p!==a;p++)d.push(c.add(p*Ui).readPointer());o.deallocate(c);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ne(n,o,l=>{let a=lr(c=>{let d=i(s,l,c);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ne(r,i,p=>{let f=cr(u=>(a.push(c(d,p,u)),!0));ar(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(p=>{let f=n.cast(p,l);e.onMatch(f)})}finally{a.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),p=a*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let b=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(b)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Ke.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Vi(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Vi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,Bi(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];c.implementation=function(...d){let p=c.call(this,...d);return!i&&s==="early"&&(i=!0,Bi(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return dr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return hr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return _r(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return fr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Vi(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Bi(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var Ur=new Dr;Script.bindWeak(Ur,()=>{Ur._dispose()});var me=Ur;var wp="[LINGFANS_ACTIVITYVIEW_PERMISSION] profile=F520M",rn="F520M",Fe="opensource-activityview_permission_f520m_hook@e04d0058e9c1df33",on=["com.zzh.superlingfans"],sn=["com.zzh.launcher50s.alpha"],Xi="LingFansSystemAlertActivityView",Vr="LegacyActivityView",Tp=1e3,zi="android",Ap=64,Lp=1024,es="__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_VERSION__",ts="__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_PROFILE__",ns="__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_METHODS__",Np="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__",Cp="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__",kp="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__",Ji=Fe,$i="F520M",Br="debug.lf.floating_av_enabled",zr="debug.lf.floating_av_native_enabled",xp="debug.lf.av_hook_state",rs="debug.lf.av_hook_pid",os="debug.lf.av_hook_version",Mp="debug.lf.av_hook_methods",Op="debug.lf.av_hook_profile",Rp="debug.lf.floating_av_permission_state",is="debug.lf.floating_av_permission_pid",ss="debug.lf.floating_av_permission_version",Pp="debug.lf.floating_av_permission_methods",jp="debug.lf.floating_av_permission_profile",Fp="debug.lf.av_f520m_hook_state",Dp="debug.lf.av_f520m_hook_pid",Up="debug.lf.av_f520m_hook_version",Vp="debug.lf.av_f520m_hook_methods",Bp="debug.lf.av_f520m_hook_profile",Jr="installed",zp="debug.lf.floating_av_displays",Jp="debug.lf.floating_av_targets",$r="a13_display_createVirtualDisplayInternal",Gr="a13_display_createVirtualDisplayLocked",Hr="a13_atms_isActivityStartAllowedOnDisplay",Zr="a13_root_canLaunchOnDisplay",qr="a13_input_injectInputEvent",Wr="a13_input_injectInputEventToTarget",Kr="a13_display_releaseVirtualDisplayLocked",Qr="a13_display_virtualDisplayDevice_binderDied",Yr="a13_am_getTasks",Xr="a13_am_removeTask",as={di:$r,dl:Gr,at:Hr,r:Zr,i:qr,it:Wr,dr:Kr,db:Qr,gt:Yr,rt:Xr},$p=["di","dl","dr","db","at","r","i","it","gt","rt"];function J(t){console.log(`${wp} ${t}`);try{me.use("android.util.Log").i("LingFansAVPermission",t)}catch{}}function Gi(t){return Array.from(t).sort().join(",")}function ls(t){return`a13:${$p.filter(e=>t.has(as[e])).join(",")}`}function cs(t){return t.has($r)&&t.has(Gr)&&t.has(Hr)&&t.has(Zr)&&t.has(qr)&&t.has(Wr)&&t.has(Kr)&&t.has(Qr)&&t.has(Yr)&&t.has(Xr)}function ds(){let t=globalThis[ns],e=new Set;if(typeof t!="string")return e;let n=t.trim();return n.startsWith("a13:")&&(n=n.substring(4)),n.split(",").forEach(r=>{let o=r.trim();o.length>0&&e.add(as[o]||o)}),e}function Gp(){let t=globalThis;return t[es]===Fe&&t[ts]===rn&&cs(ds())}function je(t,e,n){try{t.set(e,n)}catch(r){J(`hook_mark_write_failed name=${e} error=${r}`)}try{if(String(t.get(e,""))===n)return}catch(r){J(`hook_mark_read_failed name=${e} error=${r}`)}J(`LF_LF_PROP:${e}=${n}`)}function Hi(t,e){let n=globalThis,r=ls(e);n[es]=Fe,n[ts]=rn,n[ns]=r,je(t,Rp,Jr),je(t,is,String(Process.id)),je(t,ss,Fe),je(t,jp,rn),je(t,Pp,r),je(t,Fp,Jr),je(t,Dp,String(Process.id)),je(t,Up,Fe),je(t,Vp,r),je(t,Bp,rn)}function Zi(t,e){let n=globalThis,r=ls(e);n[Np]=Ji,n[Cp]=$i,n[kp]=r,t.set(xp,Jr),t.set(rs,String(Process.id)),t.set(os,Ji),t.set(Op,$i),t.set(Mp,r)}function nn(t){return String(t.get(zr,"0"))==="1"}function Xe(t){return String(t.get(Br,"0"))==="1"}function Hp(t){if(t===null)return!1;for(let e=0;e<t.length;e+=1)if(on.indexOf(String(t[e]))>=0)return!0;return!1}function Zp(t){if(t===null)return!1;for(let e=0;e<t.length;e+=1)if(sn.indexOf(String(t[e]))>=0)return!0;return!1}function qi(t){return t!=null&&on.indexOf(String(t))>=0}function Wi(t){return t!=null&&sn.indexOf(String(t))>=0}function Ki(t){return String(t)===Xi}function Qi(t){if(t==null)return-1;try{return Number(t.getDisplayId())}catch{return-1}}function Yi(t){if(t==null)return"";try{return String(t.getClass().getName())}catch{return""}}function qp(){let t=me.use("android.os.Binder"),e=me.use("android.app.AppGlobals"),n=me.use("android.os.SystemProperties"),o=me.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").class.getDeclaredField("mUniqueIndex");if(o.setAccessible(!0),Gp()){let S=ds();Hi(n,S),Zi(n,S),J("hooks_already_installed");return}let i=String(n.get(ss,"")),s=Number(n.get(is,"0")),l=String(n.get(os,"")),a=Number(n.get(rs,"0"));if(s===Process.id&&i===Fe||a===Process.id&&l===Fe)throw new Error("shared_activityview_runtime_already_installed");if(s===Process.id&&i.length>0&&i!==Fe||a===Process.id&&l.length>0&&l!==Fe)throw new Error("existing_activityview_runtime_requires_migration_restart");String(n.get(Br,""))===""&&n.set(Br,"0"),String(n.get(zr,""))===""&&n.set(zr,"0");let p=e.getPackageManager(),f=new Set,u=new Map,_=new Set,h=new Map,m=new Set,b=new Set,I=[],L=new Map;function x(){n.set(zp,Array.from(m).sort((S,N)=>S-N).join(","))}function P(){n.set(Jp,Array.from(L.entries()).filter(([,S])=>m.has(S)).map(([S,N])=>`${S}=${N}`).join(","))}function F(){for(let S=0;S<on.length;S+=1){let N=on[S];try{let g=Number(p.getPackageUid(N,0,0));g>=0&&(f.add(g),u.set(g,!0))}catch(g){J(`host_uid_resolve_failed package=${N} error=${g}`)}}for(let S=0;S<sn.length;S+=1){let N=sn[S];try{let g=Number(p.getPackageUid(N,0,0));g>=0&&(_.add(g),h.set(g,!0))}catch(g){J(`launcher_uid_resolve_failed package=${N} error=${g}`)}}}function O(S){try{let N=p.getPackagesForUid(S);if(N===null)return null;let g=[];for(let U=0;U<N.length;U+=1)g.push(String(N[U]));return g}catch(N){return J(`packagesForUid_failed uid=${S} error=${N}`),null}}function M(S){if(f.has(S))return!0;let N=u.get(S);if(N!==void 0)return N;let g=Hp(O(S));return u.set(S,g),g&&f.add(S),g}function w(S){if(_.has(S))return!0;let N=h.get(S);if(N!==void 0)return N;let g=Zp(O(S));return h.set(S,g),g&&_.add(S),g}function C(S){try{return S==null?-1:Number(o.getInt(S))}catch{return-1}}function j(S){let N=new Set;try{let g=S.mVirtualDisplayDevices.value,U=Number(g.size());for(let G=0;G<U;G+=1){let E=C(g.valueAt(G));E>=0&&N.add(E)}}catch(g){J(`floating_display_device_snapshot_failed error=${g}`)}return N}function A(S,N){try{let g=S.mVirtualDisplayDevices.value,U=Number(g.size()),G=[];for(let E=0;E<U;E+=1){let k=g.valueAt(E),V=C(k);V>=0&&!N.has(V)&&G.push(k)}if(G.length===1)return G[0];J(`floating_display_device_create_delta_invalid count=${G.length}`)}catch(g){J(`floating_display_device_create_delta_failed error=${g}`)}return null}function D(S,N){let g=C(S);if(g<0||N<=0){J(`floating_display_device_track_skipped displayId=${N} uniqueIndex=${g}`);return}I.push({deviceUniqueIndex:g,displayId:N}),J(`floating_display_device_tracked displayId=${N} uniqueIndex=${g}`)}function $(S,N){let g=I.findIndex(E=>E.deviceUniqueIndex===S);if(g<0){J(`floating_display_cleanup_miss reason=${N} uniqueIndex=${S} tracked=${I.map(E=>`${E.displayId}:${E.deviceUniqueIndex}`).join("|")||"none"}`);return}let G=I.splice(g,1)[0].displayId;J(`floating_display_device_matched reason=${N} displayId=${G} uniqueIndex=${S}`),m.delete(G);for(let[E,k]of L.entries())k===G&&(L.delete(E),J(`managed_target_unbound package=${E} displayId=${G}`));x(),P(),J(`untrack_floating_display reason=${N} displayId=${G}`)}function Z(S,N){$(C(S),N)}function z(S,N){try{let g=Number(S),U=Number.isFinite(g)?g:Number(S.getDisplay().getDisplayId());U>0&&(m.add(U),x(),J(`track_floating_display reason=${N} displayId=${U}`))}catch(g){J(`track_floating_display_failed reason=${N} class=${Yi(S)} error=${g}`)}}function q(S,N){try{let g=Number(S),U=Number.isFinite(g)?g:Number(S.getDisplay().getDisplayId());U>0&&(b.add(U),J(`track_native_display reason=${N} displayId=${U}`))}catch(g){J(`track_native_display_failed reason=${N} class=${Yi(S)} error=${g}`)}}function ee(S){return S>0&&m.has(S)}function ie(S,N){return Xe(n)&&M(N)&&ee(S)}function ae(S,N){return nn(n)&&S>0&&b.has(S)&&w(N)}function te(S,N){if(!Xe(n)||!ee(S))return!1;let g=O(N)||[];for(let U of g){let G=L.get(U);if(G!==void 0&&!m.has(G)){L.delete(U),P();continue}if(G===S)return!0}return!1}function le(S,N,g){if(S.length===0||!ee(N))return!1;let U=L.get(S);return L.set(S,N),U!==N&&(P(),J(`managed_target_bound package=${S} displayId=${N} reason=${g}`)),!0}function ne(S){if(S==null)return"";try{let N=S.getComponent();if(N!==null)return String(N.getPackageName());let g=S.getPackage();return g===null?"":String(g)}catch(N){return J(`intent_package_resolve_failed error=${N}`),""}}function se(S,N){return ie(S,N)||ae(S,N)||te(S,N)}function Ae(){try{let N=me.use("android.hardware.display.DisplayManagerGlobal").getInstance(),g=N.getDisplayIds();for(let U=0;U<g.length;U+=1){let G=Number(g[U]),E=N.getDisplayInfo(G);if(E===null)continue;let k=String(E.name.value);k===Xi?m.add(G):k===Vr&&b.add(G)}J(`existing_displays_recovered floating=${Array.from(m).join("|")||"none"} native=${Array.from(b).join("|")||"none"}`),x(),P()}catch(S){J(`existing_displays_recover_failed error=${S}`)}}function Ge(S){let N=me.use("com.android.server.display.DisplayManagerService"),g=N.createVirtualDisplayInternal.overload("android.hardware.display.VirtualDisplayConfig","android.hardware.display.IVirtualDisplayCallback","android.media.projection.IMediaProjection","android.companion.virtual.IVirtualDevice","android.window.DisplayWindowPolicyController","java.lang.String");g.implementation=function(B,H,Q,Se,pe,Ie){let Me=B===null?"":String(B.getName()),De=Xe(n)&&qi(Ie)&&Ki(Me),Lt=nn(n)&&Wi(Ie)&&Me===Vr;if(De||Lt){let Nt=De?this.mVirtualDisplayAdapter.value:null,Ct=De?j(Nt):new Set;J(`patch_createVirtualDisplayInternal package=${String(Ie)} name=${Me}`);let ct=t.clearCallingIdentity();try{let kt=Number(g.call(this,B,H,Q,Se,pe,zi));return De?(z(kt,"createVirtualDisplayInternal"),D(A(Nt,Ct),kt)):q(kt,"createVirtualDisplayInternal"),kt}finally{t.restoreCallingIdentity(ct)}}return Number(g.call(this,B,H,Q,Se,pe,Ie))},S.add($r),J("hook_installed method=DisplayManagerService.createVirtualDisplayInternal");let U=N.createVirtualDisplayLocked.overload("android.hardware.display.IVirtualDisplayCallback","android.media.projection.IMediaProjection","int","java.lang.String","android.view.Surface","int","android.hardware.display.VirtualDisplayConfig");U.implementation=function(B,H,Q,Se,pe,Ie,Me){let De=Me===null?"":String(Me.getName()),Lt=Xe(n)&&qi(Se)&&Ki(De),Nt=nn(n)&&Wi(Se)&&De===Vr;if(Lt||Nt){let Ct=Number(Ie)|Ap|Lp;J(`patch_createVirtualDisplayLocked package=${String(Se)} flags=${Ie} patchedFlags=${Ct}`);let ct=Number(U.call(this,B,H,Tp,zi,pe,Ct,Me));return Lt?z(ct,"createVirtualDisplayLocked"):q(ct,"createVirtualDisplayLocked"),ct}return Number(U.call(this,B,H,Q,Se,pe,Ie,Me))},S.add(Gr),J("hook_installed method=DisplayManagerService.createVirtualDisplayLocked");let E=me.use("com.android.server.display.VirtualDisplayAdapter").releaseVirtualDisplayLocked.overload("android.os.IBinder");E.implementation=function(B){let H=E.call(this,B);return Z(H,"releaseVirtualDisplayLocked"),H},S.add(Kr),J("hook_installed method=VirtualDisplayAdapter.releaseVirtualDisplayLocked");let V=me.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").binderDied.overload();V.implementation=function(){let B=C(this);try{V.call(this)}finally{$(B,"VirtualDisplayDevice.binderDied")}},S.add(Qr),J("hook_installed method=VirtualDisplayDevice.binderDied")}function X(S){let g=me.use("com.android.server.wm.ActivityTaskManagerService").isActivityStartAllowedOnDisplay.overload("int","android.content.Intent","java.lang.String","int");g.implementation=function(E,k,V,B){let H=Number(t.getCallingUid());return M(H)&&le(ne(k),Number(E),"ActivityTaskManagerService.isActivityStartAllowedOnDisplay"),g.call(this,E,k,V,B)?!0:se(Number(E),H)?(J(`allow_atms_activity_start displayId=${E} uid=${H} userId=${B}`),!0):!1},S.add(Hr),J("hook_installed method=ActivityTaskManagerService.isActivityStartAllowedOnDisplay");let G=me.use("com.android.server.wm.RootWindowContainer").canLaunchOnDisplay.overload("com.android.server.wm.ActivityRecord","int");G.implementation=function(E,k){try{let B=E===null?"":String(E.packageName.value),H=Number(E===null?t.getCallingUid():E.launchedFromUid.value);M(H)&&le(B,Number(k),"RootWindowContainer.canLaunchOnDisplay")}catch(B){J(`root_managed_target_bind_failed displayId=${k} error=${B}`)}if(G.call(this,E,k))return!0;let V=Number(t.getCallingUid());try{let B=Number(E.launchedFromUid.value);B>0&&(V=B)}catch{}return se(Number(k),V)?(J(`allow_root_launch displayId=${k} uid=${V}`),!0):!1},S.add(Zr),J("hook_installed method=RootWindowContainer.canLaunchOnDisplay")}function ge(S){let N=me.use("com.android.server.input.InputManagerService"),g=N.injectInputEvent.overload("android.view.InputEvent","int");g.implementation=function(G,E){let k=Qi(G),V=Number(t.getCallingUid());if(ie(k,V)||ae(k,V)){let B=t.clearCallingIdentity();try{return!!g.call(this,G,E)}finally{t.restoreCallingIdentity(B)}}return!!g.call(this,G,E)},S.add(qr),J("hook_installed method=InputManagerService.injectInputEvent");let U=N.injectInputEventToTarget.overload("android.view.InputEvent","int","int");U.implementation=function(G,E,k){let V=Qi(G),B=Number(t.getCallingUid());if(ie(V,B)||ae(V,B)){let H=t.clearCallingIdentity();try{return!!U.call(this,G,E,k)}finally{t.restoreCallingIdentity(H)}}return!!U.call(this,G,E,k)},S.add(Wr),J("hook_installed method=InputManagerService.injectInputEventToTarget")}function xe(S){let N=me.use("com.android.server.am.ActivityManagerService"),g=N.getTasks.overload("int");g.implementation=function(G){let E=Number(t.getCallingUid());if(Xe(n)&&M(E)){J(`allow_get_tasks uid=${E} maxNum=${G}`);let k=t.clearCallingIdentity();try{return g.call(this,G)}finally{t.restoreCallingIdentity(k)}}return g.call(this,G)},S.add(Yr),J("hook_installed method=ActivityManagerService.getTasks");let U=N.removeTask.overload("int");U.implementation=function(G){let E=Number(t.getCallingUid());if(Xe(n)&&M(E)){J(`allow_remove_task uid=${E} taskId=${G}`);let k=t.clearCallingIdentity();try{return!!U.call(this,G)}finally{t.restoreCallingIdentity(k)}}return!!U.call(this,G)},S.add(Xr),J("hook_installed method=ActivityManagerService.removeTask")}F(),Ae();let he=new Set;if(Ge(he),X(he),ge(he),xe(he),!cs(he))throw new Error(`ActivityView Android 13 hook methods incomplete: ${Gi(he)}`);Hi(n,he),Zi(n,he),J(`shared_hooks_installed version=${Fe} methods=${Gi(he)}`),J(`runtime_switches floating=${Xe(n)} native=${nn(n)}`)}J(`pid=${Process.id} arch=${Process.arch}`);me.available?me.perform(()=>{J(`java_available android=${me.androidVersion}`),qp()}):J("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: activityview_permission_f520m_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-activityview_permission_f520m_hook@e04d0058e9c1df33 */
/* LINGFANS_PLAN_BINDING: plan.av_f520m_hook|runtime.av_f520m_hook.6fa387fdb84bd591 */
