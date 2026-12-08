"use strict";(()=>{var ds=Object.defineProperty;var us=(t,e)=>{for(var n in e)ds(t,n,{get:e[n],enumerable:!0})};var Oe=[],Le=[],on="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=on.length;t<e;++t)Oe[t]=on[t],Le[on.charCodeAt(t)]=t;Le[45]=62;Le[95]=63;function ps(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function fs(t,e,n){return(e+n)*3/4-n}function Yr(t){let e=ps(t),n=e[0],r=e[1],o=new Uint8Array(fs(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Le[t.charCodeAt(l)]<<18|Le[t.charCodeAt(l+1)]<<12|Le[t.charCodeAt(l+2)]<<6|Le[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Le[t.charCodeAt(l)]<<2|Le[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Le[t.charCodeAt(l)]<<10|Le[t.charCodeAt(l+1)]<<4|Le[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function hs(t){return Oe[t>>18&63]+Oe[t>>12&63]+Oe[t>>6&63]+Oe[t&63]}function _s(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(hs(i))}return r.join("")}function sn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(_s(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Oe[i>>2]+Oe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Oe[i>>10]+Oe[i>>4&63]+Oe[i<<2&63]+"=")}return r.join("")}function ct(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,p=n?o-1:0,f=n?-1:1,u=t[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+p],p+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function an(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+p>=1?e+=f/a:e+=f*Math.pow(2,1-p),e*a>=2&&(s++,a/=2),s+p>=d?(l=0,s=d):s+p>=1?(l=(e*a-1)*Math.pow(2,o),s=s+p):(l=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=h*128}var ys={INSPECT_MAX_BYTES:50},ln=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Fe(t){if(t>ln)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return pn(t)}return no(t,e,n)}y.poolSize=8192;function no(t,e,n){if(typeof t=="string")return Es(t,e);if(ArrayBuffer.isView(t))return vs(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return dn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=Ss(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return no(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function ro(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function bs(t,e,n){return ro(t),t<=0?Fe(t):e!==void 0?typeof n=="string"?Fe(t).fill(e,n):Fe(t).fill(e):Fe(t)}y.alloc=function(t,e,n){return bs(t,e,n)};function pn(t){return ro(t),Fe(t<0?0:fn(t)|0)}y.allocUnsafe=function(t){return pn(t)};y.allocUnsafeSlow=function(t){return pn(t)};function Es(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=oo(t,e)|0,r=Fe(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function cn(t){let e=t.length<0?0:fn(t.length)|0,n=Fe(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function vs(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return dn(e.buffer,e.byteOffset,e.byteLength)}return cn(t)}function dn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function Ss(t){if(y.isBuffer(t)){let e=fn(t.length)|0,n=Fe(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Fe(0):cn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return cn(t.data)}function fn(t){if(t>=ln)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+ln.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function oo(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return un(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return ho(t).length;default:if(o)return r?-1:un(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=oo;function Is(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Os(this,e,n);case"utf8":case"utf-8":return so(this,e,n);case"ascii":return xs(this,e,n);case"latin1":case"binary":return Ms(this,e,n);case"base64":return Cs(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Rs(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function Ge(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)Ge(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)Ge(this,n,n+3),Ge(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)Ge(this,n,n+7),Ge(this,n+1,n+6),Ge(this,n+2,n+5),Ge(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?so(this,0,e):Is.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=ys.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let p=0;p<a;++p)if(c[p]!==d[p]){s=c[p],l=d[p];break}return s<l?-1:l<s?1:0};function io(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:Xr(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Xr(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Xr(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let p=0;p<l;p++)if(a(t,c+p)!==a(e,p)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return io(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return io(this,e,n,r,!1)};function ws(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function As(t,e,n,r){return kt(un(e,t.length-n),t,n,r)}function Ts(t,e,n,r){return kt(Ds(e),t,n,r)}function Ls(t,e,n,r){return kt(ho(e),t,n,r)}function Ns(t,e,n,r){return kt(Us(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return ws(this,e,n,r);case"utf8":case"utf-8":return As(this,e,n,r);case"ascii":case"latin1":case"binary":return Ts(this,e,n,r);case"base64":return Ls(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ns(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Cs(t,e,n){return e===0&&n===t.length?sn(t):sn(t.slice(e,n))}function so(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,p;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(p=(i&31)<<6|a&63,p>127&&(s=p));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(p=(i&15)<<12|(a&63)<<6|c&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(p=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return ks(r)}var eo=4096;function ks(t){let e=t.length;if(e<=eo)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=eo));return n}function xs(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Ms(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Os(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Vs[t[i]];return o}function Rs(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function fe(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),ct(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),ct(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),ct(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),ct(this,e,!1,52,8)};function Ee(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ee(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ee(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function ao(t,e,n,r,o){fo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function lo(t,e,n,r,o){fo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return ao(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return lo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ee(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ee(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ee(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return ao(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return lo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function co(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function uo(t,e,n,r,o){return e=+e,n=n>>>0,o||co(t,e,n,4,34028234663852886e22,-34028234663852886e22),an(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return uo(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return uo(this,e,n,!1,r)};function po(t,e,n,r,o){return e=+e,n=n>>>0,o||co(t,e,n,8,17976931348623157e292,-17976931348623157e292),an(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return po(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return po(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var Xe={};function hn(t,e,n){Xe[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}hn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);hn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);hn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=to(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=to(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function to(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Ps(t,e,n){et(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&dt(e,t.length-(n+1))}function fo(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new Xe.ERR_OUT_OF_RANGE("value",l,t)}Ps(r,o,i)}function et(t,e){if(typeof t!="number")throw new Xe.ERR_INVALID_ARG_TYPE(e,"number",t)}function dt(t,e,n){throw Math.floor(t)!==t?(et(t,n),new Xe.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new Xe.ERR_BUFFER_OUT_OF_BOUNDS:new Xe.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var js=/[^+/0-9A-Za-z-_]/g;function Fs(t){if(t=t.split("=")[0],t=t.trim().replace(js,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function un(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Ds(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Us(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function ho(t){return Yr(Fs(t))}function kt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Vs=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var Wt={};us(Wt,{ArtMethod:()=>Bt,ArtStackVisitor:()=>Zn,DVM_JNI_ENV_OFFSET_SELF:()=>jo,HandleVector:()=>gt,VariableSizedHandleScope:()=>yt,backtrace:()=>lr,deoptimizeBootImage:()=>fr,deoptimizeEverything:()=>pr,deoptimizeMethod:()=>ur,ensureClassInitialized:()=>cc,getAndroidApiLevel:()=>ce,getAndroidVersion:()=>bt,getApi:()=>K,getArtApexVersion:()=>tr,getArtClassSpec:()=>rr,getArtFieldSpec:()=>Zt,getArtMethodSpec:()=>we,getArtThreadFromEnv:()=>qt,getArtThreadSpec:()=>rt,makeArtClassLoaderVisitor:()=>ar,makeArtClassVisitor:()=>sr,makeMethodMangler:()=>nd,makeObjectVisitorPredicate:()=>_r,revertGlobalPatches:()=>cr,translateMethod:()=>rd,withAllArtThreadsSuspended:()=>ir,withRunnableArtThread:()=>Ne});var{pageSize:_n,pointerSize:Bs}=Process,mn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=_n/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<_n){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),p=o||c.and(l).isNull();if(d&&p)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(_n,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=_o(o.sub(e)),l=_o(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function _o(t){let e=Bs===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function gn(t){return new mn(t)}function ye(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var xt={v1_0:805371904,v1_2:805372416},Mt={canTagObjects:1},{pointerSize:zs}=Process,Js={exceptions:"propagate"};function De(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}De.prototype.deallocate=ut(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});De.prototype.getLoadedClasses=ut(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ye("EnvJvmti::getLoadedClasses",r)});De.prototype.iterateOverInstancesOfClass=ut(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ye("EnvJvmti::iterateOverInstancesOfClass",i)});De.prototype.getObjectsWithTags=ut(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ye("EnvJvmti::getObjectsWithTags",s)});De.prototype.addCapabilities=ut(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function ut(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*zs).readPointer(),e,n,Js));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Ue(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function _e(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function v(t,e){this.handle=t,this.vm=e}var Ot=Process.pointerSize,ze=2,$s=28,Gs=34,Hs=37,Zs=40,qs=43,Ws=46,Ks=49,Qs=52,Ys=55,Xs=58,ea=61,ta=64,na=67,ra=70,oa=73,ia=76,sa=79,aa=82,la=85,ca=88,da=91,ua=114,pa=117,fa=120,ha=123,_a=126,ma=129,ga=132,ya=135,ba=138,Ea=141,va=95,Sa=96,Ia=97,wa=98,Aa=99,Ta=100,La=101,Na=102,Ca=103,ka=104,xa=105,Ma=106,Oa=107,Ra=108,Pa=109,ja=110,Fa=111,Da=112,Ua=145,Va=146,Ba=147,za=148,Ja=149,$a=150,Ga=151,Ha=152,Za=153,qa=154,Wa=155,Ka=156,Qa=157,Ya=158,Xa=159,el=160,tl=161,nl=162,rl={pointer:Gs,uint8:Hs,int8:Zs,uint16:qs,int16:Ws,int32:Ks,int64:Qs,float:Ys,double:Xs,void:ea},ol={pointer:ta,uint8:na,int8:ra,uint16:oa,int16:ia,int32:sa,int64:aa,float:la,double:ca,void:da},il={pointer:ua,uint8:pa,int8:fa,uint16:ha,int16:_a,int32:ma,int64:ga,float:ya,double:ba,void:Ea},sl={pointer:va,uint8:Sa,int8:Ia,uint16:wa,int16:Aa,int32:Ta,int64:La,float:Na,double:Ca},al={pointer:ka,uint8:xa,int8:Ma,uint16:Oa,int16:Ra,int32:Pa,int64:ja,float:Fa,double:Da},ll={pointer:Ua,uint8:Va,int8:Ba,uint16:za,int16:Ja,int32:$a,int64:Ga,float:Ha,double:Za},cl={pointer:qa,uint8:Wa,int8:Ka,uint16:Qa,int16:Ya,int32:Xa,int64:el,float:tl,double:nl},go={exceptions:"propagate"},yn=null,Cn=[];v.dispose=function(t){Cn.forEach(t.deleteGlobalRef,t),Cn=[]};function He(t){return Cn.push(t),t}function Rt(t){return yn===null&&(yn=t.handle.readPointer()),yn}function R(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Rt(this).add(t*Ot).readPointer(),e,n,go));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}v.prototype.getVersion=R(4,"int32",["pointer"],function(t){return t(this.handle)});v.prototype.findClass=R(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});v.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,dl(this.vm,e)),o};function dl(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}v.prototype.fromReflectedMethod=R(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.fromReflectedField=R(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.toReflectedMethod=R(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getSuperclass=R(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isAssignableFrom=R(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.toReflectedField=R(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.throw=R(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.exceptionOccurred=R(15,"pointer",["pointer"],function(t){return t(this.handle)});v.prototype.exceptionDescribe=R(16,"void",["pointer"],function(t){t(this.handle)});v.prototype.exceptionClear=R(17,"void",["pointer"],function(t){t(this.handle)});v.prototype.pushLocalFrame=R(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.popLocalFrame=R(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newGlobalRef=R(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.deleteGlobalRef=R(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.deleteLocalRef=R(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.isSameObject=R(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.newLocalRef=R(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.allocObject=R(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectClass=R(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isInstanceOf=R(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.getMethodId=R(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getFieldId=R(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getIntField=R(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStaticMethodId=R(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticFieldId=R(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticIntField=R(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStringLength=R(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getStringChars=R(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringChars=R(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.newStringUtf=R(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});v.prototype.getStringUtfChars=R(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringUtfChars=R(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.getArrayLength=R(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newObjectArray=R(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getObjectArrayElement=R(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});v.prototype.setObjectArrayElement=R(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});v.prototype.newBooleanArray=R(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newByteArray=R(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newCharArray=R(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newShortArray=R(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newIntArray=R(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newLongArray=R(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newFloatArray=R(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newDoubleArray=R(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.getBooleanArrayElements=R(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getByteArrayElements=R(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getCharArrayElements=R(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getShortArrayElements=R(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getIntArrayElements=R(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getLongArrayElements=R(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getFloatArrayElements=R(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getDoubleArrayElements=R(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseBooleanArrayElements=R(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseByteArrayElements=R(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseCharArrayElements=R(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseShortArrayElements=R(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseIntArrayElements=R(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseLongArrayElements=R(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseFloatArrayElements=R(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.releaseDoubleArrayElements=R(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,ze)});v.prototype.getByteArrayRegion=R(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setBooleanArrayRegion=R(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setByteArrayRegion=R(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setCharArrayRegion=R(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setShortArrayRegion=R(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setIntArrayRegion=R(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setLongArrayRegion=R(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setFloatArrayRegion=R(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setDoubleArrayRegion=R(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.registerNatives=R(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.monitorEnter=R(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.monitorExit=R(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getDirectBufferAddress=R(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectRefType=R(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var mo=new Map;function Pt(t,e,n,r){return xn(this,"p",pl,t,e,n,r)}function kn(t,e,n,r){return xn(this,"v",fl,t,e,n,r)}function ul(t,e,n,r){return xn(this,"n",hl,t,e,n,r)}function xn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=mo.get(l);return a===void 0&&(a=n(t,r,o,i,go),mo.set(l,a)),a}function pl(t,e,n,r,o){return new NativeFunction(Rt(t).add(e*Ot).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function fl(t,e,n,r,o){return new NativeFunction(Rt(t).add(e*Ot).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function hl(t,e,n,r,o){return new NativeFunction(Rt(t).add(e*Ot).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}v.prototype.constructor=function(t,e){return kn.call(this,$s,"pointer",t,e)};v.prototype.vaMethod=function(t,e,n){let r=rl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return kn.call(this,r,t,e,n)};v.prototype.nonvirtualVaMethod=function(t,e,n){let r=ol[t];if(r===void 0)throw new Error("Unsupported type: "+t);return ul.call(this,r,t,e,n)};v.prototype.staticVaMethod=function(t,e,n){let r=il[t];if(r===void 0)throw new Error("Unsupported type: "+t);return kn.call(this,r,t,e,n)};v.prototype.getField=function(t){let e=sl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pt.call(this,e,t,[])};v.prototype.getStaticField=function(t){let e=ll[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pt.call(this,e,t,[])};v.prototype.setField=function(t){let e=al[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pt.call(this,e,"void",[t])};v.prototype.setStaticField=function(t){let e=cl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Pt.call(this,e,"void",[t])};var bn=null;v.prototype.javaLangClass=function(){if(bn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);bn={handle:He(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return bn};var En=null;v.prototype.javaLangObject=function(){if(En===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);En={handle:He(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return En};var vn=null;v.prototype.javaLangReflectConstructor=function(){if(vn===null){let t=this.findClass("java/lang/reflect/Constructor");try{vn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return vn};var Sn=null;v.prototype.javaLangReflectMethod=function(){if(Sn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Sn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Sn};var In=null;v.prototype.javaLangReflectField=function(){if(In===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);In={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return In};var wn=null;v.prototype.javaLangReflectTypeVariable=function(){if(wn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);wn={handle:He(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return wn};var An=null;v.prototype.javaLangReflectWildcardType=function(){if(An===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);An={handle:He(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return An};var Tn=null;v.prototype.javaLangReflectGenericArrayType=function(){if(Tn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Tn={handle:He(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Tn};var Ln=null;v.prototype.javaLangReflectParameterizedType=function(){if(Ln===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Ln={handle:He(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Ln};var Nn=null;v.prototype.javaLangString=function(){if(Nn===null){let t=this.findClass("java/lang/String");try{Nn={handle:He(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Nn};v.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};v.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};v.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};v.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};v.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};v.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};v.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var yo=65542,tt=Process.pointerSize,Mn=Process.getCurrentThreadId(),Ze=new Map,pt=new Map;function Re(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*tt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*tt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*tt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),Ze.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===Mn;if(f||this.unlink(a),!p&&!f){let u=Ze.get(a);Ze.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(tt);return ye("VM::AttachCurrentThread",n(e,l,NULL)),new v(l.readPointer(),this)},this.detachCurrentThread=function(){ye("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();Ze.has(l)&&Ze.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(tt),c=o(e,a,yo);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ye("VM::GetEnv",c),new v(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(yo);return l===null?null:new v(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(tt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=pt.get(l);c===void 0?pt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=pt.get(l);a[1]===1?pt.delete(l):a[1]--};function s(l){let a=pt.get(l);return a===void 0?null:a[0]}i.call(this)}Re.dispose=function(t){Ze.get(Mn)===!0&&(Ze.delete(Mn),t.detachCurrentThread())};var _l=4,A=Process.pointerSize,{readU32:ml,readPointer:gl,writeU32:yl,writePointer:bl}=NativePointer.prototype,El=1,vl=8,Sl=16,Ut=256,Il=524288,wl=2097152,Po=1073741824,Al=524288,Tl=134217728,bo=1048576,Ll=2097152,Nl=268435456,Cl=268435456,kl=0,Jn=3,$n=5,er=ptr(1).not(),xl=2147467263,Ml=4294963200,Ht=17*A,Ol=18*A,jo=12,Rl=112,Pl=116,jl=0,Rn=56,Eo=4,Fl=8,Dl=10,Ul=12,Vl=14,Bl=28,zl=36,Jl=0,$l=1,Gl=2,Hl=3,Zl=4,ql=5,Wl=6,Kl=7,vo=2147483648,Ql=28,mt=3*A,Yl=3*A,Xl=1,ec=1,Fo=_e(uc),tc=_e(wc),we=_e(Tc),rt=_e(Lc),nc=_e(Nc),rc=_e(Fc),bt=_e(Mc),Do=_e(Oc),ce=_e(Rc),tr=_e(Pc),oc=_e(Bc),ic=Process.arch==="ia32"?Ld:Td,re={exceptions:"propagate"},ft={},Pn=null,jn=null,Uo=null,ue=null,nr=[],Vt=new Map,Vo=[],Fn=null,So=0,Io=!1,wo=!1,ht=null,sc=[],Dn=null,jt=null;function K(){return Pn===null&&(Pn=ac()),Pn}function ac(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],re)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],re)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ce()>=26?_=ic(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],re),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,b){return _(h,b)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],re);this["art::ThreadList::SuspendAll"]=function(h,m,b){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],re);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],re);this["art::gc::Heap::GetInstances"]=function(h,m,b,I,L){_(h,m,b,0,I,L)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Dt(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Vc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Dt(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Dt(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Dt(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],re)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],re);this["art::mirror::Object::Clone"]=function(h,m){let b=NULL;return _(h,m,b)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],re);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],re);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],re):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(A),p=Memory.alloc(_l);if(ye("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ce(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(A).readPointer();o.artRuntime=h;let m=Fo(o),b=m.offset,I=b.instrumentation;o.artInstrumentation=I!==null?h.add(I):null,tr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(b.heap).readPointer(),o.artThreadList=h.add(b.threadList).readPointer();let x=h.add(b.classLinker).readPointer(),P=Ac(h,m).offset,F=x.add(P.quickResolutionTrampoline).readPointer(),O=x.add(P.quickImtConflictTrampoline).readPointer(),M=x.add(P.quickGenericJniTrampoline).readPointer(),w=x.add(P.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:x,quickResolutionTrampoline:F,quickImtConflictTrampoline:O,quickGenericJniTrampoline:M,quickToInterpreterBridgeTrampoline:w};let C=new Re(o);o.artQuickGenericJniTrampoline=Un(M,C),o.artQuickToInterpreterBridge=Un(w,C),o.artQuickResolutionTrampoline=Un(F,C),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Ed(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=vd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ue=$c(o,C),Ad(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[lc(C,this.artRuntime)]),j[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],re),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],re),Uo=r?Kn:Qn,o}function lc(t,e){let n=null;return t.perform(()=>{let r=K().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(A);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=xt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new De(a,t);let c=Memory.alloc(8);c.writeU64(Mt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function cc(t,e){K().flavor==="art"&&t.getClassName(e)}function dc(t){return{offset:A===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function uc(t){let e=t.vm,n=t.artRuntime,r=A===4?200:384,o=r+100*A,i=ce(),s=Do(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=A)if(n.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||l?(f=[d-4*A],u=d-A):i>=30||s==="R"?(f=[d-3*A,d-4*A],u=d-A):i>=29?f=[d-2*A]:i>=27?f=[d-mt-3*A]:f=[d-mt-2*A];for(let _ of f){let h=_-A,m=h-A,b;l?b=m-9*A:i>=24?b=m-8*A:i>=23?b=m-7*A:b=m-4*A;let I={offset:{heap:b,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(Bo(n,I)!==null){a=I;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=tr()>=36e7;return a.offset.instrumentation=c?gc(t):fc(t),a.offset.jniIdsIndirection=vc(t),a}var pc={ia32:Ao,x64:Ao,arm:hc,arm64:_c};function fc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Ue(e,pc[Process.arch],{limit:30})}function Ao(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function hc(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function _c(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var mc={ia32:To,x64:To,arm:yc,arm64:bc};function gc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Ue(e,mc[Process.arch],{limit:30})}function To(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function yc(t){return null}function bc(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Ec={ia32:Lo,x64:Lo,arm:Sc,arm64:Ic};function vc(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Ue(e,Ec[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Lo(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Sc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Ic(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function wc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${A}-${ce()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Ac(t,e){let n=Bo(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Bo(t,e){if(jn!==null)return jn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=A===4?100:200,l=s+100*A,a=ce(),c=null;for(let d=s;d!==l;d+=A)if(o.add(d).readPointer().equals(i)){let f;a>=30||Do()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let u=d+f*A,_;a>=23?_=u-2*A:_=u-3*A,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-A,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+A}};break}return c!==null&&(jn=c),c}function rr(t){let n=null;return t.perform(r=>{let o=Zt(t),i=we(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:A,artArrayEntrySize:i.size,artArrayMax:100},a=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},c=(f,u,_,h)=>{try{let m=a(f,u,h.artArrayLengthSize);if(m===null)return!1;let b=Math.min(m.length,h.artArrayMax);for(let I=0;I!==b;I++)if(m.data.add(I*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;Ne(t,r,M=>{f=K()["art::JavaVMExt::DecodeGlobal"](t,M,p)});let u=ko(r.getFieldId(p,"name","Ljava/lang/String;")),_=ko(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,m=-1;for(let M=0;M!==256;M+=4)h===-1&&c(f,M,_,s)&&(h=M),m===-1&&c(f,M,u,s)&&(m=M);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let b=m!==h?h:0,I=m,L=-1,x=dr(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let M=0;M!==256;M+=4)L===-1&&c(f,M,x,l)&&(L=M);if(L===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let P=-1,O=a(f,L,l.artArrayLengthSize).length;for(let M=L;M!==256;M+=4)if(f.add(M).readU16()===O){P=M;break}if(P===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:I,methods:L,sfields:b,copiedMethodsOffset:P}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),n}function Tc(t){let e=K(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=dr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ce(),d=c<=21?8:A,p=El|vl|Sl|Ut,f=~(Po|Nl|Ll)>>>0,u=null,_=null,h=2;for(let I=0;I!==64&&h!==0;I+=4){let L=i.add(I);if(u===null){let x=L.readPointer();x.compare(l)>=0&&x.compare(a)<0&&(u=I,h--)}_===null&&(L.readU32()&f)===p&&(_=I,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+A,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function Zt(t){let e=ce();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Lc(t){let e=ce(),n;return t.perform(r=>{let o=qt(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,p=null;for(let f=144;f!==256;f+=A)if(o.add(f).readPointer().equals(i)){l=f-6*A,d=f-4*A,p=f+2*A,e<=22&&(l-=A,s=l-A-9*8-3*4,a=f+6*A,d-=A,p-=A),c=f+9*A,e<=22&&(c+=2*A+4,A===8&&(c+=4)),e>=23&&(c+=A);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:p}}}),n}function Nc(){return ce()>=23?{offset:{topQuickFrame:0,link:A}}:{offset:{topQuickFrame:2*A,link:0}}}var Cc={ia32:No,x64:No,arm:kc,arm64:xc};function Un(t,e){let n;return e.perform(r=>{let o=qt(r),i=Cc[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function No(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function kc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function xc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function qt(t){return t.handle.add(A).readPointer()}function Mc(){return or("ro.build.version.release")}function Oc(){return or("ro.build.version.codename")}function Rc(){return parseInt(or("ro.build.version.sdk"),10)}function Pc(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Co()}catch{return Co()}}function Co(){return ce()*1e7}var Vn=null,jc=92;function or(t){Vn===null&&(Vn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],re));let e=Memory.alloc(jc);return Vn(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ne(t,e,n){let r=rc(t,e),o=qt(e).toString();if(ft[o]=n,r(e.handle),ft[o]!==void 0)throw delete ft[o],new Error("Unable to perform state transition; please file a bug")}function Fc(t,e){let n=new NativeCallback(Dc,"void",["pointer"]);return $o(t,e,n)}function Dc(t){let e=t.toString(),n=ft[e];delete ft[e],n(t)}function ir(t){let e=K(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Gn=class{constructor(e){let n=Memory.alloc(4*A),r=n.add(A);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*A).writePointer(o),this.handle=n,this._onVisit=o}};function sr(t){return K()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Gn(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Hn=class{constructor(e){let n=Memory.alloc(4*A),r=n.add(A);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*A).writePointer(o),this.handle=n,this._onVisit=o}};function ar(t){return new Hn(t)}var Uc={"include-inlined-frames":0,"skip-inlined-frames":1},Zn=class{constructor(e,n,r,o=0,i=!0){let s=K(),l=512,a=3*A,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,Uc[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*A).writePointer(p),this.handle=c,this._onVisitFrame=p;let f=c.add(A===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(A),this._curQuickFramePc=f.add(2*A),this._curOatQuickMethodHeader=f.add(3*A),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){K()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Bt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new $t;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Bt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new $t;return K()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Vc(t){return function(e){let n=Memory.alloc(12);return oc(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Bc(t){let e=NULL;switch(Process.arch){case"ia32":e=nt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=nt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=nt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=nt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],re)}var zc={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},qn={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function nt(t,e){Fn===null&&(Fn=Memory.alloc(Process.pageSize));let n=Fn.add(So),r=Process.arch,o=qn[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),So+=t,r==="arm"?n.or(1):n}function Jc(t,e){Gc(e),Kc(e)}function $c(t,e){let n=rt(e).offset,r=nc().offset,o=`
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
`,i=8,s=A,l=A,a=A,d=Memory.alloc(i+s+l+a),p=d.add(i),f=p.add(s),u=f.add(l),_=t.find(A===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Gc(t){wo||(wo=!0,Hc(t),Zc(),qc(),Wc())}function Hc(t){let e=K();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Jt(r);o.activate(t),Vo.push(o)})}function Zc(){let t=K(),e=ce(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ue.hooks.Interpreter.doCall)}function qc(){let t=K(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=we(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ue.replacedMethods.synchronize(i,r,o)}})}function Wc(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=K(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=we(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ue.replacedMethods.synchronize(c,l,a)});return}}function Kc(t){if(Io)return;if(Io=!0,!Yc()){let{getOatQuickMethodHeaderImpl:i}=ue;if(i===null)return;try{Interceptor.replace(i,ue.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ce(),n=null,r=K();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ue.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ue.hooks.Gc.runFlip)}var Qc={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Bn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Bn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Bn}],instrument:ed},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:zn},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:zn},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:zn}],instrument:td}};function Bn({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,p;return l.mnemonic==="beq"?(d=c,p=a):(d=a,p=c),Ue(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function zn({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Ue(c,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Yc(){if(ce()<31)return!1;let t=Qc[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Xc})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of K().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Xc(){return{}}var zt=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function ed({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let p=["r0","r1","r2","r3"];a.putPushRegs(p),a.putCallAddressWithArguments(ue.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(p);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),nr.push(new zt(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function td({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ue.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,u=f.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),nr.push(new zt(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function nd(t){return new Uo(t)}function rd(t){return ue.replacedMethods.translate(t)}function lr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return ht===null&&(ht=od(t,r)),ht.backtrace(r,n)}function od(t,e){let n=K(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ue.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],re),s=new NativeFunction(o._destroy,"void",["pointer"],re),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=$o(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new Wn(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var Wn=class{constructor(e){this.handle=e}get id(){return ht.getId(this.handle)}get frames(){return ht.getFrames(this.handle)}};function cr(){Vt.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Vt.clear();for(let t of Vo.splice(0))t.deactivate();for(let t of nr.splice(0))t.revert()}function dr(t){return zo(t,"art::jni::JniIdManager::DecodeMethodId")}function ko(t){return zo(t,"art::jni::JniIdManager::DecodeFieldId")}function zo(t,e){let n=K(),r=Fo(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==kl){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var id={ia32:sd,x64:ad,arm:ld,arm64:cd};function sd(t,e,n,r,o){let i=rt(o).offset,s=we(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(p),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ue.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function ad(t,e,n,r,o){let i=rt(o).offset,s=we(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(p),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ue.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function ld(t,e,n,r,o){let i=we(o).offset,s=e.and(er),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),p=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(p),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ue.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function cd(t,e,n,{availableScratchRegs:r},o){let i=we(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ue.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var dd={ia32:xo,x64:xo,arm:ud,arm64:pd};function xo(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function ud(t,e,n){let r=t.and(er);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function pd(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var fd={ia32:5,x64:16,arm:8,arm64:16},Jt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(er):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=qn[Process.arch],o=zc[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),p=new Set(c),{read:f,written:u}=l.input.regsAccessed;for(let _ of[f,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,p.delete(m)}if(p.size===0)break;a=d,c=p}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){jt===null&&(jt=gn(A===4?128:256));let e=fd[Process.arch],n,r,o=1,i={};if(A===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=xl):Process.arch==="arm64"&&(n=8,s=Ml,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=jt.allocateSlice(r,o),i}_destroyTrampoline(){jt.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=id[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=dd[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=qn[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function hd(t){let e=K(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Kn=class{constructor(e){let n=dr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Mo(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Cl)!==0&&_d()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*A).readPointer(),this.originalMethod=Mo(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=gd(c,o);this.replacementMethodId=d,Ft(d,{jniCode:e,accessFlags:(a&~(wl|Il|bo)|Ut|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=Po|Tl|bo;(a&Ut)===0&&(p|=Al),Ft(c,{accessFlags:(a&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&Ft(c,{quickCode:i.artQuickToInterpreterBridge},o),!hd(f)){let u=new Jt(f);u.activate(o),this.interceptor=u}ue.replacedMethods.set(c,d),Jc(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Ft(n,this.originalMethod,e),ue.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function _d(){return ce()<28}function Mo(t,e){let r=we(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?ml:gl;return o[i]=a.call(l),o},{})}function Ft(t,e,n){let o=we(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?yl:bl).call(l,e[i])})}var Qn=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Rn);let l=r.reduce((f,u)=>f+u.size,0);n&&l++;let a=(s.add(Eo).readU32()|Ut)>>>0,c=l,d=0,p=l;s.add(Eo).writeU32(a),s.add(Dl).writeU16(c),s.add(Ul).writeU16(d),s.add(Vl).writeU16(p),s.add(zl).writeU32(md(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Rn)}resolveTarget(e,n,r,o){let i=r.handle.add(jo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;n?l=s.add(jl).readPointer():l=s;let a=l.toString(16),c=Vt.get(a);if(c===void 0){let f=l.add(Pl),u=l.add(Rl),_=f.readPointer(),h=u.readS32(),m=h*A,b=Memory.alloc(2*m);Memory.copy(b,_,m),f.writePointer(b),c={classObject:l,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:b,shadowVtableCount:h,targetMethods:new Map},Vt.set(a,c)}let d=this.methodId.toString(16),p=c.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,Rn);let f=c.shadowVtableCount++;c.shadowVtable.add(f*A).writePointer(p),p.add(Fl).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,p)}return p}};function md(t){if(Process.arch!=="ia32")return vo;let e=t.add(Bl).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return vo;let n;switch(e[0]){case"V":n=Jl;break;case"F":n=$l;break;case"D":n=Gl;break;case"J":n=Hl;break;case"Z":case"B":n=Kl;break;case"C":n=Wl;break;case"S":n=ql;break;default:n=Zl;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Ql|r}function gd(t,e){let n=K();if(ce()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,we(e).size)}function ur(t,e,n){Jo(t,e,$n,n)}function pr(t,e){Jo(t,e,Jn)}function fr(t,e){let n=K();if(ce()<26)throw new Error("This API is only available on Android >= 8.0");Ne(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Jo(t,e,n,r){let o=K();if(ce()<24)throw new Error("This API is only available on Android >= 7.0");Ne(t,e,i=>{if(ce()<30){if(!o.isJdwpStarted()){let l=yd(o);sc.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+A);switch(s.writeU32(n),n){case Jn:break;case $n:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(tc().offset.deoptimizationEnabled).readU8()||l(s)),n){case Jn:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case $n:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Yn=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Oo(),i=Oo();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function yd(t){let e=new Yn;t["art::Dbg::SetJdwpAllowed"](1);let n=bd();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function bd(){let t=ce()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+mt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(mt).writeU16(i),l}function Oo(){Dn===null&&(Dn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Dn(Xl,ec,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Ed(t){let e=dc().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function vd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Sd={ia32:Ro,x64:Ro,arm:Id,arm64:wd};function $o(t,e,n){let r=K(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Ht).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Ol).readPointer();let c=Sd[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=rt(t).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+A),u.add(h+2*A));let m=65536,b=Memory.alloc(m);return Memory.patchCode(b,m,I=>{d=c(I,b,i,l,f,u,n)}),d._code=b,d._callback=n,d}function Ro(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:P,end:F})=>h.compare(P)>=0&&h.compare(F)<0))continue;let b=h.toString(),I={begin:h},L=null,x=!1;do{if(h.equals(r)){x=!0;break}let P=Instruction.parse(h);L=P;let F=l[P.address.toString()];if(F!==void 0){delete l[F.begin.toString()],l[b]=F,F.begin=I.begin,I=null;break}let O=null;switch(P.mnemonic){case"jmp":O=ptr(P.operands[0].value),x=!0;break;case"je":case"jg":case"jle":case"jne":case"js":O=ptr(P.operands[0].value);break;case"ret":x=!0;break}O!==null&&(a.add(O.toString()),c.push(O),c.sort((M,w)=>M.compare(w))),h=P.next}while(!x);I!==null&&(I.end=L.address.add(L.size),l[b]=I)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,m)=>h.begin.compare(m.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),b=new X86Relocator(h.begin,f),I;for(;(I=b.readOne())!==0;){let L=b.input,{mnemonic:x}=L,P=L.address.toString();a.has(P)&&f.putLabel(P);let F=!0;switch(x){case"jmp":f.putJmpNearLabel(ve(L.operands[0])),F=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(x,ve(L.operands[0]),"no-hint"),F=!1;break;case"mov":{let[O,M]=L.operands;if(O.type==="mem"&&M.type==="imm"){let w=O.value,C=w.disp;if(C===o&&M.value.valueOf()===0){if(_=w.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),A===4)f.putAndRegU32("esp",4294967280);else{let j=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(j,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",j)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,F=!1}else i.has(C)&&w.base===_&&(F=!1)}break}case"call":{let O=L.operands[0];O.type==="mem"&&O.value.disp===Ht&&(A===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,F=!1);break}}if(F?b.writeAll():b.skipOne(),I===m)break}b.dispose()}),f.dispose(),u||hr(),new NativeFunction(e,"void",["pointer"],re)}function Id(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let b=d.shift();if(Object.values(l).some(({begin:C,end:j})=>b.compare(C)>=0&&b.compare(j)<0))continue;let L=b.and(c),x=L.toString(),P=b.and(1),F={begin:L},O=null,M=!1,w=0;do{if(b.equals(r)){M=!0;break}let C=Instruction.parse(b),{mnemonic:j}=C;O=C;let D=b.and(c).toString(),J=l[D];if(J!==void 0){delete l[J.begin.toString()],l[x]=J,J.begin=F.begin,F=null;break}let Z=w===0,z=null;switch(j){case"b":z=ptr(C.operands[0].value),M=Z;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":z=ptr(C.operands[0].value);break;case"cbz":case"cbnz":z=ptr(C.operands[1].value);break;case"pop.w":Z&&(M=C.operands.filter(q=>q.value==="pc").length===1);break}switch(j){case"it":w=1;break;case"itt":w=2;break;case"ittt":w=3;break;case"itttt":w=4;break;default:w>0&&w--;break}z!==null&&(a.add(z.toString()),d.push(z.or(P)),d.sort((q,ee)=>q.compare(ee))),b=C.next}while(!M);F!==null&&(F.end=O.address.add(O.size),l[x]=F)}let p=Object.keys(l).map(b=>l[b]);p.sort((b,I)=>b.begin.compare(I.begin));let f=l[n.and(c).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return p.forEach(b=>{let I=new ThumbRelocator(b.begin,u),L=b.begin,x=b.end,P=0;do{if(I.readOne()===0)throw new Error("Unexpected end of block");let O=I.input;L=O.address,P=O.size;let{mnemonic:M}=O,w=L.toString();a.has(w)&&u.putLabel(w);let C=!0;switch(M){case"b":u.putBLabel(ve(O.operands[0])),C=!1;break;case"beq.w":u.putBCondLabelWide("eq",ve(O.operands[0])),C=!1;break;case"bne.w":u.putBCondLabelWide("ne",ve(O.operands[0])),C=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(M.substr(1),ve(O.operands[0])),C=!1;break;case"cbz":{let j=O.operands;u.putCbzRegLabel(j[0].value,ve(j[1])),C=!1;break}case"cbnz":{let j=O.operands;u.putCbnzRegLabel(j[0].value,ve(j[1])),C=!1;break}case"str":case"str.w":{let j=O.operands[1].value,T=j.disp;if(T===o){h=j.base;let D=h!=="r4"?"r4":"r5",J=["r0","r1","r2","r3",D,"r9","r12","lr"];u.putPushRegs(J),u.putMrsRegReg(D,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",D),u.putPopRegs(J),_=!0,C=!1}else i.has(T)&&j.base===h&&(C=!1);break}case"ldr":{let[j,T]=O.operands;if(T.type==="mem"){let D=T.value;D.base[0]==="r"&&D.disp===Ht&&(m=j.value)}break}case"blx":O.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,C=!1);break}C?I.writeAll():I.skipOne()}while(!L.add(P).equals(x));I.dispose()}),u.dispose(),_||hr(),new NativeFunction(e.or(1),"void",["pointer"],re)}function wd(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let b=c.shift();if(Object.values(l).some(({begin:O,end:M})=>b.compare(O)>=0&&b.compare(M)<0))continue;let L=b.toString(),x={begin:b},P=null,F=!1;do{if(b.equals(r)){F=!0;break}let O;try{O=Instruction.parse(b)}catch(C){if(b.readU32()===0){F=!0;break}else throw C}P=O;let M=l[O.address.toString()];if(M!==void 0){delete l[M.begin.toString()],l[L]=M,M.begin=x.begin,x=null;break}let w=null;switch(O.mnemonic){case"b":w=ptr(O.operands[0].value),F=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":w=ptr(O.operands[0].value);break;case"cbz":case"cbnz":w=ptr(O.operands[1].value);break;case"tbz":case"tbnz":w=ptr(O.operands[2].value);break;case"ret":F=!0;break}w!==null&&(a.add(w.toString()),c.push(w),c.sort((C,j)=>C.compare(j))),b=O.next}while(!F);x!==null&&(x.end=P.address.add(P.size),l[L]=x)}let d=Object.keys(l).map(b=>l[b]);d.sort((b,I)=>b.begin.compare(I.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(b=>{let I=b.end.sub(b.begin).toInt32(),L=new Arm64Relocator(b.begin,f),x;for(;(x=L.readOne())!==0;){let P=L.input,{mnemonic:F}=P,O=P.address.toString();a.has(O)&&f.putLabel(O);let M=!0;switch(F){case"b":f.putBLabel(ve(P.operands[0])),M=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(F.substr(2),ve(P.operands[0])),M=!1;break;case"cbz":{let w=P.operands;f.putCbzRegLabel(w[0].value,ve(w[1])),M=!1;break}case"cbnz":{let w=P.operands;f.putCbnzRegLabel(w[0].value,ve(w[1])),M=!1;break}case"tbz":{let w=P.operands;f.putTbzRegImmLabel(w[0].value,w[1].value.valueOf(),ve(w[2])),M=!1;break}case"tbnz":{let w=P.operands;f.putTbnzRegImmLabel(w[0].value,w[1].value.valueOf(),ve(w[2])),M=!1;break}case"str":{let w=P.operands,C=w[0].value,j=w[1].value,T=j.disp;C==="xzr"&&T===o?(h=j.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,M=!1):i.has(T)&&j.base===h&&(M=!1);break}case"ldr":{let w=P.operands,C=w[1].value;C.base[0]==="x"&&C.disp===Ht&&(m=w[0].value);break}case"blr":P.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,M=!1);break}if(M?L.writeAll():L.skipOne(),x===I)break}L.dispose()}),f.dispose(),_||hr(),new NativeFunction(e,"void",["pointer"],re)}function hr(){throw new Error("Unable to parse ART internals; please file a bug")}function Ad(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ue.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ve(t){return ptr(t.value).toString()}function Td(t,e){return new NativeFunction(t,"pointer",e,re)}function Ld(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),re);return function(){let r=Memory.alloc(A);return n(r,...arguments),r.readPointer()}}function Dt(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=nt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=nt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),re),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),re);return r.impl=t,r}}}var $t=class{constructor(){this.handle=Memory.alloc(mt)}dispose(){let[e,n]=this._getData();n||K().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*A).readPointer(),n]}},Xn=class{$delete(){this.dispose(),K().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(A),this._storage=e.add(2*A),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){K().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},gt=class t extends Xn{static $new(){let e=new t(K().$new(Yl));return e.init(),e}constructor(e){super(e,A)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(A);return e}},Nd=0,Go=A,Ho=Go+4,Cd=-1,Gt=class t{$delete(){this.dispose(),K().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Nd),this._numberOfReferences=e.add(Go)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Zo=Od(Ho),qo=Zo+A,kd=qo+A,yt=class t extends Gt{static $new(e,n){let r=new t(K().$new(kd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Zo),this._currentScope=e.add(qo);let o=(64-A-4-4)/4;this._scopeLayout=_t.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(rt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Cd),this.self=e,this.currentScope=_t.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new _t(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},_t=class t extends Gt{static $new(e){let n=new t(K().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Ho,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},xd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function _r(t,e){return(xd[Process.arch]||Md)(t,e)}function Md(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Od(t){let e=t%A;return e!==0?t+A-e:t}var Rd=4,{pointerSize:W}=Process,Pd=256,jd=65536,Fd=131072,Dd=33554432,Ud=67108864,Vd=134217728,qe={exceptions:"propagate"},Yo=_e(Xd),Bd=_e(tu),zd=_e(Kd),mr=null,gr=!1,Kt=new Map,Et=new Map;function Pe(){return mr===null&&(mr=Jd()),mr}function Jd(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],qe);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],qe),d=0;this["Method::clear_code"]=function(p){c(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],qe);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],qe);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],qe)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},p=a.variables||{},f=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=c.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let b=d[h];typeof b=="function"?b.call(n,m.address):n[b[0]]=new NativeFunction(m.address,b[1],b[2],qe)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let m=_[h];m!==void 0?p[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(W),s=Memory.alloc(Rd);if(ye("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,p]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(f,d,p,qe)}return n.jvmti=$d(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Hd(n)),n}function $d(t){let e=new Re(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(xt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new De(r,e);let o=Memory.alloc(8);o.writeU64(Mt.canTagObjects);let i=n.addCapabilities(o);ye("getEnvJvmti::AddCapabilities",i)}),n}var Gd={x64:Zd};function Hd(t){let e=null,n=Gd[Process.arch];if(n!==void 0){let o=new Re(t).perform(i=>i.handle.readPointer().add(6*W).readPointer());e=Ue(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Zd(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function Xo(t,e){}var yr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Et.get(s);l!==void 0&&(Et.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Kt.set(s,this),Wo(o)}revert(e){let{key:n}=this;Kt.delete(n),Et.set(n,this),Wo(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(W);return c.writePointer(this.method),this.resolved=c,c}};function Wo(t){gr||(gr=!0,Script.nextTick(qd,t))}function qd(t){let e=new Map(Kt),n=new Map(Et);Kt.clear(),Et.clear(),gr=!1,t.perform(r=>{let o=Pe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;ei(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:p,newMethod:f}=l;c===null?(l.originalMethod=ni(a),l.newMethod=Qd(a,d,i),Ko(l.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Yd(a);let p=a.oldMethod;p.oldMethod=d,Ko(p,c,i),s=!0}})}),s&&Wd(r.handle)})}function Wd(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Pe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||ei(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function ei(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=zd(),c=Memory.dup(o,i),d=Memory.alloc(W*25);d.writePointer(c);let p=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function Kd(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Pe(),c=t.add(2*W),d=15*W,p=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=W){let b=p.add(m),I=b.readPointer();o!==void 0&&I.equals(o)||s!==void 0&&I.equals(s)||l!==void 0&&I.equals(l)?b.writePointer(f):I.equals(e)?u=m:I.equals(n)?(_=m,b.writePointer(i)):I.equals(r)&&(h=m,b.writePointer(f))}return{execute:a,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function ti(t){return new yr(t)}function Ko(t,e,n){let{method:r,oldMethod:o}=t,i=Pe();t.methodsArray.add(t.methodIndex*W).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*W).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|jd|Fd)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*W),p=Memory.alloc(W);p.writePointer(i.doKlass),d.writePointer(p),d.add(W).writePointer(n),d.add(2*W).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Qd(t,e,n){let r=Pe(),o=ni(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Pd|Dd|Ud|Vd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*W);s.writePointer(o.method),s.add(W).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function ni(t){let e=Yo(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*W,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Qo(i,o,r),l=Qo(t,n,r);return s.oldMethod=l,s}function Qo(t,e,n){let r=Pe(),o=Yo(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),p=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),b=Bd(),I=h.add(b.methodsOffset).readPointer(),L=I.readS32(),x=I.add(W),P=e.add(o.constMethod.methodIdnumOffset).readU16(),F=t.add(o.method.vtableIndexOffset),O=F.readS32(),M=h.add(b.vtableOffset),w=h.add(b.oopMapCacheOffset).readPointer(),C=r.version>=10?h.add(b.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:x,methodsCount:L,methodIndex:P,vtableIndex:O,vtableIndexPtr:F,vtable:M,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:C,cache:m,oopMapCache:w}}function Yd(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Xd(){let t=Pe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*W,i=W,s=2*W,l=3*W,a=4*W,c=n==="method:early"?W:0,d=a+c,p=d+4,f=p+4+8,u=f+W,_=c!==0?a:u,h=o-2*W,m=o-W,b=8,I=b+W,L=I+W,x=n==="const-method"?W:0,P=L+x,F=P+14,O=2*W,M=3*W;return{getAdapterPointer:x!==0?function(C,j){return j.add(L)}:function(C,j){return C.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:b,stackmapDataOffset:I,sizeOffset:P,methodIdnumOffset:F},constantPool:{cacheOffset:O,instanceKlassOffset:M}}}var eu={x64:nu};function tu(){let{version:t,createNewDefaultVtableIndices:e}=Pe(),n=eu[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Ue(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*W,s=r-17*W,l=r-o*W;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function nu(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var ri=K;try{bt()}catch{ri=Pe}var vt=ri;var ru=`#include <json-glib/json-glib.h>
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
`,ou=/(.+)!([^/]+)\/?([isu]+)?/,Ce=null,ii=null,We=class t{static build(e,n){return oi(n),ii(e,n,r=>new t(Ce.new(e,r,n)))}static enumerateMethods(e,n,r){oi(r);let o=e.match(ou);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let p;if(n.jvmti!==null){let f=Ce.enumerateMethodsJvm(i,s,ot(l),ot(a),ot(c),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ce.dealloc(f)}}else Ne(r.vm,r,f=>{let u=Ce.enumerateMethodsArt(i,s,ot(l),ot(a),ot(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;p=JSON.parse(u.readUtf8String()).map(m=>{let b=m.loader;return m.loader=b!==0?_(h,f,ptr(b)):null,m})}finally{Ce.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return Ce.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ce.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ce.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ce.dealloc(e)}}};function oi(t){Ce===null&&(Ce=iu(t),ii=su(Ce,t.vm))}function iu(t){let e=vt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),b=f;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(O=>{b=b.writePointer(O).add(r)});let I=f.add(s),{vm:L}=t;if(e.flavor==="art"){let O;if(n!==null)O=[0,0,0,0];else{let j=rr(L).offset;O=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let M=we(L),w=Zt(L),C=I;[1,...O,M.size,M.offset.accessFlags,w.size,w.offset.accessFlags,4294967295].forEach(j=>{C=C.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,T)=>{j===void 0&&(j=NULL),C=C.writePointer(j).add(r)})}let x=new CModule(ru,{lock:d,models:p,java_api:f,art_api:I}),P={exceptions:"propagate"},F={exceptions:"propagate",scheduling:"exclusive"};return{handle:x,new:new NativeFunction(x.model_new,"pointer",["pointer","pointer","pointer"],P),has:new NativeFunction(x.model_has,"bool",["pointer","pointer"],F),find:new NativeFunction(x.model_find,"pointer",["pointer","pointer"],F),list:new NativeFunction(x.model_list,"pointer",["pointer"],F),enumerateMethodsArt:new NativeFunction(x.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],P),enumerateMethodsJvm:new NativeFunction(x.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],P),dealloc:new NativeFunction(x.dealloc,"void",["pointer"],F)}}function su(t,e){let n=vt();if(n.flavor!=="art")return au;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Ne(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function au(t,e,n){return n(NULL)}function ot(t){return t?1:0}var St=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var It=1,vr=256,si=65536,lu=305419896,ai=32,li=12,ci=8,di=8,ui=4,pi=4,fi=12,cu=0,du=1,uu=2,pu=3,fu=4,hu=5,_u=6,mu=4096,gu=4097,yu=4099,bu=8192,Eu=8193,vu=8194,Su=8195,Iu=8196,wu=8198,Au=24,Tu=28,Lu=2,Nu=24,hi=y.from([3,0,7,14,0]),br="Ldalvik/annotation/Throws;",Cu=y.from([0]);function ku(t){let e=new Sr,n=Object.assign({},t);return e.addClass(n),e.build()}var Sr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Ou(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,m=12,b=20,I=112;u+=I;let L=u,x=f.length*pi;u+=x;let P=u,F=p.length*ui;u+=F;let O=u,M=s.length*li;u+=M;let w=u,C=o.length*ci;u+=C;let j=u,T=i.length*di;u+=T;let D=u,J=n.length*ai;u+=J;let Z=u,z=c.map(E=>{let k=u;return E.offset=k,u+=4+E.items.length*4,k}),q=n.reduce((E,k)=>(k.classData.constructorMethods.forEach(B=>{let[,H,Q]=B;(H&vr)===0&&Q>=0&&(B.push(u),E.push({offset:u,superConstructor:Q}),u+=Nu)}),E),[]);a.forEach(E=>{E.offset=u,u+=16+E.methods.length*8});let ee=r.map(E=>{u=Er(u,4);let k=u;return E.offset=k,u+=4+2*E.types.length,k}),ie=l.map(E=>{u=Er(u,4);let k=u;return E.offset=k,u+=4+2*E.types.length,k}),ae=[],te=f.map(E=>{let k=u,V=y.from(Ae(E.length)),B=y.from(E,"utf8"),H=y.concat([V,B,Cu]);return ae.push(H),u+=H.length,k}),le=q.map(E=>{let k=u;return u+=hi.length,k}),ne=d.map(E=>{let k=Mu(E);return E.offset=u,u+=k.length,k}),se=n.map((E,k)=>{E.classData.offset=u;let V=xu(E);return u+=V.length,V}),Te=0,$e=0;u=Er(u,4);let X=u,ge=r.length+l.length,xe=4+(o.length>0?1:0)+2+c.length+q.length+a.length+(ge>0?1:0)+1+le.length+d.length+n.length+1,he=4+xe*fi;u+=he;let S=u-Z,N=u,g=y.alloc(N);g.write(`dex
035`),g.writeUInt32LE(N,32),g.writeUInt32LE(I,36),g.writeUInt32LE(lu,40),g.writeUInt32LE(Te,44),g.writeUInt32LE($e,48),g.writeUInt32LE(X,52),g.writeUInt32LE(f.length,56),g.writeUInt32LE(L,60),g.writeUInt32LE(p.length,64),g.writeUInt32LE(P,68),g.writeUInt32LE(s.length,72),g.writeUInt32LE(O,76),g.writeUInt32LE(o.length,80),g.writeUInt32LE(o.length>0?w:0,84),g.writeUInt32LE(i.length,88),g.writeUInt32LE(j,92),g.writeUInt32LE(n.length,96),g.writeUInt32LE(D,100),g.writeUInt32LE(S,104),g.writeUInt32LE(Z,108),te.forEach((E,k)=>{g.writeUInt32LE(E,L+k*pi)}),p.forEach((E,k)=>{g.writeUInt32LE(E,P+k*ui)}),s.forEach((E,k)=>{let[V,B,H]=E,Q=O+k*li;g.writeUInt32LE(V,Q),g.writeUInt32LE(B,Q+4),g.writeUInt32LE(H!==null?H.offset:0,Q+8)}),o.forEach((E,k)=>{let[V,B,H]=E,Q=w+k*ci;g.writeUInt16LE(V,Q),g.writeUInt16LE(B,Q+2),g.writeUInt32LE(H,Q+4)}),i.forEach((E,k)=>{let[V,B,H]=E,Q=j+k*di;g.writeUInt16LE(V,Q),g.writeUInt16LE(B,Q+2),g.writeUInt32LE(H,Q+4)}),n.forEach((E,k)=>{let{interfaces:V,annotationsDirectory:B}=E,H=V!==null?V.offset:0,Q=B!==null?B.offset:0,Se=0,pe=D+k*ai;g.writeUInt32LE(E.index,pe),g.writeUInt32LE(E.accessFlags,pe+4),g.writeUInt32LE(E.superClassIndex,pe+8),g.writeUInt32LE(H,pe+12),g.writeUInt32LE(E.sourceFileIndex,pe+16),g.writeUInt32LE(Q,pe+20),g.writeUInt32LE(E.classData.offset,pe+24),g.writeUInt32LE(Se,pe+28)}),c.forEach((E,k)=>{let{items:V}=E,B=z[k];g.writeUInt32LE(V.length,B),V.forEach((H,Q)=>{g.writeUInt32LE(H.offset,B+4+Q*4)})}),q.forEach((E,k)=>{let{offset:V,superConstructor:B}=E,H=1,Q=1,Se=1,pe=0,Ie=4;g.writeUInt16LE(H,V),g.writeUInt16LE(Q,V+2),g.writeUInt16LE(Se,V+4),g.writeUInt16LE(pe,V+6),g.writeUInt32LE(le[k],V+8),g.writeUInt32LE(Ie,V+12),g.writeUInt16LE(4208,V+16),g.writeUInt16LE(B,V+18),g.writeUInt16LE(0,V+20),g.writeUInt16LE(14,V+22)}),a.forEach(E=>{let k=E.offset,V=0,B=0,H=E.methods.length,Q=0;g.writeUInt32LE(V,k),g.writeUInt32LE(B,k+4),g.writeUInt32LE(H,k+8),g.writeUInt32LE(Q,k+12),E.methods.forEach((Se,pe)=>{let Ie=k+16+pe*8,[Me,je]=Se;g.writeUInt32LE(Me,Ie),g.writeUInt32LE(je.offset,Ie+4)})}),r.forEach((E,k)=>{let V=ee[k];g.writeUInt32LE(E.types.length,V),E.types.forEach((B,H)=>{g.writeUInt16LE(B,V+4+H*2)})}),l.forEach((E,k)=>{let V=ie[k];g.writeUInt32LE(E.types.length,V),E.types.forEach((B,H)=>{g.writeUInt16LE(B,V+4+H*2)})}),ae.forEach((E,k)=>{E.copy(g,te[k])}),le.forEach(E=>{hi.copy(g,E)}),ne.forEach((E,k)=>{E.copy(g,d[k].offset)}),se.forEach((E,k)=>{E.copy(g,n[k].classData.offset)}),g.writeUInt32LE(xe,X);let U=[[cu,1,_],[du,f.length,L],[uu,p.length,P],[pu,s.length,O]];o.length>0&&U.push([fu,o.length,w]),U.push([hu,i.length,j]),U.push([_u,n.length,D]),c.forEach((E,k)=>{U.push([yu,E.items.length,z[k]])}),q.forEach(E=>{U.push([Eu,1,E.offset])}),a.forEach(E=>{U.push([wu,1,E.offset])}),ge>0&&U.push([gu,ge,ee.concat(ie)[0]]),U.push([vu,f.length,te[0]]),le.forEach(E=>{U.push([Su,1,E])}),d.forEach(E=>{U.push([Iu,1,E.offset])}),n.forEach(E=>{U.push([bu,1,E.classData.offset])}),U.push([mu,1,X]),U.forEach((E,k)=>{let[V,B,H]=E,Q=X+4+k*fi;g.writeUInt16LE(V,Q),g.writeUInt32LE(B,Q+4),g.writeUInt32LE(H,Q+8)});let $=new Checksum("sha1");return $.update(g.slice(m+b)),y.from($.getDigest()).copy(g,m),g.writeUInt32LE(Uu(g,m),h),g}};function xu(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(Ae(e.length)).concat(Ae(n.length)).concat(Ae(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ae(s)).concat(Ae(l)).concat(Ae(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)).concat([0]),[])))}function Mu(t){let{thrownTypes:e}=t;return y.from([Lu].concat(Ae(t.type)).concat([1]).concat(Ae(t.value)).concat([Tu,e.length]).concat(e.reduce((n,r)=>(n.push(Au,r),n),[])))}function Ou(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(T=>{let{name:D,superClass:J,sourceFileName:Z}=T;e.add("this"),e.add(D),n.add(D),e.add(J),n.add(J),e.add(Z),T.interfaces.forEach(z=>{e.add(z),n.add(z)}),T.fields.forEach(z=>{let[q,ee]=z;e.add(q),e.add(ee),n.add(ee),o.push([T.name,ee,q])}),T.methods.some(([z])=>z==="<init>")||(T.methods.unshift(["<init>","V",[]]),l.add(D)),T.methods.forEach(z=>{let[q,ee,ie,ae=[],te]=z;e.add(q);let le=c(ee,ie),ne=null;if(ae.length>0){let se=ae.slice();se.sort(),ne=se.join("|");let Te=s[ne];Te===void 0&&(Te={id:ne,types:se},s[ne]=Te),e.add(br),n.add(br),ae.forEach($e=>{e.add($e),n.add($e)}),e.add("value")}if(i.push([T.name,le,q,ne,te]),q==="<init>"){a.add(D+"|"+le);let se=J+"|"+le;l.has(D)&&!a.has(se)&&(i.push([J,le,q,null,0]),a.add(se))}})});function c(T,D){let J=[T].concat(D),Z=J.join("|");if(r[Z]!==void 0)return Z;e.add(T),n.add(T),D.forEach(q=>{e.add(q),n.add(q)});let z=J.map(Du).join("");return e.add(z),r[Z]=[Z,z,T,D],Z}let d=Array.from(e);d.sort();let p=d.reduce((T,D,J)=>(T[D]=J,T),{}),f=Array.from(n).map(T=>p[T]);f.sort(_i);let u=f.reduce((T,D,J)=>(T[d[D]]=J,T),{}),_=Object.keys(r).map(T=>r[T]);_.sort(Pu);let h={},m=_.map(T=>{let[,D,J,Z]=T,z;if(Z.length>0){let q=Z.join("|");z=h[q],z===void 0&&(z={types:Z.map(ee=>u[ee]),offset:-1},h[q]=z)}else z=null;return[p[D],u[J],z]}),b=_.reduce((T,D,J)=>{let[Z]=D;return T[Z]=J,T},{}),I=Object.keys(h).map(T=>h[T]),L=o.map(T=>{let[D,J,Z]=T;return[u[D],u[J],p[Z]]});L.sort(ju);let x=i.map(T=>{let[D,J,Z,z,q]=T;return[u[D],b[J],p[Z],z,q]});x.sort(Fu);let P=Object.keys(s).map(T=>s[T]).map(T=>({id:T.id,type:u[br],value:p.value,thrownTypes:T.types.map(D=>u[D]),offset:-1})),F=P.map(T=>({id:T.id,items:[T],offset:-1})),O=F.reduce((T,D,J)=>(T[D.id]=J,T),{}),M={},w=[],C=t.map(T=>{let D=u[T.name],J=It,Z=u[T.superClass],z,q=T.interfaces.map(X=>u[X]);if(q.length>0){q.sort(_i);let X=q.join("|");z=M[X],z===void 0&&(z={types:q,offset:-1},M[X]=z)}else z=null;let ee=p[T.sourceFileName],ie=x.reduce((X,ge,xe)=>{let[he,S,N,g,U]=ge;return he===D&&X.push([xe,N,g,S,U]),X},[]),ae=null,te=ie.filter(([,,X])=>X!==null).map(([X,,ge])=>[X,F[O[ge]]]);te.length>0&&(ae={methods:te,offset:-1},w.push(ae));let le=L.reduce((X,ge,xe)=>{let[he]=ge;return he===D&&X.push([xe>0?1:0,It]),X},[]),ne=p["<init>"],se=ie.filter(([,X])=>X===ne).map(([X,,,ge])=>{if(l.has(T.name)){let xe=-1,he=x.length;for(let S=0;S!==he;S++){let[N,g,U]=x[S];if(N===Z&&U===ne&&g===ge){xe=S;break}}return[X,It|si,xe]}else return[X,It|si|vr,-1]}),Te=Ru(ie.filter(([,X])=>X!==ne).map(([X,,,,ge])=>[X,ge|It|vr]));return{index:D,accessFlags:J,superClassIndex:Z,interfaces:z,sourceFileIndex:ee,annotationsDirectory:ae,classData:{instanceFields:le,constructorMethods:se,virtualMethods:Te,offset:-1}}}),j=Object.keys(M).map(T=>M[T]);return{classes:C,interfaces:j,fields:L,methods:x,protos:m,parameters:I,annotationDirectories:w,annotationSets:F,throwsAnnotations:P,types:f,strings:d}}function Ru(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function _i(t,e){return t-e}function Pu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function ju(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Fu(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Du(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ae(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Er(t,e){let n=t%e;return n===0?t:t+e-n}function Uu(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var mi=ku;var Vu=1,Ir=null,gi=null;function yi(t){Ir=t}function wr(t,e,n){let r=it(t);return r===null&&(t.indexOf("[")===0?r=Ar(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=zu(t,e,n))),Object.assign({className:t},r)}var bi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:ke,toJni:ke,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:ke,toJni:ke,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:ke,toJni:ke,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:ke,toJni:ke,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:ke,toJni:ke,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:ke,toJni:ke,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Bu=new Set(Object.values(bi).map(t=>t.name));function it(t){let e=bi[t];return e!==void 0?e:null}function zu(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Ju(n):o=$u(t,e,n),r[t]=o),o}function Ju(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function $u(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:Ke(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,p){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),p)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Gu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Hu("["+e,n),t),{});function Hu(t,e){let n=v.prototype,r=Qu(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Ku(i,e)},fromJni(i,s,l){return qu(i,o,s,l)},toJni(i,s){return Wu(i,o,s)}}}function Ar(t,e,n){let r=Gu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=wr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Bu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let m=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,p))}finally{p.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),f)}return u.$dispose=Zu,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=n.use(o).$borrowClassHandle(p);try{let m=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let b=0;b!==u;b++){let I=i.toJni(d[b],p);try{p.setObjectArrayElement(m,b,I)}finally{i.type==="pointer"&&p.getObjectRefType(I)===Vu&&p.deleteLocalRef(I)}p.throwIfExceptionPending()}return m}finally{h.unref(p)}}}}function Zu(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function qu(t,e,n,r){if(t.isNull())return null;let o=it(e.typeName),i=n.getArrayLength(t);return new Qt(t,e,o,i,n,r)}function Wu(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=it(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)a(d.add(p*l),c(t[p]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Ku(t,e){if(t===null)return!0;if(t instanceof Qt)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=it(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Qt(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,gi)}gi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Qt.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Qt(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Ir.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Ir.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function Ke(t){return"L"+t.replace(/\./g,"/")+";"}function Qu(t){return t.charAt(0).toUpperCase()+t.slice(1)}function ke(t){return t}var Yu=4,{ensureClassInitialized:Ei,makeMethodMangler:Ti}=Wt,Xu=8,Nr=1,At=2,Ve=3,Tr=1,Cr=2,Yt=1,Li=2,vi=Symbol("PENDING_USE"),Si="/data/local/tmp",{getCurrentThreadId:en,pointerSize:wt}=Process,be={state:"empty",factories:[],loaders:null,Integer:null},Y=null,oe=null,Ni=null,Ci=null,ki=null,xi=null,Mi=null,Ii=null,Lr=null,at=new Map,Je=class t{static _initialize(e,n){Y=e,oe=n,Ni=n.flavor==="art",n.flavor==="jvm"&&(Ei=Xo,Ti=ti)}static _disposeAll(e){be.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=bp(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Mr(i,e),i}constructor(){this.cacheDir=Si,this.codeCacheDir=Si+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new St(10,tp),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],be.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),cr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&be.state==="ready"&&this===be.factories[0]&&Mr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Y.getEnv(),{_loader:s}=this,l=s!==null?rp(e,s,i):np(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===vi;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=vi),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=ep(),i=Object.create(Rr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Ei(r,a),i.$l=We.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Y.getEnv();return e.$clone(n)}cast(e,n,r){let o=Y.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Yt,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Yt,r,!1);return i.$r=Script.bindWeak(i,Y.makeHandleDestructor(e)),i}array(e,n){let r=Y.getEnv(),o=it(e);o!==null&&(e=o.name);let i=Ar("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Y.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:Ke(l),sourceFileName:vp(l),superClass:Ke(c.$n),interfaces:a.map(w=>Ke(w.$n)),fields:d,methods:p},u=a.slice();a.forEach(w=>{Array.prototype.slice.call(w.class.getInterfaces()).forEach(C=>{let j=this.cast(C,o).getCanonicalName();u.push(this.use(j))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(w=>{let C=this._getType(_[w]);d.push([w,C.name])});let h={},m={};u.forEach(w=>{let C=w.$borrowClassHandle(n);r.push(C);let j=C.value;w.$ownMembers.filter(T=>w[T].overloads!==void 0).forEach(T=>{let D=w[T],J=D.overloads,Z=J.map(z=>wi(T,z.returnType,z.argumentTypes));h[T]=[D,Z,j],J.forEach((z,q)=>{let ee=Z[q];m[ee]=[z,j]})})});let b=e.methods||{},L=Object.keys(b).reduce((w,C)=>{let j=b[C],T=C==="$init"?"<init>":C;return j instanceof Array?w.push(...j.map(D=>[T,D])):w.push([T,j]),w},[]),x=[];L.forEach(([w,C])=>{let j=Ve,T,D,J=[],Z;if(typeof C=="function"){let ie=h[w];if(ie!==void 0&&Array.isArray(ie)){let[ae,te,le]=ie;if(te.length>1)throw new Error(`More than one overload matching '${w}': signature must be specified`);delete m[te[0]];let ne=ae.overloads[0];j=ne.type,T=ne.returnType,D=ne.argumentTypes,Z=C;let se=n.toReflectedMethod(le,ne.handle,0),Te=s(n.handle,se,i.getGenericExceptionTypes);J=Or(n,Te).map(Ke),n.deleteLocalRef(Te),n.deleteLocalRef(se)}else T=this._getType("void"),D=[],Z=C}else{if(C.isStatic&&(j=At),T=this._getType(C.returnType||"void"),D=(C.argumentTypes||[]).map(te=>this._getType(te)),Z=C.implementation,typeof Z!="function")throw new Error("Expected a function implementation for method: "+w);let ie=wi(w,T,D),ae=m[ie];if(ae!==void 0){let[te,le]=ae;delete m[ie],j=te.type,T=te.returnType,D=te.argumentTypes;let ne=n.toReflectedMethod(le,te.handle,0),se=s(n.handle,ne,i.getGenericExceptionTypes);J=Or(n,se).map(Ke),n.deleteLocalRef(se),n.deleteLocalRef(ne)}}let z=T.name,q=D.map(ie=>ie.name),ee="("+q.join("")+")"+z;p.push([w,z,q,J,j===At?Xu:0]),x.push([w,ee,j,T,D,Z])});let P=Object.keys(m);if(P.length>0)throw new Error("Missing implementation for: "+P.join(", "));let F=Xt.fromBuffer(mi(f),this);try{F.load()}finally{F.file.delete()}let O=this.use(e.name),M=L.length;if(M>0){let w=3*wt,C=Memory.alloc(M*w),j=[],T=[];x.forEach(([Z,z,q,ee,ie,ae],te)=>{let le=Memory.allocUtf8String(Z),ne=Memory.allocUtf8String(z),se=Oi(Z,O,q,ee,ie,ae);C.add(te*w).writePointer(le),C.add(te*w+wt).writePointer(ne),C.add(te*w+2*wt).writePointer(se),T.push(le,ne),j.push(se)});let D=O.$borrowClassHandle(n);r.push(D);let J=D.value;n.registerNatives(J,C,M),n.throwIfExceptionPending(),O.$nativeMethods=j}return O}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Y.getEnv(),{flavor:o}=oe;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=oe["art::gc::Heap::VisitObjects"]===void 0;if(i&&oe["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ne(Y,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=oe,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((b,I,L,x)=>(L.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let p=Memory.alloc(8);p.writeS64(c);let f=Memory.alloc(Yu),u=Memory.alloc(wt);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),m=[];for(let b=0;b!==_;b++)m.push(h.add(b*wt).readPointer());i.deallocate(h);try{for(let b of m){let I=this.cast(b,o);if(r.onMatch(I)==="stop")break}r.onComplete()}finally{m.forEach(b=>{n.deleteLocalRef(b)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=yt.$new(r,Y),l,a=i.$borrowClassHandle(n);try{let f=oe["art::JavaVMExt::DecodeGlobal"](oe.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(n)}let c=0,d=gt.$new();oe["art::gc::Heap::GetInstances"](oe.artHeap,s,l,c,d);let p=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=oe["art::JavaVMExt::AddGlobalRef"],a=oe.vm,c,d=i.$borrowClassHandle(n);try{c=oe["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let p=_r(c,f=>{s.push(l(a,r,f))});oe["art::gc::Heap::VisitObjects"](oe.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(oe.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return oe.addLocalReference=d,Y.perform(p=>{i(this,p)}),"stop"},onError(a){},onComplete(){oe.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=Wt,c=l.handle.add(a).readPointer(),d,p=o.$borrowClassHandle(l);try{d=oe.dvmDecodeIndirectRef(c,p.value)}finally{p.unref(l)}let f=d.toMatchPattern(),u=oe.dvmHeapSourceGetBase(),h=oe.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(m,b)=>{oe.dvmIsValidObject(m)&&Y.perform(I=>{let L=I.handle.add(a).readPointer(),x,P=oe.addLocalReference(L,m);try{x=s.cast(P,o)}finally{I.deleteLocalRef(P)}if(r.onMatch(x)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Xt(e,null,this)}_getType(e,n=!0){return wr(e,n,this)}};function ep(){return function(t,e,n,r){return Rr.call(this,t,e,n,r)}}function Rr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Y.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Ci)}Ci={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Rr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Y.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$s.$C;return new e(this.$h,Li,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Y.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=op(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Y.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Y.getEnv(),o=this.$borrowClassHandle(r);try{n=ip(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Pr(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Y.getEnv(),l=this.$borrowClassHandle(s);try{n=sp(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Pr(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Pr.prototype.ref=function(){return this.refs++,this};Pr.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function tp(t,e){t.unref(e)}function np(t){let e=t.replace(/\./g,"/");return function(n){let r=en();Pi(r);try{return n.findClass(e)}finally{ji(r)}}}function rp(t,e,n){return Lr===null&&(Ii=n.vaMethod("pointer",["pointer"]),Lr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=en();Pi(i);try{let s=Ii(r.handle,e.$h,Lr,o);return r.throwIfExceptionPending(),s}finally{ji(i),r.deleteLocalRef(o)}}}function op(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function ip(t,e,n){let{$n:r,$f:o}=e,i=Ep(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let b,I,L=n.getObjectArrayElement(_,m);try{b=n.fromReflectedMethod(L),I=a(n.handle,L,l.getGenericParameterTypes)}finally{n.deleteLocalRef(L)}let x;try{x=Or(n,I).map(P=>o._getType(P))}finally{n.deleteLocalRef(I)}d.push(st(i,e,Nr,b,f,x,n)),p.push(st(i,e,Ve,b,u,x,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let b=n.javaLangObject(),I=n.getMethodId(b,"<init>","()V");d.push(st(i,e,Nr,I,f,[],n)),p.push(st(i,e,Ve,I,u,[],n))}}finally{n.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:kr(d),initOnly:kr(p)}}function sp(t,e,n,r,o){return e.startsWith("m")?ap(t,e,n,r,o):mp(t,e,n,r,o)}function ap(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?At:Ve,_=ptr(f.substr(1)),h,m=[],b=o.toReflectedMethod(n,_,u===At?1:0);try{let I=!!c(o.handle,b,l.isVarArgs),L=a(o.handle,b,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(L))}finally{o.deleteLocalRef(L)}let x=a(o.handle,b,l.getParameterTypes);try{let P=o.getArrayLength(x);for(let F=0;F!==P;F++){let O=o.getObjectArrayElement(x,F),M;try{M=I&&F===P-1?o.getArrayTypeName(O):o.getTypeName(O)}finally{o.deleteLocalRef(O)}let w=i._getType(M);m.push(w)}}finally{o.deleteLocalRef(x)}}catch{return null}finally{o.deleteLocalRef(b)}return st(t,r,u,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&fp(d);let p=kr(d);return function(f){return p}}function kr(t){let e=lp();return Object.setPrototypeOf(e,ki),e._o=t,e}function lp(){let t=function(){return t.invoke(this,arguments)};return t}ki=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}xr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Qe(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Qe(this),this._o[0].implementation},set(t){Qe(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Qe(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Qe(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Qe(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Qe(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Ve&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;xr(this.methodName,this.overloads,"argument types do not match any of:")}}});function wi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Qe(t){let e=t._o;e.length>1&&xr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function xr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function st(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=Y.getEnv());let d,p;return n===Ve?(d=s.vaMethod(a,c,l),p=s.nonvirtualVaMethod(a,c,l)):n===At?(d=s.staticVaMethod(a,c,l),p=d):(d=s.constructor(c,l),p=d),cp([t,e,n,r,o,i,d,p])}function cp(t){let e=dp();return Object.setPrototypeOf(e,xi),e._p=t,e}function dp(){let t=function(){return t.invoke(this,arguments)};return t}xi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Nr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Y),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,p=Oi(i,s,l,c,d,t,this),f=Ti(a);p._m=f,this._r=p,f.replace(p,l===Ve,d,Y,oe),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return st(...e,null,t)}},invoke:{value(t,e){let n=Y.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Ve,c=e.length,d=2+c;n.pushLocalFrame(d);let p=null;try{let f;a?f=t.$getHandle():(p=t.$borrowClassHandle(n),f=p.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,oe),Ni&&l._c.has(en())&&(_=Li));let h=[n.handle,f,u];for(let I=0;I!==c;I++)h.push(s[I].toJni(e[I],n));let m;_===Yt?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let b=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(b,n,!0)}finally{p!==null&&p.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Oi(t,e,n,r,o,i,s=null){let l=new Set,a=up([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function up(t){return function(){return pp(arguments,t)}}function pp(t,e){let n=new v(t[0],Y),[r,o,i,s,l,a,c,d]=e,p=[],f;if(i===Ve){let h=o.$C;f=new h(t[1],Yt,n,!1)}else f=o;let u=en();n.pushLocalFrame(3);let _=!0;Y.link(u,n);try{d.add(u);let h;c===null||!at.has(u)?h=a:h=c;let m=[],b=t.length-2;for(let x=0;x!==b;x++){let F=l[x].fromJni(t[2+x],n,!1);m.push(F),p.push(F)}let I=h.apply(f,m);if(!s.isCompatible(I))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let L=s.toJni(I,n);return s.type==="pointer"&&(L=n.popLocalFrame(L),_=!1,p.push(I)),L}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{Y.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function fp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(hp([e,n]))}function hp(t){let e=_p();return Object.setPrototypeOf(e,Mi),e._p=t,e}function _p(){return function(){return this}}Mi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function mp(t,e,n,r,o){let i=e[2]==="s"?Tr:Cr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Tr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let p,f,u=d.type;return i===Tr?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),gp([i,d,s,p,f])}function gp(t){return function(e){return new Ri([e].concat(t))}}function Ri(t){this._p=t}Object.defineProperties(Ri.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Y.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Cr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Y.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===Cr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Xt=class t{static fromBuffer(e,n){let r=Ai(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),yp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Y.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Ai(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Ai(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function yp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function bp(){switch(be.state){case"empty":{be.state="pending";let t=be.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");be.loaders=e.$new(),be.Integer=n;let r=t.loader;return r!==null&&Mr(t,r),be.state="ready",be}case"pending":do Thread.sleep(.05);while(be.state==="pending");return be;case"ready":return be}}function Mr(t,e){let{factories:n,loaders:r,Integer:o}=be,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Pi(t){let e=at.get(t);e===void 0&&(e=0),e++,at.set(t,e)}function ji(t){let e=at.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?at.delete(t):at.set(t,e)}function Ep(t){return t.slice(t.lastIndexOf(".")+1)}function Or(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function vp(t){let e=t.split(".");return e[e.length-1]+".java"}var Sp=4,Fi=Process.pointerSize,jr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Je,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=vt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Re(e);return this.vm=n,yi(n),Je._initialize(n,e),this.classFactory=new Je,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Je._disposeAll(n),v.dispose(n)}),Script.nextTick(()=>{Re.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return bt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ye("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Sp),l=Memory.alloc(Fi);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let p=0;p!==a;p++)d.push(c.add(p*Fi).readPointer());o.deallocate(c);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ne(n,o,l=>{let a=sr(c=>{let d=i(s,l,c);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ne(r,i,p=>{let f=ar(u=>(a.push(c(d,p,u)),!0));ir(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(p=>{let f=n.cast(p,l);e.onMatch(f)})}finally{a.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),p=a*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let b=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(b)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return We.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Di(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Di(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,Ui(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];c.implementation=function(...d){let p=c.call(this,...d);return!i&&s==="early"&&(i=!0,Ui(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return lr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return pr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return fr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return ur(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Di(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ui(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var Fr=new jr;Script.bindWeak(Fr,()=>{Fr._dispose()});var me=Fr;var Ip="[LINGFANS_ACTIVITYVIEW_PERMISSION] profile=HUAQIN",Ur="HUAQIN",Be="opensource-activityview_permission_huaqin_hook@d9eda47475a7f0a3",nn=["com.zzh.superlingfans"],rn=["com.zzh.launcher50s.alpha"],Qi="LingFansSystemAlertActivityView",Dr="LegacyActivityView",wp=1e3,Vi="android",Ap=64,Tp=1024,Yi="__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_VERSION__",Xi="__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_PROFILE__",es="__LINGFANS_FLOATING_ACTIVITYVIEW_PERMISSION_INSTALLED_METHODS__",Lp="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__",Np="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__",Cp="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__",Bi=Be,zi="HUAQIN",Vr="debug.lf.floating_av_enabled",Br="debug.lf.floating_av_native_enabled",kp="debug.lf.av_hook_state",ts="debug.lf.av_hook_pid",ns="debug.lf.av_hook_version",xp="debug.lf.av_hook_methods",Mp="debug.lf.av_hook_profile",Op="debug.lf.floating_av_permission_state",rs="debug.lf.floating_av_permission_pid",os="debug.lf.floating_av_permission_version",Rp="debug.lf.floating_av_permission_methods",Pp="debug.lf.floating_av_permission_profile",is="installed",jp="debug.lf.floating_av_displays",Fp="debug.lf.floating_av_targets",zr="a13_display_createVirtualDisplayInternal",Jr="a13_display_createVirtualDisplayLocked",$r="a13_atms_isActivityStartAllowedOnDisplay",Gr="a13_root_canLaunchOnDisplay",Hr="a13_input_injectInputEvent",Zr="a13_input_injectInputEventToTarget",qr="a13_display_releaseVirtualDisplayLocked",Wr="a13_display_virtualDisplayDevice_binderDied",Kr="a13_am_getTasks",Qr="a13_am_removeTask",ss={di:zr,dl:Jr,at:$r,r:Gr,i:Hr,it:Zr,dr:qr,db:Wr,gt:Kr,rt:Qr},Dp=["di","dl","dr","db","at","r","i","it","gt","rt"];function G(t){console.log(`${Ip} ${t}`)}function Ji(t){return Array.from(t).sort().join(",")}function as(t){return`a13:${Dp.filter(e=>t.has(ss[e])).join(",")}`}function ls(t){return t.has(zr)&&t.has(Jr)&&t.has($r)&&t.has(Gr)&&t.has(Hr)&&t.has(Zr)&&t.has(qr)&&t.has(Wr)&&t.has(Kr)&&t.has(Qr)}function cs(){let t=globalThis[es],e=new Set;if(typeof t!="string")return e;let n=t.trim();return n.startsWith("a13:")&&(n=n.substring(4)),n.split(",").forEach(r=>{let o=r.trim();o.length>0&&e.add(ss[o]||o)}),e}function Up(){let t=globalThis;return t[Yi]===Be&&t[Xi]===Ur&&ls(cs())}function $i(t,e){let n=globalThis,r=as(e);n[Yi]=Be,n[Xi]=Ur,n[es]=r;try{t.set(Op,is),t.set(rs,String(Process.id)),t.set(os,Be),t.set(Pp,Ur),t.set(Rp,r)}catch(o){G(`hook_mark_write_failed error=${o}`)}}function Gi(t,e){let n=globalThis,r=as(e);n[Lp]=Bi,n[Np]=zi,n[Cp]=r,t.set(kp,is),t.set(ts,String(Process.id)),t.set(ns,Bi),t.set(Mp,zi),t.set(xp,r)}function tn(t){return String(t.get(Br,"0"))==="1"}function Ye(t){return String(t.get(Vr,"0"))==="1"}function Vp(t){if(t===null)return!1;for(let e=0;e<t.length;e+=1)if(nn.indexOf(String(t[e]))>=0)return!0;return!1}function Bp(t){if(t===null)return!1;for(let e=0;e<t.length;e+=1)if(rn.indexOf(String(t[e]))>=0)return!0;return!1}function Hi(t){return t!=null&&nn.indexOf(String(t))>=0}function Zi(t){return t!=null&&rn.indexOf(String(t))>=0}function qi(t){return String(t)===Qi}function Wi(t){if(t==null)return-1;try{return Number(t.getDisplayId())}catch{return-1}}function Ki(t){if(t==null)return"";try{return String(t.getClass().getName())}catch{return""}}function zp(){let t=me.use("android.os.Binder"),e=me.use("android.app.AppGlobals"),n=me.use("android.os.SystemProperties"),o=me.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").class.getDeclaredField("mUniqueIndex");if(o.setAccessible(!0),Up()){let S=cs();$i(n,S),Gi(n,S),G("hooks_already_installed");return}let i=String(n.get(os,"")),s=Number(n.get(rs,"0")),l=String(n.get(ns,"")),a=Number(n.get(ts,"0"));if(s===Process.id&&i===Be||a===Process.id&&l===Be)throw new Error("shared_activityview_runtime_already_installed");if(s===Process.id&&i.length>0&&i!==Be||a===Process.id&&l.length>0&&l!==Be)throw new Error("existing_activityview_runtime_requires_migration_restart");String(n.get(Vr,""))===""&&n.set(Vr,"0"),String(n.get(Br,""))===""&&n.set(Br,"0");let p=e.getPackageManager(),f=new Set,u=new Map,_=new Set,h=new Map,m=new Set,b=new Set,I=[],L=new Map;function x(){n.set(jp,Array.from(m).sort((S,N)=>S-N).join(","))}function P(){n.set(Fp,Array.from(L.entries()).filter(([,S])=>m.has(S)).map(([S,N])=>`${S}=${N}`).join(","))}function F(){for(let S=0;S<nn.length;S+=1){let N=nn[S];try{let g=Number(p.getPackageUid(N,0,0));g>=0&&(f.add(g),u.set(g,!0))}catch(g){G(`host_uid_resolve_failed package=${N} error=${g}`)}}for(let S=0;S<rn.length;S+=1){let N=rn[S];try{let g=Number(p.getPackageUid(N,0,0));g>=0&&(_.add(g),h.set(g,!0))}catch(g){G(`launcher_uid_resolve_failed package=${N} error=${g}`)}}}function O(S){try{let N=p.getPackagesForUid(S);if(N===null)return null;let g=[];for(let U=0;U<N.length;U+=1)g.push(String(N[U]));return g}catch(N){return G(`packagesForUid_failed uid=${S} error=${N}`),null}}function M(S){if(f.has(S))return!0;let N=u.get(S);if(N!==void 0)return N;let g=Vp(O(S));return u.set(S,g),g&&f.add(S),g}function w(S){if(_.has(S))return!0;let N=h.get(S);if(N!==void 0)return N;let g=Bp(O(S));return h.set(S,g),g&&_.add(S),g}function C(S){try{return S==null?-1:Number(o.getInt(S))}catch{return-1}}function j(S){let N=new Set;try{let g=S.mVirtualDisplayDevices.value,U=Number(g.size());for(let $=0;$<U;$+=1){let E=C(g.valueAt($));E>=0&&N.add(E)}}catch(g){G(`floating_display_device_snapshot_failed error=${g}`)}return N}function T(S,N){try{let g=S.mVirtualDisplayDevices.value,U=Number(g.size()),$=[];for(let E=0;E<U;E+=1){let k=g.valueAt(E),V=C(k);V>=0&&!N.has(V)&&$.push(k)}if($.length===1)return $[0];G(`floating_display_device_create_delta_invalid count=${$.length}`)}catch(g){G(`floating_display_device_create_delta_failed error=${g}`)}return null}function D(S,N){let g=C(S);if(g<0||N<=0){G(`floating_display_device_track_skipped displayId=${N} uniqueIndex=${g}`);return}I.push({deviceUniqueIndex:g,displayId:N}),G(`floating_display_device_tracked displayId=${N} uniqueIndex=${g}`)}function J(S,N){let g=I.findIndex(E=>E.deviceUniqueIndex===S);if(g<0){G(`floating_display_cleanup_miss reason=${N} uniqueIndex=${S} tracked=${I.map(E=>`${E.displayId}:${E.deviceUniqueIndex}`).join("|")||"none"}`);return}let $=I.splice(g,1)[0].displayId;G(`floating_display_device_matched reason=${N} displayId=${$} uniqueIndex=${S}`),m.delete($);for(let[E,k]of L.entries())k===$&&(L.delete(E),G(`managed_target_unbound package=${E} displayId=${$}`));x(),P(),G(`untrack_floating_display reason=${N} displayId=${$}`)}function Z(S,N){J(C(S),N)}function z(S,N){try{let g=Number(S),U=Number.isFinite(g)?g:Number(S.getDisplay().getDisplayId());U>0&&(m.add(U),x(),G(`track_floating_display reason=${N} displayId=${U}`))}catch(g){G(`track_floating_display_failed reason=${N} class=${Ki(S)} error=${g}`)}}function q(S,N){try{let g=Number(S),U=Number.isFinite(g)?g:Number(S.getDisplay().getDisplayId());U>0&&(b.add(U),G(`track_native_display reason=${N} displayId=${U}`))}catch(g){G(`track_native_display_failed reason=${N} class=${Ki(S)} error=${g}`)}}function ee(S){return S>0&&m.has(S)}function ie(S,N){return Ye(n)&&M(N)&&ee(S)}function ae(S,N){return tn(n)&&S>0&&b.has(S)&&w(N)}function te(S,N){if(!Ye(n)||!ee(S))return!1;let g=O(N)||[];for(let U of g){let $=L.get(U);if($!==void 0&&!m.has($)){L.delete(U),P();continue}if($===S)return!0}return!1}function le(S,N,g){if(S.length===0||!ee(N))return!1;let U=L.get(S);return L.set(S,N),U!==N&&(P(),G(`managed_target_bound package=${S} displayId=${N} reason=${g}`)),!0}function ne(S){if(S==null)return"";try{let N=S.getComponent();if(N!==null)return String(N.getPackageName());let g=S.getPackage();return g===null?"":String(g)}catch(N){return G(`intent_package_resolve_failed error=${N}`),""}}function se(S,N){return ie(S,N)||ae(S,N)||te(S,N)}function Te(){try{let N=me.use("android.hardware.display.DisplayManagerGlobal").getInstance(),g=N.getDisplayIds();for(let U=0;U<g.length;U+=1){let $=Number(g[U]),E=N.getDisplayInfo($);if(E===null)continue;let k=String(E.name.value);k===Qi?m.add($):k===Dr&&b.add($)}G(`existing_displays_recovered floating=${Array.from(m).join("|")||"none"} native=${Array.from(b).join("|")||"none"}`),x(),P()}catch(S){G(`existing_displays_recover_failed error=${S}`)}}function $e(S){let N=me.use("com.android.server.display.DisplayManagerService"),g=N.createVirtualDisplayInternal.overload("android.hardware.display.VirtualDisplayConfig","android.hardware.display.IVirtualDisplayCallback","android.media.projection.IMediaProjection","android.companion.virtual.IVirtualDevice","android.window.DisplayWindowPolicyController","java.lang.String");g.implementation=function(B,H,Q,Se,pe,Ie){let Me=B===null?"":String(B.getName()),je=Ye(n)&&Hi(Ie)&&qi(Me),Tt=tn(n)&&Zi(Ie)&&Me===Dr;if(je||Tt){let Lt=je?this.mVirtualDisplayAdapter.value:null,Nt=je?j(Lt):new Set;G(`patch_createVirtualDisplayInternal package=${String(Ie)} name=${Me}`);let lt=t.clearCallingIdentity();try{let Ct=Number(g.call(this,B,H,Q,Se,pe,Vi));return je?(z(Ct,"createVirtualDisplayInternal"),D(T(Lt,Nt),Ct)):q(Ct,"createVirtualDisplayInternal"),Ct}finally{t.restoreCallingIdentity(lt)}}return Number(g.call(this,B,H,Q,Se,pe,Ie))},S.add(zr),G("hook_installed method=DisplayManagerService.createVirtualDisplayInternal");let U=N.createVirtualDisplayLocked.overload("android.hardware.display.IVirtualDisplayCallback","android.media.projection.IMediaProjection","int","java.lang.String","android.view.Surface","int","android.hardware.display.VirtualDisplayConfig");U.implementation=function(B,H,Q,Se,pe,Ie,Me){let je=Me===null?"":String(Me.getName()),Tt=Ye(n)&&Hi(Se)&&qi(je),Lt=tn(n)&&Zi(Se)&&je===Dr;if(Tt||Lt){let Nt=Number(Ie)|Ap|Tp;G(`patch_createVirtualDisplayLocked package=${String(Se)} flags=${Ie} patchedFlags=${Nt}`);let lt=Number(U.call(this,B,H,wp,Vi,pe,Nt,Me));return Tt?z(lt,"createVirtualDisplayLocked"):q(lt,"createVirtualDisplayLocked"),lt}return Number(U.call(this,B,H,Q,Se,pe,Ie,Me))},S.add(Jr),G("hook_installed method=DisplayManagerService.createVirtualDisplayLocked");let E=me.use("com.android.server.display.VirtualDisplayAdapter").releaseVirtualDisplayLocked.overload("android.os.IBinder");E.implementation=function(B){let H=E.call(this,B);return Z(H,"releaseVirtualDisplayLocked"),H},S.add(qr),G("hook_installed method=VirtualDisplayAdapter.releaseVirtualDisplayLocked");let V=me.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").binderDied.overload();V.implementation=function(){let B=C(this);try{V.call(this)}finally{J(B,"VirtualDisplayDevice.binderDied")}},S.add(Wr),G("hook_installed method=VirtualDisplayDevice.binderDied")}function X(S){let g=me.use("com.android.server.wm.ActivityTaskManagerService").isActivityStartAllowedOnDisplay.overload("int","android.content.Intent","java.lang.String","int");g.implementation=function(E,k,V,B){let H=Number(t.getCallingUid());return M(H)&&le(ne(k),Number(E),"ActivityTaskManagerService.isActivityStartAllowedOnDisplay"),g.call(this,E,k,V,B)?!0:se(Number(E),H)?(G(`allow_atms_activity_start displayId=${E} uid=${H} userId=${B}`),!0):!1},S.add($r),G("hook_installed method=ActivityTaskManagerService.isActivityStartAllowedOnDisplay");let $=me.use("com.android.server.wm.RootWindowContainer").canLaunchOnDisplay.overload("com.android.server.wm.ActivityRecord","int");$.implementation=function(E,k){try{let B=E===null?"":String(E.packageName.value),H=Number(E===null?t.getCallingUid():E.launchedFromUid.value);M(H)&&le(B,Number(k),"RootWindowContainer.canLaunchOnDisplay")}catch(B){G(`root_managed_target_bind_failed displayId=${k} error=${B}`)}if($.call(this,E,k))return!0;let V=Number(t.getCallingUid());try{let B=Number(E.launchedFromUid.value);B>0&&(V=B)}catch{}return se(Number(k),V)?(G(`allow_root_launch displayId=${k} uid=${V}`),!0):!1},S.add(Gr),G("hook_installed method=RootWindowContainer.canLaunchOnDisplay")}function ge(S){let N=me.use("com.android.server.input.InputManagerService"),g=N.injectInputEvent.overload("android.view.InputEvent","int");g.implementation=function($,E){let k=Wi($),V=Number(t.getCallingUid());if(ie(k,V)||ae(k,V)){let B=t.clearCallingIdentity();try{return!!g.call(this,$,E)}finally{t.restoreCallingIdentity(B)}}return!!g.call(this,$,E)},S.add(Hr),G("hook_installed method=InputManagerService.injectInputEvent");let U=N.injectInputEventToTarget.overload("android.view.InputEvent","int","int");U.implementation=function($,E,k){let V=Wi($),B=Number(t.getCallingUid());if(ie(V,B)||ae(V,B)){let H=t.clearCallingIdentity();try{return!!U.call(this,$,E,k)}finally{t.restoreCallingIdentity(H)}}return!!U.call(this,$,E,k)},S.add(Zr),G("hook_installed method=InputManagerService.injectInputEventToTarget")}function xe(S){let N=me.use("com.android.server.am.ActivityManagerService"),g=N.getTasks.overload("int");g.implementation=function($){let E=Number(t.getCallingUid());if(Ye(n)&&M(E)){G(`allow_get_tasks uid=${E} maxNum=${$}`);let k=t.clearCallingIdentity();try{return g.call(this,$)}finally{t.restoreCallingIdentity(k)}}return g.call(this,$)},S.add(Kr),G("hook_installed method=ActivityManagerService.getTasks");let U=N.removeTask.overload("int");U.implementation=function($){let E=Number(t.getCallingUid());if(Ye(n)&&M(E)){G(`allow_remove_task uid=${E} taskId=${$}`);let k=t.clearCallingIdentity();try{return!!U.call(this,$)}finally{t.restoreCallingIdentity(k)}}return!!U.call(this,$)},S.add(Qr),G("hook_installed method=ActivityManagerService.removeTask")}F(),Te();let he=new Set;if($e(he),X(he),ge(he),xe(he),!ls(he))throw new Error(`ActivityView Android 13 hook methods incomplete: ${Ji(he)}`);$i(n,he),Gi(n,he),G(`shared_hooks_installed version=${Be} methods=${Ji(he)}`),G(`runtime_switches floating=${Ye(n)} native=${tn(n)}`)}G(`pid=${Process.id} arch=${Process.arch}`);me.available?me.perform(()=>{G(`java_available android=${me.androidVersion}`),zp()}):G("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: activityview_permission_huaqin_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-activityview_permission_huaqin_hook@d9eda47475a7f0a3 */
/* LINGFANS_PLAN_BINDING: plan.av_hook|runtime.av_hook.5176192714ebc3ec */
