"use strict";(()=>{var Ji=Object.defineProperty;var $i=(t,e)=>{for(var n in e)Ji(t,n,{get:e[n],enumerable:!0})};var Me=[],ke=[],nn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=nn.length;t<e;++t)Me[t]=nn[t],ke[nn.charCodeAt(t)]=t;ke[45]=62;ke[95]=63;function Gi(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Hi(t,e,n){return(e+n)*3/4-n}function Gr(t){let e=Gi(t),n=e[0],r=e[1],o=new Uint8Array(Hi(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=ke[t.charCodeAt(l)]<<18|ke[t.charCodeAt(l+1)]<<12|ke[t.charCodeAt(l+2)]<<6|ke[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=ke[t.charCodeAt(l)]<<2|ke[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=ke[t.charCodeAt(l)]<<10|ke[t.charCodeAt(l+1)]<<4|ke[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Zi(t){return Me[t>>18&63]+Me[t>>12&63]+Me[t>>6&63]+Me[t&63]}function qi(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Zi(i))}return r.join("")}function rn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(qi(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Me[i>>2]+Me[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Me[i>>10]+Me[i>>4&63]+Me[i<<2&63]+"=")}return r.join("")}function dt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=n?o-1:0,p=n?-1:1,u=t[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function on(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,m=r?1:-1,_=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=m,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=m,s/=256,c-=8;t[n+u-m]|=_*128}var Qi={INSPECT_MAX_BYTES:50},sn=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Fe(t){if(t>sn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return dn(t)}return Wr(t,e,n)}y.poolSize=8192;function Wr(t,e,n){if(typeof t=="string")return Xi(t,e);if(ArrayBuffer.isView(t))return es(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return ln(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=ts(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return Wr(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function Kr(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Yi(t,e,n){return Kr(t),t<=0?Fe(t):e!==void 0?typeof n=="string"?Fe(t).fill(e,n):Fe(t).fill(e):Fe(t)}y.alloc=function(t,e,n){return Yi(t,e,n)};function dn(t){return Kr(t),Fe(t<0?0:un(t)|0)}y.allocUnsafe=function(t){return dn(t)};y.allocUnsafeSlow=function(t){return dn(t)};function Xi(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Qr(t,e)|0,r=Fe(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function an(t){let e=t.length<0?0:un(t.length)|0,n=Fe(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function es(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return ln(e.buffer,e.byteOffset,e.byteLength)}return an(t)}function ln(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function ts(t){if(y.isBuffer(t)){let e=un(t.length)|0,n=Fe(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Fe(0):an(t);if(t.type==="Buffer"&&Array.isArray(t.data))return an(t.data)}function un(t){if(t>=sn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+sn.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Qr(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return cn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return so(t).length;default:if(o)return r?-1:cn(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=Qr;function ns(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return fs(this,e,n);case"utf8":case"utf-8":return Xr(this,e,n);case"ascii":return ds(this,e,n);case"latin1":case"binary":return us(this,e,n);case"base64":return ls(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ps(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function He(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)He(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)He(this,n,n+3),He(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)He(this,n,n+7),He(this,n+1,n+6),He(this,n+2,n+5),He(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Xr(this,0,e):ns.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=Qi.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function Yr(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:Hr(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Hr(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Hr(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(t,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return Yr(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return Yr(this,e,n,r,!1)};function rs(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function os(t,e,n,r){return xt(cn(e,t.length-n),t,n,r)}function is(t,e,n,r){return xt(gs(e),t,n,r)}function ss(t,e,n,r){return xt(so(e),t,n,r)}function as(t,e,n,r){return xt(ys(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return rs(this,e,n,r);case"utf8":case"utf-8":return os(this,e,n,r);case"ascii":case"latin1":case"binary":return is(this,e,n,r);case"base64":return ss(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return as(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function ls(t,e,n){return e===0&&n===t.length?rn(t):rn(t.slice(e,n))}function Xr(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return cs(r)}var Zr=4096;function cs(t){let e=t.length;if(e<=Zr)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=Zr));return n}function ds(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function us(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function fs(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=bs[t[i]];return o}function ps(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function me(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||me(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||me(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||me(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||me(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||me(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||me(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||me(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||me(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||me(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||me(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,et(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ut(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||me(e,4,this.length),dt(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||me(e,4,this.length),dt(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||me(e,8,this.length),dt(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||me(e,8,this.length),dt(this,e,!1,52,8)};function ve(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ve(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;ve(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function eo(t,e,n,r,o){io(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function to(t,e,n,r,o){io(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return eo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return to(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ve(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ve(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return eo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return to(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function no(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function ro(t,e,n,r,o){return e=+e,n=n>>>0,o||no(t,e,n,4,34028234663852886e22,-34028234663852886e22),on(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return ro(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return ro(this,e,n,!1,r)};function oo(t,e,n,r,o){return e=+e,n=n>>>0,o||no(t,e,n,8,17976931348623157e292,-17976931348623157e292),on(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return oo(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return oo(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var Xe={};function fn(t,e,n){Xe[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}fn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);fn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);fn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=qr(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=qr(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function qr(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function hs(t,e,n){et(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&ut(e,t.length-(n+1))}function io(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new Xe.ERR_OUT_OF_RANGE("value",l,t)}hs(r,o,i)}function et(t,e){if(typeof t!="number")throw new Xe.ERR_INVALID_ARG_TYPE(e,"number",t)}function ut(t,e,n){throw Math.floor(t)!==t?(et(t,n),new Xe.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new Xe.ERR_BUFFER_OUT_OF_BOUNDS:new Xe.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var _s=/[^+/0-9A-Za-z-_]/g;function ms(t){if(t=t.split("=")[0],t=t.trim().replace(_s,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function cn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function gs(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function ys(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function so(t){return Gr(ms(t))}function xt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var bs=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var qt={};$i(qt,{ArtMethod:()=>Bt,ArtStackVisitor:()=>Gn,DVM_JNI_ENV_OFFSET_SELF:()=>xo,HandleVector:()=>yt,VariableSizedHandleScope:()=>bt,backtrace:()=>sr,deoptimizeBootImage:()=>ur,deoptimizeEverything:()=>dr,deoptimizeMethod:()=>cr,ensureClassInitialized:()=>Vl,getAndroidApiLevel:()=>fe,getAndroidVersion:()=>Et,getApi:()=>Q,getArtApexVersion:()=>Xn,getArtClassSpec:()=>tr,getArtFieldSpec:()=>Ht,getArtMethodSpec:()=>Ie,getArtThreadFromEnv:()=>Zt,getArtThreadSpec:()=>rt,makeArtClassLoaderVisitor:()=>ir,makeArtClassVisitor:()=>or,makeMethodMangler:()=>jc,makeObjectVisitorPredicate:()=>pr,revertGlobalPatches:()=>ar,translateMethod:()=>Pc,withAllArtThreadsSuspended:()=>rr,withRunnableArtThread:()=>xe});var{pageSize:pn,pointerSize:Es}=Process,hn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=pn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<pn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(pn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=ao(o.sub(e)),l=ao(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function ao(t){let e=Es===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function _n(t){return new hn(t)}function be(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Lt={v1_0:805371904,v1_2:805372416},Nt={canTagObjects:1},{pointerSize:vs}=Process,Ss={exceptions:"propagate"};function De(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}De.prototype.deallocate=ft(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});De.prototype.getLoadedClasses=ft(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);be("EnvJvmti::getLoadedClasses",r)});De.prototype.iterateOverInstancesOfClass=ft(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);be("EnvJvmti::iterateOverInstancesOfClass",i)});De.prototype.getObjectsWithTags=ft(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);be("EnvJvmti::getObjectsWithTags",s)});De.prototype.addCapabilities=ft(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function ft(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*vs).readPointer(),e,n,Ss));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Ue(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function ye(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function v(t,e){this.handle=t,this.vm=e}var Mt=Process.pointerSize,Ve=2,ws=28,Is=34,As=37,Cs=40,Ts=43,ks=46,xs=49,Ls=52,Ns=55,Ms=58,Os=61,Rs=64,js=67,Ps=70,Fs=73,Ds=76,Us=79,Bs=82,zs=85,Vs=88,Js=91,$s=114,Gs=117,Hs=120,Zs=123,qs=126,Ws=129,Ks=132,Qs=135,Ys=138,Xs=141,ea=95,ta=96,na=97,ra=98,oa=99,ia=100,sa=101,aa=102,la=103,ca=104,da=105,ua=106,fa=107,pa=108,ha=109,_a=110,ma=111,ga=112,ya=145,ba=146,Ea=147,va=148,Sa=149,wa=150,Ia=151,Aa=152,Ca=153,Ta=154,ka=155,xa=156,La=157,Na=158,Ma=159,Oa=160,Ra=161,ja=162,Pa={pointer:Is,uint8:As,int8:Cs,uint16:Ts,int16:ks,int32:xs,int64:Ls,float:Ns,double:Ms,void:Os},Fa={pointer:Rs,uint8:js,int8:Ps,uint16:Fs,int16:Ds,int32:Us,int64:Bs,float:zs,double:Vs,void:Js},Da={pointer:$s,uint8:Gs,int8:Hs,uint16:Zs,int16:qs,int32:Ws,int64:Ks,float:Qs,double:Ys,void:Xs},Ua={pointer:ea,uint8:ta,int8:na,uint16:ra,int16:oa,int32:ia,int64:sa,float:aa,double:la},Ba={pointer:ca,uint8:da,int8:ua,uint16:fa,int16:pa,int32:ha,int64:_a,float:ma,double:ga},za={pointer:ya,uint8:ba,int8:Ea,uint16:va,int16:Sa,int32:wa,int64:Ia,float:Aa,double:Ca},Va={pointer:Ta,uint8:ka,int8:xa,uint16:La,int16:Na,int32:Ma,int64:Oa,float:Ra,double:ja},co={exceptions:"propagate"},mn=null,Tn=[];v.dispose=function(t){Tn.forEach(t.deleteGlobalRef,t),Tn=[]};function Ze(t){return Tn.push(t),t}function Ot(t){return mn===null&&(mn=t.handle.readPointer()),mn}function R(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Ot(this).add(t*Mt).readPointer(),e,n,co));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}v.prototype.getVersion=R(4,"int32",["pointer"],function(t){return t(this.handle)});v.prototype.findClass=R(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});v.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Ja(this.vm,e)),o};function Ja(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}v.prototype.fromReflectedMethod=R(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.fromReflectedField=R(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.toReflectedMethod=R(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getSuperclass=R(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isAssignableFrom=R(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.toReflectedField=R(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.throw=R(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.exceptionOccurred=R(15,"pointer",["pointer"],function(t){return t(this.handle)});v.prototype.exceptionDescribe=R(16,"void",["pointer"],function(t){t(this.handle)});v.prototype.exceptionClear=R(17,"void",["pointer"],function(t){t(this.handle)});v.prototype.pushLocalFrame=R(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.popLocalFrame=R(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newGlobalRef=R(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.deleteGlobalRef=R(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.deleteLocalRef=R(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});v.prototype.isSameObject=R(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.newLocalRef=R(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.allocObject=R(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectClass=R(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.isInstanceOf=R(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});v.prototype.getMethodId=R(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getFieldId=R(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getIntField=R(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStaticMethodId=R(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticFieldId=R(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});v.prototype.getStaticIntField=R(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});v.prototype.getStringLength=R(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getStringChars=R(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringChars=R(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.newStringUtf=R(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});v.prototype.getStringUtfChars=R(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseStringUtfChars=R(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});v.prototype.getArrayLength=R(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.newObjectArray=R(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.getObjectArrayElement=R(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});v.prototype.setObjectArrayElement=R(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});v.prototype.newBooleanArray=R(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newByteArray=R(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newCharArray=R(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newShortArray=R(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newIntArray=R(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newLongArray=R(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newFloatArray=R(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.newDoubleArray=R(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});v.prototype.getBooleanArrayElements=R(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getByteArrayElements=R(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getCharArrayElements=R(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getShortArrayElements=R(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getIntArrayElements=R(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getLongArrayElements=R(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getFloatArrayElements=R(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.getDoubleArrayElements=R(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});v.prototype.releaseBooleanArrayElements=R(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseByteArrayElements=R(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseCharArrayElements=R(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseShortArrayElements=R(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseIntArrayElements=R(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseLongArrayElements=R(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseFloatArrayElements=R(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.releaseDoubleArrayElements=R(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ve)});v.prototype.getByteArrayRegion=R(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setBooleanArrayRegion=R(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setByteArrayRegion=R(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setCharArrayRegion=R(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setShortArrayRegion=R(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setIntArrayRegion=R(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setLongArrayRegion=R(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setFloatArrayRegion=R(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.setDoubleArrayRegion=R(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});v.prototype.registerNatives=R(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});v.prototype.monitorEnter=R(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.monitorExit=R(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getDirectBufferAddress=R(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});v.prototype.getObjectRefType=R(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var lo=new Map;function Rt(t,e,n,r){return xn(this,"p",Ga,t,e,n,r)}function kn(t,e,n,r){return xn(this,"v",Ha,t,e,n,r)}function $a(t,e,n,r){return xn(this,"n",Za,t,e,n,r)}function xn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=lo.get(l);return a===void 0&&(a=n(t,r,o,i,co),lo.set(l,a)),a}function Ga(t,e,n,r,o){return new NativeFunction(Ot(t).add(e*Mt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Ha(t,e,n,r,o){return new NativeFunction(Ot(t).add(e*Mt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function Za(t,e,n,r,o){return new NativeFunction(Ot(t).add(e*Mt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}v.prototype.constructor=function(t,e){return kn.call(this,ws,"pointer",t,e)};v.prototype.vaMethod=function(t,e,n){let r=Pa[t];if(r===void 0)throw new Error("Unsupported type: "+t);return kn.call(this,r,t,e,n)};v.prototype.nonvirtualVaMethod=function(t,e,n){let r=Fa[t];if(r===void 0)throw new Error("Unsupported type: "+t);return $a.call(this,r,t,e,n)};v.prototype.staticVaMethod=function(t,e,n){let r=Da[t];if(r===void 0)throw new Error("Unsupported type: "+t);return kn.call(this,r,t,e,n)};v.prototype.getField=function(t){let e=Ua[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,t,[])};v.prototype.getStaticField=function(t){let e=za[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,t,[])};v.prototype.setField=function(t){let e=Ba[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,"void",[t])};v.prototype.setStaticField=function(t){let e=Va[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,"void",[t])};var gn=null;v.prototype.javaLangClass=function(){if(gn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);gn={handle:Ze(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return gn};var yn=null;v.prototype.javaLangObject=function(){if(yn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);yn={handle:Ze(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return yn};var bn=null;v.prototype.javaLangReflectConstructor=function(){if(bn===null){let t=this.findClass("java/lang/reflect/Constructor");try{bn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return bn};var En=null;v.prototype.javaLangReflectMethod=function(){if(En===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);En={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return En};var vn=null;v.prototype.javaLangReflectField=function(){if(vn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);vn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return vn};var Sn=null;v.prototype.javaLangReflectTypeVariable=function(){if(Sn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Sn={handle:Ze(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Sn};var wn=null;v.prototype.javaLangReflectWildcardType=function(){if(wn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);wn={handle:Ze(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return wn};var In=null;v.prototype.javaLangReflectGenericArrayType=function(){if(In===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{In={handle:Ze(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return In};var An=null;v.prototype.javaLangReflectParameterizedType=function(){if(An===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);An={handle:Ze(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return An};var Cn=null;v.prototype.javaLangString=function(){if(Cn===null){let t=this.findClass("java/lang/String");try{Cn={handle:Ze(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Cn};v.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};v.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};v.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};v.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};v.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};v.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};v.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var uo=65542,tt=Process.pointerSize,Ln=Process.getCurrentThreadId(),qe=new Map,pt=new Map;function Oe(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*tt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*tt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*tt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),qe.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===Ln;if(p||this.unlink(a),!f&&!p){let u=qe.get(a);qe.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(tt);return be("VM::AttachCurrentThread",n(e,l,NULL)),new v(l.readPointer(),this)},this.detachCurrentThread=function(){be("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();qe.has(l)&&qe.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(tt),c=o(e,a,uo);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return be("VM::GetEnv",c),new v(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(uo);return l===null?null:new v(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(tt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=pt.get(l);c===void 0?pt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=pt.get(l);a[1]===1?pt.delete(l):a[1]--};function s(l){let a=pt.get(l);return a===void 0?null:a[0]}i.call(this)}Oe.dispose=function(t){qe.get(Ln)===!0&&(qe.delete(Ln),t.detachCurrentThread())};var qa=4,A=Process.pointerSize,{readU32:Wa,readPointer:Ka,writeU32:Qa,writePointer:Ya}=NativePointer.prototype,Xa=1,el=8,tl=16,Dt=256,nl=524288,rl=2097152,ko=1073741824,ol=524288,il=134217728,fo=1048576,sl=2097152,al=268435456,ll=268435456,cl=0,zn=3,Vn=5,Yn=ptr(1).not(),dl=2147467263,ul=4294963200,Gt=17*A,fl=18*A,xo=12,pl=112,hl=116,_l=0,Mn=56,po=4,ml=8,gl=10,yl=12,bl=14,El=28,vl=36,Sl=0,wl=1,Il=2,Al=3,Cl=4,Tl=5,kl=6,xl=7,ho=2147483648,Ll=28,gt=3*A,Nl=3*A,Ml=1,Ol=1,Lo=ye($l),Rl=ye(rc),Ie=ye(ic),rt=ye(sc),jl=ye(ac),Pl=ye(mc),Et=ye(uc),No=ye(fc),fe=ye(pc),Xn=ye(hc),Fl=ye(Ec),Dl=Process.arch==="ia32"?sd:id,se={exceptions:"propagate"},ht={},On=null,Rn=null,Mo=null,_e=null,er=[],Ut=new Map,Oo=[],jn=null,_o=0,mo=!1,go=!1,_t=null,Ul=[],Pn=null,jt=null;function Q(){return On===null&&(On=Bl()),On}function Bl(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:m}=this,_=m.findExportByName(u);return _===null&&(_=m.findSymbolByName(u)),_},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],se)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],se)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let m;fe()>=26?m=Dl(u,["pointer","pointer"]):m=new NativeFunction(u,"pointer",["pointer","pointer"],se),this["art::JavaVMExt::DecodeGlobal"]=function(_,g,b){return m(_,b)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let m=new NativeFunction(u,"void",["pointer"],se);this["art::ThreadList::SuspendAll"]=function(_,g,b){return m(_)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer"],se);this["art::ClassLinker::VisitClasses"]=function(_,g){m(_,g,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let m=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],se);this["art::gc::Heap::GetInstances"]=function(_,g,b,w,L){m(_,g,b,0,w,L)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Ft(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=bc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Ft(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Ft(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Ft(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],se)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],se);this["art::mirror::Object::Clone"]=function(_,g){let b=NULL;return m(_,g,b)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let m=new NativeFunction(u,"pointer",["pointer","pointer","uint"],se);this["art::mirror::Object::Clone"]=function(_,g){return m(_,g,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let m=new NativeFunction(u,"void",["pointer"],se);this["art::Instrumentation::DeoptimizeEverything"]=function(_,g){m(_)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,m]of Object.entries(s)){let _=o.find(u);_!==null?typeof m=="function"?m.call(o,_):o[m[0]]=new NativeFunction(_,m[1],m[2],se):a.has(u)||c.push(u)}for(let[u,m]of Object.entries(l)){let _=o.find(u);_!==null?m.call(o,_):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(A),f=Memory.alloc(qa);if(be("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=fe(),m;u>=27?m=33554432:u>=24?m=16777216:m=0,o.kAccCompileDontBother=m;let _=o.vm.add(A).readPointer();o.artRuntime=_;let g=Lo(o),b=g.offset,w=b.instrumentation;o.artInstrumentation=w!==null?_.add(w):null,Xn()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=_.add(b.heap).readPointer(),o.artThreadList=_.add(b.threadList).readPointer();let x=_.add(b.classLinker).readPointer(),N=oc(_,g).offset,P=x.add(N.quickResolutionTrampoline).readPointer(),O=x.add(N.quickImtConflictTrampoline).readPointer(),M=x.add(N.quickGenericJniTrampoline).readPointer(),I=x.add(N.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:x,quickResolutionTrampoline:P,quickImtConflictTrampoline:O,quickGenericJniTrampoline:M,quickToInterpreterBridgeTrampoline:I};let T=new Oe(o);o.artQuickGenericJniTrampoline=Fn(M,T),o.artQuickToInterpreterBridge=Fn(I,T),o.artQuickResolutionTrampoline=Fn(P,T),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Xc(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=ed(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),_e=wc(o,T),od(o);let D=null;Object.defineProperty(o,"jvmti",{get(){return D===null&&(D=[zl(T,this.artRuntime)]),D[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,m)=>(u[m.name]=m.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],se),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],se),Mo=r?qn:Wn,o}function zl(t,e){let n=null;return t.perform(()=>{let r=Q().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(A);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Lt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new De(a,t);let c=Memory.alloc(8);c.writeU64(Nt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Vl(t,e){Q().flavor==="art"&&t.getClassName(e)}function Jl(t){return{offset:A===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function $l(t){let e=t.vm,n=t.artRuntime,r=A===4?200:384,o=r+100*A,i=fe(),s=No(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=A)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*A],u=d-A):i>=30||s==="R"?(p=[d-3*A,d-4*A],u=d-A):i>=29?p=[d-2*A]:i>=27?p=[d-gt-3*A]:p=[d-gt-2*A];for(let m of p){let _=m-A,g=_-A,b;l?b=g-9*A:i>=24?b=g-8*A:i>=23?b=g-7*A:b=g-4*A;let w={offset:{heap:b,threadList:g,internTable:_,classLinker:m,jniIdManager:u}};if(Ro(n,w)!==null){a=w;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=Xn()>=36e7;return a.offset.instrumentation=c?Kl(t):Hl(t),a.offset.jniIdsIndirection=ec(t),a}var Gl={ia32:yo,x64:yo,arm:Zl,arm64:ql};function Hl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Ue(e,Gl[Process.arch],{limit:30})}function yo(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Zl(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function ql(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Wl={ia32:bo,x64:bo,arm:Ql,arm64:Yl};function Kl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Ue(e,Wl[Process.arch],{limit:30})}function bo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Ql(t){return null}function Yl(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Xl={ia32:Eo,x64:Eo,arm:tc,arm64:nc};function ec(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Ue(e,Xl[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Eo(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function tc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function nc(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function rc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${A}-${fe()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function oc(t,e){let n=Ro(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Ro(t,e){if(Rn!==null)return Rn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=A===4?100:200,l=s+100*A,a=fe(),c=null;for(let d=s;d!==l;d+=A)if(o.add(d).readPointer().equals(i)){let p;a>=30||No()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*A,m;a>=23?m=u-2*A:m=u-3*A,c={offset:{quickResolutionTrampoline:m,quickImtConflictTrampoline:u-A,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+A}};break}return c!==null&&(Rn=c),c}function tr(t){let n=null;return t.perform(r=>{let o=Ht(t),i=Ie(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:A,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,m)=>{let _=p.add(u).readPointer();if(_.isNull())return null;let g=m===4?_.readU32():_.readU64().valueOf();return g<=0?null:{length:g,data:_.add(m)}},c=(p,u,m,_)=>{try{let g=a(p,u,_.artArrayLengthSize);if(g===null)return!1;let b=Math.min(g.length,_.artArrayMax);for(let w=0;w!==b;w++)if(g.data.add(w*_.artArrayEntrySize).equals(m))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;xe(t,r,M=>{p=Q()["art::JavaVMExt::DecodeGlobal"](t,M,f)});let u=wo(r.getFieldId(f,"name","Ljava/lang/String;")),m=wo(r.getStaticFieldId(f,"MAX_PRIORITY","I")),_=-1,g=-1;for(let M=0;M!==256;M+=4)_===-1&&c(p,M,m,s)&&(_=M),g===-1&&c(p,M,u,s)&&(g=M);if(g===-1||_===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let b=g!==_?_:0,w=g,L=-1,x=lr(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let M=0;M!==256;M+=4)L===-1&&c(p,M,x,l)&&(L=M);if(L===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let N=-1,O=a(p,L,l.artArrayLengthSize).length;for(let M=L;M!==256;M+=4)if(p.add(M).readU16()===O){N=M;break}if(N===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:w,methods:L,sfields:b,copiedMethodsOffset:N}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function ic(t){let e=Q(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=lr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=fe(),d=c<=21?8:A,f=Xa|el|tl|Dt,p=~(ko|al|sl)>>>0,u=null,m=null,_=2;for(let w=0;w!==64&&_!==0;w+=4){let L=i.add(w);if(u===null){let x=L.readPointer();x.compare(l)>=0&&x.compare(a)<0&&(u=w,_--)}m===null&&(L.readU32()&p)===f&&(m=w,_--)}if(_!==0)throw new Error("Unable to determine ArtMethod field offsets");let g=u+d;n={size:c<=21?g+32:g+A,offset:{jniCode:u,quickCode:g,accessFlags:m}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function Ht(t){let e=fe();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function sc(t){let e=fe(),n;return t.perform(r=>{let o=Zt(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let p=144;p!==256;p+=A)if(o.add(p).readPointer().equals(i)){l=p-6*A,d=p-4*A,f=p+2*A,e<=22&&(l-=A,s=l-A-9*8-3*4,a=p+6*A,d-=A,f-=A),c=p+9*A,e<=22&&(c+=2*A+4,A===8&&(c+=4)),e>=23&&(c+=A);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),n}function ac(){return fe()>=23?{offset:{topQuickFrame:0,link:A}}:{offset:{topQuickFrame:2*A,link:0}}}var lc={ia32:vo,x64:vo,arm:cc,arm64:dc};function Fn(t,e){let n;return e.perform(r=>{let o=Zt(r),i=lc[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function vo(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function cc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function dc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Zt(t){return t.handle.add(A).readPointer()}function uc(){return nr("ro.build.version.release")}function fc(){return nr("ro.build.version.codename")}function pc(){return parseInt(nr("ro.build.version.sdk"),10)}function hc(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):So()}catch{return So()}}function So(){return fe()*1e7}var Dn=null,_c=92;function nr(t){Dn===null&&(Dn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],se));let e=Memory.alloc(_c);return Dn(Memory.allocUtf8String(t),e),e.readUtf8String()}function xe(t,e,n){let r=Pl(t,e),o=Zt(e).toString();if(ht[o]=n,r(e.handle),ht[o]!==void 0)throw delete ht[o],new Error("Unable to perform state transition; please file a bug")}function mc(t,e){let n=new NativeCallback(gc,"void",["pointer"]);return Fo(t,e,n)}function gc(t){let e=t.toString(),n=ht[e];delete ht[e],n(t)}function rr(t){let e=Q(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Jn=class{constructor(e){let n=Memory.alloc(4*A),r=n.add(A);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*A).writePointer(o),this.handle=n,this._onVisit=o}};function or(t){return Q()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Jn(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var $n=class{constructor(e){let n=Memory.alloc(4*A),r=n.add(A);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*A).writePointer(o),this.handle=n,this._onVisit=o}};function ir(t){return new $n(t)}var yc={"include-inlined-frames":0,"skip-inlined-frames":1},Gn=class{constructor(e,n,r,o=0,i=!0){let s=Q(),l=512,a=3*A,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,yc[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*A).writePointer(f),this.handle=c,this._onVisitFrame=f;let p=c.add(A===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(A),this._curQuickFramePc=p.add(2*A),this._curOatQuickMethodHeader=p.add(3*A),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Q()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Bt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Jt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Bt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Jt;return Q()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function bc(t){return function(e){let n=Memory.alloc(12);return Fl(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Ec(t){let e=NULL;switch(Process.arch){case"ia32":e=nt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=nt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=nt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=nt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],se)}var vc={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Hn={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function nt(t,e){jn===null&&(jn=Memory.alloc(Process.pageSize));let n=jn.add(_o),r=Process.arch,o=Hn[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),_o+=t,r==="arm"?n.or(1):n}function Sc(t,e){Ic(e),xc(e)}function wc(t,e){let n=rt(e).offset,r=jl().offset,o=`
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
`,i=8,s=A,l=A,a=A,d=Memory.alloc(i+s+l+a),f=d.add(i),p=f.add(s),u=p.add(l),m=t.find(A===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),_=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:m??ptr("0xdeadbeef")}),g={exceptions:"propagate",scheduling:"exclusive"};return{handle:_,replacedMethods:{isReplacement:new NativeFunction(_.is_replacement_method,"bool",["pointer"],g),get:new NativeFunction(_.get_replacement_method,"pointer",["pointer"],g),set:new NativeFunction(_.set_replacement_method,"void",["pointer","pointer"],g),synchronize:new NativeFunction(_.synchronize_replacement_methods,"void",["uint","pointer","pointer"],g),delete:new NativeFunction(_.delete_replacement_method,"void",["pointer"],g),translate:new NativeFunction(_.translate_method,"pointer",["pointer"],g),findReplacementFromQuickCode:_.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:m,hooks:{Interpreter:{doCall:_.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:_.on_art_method_get_oat_quick_method_header,prettyMethod:_.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:_.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:_.on_leave_gc_concurrent_copying_copying_phase}}}}}function Ic(t){go||(go=!0,Ac(t),Cc(),Tc(),kc())}function Ac(t){let e=Q();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Vt(r);o.activate(t),Oo.push(o)})}function Cc(){let t=Q(),e=fe(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,_e.hooks.Interpreter.doCall)}function Tc(){let t=Q(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Ie(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){_e.replacedMethods.synchronize(i,r,o)}})}function kc(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Q(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Ie(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){_e.replacedMethods.synchronize(c,l,a)});return}}function xc(t){if(mo)return;if(mo=!0,!Nc()){let{getOatQuickMethodHeaderImpl:i}=_e;if(i===null)return;try{Interceptor.replace(i,_e.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=fe(),n=null,r=Q();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,_e.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,_e.hooks.Gc.runFlip)}var Lc={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Un},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Un},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Un}],instrument:Oc},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Bn},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Bn},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Bn}],instrument:Rc}};function Un({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),Ue(d.or(1),p,{limit:3});function p(u){let{mnemonic:m}=u;if(!(m==="ldr"||m==="ldr.w"))return null;let{base:_,disp:g}=u.operands[1].value;return _===i&&g===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function Bn({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Ue(c,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:m}=p.operands[1].value;return u===o&&m===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Nc(){if(fe()<31)return!1;let t=Lc[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Mc})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Q().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Mc(){return{}}var zt=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Oc({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(_e.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let m=c.readOne();if(m===0){s=10;break}s=m}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),er.push(new zt(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Rc({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let m=0;m!==2;m++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let m=0;m!==f;m+=2)a.putPushRegReg(d[m],d[m+1]);a.putCallAddressWithArguments(_e.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let m=f-2;m>=0;m-=2)a.putPopRegReg(d[m],d[m+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),er.push(new zt(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function jc(t){return new Mo(t)}function Pc(t){return _e.replacedMethods.translate(t)}function sr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return _t===null&&(_t=Fc(t,r)),_t.backtrace(r,n)}function Fc(t,e){let n=Q(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:_e.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],se),s=new NativeFunction(o._destroy,"void",["pointer"],se),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Fo(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let m=i(p,u),_=new Zn(m);return Script.bindWeak(_,f.bind(null,m)),_};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var Zn=class{constructor(e){this.handle=e}get id(){return _t.getId(this.handle)}get frames(){return _t.getFrames(this.handle)}};function ar(){Ut.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Ut.clear();for(let t of Oo.splice(0))t.deactivate();for(let t of er.splice(0))t.revert()}function lr(t){return jo(t,"art::jni::JniIdManager::DecodeMethodId")}function wo(t){return jo(t,"art::jni::JniIdManager::DecodeFieldId")}function jo(t,e){let n=Q(),r=Lo(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==cl){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Dc={ia32:Uc,x64:Bc,arm:zc,arm64:Vc};function Uc(t,e,n,r,o){let i=rt(o).offset,s=Ie(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(_e.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function Bc(t,e,n,r,o){let i=rt(o).offset,s=Ie(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(_e.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function zc(t,e,n,r,o){let i=Ie(o).offset,s=e.and(Yn),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),f=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(_e.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Vc(t,e,n,{availableScratchRegs:r},o){let i=Ie(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(_e.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Jc={ia32:Io,x64:Io,arm:$c,arm64:Gc};function Io(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function $c(t,e,n){let r=t.and(Yn);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Gc(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Hc={ia32:5,x64:16,arm:8,arm64:16},Vt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Yn):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Hn[Process.arch],o=vc[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let m of[p,u])for(let _ of m){let g;_.startsWith("w")?g="x"+_.substring(1):g=_,f.delete(g)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){jt===null&&(jt=_n(A===4?128:256));let e=Hc[Process.arch],n,r,o=1,i={};if(A===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=dl):Process.arch==="arm64"&&(n=8,s=ul,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=jt.allocateSlice(r,o),i}_destroyTrampoline(){jt.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Dc[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Jc[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Hn[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Zc(t){let e=Q(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var qn=class{constructor(e){let n=lr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Ao(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&ll)!==0&&qc()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*A).readPointer(),this.originalMethod=Ao(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=Kc(c,o);this.replacementMethodId=d,Pt(d,{jniCode:e,accessFlags:(a&~(rl|nl|fo)|Dt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=ko|il|fo;(a&Dt)===0&&(f|=ol),Pt(c,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&Pt(c,{quickCode:i.artQuickToInterpreterBridge},o),!Zc(p)){let u=new Vt(p);u.activate(o),this.interceptor=u}_e.replacedMethods.set(c,d),Sc(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Pt(n,this.originalMethod,e),_e.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function qc(){return fe()<28}function Ao(t,e){let r=Ie(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?Wa:Ka;return o[i]=a.call(l),o},{})}function Pt(t,e,n){let o=Ie(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?Qa:Ya).call(l,e[i])})}var Wn=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Mn);let l=r.reduce((p,u)=>p+u.size,0);n&&l++;let a=(s.add(po).readU32()|Dt)>>>0,c=l,d=0,f=l;s.add(po).writeU32(a),s.add(gl).writeU16(c),s.add(yl).writeU16(d),s.add(bl).writeU16(f),s.add(vl).writeU32(Wc(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Mn)}resolveTarget(e,n,r,o){let i=r.handle.add(xo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(_l).readPointer():l=s;let a=l.toString(16),c=Ut.get(a);if(c===void 0){let p=l.add(hl),u=l.add(pl),m=p.readPointer(),_=u.readS32(),g=_*A,b=Memory.alloc(2*g);Memory.copy(b,m,g),p.writePointer(b),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:m,vtableCount:_,shadowVtable:b,shadowVtableCount:_,targetMethods:new Map},Ut.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,Mn);let p=c.shadowVtableCount++;c.shadowVtable.add(p*A).writePointer(f),f.add(ml).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function Wc(t){if(Process.arch!=="ia32")return ho;let e=t.add(El).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return ho;let n;switch(e[0]){case"V":n=Sl;break;case"F":n=wl;break;case"D":n=Il;break;case"J":n=Al;break;case"Z":case"B":n=xl;break;case"C":n=kl;break;case"S":n=Tl;break;default:n=Cl;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Ll|r}function Kc(t,e){let n=Q();if(fe()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Ie(e).size)}function cr(t,e,n){Po(t,e,Vn,n)}function dr(t,e){Po(t,e,zn)}function ur(t,e){let n=Q();if(fe()<26)throw new Error("This API is only available on Android >= 8.0");xe(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Po(t,e,n,r){let o=Q();if(fe()<24)throw new Error("This API is only available on Android >= 7.0");xe(t,e,i=>{if(fe()<30){if(!o.isJdwpStarted()){let l=Qc(o);Ul.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+A);switch(s.writeU32(n),n){case zn:break;case Vn:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Rl().offset.deoptimizationEnabled).readU8()||l(s)),n){case zn:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Vn:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Kn=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Co(),i=Co();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Qc(t){let e=new Kn;t["art::Dbg::SetJdwpAllowed"](1);let n=Yc();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Yc(){let t=fe()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+gt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(gt).writeU16(i),l}function Co(){Pn===null&&(Pn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Pn(Ml,Ol,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Xc(t){let e=Jl().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function ed(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var td={ia32:To,x64:To,arm:nd,arm64:rd};function Fo(t,e,n){let r=Q(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Gt).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(fl).readPointer();let c=td[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=rt(t).offset,p=f.exception,u=new Set,m=f.isExceptionReportedToInstrumentation;m!==null&&u.add(m);let _=f.throwLocation;_!==null&&(u.add(_),u.add(_+A),u.add(_+2*A));let g=65536,b=Memory.alloc(g);return Memory.patchCode(b,g,w=>{d=c(w,b,i,l,p,u,n)}),d._code=b,d._callback=n,d}function To(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let _=c.shift();if(Object.values(l).some(({begin:N,end:P})=>_.compare(N)>=0&&_.compare(P)<0))continue;let b=_.toString(),w={begin:_},L=null,x=!1;do{if(_.equals(r)){x=!0;break}let N=Instruction.parse(_);L=N;let P=l[N.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[b]=P,P.begin=w.begin,w=null;break}let O=null;switch(N.mnemonic){case"jmp":O=ptr(N.operands[0].value),x=!0;break;case"je":case"jg":case"jle":case"jne":case"js":O=ptr(N.operands[0].value);break;case"ret":x=!0;break}O!==null&&(a.add(O.toString()),c.push(O),c.sort((M,I)=>M.compare(I))),_=N.next}while(!x);w!==null&&(w.end=L.address.add(L.size),l[b]=w)}let d=Object.keys(l).map(_=>l[_]);d.sort((_,g)=>_.begin.compare(g.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(t,{pc:e}),u=!1,m=null;return d.forEach(_=>{let g=_.end.sub(_.begin).toInt32(),b=new X86Relocator(_.begin,p),w;for(;(w=b.readOne())!==0;){let L=b.input,{mnemonic:x}=L,N=L.address.toString();a.has(N)&&p.putLabel(N);let P=!0;switch(x){case"jmp":p.putJmpNearLabel(Se(L.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(x,Se(L.operands[0]),"no-hint"),P=!1;break;case"mov":{let[O,M]=L.operands;if(O.type==="mem"&&M.type==="imm"){let I=O.value,T=I.disp;if(T===o&&M.value.valueOf()===0){if(m=I.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),A===4)p.putAndRegU32("esp",4294967280);else{let D=m!=="rdi"?"rdi":"rsi";p.putMovRegU64(D,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",D)}p.putCallAddressWithAlignedArguments(s,[m]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,P=!1}else i.has(T)&&I.base===m&&(P=!1)}break}case"call":{let O=L.operands[0];O.type==="mem"&&O.value.disp===Gt&&(A===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,P=!1);break}}if(P?b.writeAll():b.skipOne(),w===g)break}b.dispose()}),p.dispose(),u||fr(),new NativeFunction(e,"void",["pointer"],se)}function nd(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let b=d.shift();if(Object.values(l).some(({begin:T,end:D})=>b.compare(T)>=0&&b.compare(D)<0))continue;let L=b.and(c),x=L.toString(),N=b.and(1),P={begin:L},O=null,M=!1,I=0;do{if(b.equals(r)){M=!0;break}let T=Instruction.parse(b),{mnemonic:D}=T;O=T;let j=b.and(c).toString(),J=l[j];if(J!==void 0){delete l[J.begin.toString()],l[x]=J,J.begin=P.begin,P=null;break}let $=I===0,V=null;switch(D){case"b":V=ptr(T.operands[0].value),M=$;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":V=ptr(T.operands[0].value);break;case"cbz":case"cbnz":V=ptr(T.operands[1].value);break;case"pop.w":$&&(M=T.operands.filter(H=>H.value==="pc").length===1);break}switch(D){case"it":I=1;break;case"itt":I=2;break;case"ittt":I=3;break;case"itttt":I=4;break;default:I>0&&I--;break}V!==null&&(a.add(V.toString()),d.push(V.or(N)),d.sort((H,le)=>H.compare(le))),b=T.next}while(!M);P!==null&&(P.end=O.address.add(O.size),l[x]=P)}let f=Object.keys(l).map(b=>l[b]);f.sort((b,w)=>b.begin.compare(w.begin));let p=l[n.and(c).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(t,{pc:e}),m=!1,_=null,g=null;return f.forEach(b=>{let w=new ThumbRelocator(b.begin,u),L=b.begin,x=b.end,N=0;do{if(w.readOne()===0)throw new Error("Unexpected end of block");let O=w.input;L=O.address,N=O.size;let{mnemonic:M}=O,I=L.toString();a.has(I)&&u.putLabel(I);let T=!0;switch(M){case"b":u.putBLabel(Se(O.operands[0])),T=!1;break;case"beq.w":u.putBCondLabelWide("eq",Se(O.operands[0])),T=!1;break;case"bne.w":u.putBCondLabelWide("ne",Se(O.operands[0])),T=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(M.substr(1),Se(O.operands[0])),T=!1;break;case"cbz":{let D=O.operands;u.putCbzRegLabel(D[0].value,Se(D[1])),T=!1;break}case"cbnz":{let D=O.operands;u.putCbnzRegLabel(D[0].value,Se(D[1])),T=!1;break}case"str":case"str.w":{let D=O.operands[1].value,C=D.disp;if(C===o){_=D.base;let j=_!=="r4"?"r4":"r5",J=["r0","r1","r2","r3",j,"r9","r12","lr"];u.putPushRegs(J),u.putMrsRegReg(j,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[_]),u.putMsrRegReg("apsr-nzcvq",j),u.putPopRegs(J),m=!0,T=!1}else i.has(C)&&D.base===_&&(T=!1);break}case"ldr":{let[D,C]=O.operands;if(C.type==="mem"){let j=C.value;j.base[0]==="r"&&j.disp===Gt&&(g=D.value)}break}case"blx":O.operands[0].value===g&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),m=!0,g=null,T=!1);break}T?w.writeAll():w.skipOne()}while(!L.add(N).equals(x));w.dispose()}),u.dispose(),m||fr(),new NativeFunction(e.or(1),"void",["pointer"],se)}function rd(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let b=c.shift();if(Object.values(l).some(({begin:O,end:M})=>b.compare(O)>=0&&b.compare(M)<0))continue;let L=b.toString(),x={begin:b},N=null,P=!1;do{if(b.equals(r)){P=!0;break}let O;try{O=Instruction.parse(b)}catch(T){if(b.readU32()===0){P=!0;break}else throw T}N=O;let M=l[O.address.toString()];if(M!==void 0){delete l[M.begin.toString()],l[L]=M,M.begin=x.begin,x=null;break}let I=null;switch(O.mnemonic){case"b":I=ptr(O.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":I=ptr(O.operands[0].value);break;case"cbz":case"cbnz":I=ptr(O.operands[1].value);break;case"tbz":case"tbnz":I=ptr(O.operands[2].value);break;case"ret":P=!0;break}I!==null&&(a.add(I.toString()),c.push(I),c.sort((T,D)=>T.compare(D))),b=O.next}while(!P);x!==null&&(x.end=N.address.add(N.size),l[L]=x)}let d=Object.keys(l).map(b=>l[b]);d.sort((b,w)=>b.begin.compare(w.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let m=!1,_=null,g=null;return d.forEach(b=>{let w=b.end.sub(b.begin).toInt32(),L=new Arm64Relocator(b.begin,p),x;for(;(x=L.readOne())!==0;){let N=L.input,{mnemonic:P}=N,O=N.address.toString();a.has(O)&&p.putLabel(O);let M=!0;switch(P){case"b":p.putBLabel(Se(N.operands[0])),M=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(P.substr(2),Se(N.operands[0])),M=!1;break;case"cbz":{let I=N.operands;p.putCbzRegLabel(I[0].value,Se(I[1])),M=!1;break}case"cbnz":{let I=N.operands;p.putCbnzRegLabel(I[0].value,Se(I[1])),M=!1;break}case"tbz":{let I=N.operands;p.putTbzRegImmLabel(I[0].value,I[1].value.valueOf(),Se(I[2])),M=!1;break}case"tbnz":{let I=N.operands;p.putTbnzRegImmLabel(I[0].value,I[1].value.valueOf(),Se(I[2])),M=!1;break}case"str":{let I=N.operands,T=I[0].value,D=I[1].value,C=D.disp;T==="xzr"&&C===o?(_=D.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",_),p.putBlImm(u),p.putPopRegReg("x0","lr"),m=!0,M=!1):i.has(C)&&D.base===_&&(M=!1);break}case"ldr":{let I=N.operands,T=I[1].value;T.base[0]==="x"&&T.disp===Gt&&(g=I[0].value);break}case"blr":N.operands[0].value===g&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),m=!0,g=null,M=!1);break}if(M?L.writeAll():L.skipOne(),x===w)break}L.dispose()}),p.dispose(),m||fr(),new NativeFunction(e,"void",["pointer"],se)}function fr(){throw new Error("Unable to parse ART internals; please file a bug")}function od(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,_e.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Se(t){return ptr(t.value).toString()}function id(t,e){return new NativeFunction(t,"pointer",e,se)}function sd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),se);return function(){let r=Memory.alloc(A);return n(r,...arguments),r.readPointer()}}function Ft(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=nt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=nt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),se),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),se);return r.impl=t,r}}}var Jt=class{constructor(){this.handle=Memory.alloc(gt)}dispose(){let[e,n]=this._getData();n||Q().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*A).readPointer(),n]}},Qn=class{$delete(){this.dispose(),Q().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(A),this._storage=e.add(2*A),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Q().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},yt=class t extends Qn{static $new(){let e=new t(Q().$new(Nl));return e.init(),e}constructor(e){super(e,A)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(A);return e}},ad=0,Do=A,Uo=Do+4,ld=-1,$t=class t{$delete(){this.dispose(),Q().$delete(this)}constructor(e){this.handle=e,this._link=e.add(ad),this._numberOfReferences=e.add(Do)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Bo=fd(Uo),zo=Bo+A,cd=zo+A,bt=class t extends $t{static $new(e,n){let r=new t(Q().$new(cd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Bo),this._currentScope=e.add(zo);let o=(64-A-4-4)/4;this._scopeLayout=mt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(rt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),ld),this.self=e,this.currentScope=mt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new mt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},mt=class t extends $t{static $new(e){let n=new t(Q().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Uo,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},dd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function pr(t,e){return(dd[Process.arch]||ud)(t,e)}function ud(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function fd(t){let e=t%A;return e!==0?t+A-e:t}var pd=4,{pointerSize:q}=Process,hd=256,_d=65536,md=131072,gd=33554432,yd=67108864,bd=134217728,We={exceptions:"propagate"},Go=ye(Md),Ed=ye(Rd),vd=ye(xd),hr=null,_r=!1,Wt=new Map,vt=new Map;function Re(){return hr===null&&(hr=Sd()),hr}function Sd(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],We);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],We),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],We);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],We);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],We)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(_,g){return _[g.name]=g,_},{}),m=c.enumerateSymbols().reduce(function(_,g){return _[g.name]=g,_},u);Object.keys(d).forEach(function(_){let g=m[_];if(g!==void 0){let b=d[_];typeof b=="function"?b.call(n,g.address):n[b[0]]=new NativeFunction(g.address,b[1],b[2],We)}else p.has(_)||o.push(_)}),Object.keys(f).forEach(function(_){let g=m[_];g!==void 0?f[_].call(n,g.address):p.has(_)||o.push(_)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(q),s=Memory.alloc(pd);if(be("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,f,We)}return n.jvmti=wd(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Ad(n)),n}function wd(t){let e=new Oe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Lt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new De(r,e);let o=Memory.alloc(8);o.writeU64(Nt.canTagObjects);let i=n.addCapabilities(o);be("getEnvJvmti::AddCapabilities",i)}),n}var Id={x64:Cd};function Ad(t){let e=null,n=Id[Process.arch];if(n!==void 0){let o=new Oe(t).perform(i=>i.handle.readPointer().add(6*q).readPointer());e=Ue(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Cd(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function Ho(t,e){}var mr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=vt.get(s);l!==void 0&&(vt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Wt.set(s,this),Vo(o)}revert(e){let{key:n}=this;Wt.delete(n),vt.set(n,this),Vo(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(q);return c.writePointer(this.method),this.resolved=c,c}};function Vo(t){_r||(_r=!0,Script.nextTick(Td,t))}function Td(t){let e=new Map(Wt),n=new Map(vt);Wt.clear(),vt.clear(),_r=!1,t.perform(r=>{let o=Re(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Zo(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:p}=l;c===null?(l.originalMethod=Wo(a),l.newMethod=Ld(a,d,i),Jo(l.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Nd(a);let f=a.oldMethod;f.oldMethod=d,Jo(f,c,i),s=!0}})}),s&&kd(r.handle)})}function kd(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Re();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||Zo(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Zo(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=vd(),c=Memory.dup(o,i),d=Memory.alloc(q*25);d.writePointer(c);let f=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function xd(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Re(),c=t.add(2*q),d=15*q,f=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,m,_;for(let g=0;g!==d;g+=q){let b=f.add(g),w=b.readPointer();o!==void 0&&w.equals(o)||s!==void 0&&w.equals(s)||l!==void 0&&w.equals(l)?b.writePointer(p):w.equals(e)?u=g:w.equals(n)?(m=g,b.writePointer(i)):w.equals(r)&&(_=g,b.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:m,epilogueOffset:_}}function qo(t){return new mr(t)}function Jo(t,e,n){let{method:r,oldMethod:o}=t,i=Re();t.methodsArray.add(t.methodIndex*q).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*q).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|_d|md)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:m}=t;m.isNull()||s(m)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*q),f=Memory.alloc(q);f.writePointer(i.doKlass),d.writePointer(f),d.add(q).writePointer(n),d.add(2*q).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:m}=t;if(!m.isNull()){let _=i["MemberNameTable::adjust_method_entries"];_!==void 0&&_(m,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Ld(t,e,n){let r=Re(),o=Wo(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|hd|gd|yd|bd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*q);s.writePointer(o.method),s.add(q).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Wo(t){let e=Go(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*q,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=$o(i,o,r),l=$o(t,n,r);return s.oldMethod=l,s}function $o(t,e,n){let r=Re(),o=Go(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),m=e.add(o.constMethod.stackmapDataOffset),_=u.add(o.constantPool.instanceKlassOffset).readPointer(),g=u.add(o.constantPool.cacheOffset).readPointer(),b=Ed(),w=_.add(b.methodsOffset).readPointer(),L=w.readS32(),x=w.add(q),N=e.add(o.constMethod.methodIdnumOffset).readU16(),P=t.add(o.method.vtableIndexOffset),O=P.readS32(),M=_.add(b.vtableOffset),I=_.add(b.oopMapCacheOffset).readPointer(),T=r.version>=10?_.add(b.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:m,instanceKlass:_,methodsArray:x,methodsCount:L,methodIndex:N,vtableIndex:O,vtableIndexPtr:P,vtable:M,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:T,cache:g,oopMapCache:I}}function Nd(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Md(){let t=Re(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*q,i=q,s=2*q,l=3*q,a=4*q,c=n==="method:early"?q:0,d=a+c,f=d+4,p=f+4+8,u=p+q,m=c!==0?a:u,_=o-2*q,g=o-q,b=8,w=b+q,L=w+q,x=n==="const-method"?q:0,N=L+x,P=N+14,O=2*q,M=3*q;return{getAdapterPointer:x!==0?function(T,D){return D.add(L)}:function(T,D){return T.add(m)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:_,signatureHandlerOffset:g},constMethod:{constantPoolOffset:b,stackmapDataOffset:w,sizeOffset:N,methodIdnumOffset:P},constantPool:{cacheOffset:O,instanceKlassOffset:M}}}var Od={x64:jd};function Rd(){let{version:t,createNewDefaultVtableIndices:e}=Re(),n=Od[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Ue(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*q,s=r-17*q,l=r-o*q;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function jd(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Ko=Q;try{Et()}catch{Ko=Re}var St=Ko;var Pd=`#include <json-glib/json-glib.h>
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
`,Fd=/(.+)!([^/]+)\/?([isu]+)?/,Le=null,Yo=null,Ke=class t{static build(e,n){return Qo(n),Yo(e,n,r=>new t(Le.new(e,r,n)))}static enumerateMethods(e,n,r){Qo(r);let o=e.match(Fd);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let p=Le.enumerateMethodsJvm(i,s,ot(l),ot(a),ot(c),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let m=ptr(u.loader);return u.loader=m.isNull()?null:m,u})}finally{Le.dealloc(p)}}else xe(r.vm,r,p=>{let u=Le.enumerateMethodsArt(i,s,ot(l),ot(a),ot(c));try{let m=n["art::JavaVMExt::AddGlobalRef"],{vm:_}=n;f=JSON.parse(u.readUtf8String()).map(g=>{let b=g.loader;return g.loader=b!==0?m(_,p,ptr(b)):null,g})}finally{Le.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return Le.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Le.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Le.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Le.dealloc(e)}}};function Qo(t){Le===null&&(Le=Dd(t),Yo=Ud(Le,t.vm))}function Dd(t){let e=St(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:m}=t.javaLangClass(),_=t.javaLangReflectMethod(),g=t.javaLangReflectField(),b=p;[n!==null?n:NULL,u,m,_.getName,_.getModifiers,g.getName,g.getModifiers].forEach(O=>{b=b.writePointer(O).add(r)});let w=p.add(s),{vm:L}=t;if(e.flavor==="art"){let O;if(n!==null)O=[0,0,0,0];else{let D=tr(L).offset;O=[D.ifields,D.methods,D.sfields,D.copiedMethodsOffset]}let M=Ie(L),I=Ht(L),T=w;[1,...O,M.size,M.offset.accessFlags,I.size,I.offset.accessFlags,4294967295].forEach(D=>{T=T.writeUInt(D).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((D,C)=>{D===void 0&&(D=NULL),T=T.writePointer(D).add(r)})}let x=new CModule(Pd,{lock:d,models:f,java_api:p,art_api:w}),N={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:x,new:new NativeFunction(x.model_new,"pointer",["pointer","pointer","pointer"],N),has:new NativeFunction(x.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(x.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(x.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(x.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],N),enumerateMethodsJvm:new NativeFunction(x.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],N),dealloc:new NativeFunction(x.dealloc,"void",["pointer"],P)}}function Ud(t,e){let n=St();if(n.flavor!=="art")return Bd;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return xe(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Bd(t,e,n){return n(NULL)}function ot(t){return t?1:0}var wt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var It=1,br=256,Xo=65536,zd=305419896,ei=32,ti=12,ni=8,ri=8,oi=4,ii=4,si=12,Vd=0,Jd=1,$d=2,Gd=3,Hd=4,Zd=5,qd=6,Wd=4096,Kd=4097,Qd=4099,Yd=8192,Xd=8193,eu=8194,tu=8195,nu=8196,ru=8198,ou=24,iu=28,su=2,au=24,ai=y.from([3,0,7,14,0]),gr="Ldalvik/annotation/Throws;",lu=y.from([0]);function cu(t){let e=new Er,n=Object.assign({},t);return e.addClass(n),e.build()}var Er=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=fu(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:p}=e,u=0,m=0,_=8,g=12,b=20,w=112;u+=w;let L=u,x=p.length*ii;u+=x;let N=u,P=f.length*oi;u+=P;let O=u,M=s.length*ti;u+=M;let I=u,T=o.length*ni;u+=T;let D=u,C=i.length*ri;u+=C;let j=u,J=n.length*ei;u+=J;let $=u,V=c.map(S=>{let F=u;return S.offset=F,u+=4+S.items.length*4,F}),H=n.reduce((S,F)=>(F.classData.constructorMethods.forEach(X=>{let[,te,ee]=X;(te&br)===0&&ee>=0&&(X.push(u),S.push({offset:u,superConstructor:ee}),u+=au)}),S),[]);a.forEach(S=>{S.offset=u,u+=16+S.methods.length*8});let le=r.map(S=>{u=yr(u,4);let F=u;return S.offset=F,u+=4+2*S.types.length,F}),ce=l.map(S=>{u=yr(u,4);let F=u;return S.offset=F,u+=4+2*S.types.length,F}),pe=[],re=p.map(S=>{let F=u,z=y.from(Ae(S.length)),X=y.from(S,"utf8"),te=y.concat([z,X,lu]);return pe.push(te),u+=te.length,F}),de=H.map(S=>{let F=u;return u+=ai.length,F}),oe=d.map(S=>{let F=uu(S);return S.offset=u,u+=F.length,F}),ue=n.map((S,F)=>{S.classData.offset=u;let z=du(S);return u+=z.length,z}),we=0,h=0;u=yr(u,4);let k=u,G=r.length+l.length,Z=4+(o.length>0?1:0)+2+c.length+H.length+a.length+(G>0?1:0)+1+de.length+d.length+n.length+1,W=4+Z*si;u+=W;let K=u-$,ie=u,E=y.alloc(ie);E.write(`dex
035`),E.writeUInt32LE(ie,32),E.writeUInt32LE(w,36),E.writeUInt32LE(zd,40),E.writeUInt32LE(we,44),E.writeUInt32LE(h,48),E.writeUInt32LE(k,52),E.writeUInt32LE(p.length,56),E.writeUInt32LE(L,60),E.writeUInt32LE(f.length,64),E.writeUInt32LE(N,68),E.writeUInt32LE(s.length,72),E.writeUInt32LE(O,76),E.writeUInt32LE(o.length,80),E.writeUInt32LE(o.length>0?I:0,84),E.writeUInt32LE(i.length,88),E.writeUInt32LE(D,92),E.writeUInt32LE(n.length,96),E.writeUInt32LE(j,100),E.writeUInt32LE(K,104),E.writeUInt32LE($,108),re.forEach((S,F)=>{E.writeUInt32LE(S,L+F*ii)}),f.forEach((S,F)=>{E.writeUInt32LE(S,N+F*oi)}),s.forEach((S,F)=>{let[z,X,te]=S,ee=O+F*ti;E.writeUInt32LE(z,ee),E.writeUInt32LE(X,ee+4),E.writeUInt32LE(te!==null?te.offset:0,ee+8)}),o.forEach((S,F)=>{let[z,X,te]=S,ee=I+F*ni;E.writeUInt16LE(z,ee),E.writeUInt16LE(X,ee+2),E.writeUInt32LE(te,ee+4)}),i.forEach((S,F)=>{let[z,X,te]=S,ee=D+F*ri;E.writeUInt16LE(z,ee),E.writeUInt16LE(X,ee+2),E.writeUInt32LE(te,ee+4)}),n.forEach((S,F)=>{let{interfaces:z,annotationsDirectory:X}=S,te=z!==null?z.offset:0,ee=X!==null?X.offset:0,ct=0,Te=j+F*ei;E.writeUInt32LE(S.index,Te),E.writeUInt32LE(S.accessFlags,Te+4),E.writeUInt32LE(S.superClassIndex,Te+8),E.writeUInt32LE(te,Te+12),E.writeUInt32LE(S.sourceFileIndex,Te+16),E.writeUInt32LE(ee,Te+20),E.writeUInt32LE(S.classData.offset,Te+24),E.writeUInt32LE(ct,Te+28)}),c.forEach((S,F)=>{let{items:z}=S,X=V[F];E.writeUInt32LE(z.length,X),z.forEach((te,ee)=>{E.writeUInt32LE(te.offset,X+4+ee*4)})}),H.forEach((S,F)=>{let{offset:z,superConstructor:X}=S,te=1,ee=1,ct=1,Te=0,kt=4;E.writeUInt16LE(te,z),E.writeUInt16LE(ee,z+2),E.writeUInt16LE(ct,z+4),E.writeUInt16LE(Te,z+6),E.writeUInt32LE(de[F],z+8),E.writeUInt32LE(kt,z+12),E.writeUInt16LE(4208,z+16),E.writeUInt16LE(X,z+18),E.writeUInt16LE(0,z+20),E.writeUInt16LE(14,z+22)}),a.forEach(S=>{let F=S.offset,z=0,X=0,te=S.methods.length,ee=0;E.writeUInt32LE(z,F),E.writeUInt32LE(X,F+4),E.writeUInt32LE(te,F+8),E.writeUInt32LE(ee,F+12),S.methods.forEach((ct,Te)=>{let kt=F+16+Te*8,[zi,Vi]=ct;E.writeUInt32LE(zi,kt),E.writeUInt32LE(Vi.offset,kt+4)})}),r.forEach((S,F)=>{let z=le[F];E.writeUInt32LE(S.types.length,z),S.types.forEach((X,te)=>{E.writeUInt16LE(X,z+4+te*2)})}),l.forEach((S,F)=>{let z=ce[F];E.writeUInt32LE(S.types.length,z),S.types.forEach((X,te)=>{E.writeUInt16LE(X,z+4+te*2)})}),pe.forEach((S,F)=>{S.copy(E,re[F])}),de.forEach(S=>{ai.copy(E,S)}),oe.forEach((S,F)=>{S.copy(E,d[F].offset)}),ue.forEach((S,F)=>{S.copy(E,n[F].classData.offset)}),E.writeUInt32LE(Z,k);let U=[[Vd,1,m],[Jd,p.length,L],[$d,f.length,N],[Gd,s.length,O]];o.length>0&&U.push([Hd,o.length,I]),U.push([Zd,i.length,D]),U.push([qd,n.length,j]),c.forEach((S,F)=>{U.push([Qd,S.items.length,V[F]])}),H.forEach(S=>{U.push([Xd,1,S.offset])}),a.forEach(S=>{U.push([ru,1,S.offset])}),G>0&&U.push([Kd,G,le.concat(ce)[0]]),U.push([eu,p.length,re[0]]),de.forEach(S=>{U.push([tu,1,S])}),d.forEach(S=>{U.push([nu,1,S.offset])}),n.forEach(S=>{U.push([Yd,1,S.classData.offset])}),U.push([Wd,1,k]),U.forEach((S,F)=>{let[z,X,te]=S,ee=k+4+F*si;E.writeUInt16LE(z,ee),E.writeUInt32LE(X,ee+4),E.writeUInt32LE(te,ee+8)});let B=new Checksum("sha1");return B.update(E.slice(g+b)),y.from(B.getDigest()).copy(E,g),E.writeUInt32LE(yu(E,g),_),E}};function du(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(Ae(e.length)).concat(Ae(n.length)).concat(Ae(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ae(s)).concat(Ae(l)).concat(Ae(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)).concat([0]),[])))}function uu(t){let{thrownTypes:e}=t;return y.from([su].concat(Ae(t.type)).concat([1]).concat(Ae(t.value)).concat([iu,e.length]).concat(e.reduce((n,r)=>(n.push(ou,r),n),[])))}function fu(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(C=>{let{name:j,superClass:J,sourceFileName:$}=C;e.add("this"),e.add(j),n.add(j),e.add(J),n.add(J),e.add($),C.interfaces.forEach(V=>{e.add(V),n.add(V)}),C.fields.forEach(V=>{let[H,le]=V;e.add(H),e.add(le),n.add(le),o.push([C.name,le,H])}),C.methods.some(([V])=>V==="<init>")||(C.methods.unshift(["<init>","V",[]]),l.add(j)),C.methods.forEach(V=>{let[H,le,ce,pe=[],re]=V;e.add(H);let de=c(le,ce),oe=null;if(pe.length>0){let ue=pe.slice();ue.sort(),oe=ue.join("|");let we=s[oe];we===void 0&&(we={id:oe,types:ue},s[oe]=we),e.add(gr),n.add(gr),pe.forEach(h=>{e.add(h),n.add(h)}),e.add("value")}if(i.push([C.name,de,H,oe,re]),H==="<init>"){a.add(j+"|"+de);let ue=J+"|"+de;l.has(j)&&!a.has(ue)&&(i.push([J,de,H,null,0]),a.add(ue))}})});function c(C,j){let J=[C].concat(j),$=J.join("|");if(r[$]!==void 0)return $;e.add(C),n.add(C),j.forEach(H=>{e.add(H),n.add(H)});let V=J.map(gu).join("");return e.add(V),r[$]=[$,V,C,j],$}let d=Array.from(e);d.sort();let f=d.reduce((C,j,J)=>(C[j]=J,C),{}),p=Array.from(n).map(C=>f[C]);p.sort(li);let u=p.reduce((C,j,J)=>(C[d[j]]=J,C),{}),m=Object.keys(r).map(C=>r[C]);m.sort(hu);let _={},g=m.map(C=>{let[,j,J,$]=C,V;if($.length>0){let H=$.join("|");V=_[H],V===void 0&&(V={types:$.map(le=>u[le]),offset:-1},_[H]=V)}else V=null;return[f[j],u[J],V]}),b=m.reduce((C,j,J)=>{let[$]=j;return C[$]=J,C},{}),w=Object.keys(_).map(C=>_[C]),L=o.map(C=>{let[j,J,$]=C;return[u[j],u[J],f[$]]});L.sort(_u);let x=i.map(C=>{let[j,J,$,V,H]=C;return[u[j],b[J],f[$],V,H]});x.sort(mu);let N=Object.keys(s).map(C=>s[C]).map(C=>({id:C.id,type:u[gr],value:f.value,thrownTypes:C.types.map(j=>u[j]),offset:-1})),P=N.map(C=>({id:C.id,items:[C],offset:-1})),O=P.reduce((C,j,J)=>(C[j.id]=J,C),{}),M={},I=[],T=t.map(C=>{let j=u[C.name],J=It,$=u[C.superClass],V,H=C.interfaces.map(k=>u[k]);if(H.length>0){H.sort(li);let k=H.join("|");V=M[k],V===void 0&&(V={types:H,offset:-1},M[k]=V)}else V=null;let le=f[C.sourceFileName],ce=x.reduce((k,G,Z)=>{let[W,K,ie,E,U]=G;return W===j&&k.push([Z,ie,E,K,U]),k},[]),pe=null,re=ce.filter(([,,k])=>k!==null).map(([k,,G])=>[k,P[O[G]]]);re.length>0&&(pe={methods:re,offset:-1},I.push(pe));let de=L.reduce((k,G,Z)=>{let[W]=G;return W===j&&k.push([Z>0?1:0,It]),k},[]),oe=f["<init>"],ue=ce.filter(([,k])=>k===oe).map(([k,,,G])=>{if(l.has(C.name)){let Z=-1,W=x.length;for(let K=0;K!==W;K++){let[ie,E,U]=x[K];if(ie===$&&U===oe&&E===G){Z=K;break}}return[k,It|Xo,Z]}else return[k,It|Xo|br,-1]}),we=pu(ce.filter(([,k])=>k!==oe).map(([k,,,,G])=>[k,G|It|br]));return{index:j,accessFlags:J,superClassIndex:$,interfaces:V,sourceFileIndex:le,annotationsDirectory:pe,classData:{instanceFields:de,constructorMethods:ue,virtualMethods:we,offset:-1}}}),D=Object.keys(M).map(C=>M[C]);return{classes:T,interfaces:D,fields:L,methods:x,protos:g,parameters:w,annotationDirectories:I,annotationSets:P,throwsAnnotations:N,types:p,strings:d}}function pu(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function li(t,e){return t-e}function hu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function _u(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function mu(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function gu(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ae(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function yr(t,e){let n=t%e;return n===0?t:t+e-n}function yu(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var ci=cu;var bu=1,vr=null,di=null;function ui(t){vr=t}function Sr(t,e,n){let r=it(t);return r===null&&(t.indexOf("[")===0?r=wr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=vu(t,e,n))),Object.assign({className:t},r)}var fi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ne,toJni:Ne,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ne,toJni:Ne,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ne,toJni:Ne,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ne,toJni:Ne,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Eu=new Set(Object.values(fi).map(t=>t.name));function it(t){let e=fi[t];return e!==void 0?e:null}function vu(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Su(n):o=wu(t,e,n),r[t]=o),o}function Su(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function wu(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:Qe(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Iu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Au("["+e,n),t),{});function Au(t,e){let n=v.prototype,r=Lu(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return xu(i,e)},fromJni(i,s,l){return Tu(i,o,s,l)},toJni(i,s){return ku(i,o,s)}}}function wr(t,e,n){let r=Iu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Sr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Eu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],m=f.getArrayLength(d);for(let _=0;_!==m;_++){let g=f.getObjectArrayElement(d,_);try{u.push(i.fromJni(g,f))}finally{f.deleteLocalRef(g)}}try{u.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),p)}return u.$dispose=Cu,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,_=n.use(o).$borrowClassHandle(f);try{let g=f.newObjectArray(u,_.value,NULL);f.throwIfExceptionPending();for(let b=0;b!==u;b++){let w=i.toJni(d[b],f);try{f.setObjectArrayElement(g,b,w)}finally{i.type==="pointer"&&f.getObjectRefType(w)===bu&&f.deleteLocalRef(w)}f.throwIfExceptionPending()}return g}finally{_.unref(f)}}}}function Cu(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Tu(t,e,n,r){if(t.isNull())return null;let o=it(e.typeName),i=n.getArrayLength(t);return new Kt(t,e,o,i,n,r)}function ku(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=it(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function xu(t,e){if(t===null)return!0;if(t instanceof Kt)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=it(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Kt(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,di)}di={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Kt.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Kt(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=vr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=vr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function Qe(t){return"L"+t.replace(/\./g,"/")+";"}function Lu(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ne(t){return t}var Nu=4,{ensureClassInitialized:pi,makeMethodMangler:bi}=qt,Mu=8,Cr=1,Ct=2,Be=3,Ir=1,Tr=2,Qt=1,Ei=2,hi=Symbol("PENDING_USE"),_i="/data/local/tmp",{getCurrentThreadId:Xt,pointerSize:At}=Process,Ee={state:"empty",factories:[],loaders:null,Integer:null},Y=null,ae=null,vi=null,Si=null,wi=null,Ii=null,Ai=null,mi=null,Ar=null,at=new Map,Je=class t{static _initialize(e,n){Y=e,ae=n,vi=n.flavor==="art",n.flavor==="jvm"&&(pi=Ho,bi=qo)}static _disposeAll(e){Ee.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Yu(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Lr(i,e),i}constructor(){this.cacheDir=_i,this.codeCacheDir=_i+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new wt(10,Ru),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Ee.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),ar(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Ee.state==="ready"&&this===Ee.factories[0]&&Lr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Y.getEnv(),{_loader:s}=this,l=s!==null?Pu(e,s,i):ju(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===hi;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=hi),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Ou(),i=Object.create(Mr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;pi(r,a),i.$l=Ke.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Y.getEnv();return e.$clone(n)}cast(e,n,r){let o=Y.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Qt,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Qt,r,!1);return i.$r=Script.bindWeak(i,Y.makeHandleDestructor(e)),i}array(e,n){let r=Y.getEnv(),o=it(e);o!==null&&(e=o.name);let i=wr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Y.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:Qe(l),sourceFileName:ef(l),superClass:Qe(c.$n),interfaces:a.map(I=>Qe(I.$n)),fields:d,methods:f},u=a.slice();a.forEach(I=>{Array.prototype.slice.call(I.class.getInterfaces()).forEach(T=>{let D=this.cast(T,o).getCanonicalName();u.push(this.use(D))})});let m=e.fields||{};Object.getOwnPropertyNames(m).forEach(I=>{let T=this._getType(m[I]);d.push([I,T.name])});let _={},g={};u.forEach(I=>{let T=I.$borrowClassHandle(n);r.push(T);let D=T.value;I.$ownMembers.filter(C=>I[C].overloads!==void 0).forEach(C=>{let j=I[C],J=j.overloads,$=J.map(V=>gi(C,V.returnType,V.argumentTypes));_[C]=[j,$,D],J.forEach((V,H)=>{let le=$[H];g[le]=[V,D]})})});let b=e.methods||{},L=Object.keys(b).reduce((I,T)=>{let D=b[T],C=T==="$init"?"<init>":T;return D instanceof Array?I.push(...D.map(j=>[C,j])):I.push([C,D]),I},[]),x=[];L.forEach(([I,T])=>{let D=Be,C,j,J=[],$;if(typeof T=="function"){let ce=_[I];if(ce!==void 0&&Array.isArray(ce)){let[pe,re,de]=ce;if(re.length>1)throw new Error(`More than one overload matching '${I}': signature must be specified`);delete g[re[0]];let oe=pe.overloads[0];D=oe.type,C=oe.returnType,j=oe.argumentTypes,$=T;let ue=n.toReflectedMethod(de,oe.handle,0),we=s(n.handle,ue,i.getGenericExceptionTypes);J=Nr(n,we).map(Qe),n.deleteLocalRef(we),n.deleteLocalRef(ue)}else C=this._getType("void"),j=[],$=T}else{if(T.isStatic&&(D=Ct),C=this._getType(T.returnType||"void"),j=(T.argumentTypes||[]).map(re=>this._getType(re)),$=T.implementation,typeof $!="function")throw new Error("Expected a function implementation for method: "+I);let ce=gi(I,C,j),pe=g[ce];if(pe!==void 0){let[re,de]=pe;delete g[ce],D=re.type,C=re.returnType,j=re.argumentTypes;let oe=n.toReflectedMethod(de,re.handle,0),ue=s(n.handle,oe,i.getGenericExceptionTypes);J=Nr(n,ue).map(Qe),n.deleteLocalRef(ue),n.deleteLocalRef(oe)}}let V=C.name,H=j.map(ce=>ce.name),le="("+H.join("")+")"+V;f.push([I,V,H,J,D===Ct?Mu:0]),x.push([I,le,D,C,j,$])});let N=Object.keys(g);if(N.length>0)throw new Error("Missing implementation for: "+N.join(", "));let P=Yt.fromBuffer(ci(p),this);try{P.load()}finally{P.file.delete()}let O=this.use(e.name),M=L.length;if(M>0){let I=3*At,T=Memory.alloc(M*I),D=[],C=[];x.forEach(([$,V,H,le,ce,pe],re)=>{let de=Memory.allocUtf8String($),oe=Memory.allocUtf8String(V),ue=Ci($,O,H,le,ce,pe);T.add(re*I).writePointer(de),T.add(re*I+At).writePointer(oe),T.add(re*I+2*At).writePointer(ue),C.push(de,oe),D.push(ue)});let j=O.$borrowClassHandle(n);r.push(j);let J=j.value;n.registerNatives(J,T,M),n.throwIfExceptionPending(),O.$nativeMethods=D}return O}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Y.getEnv(),{flavor:o}=ae;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=ae["art::gc::Heap::VisitObjects"]===void 0;if(i&&ae["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);xe(Y,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=ae,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((b,w,L,x)=>(L.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let p=Memory.alloc(Nu),u=Memory.alloc(At);i.getObjectsWithTags(1,f,p,u,NULL);let m=p.readS32(),_=u.readPointer(),g=[];for(let b=0;b!==m;b++)g.push(_.add(b*At).readPointer());i.deallocate(_);try{for(let b of g){let w=this.cast(b,o);if(r.onMatch(w)==="stop")break}r.onComplete()}finally{g.forEach(b=>{n.deleteLocalRef(b)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=bt.$new(r,Y),l,a=i.$borrowClassHandle(n);try{let p=ae["art::JavaVMExt::DecodeGlobal"](ae.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=yt.$new();ae["art::gc::Heap::GetInstances"](ae.artHeap,s,l,c,d);let f=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=ae["art::JavaVMExt::AddGlobalRef"],a=ae.vm,c,d=i.$borrowClassHandle(n);try{c=ae["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=pr(c,p=>{s.push(l(a,r,p))});ae["art::gc::Heap::VisitObjects"](ae.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(ae.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return ae.addLocalReference=d,Y.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){ae.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=qt,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=ae.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let p=d.toMatchPattern(),u=ae.dvmHeapSourceGetBase(),_=ae.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,_,p,{onMatch:(g,b)=>{ae.dvmIsValidObject(g)&&Y.perform(w=>{let L=w.handle.add(a).readPointer(),x,N=ae.addLocalReference(L,g);try{x=s.cast(N,o)}finally{w.deleteLocalRef(N)}if(r.onMatch(x)==="stop")return"stop"})},onError(g){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Yt(e,null,this)}_getType(e,n=!0){return Sr(e,n,this)}};function Ou(){return function(t,e,n,r){return Mr.call(this,t,e,n,r)}}function Mr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Y.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Si)}Si={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Mr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Y.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$s.$C;return new e(this.$h,Ei,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Y.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Fu(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Y.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Y.getEnv(),o=this.$borrowClassHandle(r);try{n=Du(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Or(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Y.getEnv(),l=this.$borrowClassHandle(s);try{n=Uu(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Or(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Or.prototype.ref=function(){return this.refs++,this};Or.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Ru(t,e){t.unref(e)}function ju(t){let e=t.replace(/\./g,"/");return function(n){let r=Xt();ki(r);try{return n.findClass(e)}finally{xi(r)}}}function Pu(t,e,n){return Ar===null&&(mi=n.vaMethod("pointer",["pointer"]),Ar=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=Xt();ki(i);try{let s=mi(r.handle,e.$h,Ar,o);return r.throwIfExceptionPending(),s}finally{xi(i),r.deleteLocalRef(o)}}}function Fu(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Du(t,e,n){let{$n:r,$f:o}=e,i=Xu(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),m=a(n.handle,t,s.getDeclaredConstructors);try{let _=n.getArrayLength(m);if(_!==0)for(let g=0;g!==_;g++){let b,w,L=n.getObjectArrayElement(m,g);try{b=n.fromReflectedMethod(L),w=a(n.handle,L,l.getGenericParameterTypes)}finally{n.deleteLocalRef(L)}let x;try{x=Nr(n,w).map(N=>o._getType(N))}finally{n.deleteLocalRef(w)}d.push(st(i,e,Cr,b,p,x,n)),f.push(st(i,e,Be,b,u,x,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let b=n.javaLangObject(),w=n.getMethodId(b,"<init>","()V");d.push(st(i,e,Cr,w,p,[],n)),f.push(st(i,e,Be,w,u,[],n))}}finally{n.deleteLocalRef(m)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:kr(d),initOnly:kr(f)}}function Uu(t,e,n,r,o){return e.startsWith("m")?Bu(t,e,n,r,o):Wu(t,e,n,r,o)}function Bu(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?Ct:Be,m=ptr(p.substr(1)),_,g=[],b=o.toReflectedMethod(n,m,u===Ct?1:0);try{let w=!!c(o.handle,b,l.isVarArgs),L=a(o.handle,b,l.getGenericReturnType);o.throwIfExceptionPending();try{_=i._getType(o.getTypeName(L))}finally{o.deleteLocalRef(L)}let x=a(o.handle,b,l.getParameterTypes);try{let N=o.getArrayLength(x);for(let P=0;P!==N;P++){let O=o.getObjectArrayElement(x,P),M;try{M=w&&P===N-1?o.getArrayTypeName(O):o.getTypeName(O)}finally{o.deleteLocalRef(O)}let I=i._getType(M);g.push(I)}}finally{o.deleteLocalRef(x)}}catch{return null}finally{o.deleteLocalRef(b)}return st(t,r,u,m,_,g,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Hu(d);let f=kr(d);return function(p){return f}}function kr(t){let e=zu();return Object.setPrototypeOf(e,wi),e._o=t,e}function zu(){let t=function(){return t.invoke(this,arguments)};return t}wi=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}xr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Ye(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Ye(this),this._o[0].implementation},set(t){Ye(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Ye(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Ye(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Ye(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Ye(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Be&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;xr(this.methodName,this.overloads,"argument types do not match any of:")}}});function gi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Ye(t){let e=t._o;e.length>1&&xr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function xr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function st(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=Y.getEnv());let d,f;return n===Be?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):n===Ct?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),Vu([t,e,n,r,o,i,d,f])}function Vu(t){let e=Ju();return Object.setPrototypeOf(e,Ii),e._p=t,e}function Ju(){let t=function(){return t.invoke(this,arguments)};return t}Ii=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Cr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Y),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,f=Ci(i,s,l,c,d,t,this),p=bi(a);f._m=p,this._r=f,p.replace(f,l===Be,d,Y,ae),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return st(...e,null,t)}},invoke:{value(t,e){let n=Y.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Be,c=e.length,d=2+c;n.pushLocalFrame(d);let f=null;try{let p;a?p=t.$getHandle():(f=t.$borrowClassHandle(n),p=f.value);let u,m=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,ae),vi&&l._c.has(Xt())&&(m=Ei));let _=[n.handle,p,u];for(let w=0;w!==c;w++)_.push(s[w].toJni(e[w],n));let g;m===Qt?g=r[6]:(g=r[7],a&&_.splice(2,0,t.$copyClassHandle(n)));let b=g.apply(null,_);return n.throwIfExceptionPending(),i.fromJni(b,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Ci(t,e,n,r,o,i,s=null){let l=new Set,a=$u([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function $u(t){return function(){return Gu(arguments,t)}}function Gu(t,e){let n=new v(t[0],Y),[r,o,i,s,l,a,c,d]=e,f=[],p;if(i===Be){let _=o.$C;p=new _(t[1],Qt,n,!1)}else p=o;let u=Xt();n.pushLocalFrame(3);let m=!0;Y.link(u,n);try{d.add(u);let _;c===null||!at.has(u)?_=a:_=c;let g=[],b=t.length-2;for(let x=0;x!==b;x++){let P=l[x].fromJni(t[2+x],n,!1);g.push(P),f.push(P)}let w=_.apply(p,g);if(!s.isCompatible(w))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let L=s.toJni(w,n);return s.type==="pointer"&&(L=n.popLocalFrame(L),m=!1,f.push(w)),L}catch(_){let g=_.$h;return g!==void 0?n.throw(g):Script.nextTick(()=>{throw _}),s.defaultValue}finally{Y.unlink(u),m&&n.popLocalFrame(NULL),d.delete(u),f.forEach(_=>{if(_===null)return;let g=_.$dispose;g!==void 0&&g.call(_)})}}function Hu(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Zu([e,n]))}function Zu(t){let e=qu();return Object.setPrototypeOf(e,Ai),e._p=t,e}function qu(){return function(){return this}}Ai=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function Wu(t,e,n,r,o){let i=e[2]==="s"?Ir:Tr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Ir?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===Ir?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),Ku([i,d,s,f,p])}function Ku(t){return function(e){return new Ti([e].concat(t))}}function Ti(t){this._p=t}Object.defineProperties(Ti.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Y.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Tr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Y.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===Tr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Yt=class t{static fromBuffer(e,n){let r=yi(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Qu(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Y.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=yi(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function yi(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Qu(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Yu(){switch(Ee.state){case"empty":{Ee.state="pending";let t=Ee.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Ee.loaders=e.$new(),Ee.Integer=n;let r=t.loader;return r!==null&&Lr(t,r),Ee.state="ready",Ee}case"pending":do Thread.sleep(.05);while(Ee.state==="pending");return Ee;case"ready":return Ee}}function Lr(t,e){let{factories:n,loaders:r,Integer:o}=Ee,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function ki(t){let e=at.get(t);e===void 0&&(e=0),e++,at.set(t,e)}function xi(t){let e=at.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?at.delete(t):at.set(t,e)}function Xu(t){return t.slice(t.lastIndexOf(".")+1)}function Nr(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function ef(t){let e=t.split(".");return e[e.length-1]+".java"}var tf=4,Li=Process.pointerSize,Rr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Je,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=St(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Oe(e);return this.vm=n,ui(n),Je._initialize(n,e),this.classFactory=new Je,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Je._disposeAll(n),v.dispose(n)}),Script.nextTick(()=>{Oe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Et()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();be("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(tf),l=Memory.alloc(Li);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*Li).readPointer());o.deallocate(c);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;xe(n,o,l=>{let a=or(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;xe(r,i,f=>{let p=ir(u=>(a.push(c(d,f,u)),!0));rr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=n.cast(f,l);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let m=d.add(p).add(4).readPointer();if(m.isNull()||m.equals(r))continue;let g=m.add(24).readPointer().readUtf8String();if(g.startsWith("L")){let b=g.substring(1,g.length-1).replace(/\//g,".");e.onMatch(b)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Ke.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Ni(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Ni(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,m){return i||(i=!0,Mi(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,Mi(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return sr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return dr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return ur(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return cr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Ni(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Mi(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var jr=new Rr;Script.bindWeak(jr,()=>{jr._dispose()});var ne=jr;var nf="LINGFANS_DVR_AUDIO",Tt="opensource-dji_dvr_audio_f410s_hook@00c8c611028cf28d",Vr="f410s",Jr="F410S",Fi="debug.lf.dvr_audio_state",rf="debug.lf.dvr_audio_pid",$r="debug.lf.dvr_audio_version",of="debug.lf.dvr_audio_mode",sf="debug.lf.dvr_audio_profile",Ur="debug.lf.dvr_audio_enabled",af="debug.lf.dvr_audio_gain",lf="debug.lf.dvr_audio_source",cf="debug.lf.dvr_audio_pts_offset_us",df="debug.lf.dvr_audio_follow_dvr_switch",Oi="debug.lf.dvr_audio_stat",Ri=16e3,uf=12,ff=2,pf=1,Pr=10,$e=1024*8,je=1024*2*2,hf=65536,Ce=(t,e)=>{try{return t()}catch{return e}},_f=t=>t!=null&&typeof t=="object"&&"value"in t?t.value:t,Pe=t=>{let e=_f(t);return typeof e=="number"?e:parseInt(String(e),10)},lt=Process.getModuleByName("libc.so"),mf=new NativeFunction(lt.getExportByName("socket"),"int",["int","int","int"]),gf=new NativeFunction(lt.getExportByName("bind"),"int",["int","pointer","uint"]),Di=new NativeFunction(lt.getExportByName("close"),"int",["int"]),yf=new NativeFunction(lt.getExportByName("usleep"),"int",["uint"]),bf=new NativeFunction(lt.getExportByName("__system_property_get"),"int",["pointer","pointer"]),Ef=new NativeFunction(lt.getExportByName("__system_property_set"),"int",["pointer","pointer"]),vf=new NativeFunction(Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),"int",["int","pointer","pointer"]),Sf=Memory.allocUtf8String(nf),ji=Memory.alloc(1024);function ge(t){try{ji.writeUtf8String(t.slice(0,900)),vf(4,Sf,ji)}catch{}}function Ui(t){try{console.log(t)}catch{}ge(t)}var Fr={};function Bi(t){return Fr[t]||(Fr[t]=Memory.allocUtf8String(t)),Fr[t]}var Pi=Memory.alloc(128);function Ge(t,e){try{let n=bf(Bi(t),Pi);return n<=0?e:Pi.readUtf8String(n)}catch{return e}}function ze(t,e){try{Ef(Bi(t),Memory.allocUtf8String(e))}catch{}}function Br(){Ge(Ur,"")===""&&ze(Ur,"1"),ze(of,Vr),ze(sf,Jr),ze($r,Tt),ze(rf,String(Process.id)),ze(Fi,"installed")}function Dr(){return Ge(Ur,"1")!=="0"}var tn=-1,wf=null,zr=!1;function en(){if(tn>=0){try{Di(tn)}catch{}tn=-1}}function If(){let t=globalThis;if(t.__lfDvrAudioProcessOwner===!0){zr=!0;return}try{let e=mf(1,1,0);if(e<0)return;let n="lf_lck_dvr_audio_"+Process.id,r=Memory.alloc(110);r.writeU16(1),r.add(2).writeU8(0),r.add(3).writeUtf8String(n),gf(e,r,3+n.length)===0?(tn=e,wf=r,t.__lfDvrAudioLockFd=e,t.__lfDvrAudioProcessOwner=!0):(Di(e),zr=!0)}catch{}}If();if(zr){let t=Ge($r,"");t===Tt||t===""?(Br(),Ui(`hooks_installed version=${Tt} mode=${Vr} profile=${Jr}`),ge(`hooks_dedup_existing_instance pid=${Process.id}`)):ge(`duplicate_instance_version_mismatch pid=${Process.id} curVer=${t}`)}else Af();function Af(){if(!ne.available){en(),console.log("java_bridge_loaded_but_vm_unavailable");return}let t=null,e=null,n=null,r=null,o=null,i=null,s=null,l=null,a=null,c=null,d=null,f=null,p=null,u=null,m=null,_=null,g=null,b=null,w=null,L=null,x=null,N=null,P={},O={},M={},I=!0;function T(h){try{return String(Pe(n.call(t,h)))}catch{return String(h.hashCode())}}function D(){try{return Number(String(e.call(t)))/1e3}catch{return Date.now()*1e3}}function C(h){try{yf(Math.max(1e3,Math.min(1e6,Math.round(h*1e3))))}catch{}}function j(h){if(h!=null)try{h.$dispose()}catch{}}function J(h){let k=parseFloat(Ge(af,"16.0"));h.gain=isNaN(k)||k<0?16:k>40?40:k;let G=Dr();Ge(df,"1")==="1"&&!I&&(G=!1),h.micOn=G}function $(h){h.cleaned||(h.cleaned=!0,h.running=!1,h.stopping=!0,h.rec!==null&&(h.recStarted&&Ce(()=>d.call(h.rec),null),Ce(()=>h.rec.release(),null),h.rec=null),h.recStarted=!1,h.codec!==null&&(Ce(()=>h.codec.stop(),null),Ce(()=>h.codec.release(),null),h.codec=null),h.jRecBuf!==null&&(j(h.jRecBuf),h.jRecBuf=null),h.jPcmArr!==null&&(j(h.jPcmArr),h.jPcmArr=null),h.outBi!==null&&(j(h.outBi),h.outBi=null),h.nativeIn=null,h.nativeOut=null,h.nativeEnv=null,h.thread=null,h.muxer!==null&&(j(h.muxer),h.muxer=null))}function V(h){let k=h.rawI16,G=h.outI16,Z=h.gain,W=h.statPeak;if(h.micOn)for(let K=0;K<1024;K++){let ie=K*4,E=k[ie],U=k[ie+1],B=E<0?-E:E,S=U<0?-U:U;B>W&&(W=B),S>W&&(W=S);let F=E*Z|0,z=U*Z|0;F>28e3?F=28e3:F<-28e3&&(F=-28e3),z>28e3?z=28e3:z<-28e3&&(z=-28e3);let X=K*2;G[X]=F,G[X+1]=z}else G.fill(0),W=0;h.statPeak=W}function H(h,k){if(h.codec===null||h.outBi===null)return!1;let G=h.codec,Z=h.outBi;for(let W=0;W<k;W++){if(h.stopping)return!1;let K=-1;try{K=Pe(p.call(G,Z,0))}catch{return!1}if(K<0)break;h.outBuffers++;let ie=0,E=0,U=0;try{ie=Pe(Z.size),E=Pe(Z.flags),U=Pe(Z.offset)}catch{}if(ie>0&&(E&2)===0){let B=null;try{if(B=m.call(G,K),B!==null){let S=o.call(B,U);j(S);let F=i.call(B,U+ie);j(F),h.inMuxerWrite++;try{b.call(h.muxer,h.audioTrack,B,Z),h.writtenAac++}finally{h.inMuxerWrite--}}}catch(S){return h.lastFail="muxWrite:"+String(S).slice(0,160),j(B),Ce(()=>g.call(G,K,!1),void 0),!1}j(B)}try{g.call(G,K,!1)}catch{}}return!h.stopping}function le(h){h.nativeEnv=ne.vm.getEnv();let k=Date.now();ge(`pump_loop_enter mk=${h.mk}`);try{for(;!h.stopping;){let G=Date.now();G-h.lastSettingsAt>=500&&(h.lastSettingsAt=G,J(h));let Z=h.rec;if(Z===null)break;let W=!1;for(let E=0;E<32&&h.pendingBytes<$e&&!h.stopping;E++){let U=Pe(a.call(Z,h.jRecBuf,h.pendingBytes,$e-h.pendingBytes,pf));if(U>0)h.pendingBytes+=U,h.recErrCount=0;else{if(U===0)break;W=!0,h.recErrCount++,h.lastFail="recReadRet:"+U;break}}if(h.stopping)break;if(h.pendingBytes<$e||W){if(h.recErrCount>=200)break;C(W?50:15);continue}let K=h.pendingBytes;h.pendingBytes=0,h.totalInBytes+=K;try{if(h.nativeIn===null)break;h.nativeEnv.getByteArrayRegion(h.jRecBuf.$h,0,$e,h.nativeIn),h.rawU8.set(new Uint8Array(h.nativeIn.readByteArray($e))),V(h)}catch(E){h.lastFail="packErr:"+String(E).slice(0,120),C(20);continue}try{let E=h.codec;if(E===null)break;let U=Pe(f.call(E,0));if(U>=0){let B=null,S=!1;try{B=u.call(E,U);let z=NULL;try{z=h.nativeEnv.getDirectBufferAddress(B.$h),z!==null&&!z.isNull()&&Pe(s.call(B))>=je&&(z.writeByteArray(h.outU8.buffer),S=!0)}catch{S=!1}S||h.jPcmArr!==null&&h.nativeOut!==null&&h.nativeEnv!==null&&(h.nativeOut.writeByteArray(h.outU8.buffer),h.nativeEnv.setByteArrayRegion(h.jPcmArr.$h,0,je,h.nativeOut),r.call(B,h.jPcmArr,0,je),S=!0)}finally{j(B)}if(h.stopping)break;let F=h.basePtsUs+h.fedFrames*64e3;_.call(E,U,0,S?je:0,F,0),h.fedFrames++}}catch(E){h.lastFail="codecIn:"+String(E).slice(0,120);break}if(!H(h,16))break;let ie=Date.now();ie-k>=3e3&&(ge(`pump_alive mk=${h.mk} fed=${h.fedFrames} aac=${h.writtenAac} inBytes=${h.totalInBytes} peak=${h.statPeak} gain=${h.gain.toFixed(1)} micOn=${h.micOn}${h.lastFail?" lastErr="+h.lastFail:""}`),k=ie)}}catch(G){ge(`pump_loop_exception mk=${h.mk} err=${String(G).slice(0,160)}`)}finally{$(h),ge(`pump_exit mk=${h.mk} aac=${h.writtenAac} fed=${h.fedFrames}${h.lastFail?" lastErr="+h.lastFail:""}`)}}function ce(){let k=ne.use("android.media.MediaFormat").createAudioFormat("audio/mp4a-latm",Ri,2);return k.setInteger("aac-profile",2),k.setInteger("bitrate",64e3),k}function pe(h){if(w!==null)return w;let k=null,G=null,Z=null;try{k=N.createEncoderByType("audio/mp4a-latm"),k.configure(h,null,null,1),k.start(),Z=ne.array("byte",new Array(je).fill(0)),G=ne.use("android.media.MediaCodec$BufferInfo").$new();let W=null,K=0,ie=Date.now();for(;Date.now()-ie<350;){if(K<12){let U=Pe(f.call(k,2e3));if(U>=0){let B=null;try{if(B=u.call(k,U),B!==null){let S=Ce(()=>B.clear(),null);j(S),r.call(B,Z,0,je)}}finally{j(B)}_.call(k,U,0,je,K*64e3,0),K++}}let E=Pe(p.call(k,G,1e4));if(E===-2){W=k.getOutputFormat();break}else E>=0&&g.call(k,E,!1)}return Ce(()=>k.stop(),null),Ce(()=>k.release(),null),k=null,W!==null&&(w=W),w}catch{return k!==null&&(Ce(()=>k.stop(),null),Ce(()=>k.release(),null)),null}finally{G!==null&&j(G),Z!==null&&j(Z)}}function re(h){if(!(h.stopping||h.running||h.thread!==null||h.cleaned))try{J(h);let k=parseInt(Ge(lf,String(Pr)),10);(isNaN(k)||k<0)&&(k=Pr),h.sourceId=k;let G=x.$new(h.sourceId,Ri,uf,ff,hf);if(h.stopping){Ce(()=>G.release(),null);return}if(G.getState()!==1){Ce(()=>G.release(),null),ge(`AudioRecord init failed src=${h.sourceId} mk=${h.mk}`);return}h.rec=G;let Z=N.createEncoderByType("audio/mp4a-latm");if(Z.configure(L,null,null,1),Z.start(),h.codec=Z,h.stopping){$(h);return}h.jRecBuf=ne.array("byte",new Array($e).fill(0)),h.jPcmArr=ne.array("byte",new Array(je).fill(0)),h.nativeIn=Memory.alloc($e),h.nativeOut=Memory.alloc(je),h.outBi=ne.use("android.media.MediaCodec$BufferInfo").$new(),h.rawU8=new Uint8Array($e),h.rawI16=new Int16Array(h.rawU8.buffer),h.outU8=new Uint8Array(je),h.outI16=new Int16Array(h.outU8.buffer),h.fedFrames=0,h.writtenAac=0,h.outBuffers=0,h.totalInBytes=0,h.statPeak=0,h.lastFail="",h.recErrCount=0,h.inMuxerWrite=0,h.pendingBytes=0,h.lastSettingsAt=Date.now(),c.call(h.rec),h.recStarted=!0;let W=parseFloat(Ge(cf,"0"));isNaN(W)&&(W=0),h.basePtsUs=Math.round(D()+W);let K=l.$new(),ie=ne.use("java.lang.Thread").$new(K,"DvrAudioPump");h.thread=ie,M[T(K)]=h,h.running=!0;try{ie.start()}catch(E){throw h.running=!1,delete M[T(K)],$(h),E}ge(`session pump started mk=${h.mk} audioTrack=${h.audioTrack} basePtsUs=${Math.round(h.basePtsUs)} src=${h.sourceId}`)}catch(k){ge(`startSessionAsync err mk=${h.mk} e=${String(k).slice(0,160)}`),$(h)}}function de(h){h.stopping=!0,h.running=!1;try{let k=Date.now();for(;h.inMuxerWrite>0&&Date.now()-k<40;)C(2)}catch{}}function oe(h){return h.indexOf("/DVR/")>=0||h.indexOf("DVR_")>=0||h.indexOf("tempvideo.mp4")>=0}function ue(){try{let h=ne.use("com.dji.is_media.dvr.manager.DvrManager"),k=h.w.overload();k.implementation=function(){return I=!0,k.call(this)};let G=h.x.overload();G.implementation=function(){return I=!1,G.call(this)}}catch(h){ge(`hookDvrManager skip: ${String(h).slice(0,120)}`)}}function we(){try{ne.perform(()=>{try{I=!!ne.use("com.dji.is_media.utils.StoreUtilKt").d()}catch{}})}catch{}}try{ne.perform(()=>{t=ne.use("java.lang.System"),e=t.nanoTime.overload(),n=t.identityHashCode.overload("java.lang.Object");let h=ne.use("java.nio.ByteBuffer");r=h.put.overload("[B","int","int"),o=h.position.overload("int"),i=h.limit.overload("int"),s=h.capacity.overload(),x=ne.use("android.media.AudioRecord"),a=x.read.overload("[B","int","int","int"),c=x.startRecording.overload(),d=x.stop.overload(),N=ne.use("android.media.MediaCodec"),f=N.dequeueInputBuffer.overload("long"),p=N.dequeueOutputBuffer.overload("android.media.MediaCodec$BufferInfo","long"),u=N.getInputBuffer.overload("int"),m=N.getOutputBuffer.overload("int"),_=N.queueInputBuffer.overload("int","int","int","long","int"),g=N.releaseOutputBuffer.overload("int","boolean");let k=ne.use("android.media.MediaMuxer");if(b=k.writeSampleData.overload("int","java.nio.ByteBuffer","android.media.MediaCodec$BufferInfo"),L=ce(),pe(L)===null){ge("aac_format_probe_failed retry_later"),en();return}try{l=ne.registerClass({name:"com.zzh.lingfans.DvrAudioPumpRunnable",implements:[ne.use("java.lang.Runnable")],methods:{run:function(){let E=null;try{let U=T(this);if(E=M[U]!==void 0?M[U]:null,delete M[U],E!==null){let B=E;ne.perform(()=>{le(B)})}}catch{E!==null&&$(E)}}}})}catch{try{l=ne.use("com.zzh.lingfans.DvrAudioPumpRunnable")}catch{}}if(l===null){ge("runnable_class_unavailable abort_install"),en();return}for(let E of k.$init.overloads){let U=E.argumentTypes.map(B=>String(B.className));U.length>=1&&(U[0]==="java.lang.String"||U[0]==="java.io.File")&&(E.implementation=function(...B){let S=E.apply(this,B);try{let F=String(B[0].toString());oe(F)&&(O[T(this)]=!0,ge(`DVR MediaMuxer created path=${F}`))}catch{}return S})}let Z=k.addTrack.overload("android.media.MediaFormat");Z.implementation=function(E){let U=Z.call(this,E);try{if(Ce(()=>String(E.getString("mime")),"")==="video/avc"&&Dr()&&w!==null){let S=T(this);if(O[S]&&!(S in P)){let F=ne.retain(this);try{let z=Z.call(this,w);P[S]={mk:S,muxer:F,videoTrack:U,audioTrack:z,rec:null,codec:null,outBi:null,recStarted:!1,running:!1,stopping:!1,cleaned:!1,thread:null,jRecBuf:null,jPcmArr:null,nativeIn:null,nativeOut:null,nativeEnv:null,rawU8:new Uint8Array(0),rawI16:new Int16Array(0),outU8:new Uint8Array(0),outI16:new Int16Array(0),basePtsUs:0,fedFrames:0,outBuffers:0,writtenAac:0,totalInBytes:0,pendingBytes:0,statPeak:0,gain:16,micOn:!0,sourceId:Pr,lastFail:"",recErrCount:0,inMuxerWrite:0,lastSettingsAt:0},ge(`addTrack audio ok mk=${S} trackIdx=${z} videoIdx=${U}`)}catch(z){j(F),ge(`addTrack audio failed (video unaffected): ${String(z).slice(0,120)}`)}}}}catch(B){ge(`addTrack hook error (video unaffected): ${String(B).slice(0,120)}`)}return U};let W=k.start.overload();W.implementation=function(){let E=W.call(this);try{let U=T(this),B=P[U];B!==void 0&&!B.stopping&&!B.running&&B.thread===null&&Dr()&&setTimeout(()=>{try{ne.perform(()=>{P[U]===B&&!B.stopping&&re(B)})}catch{}},0)}catch{}return E};let K=k.stop.overload();K.implementation=function(){try{let E=T(this),U=P[E];U!==void 0&&(delete P[E],de(U))}catch{}return K.call(this)};let ie=k.release.overload();ie.implementation=function(){try{let E=T(this);delete O[E];let U=P[E];U!==void 0&&(delete P[E],de(U))}catch{}return ie.call(this)},ue(),setInterval(()=>{try{Br();let E=Object.keys(P),U=null;for(let B of E){let S=P[B];if(S!==void 0&&!S.stopping&&!S.cleaned&&S.thread!==null){U=S;break}}if(U!==null){let B=U;ze(Oi,`run n=${E.length} fed=${B.fedFrames} aac=${B.writtenAac} in=${B.totalInBytes} pk=${B.statPeak}${B.lastFail?" E:"+B.lastFail.slice(0,24):""}`.slice(0,90))}else ze(Oi,`idle n=${E.length}`)}catch{}},3e3),setTimeout(we,5e3),setInterval(we,3e4),Br(),Ui(`hooks_installed version=${Tt} mode=${Vr} profile=${Jr}`)})}catch(h){ge(`install_failed err=${String(h).slice(0,200)}`),en(),Ge($r,"")===Tt&&ze(Fi,"")}}})();
/* LINGFANS_SCRIPT_ID: dji_dvr_audio_f410s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-dji_dvr_audio_f410s_hook@00c8c611028cf28d */
/* LINGFANS_PLAN_BINDING: plan.dvr_audio|runtime.dvr_audio.f8ddd0b4cab4c9de */
