"use strict";(()=>{var ha=Object.defineProperty;var _a=(t,e)=>{for(var n in e)ha(t,n,{get:e[n],enumerable:!0})};var Pe=[],Te=[],xn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=xn.length;t<e;++t)Pe[t]=xn[t],Te[xn.charCodeAt(t)]=t;Te[45]=62;Te[95]=63;function ma(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function ga(t,e,n){return(e+n)*3/4-n}function To(t){let e=ma(t),n=e[0],r=e[1],o=new Uint8Array(ga(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Te[t.charCodeAt(l)]<<18|Te[t.charCodeAt(l+1)]<<12|Te[t.charCodeAt(l+2)]<<6|Te[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Te[t.charCodeAt(l)]<<2|Te[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Te[t.charCodeAt(l)]<<10|Te[t.charCodeAt(l+1)]<<4|Te[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function ya(t){return Pe[t>>18&63]+Pe[t>>12&63]+Pe[t>>6&63]+Pe[t&63]}function ba(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(ya(i))}return r.join("")}function Pn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(ba(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Pe[i>>2]+Pe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Pe[i>>10]+Pe[i>>4&63]+Pe[i<<2&63]+"=")}return r.join("")}function Ct(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=n?o-1:0,p=n?-1:1,u=t[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function On(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=h*128}var Sa={INSPECT_MAX_BYTES:50},Rn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Ue(t){if(t>Rn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return $n(t)}return xo(t,e,n)}g.poolSize=8192;function xo(t,e,n){if(typeof t=="string")return Ca(t,e);if(ArrayBuffer.isView(t))return Ia(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Fn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=Aa(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return xo(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function Po(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function wa(t,e,n){return Po(t),t<=0?Ue(t):e!==void 0?typeof n=="string"?Ue(t).fill(e,n):Ue(t).fill(e):Ue(t)}g.alloc=function(t,e,n){return wa(t,e,n)};function $n(t){return Po(t),Ue(t<0?0:Un(t)|0)}g.allocUnsafe=function(t){return $n(t)};g.allocUnsafeSlow=function(t){return $n(t)};function Ca(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Oo(t,e)|0,r=Ue(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function jn(t){let e=t.length<0?0:Un(t.length)|0,n=Ue(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Ia(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Fn(e.buffer,e.byteOffset,e.byteLength)}return jn(t)}function Fn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function Aa(t){if(g.isBuffer(t)){let e=Un(t.length)|0,n=Ue(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ue(0):jn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return jn(t.data)}function Un(t){if(t>=Rn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Rn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Oo(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Dn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return zo(t).length;default:if(o)return r?-1:Dn(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=Oo;function La(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Fa(this,e,n);case"utf8":case"utf-8":return jo(this,e,n);case"ascii":return Ra(this,e,n);case"latin1":case"binary":return ja(this,e,n);case"base64":return Pa(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Da(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function We(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)We(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)We(this,n,n+3),We(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)We(this,n,n+7),We(this,n+1,n+6),We(this,n+2,n+5),We(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?jo(this,0,e):La.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=Sa.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function Ro(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:No(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):No(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function No(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(t,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return Ro(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return Ro(this,e,n,r,!1)};function Ta(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function Na(t,e,n,r){return qt(Dn(e,t.length-n),t,n,r)}function ka(t,e,n,r){return qt(Ba(e),t,n,r)}function Ma(t,e,n,r){return qt(zo(e),t,n,r)}function xa(t,e,n,r){return qt(za(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Ta(this,e,n,r);case"utf8":case"utf-8":return Na(this,e,n,r);case"ascii":case"latin1":case"binary":return ka(this,e,n,r);case"base64":return Ma(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return xa(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Pa(t,e,n){return e===0&&n===t.length?Pn(t):Pn(t.slice(e,n))}function jo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return Oa(r)}var ko=4096;function Oa(t){let e=t.length;if(e<=ko)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=ko));return n}function Ra(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function ja(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Fa(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Ja[t[i]];return o}function Da(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function me(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||me(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||me(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||me(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||me(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||me(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,ut(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,ut(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||me(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||me(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||me(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||me(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||me(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||me(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,ut(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,ut(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&It(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||me(e,4,this.length),Ct(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||me(e,4,this.length),Ct(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||me(e,8,this.length),Ct(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||me(e,8,this.length),Ct(this,e,!1,52,8)};function we(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;we(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;we(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Fo(t,e,n,r,o){Bo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Do(t,e,n,r,o){Bo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return Fo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return Do(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);we(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);we(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return Fo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return Do(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function $o(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Uo(t,e,n,r,o){return e=+e,n=n>>>0,o||$o(t,e,n,4,34028234663852886e22,-34028234663852886e22),On(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return Uo(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return Uo(this,e,n,!1,r)};function Vo(t,e,n,r,o){return e=+e,n=n>>>0,o||$o(t,e,n,8,17976931348623157e292,-17976931348623157e292),On(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return Vo(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return Vo(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var dt={};function Vn(t,e,n){dt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Vn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Vn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Vn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=Mo(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=Mo(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Mo(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function $a(t,e,n){ut(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&It(e,t.length-(n+1))}function Bo(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new dt.ERR_OUT_OF_RANGE("value",l,t)}$a(r,o,i)}function ut(t,e){if(typeof t!="number")throw new dt.ERR_INVALID_ARG_TYPE(e,"number",t)}function It(t,e,n){throw Math.floor(t)!==t?(ut(t,n),new dt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new dt.ERR_BUFFER_OUT_OF_BOUNDS:new dt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Ua=/[^+/0-9A-Za-z-_]/g;function Va(t){if(t=t.split("=")[0],t=t.trim().replace(Ua,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Dn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Ba(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function za(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function zo(t){return To(Va(t))}function qt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Ja=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var hn={};_a(hn,{ArtMethod:()=>sn,ArtStackVisitor:()=>Er,DVM_JNI_ENV_OFFSET_SELF:()=>ui,HandleVector:()=>xt,VariableSizedHandleScope:()=>Pt,backtrace:()=>Rr,deoptimizeBootImage:()=>Ur,deoptimizeEverything:()=>$r,deoptimizeMethod:()=>Dr,ensureClassInitialized:()=>pd,getAndroidApiLevel:()=>pe,getAndroidVersion:()=>Ot,getApi:()=>Q,getArtApexVersion:()=>Tr,getArtClassSpec:()=>kr,getArtFieldSpec:()=>fn,getArtMethodSpec:()=>Ie,getArtThreadFromEnv:()=>pn,getArtThreadSpec:()=>ht,makeArtClassLoaderVisitor:()=>Or,makeArtClassVisitor:()=>Pr,makeMethodMangler:()=>su,makeObjectVisitorPredicate:()=>Br,revertGlobalPatches:()=>jr,translateMethod:()=>au,withAllArtThreadsSuspended:()=>xr,withRunnableArtThread:()=>Ne});var{pageSize:Bn,pointerSize:Ga}=Process,zn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Bn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Bn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Bn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Jo(o.sub(e)),l=Jo(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Jo(t){let e=Ga===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function Jn(t){return new zn(t)}function Ee(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Wt={v1_0:805371904,v1_2:805372416},Kt={canTagObjects:1},{pointerSize:Ha}=Process,Za={exceptions:"propagate"};function Ve(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Ve.prototype.deallocate=At(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Ve.prototype.getLoadedClasses=At(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);Ee("EnvJvmti::getLoadedClasses",r)});Ve.prototype.iterateOverInstancesOfClass=At(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);Ee("EnvJvmti::iterateOverInstancesOfClass",i)});Ve.prototype.getObjectsWithTags=At(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);Ee("EnvJvmti::getObjectsWithTags",s)});Ve.prototype.addCapabilities=At(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function At(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Ha).readPointer(),e,n,Za));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Be(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function ye(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var Qt=Process.pointerSize,He=2,qa=28,Wa=34,Ka=37,Qa=40,Ya=43,Xa=46,el=49,tl=52,nl=55,rl=58,ol=61,il=64,sl=67,al=70,ll=73,cl=76,dl=79,ul=82,fl=85,pl=88,hl=91,_l=114,ml=117,gl=120,yl=123,bl=126,El=129,vl=132,Sl=135,wl=138,Cl=141,Il=95,Al=96,Ll=97,Tl=98,Nl=99,kl=100,Ml=101,xl=102,Pl=103,Ol=104,Rl=105,jl=106,Fl=107,Dl=108,$l=109,Ul=110,Vl=111,Bl=112,zl=145,Jl=146,Gl=147,Hl=148,Zl=149,ql=150,Wl=151,Kl=152,Ql=153,Yl=154,Xl=155,ec=156,tc=157,nc=158,rc=159,oc=160,ic=161,sc=162,ac={pointer:Wa,uint8:Ka,int8:Qa,uint16:Ya,int16:Xa,int32:el,int64:tl,float:nl,double:rl,void:ol},lc={pointer:il,uint8:sl,int8:al,uint16:ll,int16:cl,int32:dl,int64:ul,float:fl,double:pl,void:hl},cc={pointer:_l,uint8:ml,int8:gl,uint16:yl,int16:bl,int32:El,int64:vl,float:Sl,double:wl,void:Cl},dc={pointer:Il,uint8:Al,int8:Ll,uint16:Tl,int16:Nl,int32:kl,int64:Ml,float:xl,double:Pl},uc={pointer:Ol,uint8:Rl,int8:jl,uint16:Fl,int16:Dl,int32:$l,int64:Ul,float:Vl,double:Bl},fc={pointer:zl,uint8:Jl,int8:Gl,uint16:Hl,int16:Zl,int32:ql,int64:Wl,float:Kl,double:Ql},pc={pointer:Yl,uint8:Xl,int8:ec,uint16:tc,int16:nc,int32:rc,int64:oc,float:ic,double:sc},Ho={exceptions:"propagate"},Gn=null,nr=[];E.dispose=function(t){nr.forEach(t.deleteGlobalRef,t),nr=[]};function Ke(t){return nr.push(t),t}function Yt(t){return Gn===null&&(Gn=t.handle.readPointer()),Gn}function O(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Yt(this).add(t*Qt).readPointer(),e,n,Ho));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=O(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=O(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,hc(this.vm,e)),o};function hc(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=O(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=O(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=O(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=O(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=O(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=O(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=O(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=O(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=O(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=O(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=O(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=O(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=O(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=O(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=O(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=O(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=O(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=O(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=O(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=O(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=O(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=O(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=O(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=O(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=O(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=O(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=O(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=O(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=O(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=O(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=O(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=O(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=O(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=O(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=O(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=O(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=O(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=O(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=O(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=O(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=O(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=O(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=O(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=O(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=O(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=O(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=O(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=O(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=O(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=O(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=O(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=O(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=O(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseByteArrayElements=O(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseCharArrayElements=O(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseShortArrayElements=O(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseIntArrayElements=O(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseLongArrayElements=O(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseFloatArrayElements=O(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.releaseDoubleArrayElements=O(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,He)});E.prototype.getByteArrayRegion=O(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=O(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=O(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=O(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=O(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=O(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=O(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=O(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=O(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=O(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=O(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=O(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=O(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=O(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Go=new Map;function Xt(t,e,n,r){return or(this,"p",mc,t,e,n,r)}function rr(t,e,n,r){return or(this,"v",gc,t,e,n,r)}function _c(t,e,n,r){return or(this,"n",yc,t,e,n,r)}function or(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Go.get(l);return a===void 0&&(a=n(t,r,o,i,Ho),Go.set(l,a)),a}function mc(t,e,n,r,o){return new NativeFunction(Yt(t).add(e*Qt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function gc(t,e,n,r,o){return new NativeFunction(Yt(t).add(e*Qt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function yc(t,e,n,r,o){return new NativeFunction(Yt(t).add(e*Qt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return rr.call(this,qa,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=ac[t];if(r===void 0)throw new Error("Unsupported type: "+t);return rr.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=lc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return _c.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=cc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return rr.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=dc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=fc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,t,[])};E.prototype.setField=function(t){let e=uc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=pc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Xt.call(this,e,"void",[t])};var Hn=null;E.prototype.javaLangClass=function(){if(Hn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Hn={handle:Ke(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Hn};var Zn=null;E.prototype.javaLangObject=function(){if(Zn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Zn={handle:Ke(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Zn};var qn=null;E.prototype.javaLangReflectConstructor=function(){if(qn===null){let t=this.findClass("java/lang/reflect/Constructor");try{qn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return qn};var Wn=null;E.prototype.javaLangReflectMethod=function(){if(Wn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Wn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Wn};var Kn=null;E.prototype.javaLangReflectField=function(){if(Kn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Kn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Kn};var Qn=null;E.prototype.javaLangReflectTypeVariable=function(){if(Qn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Qn={handle:Ke(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Qn};var Yn=null;E.prototype.javaLangReflectWildcardType=function(){if(Yn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Yn={handle:Ke(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Yn};var Xn=null;E.prototype.javaLangReflectGenericArrayType=function(){if(Xn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Xn={handle:Ke(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Xn};var er=null;E.prototype.javaLangReflectParameterizedType=function(){if(er===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);er={handle:Ke(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return er};var tr=null;E.prototype.javaLangString=function(){if(tr===null){let t=this.findClass("java/lang/String");try{tr={handle:Ke(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return tr};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var Zo=65542,ft=Process.pointerSize,ir=Process.getCurrentThreadId(),Qe=new Map,Lt=new Map;function Oe(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*ft).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*ft).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*ft).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),Qe.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===ir;if(p||this.unlink(a),!f&&!p){let u=Qe.get(a);Qe.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(ft);return Ee("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){Ee("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();Qe.has(l)&&Qe.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(ft),c=o(e,a,Zo);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return Ee("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(Zo);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(ft);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=Lt.get(l);c===void 0?Lt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=Lt.get(l);a[1]===1?Lt.delete(l):a[1]--};function s(l){let a=Lt.get(l);return a===void 0?null:a[0]}i.call(this)}Oe.dispose=function(t){Qe.get(ir)===!0&&(Qe.delete(ir),t.detachCurrentThread())};var bc=4,w=Process.pointerSize,{readU32:Ec,readPointer:vc,writeU32:Sc,writePointer:wc}=NativePointer.prototype,Cc=1,Ic=8,Ac=16,rn=256,Lc=524288,Tc=2097152,di=1073741824,Nc=524288,kc=134217728,qo=1048576,Mc=2097152,xc=268435456,Pc=268435456,Oc=0,mr=3,gr=5,Lr=ptr(1).not(),Rc=2147467263,jc=4294963200,un=17*w,Fc=18*w,ui=12,Dc=112,$c=116,Uc=0,ar=56,Wo=4,Vc=8,Bc=10,zc=12,Jc=14,Gc=28,Hc=36,Zc=0,qc=1,Wc=2,Kc=3,Qc=4,Yc=5,Xc=6,ed=7,Ko=2147483648,td=28,Mt=3*w,nd=3*w,rd=1,od=1,fi=ye(_d),id=ye(Td),Ie=ye(kd),ht=ye(Md),sd=ye(xd),ad=ye(Vd),Ot=ye(jd),pi=ye(Fd),pe=ye(Dd),Tr=ye($d),ld=ye(Gd),cd=Process.arch==="ia32"?Mu:ku,ae={exceptions:"propagate"},Tt={},lr=null,cr=null,hi=null,he=null,Nr=[],on=new Map,_i=[],dr=null,Qo=0,Yo=!1,Xo=!1,Nt=null,dd=[],ur=null,en=null;function Q(){return lr===null&&(lr=ud()),lr}function ud(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],ae)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],ae)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;pe()>=26?_=cd(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],ae),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],ae);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],ae);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],ae);this["art::gc::Heap::GetInstances"]=function(h,m,y,v,I){_(h,m,y,0,v,I)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=nn(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Jd(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=nn(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=nn(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=nn(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],ae)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],ae);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],ae);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],ae);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],ae):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(w),f=Memory.alloc(bc);if(Ee("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=pe(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(w).readPointer();o.artRuntime=h;let m=fi(o),y=m.offset,v=y.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,Tr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let A=h.add(y.classLinker).readPointer(),L=Nd(h,m).offset,F=A.add(L.quickResolutionTrampoline).readPointer(),R=A.add(L.quickImtConflictTrampoline).readPointer(),P=A.add(L.quickGenericJniTrampoline).readPointer(),S=A.add(L.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:A,quickResolutionTrampoline:F,quickImtConflictTrampoline:R,quickGenericJniTrampoline:P,quickToInterpreterBridgeTrampoline:S};let M=new Oe(o);o.artQuickGenericJniTrampoline=fr(P,M),o.artQuickToInterpreterBridge=fr(S,M),o.artQuickResolutionTrampoline=fr(F,M),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Cu(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Iu(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),he=qd(o,M),Nu(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[fd(M,this.artRuntime)]),j[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],ae),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],ae),hi=r?wr:Cr,o}function fd(t,e){let n=null;return t.perform(()=>{let r=Q().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(w);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Wt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Ve(a,t);let c=Memory.alloc(8);c.writeU64(Kt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function pd(t,e){Q().flavor==="art"&&t.getClassName(e)}function hd(t){return{offset:w===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function _d(t){let e=t.vm,n=t.artRuntime,r=w===4?200:384,o=r+100*w,i=pe(),s=pi(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=w)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*w],u=d-w):i>=30||s==="R"?(p=[d-3*w,d-4*w],u=d-w):i>=29?p=[d-2*w]:i>=27?p=[d-Mt-3*w]:p=[d-Mt-2*w];for(let _ of p){let h=_-w,m=h-w,y;l?y=m-9*w:i>=24?y=m-8*w:i>=23?y=m-7*w:y=m-4*w;let v={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(mi(n,v)!==null){a=v;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=Tr()>=36e7;return a.offset.instrumentation=c?vd(t):gd(t),a.offset.jniIdsIndirection=Id(t),a}var md={ia32:ei,x64:ei,arm:yd,arm64:bd};function gd(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Be(e,md[Process.arch],{limit:30})}function ei(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function yd(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function bd(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Ed={ia32:ti,x64:ti,arm:Sd,arm64:wd};function vd(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Be(e,Ed[Process.arch],{limit:30})}function ti(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Sd(t){return null}function wd(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Cd={ia32:ni,x64:ni,arm:Ad,arm64:Ld};function Id(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Be(e,Cd[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function ni(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Ad(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Ld(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Td(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${w}-${pe()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Nd(t,e){let n=mi(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function mi(t,e){if(cr!==null)return cr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=w===4?100:200,l=s+100*w,a=pe(),c=null;for(let d=s;d!==l;d+=w)if(o.add(d).readPointer().equals(i)){let p;a>=30||pi()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*w,_;a>=23?_=u-2*w:_=u-3*w,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-w,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+w}};break}return c!==null&&(cr=c),c}function kr(t){let n=null;return t.perform(r=>{let o=fn(t),i=Ie(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:w,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,_)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},c=(p,u,_,h)=>{try{let m=a(p,u,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let v=0;v!==y;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Ne(t,r,P=>{p=Q()["art::JavaVMExt::DecodeGlobal"](t,P,f)});let u=ii(r.getFieldId(f,"name","Ljava/lang/String;")),_=ii(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,m=-1;for(let P=0;P!==256;P+=4)h===-1&&c(p,P,_,s)&&(h=P),m===-1&&c(p,P,u,s)&&(m=P);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,v=m,I=-1,A=Fr(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let P=0;P!==256;P+=4)I===-1&&c(p,P,A,l)&&(I=P);if(I===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let L=-1,R=a(p,I,l.artArrayLengthSize).length;for(let P=I;P!==256;P+=4)if(p.add(P).readU16()===R){L=P;break}if(L===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:I,sfields:y,copiedMethodsOffset:L}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function kd(t){let e=Q(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Fr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=pe(),d=c<=21?8:w,f=Cc|Ic|Ac|rn,p=~(di|xc|Mc)>>>0,u=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let I=i.add(v);if(u===null){let A=I.readPointer();A.compare(l)>=0&&A.compare(a)<0&&(u=v,h--)}_===null&&(I.readU32()&p)===f&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+w,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function fn(t){let e=pe();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Md(t){let e=pe(),n;return t.perform(r=>{let o=pn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let p=144;p!==256;p+=w)if(o.add(p).readPointer().equals(i)){l=p-6*w,d=p-4*w,f=p+2*w,e<=22&&(l-=w,s=l-w-9*8-3*4,a=p+6*w,d-=w,f-=w),c=p+9*w,e<=22&&(c+=2*w+4,w===8&&(c+=4)),e>=23&&(c+=w);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),n}function xd(){return pe()>=23?{offset:{topQuickFrame:0,link:w}}:{offset:{topQuickFrame:2*w,link:0}}}var Pd={ia32:ri,x64:ri,arm:Od,arm64:Rd};function fr(t,e){let n;return e.perform(r=>{let o=pn(r),i=Pd[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function ri(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function Od(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Rd(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function pn(t){return t.handle.add(w).readPointer()}function jd(){return Mr("ro.build.version.release")}function Fd(){return Mr("ro.build.version.codename")}function Dd(){return parseInt(Mr("ro.build.version.sdk"),10)}function $d(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):oi()}catch{return oi()}}function oi(){return pe()*1e7}var pr=null,Ud=92;function Mr(t){pr===null&&(pr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ae));let e=Memory.alloc(Ud);return pr(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ne(t,e,n){let r=ad(t,e),o=pn(e).toString();if(Tt[o]=n,r(e.handle),Tt[o]!==void 0)throw delete Tt[o],new Error("Unable to perform state transition; please file a bug")}function Vd(t,e){let n=new NativeCallback(Bd,"void",["pointer"]);return bi(t,e,n)}function Bd(t){let e=t.toString(),n=Tt[e];delete Tt[e],n(t)}function xr(t){let e=Q(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var yr=class{constructor(e){let n=Memory.alloc(4*w),r=n.add(w);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*w).writePointer(o),this.handle=n,this._onVisit=o}};function Pr(t){return Q()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new yr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var br=class{constructor(e){let n=Memory.alloc(4*w),r=n.add(w);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*w).writePointer(o),this.handle=n,this._onVisit=o}};function Or(t){return new br(t)}var zd={"include-inlined-frames":0,"skip-inlined-frames":1},Er=class{constructor(e,n,r,o=0,i=!0){let s=Q(),l=512,a=3*w,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,zd[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*w).writePointer(f),this.handle=c,this._onVisitFrame=f;let p=c.add(w===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(w),this._curQuickFramePc=p.add(2*w),this._curOatQuickMethodHeader=p.add(3*w),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Q()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new sn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new cn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},sn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new cn;return Q()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Jd(t){return function(e){let n=Memory.alloc(12);return ld(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Gd(t){let e=NULL;switch(Process.arch){case"ia32":e=pt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=pt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=pt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=pt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ae)}var Hd={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},vr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function pt(t,e){dr===null&&(dr=Memory.alloc(Process.pageSize));let n=dr.add(Qo),r=Process.arch,o=vr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Qo+=t,r==="arm"?n.or(1):n}function Zd(t,e){Wd(e),eu(e)}function qd(t,e){let n=ht(e).offset,r=sd().offset,o=`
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
`,i=8,s=w,l=w,a=w,d=Memory.alloc(i+s+l+a),f=d.add(i),p=f.add(s),u=p.add(l),_=t.find(w===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Wd(t){Xo||(Xo=!0,Kd(t),Qd(),Yd(),Xd())}function Kd(t){let e=Q();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new ln(r);o.activate(t),_i.push(o)})}function Qd(){let t=Q(),e=pe(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,he.hooks.Interpreter.doCall)}function Yd(){let t=Q(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Ie(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){he.replacedMethods.synchronize(i,r,o)}})}function Xd(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Q(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Ie(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){he.replacedMethods.synchronize(c,l,a)});return}}function eu(t){if(Yo)return;if(Yo=!0,!nu()){let{getOatQuickMethodHeaderImpl:i}=he;if(i===null)return;try{Interceptor.replace(i,he.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=pe(),n=null,r=Q();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,he.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,he.hooks.Gc.runFlip)}var tu={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:hr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:hr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:hr}],instrument:ou},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:_r},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:_r},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:_r}],instrument:iu}};function hr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),Be(d.or(1),p,{limit:3});function p(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function _r({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Be(c,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:_}=p.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function nu(){if(pe()<31)return!1;let t=tu[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=ru})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Q().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function ru(){return{}}var an=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function ou({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(he.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Nr.push(new an(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function iu({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let _=0;_!==f;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(he.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=f-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Nr.push(new an(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function su(t){return new hi(t)}function au(t){return he.replacedMethods.translate(t)}function Rr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Nt===null&&(Nt=lu(t,r)),Nt.backtrace(r,n)}function lu(t,e){let n=Q(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:he.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ae),s=new NativeFunction(o._destroy,"void",["pointer"],ae),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=bi(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let _=i(p,u),h=new Sr(_);return Script.bindWeak(h,f.bind(null,_)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var Sr=class{constructor(e){this.handle=e}get id(){return Nt.getId(this.handle)}get frames(){return Nt.getFrames(this.handle)}};function jr(){on.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),on.clear();for(let t of _i.splice(0))t.deactivate();for(let t of Nr.splice(0))t.revert()}function Fr(t){return gi(t,"art::jni::JniIdManager::DecodeMethodId")}function ii(t){return gi(t,"art::jni::JniIdManager::DecodeFieldId")}function gi(t,e){let n=Q(),r=fi(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==Oc){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var cu={ia32:du,x64:uu,arm:fu,arm64:pu};function du(t,e,n,r,o){let i=ht(o).offset,s=Ie(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(he.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function uu(t,e,n,r,o){let i=ht(o).offset,s=Ie(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(he.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function fu(t,e,n,r,o){let i=Ie(o).offset,s=e.and(Lr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),f=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(he.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function pu(t,e,n,{availableScratchRegs:r},o){let i=Ie(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(he.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var hu={ia32:si,x64:si,arm:_u,arm64:mu};function si(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function _u(t,e,n){let r=t.and(Lr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function mu(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var gu={ia32:5,x64:16,arm:8,arm64:16},ln=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Lr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=vr[Process.arch],o=Hd[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let _ of[p,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,f.delete(m)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){en===null&&(en=Jn(w===4?128:256));let e=gu[Process.arch],n,r,o=1,i={};if(w===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Rc):Process.arch==="arm64"&&(n=8,s=jc,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=en.allocateSlice(r,o),i}_destroyTrampoline(){en.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=cu[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=hu[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=vr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function yu(t){let e=Q(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var wr=class{constructor(e){let n=Fr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=ai(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Pc)!==0&&bu()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*w).readPointer(),this.originalMethod=ai(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=vu(c,o);this.replacementMethodId=d,tn(d,{jniCode:e,accessFlags:(a&~(Tc|Lc|qo)|rn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=di|kc|qo;(a&rn)===0&&(f|=Nc),tn(c,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&tn(c,{quickCode:i.artQuickToInterpreterBridge},o),!yu(p)){let u=new ln(p);u.activate(o),this.interceptor=u}he.replacedMethods.set(c,d),Zd(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;tn(n,this.originalMethod,e),he.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function bu(){return pe()<28}function ai(t,e){let r=Ie(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?Ec:vc;return o[i]=a.call(l),o},{})}function tn(t,e,n){let o=Ie(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?Sc:wc).call(l,e[i])})}var Cr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,ar);let l=r.reduce((p,u)=>p+u.size,0);n&&l++;let a=(s.add(Wo).readU32()|rn)>>>0,c=l,d=0,f=l;s.add(Wo).writeU32(a),s.add(Bc).writeU16(c),s.add(zc).writeU16(d),s.add(Jc).writeU16(f),s.add(Hc).writeU32(Eu(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,ar)}resolveTarget(e,n,r,o){let i=r.handle.add(ui).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(Uc).readPointer():l=s;let a=l.toString(16),c=on.get(a);if(c===void 0){let p=l.add($c),u=l.add(Dc),_=p.readPointer(),h=u.readS32(),m=h*w,y=Memory.alloc(2*m);Memory.copy(y,_,m),p.writePointer(y),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},on.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,ar);let p=c.shadowVtableCount++;c.shadowVtable.add(p*w).writePointer(f),f.add(Vc).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function Eu(t){if(Process.arch!=="ia32")return Ko;let e=t.add(Gc).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Ko;let n;switch(e[0]){case"V":n=Zc;break;case"F":n=qc;break;case"D":n=Wc;break;case"J":n=Kc;break;case"Z":case"B":n=ed;break;case"C":n=Xc;break;case"S":n=Yc;break;default:n=Qc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<td|r}function vu(t,e){let n=Q();if(pe()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Ie(e).size)}function Dr(t,e,n){yi(t,e,gr,n)}function $r(t,e){yi(t,e,mr)}function Ur(t,e){let n=Q();if(pe()<26)throw new Error("This API is only available on Android >= 8.0");Ne(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function yi(t,e,n,r){let o=Q();if(pe()<24)throw new Error("This API is only available on Android >= 7.0");Ne(t,e,i=>{if(pe()<30){if(!o.isJdwpStarted()){let l=Su(o);dd.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+w);switch(s.writeU32(n),n){case mr:break;case gr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(id().offset.deoptimizationEnabled).readU8()||l(s)),n){case mr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case gr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Ir=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=li(),i=li();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Su(t){let e=new Ir;t["art::Dbg::SetJdwpAllowed"](1);let n=wu();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function wu(){let t=pe()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Mt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Mt).writeU16(i),l}function li(){ur===null&&(ur=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(ur(rd,od,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Cu(t){let e=hd().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Iu(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Au={ia32:ci,x64:ci,arm:Lu,arm64:Tu};function bi(t,e,n){let r=Q(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(un).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Fc).readPointer();let c=Au[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=ht(t).offset,p=f.exception,u=new Set,_=f.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+w),u.add(h+2*w));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,v=>{d=c(v,y,i,l,p,u,n)}),d._code=y,d._callback=n,d}function ci(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:L,end:F})=>h.compare(L)>=0&&h.compare(F)<0))continue;let y=h.toString(),v={begin:h},I=null,A=!1;do{if(h.equals(r)){A=!0;break}let L=Instruction.parse(h);I=L;let F=l[L.address.toString()];if(F!==void 0){delete l[F.begin.toString()],l[y]=F,F.begin=v.begin,v=null;break}let R=null;switch(L.mnemonic){case"jmp":R=ptr(L.operands[0].value),A=!0;break;case"je":case"jg":case"jle":case"jne":case"js":R=ptr(L.operands[0].value);break;case"ret":A=!0;break}R!==null&&(a.add(R.toString()),c.push(R),c.sort((P,S)=>P.compare(S))),h=L.next}while(!A);v!==null&&(v.end=I.address.add(I.size),l[y]=v)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,m)=>h.begin.compare(m.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,p),v;for(;(v=y.readOne())!==0;){let I=y.input,{mnemonic:A}=I,L=I.address.toString();a.has(L)&&p.putLabel(L);let F=!0;switch(A){case"jmp":p.putJmpNearLabel(Ce(I.operands[0])),F=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(A,Ce(I.operands[0]),"no-hint"),F=!1;break;case"mov":{let[R,P]=I.operands;if(R.type==="mem"&&P.type==="imm"){let S=R.value,M=S.disp;if(M===o&&P.value.valueOf()===0){if(_=S.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),w===4)p.putAndRegU32("esp",4294967280);else{let j=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(j,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",j)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,F=!1}else i.has(M)&&S.base===_&&(F=!1)}break}case"call":{let R=I.operands[0];R.type==="mem"&&R.value.disp===un&&(w===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,F=!1);break}}if(F?y.writeAll():y.skipOne(),v===m)break}y.dispose()}),p.dispose(),u||Vr(),new NativeFunction(e,"void",["pointer"],ae)}function Lu(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(l).some(({begin:M,end:j})=>y.compare(M)>=0&&y.compare(j)<0))continue;let I=y.and(c),A=I.toString(),L=y.and(1),F={begin:I},R=null,P=!1,S=0;do{if(y.equals(r)){P=!0;break}let M=Instruction.parse(y),{mnemonic:j}=M;R=M;let $=y.and(c).toString(),J=l[$];if(J!==void 0){delete l[J.begin.toString()],l[A]=J,J.begin=F.begin,F=null;break}let G=S===0,B=null;switch(j){case"b":B=ptr(M.operands[0].value),P=G;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":B=ptr(M.operands[0].value);break;case"cbz":case"cbnz":B=ptr(M.operands[1].value);break;case"pop.w":G&&(P=M.operands.filter(q=>q.value==="pc").length===1);break}switch(j){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}B!==null&&(a.add(B.toString()),d.push(B.or(L)),d.sort((q,se)=>q.compare(se))),y=M.next}while(!P);F!==null&&(F.end=R.address.add(R.size),l[A]=F)}let f=Object.keys(l).map(y=>l[y]);f.sort((y,v)=>y.begin.compare(v.begin));let p=l[n.and(c).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return f.forEach(y=>{let v=new ThumbRelocator(y.begin,u),I=y.begin,A=y.end,L=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let R=v.input;I=R.address,L=R.size;let{mnemonic:P}=R,S=I.toString();a.has(S)&&u.putLabel(S);let M=!0;switch(P){case"b":u.putBLabel(Ce(R.operands[0])),M=!1;break;case"beq.w":u.putBCondLabelWide("eq",Ce(R.operands[0])),M=!1;break;case"bne.w":u.putBCondLabelWide("ne",Ce(R.operands[0])),M=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(P.substr(1),Ce(R.operands[0])),M=!1;break;case"cbz":{let j=R.operands;u.putCbzRegLabel(j[0].value,Ce(j[1])),M=!1;break}case"cbnz":{let j=R.operands;u.putCbnzRegLabel(j[0].value,Ce(j[1])),M=!1;break}case"str":case"str.w":{let j=R.operands[1].value,C=j.disp;if(C===o){h=j.base;let $=h!=="r4"?"r4":"r5",J=["r0","r1","r2","r3",$,"r9","r12","lr"];u.putPushRegs(J),u.putMrsRegReg($,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",$),u.putPopRegs(J),_=!0,M=!1}else i.has(C)&&j.base===h&&(M=!1);break}case"ldr":{let[j,C]=R.operands;if(C.type==="mem"){let $=C.value;$.base[0]==="r"&&$.disp===un&&(m=j.value)}break}case"blx":R.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,M=!1);break}M?v.writeAll():v.skipOne()}while(!I.add(L).equals(A));v.dispose()}),u.dispose(),_||Vr(),new NativeFunction(e.or(1),"void",["pointer"],ae)}function Tu(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let y=c.shift();if(Object.values(l).some(({begin:R,end:P})=>y.compare(R)>=0&&y.compare(P)<0))continue;let I=y.toString(),A={begin:y},L=null,F=!1;do{if(y.equals(r)){F=!0;break}let R;try{R=Instruction.parse(y)}catch(M){if(y.readU32()===0){F=!0;break}else throw M}L=R;let P=l[R.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[I]=P,P.begin=A.begin,A=null;break}let S=null;switch(R.mnemonic){case"b":S=ptr(R.operands[0].value),F=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(R.operands[0].value);break;case"cbz":case"cbnz":S=ptr(R.operands[1].value);break;case"tbz":case"tbnz":S=ptr(R.operands[2].value);break;case"ret":F=!0;break}S!==null&&(a.add(S.toString()),c.push(S),c.sort((M,j)=>M.compare(j))),y=R.next}while(!F);A!==null&&(A.end=L.address.add(L.size),l[I]=A)}let d=Object.keys(l).map(y=>l[y]);d.sort((y,v)=>y.begin.compare(v.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let v=y.end.sub(y.begin).toInt32(),I=new Arm64Relocator(y.begin,p),A;for(;(A=I.readOne())!==0;){let L=I.input,{mnemonic:F}=L,R=L.address.toString();a.has(R)&&p.putLabel(R);let P=!0;switch(F){case"b":p.putBLabel(Ce(L.operands[0])),P=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(F.substr(2),Ce(L.operands[0])),P=!1;break;case"cbz":{let S=L.operands;p.putCbzRegLabel(S[0].value,Ce(S[1])),P=!1;break}case"cbnz":{let S=L.operands;p.putCbnzRegLabel(S[0].value,Ce(S[1])),P=!1;break}case"tbz":{let S=L.operands;p.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),Ce(S[2])),P=!1;break}case"tbnz":{let S=L.operands;p.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),Ce(S[2])),P=!1;break}case"str":{let S=L.operands,M=S[0].value,j=S[1].value,C=j.disp;M==="xzr"&&C===o?(h=j.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),_=!0,P=!1):i.has(C)&&j.base===h&&(P=!1);break}case"ldr":{let S=L.operands,M=S[1].value;M.base[0]==="x"&&M.disp===un&&(m=S[0].value);break}case"blr":L.operands[0].value===m&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,P=!1);break}if(P?I.writeAll():I.skipOne(),A===v)break}I.dispose()}),p.dispose(),_||Vr(),new NativeFunction(e,"void",["pointer"],ae)}function Vr(){throw new Error("Unable to parse ART internals; please file a bug")}function Nu(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,he.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ce(t){return ptr(t.value).toString()}function ku(t,e){return new NativeFunction(t,"pointer",e,ae)}function Mu(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ae);return function(){let r=Memory.alloc(w);return n(r,...arguments),r.readPointer()}}function nn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=pt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=pt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ae),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ae);return r.impl=t,r}}}var cn=class{constructor(){this.handle=Memory.alloc(Mt)}dispose(){let[e,n]=this._getData();n||Q().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*w).readPointer(),n]}},Ar=class{$delete(){this.dispose(),Q().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(w),this._storage=e.add(2*w),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Q().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},xt=class t extends Ar{static $new(){let e=new t(Q().$new(nd));return e.init(),e}constructor(e){super(e,w)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(w);return e}},xu=0,Ei=w,vi=Ei+4,Pu=-1,dn=class t{$delete(){this.dispose(),Q().$delete(this)}constructor(e){this.handle=e,this._link=e.add(xu),this._numberOfReferences=e.add(Ei)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Si=Fu(vi),wi=Si+w,Ou=wi+w,Pt=class t extends dn{static $new(e,n){let r=new t(Q().$new(Ou));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Si),this._currentScope=e.add(wi);let o=(64-w-4-4)/4;this._scopeLayout=kt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(ht(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Pu),this.self=e,this.currentScope=kt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new kt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},kt=class t extends dn{static $new(e){let n=new t(Q().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=vi,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Ru={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function Br(t,e){return(Ru[Process.arch]||ju)(t,e)}function ju(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Fu(t){let e=t%w;return e!==0?t+w-e:t}var Du=4,{pointerSize:K}=Process,$u=256,Uu=65536,Vu=131072,Bu=33554432,zu=67108864,Ju=134217728,Ye={exceptions:"propagate"},Li=ye(rf),Gu=ye(sf),Hu=ye(ef),zr=null,Jr=!1,_n=new Map,Rt=new Map;function Re(){return zr===null&&(zr=Zu()),zr}function Zu(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Ye);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Ye),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Ye);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ye);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ye)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=c.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],Ye)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let m=_[h];m!==void 0?f[h].call(n,m.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(K),s=Memory.alloc(Du);if(Ee("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,f,Ye)}return n.jvmti=qu(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Ku(n)),n}function qu(t){let e=new Oe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Wt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Ve(r,e);let o=Memory.alloc(8);o.writeU64(Kt.canTagObjects);let i=n.addCapabilities(o);Ee("getEnvJvmti::AddCapabilities",i)}),n}var Wu={x64:Qu};function Ku(t){let e=null,n=Wu[Process.arch];if(n!==void 0){let o=new Oe(t).perform(i=>i.handle.readPointer().add(6*K).readPointer());e=Be(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Qu(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function Ti(t,e){}var Gr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Rt.get(s);l!==void 0&&(Rt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,_n.set(s,this),Ci(o)}revert(e){let{key:n}=this;_n.delete(n),Rt.set(n,this),Ci(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(K);return c.writePointer(this.method),this.resolved=c,c}};function Ci(t){Jr||(Jr=!0,Script.nextTick(Yu,t))}function Yu(t){let e=new Map(_n),n=new Map(Rt);_n.clear(),Rt.clear(),Jr=!1,t.perform(r=>{let o=Re(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Ni(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:p}=l;c===null?(l.originalMethod=Mi(a),l.newMethod=tf(a,d,i),Ii(l.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){nf(a);let f=a.oldMethod;f.oldMethod=d,Ii(f,c,i),s=!0}})}),s&&Xu(r.handle)})}function Xu(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Re();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||Ni(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Ni(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Hu(),c=Memory.dup(o,i),d=Memory.alloc(K*25);d.writePointer(c);let f=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function ef(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Re(),c=t.add(2*K),d=15*K,f=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=K){let y=f.add(m),v=y.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||l!==void 0&&v.equals(l)?y.writePointer(p):v.equals(e)?u=m:v.equals(n)?(_=m,y.writePointer(i)):v.equals(r)&&(h=m,y.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function ki(t){return new Gr(t)}function Ii(t,e,n){let{method:r,oldMethod:o}=t,i=Re();t.methodsArray.add(t.methodIndex*K).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*K).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Uu|Vu)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*K),f=Memory.alloc(K);f.writePointer(i.doKlass),d.writePointer(f),d.add(K).writePointer(n),d.add(2*K).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function tf(t,e,n){let r=Re(),o=Mi(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|$u|Bu|zu|Ju)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*K);s.writePointer(o.method),s.add(K).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Mi(t){let e=Li(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*K,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Ai(i,o,r),l=Ai(t,n,r);return s.oldMethod=l,s}function Ai(t,e,n){let r=Re(),o=Li(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),y=Gu(),v=h.add(y.methodsOffset).readPointer(),I=v.readS32(),A=v.add(K),L=e.add(o.constMethod.methodIdnumOffset).readU16(),F=t.add(o.method.vtableIndexOffset),R=F.readS32(),P=h.add(y.vtableOffset),S=h.add(y.oopMapCacheOffset).readPointer(),M=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:A,methodsCount:I,methodIndex:L,vtableIndex:R,vtableIndexPtr:F,vtable:P,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:M,cache:m,oopMapCache:S}}function nf(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function rf(){let t=Re(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*K,i=K,s=2*K,l=3*K,a=4*K,c=n==="method:early"?K:0,d=a+c,f=d+4,p=f+4+8,u=p+K,_=c!==0?a:u,h=o-2*K,m=o-K,y=8,v=y+K,I=v+K,A=n==="const-method"?K:0,L=I+A,F=L+14,R=2*K,P=3*K;return{getAdapterPointer:A!==0?function(M,j){return j.add(I)}:function(M,j){return M.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:v,sizeOffset:L,methodIdnumOffset:F},constantPool:{cacheOffset:R,instanceKlassOffset:P}}}var of={x64:af};function sf(){let{version:t,createNewDefaultVtableIndices:e}=Re(),n=of[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Be(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*K,s=r-17*K,l=r-o*K;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function af(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var xi=Q;try{Ot()}catch{xi=Re}var jt=xi;var lf=`#include <json-glib/json-glib.h>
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
`,cf=/(.+)!([^/]+)\/?([isu]+)?/,ke=null,Oi=null,Xe=class t{static build(e,n){return Pi(n),Oi(e,n,r=>new t(ke.new(e,r,n)))}static enumerateMethods(e,n,r){Pi(r);let o=e.match(cf);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let p=ke.enumerateMethodsJvm(i,s,_t(l),_t(a),_t(c),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{ke.dealloc(p)}}else Ne(r.vm,r,p=>{let u=ke.enumerateMethodsArt(i,s,_t(l),_t(a),_t(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;f=JSON.parse(u.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,p,ptr(y)):null,m})}finally{ke.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return ke.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return ke.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=ke.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{ke.dealloc(e)}}};function Pi(t){ke===null&&(ke=df(t),Oi=uf(ke,t.vm))}function df(t){let e=jt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=p;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(R=>{y=y.writePointer(R).add(r)});let v=p.add(s),{vm:I}=t;if(e.flavor==="art"){let R;if(n!==null)R=[0,0,0,0];else{let j=kr(I).offset;R=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let P=Ie(I),S=fn(I),M=v;[1,...R,P.size,P.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(j=>{M=M.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,C)=>{j===void 0&&(j=NULL),M=M.writePointer(j).add(r)})}let A=new CModule(lf,{lock:d,models:f,java_api:p,art_api:v}),L={exceptions:"propagate"},F={exceptions:"propagate",scheduling:"exclusive"};return{handle:A,new:new NativeFunction(A.model_new,"pointer",["pointer","pointer","pointer"],L),has:new NativeFunction(A.model_has,"bool",["pointer","pointer"],F),find:new NativeFunction(A.model_find,"pointer",["pointer","pointer"],F),list:new NativeFunction(A.model_list,"pointer",["pointer"],F),enumerateMethodsArt:new NativeFunction(A.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],L),enumerateMethodsJvm:new NativeFunction(A.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],L),dealloc:new NativeFunction(A.dealloc,"void",["pointer"],F)}}function uf(t,e){let n=jt();if(n.flavor!=="art")return ff;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Ne(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function ff(t,e,n){return n(NULL)}function _t(t){return t?1:0}var Ft=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Dt=1,qr=256,Ri=65536,pf=305419896,ji=32,Fi=12,Di=8,$i=8,Ui=4,Vi=4,Bi=12,hf=0,_f=1,mf=2,gf=3,yf=4,bf=5,Ef=6,vf=4096,Sf=4097,wf=4099,Cf=8192,If=8193,Af=8194,Lf=8195,Tf=8196,Nf=8198,kf=24,Mf=28,xf=2,Pf=24,zi=g.from([3,0,7,14,0]),Hr="Ldalvik/annotation/Throws;",Of=g.from([0]);function Rf(t){let e=new Wr,n=Object.assign({},t);return e.addClass(n),e.build()}var Wr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Df(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:p}=e,u=0,_=0,h=8,m=12,y=20,v=112;u+=v;let I=u,A=p.length*Vi;u+=A;let L=u,F=f.length*Ui;u+=F;let R=u,P=s.length*Fi;u+=P;let S=u,M=o.length*Di;u+=M;let j=u,C=i.length*$i;u+=C;let $=u,J=n.length*ji;u+=J;let G=u,B=c.map(x=>{let V=u;return x.offset=V,u+=4+x.items.length*4,V}),q=n.reduce((x,V)=>(V.classData.constructorMethods.forEach(re=>{let[,ie,oe]=re;(ie&qr)===0&&oe>=0&&(re.push(u),x.push({offset:u,superConstructor:oe}),u+=Pf)}),x),[]);a.forEach(x=>{x.offset=u,u+=16+x.methods.length*8});let se=r.map(x=>{u=Zr(u,4);let V=u;return x.offset=V,u+=4+2*x.types.length,V}),de=l.map(x=>{u=Zr(u,4);let V=u;return x.offset=V,u+=4+2*x.types.length,V}),N=[],T=p.map(x=>{let V=u,W=g.from(Ae(x.length)),re=g.from(x,"utf8"),ie=g.concat([W,re,Of]);return N.push(ie),u+=ie.length,V}),D=q.map(x=>{let V=u;return u+=zi.length,V}),z=d.map(x=>{let V=Ff(x);return x.offset=u,u+=V.length,V}),Z=n.map((x,V)=>{x.classData.offset=u;let W=jf(x);return u+=W.length,W}),ee=0,ue=0;u=Zr(u,4);let H=u,fe=r.length+l.length,$e=4+(o.length>0?1:0)+2+c.length+q.length+a.length+(fe>0?1:0)+1+D.length+d.length+n.length+1,qe=4+$e*Bi;u+=qe;let Ge=u-G,ct=u,k=g.alloc(ct);k.write(`dex
035`),k.writeUInt32LE(ct,32),k.writeUInt32LE(v,36),k.writeUInt32LE(pf,40),k.writeUInt32LE(ee,44),k.writeUInt32LE(ue,48),k.writeUInt32LE(H,52),k.writeUInt32LE(p.length,56),k.writeUInt32LE(I,60),k.writeUInt32LE(f.length,64),k.writeUInt32LE(L,68),k.writeUInt32LE(s.length,72),k.writeUInt32LE(R,76),k.writeUInt32LE(o.length,80),k.writeUInt32LE(o.length>0?S:0,84),k.writeUInt32LE(i.length,88),k.writeUInt32LE(j,92),k.writeUInt32LE(n.length,96),k.writeUInt32LE($,100),k.writeUInt32LE(Ge,104),k.writeUInt32LE(G,108),T.forEach((x,V)=>{k.writeUInt32LE(x,I+V*Vi)}),f.forEach((x,V)=>{k.writeUInt32LE(x,L+V*Ui)}),s.forEach((x,V)=>{let[W,re,ie]=x,oe=R+V*Fi;k.writeUInt32LE(W,oe),k.writeUInt32LE(re,oe+4),k.writeUInt32LE(ie!==null?ie.offset:0,oe+8)}),o.forEach((x,V)=>{let[W,re,ie]=x,oe=S+V*Di;k.writeUInt16LE(W,oe),k.writeUInt16LE(re,oe+2),k.writeUInt32LE(ie,oe+4)}),i.forEach((x,V)=>{let[W,re,ie]=x,oe=j+V*$i;k.writeUInt16LE(W,oe),k.writeUInt16LE(re,oe+2),k.writeUInt32LE(ie,oe+4)}),n.forEach((x,V)=>{let{interfaces:W,annotationsDirectory:re}=x,ie=W!==null?W.offset:0,oe=re!==null?re.offset:0,wt=0,Le=$+V*ji;k.writeUInt32LE(x.index,Le),k.writeUInt32LE(x.accessFlags,Le+4),k.writeUInt32LE(x.superClassIndex,Le+8),k.writeUInt32LE(ie,Le+12),k.writeUInt32LE(x.sourceFileIndex,Le+16),k.writeUInt32LE(oe,Le+20),k.writeUInt32LE(x.classData.offset,Le+24),k.writeUInt32LE(wt,Le+28)}),c.forEach((x,V)=>{let{items:W}=x,re=B[V];k.writeUInt32LE(W.length,re),W.forEach((ie,oe)=>{k.writeUInt32LE(ie.offset,re+4+oe*4)})}),q.forEach((x,V)=>{let{offset:W,superConstructor:re}=x,ie=1,oe=1,wt=1,Le=0,Zt=4;k.writeUInt16LE(ie,W),k.writeUInt16LE(oe,W+2),k.writeUInt16LE(wt,W+4),k.writeUInt16LE(Le,W+6),k.writeUInt32LE(D[V],W+8),k.writeUInt32LE(Zt,W+12),k.writeUInt16LE(4208,W+16),k.writeUInt16LE(re,W+18),k.writeUInt16LE(0,W+20),k.writeUInt16LE(14,W+22)}),a.forEach(x=>{let V=x.offset,W=0,re=0,ie=x.methods.length,oe=0;k.writeUInt32LE(W,V),k.writeUInt32LE(re,V+4),k.writeUInt32LE(ie,V+8),k.writeUInt32LE(oe,V+12),x.methods.forEach((wt,Le)=>{let Zt=V+16+Le*8,[fa,pa]=wt;k.writeUInt32LE(fa,Zt),k.writeUInt32LE(pa.offset,Zt+4)})}),r.forEach((x,V)=>{let W=se[V];k.writeUInt32LE(x.types.length,W),x.types.forEach((re,ie)=>{k.writeUInt16LE(re,W+4+ie*2)})}),l.forEach((x,V)=>{let W=de[V];k.writeUInt32LE(x.types.length,W),x.types.forEach((re,ie)=>{k.writeUInt16LE(re,W+4+ie*2)})}),N.forEach((x,V)=>{x.copy(k,T[V])}),D.forEach(x=>{zi.copy(k,x)}),z.forEach((x,V)=>{x.copy(k,d[V].offset)}),Z.forEach((x,V)=>{x.copy(k,n[V].classData.offset)}),k.writeUInt32LE($e,H);let ge=[[hf,1,_],[_f,p.length,I],[mf,f.length,L],[gf,s.length,R]];o.length>0&&ge.push([yf,o.length,S]),ge.push([bf,i.length,j]),ge.push([Ef,n.length,$]),c.forEach((x,V)=>{ge.push([wf,x.items.length,B[V]])}),q.forEach(x=>{ge.push([If,1,x.offset])}),a.forEach(x=>{ge.push([Nf,1,x.offset])}),fe>0&&ge.push([Sf,fe,se.concat(de)[0]]),ge.push([Af,p.length,T[0]]),D.forEach(x=>{ge.push([Lf,1,x])}),d.forEach(x=>{ge.push([Tf,1,x.offset])}),n.forEach(x=>{ge.push([Cf,1,x.classData.offset])}),ge.push([vf,1,H]),ge.forEach((x,V)=>{let[W,re,ie]=x,oe=H+4+V*Bi;k.writeUInt16LE(W,oe),k.writeUInt32LE(re,oe+4),k.writeUInt32LE(ie,oe+8)});let Lo=new Checksum("sha1");return Lo.update(k.slice(m+y)),g.from(Lo.getDigest()).copy(k,m),k.writeUInt32LE(Jf(k,m),h),k}};function jf(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Ae(e.length)).concat(Ae(n.length)).concat(Ae(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ae(s)).concat(Ae(l)).concat(Ae(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)).concat([0]),[])))}function Ff(t){let{thrownTypes:e}=t;return g.from([xf].concat(Ae(t.type)).concat([1]).concat(Ae(t.value)).concat([Mf,e.length]).concat(e.reduce((n,r)=>(n.push(kf,r),n),[])))}function Df(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(C=>{let{name:$,superClass:J,sourceFileName:G}=C;e.add("this"),e.add($),n.add($),e.add(J),n.add(J),e.add(G),C.interfaces.forEach(B=>{e.add(B),n.add(B)}),C.fields.forEach(B=>{let[q,se]=B;e.add(q),e.add(se),n.add(se),o.push([C.name,se,q])}),C.methods.some(([B])=>B==="<init>")||(C.methods.unshift(["<init>","V",[]]),l.add($)),C.methods.forEach(B=>{let[q,se,de,N=[],T]=B;e.add(q);let D=c(se,de),z=null;if(N.length>0){let Z=N.slice();Z.sort(),z=Z.join("|");let ee=s[z];ee===void 0&&(ee={id:z,types:Z},s[z]=ee),e.add(Hr),n.add(Hr),N.forEach(ue=>{e.add(ue),n.add(ue)}),e.add("value")}if(i.push([C.name,D,q,z,T]),q==="<init>"){a.add($+"|"+D);let Z=J+"|"+D;l.has($)&&!a.has(Z)&&(i.push([J,D,q,null,0]),a.add(Z))}})});function c(C,$){let J=[C].concat($),G=J.join("|");if(r[G]!==void 0)return G;e.add(C),n.add(C),$.forEach(q=>{e.add(q),n.add(q)});let B=J.map(zf).join("");return e.add(B),r[G]=[G,B,C,$],G}let d=Array.from(e);d.sort();let f=d.reduce((C,$,J)=>(C[$]=J,C),{}),p=Array.from(n).map(C=>f[C]);p.sort(Ji);let u=p.reduce((C,$,J)=>(C[d[$]]=J,C),{}),_=Object.keys(r).map(C=>r[C]);_.sort(Uf);let h={},m=_.map(C=>{let[,$,J,G]=C,B;if(G.length>0){let q=G.join("|");B=h[q],B===void 0&&(B={types:G.map(se=>u[se]),offset:-1},h[q]=B)}else B=null;return[f[$],u[J],B]}),y=_.reduce((C,$,J)=>{let[G]=$;return C[G]=J,C},{}),v=Object.keys(h).map(C=>h[C]),I=o.map(C=>{let[$,J,G]=C;return[u[$],u[J],f[G]]});I.sort(Vf);let A=i.map(C=>{let[$,J,G,B,q]=C;return[u[$],y[J],f[G],B,q]});A.sort(Bf);let L=Object.keys(s).map(C=>s[C]).map(C=>({id:C.id,type:u[Hr],value:f.value,thrownTypes:C.types.map($=>u[$]),offset:-1})),F=L.map(C=>({id:C.id,items:[C],offset:-1})),R=F.reduce((C,$,J)=>(C[$.id]=J,C),{}),P={},S=[],M=t.map(C=>{let $=u[C.name],J=Dt,G=u[C.superClass],B,q=C.interfaces.map(H=>u[H]);if(q.length>0){q.sort(Ji);let H=q.join("|");B=P[H],B===void 0&&(B={types:q,offset:-1},P[H]=B)}else B=null;let se=f[C.sourceFileName],de=A.reduce((H,fe,$e)=>{let[qe,Ge,ct,k,ge]=fe;return qe===$&&H.push([$e,ct,k,Ge,ge]),H},[]),N=null,T=de.filter(([,,H])=>H!==null).map(([H,,fe])=>[H,F[R[fe]]]);T.length>0&&(N={methods:T,offset:-1},S.push(N));let D=I.reduce((H,fe,$e)=>{let[qe]=fe;return qe===$&&H.push([$e>0?1:0,Dt]),H},[]),z=f["<init>"],Z=de.filter(([,H])=>H===z).map(([H,,,fe])=>{if(l.has(C.name)){let $e=-1,qe=A.length;for(let Ge=0;Ge!==qe;Ge++){let[ct,k,ge]=A[Ge];if(ct===G&&ge===z&&k===fe){$e=Ge;break}}return[H,Dt|Ri,$e]}else return[H,Dt|Ri|qr,-1]}),ee=$f(de.filter(([,H])=>H!==z).map(([H,,,,fe])=>[H,fe|Dt|qr]));return{index:$,accessFlags:J,superClassIndex:G,interfaces:B,sourceFileIndex:se,annotationsDirectory:N,classData:{instanceFields:D,constructorMethods:Z,virtualMethods:ee,offset:-1}}}),j=Object.keys(P).map(C=>P[C]);return{classes:M,interfaces:j,fields:I,methods:A,protos:m,parameters:v,annotationDirectories:S,annotationSets:F,throwsAnnotations:L,types:p,strings:d}}function $f(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Ji(t,e){return t-e}function Uf(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Vf(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Bf(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function zf(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ae(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Zr(t,e){let n=t%e;return n===0?t:t+e-n}function Jf(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Gi=Rf;var Gf=1,Kr=null,Hi=null;function Zi(t){Kr=t}function Qr(t,e,n){let r=mt(t);return r===null&&(t.indexOf("[")===0?r=Yr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=Zf(t,e,n))),Object.assign({className:t},r)}var qi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Me,toJni:Me,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Me,toJni:Me,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Me,toJni:Me,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Me,toJni:Me,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Me,toJni:Me,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Me,toJni:Me,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Hf=new Set(Object.values(qi).map(t=>t.name));function mt(t){let e=qi[t];return e!==void 0?e:null}function Zf(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=qf(n):o=Wf(t,e,n),r[t]=o),o}function qf(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Wf(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:et(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Kf=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Qf("["+e,n),t),{});function Qf(t,e){let n=E.prototype,r=np(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return tp(i,e)},fromJni(i,s,l){return Xf(i,o,s,l)},toJni(i,s){return ep(i,o,s)}}}function Yr(t,e,n){let r=Kf[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Qr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Hf.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],_=f.getArrayLength(d);for(let h=0;h!==_;h++){let m=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,f))}finally{f.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),p)}return u.$dispose=Yf,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=n.use(o).$borrowClassHandle(f);try{let m=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let y=0;y!==u;y++){let v=i.toJni(d[y],f);try{f.setObjectArrayElement(m,y,v)}finally{i.type==="pointer"&&f.getObjectRefType(v)===Gf&&f.deleteLocalRef(v)}f.throwIfExceptionPending()}return m}finally{h.unref(f)}}}}function Yf(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Xf(t,e,n,r){if(t.isNull())return null;let o=mt(e.typeName),i=n.getArrayLength(t);return new mn(t,e,o,i,n,r)}function ep(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=mt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function tp(t,e){if(t===null)return!0;if(t instanceof mn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=mt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function mn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Hi)}Hi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(mn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new mn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Kr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Kr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function et(t){return"L"+t.replace(/\./g,"/")+";"}function np(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Me(t){return t}var rp=4,{ensureClassInitialized:Wi,makeMethodMangler:ts}=hn,op=8,to=1,Ut=2,ze=3,Xr=1,no=2,gn=1,ns=2,Ki=Symbol("PENDING_USE"),Qi="/data/local/tmp",{getCurrentThreadId:bn,pointerSize:$t}=Process,ve={state:"empty",factories:[],loaders:null,Integer:null},Y=null,le=null,rs=null,os=null,is=null,ss=null,as=null,Yi=null,eo=null,yt=new Map,Ze=class t{static _initialize(e,n){Y=e,le=n,rs=n.flavor==="art",n.flavor==="jvm"&&(Wi=Ti,ts=ki)}static _disposeAll(e){ve.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Cp(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,io(i,e),i}constructor(){this.cacheDir=Qi,this.codeCacheDir=Qi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Ft(10,sp),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],ve.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),jr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&ve.state==="ready"&&this===ve.factories[0]&&io(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Y.getEnv(),{_loader:s}=this,l=s!==null?lp(e,s,i):ap(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Ki;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Ki),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=ip(),i=Object.create(ao.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Wi(r,a),i.$l=Xe.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Y.getEnv();return e.$clone(n)}cast(e,n,r){let o=Y.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,gn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,gn,r,!1);return i.$r=Script.bindWeak(i,Y.makeHandleDestructor(e)),i}array(e,n){let r=Y.getEnv(),o=mt(e);o!==null&&(e=o.name);let i=Yr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Y.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:et(l),sourceFileName:Ap(l),superClass:et(c.$n),interfaces:a.map(S=>et(S.$n)),fields:d,methods:f},u=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(M=>{let j=this.cast(M,o).getCanonicalName();u.push(this.use(j))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(S=>{let M=this._getType(_[S]);d.push([S,M.name])});let h={},m={};u.forEach(S=>{let M=S.$borrowClassHandle(n);r.push(M);let j=M.value;S.$ownMembers.filter(C=>S[C].overloads!==void 0).forEach(C=>{let $=S[C],J=$.overloads,G=J.map(B=>Xi(C,B.returnType,B.argumentTypes));h[C]=[$,G,j],J.forEach((B,q)=>{let se=G[q];m[se]=[B,j]})})});let y=e.methods||{},I=Object.keys(y).reduce((S,M)=>{let j=y[M],C=M==="$init"?"<init>":M;return j instanceof Array?S.push(...j.map($=>[C,$])):S.push([C,j]),S},[]),A=[];I.forEach(([S,M])=>{let j=ze,C,$,J=[],G;if(typeof M=="function"){let de=h[S];if(de!==void 0&&Array.isArray(de)){let[N,T,D]=de;if(T.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete m[T[0]];let z=N.overloads[0];j=z.type,C=z.returnType,$=z.argumentTypes,G=M;let Z=n.toReflectedMethod(D,z.handle,0),ee=s(n.handle,Z,i.getGenericExceptionTypes);J=so(n,ee).map(et),n.deleteLocalRef(ee),n.deleteLocalRef(Z)}else C=this._getType("void"),$=[],G=M}else{if(M.isStatic&&(j=Ut),C=this._getType(M.returnType||"void"),$=(M.argumentTypes||[]).map(T=>this._getType(T)),G=M.implementation,typeof G!="function")throw new Error("Expected a function implementation for method: "+S);let de=Xi(S,C,$),N=m[de];if(N!==void 0){let[T,D]=N;delete m[de],j=T.type,C=T.returnType,$=T.argumentTypes;let z=n.toReflectedMethod(D,T.handle,0),Z=s(n.handle,z,i.getGenericExceptionTypes);J=so(n,Z).map(et),n.deleteLocalRef(Z),n.deleteLocalRef(z)}}let B=C.name,q=$.map(de=>de.name),se="("+q.join("")+")"+B;f.push([S,B,q,J,j===Ut?op:0]),A.push([S,se,j,C,$,G])});let L=Object.keys(m);if(L.length>0)throw new Error("Missing implementation for: "+L.join(", "));let F=yn.fromBuffer(Gi(p),this);try{F.load()}finally{F.file.delete()}let R=this.use(e.name),P=I.length;if(P>0){let S=3*$t,M=Memory.alloc(P*S),j=[],C=[];A.forEach(([G,B,q,se,de,N],T)=>{let D=Memory.allocUtf8String(G),z=Memory.allocUtf8String(B),Z=ls(G,R,q,se,de,N);M.add(T*S).writePointer(D),M.add(T*S+$t).writePointer(z),M.add(T*S+2*$t).writePointer(Z),C.push(D,z),j.push(Z)});let $=R.$borrowClassHandle(n);r.push($);let J=$.value;n.registerNatives(J,M,P),n.throwIfExceptionPending(),R.$nativeMethods=j}return R}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Y.getEnv(),{flavor:o}=le;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=le["art::gc::Heap::VisitObjects"]===void 0;if(i&&le["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ne(Y,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=le,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((y,v,I,A)=>(I.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let p=Memory.alloc(rp),u=Memory.alloc($t);i.getObjectsWithTags(1,f,p,u,NULL);let _=p.readS32(),h=u.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*$t).readPointer());i.deallocate(h);try{for(let y of m){let v=this.cast(y,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Pt.$new(r,Y),l,a=i.$borrowClassHandle(n);try{let p=le["art::JavaVMExt::DecodeGlobal"](le.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=xt.$new();le["art::gc::Heap::GetInstances"](le.artHeap,s,l,c,d);let f=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=le["art::JavaVMExt::AddGlobalRef"],a=le.vm,c,d=i.$borrowClassHandle(n);try{c=le["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=Br(c,p=>{s.push(l(a,r,p))});le["art::gc::Heap::VisitObjects"](le.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(le.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return le.addLocalReference=d,Y.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){le.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=hn,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=le.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let p=d.toMatchPattern(),u=le.dvmHeapSourceGetBase(),h=le.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(m,y)=>{le.dvmIsValidObject(m)&&Y.perform(v=>{let I=v.handle.add(a).readPointer(),A,L=le.addLocalReference(I,m);try{A=s.cast(L,o)}finally{v.deleteLocalRef(L)}if(r.onMatch(A)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new yn(e,null,this)}_getType(e,n=!0){return Qr(e,n,this)}};function ip(){return function(t,e,n,r){return ao.call(this,t,e,n,r)}}function ao(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Y.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,os)}os={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(ao.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Y.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$s.$C;return new e(this.$h,ns,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Y.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=cp(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Y.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Y.getEnv(),o=this.$borrowClassHandle(r);try{n=dp(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new lo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Y.getEnv(),l=this.$borrowClassHandle(s);try{n=up(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function lo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}lo.prototype.ref=function(){return this.refs++,this};lo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function sp(t,e){t.unref(e)}function ap(t){let e=t.replace(/\./g,"/");return function(n){let r=bn();ds(r);try{return n.findClass(e)}finally{us(r)}}}function lp(t,e,n){return eo===null&&(Yi=n.vaMethod("pointer",["pointer"]),eo=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=bn();ds(i);try{let s=Yi(r.handle,e.$h,eo,o);return r.throwIfExceptionPending(),s}finally{us(i),r.deleteLocalRef(o)}}}function cp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function dp(t,e,n){let{$n:r,$f:o}=e,i=Ip(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,v,I=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(I),v=a(n.handle,I,l.getGenericParameterTypes)}finally{n.deleteLocalRef(I)}let A;try{A=so(n,v).map(L=>o._getType(L))}finally{n.deleteLocalRef(v)}d.push(gt(i,e,to,y,p,A,n)),f.push(gt(i,e,ze,y,u,A,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),v=n.getMethodId(y,"<init>","()V");d.push(gt(i,e,to,v,p,[],n)),f.push(gt(i,e,ze,v,u,[],n))}}finally{n.deleteLocalRef(_)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:ro(d),initOnly:ro(f)}}function up(t,e,n,r,o){return e.startsWith("m")?fp(t,e,n,r,o):vp(t,e,n,r,o)}function fp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?Ut:ze,_=ptr(p.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,u===Ut?1:0);try{let v=!!c(o.handle,y,l.isVarArgs),I=a(o.handle,y,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(I))}finally{o.deleteLocalRef(I)}let A=a(o.handle,y,l.getParameterTypes);try{let L=o.getArrayLength(A);for(let F=0;F!==L;F++){let R=o.getObjectArrayElement(A,F),P;try{P=v&&F===L-1?o.getArrayTypeName(R):o.getTypeName(R)}finally{o.deleteLocalRef(R)}let S=i._getType(P);m.push(S)}}finally{o.deleteLocalRef(A)}}catch{return null}finally{o.deleteLocalRef(y)}return gt(t,r,u,_,h,m,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&yp(d);let f=ro(d);return function(p){return f}}function ro(t){let e=pp();return Object.setPrototypeOf(e,is),e._o=t,e}function pp(){let t=function(){return t.invoke(this,arguments)};return t}is=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}oo(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return tt(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return tt(this),this._o[0].implementation},set(t){tt(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return tt(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return tt(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return tt(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return tt(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===ze&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;oo(this.methodName,this.overloads,"argument types do not match any of:")}}});function Xi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function tt(t){let e=t._o;e.length>1&&oo(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function oo(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function gt(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=Y.getEnv());let d,f;return n===ze?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):n===Ut?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),hp([t,e,n,r,o,i,d,f])}function hp(t){let e=_p();return Object.setPrototypeOf(e,ss),e._p=t,e}function _p(){let t=function(){return t.invoke(this,arguments)};return t}ss=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===to)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Y),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,f=ls(i,s,l,c,d,t,this),p=ts(a);f._m=p,this._r=f,p.replace(f,l===ze,d,Y,le),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return gt(...e,null,t)}},invoke:{value(t,e){let n=Y.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===ze,c=e.length,d=2+c;n.pushLocalFrame(d);let f=null;try{let p;a?p=t.$getHandle():(f=t.$borrowClassHandle(n),p=f.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,le),rs&&l._c.has(bn())&&(_=ns));let h=[n.handle,p,u];for(let v=0;v!==c;v++)h.push(s[v].toJni(e[v],n));let m;_===gn?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function ls(t,e,n,r,o,i,s=null){let l=new Set,a=mp([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function mp(t){return function(){return gp(arguments,t)}}function gp(t,e){let n=new E(t[0],Y),[r,o,i,s,l,a,c,d]=e,f=[],p;if(i===ze){let h=o.$C;p=new h(t[1],gn,n,!1)}else p=o;let u=bn();n.pushLocalFrame(3);let _=!0;Y.link(u,n);try{d.add(u);let h;c===null||!yt.has(u)?h=a:h=c;let m=[],y=t.length-2;for(let A=0;A!==y;A++){let F=l[A].fromJni(t[2+A],n,!1);m.push(F),f.push(F)}let v=h.apply(p,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let I=s.toJni(v,n);return s.type==="pointer"&&(I=n.popLocalFrame(I),_=!1,f.push(v)),I}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{Y.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function yp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(bp([e,n]))}function bp(t){let e=Ep();return Object.setPrototypeOf(e,as),e._p=t,e}function Ep(){return function(){return this}}as=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function vp(t,e,n,r,o){let i=e[2]==="s"?Xr:no,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Xr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===Xr?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),Sp([i,d,s,f,p])}function Sp(t){return function(e){return new cs([e].concat(t))}}function cs(t){this._p=t}Object.defineProperties(cs.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Y.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===no){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Y.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===no){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var yn=class t{static fromBuffer(e,n){let r=es(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),wp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Y.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=es(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function es(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function wp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Cp(){switch(ve.state){case"empty":{ve.state="pending";let t=ve.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");ve.loaders=e.$new(),ve.Integer=n;let r=t.loader;return r!==null&&io(t,r),ve.state="ready",ve}case"pending":do Thread.sleep(.05);while(ve.state==="pending");return ve;case"ready":return ve}}function io(t,e){let{factories:n,loaders:r,Integer:o}=ve,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function ds(t){let e=yt.get(t);e===void 0&&(e=0),e++,yt.set(t,e)}function us(t){let e=yt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?yt.delete(t):yt.set(t,e)}function Ip(t){return t.slice(t.lastIndexOf(".")+1)}function so(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Ap(t){let e=t.split(".");return e[e.length-1]+".java"}var Lp=4,fs=Process.pointerSize,co=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Ze,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=jt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Oe(e);return this.vm=n,Zi(n),Ze._initialize(n,e),this.classFactory=new Ze,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Ze._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Oe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Ot()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();Ee("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Lp),l=Memory.alloc(fs);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*fs).readPointer());o.deallocate(c);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ne(n,o,l=>{let a=Pr(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ne(r,i,f=>{let p=Or(u=>(a.push(c(d,f,u)),!0));xr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=n.cast(f,l);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Xe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&ps(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){ps(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,_){return i||(i=!0,hs(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,hs(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Rr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return $r(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Ur(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Dr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function ps(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function hs(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var uo=new co;Script.bindWeak(uo,()=>{uo._dispose()});var b=uo;var Tp=Object.freeze([Object.freeze({id:"vehicle:camp_mode"})]),_s=Object.freeze([Object.freeze({id:"dock_vehicle",zone:"main",visible:!0}),Object.freeze({id:"dock_navigation",zone:"main",visible:!0}),Object.freeze({id:"dock_avm",zone:"main",visible:!1}),Object.freeze({id:"dock_music",zone:"main",visible:!0}),Object.freeze({id:"dock_phone",zone:"main",visible:!0}),Object.freeze({id:"dock_applist",zone:"main",visible:!0})]),Np=new Map(_s.map(t=>[t.id,t])),kp=new Map(Tp.map(t=>[t.id,t])),ms=/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/,fo=["id","zone","visible","icon","action"];function vn(t,e){let n=Object.keys(t).sort(),r=[...e].sort();return n.length===r.length&&n.every((o,i)=>o===r[i])}function En(t){return typeof t=="string"&&t.startsWith("app:")&&ms.test(t.slice(4))}function Mp(t,e){return!vn(t,fo)||t.zone!==e.zone||typeof t.visible!="boolean"||t.icon!=="original"&&!En(t.icon)||t.action!=="original"&&t.action!=="none"&&!En(t.action)?null:{id:e.id,zone:e.zone,visible:t.visible,icon:t.icon,action:t.action}}function xp(t){if(!vn(t,fo)||typeof t.id!="string"||!t.id.startsWith("custom:")||t.zone!=="main"||typeof t.visible!="boolean")return null;let e=t.id.slice(7);return!ms.test(e)||!En(t.icon)||t.action!=="none"&&!En(t.action)?null:{id:`custom:${e}`,zone:"main",visible:t.visible,icon:t.icon,action:t.action}}function Pp(t,e){return!vn(t,fo)||t.zone!=="main"||typeof t.visible!="boolean"||t.icon!==e.id||t.action!==e.id?null:{id:e.id,zone:"main",visible:t.visible,icon:e.id,action:e.id}}function Sn(t){let e=t;if(typeof e=="string"){if(!e||e==="off")return null;try{e=JSON.parse(e)}catch{return null}}if(!e||typeof e!="object"||Array.isArray(e)||!vn(e,["version","items"])||e.version!==1||!Array.isArray(e.items))return null;let n=new Set,r=new Map,o=[],i=0;for(let s of e.items){if(!s||typeof s!="object"||Array.isArray(s)||typeof s.id!="string"||n.has(s.id))return null;n.add(s.id);let l=Np.get(s.id),a=kp.get(s.id),c=l?Mp(s,l):a?Pp(s,a):xp(s);if(c===null)return null;if(l)r.set(c.id,c);else if(i+=1,i>4)return null;o.push(c)}return r.size===_s.length?{version:1,items:o}:null}function gs(t){let e=Sn(t);return e===null?null:JSON.stringify(e)}function ys(t){let e=Sn(t);if(e===null)return null;let n=0,r=0;for(let o of e.items)o.visible&&(n+=1),o.id.startsWith("custom:")&&(r+=1);return{total:e.items.length,visible:n,custom:r}}function bs(t,e,n,r=56,o=0,i=0){let s=Math.max(0,Math.floor(Number(t)||0)),l=Math.max(0,Math.floor(Number(e)||0)),a=Math.max(1,Math.floor(Number(n)||0)),c=Math.min(a,Math.max(1,Math.floor(Number(r)||0))),d=Math.max(0,Math.floor(Number(o)||0));if(s<=0||l<=0)return null;let f=l+1,p=d*f,u=Math.floor(Math.max(0,s-p)/l),_=u<c?Math.max(1,u):Math.min(a,u),h=Math.max(0,s-_*l),m=Math.max(0,h-d*f),y=d+Math.floor(m/f),v=m%f,I=[];for(let F=0;F<l;F+=1)I.push(y+(v>0?1:0)),v>0&&(v-=1);let A=Math.min(I[0],Math.max(0,Math.floor(Number(i)||0)));I[0]-=A;let L=y+(v>0?1:0)+A;return{buttonSize:_,topMargins:I,bottomGap:L}}var Op="debug.lf.camp_mode_active",Vt="debug.lf.camp_mode_diag",wn="debug.lf.camp_mode_action_diag",Rp=20,Es="android.car.ICar",Bt="android.car.hardware.property.ICarProperty";function vs(t,e){let n=null,r=null,o=0,i=0,s=0,l=0,a=null,c="",d=null,f=null,p=0,u=0,_=null;function h(N){try{return String(N).replace(/[\r\n]+/g," ").slice(0,120)}catch{return"unknown"}}function m(N){try{return N==null?"":String(N)}catch{return""}}function y(N,T,D){try{let Z=b.use("java.lang.Class").forName(N).getDeclaredField(T);Z.setAccessible(!0);let ee=Number(Z.getInt(null));return ee>0?ee:D}catch(z){return t.log(`scene_mode_stub_fallback class=${N} field=${T} fallback=${D} error=${h(z)}`),D}}function v(N,T){let D=b.use("android.os.Parcel"),z=D.obtain(),Z=D.obtain();try{return z.writeInterfaceToken(Es),z.writeString(T),N.transact(i,z,Z,0),Z.readException(),Z.readStrongBinder()}finally{Z.recycle(),z.recycle()}}function I(){let N=Date.now();if(n!==null&&n.isBinderAlive()&&N-o<5e3)return n;o=N;try{i<=0&&(i=y(`${Es}$Stub`,"TRANSACTION_getCarService",e.getCarServiceFallback));let D=b.use("android.os.ServiceManager").getService("car_service");if(D===null)throw new Error("car_service_missing");if(n=v(D,"property"),n===null&&(n=v(D,"info")),n===null)throw new Error("car_property_service_missing");return r=null,n}catch(T){return n=null,t.writeProperty(Vt,`profile=${e.name},binder_error=${h(T)}`),t.log(`scene_mode_binder_unavailable profile=${e.name} error=${h(T)}`),null}}function A(){if(r!==null)return r;let N=I();if(N===null)return null;try{let T=b.use(`${Bt}$Stub`);return r=T.asInterface.overload("android.os.IBinder").call(T,N),r}catch(T){return t.log(`scene_mode_interface_unavailable error=${h(T)}`),r=null,null}}function L(N){let T=A();if(T===null)return null;try{let D=b.use(Bt).getProperty.overload("int","int").call(T,N,0);if(D===null)return null;let z=D.getValue();return z===null?null:Number(z)}catch(D){return t.writeProperty(Vt,`profile=${e.name},read_error=${h(D)}`),t.log(`scene_mode_read_failed profile=${e.name} prop=${N} error=${h(D)}`),n=null,r=null,null}}function F(){if(d!==null&&d.isBinderAlive())return d;try{let N=b.use("android.car.hardware.property.ICarPropertyEventListener");return d=b.registerClass({name:`com.lingfans.frida.SceneModeWriteListener_${Process.id}_${Date.now()}`,implements:[N],methods:{onEvent(D){}}}).$new().asBinder(),d}catch(N){return t.log(`scene_mode_write_listener_failed error=${h(N)}`),null}}function R(N,T){let D=I();if(D===null)return!1;let z=b.use("android.car.hardware.CarPropertyValue"),Z=b.use("java.lang.Integer");try{let ee=z.$new(N,0,Z.$new(T)),ue=b.use("android.os.Parcel"),H=ue.obtain(),fe=ue.obtain();try{if(s<=0&&(s=y(`${Bt}$Stub`,"TRANSACTION_setProperty",5)),H.writeInterfaceToken(Bt),H.writeInt(1),ee.writeToParcel(H,0),H.writeStrongBinder(F()),!D.transact(s,H,fe,0))throw new Error("set_property_transact_false");return fe.readException(),c="",t.log(`scene_mode_write_binder_ok profile=${e.name} prop=${N} value=${T}`),!0}finally{fe.recycle(),H.recycle()}}catch(ee){return c=h(ee),t.log(`scene_mode_write_failed profile=${e.name} prop=${N} value=${T} error=${c}`),n=null,r=null,!1}}function P(N,T){if(R(N,T))return!0;let D=A();if(D===null)return!1;let z=b.use("android.car.hardware.CarPropertyValue"),Z=b.use("java.lang.Integer");try{let ee=z.$new(N,0,Z.$new(T)),ue=b.use(Bt);try{return ue.setProperty.overload("android.car.hardware.CarPropertyValue","android.car.hardware.property.ICarPropertyEventListener").call(D,ee,F()),c="",!0}catch(H){t.log(`scene_mode_write_two_argument_failed profile=${e.name} prop=${N} value=${T} error=${h(H)}`)}return ue.setProperty.overload("android.car.hardware.CarPropertyValue").call(D,ee),c="",!0}catch(ee){return c=h(ee),t.log(`scene_mode_write_interface_failed profile=${e.name} prop=${N} value=${T} error=${c}`),n=null,r=null,!1}}function S(N){try{t.toast.makeText.overload("android.content.Context","java.lang.CharSequence","int").call(t.toast,t.context,t.javaString.$new(N),t.toast.LENGTH_SHORT.value).show()}catch(T){t.log(`scene_mode_toast_failed error=${h(T)}`)}}function M(){let N=L(e.socProperty);return N!==null&&N>0?N:L(e.socFallbackProperty)}function j(){if(e.hybridTypeProperty===null)return!1;try{return m(t.systemProperties.get(e.hybridTypeProperty,"")).trim()===e.phevHybridTypeValue}catch{return!1}}function C(){return!j()||e.pcuSceneStatusProperty===null?null:L(e.pcuSceneStatusProperty)}function $(N,T){return N!==T?!1:!j()||e.pcuSceneStatusProperty===null?!0:C()===T}function J(N){if(N===null||N===e.sceneCampOnStatus||N===e.sceneRestOnStatus)return!1;if(!j()||e.pcuSceneStatusProperty===null)return!0;let T=C();return T!==null&&T!==e.sceneCampOnStatus&&T!==e.sceneRestOnStatus}function G(){let N=Date.now();if(N-l<700)return a;l=N;let T=L(e.sceneStatusProperty);if(T===null)return a;a=T;let D=C();return t.writeProperty(Vt,`profile=${e.name},status=${T},pcu=${D===null?"null":D}`),t.writeProperty(Op,$(T,e.sceneCampOnStatus)?"1":"0"),T}function B(){return l=0,G()}function q(N,T){try{if(f===null){let z=b.use("android.os.Handler"),Z=b.use("android.os.Looper");f=z.$new(Z.getMainLooper())}let D=b.registerClass({name:`com.lingfans.frida.SceneModeConfirm_${Process.id}_${Date.now()}_${++p}`,implements:[b.use("java.lang.Runnable")],methods:{run(){try{N()}catch(z){t.log(`scene_mode_confirm_callback_failed error=${h(z)}`)}}}});f.postDelayed(D.$new(),T)}catch(D){t.log(`scene_mode_confirm_schedule_failed error=${h(D)}`),N()}}function se(N,T,D,z,Z,ee=0){if(T!==u||_!==N)return;let ue=B(),H=N==="enter"?$(ue,e.sceneCampOnStatus):J(ue),fe=[0,120,280,520,900];if(!H&&ee<fe.length-1){q(()=>se(N,T,D,z,Z,ee+1),fe[ee+1]);return}if(_=null,a=null,G(),H){t.writeProperty(wn,N==="enter"?`profile=${e.name},action=camp_write_ok,gear=${D},soc=${z},status=${ue??"pending"},write=${Z?"ok":"error"}`:`profile=${e.name},action=exit_write_ok,status=${ue??"pending"},write=${Z?"ok":"error"}`),S(N==="enter"?"\u5DF2\u53D1\u9001\u9732\u8425\u6A21\u5F0F\u5F00\u542F\u6307\u4EE4":"\u6B63\u5728\u9000\u51FA\u573A\u666F\u6A21\u5F0F");return}t.writeProperty(wn,N==="enter"?`profile=${e.name},action=camp_write_failed,gear=${D},soc=${z},status=${ue??"unknown"},error=${c}`:`profile=${e.name},action=exit_write_failed,status=${ue??"unknown"},error=${c}`),S(N==="enter"?"\u9732\u8425\u6A21\u5F0F\u5F00\u542F\u5931\u8D25\uFF0C\u8BF7\u5728\u539F\u8F66\u573A\u666F\u9875\u64CD\u4F5C":"\u9000\u51FA\u5931\u8D25\uFF0C\u8BF7\u5728\u539F\u8F66\u573A\u666F\u9875\u9000\u51FA")}function de(){if(_!==null)return;let N=G();if(N===e.sceneCampOnStatus||N===e.sceneRestOnStatus){let ee=++u;_="exit";let ue=P(e.sceneControlProperty,e.sceneOffValue);se("exit",ee,null,null,ue);return}let T=L(e.gearProperty);if(t.writeProperty(Vt,`profile=${e.name},gear=${T===null?"null":T}`),T===null||!e.parkGearValues.includes(T)){t.writeProperty(wn,`profile=${e.name},action=blocked_gear,gear=${T===null?"null":T}`),S("\u8BF7\u5C06\u8F66\u8F86\u6302\u5165 P \u6863");return}let D=M();if(t.writeProperty(Vt,`profile=${e.name},gear=${T===null?"null":T},soc=${D===null?"null":D}`),t.writeProperty(wn,`profile=${e.name},action=precheck,gear=${T},soc=${D===null?"null":D}`),D===null||D<Rp){S(`\u7535\u6C60\u7535\u91CF\u4E0D\u8DB3\uFF08${D===null?"\u672A\u77E5":`${D}%`}\uFF09\uFF0C\u9700\u226520%`);return}let z=++u;_="enter";let Z=P(e.sceneControlProperty,e.sceneCampValue);se("enter",z,T,D,Z)}return{syncStatus:G,toggle:de}}var jp=48,Fp=32;function po(t){try{let n=t.getResources().getConfiguration().uiMode;return(Number(n?.value??n)&jp)===Fp}catch{return!1}}function Ss(t,e){let n=b.use("android.graphics.Color");return e?n.parseColor("#2196F3"):n.parseColor(po(t)?"#FFFFFF":"#000000")}function ws(t,e){try{let r=t.getPackageManager().getResourcesForApplication(b.use("java.lang.String").$new("com.zzh.launcher50s.alpha")),o=Number(r.getIdentifier("camp2","drawable","com.zzh.launcher50s.alpha"));if(o<=0)return null;let i=r.getDrawable(o,null).mutate();return i.setTint(Ss(t,e)),i}catch{return Dp(t,e)}}function Dp(t,e){try{let n=b.use("android.graphics.Bitmap"),r=b.use("android.graphics.Bitmap$Config"),o=b.use("android.graphics.Canvas"),i=b.use("android.graphics.Paint"),s=b.use("android.graphics.Paint$Style"),l=b.use("android.graphics.Paint$Cap"),a=b.use("android.graphics.Paint$Join"),c=b.use("android.graphics.Color"),d=b.use("android.graphics.Path"),f=b.use("android.graphics.drawable.BitmapDrawable"),p=n.createBitmap(80,80,r.ARGB_8888.value),u=o.$new(p),_=i.$new();_.setAntiAlias(!0),_.setColor(Ss(t,e)),_.setStyle(s.STROKE.value),_.setStrokeWidth(5),_.setStrokeCap(l.ROUND.value),_.setStrokeJoin(a.ROUND.value);let h=d.$new();return h.moveTo(14,56),h.lineTo(40,20),h.lineTo(66,56),h.close(),u.drawPath(h,_),u.drawLine(27,56,27,42,_),u.drawLine(53,56,53,42,_),u.drawLine(27,42,40,56,_),u.drawLine(53,42,40,56,_),f.$new(t.getResources(),p)}catch{return null}}var $p="[LINGFANS_SYSTEMUI_SIDEBAR_F410S]",zt="opensource-systemui_sidebar_f410s_hook@3765b2052a48f86d",Ds="F410S",$s="com.pateo.systemui.ui.biz.leftnavigation.LefNavigationBarView",Up="com.pateo.systemui.ui.view.LeftDockImageViewSelect",Vp="/data/local/tmp/lf_superlingfans_sidebar_config.json",Cs="com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",rt=["dock_vehicle","dock_navigation","dock_avm","dock_music","dock_phone","dock_applist"],Us={btn_vehicle:"dock_vehicle",btn_navigation:"dock_navigation",btn_avm:"dock_avm",btn_media:"dock_music",btn_call:"dock_phone",btn_applist:"dock_applist"},_o="lf_sidebar_f410s:",Bp="vehicle:camp_mode",Eo="debug.lf.camp_mode_active",zp=22,Jp={name:"F410S",getCarServiceFallback:2,sceneControlProperty:557900757,sceneStatusProperty:557900757,pcuSceneStatusProperty:null,sceneOffValue:1,sceneCampValue:3,sceneCampOnStatus:4,sceneRestOnStatus:2,gearProperty:557862945,socProperty:557863572,socFallbackProperty:560001814,hybridTypeProperty:null,phevHybridTypeValue:"3",parkGearValues:[3,4,10]},je=80,ho=40,Gp=64,Vs="debug.lf.systemui_sidebar_state",Bs="debug.lf.systemui_sidebar_pid",zs="debug.lf.systemui_sidebar_version",Hp="debug.lf.systemui_sidebar_profile",Zp="debug.lf.systemui_sidebar_mode",qp="debug.lf.systemui_sidebar_enabled",Nn="debug.lf.systemui_sidebar_config_hash",Js="debug.lf.systemui_sidebar_item_count",Cn="debug.lf.systemui_sidebar_visible_count",Gs="debug.lf.systemui_sidebar_custom_count",Wp="debug.lf.systemui_sidebar_error",st="debug.lf.systemui_sidebar_diag",mo="debug.lf.systemui_sidebar_diag2",Kp="debug.lf.systemui_sidebar_diag3",Is="__LINGFANS_SYSTEMUI_SIDEBAR_F410S_INSTALLED_VERSION__",In=null,As=null,Ls=null,Hs=null,Zs=null,qs=null,go=null,nt=null,An=null,Ws=null,Ks=null,vo=null,Qs=null,So=null,Ys=null,Xs=null,Ts=null;var X=null,be=null,wo=null,Et=null,Jt=!1,at=!1,yo=0,Ns=!1,ks=!1,Ms=!1,ea=-1,xs="",Ps="",Os="",Ht=null,Ln=new Map,Rs=null,ta=null,Se=new Map,vt=new Map,lt=new Map,ot=new Map,St=new Map;function U(t){console.log(`${$p} ${t}`)}function xe(t){try{return t==null?"":String(t)}catch{return""}}function te(t){return xe(t).replace(/[\r\n]+/g," ").slice(0,88)}function Fe(t){try{return xe(In.get(t,""))}catch{return""}}function ne(t,e){try{In.set(t,te(e))}catch(n){U(`property_write_failed name=${t} error=${te(n)}`)}}function Je(t,e=""){ne(Vs,t),ne(Bs,Process.id),ne(zs,zt),ne(Hp,Ds),ne(Zp,"sidebar_config"),ne(Wp,e)}function Co(){return Fe(qp)==="1"}function Qp(){for(let t of b.enumerateClassLoadersSync())try{let e=b.ClassFactory.get(t);return e.use($s),U(`plugin_loader=${xe(t)}`),e}catch{}throw new Error("plugin_class_loader_not_found")}function Tn(t,e){try{let n=t.getClass().getDeclaredField(e);return n.setAccessible(!0),n.get(t)}catch(n){return U(`field_read_failed name=${e} error=${te(n)}`),null}}function na(){try{let t=An.class.getDeclaredField("instance");return t.setAccessible(!0),t.get(null)}catch(t){return U(`instance_read_failed error=${te(t)}`),null}}function Io(t){try{let e=Number(t.getId());return e>0?xe(t.getResources().getResourceEntryName(e)):""}catch{return""}}function _e(t){return b.cast(t,vo)}function De(t){return b.cast(t,Qs)}function ra(){try{let t=na();if(t===null)return null;let e=Tn(t,"mBinding");if(e===null)return null;let n=Tn(e,"rootPanel");return n===null?null:b.cast(n,b.use("android.view.ViewGroup"))}catch(t){return U(`root_read_failed error=${te(t)}`),null}}function bt(){X=null,Se.clear(),vt.clear(),lt.clear(),ot.clear(),St.clear(),at=!1}function Yp(t,e){try{let n=b.use("android.view.ViewGroup"),r=_e(e),o=De(e),i=b.cast(r.getParent(),n);return{id:t,panel:b.retain(r),panelIndex:Number(i.indexOfChild(r)),panelVisibility:Number(r.getVisibility()),panelLayoutParams:b.retain(r.getLayoutParams()),panelClickListener:Xp(r),panelClickable:!!r.isClickable(),image:b.retain(o),imageVisibility:Number(o.getVisibility()),imageLayoutParams:b.retain(o.getLayoutParams()),imageDrawable:kn(o.getDrawable(),o.getResources()),imageScaleType:b.retain(o.getScaleType()),imagePadding:[Number(o.getPaddingLeft()),Number(o.getPaddingTop()),Number(o.getPaddingRight()),Number(o.getPaddingBottom())]}}catch(n){return U(`snapshot_failed id=${t} error=${te(n)}`),null}}function Xp(t){try{let e=vo.class.getDeclaredField("mListenerInfo");e.setAccessible(!0);let n=e.get(t);if(n===null)return null;let r=n.getClass().getDeclaredField("mOnClickListener");r.setAccessible(!0);let o=r.get(n);return o===null?null:b.retain(o)}catch(e){return U(`listener_read_failed id=${Io(t)} error=${te(e)}`),null}}function kn(t,e){if(t===null)return null;try{let n=t.getConstantState();if(n!==null)return n.newDrawable(e).mutate()}catch{}try{return b.retain(t)}catch{return t}}function eh(){let t=ra();if(t===null)return!1;if(X!==null&&X.$isSameObject(t)&&Se.size===rt.length)return!0;bt(),X=b.retain(t);let e=b.use("android.view.ViewGroup"),n=b.cast(t,e),r=Number(n.getChildCount()),o=new Map;for(let s=0;s<r;s+=1){let l=_e(n.getChildAt(s)),a=Us[Io(l)];a!==void 0&&o.set(a,l)}if(o.size!==rt.length)return U(`snapshots_missing found=${o.size} expected=${rt.length}`),bt(),!1;for(let s of rt){let l=Yp(s,o.get(s));if(l===null)return bt(),!1;Se.set(s,l)}return b.cast(_e(Se.get(rt[0]).panel).getParent(),e).$isSameObject(t)?(U(`snapshots_ready count=${Se.size}`),!0):(U("panel_parent_mismatch"),bt(),!1)}function th(){let t=null,e=null;try{t=Zs.$new(Vp),e=qs.$new();let n=b.array("byte",new Array(4096).fill(0));for(;;){let r=Number(t.read(n));if(r<0)break;e.write(n,0,r)}return xe(go.$new(e.toByteArray(),"UTF-8")).trim()}catch(n){return U(`config_read_failed error=${te(n)}`),""}finally{try{t!==null&&t.close()}catch{}try{e!==null&&e.close()}catch{}}}function nh(t){let e=2166136261;for(let n=0;n<t.length;n+=1)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(16).padStart(8,"0")}function oa(t){return t.startsWith("app:")?t.slice(4):""}function Gt(t){return t===Bp}function rh(t){let e=oa(t);if(!e)return null;try{return wo.getApplicationIcon(e)}catch(n){return U(`app_icon_failed package=${e} error=${te(n)}`),null}}function js(t){return ws(be,t)}function oh(){let t=js(!1),e=js(!0);if(t===null||e===null)return null;let n=b.use("android.graphics.drawable.LevelListDrawable").$new();return n.addLevel(0,0,t),n.addLevel(1,1,e),n.setLevel(Fe(Eo)==="1"?1:0),n}function ih(){let t=Number(b.use("android.graphics.Color").WHITE.value),e=Se.get("dock_applist");if(e===void 0)return t;try{let n=De(e.image).getDrawable(),r=kn(n,De(e.image).getResources());if(r===null)return t;r.setLevel(1);let o=b.use("android.graphics.Bitmap"),i=b.use("android.graphics.Bitmap$Config"),s=o.createBitmap(je,je,i.ARGB_8888.value),l=b.use("android.graphics.Canvas").$new(s);r.setBounds(0,0,je,je),r.draw(l);let a=Number(s.getPixel(je/2,12));return(a>>>24&255)>=192?a:t}catch(n){return U(`selected_background_sample_failed error=${te(n)}`),t}}function Fs(t,e){let n=b.use("android.graphics.Bitmap"),r=b.use("android.graphics.Bitmap$Config"),o=n.createBitmap(je,je,r.ARGB_8888.value),i=b.use("android.graphics.Canvas").$new(o);if(e){let l=b.use("android.graphics.Paint").$new(1);l.setColor(ea),i.drawCircle(je/2,je/2,Gp/2,l)}let s=(je-ho)/2;return t.setBounds(s,s,s+ho,s+ho),t.draw(i),b.use("android.graphics.drawable.BitmapDrawable").$new(be.getResources(),o)}function sh(t){let e=b.use("android.graphics.drawable.LevelListDrawable").$new();return e.addLevel(0,0,Fs(t,!1)),e.addLevel(1,1,Fs(t,!0)),e.setLevel(0),e}function ah(){try{let t=xe(Ks.getTopAppPkgName(be));if(t)return t}catch(t){U(`oem_foreground_read_failed error=${te(t)}`)}try{let e=be.getSystemService("activity").getRunningTasks(1);if(e===null||Number(e.size())<1)return"";let n=b.use("android.app.ActivityManager$RunningTaskInfo"),o=b.cast(e.get(0),n).topActivity.value;return o===null?"":xe(o.getPackageName())}catch(t){return U(`foreground_read_failed error=${te(t)}`),""}}function Ao(t=""){let e=t||ah(),n=[];for(let r of lt.values()){if(!r.id.startsWith("custom:"))continue;let o=vt.get(r.id);if(o===void 0)continue;let i=r.id.slice(7)===e,s=De(o),l=i?1:0;s.setImageLevel(l);let a=s.getDrawable(),c=a===null?-1:Number(a.getLevel());n.push(`${r.id.slice(7)}:${l}/${c}`)}ne(Kp,`foreground=${e||"none"} levels=${n.join(",")||"none"}`),e!==xs&&(xs=e,U(`foreground_selection package=${e||"none"}`))}function lh(){Ht!==null&&Ht.syncStatus();let t=Fe(Eo)==="1"?"1":"0",e=po(be)?"night":"day";if(!(t===Ps&&e===Os)){Ps=t,Os=e;for(let n of lt.values()){if(!Gt(n.icon))continue;let r=aa(n),o=De(Mn(r,n));ia(o,n)&&o.invalidate()}U(`camp_mode_icon_state active=${t} theme=${e}`)}}function ch(t){let e=oa(t);if(e)try{let n=wo.getLaunchIntentForPackage(e);if(n===null)throw new Error("launch_intent_missing");n.addFlags(268435456),be.startActivity(n),U(`app_launched package=${e}`)}catch(n){U(`app_launch_failed package=${e} error=${te(n)}`)}}function dh(){if(Ht===null){U("camp_mode_controller_unavailable");return}Ht.toggle(),U(`camp_mode_direct_action active=${Fe(Eo)==="1"}`)}function uh(t,e,n){let r=Se.get(n.id),o=_e(t);if(n.action==="original"&&r!==void 0){o.setOnClickListener(r.panelClickListener),o.setClickable(r.panelClickable),ot.delete(n.id);return}if(n.action==="none"){o.setOnClickListener(null),o.setClickable(!1),ot.set(n.id,"none");return}o.setOnClickListener(ta),o.setClickable(!0),ot.set(n.id,n.action)}function ia(t,e){let n=Se.get(e.id),r=De(t);if(e.icon==="original"&&n!==void 0){let d=kn(n.imageDrawable,r.getResources());return d===null?!1:(r.setImageDrawable(d),r.setScaleType(n.imageScaleType),r.setPadding(...n.imagePadding),St.delete(e.id),!0)}let o=Gt(e.icon)?oh():rh(e.icon);if(o===null)return!1;let i=Gt(e.icon)?o:sh(o);r.setImageDrawable(i);let s=b.use("android.widget.ImageView$ScaleType"),l=Gt(e.icon);r.setScaleType(l?s.CENTER_INSIDE.value:s.CENTER.value);let a=Number(be.getResources().getDisplayMetrics().density.value),c=Math.round(a*(l?zp:4));return r.setPadding(c,l?c:0,c,l?c:0),St.set(e.id,b.retain(i)),!0}function fh(t){let e=vt.get(t.id);if(e!==void 0)return e;let n=So.$new(be),r=_e(n),o=b.use("java.lang.String");return r.setTag(o.$new(`${_o}${t.id}`)),vt.set(t.id,b.retain(r)),r}function sa(t){let e=_e(t),n=xe(e.getTag());if(n.startsWith(_o))return n.slice(_o.length);let r=Io(e);return Us[r]??r}function aa(t){let e=Se.get(t.id);return e===void 0?fh(t):e.panel}function Mn(t,e){let n=Se.get(e.id);return n===void 0?t:n.image}function la(){let t=Se.get(rt[0]),e=Number(_e(t.panel).getLayoutParams().width.value),n=Math.max(Number(_e(X).getWidth()),Number(_e(X).getMeasuredWidth())),r=Number(be.getResources().getDisplayMetrics().density.value);return Math.max(64,Math.round(r*((n>0?n:e)/r)))}function ph(){if(X===null)return;let t=_e(X.getRootView()),e=b.array("int",[0,0]),n=b.array("int",[0,0]);t.getLocationOnScreen(e),X.getLocationOnScreen(n);let r=Number(be.getResources().getDisplayMetrics().density.value),o=Math.round(r*60),i=Number(e[1])+Number(t.getHeight())-Number(t.getPaddingBottom()),s=Number(n[1]),l=Math.max(0,i-o),a=Number(X.getTranslationY())+o-s;X.setTranslationY(a);let c=X.getLayoutParams();c!==null&&Number(c.height.value)!==l&&(c.height=l,X.setLayoutParams(c)),X.requestLayout()}function ca(){let t=_e(X),e=_e(t.getRootView()),n=b.array("int",[0,0]),r=b.array("int",[0,0]),i=b.use("android.graphics.Rect").$new();t.getLocationOnScreen(n),e.getLocationOnScreen(r);let s=Number(r[1])+Number(e.getHeight())-Number(e.getPaddingBottom()),l=e.getGlobalVisibleRect(i)?Number(i.bottom.value):s,a=Math.min(s,l);return Math.max(0,a-Number(n[1]))}function da(t){ph();let e=t.filter(r=>r.visible).length,n=Number(be.getResources().getDisplayMetrics().density.value);return bs(ca(),e,la(),Math.round(n*56),Math.round(n*4),Math.round(n*4))}function hh(t,e){let n=Ys.$new(t,t);return n.setMargins(0,e,0,0),n}function _h(t){let e=da(t);if(e===null)return ne(mo,"layout_waiting"),!1;X.removeAllViews(),vt.clear(),Ln.clear(),ea=ih();for(let r of t)if(!r.visible){let o=Se.get(r.id);o!==void 0&&Ln.set(r.id,b.retain(_e(o.panel)))}let n=0;for(let r of t){let o=aa(r),i=Mn(o,r),s=Se.get(r.id),l=_e(o),a=De(i),c=r.visible?Number(e.topMargins[n++]):0,d=hh(Number(e.buttonSize),c);if(l.setLayoutParams(d),l.setVisibility(r.visible?b.use("android.view.View").VISIBLE.value:b.use("android.view.View").GONE.value),s!==void 0?a.setVisibility(s.imageVisibility):a.setVisibility(b.use("android.view.View").VISIBLE.value),!ia(i,r))return!1;Number(e.buttonSize)<la()&&a.setScaleType(b.use("android.widget.ImageView$ScaleType").CENTER_INSIDE.value),uh(l,a,r),X.addView(l,d)}return ne(mo,`layout height=${ca()} size=${e.buttonSize} gaps=${e.topMargins.join(",")} bottom=${e.bottomGap}`),Ao(),X.requestLayout(),X.invalidate(),!0}function mh(t){let e=_e(t.panel),n=De(t.image);e.setVisibility(t.panelVisibility),e.setLayoutParams(t.panelLayoutParams),e.setOnClickListener(t.panelClickListener),e.setClickable(t.panelClickable),n.setVisibility(t.imageVisibility),n.setLayoutParams(t.imageLayoutParams),n.setImageDrawable(kn(t.imageDrawable,n.getResources())),n.setScaleType(t.imageScaleType),n.setPadding(...t.imagePadding)}function bo(){if(!(!at||X===null||Se.size!==rt.length)){Jt=!0;try{X.removeAllViews();let t=Array.from(Se.values()).sort((e,n)=>e.panelIndex-n.panelIndex);for(let e of t)mh(e),X.addView(e.panel,e.panelLayoutParams);vt.clear(),lt.clear(),ot.clear(),St.clear(),Ln.clear(),at=!1,ne(Nn,""),ne(Js,0),ne(Cn,0),ne(Gs,0),Je("installed"),U("restore_complete")}catch(t){Je("error",te(t)),U(`restore_failed error=${te(t)}`)}finally{Jt=!1}}}function gh(t){if(X===null)return U("drift_detail container_missing"),!1;let e=b.use("android.view.ViewGroup"),n=b.cast(X,e),r=Number(n.getChildCount());if(r!==t.length)return U(`drift_detail child_count=${r} expected=${t.length}`),ne(st,`drift:child_count:${r}:${t.length}`),!1;let o=da(t);if(o===null)return U("drift_detail layout_not_ready"),!1;let i=b.use("android.view.View"),s=0;for(let l=0;l<t.length;l+=1){let a=t[l],c=_e(n.getChildAt(l)),d=De(Mn(c,a)),f=sa(c),p=Number(c.getVisibility()),u=a.visible?Number(i.VISIBLE.value):Number(i.GONE.value),_=c.getLayoutParams(),h=b.cast(_,Xs),m=a.visible?Number(o.topMargins[s++]):0,y=Number(_.width.value),v=Number(_.height.value),I=Number(h.topMargin.value);if(f!==a.id||p!==u)return U(`drift_detail index=${l} expected_id=${a.id} actual_id=${f} visibility=${p}/${u}`),ne(st,`drift:${l}:${a.id}:${f}:${p}:${u}`),!1;if(y!==Number(o.buttonSize)||v!==Number(o.buttonSize)||I!==m)return U(`drift_detail layout index=${l} id=${a.id} size=${y}x${v}/${o.buttonSize} top_margin=${I}/${m}`),!1;if(a.icon!=="original"){let A=St.get(a.id),L=d.getDrawable();if(A===void 0||L===null||A.$isSameObject!==void 0&&!A.$isSameObject(L))return U(`drift_detail custom_icon index=${l} id=${a.id}`),!1}}return!0}function ua(t,e,n){if(!at||Fe(Nn)!==e)return;let r=Number(Fe(Cn)||"0"),o=b.use("android.view.ViewGroup"),i=b.cast(X,o),s=0,l=b.use("android.view.View");for(let a=0;a<t.length;a+=1){let c=t[a];if(!c.visible)continue;let d=_e(i.getChildAt(a)),f=De(Mn(d,c)),p=!!d.isShown(),u=f.getDrawable()!==null&&Number(d.getVisibility())===Number(l.VISIBLE.value)&&(!p||Number(d.getWidth())>0&&Number(d.getHeight())>0&&Number(f.getWidth())>0&&Number(f.getHeight())>0);u&&(s+=1),n!=="poll"&&U(`render_check reason=${n} id=${c.id} ready=${u} panel=${d.getWidth()}x${d.getHeight()}`)}ne(Cn,s),ne(st,`verify:${s}/${t.length}:${n}`),(n!=="poll"||r!==s)&&U(`render_count reason=${n} visible=${s}`)}function it(t,e=""){if(!Jt){if(!Co()){bo();return}Jt=!0;try{if(!eh()){Je("waiting","sidebar_root_missing");return}let n=th(),r=gs(n),o=Sn(n);if(r===null||o===null)throw new Error("invalid_config");let i=nh(r);if(e&&e!==i)throw new Error("config_hash_mismatch");lt.clear(),ot.clear(),St.clear();for(let a of o.items)lt.set(a.id,a);if(!_h(o.items))throw new Error("sidebar_apply_rejected");let s=ys(o);at=!0,yo=0,ne(Nn,i),ne(Js,s.total),ne(Cn,0),ne(Gs,s.custom),Je("installed"),U(`apply_complete reason=${t} hash=${i} items=${s.total} visible=${s.visible} custom=${s.custom}`);let l=b.registerClass({name:`com.lingfans.frida.SidebarF410sVerify_${Process.id}_${Date.now()}`,implements:[b.use("java.lang.Runnable")],methods:{run(){ua(o.items,i,t)}}});Et.postDelayed(l.$new(),300)}catch(n){at&&bo(),yo=Date.now()+3e3,Je("error",te(n)),ne(st,`apply_failed:${xe(n)}`),U(`apply_failed reason=${t} error=${te(n)}`)}finally{Jt=!1}}}function yh(){try{if(!Co()){bo();return}if(!at){Date.now()>=yo&&it("poll");return}let t=ra();if(t===null){Je("waiting","sidebar_root_missing");return}if(X===null||!X.$isSameObject(t)){U("root_recreated_detected"),bt(),it("root_recreated");return}let e=Array.from(lt.values());Ao(),lh(),gh(e)?ua(e,Fe(Nn),"poll"):(U("view_drift_detected"),it("view_drift"))}catch(t){U(`poll_failed error=${te(t)}`),ne(st,`poll_failed:${te(t)}`)}}function bh(){if(ta=b.registerClass({name:`com.lingfans.frida.SidebarF410sClick_${Process.id}`,implements:[b.use("android.view.View$OnClickListener")],methods:{onClick(r){let o=sa(_e(r));ne("debug.lf.sidebar_last_click",o);let i=ot.get(o)||"none";Gt(i)?dh():i.startsWith("app:")&&ch(i),U(`custom_click id=${o} action=${i}`)}}}).$new(),Rs=b.registerClass({name:`com.lingfans.frida.SidebarF410sReceiver_${Process.id}`,superClass:b.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(r,o){let i=xe(o.getStringExtra("config_hash")).trim();if(ne(st,`broadcast_received hash=${i}`),!/^[0-9a-f]{8}$/.test(i)){U(`config_notification_rejected hash=${te(i)}`);return}it("broadcast",i)}}}}).$new(),be.registerReceiver(Rs,Hs.$new(Cs)),!ks){ks=!0;let r=Ws.handleTopActivityChange.overload("java.lang.String","java.lang.String");r.implementation=function(o,i){r.call(this,o,i);try{Ao(xe(o))}catch(s){U(`foreground_selection_failed error=${te(s)}`)}},U("hook_installed SelectStatusManger.handleTopActivityChange")}if(!Ms){Ms=!0;let r=An.onThemeUpdate.overload("java.lang.String");r.implementation=function(o){r.call(this,o);try{Co()&&it("theme_changed")}catch(i){U(`theme_reapply_failed error=${te(i)}`)}},U("hook_installed LefNavigationBarView.onThemeUpdate")}if(!Ns){Ns=!0;let r=b.use("android.view.View").GONE.value,o=So.setVisibility.overload("int");o.implementation=function(i){let s=o.call(this,i);try{for(let[l,a]of Ln)if(a.$isSameObject(this)&&Number(i)!==Number(r)){o.call(this,r),ne(mo,`visibility_guarded id=${l} requested=${i}`),U(`visibility_guarded id=${l} requested=${i}`);break}}catch(l){U(`visibility_guard_failed error=${te(l)}`),ne(st,`visibility_guard_failed:${te(l)}`)}return s},U("hook_installed View.setVisibility")}let t=An.newInstance.overload("android.content.Context");t.implementation=function(r){let o=t.call(this,r);try{Et.post(b.registerClass({name:`com.lingfans.frida.SidebarF410sCreated_${Process.id}_${Date.now()}`,implements:[b.use("java.lang.Runnable")],methods:{run(){bt(),it("view_created")}}}).$new())}catch(i){U(`created_notify_failed error=${te(i)}`)}return o};let n=b.registerClass({name:`com.lingfans.frida.SidebarF410sPoll_${Process.id}`,implements:[b.use("java.lang.Runnable")],methods:{run(){yh()}}}).$new();Et.post(n),setInterval(()=>{try{Et.post(n)}catch(r){U(`poll_post_failed error=${te(r)}`)}},1e3),U(`runtime_receiver_registered action=${Cs}`)}b.available?b.perform(()=>{try{if(U(`java_available android=${b.androidVersion} pid=${Process.id}`),xe(b.androidVersion)!=="9"){U("unsupported_android_version");return}if(In=b.use("android.os.SystemProperties"),Fe(Vs)==="installed"&&Fe(Bs)===String(Process.id)&&Fe(zs)===zt){U("hooks_already_installed");return}let t=globalThis;if(t[Is]===zt){U("hooks_already_installed");return}t[Is]=zt,As=b.use("android.os.Handler"),Ls=b.use("android.os.Looper"),Hs=b.use("android.content.IntentFilter"),Zs=b.use("java.io.FileInputStream"),qs=b.use("java.io.ByteArrayOutputStream"),go=b.use("java.lang.String"),Ts=b.use("android.widget.Toast"),nt=Qp(),An=nt.use($s),Ws=nt.use("com.pateo.systemui.ui.biz.SelectStatusManger"),Ks=nt.use("com.pateo.repository.utils.CommonUtil"),vo=nt.use("android.view.View"),Qs=nt.use("android.widget.ImageView"),So=nt.use(Up),Ys=b.use("android.widget.LinearLayout$LayoutParams"),Xs=b.use("android.view.ViewGroup$MarginLayoutParams");let e=na();if(e===null)Je("waiting","sidebar_view_missing"),U("view_not_created_yet");else{let n=Tn(e,"mBinding"),r=n===null?null:Tn(n,"rootPanel");if(r!==null){X=b.retain(b.cast(r,b.use("android.view.ViewGroup")));let o=_e(X);be=b.retain(o.getContext())}}if(be===null)throw new Error("sidebar_context_missing");wo=b.retain(be.getPackageManager()),Et=As.$new(Ls.getMainLooper()),Ht=vs({context:be,systemProperties:In,toast:Ts,javaString:go,writeProperty:ne,log:U},Jp),bh(),Je("installed"),U(`hooks_installed version=${zt} profile=${Ds}`),Et.post(b.registerClass({name:`com.lingfans.frida.SidebarF410sInitial_${Process.id}_${Date.now()}`,implements:[b.use("java.lang.Runnable")],methods:{run(){it("initial")}}}).$new())}catch(t){Je("error",te(t)),U(`install_failed error=${te(t)}`)}}):U("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: systemui_sidebar_f410s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_sidebar_f410s_hook@3765b2052a48f86d */
/* LINGFANS_PLAN_BINDING: plan.systemui_sidebar|runtime.systemui_sidebar.3c96a151ce1c0dda */
