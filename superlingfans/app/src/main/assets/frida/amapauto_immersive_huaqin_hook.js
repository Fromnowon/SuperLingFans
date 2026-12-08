"use strict";(()=>{var us=Object.defineProperty;var fs=(t,e)=>{for(var n in e)us(t,n,{get:e[n],enumerable:!0})};var Ze=[],De=[],wn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=wn.length;t<e;++t)Ze[t]=wn[t],De[wn.charCodeAt(t)]=t;De[45]=62;De[95]=63;function ps(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function hs(t,e,n){return(e+n)*3/4-n}function lo(t){let e=ps(t),n=e[0],r=e[1],o=new Uint8Array(hs(t,n,r)),i=0,s=r>0?n-4:n,c;for(c=0;c<s;c+=4){let a=De[t.charCodeAt(c)]<<18|De[t.charCodeAt(c+1)]<<12|De[t.charCodeAt(c+2)]<<6|De[t.charCodeAt(c+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=De[t.charCodeAt(c)]<<2|De[t.charCodeAt(c+1)]>>4;o[i++]=a&255}if(r===1){let a=De[t.charCodeAt(c)]<<10|De[t.charCodeAt(c+1)]<<4|De[t.charCodeAt(c+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function _s(t){return Ze[t>>18&63]+Ze[t>>12&63]+Ze[t>>6&63]+Ze[t&63]}function ms(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(_s(i))}return r.join("")}function Sn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(ms(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Ze[i>>2]+Ze[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Ze[i>>10]+Ze[i>>4&63]+Ze[i<<2&63]+"=")}return r.join("")}function Mt(t,e,n,r,o){let i,s,c=o*8-r-1,a=(1<<c)-1,l=a>>1,d=-7,u=n?o-1:0,p=n?-1:1,f=t[e+u];for(u+=p,i=f&(1<<-d)-1,f>>=-d,d+=c;d>0;)i=i*256+t[e+u],u+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+u],u+=p,d-=8;if(i===0)i=1-l;else{if(i===a)return s?NaN:(f?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-l}return(f?-1:1)*s*Math.pow(2,i-r)}function Ln(t,e,n,r,o,i){let s,c,a,l=i*8-o-1,d=(1<<l)-1,u=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,f=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(c=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+u>=1?e+=p/a:e+=p*Math.pow(2,1-u),e*a>=2&&(s++,a/=2),s+u>=d?(c=0,s=d):s+u>=1?(c=(e*a-1)*Math.pow(2,o),s=s+u):(c=e*Math.pow(2,u-1)*Math.pow(2,o),s=0));o>=8;)t[n+f]=c&255,f+=_,c/=256,o-=8;for(s=s<<o|c,l+=o;l>0;)t[n+f]=s&255,f+=_,s/=256,l-=8;t[n+f-_]|=h*128}var bs={INSPECT_MAX_BYTES:50},Cn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Ye(t){if(t>Cn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Tn(t)}return ho(t,e,n)}g.poolSize=8192;function ho(t,e,n){if(typeof t=="string")return Is(t,e);if(ArrayBuffer.isView(t))return ws(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return An(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=Ss(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return ho(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function _o(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Es(t,e,n){return _o(t),t<=0?Ye(t):e!==void 0?typeof n=="string"?Ye(t).fill(e,n):Ye(t).fill(e):Ye(t)}g.alloc=function(t,e,n){return Es(t,e,n)};function Tn(t){return _o(t),Ye(t<0?0:xn(t)|0)}g.allocUnsafe=function(t){return Tn(t)};g.allocUnsafeSlow=function(t){return Tn(t)};function Is(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=mo(t,e)|0,r=Ye(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Mn(t){let e=t.length<0?0:xn(t.length)|0,n=Ye(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function ws(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return An(e.buffer,e.byteOffset,e.byteLength)}return Mn(t)}function An(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function Ss(t){if(g.isBuffer(t)){let e=xn(t.length)|0,n=Ye(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ye(0):Mn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Mn(t.data)}function xn(t){if(t>=Cn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Cn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function mo(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return vn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Co(t).length;default:if(o)return r?-1:vn(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=mo;function Ls(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Os(this,e,n);case"utf8":case"utf-8":return yo(this,e,n);case"ascii":return ks(this,e,n);case"latin1":case"binary":return Rs(this,e,n);case"base64":return xs(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return js(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function at(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)at(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)at(this,n,n+3),at(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)at(this,n,n+7),at(this,n+1,n+6),at(this,n+2,n+5),at(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?yo(this,0,e):Ls.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=bs.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,c=r-n,a=Math.min(s,c),l=this.slice(o,i),d=e.slice(n,r);for(let u=0;u<a;++u)if(l[u]!==d[u]){s=l[u],c=d[u];break}return s<c?-1:c<s?1:0};function go(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:uo(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):uo(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function uo(t,e,n,r,o){let i=1,s=t.length,c=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,c/=2,n/=2}function a(d,u){return i===1?d[u]:d.readUInt16BE(u*i)}let l;if(o){let d=-1;for(l=n;l<s;l++)if(a(t,l)===a(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===c)return d*i}else d!==-1&&(l-=l-d),d=-1}else for(n+c>s&&(n=s-c),l=n;l>=0;l--){let d=!0;for(let u=0;u<c;u++)if(a(t,l+u)!==a(e,u)){d=!1;break}if(d)return l}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return go(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return go(this,e,n,r,!1)};function Cs(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let c=parseInt(e.substr(s*2,2),16);if(Number.isNaN(c))return s;t[n+s]=c}return s}function Ms(t,e,n,r){return Zt(vn(e,t.length-n),t,n,r)}function As(t,e,n,r){return Zt(Us(e),t,n,r)}function vs(t,e,n,r){return Zt(Co(e),t,n,r)}function Ts(t,e,n,r){return Zt(Vs(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Cs(this,e,n,r);case"utf8":case"utf-8":return Ms(this,e,n,r);case"ascii":case"latin1":case"binary":return As(this,e,n,r);case"base64":return vs(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ts(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function xs(t,e,n){return e===0&&n===t.length?Sn(t):Sn(t.slice(e,n))}function yo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,c=i>239?4:i>223?3:i>191?2:1;if(o+c<=n){let a,l,d,u;switch(c){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(u=(i&31)<<6|a&63,u>127&&(s=u));break;case 3:a=t[o+1],l=t[o+2],(a&192)===128&&(l&192)===128&&(u=(i&15)<<12|(a&63)<<6|l&63,u>2047&&(u<55296||u>57343)&&(s=u));break;case 4:a=t[o+1],l=t[o+2],d=t[o+3],(a&192)===128&&(l&192)===128&&(d&192)===128&&(u=(i&15)<<18|(a&63)<<12|(l&63)<<6|d&63,u>65535&&u<1114112&&(s=u))}}s===null?(s=65533,c=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=c}return Ns(r)}var fo=4096;function Ns(t){let e=t.length;if(e<=fo)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=fo));return n}function ks(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Rs(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Os(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Bs[t[i]];return o}function js(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function be(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||be(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||be(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||be(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||be(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||be(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||be(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||be(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||be(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||be(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||be(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||be(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||be(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||be(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||be(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,gt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||be(e,4,this.length),Mt(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||be(e,4,this.length),Mt(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||be(e,8,this.length),Mt(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||be(e,8,this.length),Mt(this,e,!1,52,8)};function xe(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;xe(this,e,n,r,c,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;xe(this,e,n,r,c,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function bo(t,e,n,r,o){Lo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Eo(t,e,n,r,o){Lo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return bo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return Eo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);xe(this,e,n,r,a-1,-a)}let i=0,s=1,c=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&c===0&&this[n+i-1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);xe(this,e,n,r,a-1,-a)}let i=r-1,s=1,c=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&c===0&&this[n+i+1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||xe(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return bo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return Eo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Io(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function wo(t,e,n,r,o){return e=+e,n=n>>>0,o||Io(t,e,n,4,34028234663852886e22,-34028234663852886e22),Ln(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return wo(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return wo(this,e,n,!1,r)};function So(t,e,n,r,o){return e=+e,n=n>>>0,o||Io(t,e,n,8,17976931348623157e292,-17976931348623157e292),Ln(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return So(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return So(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),c=s.length;if(c===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%c]}return this};var mt={};function Nn(t,e,n){mt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Nn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Nn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Nn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=po(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=po(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function po(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Ps(t,e,n){gt(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&At(e,t.length-(n+1))}function Lo(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",c;throw i>3?e===0||e===BigInt(0)?c=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:c=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:c=`>= ${e}${s} and <= ${n}${s}`,new mt.ERR_OUT_OF_RANGE("value",c,t)}Ps(r,o,i)}function gt(t,e){if(typeof t!="number")throw new mt.ERR_INVALID_ARG_TYPE(e,"number",t)}function At(t,e,n){throw Math.floor(t)!==t?(gt(t,n),new mt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new mt.ERR_BUFFER_OUT_OF_BOUNDS:new mt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Fs=/[^+/0-9A-Za-z-_]/g;function Ds(t){if(t=t.split("=")[0],t=t.trim().replace(Fs,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function vn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Us(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Vs(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Co(t){return lo(Ds(t))}function Zt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Bs=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var pn={};fs(pn,{ArtMethod:()=>on,ArtStackVisitor:()=>dr,DVM_JNI_ENV_OFFSET_SELF:()=>Zo,HandleVector:()=>Ot,VariableSizedHandleScope:()=>jt,backtrace:()=>Cr,deoptimizeBootImage:()=>xr,deoptimizeEverything:()=>Tr,deoptimizeMethod:()=>vr,ensureClassInitialized:()=>dl,getAndroidApiLevel:()=>de,getAndroidVersion:()=>Pt,getApi:()=>W,getArtApexVersion:()=>yr,getArtClassSpec:()=>Er,getArtFieldSpec:()=>un,getArtMethodSpec:()=>Pe,getArtThreadFromEnv:()=>fn,getArtThreadSpec:()=>Et,makeArtClassLoaderVisitor:()=>Lr,makeArtClassVisitor:()=>Sr,makeMethodMangler:()=>rd,makeObjectVisitorPredicate:()=>kr,revertGlobalPatches:()=>Mr,translateMethod:()=>od,withAllArtThreadsSuspended:()=>wr,withRunnableArtThread:()=>Ue});var{pageSize:kn,pointerSize:zs}=Process,Rn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=kn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<kn){let{free:i}=this,s=i.length,c=o?null:ptr(n-1);for(let a=0;a!==s;a++){let l=i[a],d=r||this._isSliceNear(l,e),u=o||l.and(c).isNull();if(d&&u)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(kn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Mo(o.sub(e)),c=Mo(o.sub(r));return s.compare(i)<=0&&c.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Mo(t){let e=zs===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function On(t){return new Rn(t)}function Le(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Wt={v1_0:805371904,v1_2:805372416},qt={canTagObjects:1},{pointerSize:$s}=Process,Gs={exceptions:"propagate"};function Xe(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Xe.prototype.deallocate=vt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Xe.prototype.getLoadedClasses=vt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);Le("EnvJvmti::getLoadedClasses",r)});Xe.prototype.iterateOverInstancesOfClass=vt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);Le("EnvJvmti::iterateOverInstancesOfClass",i)});Xe.prototype.getObjectsWithTags=vt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);Le("EnvJvmti::getObjectsWithTags",s)});Xe.prototype.addCapabilities=vt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function vt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*$s).readPointer(),e,n,Gs));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function et(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),c=e(s,o);if(c!==null)return c;r=s.next,o=s}return null}function Ie(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function b(t,e){this.handle=t,this.vm=e}var Kt=Process.pointerSize,it=2,Js=28,Hs=34,Zs=37,Ws=40,qs=43,Ks=46,Qs=49,Ys=52,Xs=55,ea=58,ta=61,na=64,ra=67,oa=70,ia=73,sa=76,aa=79,ca=82,la=85,da=88,ua=91,fa=114,pa=117,ha=120,_a=123,ma=126,ga=129,ya=132,ba=135,Ea=138,Ia=141,wa=95,Sa=96,La=97,Ca=98,Ma=99,Aa=100,va=101,Ta=102,xa=103,Na=104,ka=105,Ra=106,Oa=107,ja=108,Pa=109,Fa=110,Da=111,Ua=112,Va=145,Ba=146,za=147,$a=148,Ga=149,Ja=150,Ha=151,Za=152,Wa=153,qa=154,Ka=155,Qa=156,Ya=157,Xa=158,ec=159,tc=160,nc=161,rc=162,oc={pointer:Hs,uint8:Zs,int8:Ws,uint16:qs,int16:Ks,int32:Qs,int64:Ys,float:Xs,double:ea,void:ta},ic={pointer:na,uint8:ra,int8:oa,uint16:ia,int16:sa,int32:aa,int64:ca,float:la,double:da,void:ua},sc={pointer:fa,uint8:pa,int8:ha,uint16:_a,int16:ma,int32:ga,int64:ya,float:ba,double:Ea,void:Ia},ac={pointer:wa,uint8:Sa,int8:La,uint16:Ca,int16:Ma,int32:Aa,int64:va,float:Ta,double:xa},cc={pointer:Na,uint8:ka,int8:Ra,uint16:Oa,int16:ja,int32:Pa,int64:Fa,float:Da,double:Ua},lc={pointer:Va,uint8:Ba,int8:za,uint16:$a,int16:Ga,int32:Ja,int64:Ha,float:Za,double:Wa},dc={pointer:qa,uint8:Ka,int8:Qa,uint16:Ya,int16:Xa,int32:ec,int64:tc,float:nc,double:rc},vo={exceptions:"propagate"},jn=null,Hn=[];b.dispose=function(t){Hn.forEach(t.deleteGlobalRef,t),Hn=[]};function ct(t){return Hn.push(t),t}function Qt(t){return jn===null&&(jn=t.handle.readPointer()),jn}function k(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Qt(this).add(t*Kt).readPointer(),e,n,vo));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}b.prototype.getVersion=k(4,"int32",["pointer"],function(t){return t(this.handle)});b.prototype.findClass=k(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});b.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,uc(this.vm,e)),o};function uc(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}b.prototype.fromReflectedMethod=k(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.fromReflectedField=k(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.toReflectedMethod=k(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.getSuperclass=k(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.isAssignableFrom=k(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.toReflectedField=k(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.throw=k(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.exceptionOccurred=k(15,"pointer",["pointer"],function(t){return t(this.handle)});b.prototype.exceptionDescribe=k(16,"void",["pointer"],function(t){t(this.handle)});b.prototype.exceptionClear=k(17,"void",["pointer"],function(t){t(this.handle)});b.prototype.pushLocalFrame=k(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.popLocalFrame=k(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.newGlobalRef=k(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.deleteGlobalRef=k(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});b.prototype.deleteLocalRef=k(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});b.prototype.isSameObject=k(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.newLocalRef=k(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.allocObject=k(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getObjectClass=k(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.isInstanceOf=k(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.getMethodId=k(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getFieldId=k(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getIntField=k(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});b.prototype.getStaticMethodId=k(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getStaticFieldId=k(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getStaticIntField=k(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});b.prototype.getStringLength=k(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getStringChars=k(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseStringChars=k(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});b.prototype.newStringUtf=k(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});b.prototype.getStringUtfChars=k(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseStringUtfChars=k(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});b.prototype.getArrayLength=k(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.newObjectArray=k(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.getObjectArrayElement=k(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});b.prototype.setObjectArrayElement=k(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});b.prototype.newBooleanArray=k(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newByteArray=k(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newCharArray=k(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newShortArray=k(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newIntArray=k(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newLongArray=k(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newFloatArray=k(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newDoubleArray=k(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.getBooleanArrayElements=k(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getByteArrayElements=k(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getCharArrayElements=k(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getShortArrayElements=k(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getIntArrayElements=k(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getLongArrayElements=k(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getFloatArrayElements=k(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getDoubleArrayElements=k(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseBooleanArrayElements=k(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseByteArrayElements=k(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseCharArrayElements=k(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseShortArrayElements=k(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseIntArrayElements=k(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseLongArrayElements=k(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseFloatArrayElements=k(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.releaseDoubleArrayElements=k(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,it)});b.prototype.getByteArrayRegion=k(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setBooleanArrayRegion=k(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setByteArrayRegion=k(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setCharArrayRegion=k(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setShortArrayRegion=k(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setIntArrayRegion=k(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setLongArrayRegion=k(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setFloatArrayRegion=k(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setDoubleArrayRegion=k(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.registerNatives=k(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.monitorEnter=k(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.monitorExit=k(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getDirectBufferAddress=k(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getObjectRefType=k(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Ao=new Map;function Yt(t,e,n,r){return Wn(this,"p",pc,t,e,n,r)}function Zn(t,e,n,r){return Wn(this,"v",hc,t,e,n,r)}function fc(t,e,n,r){return Wn(this,"n",_c,t,e,n,r)}function Wn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let c=[r,e,o].concat(i).join("|"),a=Ao.get(c);return a===void 0&&(a=n(t,r,o,i,vo),Ao.set(c,a)),a}function pc(t,e,n,r,o){return new NativeFunction(Qt(t).add(e*Kt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function hc(t,e,n,r,o){return new NativeFunction(Qt(t).add(e*Kt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function _c(t,e,n,r,o){return new NativeFunction(Qt(t).add(e*Kt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}b.prototype.constructor=function(t,e){return Zn.call(this,Js,"pointer",t,e)};b.prototype.vaMethod=function(t,e,n){let r=oc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Zn.call(this,r,t,e,n)};b.prototype.nonvirtualVaMethod=function(t,e,n){let r=ic[t];if(r===void 0)throw new Error("Unsupported type: "+t);return fc.call(this,r,t,e,n)};b.prototype.staticVaMethod=function(t,e,n){let r=sc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Zn.call(this,r,t,e,n)};b.prototype.getField=function(t){let e=ac[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Yt.call(this,e,t,[])};b.prototype.getStaticField=function(t){let e=lc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Yt.call(this,e,t,[])};b.prototype.setField=function(t){let e=cc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Yt.call(this,e,"void",[t])};b.prototype.setStaticField=function(t){let e=dc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Yt.call(this,e,"void",[t])};var Pn=null;b.prototype.javaLangClass=function(){if(Pn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Pn={handle:ct(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Pn};var Fn=null;b.prototype.javaLangObject=function(){if(Fn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Fn={handle:ct(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Fn};var Dn=null;b.prototype.javaLangReflectConstructor=function(){if(Dn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Dn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Dn};var Un=null;b.prototype.javaLangReflectMethod=function(){if(Un===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Un={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Un};var Vn=null;b.prototype.javaLangReflectField=function(){if(Vn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Vn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Vn};var Bn=null;b.prototype.javaLangReflectTypeVariable=function(){if(Bn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Bn={handle:ct(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Bn};var zn=null;b.prototype.javaLangReflectWildcardType=function(){if(zn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);zn={handle:ct(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return zn};var $n=null;b.prototype.javaLangReflectGenericArrayType=function(){if($n===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{$n={handle:ct(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return $n};var Gn=null;b.prototype.javaLangReflectParameterizedType=function(){if(Gn===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Gn={handle:ct(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Gn};var Jn=null;b.prototype.javaLangString=function(){if(Jn===null){let t=this.findClass("java/lang/String");try{Jn={handle:ct(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Jn};b.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};b.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};b.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};b.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};b.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};b.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};b.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var To=65542,yt=Process.pointerSize,qn=Process.getCurrentThreadId(),lt=new Map,Tt=new Map;function We(t){let e=t.vm,n=null,r=null,o=null;function i(){let c=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(c.add(4*yt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(c.add(5*yt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(c.add(6*yt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(c){let a=Process.getCurrentThreadId(),l=s(a);if(l!==null)return c(l);let d=this._tryGetEnv(),u=d!==null;u||(d=this.attachCurrentThread(),lt.set(a,!0)),this.link(a,d);try{return c(d)}finally{let p=a===qn;if(p||this.unlink(a),!u&&!p){let f=lt.get(a);lt.delete(a),f&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let c=Memory.alloc(yt);return Le("VM::AttachCurrentThread",n(e,c,NULL)),new b(c.readPointer(),this)},this.detachCurrentThread=function(){Le("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let c=Process.getCurrentThreadId();lt.has(c)&&lt.set(c,!1)},this.getEnv=function(){let c=s(Process.getCurrentThreadId());if(c!==null)return c;let a=Memory.alloc(yt),l=o(e,a,To);if(l===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return Le("VM::GetEnv",l),new b(a.readPointer(),this)},this.tryGetEnv=function(){let c=s(Process.getCurrentThreadId());return c!==null?c:this._tryGetEnv()},this._tryGetEnv=function(){let c=this.tryGetEnvHandle(To);return c===null?null:new b(c,this)},this.tryGetEnvHandle=function(c){let a=Memory.alloc(yt);return o(e,a,c)!==0?null:a.readPointer()},this.makeHandleDestructor=function(c){return()=>{this.perform(a=>{a.deleteGlobalRef(c)})}},this.link=function(c,a){let l=Tt.get(c);l===void 0?Tt.set(c,[a,1]):l[1]++},this.unlink=function(c){let a=Tt.get(c);a[1]===1?Tt.delete(c):a[1]--};function s(c){let a=Tt.get(c);return a===void 0?null:a[0]}i.call(this)}We.dispose=function(t){lt.get(qn)===!0&&(lt.delete(qn),t.detachCurrentThread())};var mc=4,S=Process.pointerSize,{readU32:gc,readPointer:yc,writeU32:bc,writePointer:Ec}=NativePointer.prototype,Ic=1,wc=8,Sc=16,nn=256,Lc=524288,Cc=2097152,Ho=1073741824,Mc=524288,Ac=134217728,xo=1048576,vc=2097152,Tc=268435456,xc=268435456,Nc=0,sr=3,ar=5,gr=ptr(1).not(),kc=2147467263,Rc=4294963200,dn=17*S,Oc=18*S,Zo=12,jc=112,Pc=116,Fc=0,Qn=56,No=4,Dc=8,Uc=10,Vc=12,Bc=14,zc=28,$c=36,Gc=0,Jc=1,Hc=2,Zc=3,Wc=4,qc=5,Kc=6,Qc=7,ko=2147483648,Yc=28,Rt=3*S,Xc=3*S,el=1,tl=1,Wo=Ie(fl),nl=Ie(Cl),Pe=Ie(Al),Et=Ie(vl),rl=Ie(Tl),ol=Ie(Dl),Pt=Ie(Rl),qo=Ie(Ol),de=Ie(jl),yr=Ie(Pl),il=Ie(zl),sl=Process.arch==="ia32"?vd:Ad,ne={exceptions:"propagate"},xt={},Yn=null,Xn=null,Ko=null,me=null,br=[],rn=new Map,Qo=[],er=null,Ro=0,Oo=!1,jo=!1,Nt=null,al=[],tr=null,Xt=null;function W(){return Yn===null&&(Yn=cl()),Yn}function cl(){let t=Process.enumerateModules().filter(f=>/^lib(art|dvm).so$/.test(f.name)).filter(f=>!/\/system\/fake-libs/.test(f.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(f){let{module:_}=this,h=_.findExportByName(f);return h===null&&(h=_.findSymbolByName(f)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(f){this.artInterpreterToCompiledCodeBridge=f},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(f){this["art::IndirectReferenceTable::Add"]=new NativeFunction(f,"pointer",["pointer","uint","pointer"],ne)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(f){this["art::IndirectReferenceTable::Add"]=new NativeFunction(f,"pointer",["pointer","uint","pointer"],ne)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(f){let _;de()>=26?_=sl(f,["pointer","pointer"]):_=new NativeFunction(f,"pointer",["pointer","pointer"],ne),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(f){let _=new NativeFunction(f,"void",["pointer"],ne);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(f){let _=new NativeFunction(f,"void",["pointer","pointer","pointer"],ne);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(f){let _=new NativeFunction(f,"void",["pointer","pointer","pointer","bool","int","pointer"],ne);this["art::gc::Heap::GetInstances"]=function(h,m,y,E,C){_(h,m,y,0,E,C)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(f){this["art::StackVisitor::DescribeLocation"]=tn(f,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(f){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Bl(f)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(f){this["art::mirror::Class::GetDescriptor"]=f},_ZN3art6mirror5Class11GetLocationEv:function(f){this["art::mirror::Class::GetLocation"]=tn(f,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(f){this["art::ArtMethod::PrettyMethod"]=tn(f,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(f){this["art::ArtMethod::PrettyMethodNullSafe"]=tn(f,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(f){this["art::mirror::Object::Clone"]=new NativeFunction(f,"pointer",["pointer","pointer"],ne)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(f){let _=new NativeFunction(f,"pointer",["pointer","pointer","pointer"],ne);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(f){let _=new NativeFunction(f,"pointer",["pointer","pointer","uint"],ne);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(f){let _=new NativeFunction(f,"void",["pointer"],ne);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(f){this.isJdwpStarted=()=>!f.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(f){this.isDebuggerActive=()=>!!f.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(f){this.gDvmJni=f},gDvm:function(f){this.gDvm=f}}},{functions:s={},variables:c={},optionals:a=new Set}=i,l=[];for(let[f,_]of Object.entries(s)){let h=o.find(f);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],ne):a.has(f)||l.push(f)}for(let[f,_]of Object.entries(c)){let h=o.find(f);h!==null?_.call(o,h):a.has(f)||l.push(f)}if(l.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+l.join(", "));let d=Memory.alloc(S),u=Memory.alloc(mc);if(Le("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,u)),u.readInt()===0)return null;if(o.vm=d.readPointer(),r){let f=de(),_;f>=27?_=33554432:f>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(S).readPointer();o.artRuntime=h;let m=Wo(o),y=m.offset,E=y.instrumentation;o.artInstrumentation=E!==null?h.add(E):null,yr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let M=h.add(y.classLinker).readPointer(),N=Ml(h,m).offset,O=M.add(N.quickResolutionTrampoline).readPointer(),x=M.add(N.quickImtConflictTrampoline).readPointer(),T=M.add(N.quickGenericJniTrampoline).readPointer(),I=M.add(N.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:M,quickResolutionTrampoline:O,quickImtConflictTrampoline:x,quickGenericJniTrampoline:T,quickToInterpreterBridgeTrampoline:I};let v=new We(o);o.artQuickGenericJniTrampoline=nr(T,v),o.artQuickToInterpreterBridge=nr(I,v),o.artQuickResolutionTrampoline=nr(O,v),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Id(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=wd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),me=Jl(o,v),Md(o);let R=null;Object.defineProperty(o,"jvmti",{get(){return R===null&&(R=[ll(v,this.artRuntime)]),R[0]}})}let p=e.enumerateImports().filter(f=>f.name.indexOf("_Z")===0).reduce((f,_)=>(f[_.name]=_.address,f),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],ne),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],ne),Ko=r?pr:hr,o}function ll(t,e){let n=null;return t.perform(()=>{let r=W().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(S);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let c=Wt.v1_2|1073741824,a=t.tryGetEnvHandle(c);if(a===null)return;n=new Xe(a,t);let l=Memory.alloc(8);l.writeU64(qt.canTagObjects),n.addCapabilities(l)!==0&&(n=null)}),n}function dl(t,e){W().flavor==="art"&&t.getClassName(e)}function ul(t){return{offset:S===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function fl(t){let e=t.vm,n=t.artRuntime,r=S===4?200:384,o=r+100*S,i=de(),s=qo(),{isApiLevel34OrApexEquivalent:c}=t,a=null;for(let d=r;d!==o;d+=S)if(n.add(d).readPointer().equals(e)){let p,f=null;i>=33||s==="Tiramisu"||c?(p=[d-4*S],f=d-S):i>=30||s==="R"?(p=[d-3*S,d-4*S],f=d-S):i>=29?p=[d-2*S]:i>=27?p=[d-Rt-3*S]:p=[d-Rt-2*S];for(let _ of p){let h=_-S,m=h-S,y;c?y=m-9*S:i>=24?y=m-8*S:i>=23?y=m-7*S:y=m-4*S;let E={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:f}};if(Yo(n,E)!==null){a=E;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let l=yr()>=36e7;return a.offset.instrumentation=l?yl(t):hl(t),a.offset.jniIdsIndirection=wl(t),a}var pl={ia32:Po,x64:Po,arm:_l,arm64:ml};function hl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:et(e,pl[Process.arch],{limit:30})}function Po(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function _l(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function ml(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var gl={ia32:Fo,x64:Fo,arm:bl,arm64:El};function yl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:et(e,gl[Process.arch],{limit:30})}function Fo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function bl(t){return null}function El(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Il={ia32:Do,x64:Do,arm:Sl,arm64:Ll};function wl(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=et(e,Il[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Do(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Sl(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Ll(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Cl(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${S}-${de()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Ml(t,e){let n=Yo(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Yo(t,e){if(Xn!==null)return Xn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=S===4?100:200,c=s+100*S,a=de(),l=null;for(let d=s;d!==c;d+=S)if(o.add(d).readPointer().equals(i)){let p;a>=30||qo()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let f=d+p*S,_;a>=23?_=f-2*S:_=f-3*S,l={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:f-S,quickGenericJniTrampoline:f,quickToInterpreterBridgeTrampoline:f+S}};break}return l!==null&&(Xn=l),l}function Er(t){let n=null;return t.perform(r=>{let o=un(t),i=Pe(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},c={artArrayLengthSize:S,artArrayEntrySize:i.size,artArrayMax:100},a=(p,f,_)=>{let h=p.add(f).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},l=(p,f,_,h)=>{try{let m=a(p,f,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let E=0;E!==y;E++)if(m.data.add(E*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),u=r.newGlobalRef(d);try{let p;Ue(t,r,T=>{p=W()["art::JavaVMExt::DecodeGlobal"](t,T,u)});let f=Bo(r.getFieldId(u,"name","Ljava/lang/String;")),_=Bo(r.getStaticFieldId(u,"MAX_PRIORITY","I")),h=-1,m=-1;for(let T=0;T!==256;T+=4)h===-1&&l(p,T,_,s)&&(h=T),m===-1&&l(p,T,f,s)&&(m=T);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,E=m,C=-1,M=Ar(r.getMethodId(u,"getName","()Ljava/lang/String;"));for(let T=0;T!==256;T+=4)C===-1&&l(p,T,M,c)&&(C=T);if(C===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let N=-1,x=a(p,C,c.artArrayLengthSize).length;for(let T=C;T!==256;T+=4)if(p.add(T).readU16()===x){N=T;break}if(N===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:E,methods:C,sfields:y,copiedMethodsOffset:N}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(u)}}),n}function Al(t){let e=W(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Ar(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),c=s.base,a=c.add(s.size),l=de(),d=l<=21?8:S,u=Ic|wc|Sc|nn,p=~(Ho|Tc|vc)>>>0,f=null,_=null,h=2;for(let E=0;E!==64&&h!==0;E+=4){let C=i.add(E);if(f===null){let M=C.readPointer();M.compare(c)>=0&&M.compare(a)<0&&(f=E,h--)}_===null&&(C.readU32()&p)===u&&(_=E,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=f+d;n={size:l<=21?m+32:m+S,offset:{jniCode:f,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=f-d)}),n}function un(t){let e=de();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function vl(t){let e=de(),n;return t.perform(r=>{let o=fn(r),i=r.handle,s=null,c=null,a=null,l=null,d=null,u=null;for(let p=144;p!==256;p+=S)if(o.add(p).readPointer().equals(i)){c=p-6*S,d=p-4*S,u=p+2*S,e<=22&&(c-=S,s=c-S-9*8-3*4,a=p+6*S,d-=S,u-=S),l=p+9*S,e<=22&&(l+=2*S+4,S===8&&(l+=4)),e>=23&&(l+=S);break}if(l===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:c,throwLocation:a,topHandleScope:l,managedStack:d,self:u}}}),n}function Tl(){return de()>=23?{offset:{topQuickFrame:0,link:S}}:{offset:{topQuickFrame:2*S,link:0}}}var xl={ia32:Uo,x64:Uo,arm:Nl,arm64:kl};function nr(t,e){let n;return e.perform(r=>{let o=fn(r),i=xl[Process.arch],s=Instruction.parse(t),c=i(s);c!==null?n=o.add(c).readPointer():n=t}),n}function Uo(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function Nl(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function kl(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function fn(t){return t.handle.add(S).readPointer()}function Rl(){return Ir("ro.build.version.release")}function Ol(){return Ir("ro.build.version.codename")}function jl(){return parseInt(Ir("ro.build.version.sdk"),10)}function Pl(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let c=i[10];s.includes("@")?n.set(c,s.split("@")[1]):e=c}let r=n.get(e);return r!==void 0?parseInt(r):Vo()}catch{return Vo()}}function Vo(){return de()*1e7}var rr=null,Fl=92;function Ir(t){rr===null&&(rr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ne));let e=Memory.alloc(Fl);return rr(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ue(t,e,n){let r=ol(t,e),o=fn(e).toString();if(xt[o]=n,r(e.handle),xt[o]!==void 0)throw delete xt[o],new Error("Unable to perform state transition; please file a bug")}function Dl(t,e){let n=new NativeCallback(Ul,"void",["pointer"]);return ti(t,e,n)}function Ul(t){let e=t.toString(),n=xt[e];delete xt[e],n(t)}function wr(t){let e=W(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var cr=class{constructor(e){let n=Memory.alloc(4*S),r=n.add(S);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*S).writePointer(o),this.handle=n,this._onVisit=o}};function Sr(t){return W()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new cr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var lr=class{constructor(e){let n=Memory.alloc(4*S),r=n.add(S);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*S).writePointer(o),this.handle=n,this._onVisit=o}};function Lr(t){return new lr(t)}var Vl={"include-inlined-frames":0,"skip-inlined-frames":1},dr=class{constructor(e,n,r,o=0,i=!0){let s=W(),c=512,a=3*S,l=Memory.alloc(c+a);s["art::StackVisitor::StackVisitor"](l,e,n,Vl[r],o,i?1:0);let d=l.add(c);l.writePointer(d);let u=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*S).writePointer(u),this.handle=l,this._onVisitFrame=u;let p=l.add(S===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(S),this._curQuickFramePc=p.add(2*S),this._curOatQuickMethodHeader=p.add(3*S),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){W()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new on(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new cn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},on=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new cn;return W()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Bl(t){return function(e){let n=Memory.alloc(12);return il(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function zl(t){let e=NULL;switch(Process.arch){case"ia32":e=bt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=bt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=bt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=bt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ne)}var $l={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},ur={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function bt(t,e){er===null&&(er=Memory.alloc(Process.pageSize));let n=er.add(Ro),r=Process.arch,o=ur[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Ro+=t,r==="arm"?n.or(1):n}function Gl(t,e){Hl(e),Ql(e)}function Jl(t,e){let n=Et(e).offset,r=rl().offset,o=`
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
`,i=8,s=S,c=S,a=S,d=Memory.alloc(i+s+c+a),u=d.add(i),p=u.add(s),f=p.add(c),_=t.find(S===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:u,replacements:p,last_seen_art_method:f,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Hl(t){jo||(jo=!0,Zl(t),Wl(),ql(),Kl())}function Zl(t){let e=W();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new an(r);o.activate(t),Qo.push(o)})}function Wl(){let t=W(),e=de(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,me.hooks.Interpreter.doCall)}function ql(){let t=W(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Pe(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){me.replacedMethods.synchronize(i,r,o)}})}function Kl(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=W(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:c,artQuickToInterpreterBridge:a}=e,l=Pe(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){me.replacedMethods.synchronize(l,c,a)});return}}function Ql(t){if(Oo)return;if(Oo=!0,!Xl()){let{getOatQuickMethodHeaderImpl:i}=me;if(i===null)return;try{Interceptor.replace(i,me.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=de(),n=null,r=W();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,me.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,me.hooks.Gc.runFlip)}var Yl={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:or},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:or},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:or}],instrument:td},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:ir},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:ir},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:ir}],instrument:nd}};function or({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,c=Instruction.parse(n.next.add(2)),a=ptr(c.operands[0].value),l=c.address.add(c.size),d,u;return c.mnemonic==="beq"?(d=l,u=a):(d=a,u=l),et(d.or(1),p,{limit:3});function p(f){let{mnemonic:_}=f;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=f.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:u}}:null}}function ir({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),c=ptr(s.operands[0].value),a=t.add(12),l,d;return s.mnemonic==="b.eq"?(l=a,d=c):(l=c,d=a),et(l,u,{limit:3});function u(p){if(p.mnemonic!=="ldr")return null;let{base:f,disp:_}=p.operands[1].value;return f===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:c,whenRegularMethod:l,whenRuntimeMethod:d}}:null}}function Xl(){if(de()<31)return!1;let t=Yl[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=ed})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of W().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:c}of e){let a=Memory.scanSync(r,o,i).map(({address:l,size:d})=>({address:l.sub(s),size:d+s})).filter(l=>{let d=c(l);return d===null?!1:(l.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function ed(){return{}}var sn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function td({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,c=>{let a=new ThumbWriter(c,{pc:i}),l=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let u=["r0","r1","r2","r3"];a.putPushRegs(u),a.putCallAddressWithArguments(me.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(u);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let f=l.input.address.equals(o.whenRegularMethod);for(a.putLabel(f?"regular_method":"runtime_or_replacement_method"),l.writeOne();s<10;){let _=l.readOne();if(_===0){s=10;break}s=_}l.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(f?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),br.push(new sn(t,s,i)),Memory.patchCode(t,s,c=>{let a=new ThumbWriter(c,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function nd({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,c=>{let a=new Arm64Writer(c,{pc:s}),l=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],u=d.length;for(let _=0;_!==u;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(me.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=u-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let p=l.input,f=p.address.equals(i.whenRegularMethod);a.putLabel(f?"regular_method":"runtime_or_replacement_method"),l.writeOne(),a.putBranchAddress(p.next),a.putLabel(f?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),br.push(new sn(t,e,s)),Memory.patchCode(t,e,c=>{let a=new Arm64Writer(c,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function rd(t){return new Ko(t)}function od(t){return me.replacedMethods.translate(t)}function Cr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Nt===null&&(Nt=id(t,r)),Nt.backtrace(r,n)}function id(t,e){let n=W(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:me.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ne),s=new NativeFunction(o._destroy,"void",["pointer"],ne),c={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],c),l=new NativeFunction(o._get_frames,"pointer",["pointer"],c),d=ti(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,f)=>{let _=i(p,f),h=new fr(_);return Script.bindWeak(h,u.bind(null,_)),h};function u(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(l(p).readUtf8String()),o}var fr=class{constructor(e){this.handle=e}get id(){return Nt.getId(this.handle)}get frames(){return Nt.getFrames(this.handle)}};function Mr(){rn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),rn.clear();for(let t of Qo.splice(0))t.deactivate();for(let t of br.splice(0))t.revert()}function Ar(t){return Xo(t,"art::jni::JniIdManager::DecodeMethodId")}function Bo(t){return Xo(t,"art::jni::JniIdManager::DecodeFieldId")}function Xo(t,e){let n=W(),r=Wo(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==Nc){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var sd={ia32:ad,x64:cd,arm:ld,arm64:dd};function ad(t,e,n,r,o){let i=Et(o).offset,s=Pe(o).offset,c;return Memory.patchCode(t,128,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),u=[15,174,4,36],p=[15,174,12,36];l.putPushax(),l.putMovRegReg("ebp","esp"),l.putAndRegU32("esp",4294967280),l.putSubRegImm("esp",512),l.putBytes(u),l.putMovRegFsU32Ptr("ebx",i.self),l.putCallAddressWithAlignedArguments(me.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),l.putTestRegReg("eax","eax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("ebp",7*4,"eax"),l.putLabel("restore_registers"),l.putBytes(p),l.putMovRegReg("esp","ebp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("eax",s.quickCode),l.flush()}),c}function cd(t,e,n,r,o){let i=Et(o).offset,s=Pe(o).offset,c;return Memory.patchCode(t,256,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),u=[15,174,4,36],p=[15,174,12,36];l.putPushax(),l.putMovRegReg("rbp","rsp"),l.putAndRegU32("rsp",4294967280),l.putSubRegImm("rsp",512),l.putBytes(u),l.putMovRegGsU32Ptr("rbx",i.self),l.putCallAddressWithAlignedArguments(me.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),l.putTestRegReg("rax","rax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("rbp",8*8,"rax"),l.putLabel("restore_registers"),l.putBytes(p),l.putMovRegReg("rsp","rbp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("rdi",s.quickCode),l.flush()}),c}function ld(t,e,n,r,o){let i=Pe(o).offset,s=e.and(gr),c;return Memory.patchCode(t,128,a=>{let l=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,l),u=[45,237,16,10],p=[189,236,16,10];l.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),l.putBytes(u),l.putSubRegRegImm("sp","sp",8),l.putStrRegRegOffset("r0","sp",0),l.putCallAddressWithArguments(me.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),l.putCmpRegImm("r0",0),l.putBCondLabel("eq","restore_registers"),l.putStrRegRegOffset("r0","sp",0),l.putLabel("restore_registers"),l.putLdrRegRegOffset("r0","sp",0),l.putAddRegRegImm("sp","sp",8),l.putBytes(p),l.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),l.putBCondLabel("ne","invoke_replacement");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putLdrRegAddress("pc",e.add(c)),l.putLabel("invoke_replacement"),l.putLdrRegRegOffset("pc","r0",i.quickCode),l.flush()}),c}function dd(t,e,n,{availableScratchRegs:r},o){let i=Pe(o).offset,s;return Memory.patchCode(t,256,c=>{let a=new Arm64Writer(c,{pc:t}),l=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(me.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=l.readOne();while(s<n&&!l.eoi);if(l.writeAll(),!l.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var ud={ia32:zo,x64:zo,arm:fd,arm64:pd};function zo(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function fd(t,e,n){let r=t.and(gr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function pd(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var hd={ia32:5,x64:16,arm:8,arm64:16},an=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(gr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=ur[Process.arch],o=$l[Process.arch],{quickCodeAddress:i}=this,s=new r(i),c=new o(i,s),a;if(Process.arch==="arm64"){let l=new Set(["x16","x17"]);do{let d=c.readOne(),u=new Set(l),{read:p,written:f}=c.input.regsAccessed;for(let _ of[p,f])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,u.delete(m)}if(u.size===0)break;a=d,l=u}while(a<e&&!c.eoi);n.availableScratchRegs=l}else do a=c.readOne();while(a<e&&!c.eoi);return a>=e}_allocateTrampoline(){Xt===null&&(Xt=On(S===4?128:256));let e=hd[Process.arch],n,r,o=1,i={};if(S===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=kc):Process.arch==="arm64"&&(n=8,s=Rc,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=Xt.allocateSlice(r,o),i}_destroyTrampoline(){Xt.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=sd[Process.arch],c=s(r,o,i,n,e);this.overwrittenPrologueLength=c,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,c);let a=ud[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=ur[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function _d(t){let e=W(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var pr=class{constructor(e){let n=Ar(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:c}=i;this.originalMethod=$o(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&xc)!==0&&md()){let f=this.originalMethod.jniCode;this.hookedMethodId=f.add(2*S).readPointer(),this.originalMethod=$o(this.hookedMethodId,o)}let{hookedMethodId:l}=this,d=yd(l,o);this.replacementMethodId=d,en(d,{jniCode:e,accessFlags:(a&~(Cc|Lc|xo)|nn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let u=Ho|Ac|xo;(a&nn)===0&&(u|=Mc),en(l,{accessFlags:(a&~u|s)>>>0},o);let p=this.originalMethod.quickCode;if(c!==null&&p.equals(c)&&en(l,{quickCode:i.artQuickToInterpreterBridge},o),!_d(p)){let f=new an(p);f.activate(o),this.interceptor=f}me.replacedMethods.set(l,d),Gl(l,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;en(n,this.originalMethod,e),me.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function md(){return de()<28}function $o(t,e){let r=Pe(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let c=t.add(s),a=i==="accessFlags"?gc:yc;return o[i]=a.call(c),o},{})}function en(t,e,n){let o=Pe(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let c=t.add(s);(i==="accessFlags"?bc:Ec).call(c,e[i])})}var hr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Qn);let c=r.reduce((p,f)=>p+f.size,0);n&&c++;let a=(s.add(No).readU32()|nn)>>>0,l=c,d=0,u=c;s.add(No).writeU32(a),s.add(Uc).writeU16(l),s.add(Vc).writeU16(d),s.add(Bc).writeU16(u),s.add($c).writeU32(gd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Qn)}resolveTarget(e,n,r,o){let i=r.handle.add(Zo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let c;n?c=s.add(Fc).readPointer():c=s;let a=c.toString(16),l=rn.get(a);if(l===void 0){let p=c.add(Pc),f=c.add(jc),_=p.readPointer(),h=f.readS32(),m=h*S,y=Memory.alloc(2*m);Memory.copy(y,_,m),p.writePointer(y),l={classObject:c,vtablePtr:p,vtableCountPtr:f,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},rn.set(a,l)}let d=this.methodId.toString(16),u=l.targetMethods.get(d);if(u===void 0){u=Memory.dup(this.originalMethod,Qn);let p=l.shadowVtableCount++;l.shadowVtable.add(p*S).writePointer(u),u.add(Dc).writeU16(p),l.vtableCountPtr.writeS32(l.shadowVtableCount),l.targetMethods.set(d,u)}return u}};function gd(t){if(Process.arch!=="ia32")return ko;let e=t.add(zc).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return ko;let n;switch(e[0]){case"V":n=Gc;break;case"F":n=Jc;break;case"D":n=Hc;break;case"J":n=Zc;break;case"Z":case"B":n=Qc;break;case"C":n=Kc;break;case"S":n=qc;break;default:n=Wc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Yc|r}function yd(t,e){let n=W();if(de()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Pe(e).size)}function vr(t,e,n){ei(t,e,ar,n)}function Tr(t,e){ei(t,e,sr)}function xr(t,e){let n=W();if(de()<26)throw new Error("This API is only available on Android >= 8.0");Ue(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function ei(t,e,n,r){let o=W();if(de()<24)throw new Error("This API is only available on Android >= 7.0");Ue(t,e,i=>{if(de()<30){if(!o.isJdwpStarted()){let c=bd(o);al.push(c)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+S);switch(s.writeU32(n),n){case sr:break;case ar:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let c=o["art::Instrumentation::EnableDeoptimization"];switch(c!==void 0&&(s.add(nl().offset.deoptimizationEnabled).readU8()||c(s)),n){case sr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case ar:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var _r=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Go(),i=Go();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(c){let a=c[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(c){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function bd(t){let e=new _r;t["art::Dbg::SetJdwpAllowed"](1);let n=Ed();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Ed(){let t=de()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Rt+2,c=Memory.alloc(s);return c.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Rt).writeU16(i),c}function Go(){tr===null&&(tr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(tr(el,tl,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Id(t){let e=ul().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],c=0;return function(a,l,d){i(n,l);try{return o(r,c,d)}finally{s(n,l)}}}function wd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Sd={ia32:Jo,x64:Jo,arm:Ld,arm64:Cd};function ti(t,e,n){let r=W(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(dn).readPointer();let c,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?c=a:c=o.add(Oc).readPointer();let l=Sd[Process.arch];if(l===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,u=Et(t).offset,p=u.exception,f=new Set,_=u.isExceptionReportedToInstrumentation;_!==null&&f.add(_);let h=u.throwLocation;h!==null&&(f.add(h),f.add(h+S),f.add(h+2*S));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,E=>{d=l(E,y,i,c,p,f,n)}),d._code=y,d._callback=n,d}function Jo(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let h=l.shift();if(Object.values(c).some(({begin:N,end:O})=>h.compare(N)>=0&&h.compare(O)<0))continue;let y=h.toString(),E={begin:h},C=null,M=!1;do{if(h.equals(r)){M=!0;break}let N=Instruction.parse(h);C=N;let O=c[N.address.toString()];if(O!==void 0){delete c[O.begin.toString()],c[y]=O,O.begin=E.begin,E=null;break}let x=null;switch(N.mnemonic){case"jmp":x=ptr(N.operands[0].value),M=!0;break;case"je":case"jg":case"jle":case"jne":case"js":x=ptr(N.operands[0].value);break;case"ret":M=!0;break}x!==null&&(a.add(x.toString()),l.push(x),l.sort((T,I)=>T.compare(I))),h=N.next}while(!M);E!==null&&(E.end=C.address.add(C.size),c[y]=E)}let d=Object.keys(c).map(h=>c[h]);d.sort((h,m)=>h.begin.compare(m.begin));let u=c[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let p=new X86Writer(t,{pc:e}),f=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,p),E;for(;(E=y.readOne())!==0;){let C=y.input,{mnemonic:M}=C,N=C.address.toString();a.has(N)&&p.putLabel(N);let O=!0;switch(M){case"jmp":p.putJmpNearLabel(Ne(C.operands[0])),O=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(M,Ne(C.operands[0]),"no-hint"),O=!1;break;case"mov":{let[x,T]=C.operands;if(x.type==="mem"&&T.type==="imm"){let I=x.value,v=I.disp;if(v===o&&T.value.valueOf()===0){if(_=I.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),S===4)p.putAndRegU32("esp",4294967280);else{let R=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(R,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",R)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),f=!0,O=!1}else i.has(v)&&I.base===_&&(O=!1)}break}case"call":{let x=C.operands[0];x.type==="mem"&&x.value.disp===dn&&(S===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),f=!0,O=!1);break}}if(O?y.writeAll():y.skipOne(),E===m)break}y.dispose()}),p.dispose(),f||Nr(),new NativeFunction(e,"void",["pointer"],ne)}function Ld(t,e,n,r,o,i,s){let c={},a=new Set,l=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(c).some(({begin:v,end:R})=>y.compare(v)>=0&&y.compare(R)<0))continue;let C=y.and(l),M=C.toString(),N=y.and(1),O={begin:C},x=null,T=!1,I=0;do{if(y.equals(r)){T=!0;break}let v=Instruction.parse(y),{mnemonic:R}=v;x=v;let P=y.and(l).toString(),D=c[P];if(D!==void 0){delete c[D.begin.toString()],c[M]=D,D.begin=O.begin,O=null;break}let V=I===0,F=null;switch(R){case"b":F=ptr(v.operands[0].value),T=V;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":F=ptr(v.operands[0].value);break;case"cbz":case"cbnz":F=ptr(v.operands[1].value);break;case"pop.w":V&&(T=v.operands.filter(B=>B.value==="pc").length===1);break}switch(R){case"it":I=1;break;case"itt":I=2;break;case"ittt":I=3;break;case"itttt":I=4;break;default:I>0&&I--;break}F!==null&&(a.add(F.toString()),d.push(F.or(N)),d.sort((B,te)=>B.compare(te))),y=v.next}while(!T);O!==null&&(O.end=x.address.add(x.size),c[M]=O)}let u=Object.keys(c).map(y=>c[y]);u.sort((y,E)=>y.begin.compare(E.begin));let p=c[n.and(l).toString()];u.splice(u.indexOf(p),1),u.unshift(p);let f=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return u.forEach(y=>{let E=new ThumbRelocator(y.begin,f),C=y.begin,M=y.end,N=0;do{if(E.readOne()===0)throw new Error("Unexpected end of block");let x=E.input;C=x.address,N=x.size;let{mnemonic:T}=x,I=C.toString();a.has(I)&&f.putLabel(I);let v=!0;switch(T){case"b":f.putBLabel(Ne(x.operands[0])),v=!1;break;case"beq.w":f.putBCondLabelWide("eq",Ne(x.operands[0])),v=!1;break;case"bne.w":f.putBCondLabelWide("ne",Ne(x.operands[0])),v=!1;break;case"beq":case"bne":case"bgt":f.putBCondLabelWide(T.substr(1),Ne(x.operands[0])),v=!1;break;case"cbz":{let R=x.operands;f.putCbzRegLabel(R[0].value,Ne(R[1])),v=!1;break}case"cbnz":{let R=x.operands;f.putCbnzRegLabel(R[0].value,Ne(R[1])),v=!1;break}case"str":case"str.w":{let R=x.operands[1].value,L=R.disp;if(L===o){h=R.base;let P=h!=="r4"?"r4":"r5",D=["r0","r1","r2","r3",P,"r9","r12","lr"];f.putPushRegs(D),f.putMrsRegReg(P,"apsr-nzcvq"),f.putCallAddressWithArguments(s,[h]),f.putMsrRegReg("apsr-nzcvq",P),f.putPopRegs(D),_=!0,v=!1}else i.has(L)&&R.base===h&&(v=!1);break}case"ldr":{let[R,L]=x.operands;if(L.type==="mem"){let P=L.value;P.base[0]==="r"&&P.disp===dn&&(m=R.value)}break}case"blx":x.operands[0].value===m&&(f.putLdrRegRegOffset("r0","r0",4),f.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,v=!1);break}v?E.writeAll():E.skipOne()}while(!C.add(N).equals(M));E.dispose()}),f.dispose(),_||Nr(),new NativeFunction(e.or(1),"void",["pointer"],ne)}function Cd(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let y=l.shift();if(Object.values(c).some(({begin:x,end:T})=>y.compare(x)>=0&&y.compare(T)<0))continue;let C=y.toString(),M={begin:y},N=null,O=!1;do{if(y.equals(r)){O=!0;break}let x;try{x=Instruction.parse(y)}catch(v){if(y.readU32()===0){O=!0;break}else throw v}N=x;let T=c[x.address.toString()];if(T!==void 0){delete c[T.begin.toString()],c[C]=T,T.begin=M.begin,M=null;break}let I=null;switch(x.mnemonic){case"b":I=ptr(x.operands[0].value),O=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":I=ptr(x.operands[0].value);break;case"cbz":case"cbnz":I=ptr(x.operands[1].value);break;case"tbz":case"tbnz":I=ptr(x.operands[2].value);break;case"ret":O=!0;break}I!==null&&(a.add(I.toString()),l.push(I),l.sort((v,R)=>v.compare(R))),y=x.next}while(!O);M!==null&&(M.end=N.address.add(N.size),c[C]=M)}let d=Object.keys(c).map(y=>c[y]);d.sort((y,E)=>y.begin.compare(E.begin));let u=c[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let f=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let E=y.end.sub(y.begin).toInt32(),C=new Arm64Relocator(y.begin,p),M;for(;(M=C.readOne())!==0;){let N=C.input,{mnemonic:O}=N,x=N.address.toString();a.has(x)&&p.putLabel(x);let T=!0;switch(O){case"b":p.putBLabel(Ne(N.operands[0])),T=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(O.substr(2),Ne(N.operands[0])),T=!1;break;case"cbz":{let I=N.operands;p.putCbzRegLabel(I[0].value,Ne(I[1])),T=!1;break}case"cbnz":{let I=N.operands;p.putCbnzRegLabel(I[0].value,Ne(I[1])),T=!1;break}case"tbz":{let I=N.operands;p.putTbzRegImmLabel(I[0].value,I[1].value.valueOf(),Ne(I[2])),T=!1;break}case"tbnz":{let I=N.operands;p.putTbnzRegImmLabel(I[0].value,I[1].value.valueOf(),Ne(I[2])),T=!1;break}case"str":{let I=N.operands,v=I[0].value,R=I[1].value,L=R.disp;v==="xzr"&&L===o?(h=R.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(f),p.putPopRegReg("x0","lr"),_=!0,T=!1):i.has(L)&&R.base===h&&(T=!1);break}case"ldr":{let I=N.operands,v=I[1].value;v.base[0]==="x"&&v.disp===dn&&(m=I[0].value);break}case"blr":N.operands[0].value===m&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,T=!1);break}if(T?C.writeAll():C.skipOne(),M===E)break}C.dispose()}),p.dispose(),_||Nr(),new NativeFunction(e,"void",["pointer"],ne)}function Nr(){throw new Error("Unable to parse ART internals; please file a bug")}function Md(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,me.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ne(t){return ptr(t.value).toString()}function Ad(t,e){return new NativeFunction(t,"pointer",e,ne)}function vd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ne);return function(){let r=Memory.alloc(S);return n(r,...arguments),r.readPointer()}}function tn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=bt(64,s=>{let c=1+e.length,a=c*4;s.putSubRegImm("esp",a);for(let l=0;l!==c;l++){let d=l*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=bt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((c,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ne),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ne);return r.impl=t,r}}}var cn=class{constructor(){this.handle=Memory.alloc(Rt)}dispose(){let[e,n]=this._getData();n||W().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*S).readPointer(),n]}},mr=class{$delete(){this.dispose(),W().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(S),this._storage=e.add(2*S),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){W().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Ot=class t extends mr{static $new(){let e=new t(W().$new(Xc));return e.init(),e}constructor(e){super(e,S)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(S);return e}},Td=0,ni=S,ri=ni+4,xd=-1,ln=class t{$delete(){this.dispose(),W().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Td),this._numberOfReferences=e.add(ni)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},oi=Od(ri),ii=oi+S,Nd=ii+S,jt=class t extends ln{static $new(e,n){let r=new t(W().$new(Nd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(oi),this._currentScope=e.add(ii);let o=(64-S-4-4)/4;this._scopeLayout=kt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(Et(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),xd),this.self=e,this.currentScope=kt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new kt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},kt=class t extends ln{static $new(e){let n=new t(W().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=ri,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},kd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,c=s+4,a=c+4;return Memory.patchCode(r,a,function(l){i.forEach((d,u)=>{l.add(u*2).writeU16(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,c=s+4,a=c+8;return Memory.patchCode(r,a,function(l){i.forEach((d,u)=>{l.add(u*4).writeU32(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r}};function kr(t,e){return(kd[Process.arch]||Rd)(t,e)}function Rd(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Od(t){let e=t%S;return e!==0?t+S-e:t}var jd=4,{pointerSize:J}=Process,Pd=256,Fd=65536,Dd=131072,Ud=33554432,Vd=67108864,Bd=134217728,dt={exceptions:"propagate"},li=Ie(eu),zd=Ie(nu),$d=Ie(Qd),Rr=null,Or=!1,hn=new Map,Ft=new Map;function qe(){return Rr===null&&(Rr=Gd()),Rr}function Gd(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let l=new NativeFunction(a,"void",["pointer"],dt);this["Method::clear_code"]=function(d){l(d)}},_ZN6Method10clear_codeEb:function(a){let l=new NativeFunction(a,"void",["pointer","int"],dt),d=0;this["Method::clear_code"]=function(u){l(u,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer"],dt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,p){l(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer","pointer"],dt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,p){l(d,u,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],dt)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let l=a.module,d=a.functions||{},u=a.variables||{},p=new Set(a.optionals||[]),f=l.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=l.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},f);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],dt)}else p.has(h)||o.push(h)}),Object.keys(u).forEach(function(h){let m=_[h];m!==void 0?u[h].call(n,m.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(J),s=Memory.alloc(jd);if(Le("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let c=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[l,d,u]]of Object.entries(c)){let p=Module.findGlobalExportByName(l);if(p===null&&(p=DebugSymbol.fromName(l).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${l}'`);n[a]=new NativeFunction(p,d,u,dt)}return n.jvmti=Jd(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Zd(n)),n}function Jd(t){let e=new We(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Wt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Xe(r,e);let o=Memory.alloc(8);o.writeU64(qt.canTagObjects);let i=n.addCapabilities(o);Le("getEnvJvmti::AddCapabilities",i)}),n}var Hd={x64:Wd};function Zd(t){let e=null,n=Hd[Process.arch];if(n!==void 0){let o=new We(t).perform(i=>i.handle.readPointer().add(6*J).readPointer());e=et(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Wd(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function di(t,e){}var jr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,c=Ft.get(s);c!==void 0&&(Ft.delete(s),this.method=c.method,this.originalMethod=c.originalMethod,this.newMethod=c.newMethod,this.resolved=c.resolved),this.impl=e,hn.set(s,this),si(o)}revert(e){let{key:n}=this;hn.delete(n),Ft.set(n,this),si(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:c}=this;if(i!==null)return i;if(s===null)return c;s.oldMethod.vtableIndexPtr.writeS32(-2);let l=Memory.alloc(J);return l.writePointer(this.method),this.resolved=l,l}};function si(t){Or||(Or=!0,Script.nextTick(qd,t))}function qd(t){let e=new Map(hn),n=new Map(Ft);hn.clear(),Ft.clear(),Or=!1,t.perform(r=>{let o=qe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;ui(()=>{e.forEach(c=>{let{method:a,originalMethod:l,impl:d,methodId:u,newMethod:p}=c;l===null?(c.originalMethod=pi(a),c.newMethod=Yd(a,d,i),ai(c.newMethod,u,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(c=>{let{originalMethod:a,methodId:l,newMethod:d}=c;if(a!==null){Xd(a);let u=a.oldMethod;u.oldMethod=d,ai(u,l,i),s=!0}})}),s&&Kd(r.handle)})}function Kd(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:c}=qe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),l=a+2;for(;l>a;)e.writeS32(1),c(t,NULL,50),i()||ui(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function ui(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:c,epilogueOffset:a}=$d(),l=Memory.dup(o,i),d=Memory.alloc(J*25);d.writePointer(l);let u=new NativeCallback(t,"void",["pointer"]);l.add(s).writePointer(u);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),l.add(c).writePointer(p));let f=null;n!==void 0&&(f=new NativeCallback(n,"void",["pointer"]),l.add(a).writePointer(f)),r(d)}function Qd(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:c,"VMThread::execute":a}=qe(),l=t.add(2*J),d=15*J,u=Memory.dup(l,d),p=new NativeCallback(()=>{},"void",["pointer"]),f,_,h;for(let m=0;m!==d;m+=J){let y=u.add(m),E=y.readPointer();o!==void 0&&E.equals(o)||s!==void 0&&E.equals(s)||c!==void 0&&E.equals(c)?y.writePointer(p):E.equals(e)?f=m:E.equals(n)?(_=m,y.writePointer(i)):E.equals(r)&&(h=m,y.writePointer(p))}return{execute:a,emptyCallback:p,vtable:u,vtableSize:d,doItOffset:f,prologueOffset:_,epilogueOffset:h}}function fi(t){return new jr(t)}function ai(t,e,n){let{method:r,oldMethod:o}=t,i=qe();t.methodsArray.add(t.methodIndex*J).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*J).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Fd|Dd)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let c=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];c!==void 0?(c(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let l=Memory.alloc(1);l.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,l);let d=Memory.alloc(3*J),u=Memory.alloc(J);u.writePointer(i.doKlass),d.writePointer(u),d.add(J).writePointer(n),d.add(2*J).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(l);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,l)}}let f=i["ClassLoaderDataGraph::clean_deallocate_lists"];f!==void 0&&f(0)}function Yd(t,e,n){let r=qe(),o=pi(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Pd|Ud|Vd|Bd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*J);s.writePointer(o.method),s.add(J).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function pi(t){let e=li(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*J,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=ci(i,o,r),c=ci(t,n,r);return s.oldMethod=c,s}function ci(t,e,n){let r=qe(),o=li(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),c=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),l=a.readU32(),d=o.getAdapterPointer(t,e),u=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),f=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=f.add(o.constantPool.instanceKlassOffset).readPointer(),m=f.add(o.constantPool.cacheOffset).readPointer(),y=zd(),E=h.add(y.methodsOffset).readPointer(),C=E.readS32(),M=E.add(J),N=e.add(o.constMethod.methodIdnumOffset).readU16(),O=t.add(o.method.vtableIndexOffset),x=O.readS32(),T=h.add(y.vtableOffset),I=h.add(y.oopMapCacheOffset).readPointer(),v=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:c,stackmapPtr:_,instanceKlass:h,methodsArray:M,methodsCount:C,methodIndex:N,vtableIndex:x,vtableIndexPtr:O,vtable:T,accessFlags:l,accessFlagsPtr:a,adapter:d,i2iEntry:u,signatureHandler:p,memberNames:v,cache:m,oopMapCache:I}}function Xd(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function eu(){let t=qe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*J,i=J,s=2*J,c=3*J,a=4*J,l=n==="method:early"?J:0,d=a+l,u=d+4,p=u+4+8,f=p+J,_=l!==0?a:f,h=o-2*J,m=o-J,y=8,E=y+J,C=E+J,M=n==="const-method"?J:0,N=C+M,O=N+14,x=2*J,T=3*J;return{getAdapterPointer:M!==0?function(v,R){return R.add(C)}:function(v,R){return v.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:c,accessFlagsOffset:d,vtableIndexOffset:u,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:E,sizeOffset:N,methodIdnumOffset:O},constantPool:{cacheOffset:x,instanceKlassOffset:T}}}var tu={x64:ru};function nu(){let{version:t,createNewDefaultVtableIndices:e}=qe(),n=tu[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=et(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*J,s=r-17*J,c=r-o*J;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:c}}function ru(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var hi=W;try{Pt()}catch{hi=qe}var Dt=hi;var ou=`#include <json-glib/json-glib.h>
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
`,iu=/(.+)!([^/]+)\/?([isu]+)?/,Ve=null,mi=null,ut=class t{static build(e,n){return _i(n),mi(e,n,r=>new t(Ve.new(e,r,n)))}static enumerateMethods(e,n,r){_i(r);let o=e.match(iu);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),c=!1,a=!1,l=!1,d=o[3];d!==void 0&&(c=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,l=d.indexOf("u")!==-1);let u;if(n.jvmti!==null){let p=Ve.enumerateMethodsJvm(i,s,It(c),It(a),It(l),r);try{u=JSON.parse(p.readUtf8String()).map(f=>{let _=ptr(f.loader);return f.loader=_.isNull()?null:_,f})}finally{Ve.dealloc(p)}}else Ue(r.vm,r,p=>{let f=Ve.enumerateMethodsArt(i,s,It(c),It(a),It(l));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;u=JSON.parse(f.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,p,ptr(y)):null,m})}finally{Ve.dealloc(f)}});return u}constructor(e){this.handle=e}has(e){return Ve.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ve.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ve.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ve.dealloc(e)}}};function _i(t){Ve===null&&(Ve=su(t),mi=au(Ve,t.vm))}function su(t){let e=Dt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,c=10*4+5*r,a=o+i+s+c,d=Memory.alloc(a),u=d.add(o),p=u.add(i),{getDeclaredMethods:f,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=p;[n!==null?n:NULL,f,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(x=>{y=y.writePointer(x).add(r)});let E=p.add(s),{vm:C}=t;if(e.flavor==="art"){let x;if(n!==null)x=[0,0,0,0];else{let R=Er(C).offset;x=[R.ifields,R.methods,R.sfields,R.copiedMethodsOffset]}let T=Pe(C),I=un(C),v=E;[1,...x,T.size,T.offset.accessFlags,I.size,I.offset.accessFlags,4294967295].forEach(R=>{v=v.writeUInt(R).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((R,L)=>{R===void 0&&(R=NULL),v=v.writePointer(R).add(r)})}let M=new CModule(ou,{lock:d,models:u,java_api:p,art_api:E}),N={exceptions:"propagate"},O={exceptions:"propagate",scheduling:"exclusive"};return{handle:M,new:new NativeFunction(M.model_new,"pointer",["pointer","pointer","pointer"],N),has:new NativeFunction(M.model_has,"bool",["pointer","pointer"],O),find:new NativeFunction(M.model_find,"pointer",["pointer","pointer"],O),list:new NativeFunction(M.model_list,"pointer",["pointer"],O),enumerateMethodsArt:new NativeFunction(M.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],N),enumerateMethodsJvm:new NativeFunction(M.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],N),dealloc:new NativeFunction(M.dealloc,"void",["pointer"],O)}}function au(t,e){let n=Dt();if(n.flavor!=="art")return cu;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let c;return Ue(e,i,a=>{let l=r(e,a,o);c=s(l)}),c}}function cu(t,e,n){return n(NULL)}function It(t){return t?1:0}var Ut=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,c=o.get(s);o.delete(s),this.destroy(c,r)}o.set(e,n)}};var Vt=1,Dr=256,gi=65536,lu=305419896,yi=32,bi=12,Ei=8,Ii=8,wi=4,Si=4,Li=12,du=0,uu=1,fu=2,pu=3,hu=4,_u=5,mu=6,gu=4096,yu=4097,bu=4099,Eu=8192,Iu=8193,wu=8194,Su=8195,Lu=8196,Cu=8198,Mu=24,Au=28,vu=2,Tu=24,Ci=g.from([3,0,7,14,0]),Pr="Ldalvik/annotation/Throws;",xu=g.from([0]);function Nu(t){let e=new Ur,n=Object.assign({},t);return e.addClass(n),e.build()}var Ur=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Ou(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:c,annotationDirectories:a,annotationSets:l,throwsAnnotations:d,types:u,strings:p}=e,f=0,_=0,h=8,m=12,y=20,E=112;f+=E;let C=f,M=p.length*Si;f+=M;let N=f,O=u.length*wi;f+=O;let x=f,T=s.length*bi;f+=T;let I=f,v=o.length*Ei;f+=v;let R=f,L=i.length*Ii;f+=L;let P=f,D=n.length*yi;f+=D;let V=f,F=l.map(w=>{let j=f;return w.offset=j,f+=4+w.items.length*4,j}),B=n.reduce((w,j)=>(j.classData.constructorMethods.forEach(z=>{let[,G,q]=z;(G&Dr)===0&&q>=0&&(z.push(f),w.push({offset:f,superConstructor:q}),f+=Tu)}),w),[]);a.forEach(w=>{w.offset=f,f+=16+w.methods.length*8});let te=r.map(w=>{f=Fr(f,4);let j=f;return w.offset=j,f+=4+2*w.types.length,j}),oe=c.map(w=>{f=Fr(f,4);let j=f;return w.offset=j,f+=4+2*w.types.length,j}),ae=[],X=p.map(w=>{let j=f,U=g.from(Fe(w.length)),z=g.from(w,"utf8"),G=g.concat([U,z,xu]);return ae.push(G),f+=G.length,j}),se=B.map(w=>{let j=f;return f+=Ci.length,j}),ee=d.map(w=>{let j=Ru(w);return w.offset=f,f+=j.length,j}),ie=n.map((w,j)=>{w.classData.offset=f;let U=ku(w);return f+=U.length,U}),Ae=0,Ke=0;f=Fr(f,4);let Z=f,ge=r.length+c.length,ye=4+(o.length>0?1:0)+2+l.length+B.length+a.length+(ge>0?1:0)+1+se.length+d.length+n.length+1,Q=4+ye*Li;f+=Q;let Se=f-V,ke=f,A=g.alloc(ke);A.write(`dex
035`),A.writeUInt32LE(ke,32),A.writeUInt32LE(E,36),A.writeUInt32LE(lu,40),A.writeUInt32LE(Ae,44),A.writeUInt32LE(Ke,48),A.writeUInt32LE(Z,52),A.writeUInt32LE(p.length,56),A.writeUInt32LE(C,60),A.writeUInt32LE(u.length,64),A.writeUInt32LE(N,68),A.writeUInt32LE(s.length,72),A.writeUInt32LE(x,76),A.writeUInt32LE(o.length,80),A.writeUInt32LE(o.length>0?I:0,84),A.writeUInt32LE(i.length,88),A.writeUInt32LE(R,92),A.writeUInt32LE(n.length,96),A.writeUInt32LE(P,100),A.writeUInt32LE(Se,104),A.writeUInt32LE(V,108),X.forEach((w,j)=>{A.writeUInt32LE(w,C+j*Si)}),u.forEach((w,j)=>{A.writeUInt32LE(w,N+j*wi)}),s.forEach((w,j)=>{let[U,z,G]=w,q=x+j*bi;A.writeUInt32LE(U,q),A.writeUInt32LE(z,q+4),A.writeUInt32LE(G!==null?G.offset:0,q+8)}),o.forEach((w,j)=>{let[U,z,G]=w,q=I+j*Ei;A.writeUInt16LE(U,q),A.writeUInt16LE(z,q+2),A.writeUInt32LE(G,q+4)}),i.forEach((w,j)=>{let[U,z,G]=w,q=R+j*Ii;A.writeUInt16LE(U,q),A.writeUInt16LE(z,q+2),A.writeUInt32LE(G,q+4)}),n.forEach((w,j)=>{let{interfaces:U,annotationsDirectory:z}=w,G=U!==null?U.offset:0,q=z!==null?z.offset:0,He=0,pe=P+j*yi;A.writeUInt32LE(w.index,pe),A.writeUInt32LE(w.accessFlags,pe+4),A.writeUInt32LE(w.superClassIndex,pe+8),A.writeUInt32LE(G,pe+12),A.writeUInt32LE(w.sourceFileIndex,pe+16),A.writeUInt32LE(q,pe+20),A.writeUInt32LE(w.classData.offset,pe+24),A.writeUInt32LE(He,pe+28)}),l.forEach((w,j)=>{let{items:U}=w,z=F[j];A.writeUInt32LE(U.length,z),U.forEach((G,q)=>{A.writeUInt32LE(G.offset,z+4+q*4)})}),B.forEach((w,j)=>{let{offset:U,superConstructor:z}=w,G=1,q=1,He=1,pe=0,ze=4;A.writeUInt16LE(G,U),A.writeUInt16LE(q,U+2),A.writeUInt16LE(He,U+4),A.writeUInt16LE(pe,U+6),A.writeUInt32LE(se[j],U+8),A.writeUInt32LE(ze,U+12),A.writeUInt16LE(4208,U+16),A.writeUInt16LE(z,U+18),A.writeUInt16LE(0,U+20),A.writeUInt16LE(14,U+22)}),a.forEach(w=>{let j=w.offset,U=0,z=0,G=w.methods.length,q=0;A.writeUInt32LE(U,j),A.writeUInt32LE(z,j+4),A.writeUInt32LE(G,j+8),A.writeUInt32LE(q,j+12),w.methods.forEach((He,pe)=>{let ze=j+16+pe*8,[rt,Qe]=He;A.writeUInt32LE(rt,ze),A.writeUInt32LE(Qe.offset,ze+4)})}),r.forEach((w,j)=>{let U=te[j];A.writeUInt32LE(w.types.length,U),w.types.forEach((z,G)=>{A.writeUInt16LE(z,U+4+G*2)})}),c.forEach((w,j)=>{let U=oe[j];A.writeUInt32LE(w.types.length,U),w.types.forEach((z,G)=>{A.writeUInt16LE(z,U+4+G*2)})}),ae.forEach((w,j)=>{w.copy(A,X[j])}),se.forEach(w=>{Ci.copy(A,w)}),ee.forEach((w,j)=>{w.copy(A,d[j].offset)}),ie.forEach((w,j)=>{w.copy(A,n[j].classData.offset)}),A.writeUInt32LE(ye,Z);let $=[[du,1,_],[uu,p.length,C],[fu,u.length,N],[pu,s.length,x]];o.length>0&&$.push([hu,o.length,I]),$.push([_u,i.length,R]),$.push([mu,n.length,P]),l.forEach((w,j)=>{$.push([bu,w.items.length,F[j]])}),B.forEach(w=>{$.push([Iu,1,w.offset])}),a.forEach(w=>{$.push([Cu,1,w.offset])}),ge>0&&$.push([yu,ge,te.concat(oe)[0]]),$.push([wu,p.length,X[0]]),se.forEach(w=>{$.push([Su,1,w])}),d.forEach(w=>{$.push([Lu,1,w.offset])}),n.forEach(w=>{$.push([Eu,1,w.classData.offset])}),$.push([gu,1,Z]),$.forEach((w,j)=>{let[U,z,G]=w,q=Z+4+j*Li;A.writeUInt16LE(U,q),A.writeUInt32LE(z,q+4),A.writeUInt32LE(G,q+8)});let fe=new Checksum("sha1");return fe.update(A.slice(m+y)),g.from(fe.getDigest()).copy(A,m),A.writeUInt32LE(Vu(A,m),h),A}};function ku(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Fe(e.length)).concat(Fe(n.length)).concat(Fe(r.length)).concat(e.reduce((i,[s,c])=>i.concat(Fe(s)).concat(Fe(c)),[])).concat(n.reduce((i,[s,c,,a])=>i.concat(Fe(s)).concat(Fe(c)).concat(Fe(a||0)),[])).concat(r.reduce((i,[s,c])=>i.concat(Fe(s)).concat(Fe(c)).concat([0]),[])))}function Ru(t){let{thrownTypes:e}=t;return g.from([vu].concat(Fe(t.type)).concat([1]).concat(Fe(t.value)).concat([Au,e.length]).concat(e.reduce((n,r)=>(n.push(Mu,r),n),[])))}function Ou(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},c=new Set,a=new Set;t.forEach(L=>{let{name:P,superClass:D,sourceFileName:V}=L;e.add("this"),e.add(P),n.add(P),e.add(D),n.add(D),e.add(V),L.interfaces.forEach(F=>{e.add(F),n.add(F)}),L.fields.forEach(F=>{let[B,te]=F;e.add(B),e.add(te),n.add(te),o.push([L.name,te,B])}),L.methods.some(([F])=>F==="<init>")||(L.methods.unshift(["<init>","V",[]]),c.add(P)),L.methods.forEach(F=>{let[B,te,oe,ae=[],X]=F;e.add(B);let se=l(te,oe),ee=null;if(ae.length>0){let ie=ae.slice();ie.sort(),ee=ie.join("|");let Ae=s[ee];Ae===void 0&&(Ae={id:ee,types:ie},s[ee]=Ae),e.add(Pr),n.add(Pr),ae.forEach(Ke=>{e.add(Ke),n.add(Ke)}),e.add("value")}if(i.push([L.name,se,B,ee,X]),B==="<init>"){a.add(P+"|"+se);let ie=D+"|"+se;c.has(P)&&!a.has(ie)&&(i.push([D,se,B,null,0]),a.add(ie))}})});function l(L,P){let D=[L].concat(P),V=D.join("|");if(r[V]!==void 0)return V;e.add(L),n.add(L),P.forEach(B=>{e.add(B),n.add(B)});let F=D.map(Uu).join("");return e.add(F),r[V]=[V,F,L,P],V}let d=Array.from(e);d.sort();let u=d.reduce((L,P,D)=>(L[P]=D,L),{}),p=Array.from(n).map(L=>u[L]);p.sort(Mi);let f=p.reduce((L,P,D)=>(L[d[P]]=D,L),{}),_=Object.keys(r).map(L=>r[L]);_.sort(Pu);let h={},m=_.map(L=>{let[,P,D,V]=L,F;if(V.length>0){let B=V.join("|");F=h[B],F===void 0&&(F={types:V.map(te=>f[te]),offset:-1},h[B]=F)}else F=null;return[u[P],f[D],F]}),y=_.reduce((L,P,D)=>{let[V]=P;return L[V]=D,L},{}),E=Object.keys(h).map(L=>h[L]),C=o.map(L=>{let[P,D,V]=L;return[f[P],f[D],u[V]]});C.sort(Fu);let M=i.map(L=>{let[P,D,V,F,B]=L;return[f[P],y[D],u[V],F,B]});M.sort(Du);let N=Object.keys(s).map(L=>s[L]).map(L=>({id:L.id,type:f[Pr],value:u.value,thrownTypes:L.types.map(P=>f[P]),offset:-1})),O=N.map(L=>({id:L.id,items:[L],offset:-1})),x=O.reduce((L,P,D)=>(L[P.id]=D,L),{}),T={},I=[],v=t.map(L=>{let P=f[L.name],D=Vt,V=f[L.superClass],F,B=L.interfaces.map(Z=>f[Z]);if(B.length>0){B.sort(Mi);let Z=B.join("|");F=T[Z],F===void 0&&(F={types:B,offset:-1},T[Z]=F)}else F=null;let te=u[L.sourceFileName],oe=M.reduce((Z,ge,ye)=>{let[Q,Se,ke,A,$]=ge;return Q===P&&Z.push([ye,ke,A,Se,$]),Z},[]),ae=null,X=oe.filter(([,,Z])=>Z!==null).map(([Z,,ge])=>[Z,O[x[ge]]]);X.length>0&&(ae={methods:X,offset:-1},I.push(ae));let se=C.reduce((Z,ge,ye)=>{let[Q]=ge;return Q===P&&Z.push([ye>0?1:0,Vt]),Z},[]),ee=u["<init>"],ie=oe.filter(([,Z])=>Z===ee).map(([Z,,,ge])=>{if(c.has(L.name)){let ye=-1,Q=M.length;for(let Se=0;Se!==Q;Se++){let[ke,A,$]=M[Se];if(ke===V&&$===ee&&A===ge){ye=Se;break}}return[Z,Vt|gi,ye]}else return[Z,Vt|gi|Dr,-1]}),Ae=ju(oe.filter(([,Z])=>Z!==ee).map(([Z,,,,ge])=>[Z,ge|Vt|Dr]));return{index:P,accessFlags:D,superClassIndex:V,interfaces:F,sourceFileIndex:te,annotationsDirectory:ae,classData:{instanceFields:se,constructorMethods:ie,virtualMethods:Ae,offset:-1}}}),R=Object.keys(T).map(L=>T[L]);return{classes:v,interfaces:R,fields:C,methods:M,protos:m,parameters:E,annotationDirectories:I,annotationSets:O,throwsAnnotations:N,types:p,strings:d}}function ju(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Mi(t,e){return t-e}function Pu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),c=i.join("|");return s<c?-1:s>c?1:0}function Fu(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Du(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Uu(t){let e=t[0];return e==="L"||e==="["?"L":t}function Fe(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Fr(t,e){let n=t%e;return n===0?t:t+e-n}function Vu(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Ai=Nu;var Bu=1,Vr=null,vi=null;function Ti(t){Vr=t}function Br(t,e,n){let r=wt(t);return r===null&&(t.indexOf("[")===0?r=zr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=$u(t,e,n))),Object.assign({className:t},r)}var xi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Be,toJni:Be,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Be,toJni:Be,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Be,toJni:Be,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Be,toJni:Be,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Be,toJni:Be,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Be,toJni:Be,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},zu=new Set(Object.values(xi).map(t=>t.name));function wt(t){let e=xi[t];return e!==void 0?e:null}function $u(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Gu(n):o=Ju(t,e,n),r[t]=o),o}function Gu(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Ju(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function c(l){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,l)}function a(){if(i===null){let l=s();i=n.use("java.lang.String").class.isAssignableFrom(l)}return i}return{name:ft(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(l){return l===null?!0:l===void 0?!1:l.$h instanceof NativePointer?c(l):typeof l=="string"&&a()},fromJni(l,d,u){return l.isNull()?null:a()&&e?d.stringFromJni(l):n.cast(l,n.use(t),u)},toJni(l,d){return l===null?NULL:typeof l=="string"?d.newStringUtf(l):l.$h},toString(){return this.name}}}var Hu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Zu("["+e,n),t),{});function Zu(t,e){let n=b.prototype,r=Yu(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Qu(i,e)},fromJni(i,s,c){return qu(i,o,s,c)},toJni(i,s){return Ku(i,o,s)}}}function zr(t,e,n){let r=Hu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Br(o,e,n),s=0,c=o.length;for(;s!==c&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");zu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let l="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(u){return i.isCompatible(u)})},fromJni(d,u,p){if(d.isNull())return null;let f=[],_=u.getArrayLength(d);for(let h=0;h!==_;h++){let m=u.getObjectArrayElement(d,h);try{f.push(i.fromJni(m,u))}finally{u.deleteLocalRef(m)}}try{f.$w=n.cast(d,n.use(l),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),f.$w=n.cast(d,n.use(l),p)}return f.$dispose=Wu,f},toJni(d,u){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let f=d.length,h=n.use(o).$borrowClassHandle(u);try{let m=u.newObjectArray(f,h.value,NULL);u.throwIfExceptionPending();for(let y=0;y!==f;y++){let E=i.toJni(d[y],u);try{u.setObjectArrayElement(m,y,E)}finally{i.type==="pointer"&&u.getObjectRefType(E)===Bu&&u.deleteLocalRef(E)}u.throwIfExceptionPending()}return m}finally{h.unref(u)}}}}function Wu(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function qu(t,e,n,r){if(t.isNull())return null;let o=wt(e.typeName),i=n.getArrayLength(t);return new _n(t,e,o,i,n,r)}function Ku(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=wt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let c=i.byteSize,a=i.write,l=i.toJni,d=Memory.alloc(o*i.byteSize);for(let u=0;u!==o;u++)a(d.add(u*c),l(t[u]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Qu(t,e){if(t===null)return!0;if(t instanceof _n)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=wt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function _n(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,vi)}vi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(_n.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new _n(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Vr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Vr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let c=0;c!==t;c++){let a=r(o(i.add(c*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function ft(t){return"L"+t.replace(/\./g,"/")+";"}function Yu(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Be(t){return t}var Xu=4,{ensureClassInitialized:Ni,makeMethodMangler:Fi}=pn,ef=8,Jr=1,zt=2,tt=3,$r=1,Hr=2,mn=1,Di=2,ki=Symbol("PENDING_USE"),Ri="/data/local/tmp",{getCurrentThreadId:yn,pointerSize:Bt}=Process,Ce={state:"empty",factories:[],loaders:null,Integer:null},K=null,re=null,Ui=null,Vi=null,Bi=null,zi=null,$i=null,Oi=null,Gr=null,Lt=new Map,st=class t{static _initialize(e,n){K=e,re=n,Ui=n.flavor==="art",n.flavor==="jvm"&&(Ni=di,Fi=fi)}static _disposeAll(e){Ce.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=If(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,qr(i,e),i}constructor(){this.cacheDir=Ri,this.codeCacheDir=Ri+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Ut(10,nf),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Ce.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Mr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Ce.state==="ready"&&this===Ce.factories[0]&&qr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=K.getEnv(),{_loader:s}=this,c=s!==null?of(e,s,i):rf(e);o=this._make(e,c,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===ki;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=ki),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=tf(),i=Object.create(Qr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let c=s.$borrowClassHandle(r);try{let a=c.value;Ni(r,a),i.$l=ut.build(a,r)}finally{c.unref(r)}return s}retain(e){let n=K.getEnv();return e.$clone(n)}cast(e,n,r){let o=K.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let c=n.$C;return new c(i,mn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,mn,r,!1);return i.$r=Script.bindWeak(i,K.makeHandleDestructor(e)),i}array(e,n){let r=K.getEnv(),o=wt(e);o!==null&&(e=o.name);let i=zr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=K.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),c=e.name,a=e.implements||[],l=e.superClass||this.use("java.lang.Object"),d=[],u=[],p={name:ft(c),sourceFileName:Sf(c),superClass:ft(l.$n),interfaces:a.map(I=>ft(I.$n)),fields:d,methods:u},f=a.slice();a.forEach(I=>{Array.prototype.slice.call(I.class.getInterfaces()).forEach(v=>{let R=this.cast(v,o).getCanonicalName();f.push(this.use(R))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(I=>{let v=this._getType(_[I]);d.push([I,v.name])});let h={},m={};f.forEach(I=>{let v=I.$borrowClassHandle(n);r.push(v);let R=v.value;I.$ownMembers.filter(L=>I[L].overloads!==void 0).forEach(L=>{let P=I[L],D=P.overloads,V=D.map(F=>ji(L,F.returnType,F.argumentTypes));h[L]=[P,V,R],D.forEach((F,B)=>{let te=V[B];m[te]=[F,R]})})});let y=e.methods||{},C=Object.keys(y).reduce((I,v)=>{let R=y[v],L=v==="$init"?"<init>":v;return R instanceof Array?I.push(...R.map(P=>[L,P])):I.push([L,R]),I},[]),M=[];C.forEach(([I,v])=>{let R=tt,L,P,D=[],V;if(typeof v=="function"){let oe=h[I];if(oe!==void 0&&Array.isArray(oe)){let[ae,X,se]=oe;if(X.length>1)throw new Error(`More than one overload matching '${I}': signature must be specified`);delete m[X[0]];let ee=ae.overloads[0];R=ee.type,L=ee.returnType,P=ee.argumentTypes,V=v;let ie=n.toReflectedMethod(se,ee.handle,0),Ae=s(n.handle,ie,i.getGenericExceptionTypes);D=Kr(n,Ae).map(ft),n.deleteLocalRef(Ae),n.deleteLocalRef(ie)}else L=this._getType("void"),P=[],V=v}else{if(v.isStatic&&(R=zt),L=this._getType(v.returnType||"void"),P=(v.argumentTypes||[]).map(X=>this._getType(X)),V=v.implementation,typeof V!="function")throw new Error("Expected a function implementation for method: "+I);let oe=ji(I,L,P),ae=m[oe];if(ae!==void 0){let[X,se]=ae;delete m[oe],R=X.type,L=X.returnType,P=X.argumentTypes;let ee=n.toReflectedMethod(se,X.handle,0),ie=s(n.handle,ee,i.getGenericExceptionTypes);D=Kr(n,ie).map(ft),n.deleteLocalRef(ie),n.deleteLocalRef(ee)}}let F=L.name,B=P.map(oe=>oe.name),te="("+B.join("")+")"+F;u.push([I,F,B,D,R===zt?ef:0]),M.push([I,te,R,L,P,V])});let N=Object.keys(m);if(N.length>0)throw new Error("Missing implementation for: "+N.join(", "));let O=gn.fromBuffer(Ai(p),this);try{O.load()}finally{O.file.delete()}let x=this.use(e.name),T=C.length;if(T>0){let I=3*Bt,v=Memory.alloc(T*I),R=[],L=[];M.forEach(([V,F,B,te,oe,ae],X)=>{let se=Memory.allocUtf8String(V),ee=Memory.allocUtf8String(F),ie=Gi(V,x,B,te,oe,ae);v.add(X*I).writePointer(se),v.add(X*I+Bt).writePointer(ee),v.add(X*I+2*Bt).writePointer(ie),L.push(se,ee),R.push(ie)});let P=x.$borrowClassHandle(n);r.push(P);let D=P.value;n.registerNatives(D,v,T),n.throwIfExceptionPending(),x.$nativeMethods=R}return x}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=K.getEnv(),{flavor:o}=re;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=re["art::gc::Heap::VisitObjects"]===void 0;if(i&&re["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ue(K,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=re,s=1,c=3,a=o.$borrowClassHandle(n),l=int64(a.value.toString());try{let d=new NativeCallback((y,E,C,M)=>(C.writeS64(l),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,c,d,a.value);let u=Memory.alloc(8);u.writeS64(l);let p=Memory.alloc(Xu),f=Memory.alloc(Bt);i.getObjectsWithTags(1,u,p,f,NULL);let _=p.readS32(),h=f.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*Bt).readPointer());i.deallocate(h);try{for(let y of m){let E=this.cast(y,o);if(r.onMatch(E)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=jt.$new(r,K),c,a=i.$borrowClassHandle(n);try{let p=re["art::JavaVMExt::DecodeGlobal"](re.vm,r,a.value);c=s.newHandle(p)}finally{a.unref(n)}let l=0,d=Ot.$new();re["art::gc::Heap::GetInstances"](re.artHeap,s,c,l,d);let u=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of u){let f=this.cast(p,i);if(o.onMatch(f)==="stop")break}o.onComplete()}finally{u.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],c=re["art::JavaVMExt::AddGlobalRef"],a=re.vm,l,d=i.$borrowClassHandle(n);try{l=re["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let u=kr(l,p=>{s.push(c(a,r,p))});re["art::gc::Heap::VisitObjects"](re.artHeap,u,NULL);try{for(let p of s){let f=this.cast(p,i);if(o.onMatch(f)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(re.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),c;switch(Process.arch){case"arm":c="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":c="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,c,{onMatch:(a,l)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let u=Memory.alloc(Process.pageSize);Memory.patchCode(u,16,p=>{let f=new X86Writer(p,{pc:u});f.putMovRegRegOffsetPtr("eax","esp",4),f.putMovRegRegOffsetPtr("edx","esp",8),f.putJmpAddress(a),f.flush()}),d=new NativeFunction(u,"pointer",["pointer","pointer"]),d._thunk=u}return re.addLocalReference=d,K.perform(u=>{i(this,u)}),"stop"},onError(a){},onComplete(){re.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,c){let{DVM_JNI_ENV_OFFSET_SELF:a}=pn,l=c.handle.add(a).readPointer(),d,u=o.$borrowClassHandle(c);try{d=re.dvmDecodeIndirectRef(l,u.value)}finally{u.unref(c)}let p=d.toMatchPattern(),f=re.dvmHeapSourceGetBase(),h=re.dvmHeapSourceGetLimit().sub(f).toInt32();Memory.scan(f,h,p,{onMatch:(m,y)=>{re.dvmIsValidObject(m)&&K.perform(E=>{let C=E.handle.add(a).readPointer(),M,N=re.addLocalReference(C,m);try{M=s.cast(N,o)}finally{E.deleteLocalRef(N)}if(r.onMatch(M)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new gn(e,null,this)}_getType(e,n=!0){return Br(e,n,this)}};function tf(){return function(t,e,n,r){return Qr.call(this,t,e,n,r)}}function Qr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,K.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Vi)}Vi={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Qr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=K.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=K.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:K.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=K.getEnv(),e=this.$s.$C;return new e(this.$h,Di,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=K.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let c=sf(this);e=s._make(i,c,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return K.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=K.getEnv(),o=this.$borrowClassHandle(r);try{n=af(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Yr(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=K.getEnv(),c=this.$borrowClassHandle(s);try{n=cf(t,o,c.value,this.$w,s)}finally{c.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Yr(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Yr.prototype.ref=function(){return this.refs++,this};Yr.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function nf(t,e){t.unref(e)}function rf(t){let e=t.replace(/\./g,"/");return function(n){let r=yn();Hi(r);try{return n.findClass(e)}finally{Zi(r)}}}function of(t,e,n){return Gr===null&&(Oi=n.vaMethod("pointer",["pointer"]),Gr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=yn();Hi(i);try{let s=Oi(r.handle,e.$h,Gr,o);return r.throwIfExceptionPending(),s}finally{Zi(i),r.deleteLocalRef(o)}}}function sf(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function af(t,e,n){let{$n:r,$f:o}=e,i=wf(r),s=n.javaLangClass(),c=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),l=n.vaMethod("uint8",[]),d=[],u=[],p=o._getType(r,!1),f=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,E,C=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(C),E=a(n.handle,C,c.getGenericParameterTypes)}finally{n.deleteLocalRef(C)}let M;try{M=Kr(n,E).map(N=>o._getType(N))}finally{n.deleteLocalRef(E)}d.push(St(i,e,Jr,y,p,M,n)),u.push(St(i,e,tt,y,f,M,n))}else{if(l(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),E=n.getMethodId(y,"<init>","()V");d.push(St(i,e,Jr,E,p,[],n)),u.push(St(i,e,tt,E,f,[],n))}}finally{n.deleteLocalRef(_)}if(u.length===0)throw new Error("no supported overloads");return{allocAndInit:Zr(d),initOnly:Zr(u)}}function cf(t,e,n,r,o){return e.startsWith("m")?lf(t,e,n,r,o):yf(t,e,n,r,o)}function lf(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),c=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),l=o.vaMethod("uint8",[]),d=s.map(p=>{let f=p[0]==="s"?zt:tt,_=ptr(p.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,f===zt?1:0);try{let E=!!l(o.handle,y,c.isVarArgs),C=a(o.handle,y,c.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(C))}finally{o.deleteLocalRef(C)}let M=a(o.handle,y,c.getParameterTypes);try{let N=o.getArrayLength(M);for(let O=0;O!==N;O++){let x=o.getObjectArrayElement(M,O),T;try{T=E&&O===N-1?o.getArrayTypeName(x):o.getTypeName(x)}finally{o.deleteLocalRef(x)}let I=i._getType(T);m.push(I)}}finally{o.deleteLocalRef(M)}}catch{return null}finally{o.deleteLocalRef(y)}return St(t,r,f,_,h,m,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&_f(d);let u=Zr(d);return function(p){return u}}function Zr(t){let e=df();return Object.setPrototypeOf(e,Bi),e._o=t,e}function df(){let t=function(){return t.invoke(this,arguments)};return t}Bi=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Wr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return pt(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return pt(this),this._o[0].implementation},set(t){pt(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return pt(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return pt(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return pt(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return pt(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===tt&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Wr(this.methodName,this.overloads,"argument types do not match any of:")}}});function ji(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function pt(t){let e=t._o;e.length>1&&Wr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Wr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(c=>c.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function St(t,e,n,r,o,i,s,c){let a=o.type,l=i.map(p=>p.type);s===null&&(s=K.getEnv());let d,u;return n===tt?(d=s.vaMethod(a,l,c),u=s.nonvirtualVaMethod(a,l,c)):n===zt?(d=s.staticVaMethod(a,l,c),u=d):(d=s.constructor(l,c),u=d),uf([t,e,n,r,o,i,d,u])}function uf(t){let e=ff();return Object.setPrototypeOf(e,zi),e._p=t,e}function ff(){let t=function(){return t.invoke(this,arguments)};return t}zi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Jr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(K),this._r=void 0),t!==null){let[i,s,c,a,l,d]=e,u=Gi(i,s,c,l,d,t,this),p=Fi(a);u._m=p,this._r=u,p.replace(u,c===tt,d,K,re),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return St(...e,null,t)}},invoke:{value(t,e){let n=K.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],c=this._r,a=o===tt,l=e.length,d=2+l;n.pushLocalFrame(d);let u=null;try{let p;a?p=t.$getHandle():(u=t.$borrowClassHandle(n),p=u.value);let f,_=t.$t;c===void 0?f=r[3]:(f=c._m.resolveTarget(t,a,n,re),Ui&&c._c.has(yn())&&(_=Di));let h=[n.handle,p,f];for(let E=0;E!==l;E++)h.push(s[E].toJni(e[E],n));let m;_===mn?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{u!==null&&u.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Gi(t,e,n,r,o,i,s=null){let c=new Set,a=pf([t,e,n,r,o,i,s,c]),l=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return l._c=c,l}function pf(t){return function(){return hf(arguments,t)}}function hf(t,e){let n=new b(t[0],K),[r,o,i,s,c,a,l,d]=e,u=[],p;if(i===tt){let h=o.$C;p=new h(t[1],mn,n,!1)}else p=o;let f=yn();n.pushLocalFrame(3);let _=!0;K.link(f,n);try{d.add(f);let h;l===null||!Lt.has(f)?h=a:h=l;let m=[],y=t.length-2;for(let M=0;M!==y;M++){let O=c[M].fromJni(t[2+M],n,!1);m.push(O),u.push(O)}let E=h.apply(p,m);if(!s.isCompatible(E))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let C=s.toJni(E,n);return s.type==="pointer"&&(C=n.popLocalFrame(C),_=!1,u.push(E)),C}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{K.unlink(f),_&&n.popLocalFrame(NULL),d.delete(f),u.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function _f(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(mf([e,n]))}function mf(t){let e=gf();return Object.setPrototypeOf(e,$i),e._p=t,e}function gf(){return function(){return this}}$i=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function yf(t,e,n,r,o){let i=e[2]==="s"?$r:Hr,s=ptr(e.substr(3)),{$f:c}=r,a,l=o.toReflectedField(n,s,i===$r?1:0);try{a=o.vaMethod("pointer",[])(o.handle,l,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(l)}let d;try{d=c._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let u,p,f=d.type;return i===$r?(u=o.getStaticField(f),p=o.setStaticField(f)):(u=o.getField(f),p=o.setField(f)),bf([i,d,s,u,p])}function bf(t){return function(e){return new Ji([e].concat(t))}}function Ji(t){this._p=t}Object.defineProperties(Ji.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=K.getEnv();i.pushLocalFrame(4);let s=null;try{let c;if(e===Hr){if(c=t.$getHandle(),c===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),c=s.value;let a=o(i.handle,c,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=K.getEnv();s.pushLocalFrame(4);let c=null;try{let a;if(n===Hr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else c=e.$borrowClassHandle(s),a=c.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let l=r.toJni(t,s);i(s.handle,a,o,l),s.throwIfExceptionPending()}finally{c!==null&&c.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var gn=class t{static fromBuffer(e,n){let r=Pi(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Ef(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),K.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Pi(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Pi(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Ef(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function If(){switch(Ce.state){case"empty":{Ce.state="pending";let t=Ce.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Ce.loaders=e.$new(),Ce.Integer=n;let r=t.loader;return r!==null&&qr(t,r),Ce.state="ready",Ce}case"pending":do Thread.sleep(.05);while(Ce.state==="pending");return Ce;case"ready":return Ce}}function qr(t,e){let{factories:n,loaders:r,Integer:o}=Ce,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Hi(t){let e=Lt.get(t);e===void 0&&(e=0),e++,Lt.set(t,e)}function Zi(t){let e=Lt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?Lt.delete(t):Lt.set(t,e)}function wf(t){return t.slice(t.lastIndexOf(".")+1)}function Kr(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Sf(t){let e=t.split(".");return e[e.length-1]+".java"}var Lf=4,Wi=Process.pointerSize,Xr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=st,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Dt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new We(e);return this.vm=n,Ti(n),st._initialize(n,e),this.classFactory=new st,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{st._disposeAll(n),b.dispose(n)}),Script.nextTick(()=>{We.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Pt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();Le("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Lf),c=Memory.alloc(Wi);o.getLoadedClasses(s,c);let a=s.readS32(),l=c.readPointer(),d=[];for(let u=0;u!==a;u++)d.push(l.add(u*Wi).readPointer());o.deallocate(l);try{for(let u of d){let p=i.getClassName(u);e.onMatch(p,u)}e.onComplete()}finally{d.forEach(u=>{i.deleteLocalRef(u)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ue(n,o,c=>{let a=Sr(l=>{let d=i(s,c,l);try{let u=o.getClassName(d);e.onMatch(u,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let c=n.use("java.lang.ClassLoader"),a=[],l=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ue(r,i,u=>{let p=Lr(f=>(a.push(l(d,u,f)),!0));wr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(u=>{let p=n.cast(u,c);e.onMatch(p)})}finally{a.forEach(u=>{i.deleteGlobalRef(u)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,c=n.gDvm.add(o).readPointer(),a=c.readS32(),d=c.add(12).readPointer(),u=a*i;for(let p=0;p<u;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return ut.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&qi(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){qi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",c=n.handleBindApplication;c.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(f,_){return i||(i=!0,Ki(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}c.apply(this,arguments)};let l=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[u])=>u-d).map(([d,u])=>u)[0];l.implementation=function(...d){let u=l.call(this,...d);return!i&&s==="early"&&(i=!0,Ki(e,u),o._performPendingVmOps()),u}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Cr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Tr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return xr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return vr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let c=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(c)}else e=!0;this._cachedIsAppProcess=e}return e}};function qi(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ki(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var eo=new Xr;Script.bindWeak(eo,()=>{eo._dispose()});var Ct=eo;var Cf="[LINGFANS_AMAPAUTO_IMMERSIVE_HUAQIN]",Mf="LINGFANS_AMAP_IMMERSIVE",ns="opensource-amapauto_immersive_huaqin_hook@3d9fb1a472ac9799",rs="com.autonavi.amapauto",Je=88,nt=80,to=0,no=88,os=192,is=Je,Qi=2e3,Af="lingfans_amapauto_top_gradient",vf="lingfans_amapauto_left_fill",ss=48,as=32,Tf=[-592137,2146891511,16185079],xf=[-14737113,2132746535,2040103],Nf=[0,.5,1],kf=2146891511,Rf=2132746535,cs=null,ro=0,Of="debug.lf.amapauto_immersive_state",jf="debug.lf.amapauto_immersive_pid",Pf="debug.lf.amapauto_immersive_version",Ff="debug.lf.amapauto_immersive_profile",Df="debug.lf.amapauto_immersive_geometry",Uf="libhsl.so",Vf="_ZN3hsl14GuideLayerImpl16GetLayerEngineIdEv",Bf="_ZN3hsl14GuideLayerImpl12SetCrossRectERKN4dice4RectIiEE",zf="_ZN3hsl14GuideLayerImpl15UpdateCrossRectERKN4dice4RectIiEE",Yi="/system/lib/libutils.so",Xi="_ZN7android6Looper9pollInnerEi",$f=12,Gf=1,Jf=2,Hf=4,Zf=256,Wf=512,qf=1024,Kf=2048,Qf=4096,Yf=Gf|Jf|Hf|Kf|Qf,Xf=Zf|Wf|qf,ep=1024,tp=512,np=-2147483648,rp=new NativeFunction(Process.getModuleByName("liblog.so").getExportByName("__android_log_write"),"int",["int","pointer","pointer"]),op=new NativeFunction(Module.getGlobalExportByName("__system_property_set"),"int",["pointer","pointer"]),ip=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("write"),"int",["int","pointer","uint32"]),ls=Memory.alloc(8);ls.writeU64(1);function H(t){console.log(`${Cf} ${t}`);try{rp(4,Memory.allocUtf8String(Mf),Memory.allocUtf8String(t))}catch{}}function es(t,e,n,r){let o=t.getExportByName(e);Interceptor.attach(o,{onEnter(i){try{let s=Number(r(i[0])),c=i[1];if(c.isNull()){H(`cross_${n}_bypass reason=null_rect engine=${s}`);return}let a=c.readS32(),l=c.add(4).readS32(),d=c.add(8).readS32(),u=c.add(12).readS32(),p=l-a,f=u-d;if(!(s===1&&a>=0&&a<Je&&l>300&&l<700&&d>=0&&d<300&&u>300&&u<800&&p>=300&&p<=500&&f>=250&&f<=500)){H(`cross_${n}_bypass engine=${s} rect=${a},${l},${d},${u}`);return}c.writeS32(a+Je),c.add(4).writeS32(l+Je),c.add(8).writeS32(d+nt),c.add(12).writeS32(u+nt),H(`cross_${n}_shifted engine=${s} before=${a},${l},${d},${u} after=${a+Je},${l+Je},${d+nt},${u+nt}`)}catch(s){H(`cross_hook_failed method=${n} error=${s}`)}}})}function sp(){let t=Process.getModuleByName(Uf),e=new NativeFunction(t.getExportByName(Vf),"int32",["pointer"]);es(t,Bf,"set",e),es(t,zf,"update",e),H(`cross_hooks_installed inset=${Je},${nt}`)}function $t(t,e){try{let n=Number(op(Memory.allocUtf8String(t),Memory.allocUtf8String(e)));return n!==0?(H(`setprop_failed key=${t} result=${n}`),!1):!0}catch(n){return H(`setprop_failed key=${t} error=${n}`),!1}}function ue(t,e,n,r=[],...o){let i=t.vaMethod("pointer",r)(t.handle,e,n,...o);return t.throwIfExceptionPending(),i}function En(t,e,n){let r=t.staticVaMethod("pointer",[])(t.handle,e,n);return t.throwIfExceptionPending(),r}function Me(t,e,n,r=[],...o){let i=Number(t.vaMethod("int32",r)(t.handle,e,n,...o));return t.throwIfExceptionPending(),i}function Ee(t,e,n,r,...o){t.vaMethod("void",r)(t.handle,e,n,...o),t.throwIfExceptionPending()}function bn(t,e,n,r=[],...o){let i=t.allocObject(e);return t.throwIfExceptionPending(),t.nonvirtualVaMethod("void",r)(t.handle,i,e,n,...o),t.throwIfExceptionPending(),i}function ap(t,e){let n=t.newIntArray(e.length),r=Memory.alloc(e.length*4);return e.forEach((o,i)=>r.add(i*4).writeS32(o)),t.setIntArrayRegion(n,0,e.length,r),t.throwIfExceptionPending(),n}function cp(t,e){let n=t.newFloatArray(e.length),r=Memory.alloc(e.length*4);return e.forEach((o,i)=>r.add(i*4).writeFloat(o)),t.setFloatArrayRegion(n,0,e.length,r),t.throwIfExceptionPending(),n}function oo(t,e,n){let r=t.getField("pointer")(t.handle,e,n);return t.throwIfExceptionPending(),r}function io(t,e,n){let r=t.newIntArray(2);Ee(t,e,n,["pointer"],r);let o=t.getIntArrayElements(r),i=[o.readS32(),o.add(4).readS32()];return t.releaseIntArrayElements(r,o),t.deleteLocalRef(r),i}function lp(t,e,n,r,o){if(n<=0)return"";try{let i=ue(t,e,r),s=ue(t,i,o,["int32"],n),c=t.stringFromJni(s);return t.deleteLocalRef(s),t.deleteLocalRef(i),c}catch{return""}}function dp(t){let e=t.lastIndexOf("/");return e>=0?t.substring(e+1):t}function up(t,e,n,r){let o=t.findClass("android/view/View"),i=t.findClass("android/view/ViewGroup"),s=t.findClass("android/view/SurfaceView"),c=t.findClass("android/view/ViewGroup$MarginLayoutParams"),a=t.findClass("android/content/res/Resources"),l=t.findClass("android/content/res/Configuration"),d=t.findClass("android/graphics/drawable/GradientDrawable"),u=t.findClass("android/graphics/drawable/ColorDrawable"),p=t.findClass("android/graphics/drawable/GradientDrawable$Orientation"),f=t.getMethodId(o,"getParent","()Landroid/view/ViewParent;"),_=t.getMethodId(o,"getContext","()Landroid/content/Context;"),h=t.getMethodId(o,"getResources","()Landroid/content/res/Resources;"),m=t.getMethodId(a,"getConfiguration","()Landroid/content/res/Configuration;"),y=t.getMethodId(o,"getTag","()Ljava/lang/Object;"),E=t.getMethodId(o,"setTag","(Ljava/lang/Object;)V"),C=t.getMethodId(o,"setBackground","(Landroid/graphics/drawable/Drawable;)V"),M=t.getMethodId(o,"setClickable","(Z)V"),N=t.getMethodId(o,"setFocusable","(Z)V"),O=t.getMethodId(o,"setImportantForAccessibility","(I)V"),x=t.getMethodId(s,"setZOrderOnTop","(Z)V"),T=t.getMethodId(o,"getWidth","()I"),I=t.getMethodId(o,"getHeight","()I"),v=t.getMethodId(o,"getLocationOnScreen","([I)V"),R=t.getMethodId(o,"getLayoutParams","()Landroid/view/ViewGroup$LayoutParams;"),L=t.getMethodId(o,"setLayoutParams","(Landroid/view/ViewGroup$LayoutParams;)V"),P=t.getMethodId(i,"getChildCount","()I"),D=t.getMethodId(i,"getChildAt","(I)Landroid/view/View;"),V=t.getMethodId(i,"indexOfChild","(Landroid/view/View;)I"),F=t.getMethodId(i,"addView","(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V"),B=t.getMethodId(o,"<init>","(Landroid/content/Context;)V"),te=t.getMethodId(c,"<init>","(II)V"),oe=t.getMethodId(d,"<init>","()V"),ae=t.getMethodId(u,"<init>","(I)V"),X=t.getMethodId(d,"setOrientation","(Landroid/graphics/drawable/GradientDrawable$Orientation;)V"),se=t.getMethodId(d,"setColors","([I[F)V"),ee=t.getStaticFieldId(p,"TOP_BOTTOM","Landroid/graphics/drawable/GradientDrawable$Orientation;"),ie=t.getFieldId(l,"uiMode","I"),Ae=t.getFieldId(t.findClass("android/view/ViewGroup$LayoutParams"),"width","I"),Ke=t.getFieldId(t.findClass("android/view/ViewGroup$LayoutParams"),"height","I"),Z=t.getFieldId(c,"leftMargin","I"),ge=t.getFieldId(c,"topMargin","I"),ye=t.setField("int32"),Q=ue(t,r,f);if(Q.isNull()||!t.isInstanceOf(Q,i))throw Q.isNull()||t.deleteLocalRef(Q),new Error("ui_surface_parent_missing");let Se=ue(t,e,h),ke=ue(t,Se,m),A=Number(t.getField("int32")(t.handle,ke,ie));t.throwIfExceptionPending();let $=(A&ss)===as,fe=$?"night":"day",w=$?xf:Tf,j=$?Rf:kf,U=ue(t,Q,_),z=Me(t,Q,T),G=Me(t,Q,I),[q,He]=io(t,Q,v),pe=`${z}x${G}@${q},${He}`,ze=t.getObjectClassName(r),rt=t.isInstanceOf(r,s);rt&&Ee(t,r,x,["uint8"],1);let Qe=!1;function ht(ve){let ce=ue(t,ve,y);if(ce.isNull())return"";let Y="";return t.getObjectClassName(ce)==="java.lang.String"&&(Y=t.stringFromJni(ce)),t.deleteLocalRef(ce),Y}function so(ve){let ce=Me(t,Q,P);for(let Y=0;Y<ce;Y+=1){let Re=ue(t,Q,D,["int32"],Y),Te=ht(Re);if(Te.startsWith(`${ve}:`))return{view:Re,tag:Te};t.deleteLocalRef(Re)}return{view:null,tag:""}}function ao(ve){let ce=bn(t,d,oe),Y=t.getStaticField("pointer")(t.handle,p,ve);t.throwIfExceptionPending();let Re=ap(t,w),Te=cp(t,Nf);return Ee(t,ce,X,["pointer"],Y),Ee(t,ce,se,["pointer","pointer"],Re,Te),t.deleteLocalRef(Te),t.deleteLocalRef(Re),t.deleteLocalRef(Y),ce}function Gt(ve){return bn(t,u,ae,["int32"],ve)}function Jt(ve,ce,Y,Re){let Te=so(ve),we=Te.view;if(we===null){we=bn(t,o,B,["pointer"],U);let le=bn(t,c,te,["int32","int32"],ce,Y);ye(t.handle,le,Z,0),ye(t.handle,le,ge,0);let ot=Me(t,Q,V,["pointer"],r);if(ot<0)throw t.deleteLocalRef(le),t.deleteLocalRef(we),new Error("ui_surface_not_direct_child");Ee(t,we,M,["uint8"],0),Ee(t,we,N,["uint8"],0),Ee(t,we,O,["int32"],2),Ee(t,Q,F,["pointer","int32","pointer"],we,ot,le),t.deleteLocalRef(le),Qe=!0}else{let le=ue(t,we,R);ye(t.handle,le,Ae,ce),ye(t.handle,le,Ke,Y),t.isInstanceOf(le,c)&&(ye(t.handle,le,Z,0),ye(t.handle,le,ge,0)),Ee(t,we,L,["pointer"],le),t.deleteLocalRef(le)}let $e=`${ve}:${fe}`;if(Te.tag!==$e){let le=Re(),ot=t.newStringUtf($e);Ee(t,we,C,["pointer"],le),Ee(t,we,E,["pointer"],ot),t.deleteLocalRef(ot),t.deleteLocalRef(le)}t.deleteLocalRef(we)}if(Jt(Af,1920,os,()=>ao(ee)),Jt(vf,is,1080,()=>Gt(j)),Qe){let ve=Me(t,Q,P);for(let ce=0;ce<ve;ce+=1){let Y=ue(t,Q,D,["int32"],ce),Re=t.isSameObject(Y,n)?"map":t.isSameObject(Y,r)?"ui":ht(Y).startsWith("lingfans_amapauto_")?"gradient":"other",Te=Me(t,Y,T),we=Me(t,Y,I),[$e,le]=io(t,Y,v);H(`layer_child index=${ce} label=${Re} class=${t.getObjectClassName(Y)} geometry=${Te}x${we}@${$e},${le}`),t.deleteLocalRef(Y)}}return t.deleteLocalRef(U),t.deleteLocalRef(ke),t.deleteLocalRef(Se),t.deleteLocalRef(Q),{created:Qe,mode:fe,parentGeometry:pe,uiClass:ze,uiRaised:rt}}function fp(t){let e=t.findClass("android/view/WindowManagerGlobal"),n=t.findClass("android/view/View"),r=t.findClass("android/content/res/Resources"),o=t.findClass("android/content/res/Configuration"),i=t.findClass("java/lang/System"),s=t.getStaticMethodId(e,"getInstance","()Landroid/view/WindowManagerGlobal;"),c=t.getMethodId(e,"getViewRootNames","()[Ljava/lang/String;"),a=t.getMethodId(e,"getRootView","(Ljava/lang/String;)Landroid/view/View;"),l=t.getMethodId(n,"getResources","()Landroid/content/res/Resources;"),d=t.getMethodId(r,"getConfiguration","()Landroid/content/res/Configuration;"),u=t.getStaticMethodId(i,"identityHashCode","(Ljava/lang/Object;)I"),p=t.getFieldId(o,"uiMode","I"),f=En(t,e,s),_=ue(t,f,c),h=t.getArrayLength(_),m=null;for(let y=0;y<h;y+=1){let E=t.getObjectArrayElement(_,y),C=t.stringFromJni(E);if(C.includes(rs)&&C.includes("MainMapActivity")){let M=ue(t,f,a,["pointer"],E),N=ue(t,M,l),O=ue(t,N,d),x=Number(t.getField("int32")(t.handle,O,p));t.throwIfExceptionPending();let T=Number(t.staticVaMethod("int32",["pointer"])(t.handle,i,u,M));t.throwIfExceptionPending(),m={mode:(x&ss)===as?"night":"day",rootHash:T},t.deleteLocalRef(O),t.deleteLocalRef(N),t.deleteLocalRef(M)}if(t.deleteLocalRef(E),m!==null)break}return t.deleteLocalRef(_),t.deleteLocalRef(f),m}function ts(t){let e=t.findClass("android/view/WindowManagerGlobal"),n=t.findClass("android/view/View"),r=t.findClass("android/view/ViewGroup"),o=t.findClass("android/content/res/Resources"),i=t.findClass("android/app/Activity"),s=t.findClass("android/app/ActivityThread"),c=t.findClass("android/app/ActivityThread$ActivityClientRecord"),a=t.findClass("android/util/ArrayMap"),l=t.findClass("java/lang/System"),d=t.findClass("android/view/Window"),u=t.findClass("android/view/ViewGroup$LayoutParams"),p=t.findClass("android/view/ViewGroup$MarginLayoutParams"),f=t.getStaticMethodId(e,"getInstance","()Landroid/view/WindowManagerGlobal;"),_=t.getMethodId(e,"getViewRootNames","()[Ljava/lang/String;"),h=t.getMethodId(e,"getRootView","(Ljava/lang/String;)Landroid/view/View;"),m=t.getMethodId(n,"getId","()I"),y=t.getMethodId(n,"getWidth","()I"),E=t.getMethodId(n,"getHeight","()I"),C=t.getMethodId(n,"getLocationOnScreen","([I)V"),M=t.getMethodId(n,"getResources","()Landroid/content/res/Resources;"),N=t.getMethodId(o,"getResourceName","(I)Ljava/lang/String;"),O=t.getMethodId(n,"getLayoutParams","()Landroid/view/ViewGroup$LayoutParams;"),x=t.getMethodId(n,"setLayoutParams","(Landroid/view/ViewGroup$LayoutParams;)V"),T=t.getMethodId(n,"getSystemUiVisibility","()I"),I=t.getMethodId(n,"setSystemUiVisibility","(I)V"),v=t.getMethodId(r,"getChildCount","()I"),R=t.getMethodId(r,"getChildAt","(I)Landroid/view/View;"),L=t.getMethodId(i,"getWindow","()Landroid/view/Window;"),P=t.getStaticMethodId(s,"currentActivityThread","()Landroid/app/ActivityThread;"),D=t.getStaticMethodId(l,"identityHashCode","(Ljava/lang/Object;)I"),V=t.getMethodId(a,"size","()I"),F=t.getMethodId(a,"valueAt","(I)Ljava/lang/Object;"),B=t.getMethodId(d,"addFlags","(I)V"),te=t.getMethodId(d,"clearFlags","(I)V"),oe=t.getMethodId(d,"setStatusBarColor","(I)V"),ae=t.getMethodId(d,"setNavigationBarColor","(I)V"),X=t.getMethodId(d,"setNavigationBarContrastEnforced","(Z)V"),se=t.getFieldId(u,"width","I"),ee=t.getFieldId(u,"height","I"),ie=t.getFieldId(p,"leftMargin","I"),Ae=t.getFieldId(p,"topMargin","I"),Ke=t.getFieldId(p,"rightMargin","I"),Z=t.getFieldId(p,"bottomMargin","I"),ge=t.getFieldId(s,"mActivities","Landroid/util/ArrayMap;"),ye=t.getFieldId(c,"activity","Landroid/app/Activity;"),Q=t.setField("int32"),Se=En(t,e,f),ke=ue(t,Se,_),A=t.getArrayLength(ke),$=null;for(let he=0;he<A;he+=1){let Ge=t.getObjectArrayElement(ke,he),Oe=t.stringFromJni(Ge);if(Oe.includes(rs)&&Oe.includes("MainMapActivity")){$=ue(t,Se,h,["pointer"],Ge),t.deleteLocalRef(Ge);break}t.deleteLocalRef(Ge)}if(t.deleteLocalRef(ke),t.deleteLocalRef(Se),$===null)return H("hook_waiting_target reason=main_root_missing"),"target_not_ready";let fe=null,w=null,j=null;function U(he){let Ge=Me(t,he,m),Oe=lp(t,he,Ge,M,N),Ht=dp(Oe);if(Oe==="android:id/content"?fe=t.newLocalRef(he):Ht==="map_surface"?w=t.newLocalRef(he):Ht==="ui_surface"&&(j=t.newLocalRef(he)),!t.isInstanceOf(he,r))return;let In=Me(t,he,v);for(let je=0;je<In;je+=1){let co=ue(t,he,R,["int32"],je);U(co),t.deleteLocalRef(co)}}if(U($),fe===null||w===null||j===null)return H(`apply_waiting reason=surface_missing content=${fe!==null} map=${w!==null} ui=${j!==null}`),fe!==null&&t.deleteLocalRef(fe),w!==null&&t.deleteLocalRef(w),j!==null&&t.deleteLocalRef(j),t.deleteLocalRef($),"retry";let z=Me(t,$,y),G=Me(t,$,E),q=Me(t,fe,y),He=Me(t,fe,E),[pe,ze]=io(t,fe,C),rt=z-pe-q,Qe=G-ze-He,ht=`${z}x${G}:${pe},${ze},${rt},${Qe}`;if(z<=0||G<=0||q<=0||He<=0)return H(`apply_waiting reason=layout_not_ready geometry=${ht}`),t.deleteLocalRef(fe),t.deleteLocalRef(w),t.deleteLocalRef(j),t.deleteLocalRef($),"retry";if(z!==1920||G!==1080||!(pe===Je&&ze===nt&&rt===to&&Qe===no)&&!(pe===0&&ze===0&&rt===0&&Qe===0))return H(`geometry_rejected actual=${ht} expected=1920x1080:88,80,0,88 or=1920x1080:0,0,0,0`),t.deleteLocalRef(fe),t.deleteLocalRef(w),t.deleteLocalRef(j),t.deleteLocalRef($),"fatal";function Gt(he,Ge,Oe,Ht,In){let je=ue(t,he,O);Q(t.handle,je,se,Ge),Q(t.handle,je,ee,Oe),t.isInstanceOf(je,p)&&(Q(t.handle,je,ie,Ht),Q(t.handle,je,Ae,In),Q(t.handle,je,Ke,0),Q(t.handle,je,Z,0)),Ee(t,he,x,["pointer"],je),t.deleteLocalRef(je)}let Jt=z-Je-to,ve=G-nt-no,ce=`${z}x${G}:${Je},${nt},${to},${no}`;Gt(w,z,G,0,0),Gt(j,Jt,ve,Je,nt);let Y=null,Re=En(t,s,P),Te=oo(t,Re,ge),we=Me(t,Te,V);for(let he=0;he<we;he+=1){let Ge=ue(t,Te,F,["int32"],he),Oe=oo(t,Ge,ye);if(!Oe.isNull()&&t.getObjectClassName(Oe)==="com.autonavi.amapauto.MainMapActivity"&&(Y=t.newLocalRef(Oe)),Oe.isNull()||t.deleteLocalRef(Oe),t.deleteLocalRef(Ge),Y!==null)break}if(t.deleteLocalRef(Te),t.deleteLocalRef(Re),Y===null)return H("apply_failed reason=main_activity_missing"),t.deleteLocalRef(fe),t.deleteLocalRef(w),t.deleteLocalRef(j),t.deleteLocalRef($),"fatal";let $e=ue(t,Y,L);Ee(t,$e,te,["int32"],ep|tp),Ee(t,$e,B,["int32"],np),Ee(t,$e,oe,["int32"],0),Ee(t,$e,ae,["int32"],0),Ee(t,$e,X,["uint8"],0);let le=Me(t,$,T),ot=le&~Yf|Xf;Ee(t,$,I,["int32"],ot);let _t=up(t,fe,w,j);return cs=_t.mode,ro=Number(t.staticVaMethod("int32",["pointer"])(t.handle,l,D,$)),t.throwIfExceptionPending(),$t(Of,"installed"),$t(jf,String(Process.id)),$t(Pf,ns),$t(Ff,"HUAQIN"),$t(Df,ce),H(`immersive_applied geometry=${ce} source=${ht} system_ui_before=0x${le.toString(16)} system_ui_after=0x${ot.toString(16)}`),H(`edge_overlays_ready mode=${_t.mode} top_gradient=${os} left_fill=${is} parent=${_t.parentGeometry} ui=${_t.uiClass} raised=${_t.uiRaised} created=${_t.created}`),t.deleteLocalRef($e),t.deleteLocalRef(Y),t.deleteLocalRef(fe),t.deleteLocalRef(w),t.deleteLocalRef(j),t.deleteLocalRef($),"applied"}function ds(t){if(t.isNull())throw new Error("main_looper_pointer_null");let e=t.add($f).readS32();if(e<0)throw new Error(`main_looper_wake_fd_invalid:${e}`);let n=Number(ip(e,ls,8));if(n!==8)throw new Error(`main_looper_eventfd_write_failed:fd=${e},written=${n}`)}function pp(t){Ct.vm.perform(()=>{let e=Ct.vm.tryGetEnv();if(e===null){H("main_queue_bootstrap_wake_failed reason=jni_env_unavailable");return}try{let n=e.findClass("android/os/Looper"),r=e.findClass("android/os/MessageQueue"),o=e.getStaticMethodId(n,"getMainLooper","()Landroid/os/Looper;"),i=e.getFieldId(n,"mQueue","Landroid/os/MessageQueue;"),s=e.getFieldId(r,"mPtr","J"),c=En(e,n,o),a=oo(e,c,i),l=e.getField("int64")(e.handle,a,s);e.throwIfExceptionPending();let d=ptr(l.toString()),u=d.add(4).readPointer();t(u),ds(u),e.deleteLocalRef(a),e.deleteLocalRef(c),H(`main_queue_bootstrap_wake_requested queue=${d} looper=${u}`)}catch(n){H(`main_queue_bootstrap_wake_failed error=${n}`)}})}H(`native_loaded pid=${Process.id} arch=${Process.arch}`);try{sp()}catch(t){H(`cross_hook_failed method=install error=${t}`)}if(!Ct.available)H("java_bridge_loaded_but_vm_unavailable");else{H(`java_available android=${Ct.androidVersion}`);try{let t=!1,e=!1,n=!1,r=0,o=0,i=!1,s=null,c=!1,a=0,l=Process.enumerateModules().find(u=>u.path===Yi);if(l===void 0)throw new Error(`main_looper_module_missing:${Yi}`);let d=l.getExportByName(Xi);Interceptor.attach(d,{onEnter(u){Process.getCurrentThreadId()===Process.id&&(s=u[0])},onLeave(){if(Process.getCurrentThreadId()!==Process.id||n)return;i||(i=!0,H(`main_looper_callback_enter tid=${Process.getCurrentThreadId()}`));let u=Date.now(),p=!t&&!e&&u>=r,f=t&&u>=o;if(!p&&!f)return;let _=Ct.vm.tryGetEnv();if(_===null){p&&(r=u+500,H("apply_waiting reason=jni_env_unavailable"));return}n=!0;try{if(p){let m=ts(_);m==="applied"?(t=!0,o=u+Qi,H(`hooks_installed version=${ns} profile=HUAQIN`)):m==="fatal"?e=!0:(r=u+500,H(`hook_waiting_target reason=${m}`));return}o=u+Qi;let h=fp(_);if(h===null)return;if(h.mode!==cs||h.rootHash!==ro){let m=h.rootHash!==ro?"activity_recreated":"ui_mode_changed";H(`gradient_refresh_requested trigger=${m} mode=${h.mode} root=${h.rootHash}`),ts(_)==="applied"&&H(`gradient_refresh_completed trigger=${m} mode=${h.mode}`)}}catch(h){p?(e=!0,H(`apply_failed error=${h}`)):H(`gradient_refresh_failed error=${h}`)}finally{n=!1}}}),setInterval(()=>{let u=Date.now(),p=!t&&!e&&u>=r,f=t&&u>=o;if(!(s===null||!p&&!f||u-a<250))try{ds(s),a=u,c||(c=!0,H("main_looper_wake_requested"))}catch(_){e=!t,H(`main_looper_wake_failed error=${_}`)}},250),H(`main_looper_hook_installed path=${l.path} symbol=${Xi}`),setImmediate(()=>pp(u=>{s=u}))}catch(t){H(`apply_failed reason=main_looper_hook_failed error=${t}`)}}})();
/* LINGFANS_SCRIPT_ID: amapauto_immersive_huaqin_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-amapauto_immersive_huaqin_hook@3d9fb1a472ac9799 */
/* LINGFANS_PLAN_BINDING: plan.amapauto_immersive|runtime.amapauto_immersive.7cfcfe266a316f6e */
