"use strict";(()=>{var da=Object.defineProperty;var ua=(t,e)=>{for(var n in e)da(t,n,{get:e[n],enumerable:!0})};var Pe=[],Le=[],On="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=On.length;t<e;++t)Pe[t]=On[t],Le[On.charCodeAt(t)]=t;Le[45]=62;Le[95]=63;function fa(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function pa(t,e,n){return(e+n)*3/4-n}function jo(t){let e=fa(t),n=e[0],r=e[1],o=new Uint8Array(pa(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Le[t.charCodeAt(l)]<<18|Le[t.charCodeAt(l+1)]<<12|Le[t.charCodeAt(l+2)]<<6|Le[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Le[t.charCodeAt(l)]<<2|Le[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Le[t.charCodeAt(l)]<<10|Le[t.charCodeAt(l+1)]<<4|Le[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function ha(t){return Pe[t>>18&63]+Pe[t>>12&63]+Pe[t>>6&63]+Pe[t&63]}function _a(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(ha(i))}return r.join("")}function Rn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(_a(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Pe[i>>2]+Pe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Pe[i>>10]+Pe[i>>4&63]+Pe[i<<2&63]+"=")}return r.join("")}function Et(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=n?o-1:0,p=n?-1:1,u=t[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function jn(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=h*128}var ya={INSPECT_MAX_BYTES:50},Fn=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Ue(t){if(t>Fn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,y.prototype),e}function y(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return $n(t)}return Bo(t,e,n)}y.poolSize=8192;function Bo(t,e,n){if(typeof t=="string")return Ea(t,e);if(ArrayBuffer.isView(t))return va(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Un(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return y.from(r,e,n);let o=Sa(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return y.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}y.from=function(t,e,n){return Bo(t,e,n)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function $o(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function ba(t,e,n){return $o(t),t<=0?Ue(t):e!==void 0?typeof n=="string"?Ue(t).fill(e,n):Ue(t).fill(e):Ue(t)}y.alloc=function(t,e,n){return ba(t,e,n)};function $n(t){return $o(t),Ue(t<0?0:Vn(t)|0)}y.allocUnsafe=function(t){return $n(t)};y.allocUnsafeSlow=function(t){return $n(t)};function Ea(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Vo(t,e)|0,r=Ue(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Dn(t){let e=t.length<0?0:Vn(t.length)|0,n=Ue(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function va(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Un(e.buffer,e.byteOffset,e.byteLength)}return Dn(t)}function Un(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,y.prototype),r}function Sa(t){if(y.isBuffer(t)){let e=Vn(t.length)|0,n=Ue(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ue(0):Dn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Dn(t.data)}function Vn(t){if(t>=Fn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Fn.toString(16)+" bytes");return t|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,n){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=y.from(n,n.offset,n.byteLength)),!y.isBuffer(e)||!y.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=y.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Vo(t,e){if(y.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Bn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Qo(t).length;default:if(o)return r?-1:Bn(t).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=Vo;function wa(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Pa(this,e,n);case"utf8":case"utf-8":return Jo(this,e,n);case"ascii":return xa(this,e,n);case"latin1":case"binary":return Ma(this,e,n);case"base64":return Na(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Oa(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function We(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)We(this,n,n+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)We(this,n,n+3),We(this,n+1,n+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)We(this,n,n+7),We(this,n+1,n+6),We(this,n+2,n+5),We(this,n+3,n+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Jo(this,0,e):wa.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",n=ya.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function zo(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:Fo(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Fo(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Fo(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(t,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}y.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};y.prototype.indexOf=function(e,n,r){return zo(this,e,n,r,!0)};y.prototype.lastIndexOf=function(e,n,r){return zo(this,e,n,r,!1)};function Ia(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function Ca(t,e,n,r){return Qt(Bn(e,t.length-n),t,n,r)}function Aa(t,e,n,r){return Qt(Da(e),t,n,r)}function Ta(t,e,n,r){return Qt(Qo(e),t,n,r)}function La(t,e,n,r){return Qt(Ua(e,t.length-n),t,n,r)}y.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Ia(this,e,n,r);case"utf8":case"utf-8":return Ca(this,e,n,r);case"ascii":case"latin1":case"binary":return Aa(this,e,n,r);case"base64":return Ta(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return La(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Na(t,e,n){return e===0&&n===t.length?Rn(t):Rn(t.slice(e,n))}function Jo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return ka(r)}var Do=4096;function ka(t){let e=t.length;if(e<=Do)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=Do));return n}function xa(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Ma(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Pa(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Ba[t[i]];return o}function Oa(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,y.prototype),o};function fe(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,at(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&vt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,at(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&vt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};y.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};y.prototype.readInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,at(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&vt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,at(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&vt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),Et(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),Et(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),Et(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),Et(this,e,!1,52,8)};function we(t,e,n,r,o,i){if(!y.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;we(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;we(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,1,255,0),this[n]=e&255,n+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Go(t,e,n,r,o){Ko(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Ho(t,e,n,r,o){Ko(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}y.prototype.writeBigUInt64LE=function(e,n=0){return Go(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,n=0){return Ho(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);we(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);we(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};y.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};y.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};y.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};y.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};y.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||we(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};y.prototype.writeBigInt64LE=function(e,n=0){return Go(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,n=0){return Ho(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Zo(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function qo(t,e,n,r,o){return e=+e,n=n>>>0,o||Zo(t,e,n,4,34028234663852886e22,-34028234663852886e22),jn(t,e,n,r,23,4),n+4}y.prototype.writeFloatLE=function(e,n,r){return qo(this,e,n,!0,r)};y.prototype.writeFloatBE=function(e,n,r){return qo(this,e,n,!1,r)};function Wo(t,e,n,r,o){return e=+e,n=n>>>0,o||Zo(t,e,n,8,17976931348623157e292,-17976931348623157e292),jn(t,e,n,r,52,8),n+8}y.prototype.writeDoubleLE=function(e,n,r){return Wo(this,e,n,!0,r)};y.prototype.writeDoubleBE=function(e,n,r){return Wo(this,e,n,!1,r)};y.prototype.copy=function(e,n,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};y.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var st={};function zn(t,e,n){st[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}zn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);zn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);zn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=Uo(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=Uo(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Uo(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Ra(t,e,n){at(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&vt(e,t.length-(n+1))}function Ko(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new st.ERR_OUT_OF_RANGE("value",l,t)}Ra(r,o,i)}function at(t,e){if(typeof t!="number")throw new st.ERR_INVALID_ARG_TYPE(e,"number",t)}function vt(t,e,n){throw Math.floor(t)!==t?(at(t,n),new st.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new st.ERR_BUFFER_OUT_OF_BOUNDS:new st.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var ja=/[^+/0-9A-Za-z-_]/g;function Fa(t){if(t=t.split("=")[0],t=t.trim().replace(ja,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Bn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Da(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Ua(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Qo(t){return jo(Fa(t))}function Qt(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Ba=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var gn={};ua(gn,{ArtMethod:()=>cn,ArtStackVisitor:()=>Sr,DVM_JNI_ENV_OFFSET_SELF:()=>bi,HandleVector:()=>Lt,VariableSizedHandleScope:()=>Nt,backtrace:()=>Fr,deoptimizeBootImage:()=>Vr,deoptimizeEverything:()=>$r,deoptimizeMethod:()=>Br,ensureClassInitialized:()=>cd,getAndroidApiLevel:()=>de,getAndroidVersion:()=>kt,getApi:()=>Q,getArtApexVersion:()=>kr,getArtClassSpec:()=>Mr,getArtFieldSpec:()=>_n,getArtMethodSpec:()=>Ce,getArtThreadFromEnv:()=>mn,getArtThreadSpec:()=>dt,makeArtClassLoaderVisitor:()=>jr,makeArtClassVisitor:()=>Rr,makeMethodMangler:()=>nu,makeObjectVisitorPredicate:()=>Jr,revertGlobalPatches:()=>Dr,translateMethod:()=>ru,withAllArtThreadsSuspended:()=>Or,withRunnableArtThread:()=>Ne});var{pageSize:Jn,pointerSize:$a}=Process,Gn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Jn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Jn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Jn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Yo(o.sub(e)),l=Yo(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Yo(t){let e=$a===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function Hn(t){return new Gn(t)}function Ee(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Yt={v1_0:805371904,v1_2:805372416},Xt={canTagObjects:1},{pointerSize:Va}=Process,za={exceptions:"propagate"};function Be(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Be.prototype.deallocate=St(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Be.prototype.getLoadedClasses=St(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);Ee("EnvJvmti::getLoadedClasses",r)});Be.prototype.iterateOverInstancesOfClass=St(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);Ee("EnvJvmti::iterateOverInstancesOfClass",i)});Be.prototype.getObjectsWithTags=St(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);Ee("EnvJvmti::getObjectsWithTags",s)});Be.prototype.addCapabilities=St(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function St(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Va).readPointer(),e,n,za));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function $e(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function me(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var en=Process.pointerSize,Ge=2,Ja=28,Ga=34,Ha=37,Za=40,qa=43,Wa=46,Ka=49,Qa=52,Ya=55,Xa=58,el=61,tl=64,nl=67,rl=70,ol=73,il=76,sl=79,al=82,ll=85,cl=88,dl=91,ul=114,fl=117,pl=120,hl=123,_l=126,ml=129,gl=132,yl=135,bl=138,El=141,vl=95,Sl=96,wl=97,Il=98,Cl=99,Al=100,Tl=101,Ll=102,Nl=103,kl=104,xl=105,Ml=106,Pl=107,Ol=108,Rl=109,jl=110,Fl=111,Dl=112,Ul=145,Bl=146,$l=147,Vl=148,zl=149,Jl=150,Gl=151,Hl=152,Zl=153,ql=154,Wl=155,Kl=156,Ql=157,Yl=158,Xl=159,ec=160,tc=161,nc=162,rc={pointer:Ga,uint8:Ha,int8:Za,uint16:qa,int16:Wa,int32:Ka,int64:Qa,float:Ya,double:Xa,void:el},oc={pointer:tl,uint8:nl,int8:rl,uint16:ol,int16:il,int32:sl,int64:al,float:ll,double:cl,void:dl},ic={pointer:ul,uint8:fl,int8:pl,uint16:hl,int16:_l,int32:ml,int64:gl,float:yl,double:bl,void:El},sc={pointer:vl,uint8:Sl,int8:wl,uint16:Il,int16:Cl,int32:Al,int64:Tl,float:Ll,double:Nl},ac={pointer:kl,uint8:xl,int8:Ml,uint16:Pl,int16:Ol,int32:Rl,int64:jl,float:Fl,double:Dl},lc={pointer:Ul,uint8:Bl,int8:$l,uint16:Vl,int16:zl,int32:Jl,int64:Gl,float:Hl,double:Zl},cc={pointer:ql,uint8:Wl,int8:Kl,uint16:Ql,int16:Yl,int32:Xl,int64:ec,float:tc,double:nc},ei={exceptions:"propagate"},Zn=null,or=[];E.dispose=function(t){or.forEach(t.deleteGlobalRef,t),or=[]};function Ke(t){return or.push(t),t}function tn(t){return Zn===null&&(Zn=t.handle.readPointer()),Zn}function R(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(tn(this).add(t*en).readPointer(),e,n,ei));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=R(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=R(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,dc(this.vm,e)),o};function dc(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=R(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=R(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=R(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=R(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=R(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=R(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=R(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=R(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=R(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=R(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=R(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=R(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=R(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=R(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=R(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=R(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=R(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=R(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=R(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=R(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=R(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=R(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=R(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=R(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=R(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=R(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=R(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=R(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=R(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=R(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=R(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=R(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=R(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=R(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=R(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=R(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=R(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=R(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=R(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=R(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=R(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=R(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=R(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=R(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=R(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=R(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=R(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=R(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=R(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=R(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=R(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=R(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=R(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseByteArrayElements=R(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseCharArrayElements=R(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseShortArrayElements=R(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseIntArrayElements=R(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseLongArrayElements=R(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseFloatArrayElements=R(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseDoubleArrayElements=R(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.getByteArrayRegion=R(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=R(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=R(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=R(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=R(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=R(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=R(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=R(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=R(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=R(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=R(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=R(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=R(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=R(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Xo=new Map;function nn(t,e,n,r){return sr(this,"p",fc,t,e,n,r)}function ir(t,e,n,r){return sr(this,"v",pc,t,e,n,r)}function uc(t,e,n,r){return sr(this,"n",hc,t,e,n,r)}function sr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Xo.get(l);return a===void 0&&(a=n(t,r,o,i,ei),Xo.set(l,a)),a}function fc(t,e,n,r,o){return new NativeFunction(tn(t).add(e*en).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function pc(t,e,n,r,o){return new NativeFunction(tn(t).add(e*en).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function hc(t,e,n,r,o){return new NativeFunction(tn(t).add(e*en).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return ir.call(this,Ja,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=rc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return ir.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=oc[t];if(r===void 0)throw new Error("Unsupported type: "+t);return uc.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=ic[t];if(r===void 0)throw new Error("Unsupported type: "+t);return ir.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=sc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return nn.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=lc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return nn.call(this,e,t,[])};E.prototype.setField=function(t){let e=ac[t];if(e===void 0)throw new Error("Unsupported type: "+t);return nn.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=cc[t];if(e===void 0)throw new Error("Unsupported type: "+t);return nn.call(this,e,"void",[t])};var qn=null;E.prototype.javaLangClass=function(){if(qn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);qn={handle:Ke(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return qn};var Wn=null;E.prototype.javaLangObject=function(){if(Wn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Wn={handle:Ke(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Wn};var Kn=null;E.prototype.javaLangReflectConstructor=function(){if(Kn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Kn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Kn};var Qn=null;E.prototype.javaLangReflectMethod=function(){if(Qn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Qn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Qn};var Yn=null;E.prototype.javaLangReflectField=function(){if(Yn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Yn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Yn};var Xn=null;E.prototype.javaLangReflectTypeVariable=function(){if(Xn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Xn={handle:Ke(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Xn};var er=null;E.prototype.javaLangReflectWildcardType=function(){if(er===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);er={handle:Ke(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return er};var tr=null;E.prototype.javaLangReflectGenericArrayType=function(){if(tr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{tr={handle:Ke(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return tr};var nr=null;E.prototype.javaLangReflectParameterizedType=function(){if(nr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);nr={handle:Ke(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return nr};var rr=null;E.prototype.javaLangString=function(){if(rr===null){let t=this.findClass("java/lang/String");try{rr={handle:Ke(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return rr};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var ti=65542,lt=Process.pointerSize,ar=Process.getCurrentThreadId(),Qe=new Map,wt=new Map;function Oe(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*lt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*lt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*lt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),Qe.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===ar;if(p||this.unlink(a),!f&&!p){let u=Qe.get(a);Qe.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(lt);return Ee("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){Ee("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();Qe.has(l)&&Qe.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(lt),c=o(e,a,ti);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return Ee("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(ti);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(lt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=wt.get(l);c===void 0?wt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=wt.get(l);a[1]===1?wt.delete(l):a[1]--};function s(l){let a=wt.get(l);return a===void 0?null:a[0]}i.call(this)}Oe.dispose=function(t){Qe.get(ar)===!0&&(Qe.delete(ar),t.detachCurrentThread())};var _c=4,I=Process.pointerSize,{readU32:mc,readPointer:gc,writeU32:yc,writePointer:bc}=NativePointer.prototype,Ec=1,vc=8,Sc=16,an=256,wc=524288,Ic=2097152,yi=1073741824,Cc=524288,Ac=134217728,ni=1048576,Tc=2097152,Lc=268435456,Nc=268435456,kc=0,yr=3,br=5,Nr=ptr(1).not(),xc=2147467263,Mc=4294963200,hn=17*I,Pc=18*I,bi=12,Oc=112,Rc=116,jc=0,cr=56,ri=4,Fc=8,Dc=10,Uc=12,Bc=14,$c=28,Vc=36,zc=0,Jc=1,Gc=2,Hc=3,Zc=4,qc=5,Wc=6,Kc=7,oi=2147483648,Qc=28,Tt=3*I,Yc=3*I,Xc=1,ed=1,Ei=me(ud),td=me(Id),Ce=me(Ad),dt=me(Td),nd=me(Ld),rd=me(Fd),kt=me(Md),vi=me(Pd),de=me(Od),kr=me(Rd),od=me($d),id=Process.arch==="ia32"?Tu:Au,oe={exceptions:"propagate"},It={},dr=null,ur=null,Si=null,ue=null,xr=[],ln=new Map,wi=[],fr=null,ii=0,si=!1,ai=!1,Ct=null,sd=[],pr=null,rn=null;function Q(){return dr===null&&(dr=ad()),dr}function ad(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],oe)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],oe)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;de()>=26?_=id(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],oe),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,g){return _(h,g)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],oe);this["art::ThreadList::SuspendAll"]=function(h,m,g){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],oe);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],oe);this["art::gc::Heap::GetInstances"]=function(h,m,g,b,S){_(h,m,g,0,b,S)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=sn(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Bd(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=sn(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=sn(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=sn(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],oe)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],oe);this["art::mirror::Object::Clone"]=function(h,m){let g=NULL;return _(h,m,g)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],oe);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],oe);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],oe):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(I),f=Memory.alloc(_c);if(Ee("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=de(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(I).readPointer();o.artRuntime=h;let m=Ei(o),g=m.offset,b=g.instrumentation;o.artInstrumentation=b!==null?h.add(b):null,kr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(g.heap).readPointer(),o.artThreadList=h.add(g.threadList).readPointer();let A=h.add(g.classLinker).readPointer(),L=Cd(h,m).offset,j=A.add(L.quickResolutionTrampoline).readPointer(),x=A.add(L.quickImtConflictTrampoline).readPointer(),T=A.add(L.quickGenericJniTrampoline).readPointer(),v=A.add(L.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:A,quickResolutionTrampoline:j,quickImtConflictTrampoline:x,quickGenericJniTrampoline:T,quickToInterpreterBridgeTrampoline:v};let N=new Oe(o);o.artQuickGenericJniTrampoline=hr(T,N),o.artQuickToInterpreterBridge=hr(v,N),o.artQuickResolutionTrampoline=hr(j,N),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Eu(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=vu(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ue=Jd(o,N),Cu(o);let F=null;Object.defineProperty(o,"jvmti",{get(){return F===null&&(F=[ld(N,this.artRuntime)]),F[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],oe),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],oe),Si=r?Cr:Ar,o}function ld(t,e){let n=null;return t.perform(()=>{let r=Q().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(I);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Yt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Be(a,t);let c=Memory.alloc(8);c.writeU64(Xt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function cd(t,e){Q().flavor==="art"&&t.getClassName(e)}function dd(t){return{offset:I===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function ud(t){let e=t.vm,n=t.artRuntime,r=I===4?200:384,o=r+100*I,i=de(),s=vi(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=I)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*I],u=d-I):i>=30||s==="R"?(p=[d-3*I,d-4*I],u=d-I):i>=29?p=[d-2*I]:i>=27?p=[d-Tt-3*I]:p=[d-Tt-2*I];for(let _ of p){let h=_-I,m=h-I,g;l?g=m-9*I:i>=24?g=m-8*I:i>=23?g=m-7*I:g=m-4*I;let b={offset:{heap:g,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(Ii(n,b)!==null){a=b;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=kr()>=36e7;return a.offset.instrumentation=c?gd(t):pd(t),a.offset.jniIdsIndirection=vd(t),a}var fd={ia32:li,x64:li,arm:hd,arm64:_d};function pd(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:$e(e,fd[Process.arch],{limit:30})}function li(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function hd(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function _d(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var md={ia32:ci,x64:ci,arm:yd,arm64:bd};function gd(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:$e(e,md[Process.arch],{limit:30})}function ci(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function yd(t){return null}function bd(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Ed={ia32:di,x64:di,arm:Sd,arm64:wd};function vd(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=$e(e,Ed[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function di(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Sd(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function wd(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Id(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${I}-${de()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Cd(t,e){let n=Ii(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Ii(t,e){if(ur!==null)return ur;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=I===4?100:200,l=s+100*I,a=de(),c=null;for(let d=s;d!==l;d+=I)if(o.add(d).readPointer().equals(i)){let p;a>=30||vi()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*I,_;a>=23?_=u-2*I:_=u-3*I,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-I,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+I}};break}return c!==null&&(ur=c),c}function Mr(t){let n=null;return t.perform(r=>{let o=_n(t),i=Ce(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:I,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,_)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},c=(p,u,_,h)=>{try{let m=a(p,u,h.artArrayLengthSize);if(m===null)return!1;let g=Math.min(m.length,h.artArrayMax);for(let b=0;b!==g;b++)if(m.data.add(b*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Ne(t,r,T=>{p=Q()["art::JavaVMExt::DecodeGlobal"](t,T,f)});let u=pi(r.getFieldId(f,"name","Ljava/lang/String;")),_=pi(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,m=-1;for(let T=0;T!==256;T+=4)h===-1&&c(p,T,_,s)&&(h=T),m===-1&&c(p,T,u,s)&&(m=T);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let g=m!==h?h:0,b=m,S=-1,A=Ur(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let T=0;T!==256;T+=4)S===-1&&c(p,T,A,l)&&(S=T);if(S===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let L=-1,x=a(p,S,l.artArrayLengthSize).length;for(let T=S;T!==256;T+=4)if(p.add(T).readU16()===x){L=T;break}if(L===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:b,methods:S,sfields:g,copiedMethodsOffset:L}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function Ad(t){let e=Q(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Ur(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=de(),d=c<=21?8:I,f=Ec|vc|Sc|an,p=~(yi|Lc|Tc)>>>0,u=null,_=null,h=2;for(let b=0;b!==64&&h!==0;b+=4){let S=i.add(b);if(u===null){let A=S.readPointer();A.compare(l)>=0&&A.compare(a)<0&&(u=b,h--)}_===null&&(S.readU32()&p)===f&&(_=b,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+I,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function _n(t){let e=de();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Td(t){let e=de(),n;return t.perform(r=>{let o=mn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let p=144;p!==256;p+=I)if(o.add(p).readPointer().equals(i)){l=p-6*I,d=p-4*I,f=p+2*I,e<=22&&(l-=I,s=l-I-9*8-3*4,a=p+6*I,d-=I,f-=I),c=p+9*I,e<=22&&(c+=2*I+4,I===8&&(c+=4)),e>=23&&(c+=I);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),n}function Ld(){return de()>=23?{offset:{topQuickFrame:0,link:I}}:{offset:{topQuickFrame:2*I,link:0}}}var Nd={ia32:ui,x64:ui,arm:kd,arm64:xd};function hr(t,e){let n;return e.perform(r=>{let o=mn(r),i=Nd[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function ui(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function kd(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function xd(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function mn(t){return t.handle.add(I).readPointer()}function Md(){return Pr("ro.build.version.release")}function Pd(){return Pr("ro.build.version.codename")}function Od(){return parseInt(Pr("ro.build.version.sdk"),10)}function Rd(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):fi()}catch{return fi()}}function fi(){return de()*1e7}var _r=null,jd=92;function Pr(t){_r===null&&(_r=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],oe));let e=Memory.alloc(jd);return _r(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ne(t,e,n){let r=rd(t,e),o=mn(e).toString();if(It[o]=n,r(e.handle),It[o]!==void 0)throw delete It[o],new Error("Unable to perform state transition; please file a bug")}function Fd(t,e){let n=new NativeCallback(Dd,"void",["pointer"]);return Ti(t,e,n)}function Dd(t){let e=t.toString(),n=It[e];delete It[e],n(t)}function Or(t){let e=Q(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Er=class{constructor(e){let n=Memory.alloc(4*I),r=n.add(I);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*I).writePointer(o),this.handle=n,this._onVisit=o}};function Rr(t){return Q()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Er(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var vr=class{constructor(e){let n=Memory.alloc(4*I),r=n.add(I);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*I).writePointer(o),this.handle=n,this._onVisit=o}};function jr(t){return new vr(t)}var Ud={"include-inlined-frames":0,"skip-inlined-frames":1},Sr=class{constructor(e,n,r,o=0,i=!0){let s=Q(),l=512,a=3*I,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,Ud[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*I).writePointer(f),this.handle=c,this._onVisitFrame=f;let p=c.add(I===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(I),this._curQuickFramePc=p.add(2*I),this._curOatQuickMethodHeader=p.add(3*I),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Q()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new cn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new fn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},cn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new fn;return Q()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Bd(t){return function(e){let n=Memory.alloc(12);return od(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function $d(t){let e=NULL;switch(Process.arch){case"ia32":e=ct(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=ct(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=ct(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=ct(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],oe)}var Vd={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},wr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function ct(t,e){fr===null&&(fr=Memory.alloc(Process.pageSize));let n=fr.add(ii),r=Process.arch,o=wr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),ii+=t,r==="arm"?n.or(1):n}function zd(t,e){Gd(e),Kd(e)}function Jd(t,e){let n=dt(e).offset,r=nd().offset,o=`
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
`,i=8,s=I,l=I,a=I,d=Memory.alloc(i+s+l+a),f=d.add(i),p=f.add(s),u=p.add(l),_=t.find(I===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Gd(t){ai||(ai=!0,Hd(t),Zd(),qd(),Wd())}function Hd(t){let e=Q();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new un(r);o.activate(t),wi.push(o)})}function Zd(){let t=Q(),e=de(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ue.hooks.Interpreter.doCall)}function qd(){let t=Q(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Ce(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ue.replacedMethods.synchronize(i,r,o)}})}function Wd(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Q(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Ce(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ue.replacedMethods.synchronize(c,l,a)});return}}function Kd(t){if(si)return;if(si=!0,!Yd()){let{getOatQuickMethodHeaderImpl:i}=ue;if(i===null)return;try{Interceptor.replace(i,ue.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=de(),n=null,r=Q();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ue.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ue.hooks.Gc.runFlip)}var Qd={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:mr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:mr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:mr}],instrument:eu},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:gr},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:gr},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:gr}],instrument:tu}};function mr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),$e(d.or(1),p,{limit:3});function p(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function gr({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),$e(c,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:_}=p.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Yd(){if(de()<31)return!1;let t=Qd[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Xd})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Q().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Xd(){return{}}var dn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function eu({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(ue.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),xr.push(new dn(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function tu({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let _=0;_!==f;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ue.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=f-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),xr.push(new dn(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function nu(t){return new Si(t)}function ru(t){return ue.replacedMethods.translate(t)}function Fr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Ct===null&&(Ct=ou(t,r)),Ct.backtrace(r,n)}function ou(t,e){let n=Q(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ue.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],oe),s=new NativeFunction(o._destroy,"void",["pointer"],oe),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Ti(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let _=i(p,u),h=new Ir(_);return Script.bindWeak(h,f.bind(null,_)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var Ir=class{constructor(e){this.handle=e}get id(){return Ct.getId(this.handle)}get frames(){return Ct.getFrames(this.handle)}};function Dr(){ln.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),ln.clear();for(let t of wi.splice(0))t.deactivate();for(let t of xr.splice(0))t.revert()}function Ur(t){return Ci(t,"art::jni::JniIdManager::DecodeMethodId")}function pi(t){return Ci(t,"art::jni::JniIdManager::DecodeFieldId")}function Ci(t,e){let n=Q(),r=Ei(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==kc){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var iu={ia32:su,x64:au,arm:lu,arm64:cu};function su(t,e,n,r,o){let i=dt(o).offset,s=Ce(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ue.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function au(t,e,n,r,o){let i=dt(o).offset,s=Ce(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ue.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function lu(t,e,n,r,o){let i=Ce(o).offset,s=e.and(Nr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),f=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ue.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function cu(t,e,n,{availableScratchRegs:r},o){let i=Ce(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ue.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var du={ia32:hi,x64:hi,arm:uu,arm64:fu};function hi(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function uu(t,e,n){let r=t.and(Nr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function fu(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var pu={ia32:5,x64:16,arm:8,arm64:16},un=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Nr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=wr[Process.arch],o=Vd[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let _ of[p,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,f.delete(m)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){rn===null&&(rn=Hn(I===4?128:256));let e=pu[Process.arch],n,r,o=1,i={};if(I===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=xc):Process.arch==="arm64"&&(n=8,s=Mc,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=rn.allocateSlice(r,o),i}_destroyTrampoline(){rn.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=iu[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=du[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=wr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function hu(t){let e=Q(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Cr=class{constructor(e){let n=Ur(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=_i(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Nc)!==0&&_u()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*I).readPointer(),this.originalMethod=_i(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=gu(c,o);this.replacementMethodId=d,on(d,{jniCode:e,accessFlags:(a&~(Ic|wc|ni)|an|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=yi|Ac|ni;(a&an)===0&&(f|=Cc),on(c,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&on(c,{quickCode:i.artQuickToInterpreterBridge},o),!hu(p)){let u=new un(p);u.activate(o),this.interceptor=u}ue.replacedMethods.set(c,d),zd(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;on(n,this.originalMethod,e),ue.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function _u(){return de()<28}function _i(t,e){let r=Ce(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?mc:gc;return o[i]=a.call(l),o},{})}function on(t,e,n){let o=Ce(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?yc:bc).call(l,e[i])})}var Ar=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,cr);let l=r.reduce((p,u)=>p+u.size,0);n&&l++;let a=(s.add(ri).readU32()|an)>>>0,c=l,d=0,f=l;s.add(ri).writeU32(a),s.add(Dc).writeU16(c),s.add(Uc).writeU16(d),s.add(Bc).writeU16(f),s.add(Vc).writeU32(mu(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,cr)}resolveTarget(e,n,r,o){let i=r.handle.add(bi).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(jc).readPointer():l=s;let a=l.toString(16),c=ln.get(a);if(c===void 0){let p=l.add(Rc),u=l.add(Oc),_=p.readPointer(),h=u.readS32(),m=h*I,g=Memory.alloc(2*m);Memory.copy(g,_,m),p.writePointer(g),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:g,shadowVtableCount:h,targetMethods:new Map},ln.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,cr);let p=c.shadowVtableCount++;c.shadowVtable.add(p*I).writePointer(f),f.add(Fc).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function mu(t){if(Process.arch!=="ia32")return oi;let e=t.add($c).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return oi;let n;switch(e[0]){case"V":n=zc;break;case"F":n=Jc;break;case"D":n=Gc;break;case"J":n=Hc;break;case"Z":case"B":n=Kc;break;case"C":n=Wc;break;case"S":n=qc;break;default:n=Zc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Qc|r}function gu(t,e){let n=Q();if(de()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Ce(e).size)}function Br(t,e,n){Ai(t,e,br,n)}function $r(t,e){Ai(t,e,yr)}function Vr(t,e){let n=Q();if(de()<26)throw new Error("This API is only available on Android >= 8.0");Ne(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Ai(t,e,n,r){let o=Q();if(de()<24)throw new Error("This API is only available on Android >= 7.0");Ne(t,e,i=>{if(de()<30){if(!o.isJdwpStarted()){let l=yu(o);sd.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+I);switch(s.writeU32(n),n){case yr:break;case br:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(td().offset.deoptimizationEnabled).readU8()||l(s)),n){case yr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case br:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Tr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=mi(),i=mi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function yu(t){let e=new Tr;t["art::Dbg::SetJdwpAllowed"](1);let n=bu();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function bu(){let t=de()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Tt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Tt).writeU16(i),l}function mi(){pr===null&&(pr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(pr(Xc,ed,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Eu(t){let e=dd().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function vu(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Su={ia32:gi,x64:gi,arm:wu,arm64:Iu};function Ti(t,e,n){let r=Q(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(hn).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Pc).readPointer();let c=Su[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=dt(t).offset,p=f.exception,u=new Set,_=f.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+I),u.add(h+2*I));let m=65536,g=Memory.alloc(m);return Memory.patchCode(g,m,b=>{d=c(b,g,i,l,p,u,n)}),d._code=g,d._callback=n,d}function gi(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:L,end:j})=>h.compare(L)>=0&&h.compare(j)<0))continue;let g=h.toString(),b={begin:h},S=null,A=!1;do{if(h.equals(r)){A=!0;break}let L=Instruction.parse(h);S=L;let j=l[L.address.toString()];if(j!==void 0){delete l[j.begin.toString()],l[g]=j,j.begin=b.begin,b=null;break}let x=null;switch(L.mnemonic){case"jmp":x=ptr(L.operands[0].value),A=!0;break;case"je":case"jg":case"jle":case"jne":case"js":x=ptr(L.operands[0].value);break;case"ret":A=!0;break}x!==null&&(a.add(x.toString()),c.push(x),c.sort((T,v)=>T.compare(v))),h=L.next}while(!A);b!==null&&(b.end=S.address.add(S.size),l[g]=b)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,m)=>h.begin.compare(m.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),g=new X86Relocator(h.begin,p),b;for(;(b=g.readOne())!==0;){let S=g.input,{mnemonic:A}=S,L=S.address.toString();a.has(L)&&p.putLabel(L);let j=!0;switch(A){case"jmp":p.putJmpNearLabel(Ie(S.operands[0])),j=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(A,Ie(S.operands[0]),"no-hint"),j=!1;break;case"mov":{let[x,T]=S.operands;if(x.type==="mem"&&T.type==="imm"){let v=x.value,N=v.disp;if(N===o&&T.value.valueOf()===0){if(_=v.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),I===4)p.putAndRegU32("esp",4294967280);else{let F=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(F,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",F)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,j=!1}else i.has(N)&&v.base===_&&(j=!1)}break}case"call":{let x=S.operands[0];x.type==="mem"&&x.value.disp===hn&&(I===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,j=!1);break}}if(j?g.writeAll():g.skipOne(),b===m)break}g.dispose()}),p.dispose(),u||zr(),new NativeFunction(e,"void",["pointer"],oe)}function wu(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let g=d.shift();if(Object.values(l).some(({begin:N,end:F})=>g.compare(N)>=0&&g.compare(F)<0))continue;let S=g.and(c),A=S.toString(),L=g.and(1),j={begin:S},x=null,T=!1,v=0;do{if(g.equals(r)){T=!0;break}let N=Instruction.parse(g),{mnemonic:F}=N;x=N;let U=g.and(c).toString(),J=l[U];if(J!==void 0){delete l[J.begin.toString()],l[A]=J,J.begin=j.begin,j=null;break}let G=v===0,$=null;switch(F){case"b":$=ptr(N.operands[0].value),T=G;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":$=ptr(N.operands[0].value);break;case"cbz":case"cbnz":$=ptr(N.operands[1].value);break;case"pop.w":G&&(T=N.operands.filter(q=>q.value==="pc").length===1);break}switch(F){case"it":v=1;break;case"itt":v=2;break;case"ittt":v=3;break;case"itttt":v=4;break;default:v>0&&v--;break}$!==null&&(a.add($.toString()),d.push($.or(L)),d.sort((q,re)=>q.compare(re))),g=N.next}while(!T);j!==null&&(j.end=x.address.add(x.size),l[A]=j)}let f=Object.keys(l).map(g=>l[g]);f.sort((g,b)=>g.begin.compare(b.begin));let p=l[n.and(c).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return f.forEach(g=>{let b=new ThumbRelocator(g.begin,u),S=g.begin,A=g.end,L=0;do{if(b.readOne()===0)throw new Error("Unexpected end of block");let x=b.input;S=x.address,L=x.size;let{mnemonic:T}=x,v=S.toString();a.has(v)&&u.putLabel(v);let N=!0;switch(T){case"b":u.putBLabel(Ie(x.operands[0])),N=!1;break;case"beq.w":u.putBCondLabelWide("eq",Ie(x.operands[0])),N=!1;break;case"bne.w":u.putBCondLabelWide("ne",Ie(x.operands[0])),N=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(T.substr(1),Ie(x.operands[0])),N=!1;break;case"cbz":{let F=x.operands;u.putCbzRegLabel(F[0].value,Ie(F[1])),N=!1;break}case"cbnz":{let F=x.operands;u.putCbnzRegLabel(F[0].value,Ie(F[1])),N=!1;break}case"str":case"str.w":{let F=x.operands[1].value,C=F.disp;if(C===o){h=F.base;let U=h!=="r4"?"r4":"r5",J=["r0","r1","r2","r3",U,"r9","r12","lr"];u.putPushRegs(J),u.putMrsRegReg(U,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",U),u.putPopRegs(J),_=!0,N=!1}else i.has(C)&&F.base===h&&(N=!1);break}case"ldr":{let[F,C]=x.operands;if(C.type==="mem"){let U=C.value;U.base[0]==="r"&&U.disp===hn&&(m=F.value)}break}case"blx":x.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,N=!1);break}N?b.writeAll():b.skipOne()}while(!S.add(L).equals(A));b.dispose()}),u.dispose(),_||zr(),new NativeFunction(e.or(1),"void",["pointer"],oe)}function Iu(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let g=c.shift();if(Object.values(l).some(({begin:x,end:T})=>g.compare(x)>=0&&g.compare(T)<0))continue;let S=g.toString(),A={begin:g},L=null,j=!1;do{if(g.equals(r)){j=!0;break}let x;try{x=Instruction.parse(g)}catch(N){if(g.readU32()===0){j=!0;break}else throw N}L=x;let T=l[x.address.toString()];if(T!==void 0){delete l[T.begin.toString()],l[S]=T,T.begin=A.begin,A=null;break}let v=null;switch(x.mnemonic){case"b":v=ptr(x.operands[0].value),j=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":v=ptr(x.operands[0].value);break;case"cbz":case"cbnz":v=ptr(x.operands[1].value);break;case"tbz":case"tbnz":v=ptr(x.operands[2].value);break;case"ret":j=!0;break}v!==null&&(a.add(v.toString()),c.push(v),c.sort((N,F)=>N.compare(F))),g=x.next}while(!j);A!==null&&(A.end=L.address.add(L.size),l[S]=A)}let d=Object.keys(l).map(g=>l[g]);d.sort((g,b)=>g.begin.compare(b.begin));let f=l[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(g=>{let b=g.end.sub(g.begin).toInt32(),S=new Arm64Relocator(g.begin,p),A;for(;(A=S.readOne())!==0;){let L=S.input,{mnemonic:j}=L,x=L.address.toString();a.has(x)&&p.putLabel(x);let T=!0;switch(j){case"b":p.putBLabel(Ie(L.operands[0])),T=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(j.substr(2),Ie(L.operands[0])),T=!1;break;case"cbz":{let v=L.operands;p.putCbzRegLabel(v[0].value,Ie(v[1])),T=!1;break}case"cbnz":{let v=L.operands;p.putCbnzRegLabel(v[0].value,Ie(v[1])),T=!1;break}case"tbz":{let v=L.operands;p.putTbzRegImmLabel(v[0].value,v[1].value.valueOf(),Ie(v[2])),T=!1;break}case"tbnz":{let v=L.operands;p.putTbnzRegImmLabel(v[0].value,v[1].value.valueOf(),Ie(v[2])),T=!1;break}case"str":{let v=L.operands,N=v[0].value,F=v[1].value,C=F.disp;N==="xzr"&&C===o?(h=F.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),_=!0,T=!1):i.has(C)&&F.base===h&&(T=!1);break}case"ldr":{let v=L.operands,N=v[1].value;N.base[0]==="x"&&N.disp===hn&&(m=v[0].value);break}case"blr":L.operands[0].value===m&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,T=!1);break}if(T?S.writeAll():S.skipOne(),A===b)break}S.dispose()}),p.dispose(),_||zr(),new NativeFunction(e,"void",["pointer"],oe)}function zr(){throw new Error("Unable to parse ART internals; please file a bug")}function Cu(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ue.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Ie(t){return ptr(t.value).toString()}function Au(t,e){return new NativeFunction(t,"pointer",e,oe)}function Tu(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),oe);return function(){let r=Memory.alloc(I);return n(r,...arguments),r.readPointer()}}function sn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=ct(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=ct(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),oe),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),oe);return r.impl=t,r}}}var fn=class{constructor(){this.handle=Memory.alloc(Tt)}dispose(){let[e,n]=this._getData();n||Q().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*I).readPointer(),n]}},Lr=class{$delete(){this.dispose(),Q().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(I),this._storage=e.add(2*I),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Q().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Lt=class t extends Lr{static $new(){let e=new t(Q().$new(Yc));return e.init(),e}constructor(e){super(e,I)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(I);return e}},Lu=0,Li=I,Ni=Li+4,Nu=-1,pn=class t{$delete(){this.dispose(),Q().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Lu),this._numberOfReferences=e.add(Li)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},ki=Pu(Ni),xi=ki+I,ku=xi+I,Nt=class t extends pn{static $new(e,n){let r=new t(Q().$new(ku));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(ki),this._currentScope=e.add(xi);let o=(64-I-4-4)/4;this._scopeLayout=At.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(dt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Nu),this.self=e,this.currentScope=At.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new At(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},At=class t extends pn{static $new(e){let n=new t(Q().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Ni,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},xu={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function Jr(t,e){return(xu[Process.arch]||Mu)(t,e)}function Mu(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Pu(t){let e=t%I;return e!==0?t+I-e:t}var Ou=4,{pointerSize:K}=Process,Ru=256,ju=65536,Fu=131072,Du=33554432,Uu=67108864,Bu=134217728,Ye={exceptions:"propagate"},Ri=me(Xu),$u=me(tf),Vu=me(Ku),Gr=null,Hr=!1,yn=new Map,xt=new Map;function Re(){return Gr===null&&(Gr=zu()),Gr}function zu(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Ye);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Ye),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Ye);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ye);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ye)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=c.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let g=d[h];typeof g=="function"?g.call(n,m.address):n[g[0]]=new NativeFunction(m.address,g[1],g[2],Ye)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let m=_[h];m!==void 0?f[h].call(n,m.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(K),s=Memory.alloc(Ou);if(Ee("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,f,Ye)}return n.jvmti=Ju(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Hu(n)),n}function Ju(t){let e=new Oe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Yt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Be(r,e);let o=Memory.alloc(8);o.writeU64(Xt.canTagObjects);let i=n.addCapabilities(o);Ee("getEnvJvmti::AddCapabilities",i)}),n}var Gu={x64:Zu};function Hu(t){let e=null,n=Gu[Process.arch];if(n!==void 0){let o=new Oe(t).perform(i=>i.handle.readPointer().add(6*K).readPointer());e=$e(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Zu(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function ji(t,e){}var Zr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=xt.get(s);l!==void 0&&(xt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,yn.set(s,this),Mi(o)}revert(e){let{key:n}=this;yn.delete(n),xt.set(n,this),Mi(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(K);return c.writePointer(this.method),this.resolved=c,c}};function Mi(t){Hr||(Hr=!0,Script.nextTick(qu,t))}function qu(t){let e=new Map(yn),n=new Map(xt);yn.clear(),xt.clear(),Hr=!1,t.perform(r=>{let o=Re(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Fi(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:p}=l;c===null?(l.originalMethod=Ui(a),l.newMethod=Qu(a,d,i),Pi(l.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Yu(a);let f=a.oldMethod;f.oldMethod=d,Pi(f,c,i),s=!0}})}),s&&Wu(r.handle)})}function Wu(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Re();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||Fi(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Fi(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Vu(),c=Memory.dup(o,i),d=Memory.alloc(K*25);d.writePointer(c);let f=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function Ku(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Re(),c=t.add(2*K),d=15*K,f=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=K){let g=f.add(m),b=g.readPointer();o!==void 0&&b.equals(o)||s!==void 0&&b.equals(s)||l!==void 0&&b.equals(l)?g.writePointer(p):b.equals(e)?u=m:b.equals(n)?(_=m,g.writePointer(i)):b.equals(r)&&(h=m,g.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function Di(t){return new Zr(t)}function Pi(t,e,n){let{method:r,oldMethod:o}=t,i=Re();t.methodsArray.add(t.methodIndex*K).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*K).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|ju|Fu)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*K),f=Memory.alloc(K);f.writePointer(i.doKlass),d.writePointer(f),d.add(K).writePointer(n),d.add(2*K).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Qu(t,e,n){let r=Re(),o=Ui(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Ru|Du|Uu|Bu)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*K);s.writePointer(o.method),s.add(K).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Ui(t){let e=Ri(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*K,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Oi(i,o,r),l=Oi(t,n,r);return s.oldMethod=l,s}function Oi(t,e,n){let r=Re(),o=Ri(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),g=$u(),b=h.add(g.methodsOffset).readPointer(),S=b.readS32(),A=b.add(K),L=e.add(o.constMethod.methodIdnumOffset).readU16(),j=t.add(o.method.vtableIndexOffset),x=j.readS32(),T=h.add(g.vtableOffset),v=h.add(g.oopMapCacheOffset).readPointer(),N=r.version>=10?h.add(g.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:A,methodsCount:S,methodIndex:L,vtableIndex:x,vtableIndexPtr:j,vtable:T,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:N,cache:m,oopMapCache:v}}function Yu(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Xu(){let t=Re(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*K,i=K,s=2*K,l=3*K,a=4*K,c=n==="method:early"?K:0,d=a+c,f=d+4,p=f+4+8,u=p+K,_=c!==0?a:u,h=o-2*K,m=o-K,g=8,b=g+K,S=b+K,A=n==="const-method"?K:0,L=S+A,j=L+14,x=2*K,T=3*K;return{getAdapterPointer:A!==0?function(N,F){return F.add(S)}:function(N,F){return N.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:g,stackmapDataOffset:b,sizeOffset:L,methodIdnumOffset:j},constantPool:{cacheOffset:x,instanceKlassOffset:T}}}var ef={x64:nf};function tf(){let{version:t,createNewDefaultVtableIndices:e}=Re(),n=ef[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=$e(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*K,s=r-17*K,l=r-o*K;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function nf(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Bi=Q;try{kt()}catch{Bi=Re}var Mt=Bi;var rf=`#include <json-glib/json-glib.h>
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
`,of=/(.+)!([^/]+)\/?([isu]+)?/,ke=null,Vi=null,Xe=class t{static build(e,n){return $i(n),Vi(e,n,r=>new t(ke.new(e,r,n)))}static enumerateMethods(e,n,r){$i(r);let o=e.match(of);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let p=ke.enumerateMethodsJvm(i,s,ut(l),ut(a),ut(c),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{ke.dealloc(p)}}else Ne(r.vm,r,p=>{let u=ke.enumerateMethodsArt(i,s,ut(l),ut(a),ut(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;f=JSON.parse(u.readUtf8String()).map(m=>{let g=m.loader;return m.loader=g!==0?_(h,p,ptr(g)):null,m})}finally{ke.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return ke.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return ke.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=ke.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{ke.dealloc(e)}}};function $i(t){ke===null&&(ke=sf(t),Vi=af(ke,t.vm))}function sf(t){let e=Mt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),g=p;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(x=>{g=g.writePointer(x).add(r)});let b=p.add(s),{vm:S}=t;if(e.flavor==="art"){let x;if(n!==null)x=[0,0,0,0];else{let F=Mr(S).offset;x=[F.ifields,F.methods,F.sfields,F.copiedMethodsOffset]}let T=Ce(S),v=_n(S),N=b;[1,...x,T.size,T.offset.accessFlags,v.size,v.offset.accessFlags,4294967295].forEach(F=>{N=N.writeUInt(F).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((F,C)=>{F===void 0&&(F=NULL),N=N.writePointer(F).add(r)})}let A=new CModule(rf,{lock:d,models:f,java_api:p,art_api:b}),L={exceptions:"propagate"},j={exceptions:"propagate",scheduling:"exclusive"};return{handle:A,new:new NativeFunction(A.model_new,"pointer",["pointer","pointer","pointer"],L),has:new NativeFunction(A.model_has,"bool",["pointer","pointer"],j),find:new NativeFunction(A.model_find,"pointer",["pointer","pointer"],j),list:new NativeFunction(A.model_list,"pointer",["pointer"],j),enumerateMethodsArt:new NativeFunction(A.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],L),enumerateMethodsJvm:new NativeFunction(A.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],L),dealloc:new NativeFunction(A.dealloc,"void",["pointer"],j)}}function af(t,e){let n=Mt();if(n.flavor!=="art")return lf;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Ne(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function lf(t,e,n){return n(NULL)}function ut(t){return t?1:0}var Pt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Ot=1,Kr=256,zi=65536,cf=305419896,Ji=32,Gi=12,Hi=8,Zi=8,qi=4,Wi=4,Ki=12,df=0,uf=1,ff=2,pf=3,hf=4,_f=5,mf=6,gf=4096,yf=4097,bf=4099,Ef=8192,vf=8193,Sf=8194,wf=8195,If=8196,Cf=8198,Af=24,Tf=28,Lf=2,Nf=24,Qi=y.from([3,0,7,14,0]),qr="Ldalvik/annotation/Throws;",kf=y.from([0]);function xf(t){let e=new Qr,n=Object.assign({},t);return e.addClass(n),e.build()}var Qr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Of(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:p}=e,u=0,_=0,h=8,m=12,g=20,b=112;u+=b;let S=u,A=p.length*Wi;u+=A;let L=u,j=f.length*qi;u+=j;let x=u,T=s.length*Gi;u+=T;let v=u,N=o.length*Hi;u+=N;let F=u,C=i.length*Zi;u+=C;let U=u,J=n.length*Ji;u+=J;let G=u,$=c.map(O=>{let B=u;return O.offset=B,u+=4+O.items.length*4,B}),q=n.reduce((O,B)=>(B.classData.constructorMethods.forEach(ee=>{let[,ne,te]=ee;(ne&Kr)===0&&te>=0&&(ee.push(u),O.push({offset:u,superConstructor:te}),u+=Nf)}),O),[]);a.forEach(O=>{O.offset=u,u+=16+O.methods.length*8});let re=r.map(O=>{u=Wr(u,4);let B=u;return O.offset=B,u+=4+2*O.types.length,B}),se=l.map(O=>{u=Wr(u,4);let B=u;return O.offset=B,u+=4+2*O.types.length,B}),M=[],k=p.map(O=>{let B=u,W=y.from(Ae(O.length)),ee=y.from(O,"utf8"),ne=y.concat([W,ee,kf]);return M.push(ne),u+=ne.length,B}),D=q.map(O=>{let B=u;return u+=Qi.length,B}),z=d.map(O=>{let B=Pf(O);return O.offset=u,u+=B.length,B}),Z=n.map((O,B)=>{O.classData.offset=u;let W=Mf(O);return u+=W.length,W}),X=0,le=0;u=Wr(u,4);let H=u,ce=r.length+l.length,De=4+(o.length>0?1:0)+2+c.length+q.length+a.length+(ce>0?1:0)+1+D.length+d.length+n.length+1,qe=4+De*Ki;u+=qe;let Je=u-G,it=u,P=y.alloc(it);P.write(`dex
035`),P.writeUInt32LE(it,32),P.writeUInt32LE(b,36),P.writeUInt32LE(cf,40),P.writeUInt32LE(X,44),P.writeUInt32LE(le,48),P.writeUInt32LE(H,52),P.writeUInt32LE(p.length,56),P.writeUInt32LE(S,60),P.writeUInt32LE(f.length,64),P.writeUInt32LE(L,68),P.writeUInt32LE(s.length,72),P.writeUInt32LE(x,76),P.writeUInt32LE(o.length,80),P.writeUInt32LE(o.length>0?v:0,84),P.writeUInt32LE(i.length,88),P.writeUInt32LE(F,92),P.writeUInt32LE(n.length,96),P.writeUInt32LE(U,100),P.writeUInt32LE(Je,104),P.writeUInt32LE(G,108),k.forEach((O,B)=>{P.writeUInt32LE(O,S+B*Wi)}),f.forEach((O,B)=>{P.writeUInt32LE(O,L+B*qi)}),s.forEach((O,B)=>{let[W,ee,ne]=O,te=x+B*Gi;P.writeUInt32LE(W,te),P.writeUInt32LE(ee,te+4),P.writeUInt32LE(ne!==null?ne.offset:0,te+8)}),o.forEach((O,B)=>{let[W,ee,ne]=O,te=v+B*Hi;P.writeUInt16LE(W,te),P.writeUInt16LE(ee,te+2),P.writeUInt32LE(ne,te+4)}),i.forEach((O,B)=>{let[W,ee,ne]=O,te=F+B*Zi;P.writeUInt16LE(W,te),P.writeUInt16LE(ee,te+2),P.writeUInt32LE(ne,te+4)}),n.forEach((O,B)=>{let{interfaces:W,annotationsDirectory:ee}=O,ne=W!==null?W.offset:0,te=ee!==null?ee.offset:0,bt=0,Te=U+B*Ji;P.writeUInt32LE(O.index,Te),P.writeUInt32LE(O.accessFlags,Te+4),P.writeUInt32LE(O.superClassIndex,Te+8),P.writeUInt32LE(ne,Te+12),P.writeUInt32LE(O.sourceFileIndex,Te+16),P.writeUInt32LE(te,Te+20),P.writeUInt32LE(O.classData.offset,Te+24),P.writeUInt32LE(bt,Te+28)}),c.forEach((O,B)=>{let{items:W}=O,ee=$[B];P.writeUInt32LE(W.length,ee),W.forEach((ne,te)=>{P.writeUInt32LE(ne.offset,ee+4+te*4)})}),q.forEach((O,B)=>{let{offset:W,superConstructor:ee}=O,ne=1,te=1,bt=1,Te=0,Kt=4;P.writeUInt16LE(ne,W),P.writeUInt16LE(te,W+2),P.writeUInt16LE(bt,W+4),P.writeUInt16LE(Te,W+6),P.writeUInt32LE(D[B],W+8),P.writeUInt32LE(Kt,W+12),P.writeUInt16LE(4208,W+16),P.writeUInt16LE(ee,W+18),P.writeUInt16LE(0,W+20),P.writeUInt16LE(14,W+22)}),a.forEach(O=>{let B=O.offset,W=0,ee=0,ne=O.methods.length,te=0;P.writeUInt32LE(W,B),P.writeUInt32LE(ee,B+4),P.writeUInt32LE(ne,B+8),P.writeUInt32LE(te,B+12),O.methods.forEach((bt,Te)=>{let Kt=B+16+Te*8,[la,ca]=bt;P.writeUInt32LE(la,Kt),P.writeUInt32LE(ca.offset,Kt+4)})}),r.forEach((O,B)=>{let W=re[B];P.writeUInt32LE(O.types.length,W),O.types.forEach((ee,ne)=>{P.writeUInt16LE(ee,W+4+ne*2)})}),l.forEach((O,B)=>{let W=se[B];P.writeUInt32LE(O.types.length,W),O.types.forEach((ee,ne)=>{P.writeUInt16LE(ee,W+4+ne*2)})}),M.forEach((O,B)=>{O.copy(P,k[B])}),D.forEach(O=>{Qi.copy(P,O)}),z.forEach((O,B)=>{O.copy(P,d[B].offset)}),Z.forEach((O,B)=>{O.copy(P,n[B].classData.offset)}),P.writeUInt32LE(De,H);let _e=[[df,1,_],[uf,p.length,S],[ff,f.length,L],[pf,s.length,x]];o.length>0&&_e.push([hf,o.length,v]),_e.push([_f,i.length,F]),_e.push([mf,n.length,U]),c.forEach((O,B)=>{_e.push([bf,O.items.length,$[B]])}),q.forEach(O=>{_e.push([vf,1,O.offset])}),a.forEach(O=>{_e.push([Cf,1,O.offset])}),ce>0&&_e.push([yf,ce,re.concat(se)[0]]),_e.push([Sf,p.length,k[0]]),D.forEach(O=>{_e.push([wf,1,O])}),d.forEach(O=>{_e.push([If,1,O.offset])}),n.forEach(O=>{_e.push([Ef,1,O.classData.offset])}),_e.push([gf,1,H]),_e.forEach((O,B)=>{let[W,ee,ne]=O,te=H+4+B*Ki;P.writeUInt16LE(W,te),P.writeUInt32LE(ee,te+4),P.writeUInt32LE(ne,te+8)});let Ro=new Checksum("sha1");return Ro.update(P.slice(m+g)),y.from(Ro.getDigest()).copy(P,m),P.writeUInt32LE(Bf(P,m),h),P}};function Mf(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return y.from([0].concat(Ae(e.length)).concat(Ae(n.length)).concat(Ae(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ae(s)).concat(Ae(l)).concat(Ae(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ae(s)).concat(Ae(l)).concat([0]),[])))}function Pf(t){let{thrownTypes:e}=t;return y.from([Lf].concat(Ae(t.type)).concat([1]).concat(Ae(t.value)).concat([Tf,e.length]).concat(e.reduce((n,r)=>(n.push(Af,r),n),[])))}function Of(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(C=>{let{name:U,superClass:J,sourceFileName:G}=C;e.add("this"),e.add(U),n.add(U),e.add(J),n.add(J),e.add(G),C.interfaces.forEach($=>{e.add($),n.add($)}),C.fields.forEach($=>{let[q,re]=$;e.add(q),e.add(re),n.add(re),o.push([C.name,re,q])}),C.methods.some(([$])=>$==="<init>")||(C.methods.unshift(["<init>","V",[]]),l.add(U)),C.methods.forEach($=>{let[q,re,se,M=[],k]=$;e.add(q);let D=c(re,se),z=null;if(M.length>0){let Z=M.slice();Z.sort(),z=Z.join("|");let X=s[z];X===void 0&&(X={id:z,types:Z},s[z]=X),e.add(qr),n.add(qr),M.forEach(le=>{e.add(le),n.add(le)}),e.add("value")}if(i.push([C.name,D,q,z,k]),q==="<init>"){a.add(U+"|"+D);let Z=J+"|"+D;l.has(U)&&!a.has(Z)&&(i.push([J,D,q,null,0]),a.add(Z))}})});function c(C,U){let J=[C].concat(U),G=J.join("|");if(r[G]!==void 0)return G;e.add(C),n.add(C),U.forEach(q=>{e.add(q),n.add(q)});let $=J.map(Uf).join("");return e.add($),r[G]=[G,$,C,U],G}let d=Array.from(e);d.sort();let f=d.reduce((C,U,J)=>(C[U]=J,C),{}),p=Array.from(n).map(C=>f[C]);p.sort(Yi);let u=p.reduce((C,U,J)=>(C[d[U]]=J,C),{}),_=Object.keys(r).map(C=>r[C]);_.sort(jf);let h={},m=_.map(C=>{let[,U,J,G]=C,$;if(G.length>0){let q=G.join("|");$=h[q],$===void 0&&($={types:G.map(re=>u[re]),offset:-1},h[q]=$)}else $=null;return[f[U],u[J],$]}),g=_.reduce((C,U,J)=>{let[G]=U;return C[G]=J,C},{}),b=Object.keys(h).map(C=>h[C]),S=o.map(C=>{let[U,J,G]=C;return[u[U],u[J],f[G]]});S.sort(Ff);let A=i.map(C=>{let[U,J,G,$,q]=C;return[u[U],g[J],f[G],$,q]});A.sort(Df);let L=Object.keys(s).map(C=>s[C]).map(C=>({id:C.id,type:u[qr],value:f.value,thrownTypes:C.types.map(U=>u[U]),offset:-1})),j=L.map(C=>({id:C.id,items:[C],offset:-1})),x=j.reduce((C,U,J)=>(C[U.id]=J,C),{}),T={},v=[],N=t.map(C=>{let U=u[C.name],J=Ot,G=u[C.superClass],$,q=C.interfaces.map(H=>u[H]);if(q.length>0){q.sort(Yi);let H=q.join("|");$=T[H],$===void 0&&($={types:q,offset:-1},T[H]=$)}else $=null;let re=f[C.sourceFileName],se=A.reduce((H,ce,De)=>{let[qe,Je,it,P,_e]=ce;return qe===U&&H.push([De,it,P,Je,_e]),H},[]),M=null,k=se.filter(([,,H])=>H!==null).map(([H,,ce])=>[H,j[x[ce]]]);k.length>0&&(M={methods:k,offset:-1},v.push(M));let D=S.reduce((H,ce,De)=>{let[qe]=ce;return qe===U&&H.push([De>0?1:0,Ot]),H},[]),z=f["<init>"],Z=se.filter(([,H])=>H===z).map(([H,,,ce])=>{if(l.has(C.name)){let De=-1,qe=A.length;for(let Je=0;Je!==qe;Je++){let[it,P,_e]=A[Je];if(it===G&&_e===z&&P===ce){De=Je;break}}return[H,Ot|zi,De]}else return[H,Ot|zi|Kr,-1]}),X=Rf(se.filter(([,H])=>H!==z).map(([H,,,,ce])=>[H,ce|Ot|Kr]));return{index:U,accessFlags:J,superClassIndex:G,interfaces:$,sourceFileIndex:re,annotationsDirectory:M,classData:{instanceFields:D,constructorMethods:Z,virtualMethods:X,offset:-1}}}),F=Object.keys(T).map(C=>T[C]);return{classes:N,interfaces:F,fields:S,methods:A,protos:m,parameters:b,annotationDirectories:v,annotationSets:j,throwsAnnotations:L,types:p,strings:d}}function Rf(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Yi(t,e){return t-e}function jf(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Ff(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Df(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Uf(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ae(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Wr(t,e){let n=t%e;return n===0?t:t+e-n}function Bf(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Xi=xf;var $f=1,Yr=null,es=null;function ts(t){Yr=t}function Xr(t,e,n){let r=ft(t);return r===null&&(t.indexOf("[")===0?r=eo(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=zf(t,e,n))),Object.assign({className:t},r)}var ns={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:xe,toJni:xe,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:xe,toJni:xe,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:xe,toJni:xe,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:xe,toJni:xe,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:xe,toJni:xe,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:xe,toJni:xe,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Vf=new Set(Object.values(ns).map(t=>t.name));function ft(t){let e=ns[t];return e!==void 0?e:null}function zf(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Jf(n):o=Gf(t,e,n),r[t]=o),o}function Jf(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Gf(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:et(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Hf=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Zf("["+e,n),t),{});function Zf(t,e){let n=E.prototype,r=Yf(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Qf(i,e)},fromJni(i,s,l){return Wf(i,o,s,l)},toJni(i,s){return Kf(i,o,s)}}}function eo(t,e,n){let r=Hf[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Xr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Vf.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],_=f.getArrayLength(d);for(let h=0;h!==_;h++){let m=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,f))}finally{f.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),p)}return u.$dispose=qf,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=n.use(o).$borrowClassHandle(f);try{let m=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let g=0;g!==u;g++){let b=i.toJni(d[g],f);try{f.setObjectArrayElement(m,g,b)}finally{i.type==="pointer"&&f.getObjectRefType(b)===$f&&f.deleteLocalRef(b)}f.throwIfExceptionPending()}return m}finally{h.unref(f)}}}}function qf(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Wf(t,e,n,r){if(t.isNull())return null;let o=ft(e.typeName),i=n.getArrayLength(t);return new bn(t,e,o,i,n,r)}function Kf(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=ft(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Qf(t,e){if(t===null)return!0;if(t instanceof bn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=ft(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function bn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,es)}es={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(bn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new bn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Yr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Yr.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function et(t){return"L"+t.replace(/\./g,"/")+";"}function Yf(t){return t.charAt(0).toUpperCase()+t.slice(1)}function xe(t){return t}var Xf=4,{ensureClassInitialized:rs,makeMethodMangler:cs}=gn,ep=8,ro=1,jt=2,Ve=3,to=1,oo=2,En=1,ds=2,os=Symbol("PENDING_USE"),is="/data/local/tmp",{getCurrentThreadId:Sn,pointerSize:Rt}=Process,ve={state:"empty",factories:[],loaders:null,Integer:null},Y=null,ie=null,us=null,fs=null,ps=null,hs=null,_s=null,ss=null,no=null,ht=new Map,He=class t{static _initialize(e,n){Y=e,ie=n,us=n.flavor==="art",n.flavor==="jvm"&&(rs=ji,cs=Di)}static _disposeAll(e){ve.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Ep(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,ao(i,e),i}constructor(){this.cacheDir=is,this.codeCacheDir=is+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Pt(10,np),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],ve.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Dr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&ve.state==="ready"&&this===ve.factories[0]&&ao(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=Y.getEnv(),{_loader:s}=this,l=s!==null?op(e,s,i):rp(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===os;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=os),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=tp(),i=Object.create(co.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;rs(r,a),i.$l=Xe.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=Y.getEnv();return e.$clone(n)}cast(e,n,r){let o=Y.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,En,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,En,r,!1);return i.$r=Script.bindWeak(i,Y.makeHandleDestructor(e)),i}array(e,n){let r=Y.getEnv(),o=ft(e);o!==null&&(e=o.name);let i=eo("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=Y.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:et(l),sourceFileName:Sp(l),superClass:et(c.$n),interfaces:a.map(v=>et(v.$n)),fields:d,methods:f},u=a.slice();a.forEach(v=>{Array.prototype.slice.call(v.class.getInterfaces()).forEach(N=>{let F=this.cast(N,o).getCanonicalName();u.push(this.use(F))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(v=>{let N=this._getType(_[v]);d.push([v,N.name])});let h={},m={};u.forEach(v=>{let N=v.$borrowClassHandle(n);r.push(N);let F=N.value;v.$ownMembers.filter(C=>v[C].overloads!==void 0).forEach(C=>{let U=v[C],J=U.overloads,G=J.map($=>as(C,$.returnType,$.argumentTypes));h[C]=[U,G,F],J.forEach(($,q)=>{let re=G[q];m[re]=[$,F]})})});let g=e.methods||{},S=Object.keys(g).reduce((v,N)=>{let F=g[N],C=N==="$init"?"<init>":N;return F instanceof Array?v.push(...F.map(U=>[C,U])):v.push([C,F]),v},[]),A=[];S.forEach(([v,N])=>{let F=Ve,C,U,J=[],G;if(typeof N=="function"){let se=h[v];if(se!==void 0&&Array.isArray(se)){let[M,k,D]=se;if(k.length>1)throw new Error(`More than one overload matching '${v}': signature must be specified`);delete m[k[0]];let z=M.overloads[0];F=z.type,C=z.returnType,U=z.argumentTypes,G=N;let Z=n.toReflectedMethod(D,z.handle,0),X=s(n.handle,Z,i.getGenericExceptionTypes);J=lo(n,X).map(et),n.deleteLocalRef(X),n.deleteLocalRef(Z)}else C=this._getType("void"),U=[],G=N}else{if(N.isStatic&&(F=jt),C=this._getType(N.returnType||"void"),U=(N.argumentTypes||[]).map(k=>this._getType(k)),G=N.implementation,typeof G!="function")throw new Error("Expected a function implementation for method: "+v);let se=as(v,C,U),M=m[se];if(M!==void 0){let[k,D]=M;delete m[se],F=k.type,C=k.returnType,U=k.argumentTypes;let z=n.toReflectedMethod(D,k.handle,0),Z=s(n.handle,z,i.getGenericExceptionTypes);J=lo(n,Z).map(et),n.deleteLocalRef(Z),n.deleteLocalRef(z)}}let $=C.name,q=U.map(se=>se.name),re="("+q.join("")+")"+$;f.push([v,$,q,J,F===jt?ep:0]),A.push([v,re,F,C,U,G])});let L=Object.keys(m);if(L.length>0)throw new Error("Missing implementation for: "+L.join(", "));let j=vn.fromBuffer(Xi(p),this);try{j.load()}finally{j.file.delete()}let x=this.use(e.name),T=S.length;if(T>0){let v=3*Rt,N=Memory.alloc(T*v),F=[],C=[];A.forEach(([G,$,q,re,se,M],k)=>{let D=Memory.allocUtf8String(G),z=Memory.allocUtf8String($),Z=ms(G,x,q,re,se,M);N.add(k*v).writePointer(D),N.add(k*v+Rt).writePointer(z),N.add(k*v+2*Rt).writePointer(Z),C.push(D,z),F.push(Z)});let U=x.$borrowClassHandle(n);r.push(U);let J=U.value;n.registerNatives(J,N,T),n.throwIfExceptionPending(),x.$nativeMethods=F}return x}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=Y.getEnv(),{flavor:o}=ie;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=ie["art::gc::Heap::VisitObjects"]===void 0;if(i&&ie["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ne(Y,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=ie,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((g,b,S,A)=>(S.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let p=Memory.alloc(Xf),u=Memory.alloc(Rt);i.getObjectsWithTags(1,f,p,u,NULL);let _=p.readS32(),h=u.readPointer(),m=[];for(let g=0;g!==_;g++)m.push(h.add(g*Rt).readPointer());i.deallocate(h);try{for(let g of m){let b=this.cast(g,o);if(r.onMatch(b)==="stop")break}r.onComplete()}finally{m.forEach(g=>{n.deleteLocalRef(g)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Nt.$new(r,Y),l,a=i.$borrowClassHandle(n);try{let p=ie["art::JavaVMExt::DecodeGlobal"](ie.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=Lt.$new();ie["art::gc::Heap::GetInstances"](ie.artHeap,s,l,c,d);let f=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=ie["art::JavaVMExt::AddGlobalRef"],a=ie.vm,c,d=i.$borrowClassHandle(n);try{c=ie["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=Jr(c,p=>{s.push(l(a,r,p))});ie["art::gc::Heap::VisitObjects"](ie.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(ie.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return ie.addLocalReference=d,Y.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){ie.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=gn,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=ie.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let p=d.toMatchPattern(),u=ie.dvmHeapSourceGetBase(),h=ie.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(m,g)=>{ie.dvmIsValidObject(m)&&Y.perform(b=>{let S=b.handle.add(a).readPointer(),A,L=ie.addLocalReference(S,m);try{A=s.cast(L,o)}finally{b.deleteLocalRef(L)}if(r.onMatch(A)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new vn(e,null,this)}_getType(e,n=!0){return Xr(e,n,this)}};function tp(){return function(t,e,n,r){return co.call(this,t,e,n,r)}}function co(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,Y.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,fs)}fs={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(co.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:Y.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=Y.getEnv(),e=this.$s.$C;return new e(this.$h,ds,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=Y.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=ip(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return Y.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=Y.getEnv(),o=this.$borrowClassHandle(r);try{n=sp(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new uo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=Y.getEnv(),l=this.$borrowClassHandle(s);try{n=ap(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function uo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}uo.prototype.ref=function(){return this.refs++,this};uo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function np(t,e){t.unref(e)}function rp(t){let e=t.replace(/\./g,"/");return function(n){let r=Sn();ys(r);try{return n.findClass(e)}finally{bs(r)}}}function op(t,e,n){return no===null&&(ss=n.vaMethod("pointer",["pointer"]),no=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=Sn();ys(i);try{let s=ss(r.handle,e.$h,no,o);return r.throwIfExceptionPending(),s}finally{bs(i),r.deleteLocalRef(o)}}}function ip(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function sp(t,e,n){let{$n:r,$f:o}=e,i=vp(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let g,b,S=n.getObjectArrayElement(_,m);try{g=n.fromReflectedMethod(S),b=a(n.handle,S,l.getGenericParameterTypes)}finally{n.deleteLocalRef(S)}let A;try{A=lo(n,b).map(L=>o._getType(L))}finally{n.deleteLocalRef(b)}d.push(pt(i,e,ro,g,p,A,n)),f.push(pt(i,e,Ve,g,u,A,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let g=n.javaLangObject(),b=n.getMethodId(g,"<init>","()V");d.push(pt(i,e,ro,b,p,[],n)),f.push(pt(i,e,Ve,b,u,[],n))}}finally{n.deleteLocalRef(_)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:io(d),initOnly:io(f)}}function ap(t,e,n,r,o){return e.startsWith("m")?lp(t,e,n,r,o):gp(t,e,n,r,o)}function lp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?jt:Ve,_=ptr(p.substr(1)),h,m=[],g=o.toReflectedMethod(n,_,u===jt?1:0);try{let b=!!c(o.handle,g,l.isVarArgs),S=a(o.handle,g,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(S))}finally{o.deleteLocalRef(S)}let A=a(o.handle,g,l.getParameterTypes);try{let L=o.getArrayLength(A);for(let j=0;j!==L;j++){let x=o.getObjectArrayElement(A,j),T;try{T=b&&j===L-1?o.getArrayTypeName(x):o.getTypeName(x)}finally{o.deleteLocalRef(x)}let v=i._getType(T);m.push(v)}}finally{o.deleteLocalRef(A)}}catch{return null}finally{o.deleteLocalRef(g)}return pt(t,r,u,_,h,m,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&hp(d);let f=io(d);return function(p){return f}}function io(t){let e=cp();return Object.setPrototypeOf(e,ps),e._o=t,e}function cp(){let t=function(){return t.invoke(this,arguments)};return t}ps=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}so(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return tt(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return tt(this),this._o[0].implementation},set(t){tt(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return tt(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return tt(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return tt(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return tt(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Ve&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;so(this.methodName,this.overloads,"argument types do not match any of:")}}});function as(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function tt(t){let e=t._o;e.length>1&&so(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function so(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function pt(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=Y.getEnv());let d,f;return n===Ve?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):n===jt?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),dp([t,e,n,r,o,i,d,f])}function dp(t){let e=up();return Object.setPrototypeOf(e,hs),e._p=t,e}function up(){let t=function(){return t.invoke(this,arguments)};return t}hs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===ro)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(Y),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,f=ms(i,s,l,c,d,t,this),p=cs(a);f._m=p,this._r=f,p.replace(f,l===Ve,d,Y,ie),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return pt(...e,null,t)}},invoke:{value(t,e){let n=Y.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Ve,c=e.length,d=2+c;n.pushLocalFrame(d);let f=null;try{let p;a?p=t.$getHandle():(f=t.$borrowClassHandle(n),p=f.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,ie),us&&l._c.has(Sn())&&(_=ds));let h=[n.handle,p,u];for(let b=0;b!==c;b++)h.push(s[b].toJni(e[b],n));let m;_===En?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let g=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(g,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function ms(t,e,n,r,o,i,s=null){let l=new Set,a=fp([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function fp(t){return function(){return pp(arguments,t)}}function pp(t,e){let n=new E(t[0],Y),[r,o,i,s,l,a,c,d]=e,f=[],p;if(i===Ve){let h=o.$C;p=new h(t[1],En,n,!1)}else p=o;let u=Sn();n.pushLocalFrame(3);let _=!0;Y.link(u,n);try{d.add(u);let h;c===null||!ht.has(u)?h=a:h=c;let m=[],g=t.length-2;for(let A=0;A!==g;A++){let j=l[A].fromJni(t[2+A],n,!1);m.push(j),f.push(j)}let b=h.apply(p,m);if(!s.isCompatible(b))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let S=s.toJni(b,n);return s.type==="pointer"&&(S=n.popLocalFrame(S),_=!1,f.push(b)),S}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{Y.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function hp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(_p([e,n]))}function _p(t){let e=mp();return Object.setPrototypeOf(e,_s),e._p=t,e}function mp(){return function(){return this}}_s=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function gp(t,e,n,r,o){let i=e[2]==="s"?to:oo,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===to?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===to?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),yp([i,d,s,f,p])}function yp(t){return function(e){return new gs([e].concat(t))}}function gs(t){this._p=t}Object.defineProperties(gs.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=Y.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===oo){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=Y.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===oo){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var vn=class t{static fromBuffer(e,n){let r=ls(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),bp(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),Y.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=ls(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function ls(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function bp(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Ep(){switch(ve.state){case"empty":{ve.state="pending";let t=ve.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");ve.loaders=e.$new(),ve.Integer=n;let r=t.loader;return r!==null&&ao(t,r),ve.state="ready",ve}case"pending":do Thread.sleep(.05);while(ve.state==="pending");return ve;case"ready":return ve}}function ao(t,e){let{factories:n,loaders:r,Integer:o}=ve,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function ys(t){let e=ht.get(t);e===void 0&&(e=0),e++,ht.set(t,e)}function bs(t){let e=ht.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?ht.delete(t):ht.set(t,e)}function vp(t){return t.slice(t.lastIndexOf(".")+1)}function lo(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Sp(t){let e=t.split(".");return e[e.length-1]+".java"}var wp=4,Es=Process.pointerSize,fo=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=He,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Mt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Oe(e);return this.vm=n,ts(n),He._initialize(n,e),this.classFactory=new He,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{He._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Oe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return kt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();Ee("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(wp),l=Memory.alloc(Es);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*Es).readPointer());o.deallocate(c);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ne(n,o,l=>{let a=Rr(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ne(r,i,f=>{let p=jr(u=>(a.push(c(d,f,u)),!0));Or(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=n.cast(f,l);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let g=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(g)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Xe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&vs(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){vs(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,_){return i||(i=!0,Ss(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,Ss(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Fr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return $r(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Vr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Br(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function vs(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ss(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var po=new fo;Script.bindWeak(po,()=>{po._dispose()});var w=po;var Ip=Object.freeze([Object.freeze({id:"vehicle:fog_lamp"}),Object.freeze({id:"vehicle:trunk"}),Object.freeze({id:"vehicle:camp_mode"})]),ws=Object.freeze([Object.freeze({id:"navigation_user_center",zone:"top",visible:!0}),Object.freeze({id:"navigation_carset",zone:"main",visible:!0}),Object.freeze({id:"navigation_navi",zone:"main",visible:!0}),Object.freeze({id:"navigation_360",zone:"main",visible:!0}),Object.freeze({id:"navigation_media",zone:"main",visible:!0}),Object.freeze({id:"navigation_phone",zone:"main",visible:!0}),Object.freeze({id:"navigation_app_list",zone:"main",visible:!0}),Object.freeze({id:"navigation_linkapp",zone:"main",visible:!1}),Object.freeze({id:"navigation_exhibition",zone:"main",visible:!1}),Object.freeze({id:"navigation_home",zone:"bottom",visible:!1})]),Cp=new Map(ws.map(t=>[t.id,t])),Ap=new Map(Ip.map(t=>[t.id,t])),Is=/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/,ho=["id","zone","visible","icon","action"];function In(t,e){let n=Object.keys(t).sort(),r=[...e].sort();return n.length===r.length&&n.every((o,i)=>o===r[i])}function wn(t){return typeof t=="string"&&t.startsWith("app:")&&Is.test(t.slice(4))}function Tp(t,e){return!In(t,ho)||t.zone!==e.zone||typeof t.visible!="boolean"||t.icon!=="original"&&!wn(t.icon)||t.action!=="original"&&t.action!=="none"&&!wn(t.action)?null:{id:e.id,zone:e.zone,visible:t.visible,icon:t.icon,action:t.action}}function Lp(t){if(!In(t,ho)||typeof t.id!="string"||!t.id.startsWith("custom:")||t.zone!=="main"||typeof t.visible!="boolean")return null;let e=t.id.slice(7);return!Is.test(e)||!wn(t.icon)||t.action!=="none"&&!wn(t.action)?null:{id:`custom:${e}`,zone:"main",visible:t.visible,icon:t.icon,action:t.action}}function Np(t,e){return!In(t,ho)||t.zone!=="main"||typeof t.visible!="boolean"||t.icon!==e.id||t.action!==e.id?null:{id:e.id,zone:"main",visible:t.visible,icon:e.id,action:e.id}}function Cn(t){let e=t;if(typeof e=="string"){if(!e||e==="off")return null;try{e=JSON.parse(e)}catch{return null}}if(!e||typeof e!="object"||Array.isArray(e)||!In(e,["version","items"])||e.version!==1||!Array.isArray(e.items))return null;let n=new Set,r=new Map,o=[],i=0;for(let s of e.items){if(!s||typeof s!="object"||Array.isArray(s)||typeof s.id!="string"||n.has(s.id))return null;n.add(s.id);let l=Cp.get(s.id),a=Ap.get(s.id),c=l?Tp(s,l):a?Np(s,a):Lp(s);if(c===null)return null;if(l)r.set(c.id,c);else if(!a&&(i+=1,i>4))return null;c.zone==="main"&&o.push(c)}return r.size!==ws.length?null:{version:1,items:[r.get("navigation_user_center"),...o,r.get("navigation_home")]}}function Cs(t){let e=Cn(t);return e===null?null:JSON.stringify(e)}function As(t){let e=Cn(t);if(e===null)return null;let n=0,r=0;for(let o of e.items)o.visible&&(n+=1),o.id.startsWith("custom:")&&(r+=1);return{total:e.items.length,visible:n,custom:r}}var kp="debug.lf.camp_mode_active",Ft="debug.lf.camp_mode_diag",An="debug.lf.camp_mode_action_diag",xp=20,Tn="android.car.ICar",je="android.car.hardware.property.ICarProperty";function Mp(t,e){let n=null,r=null,o=0,i=0,s=0,l="";function a(h){try{return String(h).replace(/[\r\n]+/g," ").slice(0,120)}catch{return"unknown"}}function c(h,m,g){try{let S=w.use("java.lang.Class").forName(h).getDeclaredField(m);S.setAccessible(!0);let A=Number(S.getInt(null));return A>0?A:g}catch(b){return t.log(`car_property_stub_fallback field=${m} fallback=${g} error=${a(b)}`),g}}function d(h,m){let g=w.use("android.os.Parcel"),b=g.obtain(),S=g.obtain();try{return b.writeInterfaceToken(Tn),b.writeString(m),h.transact(i,b,S,0),S.readException(),S.readStrongBinder()}finally{S.recycle(),b.recycle()}}function f(){let h=Date.now();if(n!==null&&n.isBinderAlive()&&h-o<5e3)return n;o=h;try{i<=0&&(i=c(`${Tn}$Stub`,"TRANSACTION_getCarService",e));let g=w.use("android.os.ServiceManager").getService("car_service");if(g===null)throw new Error("car_service_missing");if(n=d(g,"property"),n===null&&(n=d(g,"info")),n===null)throw new Error("car_property_service_missing");return r=null,n}catch(m){return n=null,t.log(`car_property_binder_unavailable error=${a(m)}`),null}}function p(){if(r!==null)return r;let h=f();if(h===null)return null;try{let m=w.use(`${je}$Stub`);return r=m.asInterface.overload("android.os.IBinder").call(m,h),r}catch(m){return t.log(`car_property_interface_unavailable error=${a(m)}`),r=null,null}}function u(h,m=0){let g=p();if(g===null)return null;try{let b=w.use(je).getProperty.overload("int","int").call(g,h,m);if(b===null)return null;let S=b.getValue();return S===null?null:Number(S)}catch(b){return t.log(`car_property_read_failed prop=${h} area=${m} error=${a(b)}`),n=null,r=null,null}}function _(h,m,g){let b=p();if(b===null)return!1;let S=w.use("android.car.hardware.CarPropertyValue"),A=w.use("java.lang.Integer");try{let L=S.$new(h,m,A.$new(g)),j=w.use(je);try{return j.setProperty.overload("android.car.hardware.CarPropertyValue","android.car.hardware.property.ICarPropertyEventListener").call(b,L,null),l="",!0}catch(x){t.log(`car_property_write_two_argument_failed prop=${h} area=${m} value=${g} error=${a(x)}`)}return j.setProperty.overload("android.car.hardware.CarPropertyValue").call(b,L),l="",!0}catch(L){l=a(L),t.log(`car_property_write_interface_failed prop=${h} area=${m} value=${g} error=${l}`);try{let j=f();if(j===null)return!1;let x=w.use("android.os.Parcel"),T=x.obtain(),v=x.obtain();try{s<=0&&(s=c(`${je}$Stub`,"TRANSACTION_setProperty",5));let N=S.$new(h,m,A.$new(g));if(T.writeInterfaceToken(je),T.writeInt(1),N.writeToParcel(T,0),T.writeStrongBinder(null),!j.transact(s,T,v,0))throw new Error("set_property_transact_false");return v.readException(),l="",t.log(`car_property_write_binder_ok prop=${h} area=${m} value=${g}`),!0}finally{v.recycle(),T.recycle()}}catch(j){return l=a(j),t.log(`car_property_write_failed prop=${h} area=${m} value=${g} error=${l}`),n=null,r=null,!1}}}return{read:u,write:_,lastWriteError:()=>l}}function Ts(t,e){let n=Mp(t,12),r=null,o=!1,i=null,s=0,l=0;function a(u){try{t.toast.makeText.overload("android.content.Context","java.lang.CharSequence","int").call(t.toast,t.context,t.javaString.$new(u),t.toast.LENGTH_SHORT.value).show()}catch(_){t.log(`fog_lamp_toast_failed error=${String(_)}`)}}function c(){let u=n.read(e.fogLightStatusProperty);return u!==null&&(r=u),t.writeProperty("debug.lf.fog_lamp_active",r===1?"1":"0"),r}function d(u,_){try{if(i===null){let m=w.use("android.os.Handler"),g=w.use("android.os.Looper");i=m.$new(g.getMainLooper())}let h=w.registerClass({name:`com.lingfans.frida.FogLamp_${Process.id}_${Date.now()}_${++s}`,implements:[w.use("java.lang.Runnable")],methods:{run(){try{u()}catch(m){t.log(`fog_lamp_callback_failed error=${String(m)}`)}}}});i.postDelayed(h.$new(),_)}catch(h){t.log(`fog_lamp_schedule_failed error=${String(h)}`),u()}}function f(u,_,h=0){if(!o||_!==l)return;let m=n.read(e.fogLightStatusProperty);if(m===u){r=m,o=!1,t.writeProperty("debug.lf.fog_lamp_active",u===1?"1":"0"),t.writeProperty("debug.lf.fog_lamp_action_diag",`profile=${e.name},action=${u===1?"open":"close"},status=${m},write=${n.lastWriteError()?"error":"ok"}`),a(u===1?"\u96FE\u706F\u5DF2\u5F00\u542F":"\u96FE\u706F\u5DF2\u5173\u95ED");return}if(h<5){d(()=>f(u,_,h+1),[120,280,520,900,1200][h]);return}o=!1,t.writeProperty("debug.lf.fog_lamp_action_diag",`profile=${e.name},action=${u===1?"open":"close"},status=${m===null?"unknown":m},error=${n.lastWriteError()}`),a(u===1?"\u96FE\u706F\u5F00\u542F\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5927\u706F\u6321\u4F4D":"\u96FE\u706F\u5173\u95ED\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}function p(){if(o)return;let _=c()===1?0:1;if(_===1){let m=n.read(e.lightModeStatusProperty);if(m===0){let g=n.write(e.lightModeControlProperty,0,4);t.log(`fog_lamp_light_mode_open mode=${m} write=${g}`),d(()=>{n.write(e.fogLightControlProperty,e.fogLightArea,2)||t.log(`fog_lamp_open_write_failed error=${n.lastWriteError()}`)},500)}else if(n.read(e.lowBeamStatusProperty)===1)n.write(e.fogLightControlProperty,e.fogLightArea,2);else{t.writeProperty("debug.lf.fog_lamp_action_diag",`profile=${e.name},action=blocked_low_beam,lightMode=${m}`),a("\u8BF7\u5148\u5F00\u542F\u8FD1\u5149\u706F");return}}else n.write(e.fogLightControlProperty,e.fogLightArea,1),d(()=>n.write(e.lightModeControlProperty,0,2),300);o=!0;let h=++l;f(_,h)}return{syncStatus:c,toggle:p}}function Ls(t,e){let n=null,r=null,o=0,i=0,s=0,l=0,a=null,c="",d=null,f=null,p=0,u=0,_=null;function h(M){try{return String(M).replace(/[\r\n]+/g," ").slice(0,120)}catch{return"unknown"}}function m(M){try{return M==null?"":String(M)}catch{return""}}function g(M,k,D){try{let Z=w.use("java.lang.Class").forName(M).getDeclaredField(k);Z.setAccessible(!0);let X=Number(Z.getInt(null));return X>0?X:D}catch(z){return t.log(`scene_mode_stub_fallback class=${M} field=${k} fallback=${D} error=${h(z)}`),D}}function b(M,k){let D=w.use("android.os.Parcel"),z=D.obtain(),Z=D.obtain();try{return z.writeInterfaceToken(Tn),z.writeString(k),M.transact(i,z,Z,0),Z.readException(),Z.readStrongBinder()}finally{Z.recycle(),z.recycle()}}function S(){let M=Date.now();if(n!==null&&n.isBinderAlive()&&M-o<5e3)return n;o=M;try{i<=0&&(i=g(`${Tn}$Stub`,"TRANSACTION_getCarService",e.getCarServiceFallback));let D=w.use("android.os.ServiceManager").getService("car_service");if(D===null)throw new Error("car_service_missing");if(n=b(D,"property"),n===null&&(n=b(D,"info")),n===null)throw new Error("car_property_service_missing");return r=null,n}catch(k){return n=null,t.writeProperty(Ft,`profile=${e.name},binder_error=${h(k)}`),t.log(`scene_mode_binder_unavailable profile=${e.name} error=${h(k)}`),null}}function A(){if(r!==null)return r;let M=S();if(M===null)return null;try{let k=w.use(`${je}$Stub`);return r=k.asInterface.overload("android.os.IBinder").call(k,M),r}catch(k){return t.log(`scene_mode_interface_unavailable error=${h(k)}`),r=null,null}}function L(M){let k=A();if(k===null)return null;try{let D=w.use(je).getProperty.overload("int","int").call(k,M,0);if(D===null)return null;let z=D.getValue();return z===null?null:Number(z)}catch(D){return t.writeProperty(Ft,`profile=${e.name},read_error=${h(D)}`),t.log(`scene_mode_read_failed profile=${e.name} prop=${M} error=${h(D)}`),n=null,r=null,null}}function j(){if(d!==null&&d.isBinderAlive())return d;try{let M=w.use("android.car.hardware.property.ICarPropertyEventListener");return d=w.registerClass({name:`com.lingfans.frida.SceneModeWriteListener_${Process.id}_${Date.now()}`,implements:[M],methods:{onEvent(D){}}}).$new().asBinder(),d}catch(M){return t.log(`scene_mode_write_listener_failed error=${h(M)}`),null}}function x(M,k){let D=S();if(D===null)return!1;let z=w.use("android.car.hardware.CarPropertyValue"),Z=w.use("java.lang.Integer");try{let X=z.$new(M,0,Z.$new(k)),le=w.use("android.os.Parcel"),H=le.obtain(),ce=le.obtain();try{if(s<=0&&(s=g(`${je}$Stub`,"TRANSACTION_setProperty",5)),H.writeInterfaceToken(je),H.writeInt(1),X.writeToParcel(H,0),H.writeStrongBinder(j()),!D.transact(s,H,ce,0))throw new Error("set_property_transact_false");return ce.readException(),c="",t.log(`scene_mode_write_binder_ok profile=${e.name} prop=${M} value=${k}`),!0}finally{ce.recycle(),H.recycle()}}catch(X){return c=h(X),t.log(`scene_mode_write_failed profile=${e.name} prop=${M} value=${k} error=${c}`),n=null,r=null,!1}}function T(M,k){if(x(M,k))return!0;let D=A();if(D===null)return!1;let z=w.use("android.car.hardware.CarPropertyValue"),Z=w.use("java.lang.Integer");try{let X=z.$new(M,0,Z.$new(k)),le=w.use(je);try{return le.setProperty.overload("android.car.hardware.CarPropertyValue","android.car.hardware.property.ICarPropertyEventListener").call(D,X,j()),c="",!0}catch(H){t.log(`scene_mode_write_two_argument_failed profile=${e.name} prop=${M} value=${k} error=${h(H)}`)}return le.setProperty.overload("android.car.hardware.CarPropertyValue").call(D,X),c="",!0}catch(X){return c=h(X),t.log(`scene_mode_write_interface_failed profile=${e.name} prop=${M} value=${k} error=${c}`),n=null,r=null,!1}}function v(M){try{t.toast.makeText.overload("android.content.Context","java.lang.CharSequence","int").call(t.toast,t.context,t.javaString.$new(M),t.toast.LENGTH_SHORT.value).show()}catch(k){t.log(`scene_mode_toast_failed error=${h(k)}`)}}function N(){let M=L(e.socProperty);return M!==null&&M>0?M:L(e.socFallbackProperty)}function F(){if(e.hybridTypeProperty===null)return!1;try{return m(t.systemProperties.get(e.hybridTypeProperty,"")).trim()===e.phevHybridTypeValue}catch{return!1}}function C(){return!F()||e.pcuSceneStatusProperty===null?null:L(e.pcuSceneStatusProperty)}function U(M,k){return M!==k?!1:!F()||e.pcuSceneStatusProperty===null?!0:C()===k}function J(M){if(M===null||M===e.sceneCampOnStatus||M===e.sceneRestOnStatus)return!1;if(!F()||e.pcuSceneStatusProperty===null)return!0;let k=C();return k!==null&&k!==e.sceneCampOnStatus&&k!==e.sceneRestOnStatus}function G(){let M=Date.now();if(M-l<700)return a;l=M;let k=L(e.sceneStatusProperty);if(k===null)return a;a=k;let D=C();return t.writeProperty(Ft,`profile=${e.name},status=${k},pcu=${D===null?"null":D}`),t.writeProperty(kp,U(k,e.sceneCampOnStatus)?"1":"0"),k}function $(){return l=0,G()}function q(M,k){try{if(f===null){let z=w.use("android.os.Handler"),Z=w.use("android.os.Looper");f=z.$new(Z.getMainLooper())}let D=w.registerClass({name:`com.lingfans.frida.SceneModeConfirm_${Process.id}_${Date.now()}_${++p}`,implements:[w.use("java.lang.Runnable")],methods:{run(){try{M()}catch(z){t.log(`scene_mode_confirm_callback_failed error=${h(z)}`)}}}});f.postDelayed(D.$new(),k)}catch(D){t.log(`scene_mode_confirm_schedule_failed error=${h(D)}`),M()}}function re(M,k,D,z,Z,X=0){if(k!==u||_!==M)return;let le=$(),H=M==="enter"?U(le,e.sceneCampOnStatus):J(le),ce=[0,120,280,520,900];if(!H&&X<ce.length-1){q(()=>re(M,k,D,z,Z,X+1),ce[X+1]);return}if(_=null,a=null,G(),H){t.writeProperty(An,M==="enter"?`profile=${e.name},action=camp_write_ok,gear=${D},soc=${z},status=${le??"pending"},write=${Z?"ok":"error"}`:`profile=${e.name},action=exit_write_ok,status=${le??"pending"},write=${Z?"ok":"error"}`),v(M==="enter"?"\u5DF2\u53D1\u9001\u9732\u8425\u6A21\u5F0F\u5F00\u542F\u6307\u4EE4":"\u6B63\u5728\u9000\u51FA\u573A\u666F\u6A21\u5F0F");return}t.writeProperty(An,M==="enter"?`profile=${e.name},action=camp_write_failed,gear=${D},soc=${z},status=${le??"unknown"},error=${c}`:`profile=${e.name},action=exit_write_failed,status=${le??"unknown"},error=${c}`),v(M==="enter"?"\u9732\u8425\u6A21\u5F0F\u5F00\u542F\u5931\u8D25\uFF0C\u8BF7\u5728\u539F\u8F66\u573A\u666F\u9875\u64CD\u4F5C":"\u9000\u51FA\u5931\u8D25\uFF0C\u8BF7\u5728\u539F\u8F66\u573A\u666F\u9875\u9000\u51FA")}function se(){if(_!==null)return;let M=G();if(M===e.sceneCampOnStatus||M===e.sceneRestOnStatus){let X=++u;_="exit";let le=T(e.sceneControlProperty,e.sceneOffValue);re("exit",X,null,null,le);return}let k=L(e.gearProperty);if(t.writeProperty(Ft,`profile=${e.name},gear=${k===null?"null":k}`),k===null||!e.parkGearValues.includes(k)){t.writeProperty(An,`profile=${e.name},action=blocked_gear,gear=${k===null?"null":k}`),v("\u8BF7\u5C06\u8F66\u8F86\u6302\u5165 P \u6863");return}let D=N();if(t.writeProperty(Ft,`profile=${e.name},gear=${k===null?"null":k},soc=${D===null?"null":D}`),t.writeProperty(An,`profile=${e.name},action=precheck,gear=${k},soc=${D===null?"null":D}`),D===null||D<xp){v(`\u7535\u6C60\u7535\u91CF\u4E0D\u8DB3\uFF08${D===null?"\u672A\u77E5":`${D}%`}\uFF09\uFF0C\u9700\u226520%`);return}let z=++u;_="enter";let Z=T(e.sceneControlProperty,e.sceneCampValue);re("enter",z,k,D,Z)}return{syncStatus:G,toggle:se}}var Pp=48,Op=32;function _o(t){try{let n=t.getResources().getConfiguration().uiMode;return(Number(n?.value??n)&Pp)===Op}catch{return!1}}function Ns(t,e){let n=w.use("android.graphics.Color");return e?n.parseColor("#2196F3"):n.parseColor(_o(t)?"#FFFFFF":"#000000")}function ks(t,e){try{let r=t.getPackageManager().getResourcesForApplication(w.use("java.lang.String").$new("com.zzh.launcher50s.alpha")),o=Number(r.getIdentifier("camp2","drawable","com.zzh.launcher50s.alpha"));if(o<=0)return null;let i=r.getDrawable(o,null).mutate();return i.setTint(Ns(t,e)),i}catch{return Rp(t,e)}}function Rp(t,e){try{let n=w.use("android.graphics.Bitmap"),r=w.use("android.graphics.Bitmap$Config"),o=w.use("android.graphics.Canvas"),i=w.use("android.graphics.Paint"),s=w.use("android.graphics.Paint$Style"),l=w.use("android.graphics.Paint$Cap"),a=w.use("android.graphics.Paint$Join"),c=w.use("android.graphics.Color"),d=w.use("android.graphics.Path"),f=w.use("android.graphics.drawable.BitmapDrawable"),p=n.createBitmap(80,80,r.ARGB_8888.value),u=o.$new(p),_=i.$new();_.setAntiAlias(!0),_.setColor(Ns(t,e)),_.setStyle(s.STROKE.value),_.setStrokeWidth(5),_.setStrokeCap(l.ROUND.value),_.setStrokeJoin(a.ROUND.value);let h=d.$new();return h.moveTo(14,56),h.lineTo(40,20),h.lineTo(66,56),h.close(),u.drawPath(h,_),u.drawLine(27,56,27,42,_),u.drawLine(53,56,53,42,_),u.drawLine(27,42,40,56,_),u.drawLine(53,42,40,56,_),f.$new(t.getResources(),p)}catch{return null}}var jp="[LINGFANS_SYSTEMUI_SIDEBAR_HUAQIN]",To="opensource-systemui_sidebar_huaqin_hook@43a8c4207d4db73b",mo=To.replace(/[^A-Za-z0-9_]/g,"_"),Us="HUAQIN",Fp="/data/local/tmp/lf_superlingfans_sidebar_config.json",go="com.zzh.superlingfans.action.SIDEBAR_CONFIG_CHANGED",yo="com.zzh.superlingfans.action.SIDEBAR_VEHICLE_ICON_UPDATED",Dp="vehicle:camp_mode",Lo="debug.lf.camp_mode_active",Up={name:"HUAQIN",getCarServiceFallback:12,sceneControlProperty:557843752,sceneStatusProperty:557843745,pcuSceneStatusProperty:557843755,sceneOffValue:1,sceneCampValue:3,sceneCampOnStatus:4,sceneRestOnStatus:2,gearProperty:557842502,socProperty:559939647,socFallbackProperty:559939602,hybridTypeProperty:"persist.vendor.sgmw.hybrid.type",phevHybridTypeValue:"3",parkGearValues:[10]},Bp={name:"HUAQIN",lightModeControlProperty:557843069,lightModeStatusProperty:557842646,lowBeamStatusProperty:557842627,fogLightControlProperty:557843046,fogLightStatusProperty:557842635,fogLightArea:2},$p="com.sgmw.navigationbar.NavigationBarView",Bt=["navigation_user_center","navigation_carset","navigation_navi","navigation_360","navigation_media","navigation_phone","navigation_app_list","navigation_linkapp","navigation_exhibition","navigation_home"],No=Bt.slice(1,9),Eo="lf_sidebar:",Vp="vehicle:",zp="debug.lf.systemui_sidebar_vehicle_command",Jp=12,Gp=22,Bs="debug.lf.sidebar_vehicle_icon_generation",$s=new Map([["vehicle:fog_lamp","/data/local/tmp/lingfans-sidebar-icons/fog_lamp.png"],["vehicle:trunk","/data/local/tmp/lingfans-sidebar-icons/trunk.png"]]),Hp=new Map([["navigation_carset","navigation_bar_carset"],["navigation_navi","navigation_bar_navi"],["navigation_360","navigation_bar_360"],["navigation_media","navigation_bar_media"],["navigation_phone","navigation_bar_phone"],["navigation_app_list","navigation_bar_applist"],["navigation_linkapp","navigation_bar_carplay"]]),Zp="debug.lf.systemui_sidebar_state",qp="debug.lf.systemui_sidebar_pid",Wp="debug.lf.systemui_sidebar_version",Kp="debug.lf.systemui_sidebar_profile",Qp="debug.lf.systemui_sidebar_mode",Yp="debug.lf.systemui_sidebar_enabled",ko="debug.lf.systemui_sidebar_config_hash",Vs="debug.lf.systemui_sidebar_item_count",xo="debug.lf.systemui_sidebar_visible_count",zs="debug.lf.systemui_sidebar_custom_count",Xp="debug.lf.systemui_sidebar_error",Dt=null,Js=null,Se=null,Gs=null,$t=null,Mn=null,vo=null,Hs=null,Zs=null,xs=null,Ms=null,qs=null,Ws=null,mt=null,Ks=null,Qs=null,eh=null,Ys=null,Xs=null,gt=null,ye=null,Pn=null,kn=null,yt=null,ge=null,Ut=!1,nt=!1,Ps=!1,So=0,ea=null,Os=null,wo="",Ln=0,Rs="",js="",Vt=null,zt=null,be=new Map,Jt=new Map,Fe=new Map,qt=new Map;function V(t){console.log(`${jp} ${t}`)}function Me(t){try{return t==null?"":String(t)}catch{return""}}function he(t){return Me(t).replace(/[\r\n]+/g," ").slice(0,88)}function Ze(t){try{return Me(Dt.get(t,""))}catch{return""}}function pe(t,e){try{Dt.set(t,he(e))}catch(n){V(`property_write_failed name=${t} error=${he(n)}`)}}function ze(t,e=""){pe(Zp,t),pe(qp,Process.id),pe(Wp,To),pe(Kp,Us),pe(Qp,"sidebar_config"),pe(Xp,e)}function _t(){return Ze(Yp)==="1"}function th(){if(ye!==null)return ye;let t=w.use("android.app.ActivityThread").currentApplication();return t!==null&&(ye=w.retain(t.getApplicationContext()),Pn=w.retain(ye.getPackageManager())),ye}function ta(t){try{let e=Number(t.getId());return e>0?Me(t.getResources().getResourceEntryName(e)):""}catch{return""}}function Gt(t){try{let e=Me(t.getTag());if(e.startsWith(Eo))return e.slice(Eo.length)}catch{}return ta(t)}function na(t){return Number(Se.getAlpha.call(t))}function Mo(t,e){Se.setAlpha.call(t,e)}function Ht(t,e){t.setImageAlpha(e)}function Po(t,e){if(t===null)return null;try{let n=t.getConstantState();if(n!==null)return n.newDrawable(e).mutate()}catch{}try{return w.retain(t)}catch{return t}}function Io(t,e){let n=Hp.get(e);if(n!==void 0){let o=Number(t.getResources().getIdentifier(n,"drawable","com.android.systemui"));if(o>0)try{return ye.getDrawable(o)}catch(i){V(`original_icon_load_failed id=${e} resource=${n} error=${he(i)}`)}}let r=be.get(e);return r===void 0?null:Po(r.drawable,t.getResources())}function nh(t){try{let e=Se.class.getDeclaredField("mListenerInfo");e.setAccessible(!0);let n=e.get(t);if(n===null)return null;let r=n.getClass().getDeclaredField("mOnClickListener");r.setAccessible(!0);let o=r.get(n);return o===null?null:w.retain(o)}catch(e){return V(`listener_read_failed id=${ta(t)} error=${he(e)}`),null}}function rh(){let t=null,e=null;try{t=Ks.$new(Fp),e=Qs.$new();let n=w.array("byte",new Array(4096).fill(0));for(;;){let r=Number(t.read(n));if(r<0)break;e.write(n,0,r)}return Me(mt.$new(e.toByteArray(),"UTF-8")).trim()}catch(n){return V(`config_read_failed error=${he(n)}`),""}finally{try{t!==null&&t.close()}catch{}try{e!==null&&e.close()}catch{}}}function oh(t){let e=2166136261;for(let n=0;n<t.length;n+=1)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(16).padStart(8,"0")}function ra(){let t=Js.getInstance(),e=t.getViewRootNames(),n=null;for(let r=0;r<Number(e.length);r+=1){let o=t.getRootView(e[r]);if(Me(o.getClass().getName())===$p){if(o.isShown()&&Number(o.getWindowVisibility())===Number(Se.VISIBLE.value))return o;n=o}}return n}function ih(t,e){let n=t.getResources(),r=Number(n.getIdentifier(e,"id","com.android.systemui"));if(r<=0)return null;let o=t.findViewById(r);return o===null?null:w.cast(o,$t)}function sh(t,e){try{let n=w.cast(e.getParent(),Gs),r=e.getLayoutParams();return{id:t,view:w.retain(e),parent:w.retain(n),index:Number(n.indexOfChild(e)),visibility:Number(e.getVisibility()),layoutParams:r===null?null:w.retain(r),drawable:Po(e.getDrawable(),e.getResources()),clickListener:nh(e),clickable:!!e.isClickable(),enabled:!!e.isEnabled(),alpha:na(e),imageAlpha:Number(e.getImageAlpha()),scaleType:w.retain(e.getScaleType()),padding:[Number(e.getPaddingLeft()),Number(e.getPaddingTop()),Number(e.getPaddingRight()),Number(e.getPaddingBottom())]}}catch(n){return V(`snapshot_failed id=${t} error=${he(n)}`),null}}function oa(){be.clear(),Jt.clear(),Fe.clear(),qt.clear(),yt=null,ge=null,nt=!1}function ah(){let t=ra();if(t===null)return!1;if(yt!==null&&yt.$isSameObject(t)&&be.size===Bt.length)return!0;oa();let e=new Map;for(let r of Bt){let o=ih(t,r);if(o===null)return V(`snapshot_missing id=${r}`),!1;let i=sh(r,o);if(i===null)return!1;e.set(r,i)}let n=e.get("navigation_carset").parent;for(let r of No)if(!e.get(r).parent.$isSameObject(n))return V(`snapshot_parent_mismatch id=${r}`),!1;yt=w.retain(t),ge=w.retain(n);for(let[r,o]of e)be.set(r,o);return V(`snapshots_ready builtins=${be.size} main_children=${n.getChildCount()}`),!0}function Oo(t){return t.startsWith("app:")?t.slice(4):""}function rt(t){return t===Dp}function ot(t){return rt(t)||$s.has(t)}function Co(t){if(rt(t))return ks(ye,Ze(Lo)==="1");let e=$s.get(t);if(e===void 0)return null;try{let n=Ys.decodeFile(e);if(n!==null)return Xs.$new(ye.getResources(),n);V(`vehicle_icon_decode_empty id=${t}`)}catch(n){V(`vehicle_icon_decode_failed id=${t} error=${he(n)}`)}return null}function ia(t){return rt(t.icon)?Gp:ot(t.icon)?Jp:18}function xn(t){let e=Oo(t);if(!e)return null;try{return Pn.getApplicationIcon(e)}catch(n){return V(`app_icon_failed package=${e} error=${he(n)}`),null}}function Wt(t,e){let n=be.get(e.id),r=null;if(ot(e.icon))r=Co(e.icon);else if(e.icon==="original")r=Io(t,e.id);else if(r=xn(e.icon),r===null)return!1;return r===null?!1:(r.setAlpha(255),t.setImageDrawable(r),!0)}function lh(t){for(let e of t){if(e.icon!=="original"&&!ot(e.icon)&&xn(e.icon)===null)return!1;if(e.action.startsWith("app:")){let n=Oo(e.action);if(!n||Pn.getLaunchIntentForPackage(n)===null)return V(`action_preflight_failed id=${e.id} action=${e.action}`),!1}}return!0}function bo(t){let e=t.view;e.setOnClickListener(t.clickListener),e.setClickable(t.clickable),e.setEnabled(t.enabled),Mo(e,t.alpha),Ht(e,t.imageAlpha),e.setScaleType(t.scaleType),e.setPadding(...t.padding),t.layoutParams!==null&&e.setLayoutParams(t.layoutParams),e.setVisibility(t.visibility),e.setImageDrawable(Po(t.drawable,e.getResources()))}function ch(t){let e=Oo(t);if(e)try{let n=Pn.getLaunchIntentForPackage(e);if(n===null){V(`launch_missing package=${e}`);return}n.addFlags(qs.FLAG_ACTIVITY_NEW_TASK.value),ye.startActivity(n),V(`launch_success package=${e}`)}catch(n){V(`launch_failed package=${e} error=${he(n)}`)}}function sa(t,e){if(qt.set(e.id,e.action),e.action==="original"){let n=be.get(e.id);t.setOnClickListener(n===void 0?null:n.clickListener),t.setClickable(n===void 0?!1:n.clickable)}else e.action==="none"?(t.setOnClickListener(null),t.setClickable(!1)):(t.setOnClickListener(ea),t.setClickable(!0));t.setEnabled(!0)}function dh(t){if(!ot(t))return;if(rt(t)){if(Vt===null){V("camp_mode_controller_unavailable");return}Vt.toggle(),V(`camp_mode_direct_action active=${Ze(Lo)==="1"}`);return}if(t==="vehicle:fog_lamp"){if(zt===null){V("fog_lamp_controller_unavailable");return}zt.toggle(),V(`fog_lamp_direct_action active=${Ze("debug.lf.fog_lamp_active")==="1"}`);return}Ln=Math.max(Ln+1,Date.now()),pe(zp,`${Ln}|${t.slice(Vp.length)}`);let e="\u6B63\u5728\u64CD\u4F5C\u540E\u5907\u7BB1";try{gt.makeText.overload("android.content.Context","java.lang.CharSequence","int").call(gt,ye,mt.$new(e),gt.LENGTH_SHORT.value).show()}catch(n){V(`vehicle_action_toast_failed action=${t} error=${he(n)}`)}V(`vehicle_action_requested id=${t} sequence=${Ln}`)}function uh(t){let e=Jt.get(t.id);if(e!==void 0)return e;let n=$t.$new(ye);n.setId(Se.generateViewId()),n.setTag(mt.$new(Eo+t.id)),n.setScaleType(Mn.CENTER_INSIDE.value);let r=ia(t);return n.setPadding(r,r,r,r),Jt.set(t.id,w.retain(n)),n}function Fs(t){let e=be.get(t.id);if(e===void 0)return!1;let n=e.view;if(n.setVisibility(t.visible?Se.VISIBLE.value:Se.GONE.value),Mo(n,t.visible?1:e.alpha),Ht(n,t.visible?255:e.imageAlpha),t.id==="navigation_home"&&t.visible&&e.visibility!==0){let r=Hs.$new(80,80);r.addRule(Zs.ALIGN_PARENT_BOTTOM.value),n.setLayoutParams(r)}return t.icon!=="original"?(n.setScaleType(Mn.CENTER_INSIDE.value),n.setPadding(6,6,6,6)):(n.setScaleType(e.scaleType),n.setPadding(...e.padding)),Wt(n,t)?(sa(n,t),!0):!1}function fh(){let t=Number(ge.getChildCount());for(let e=0;e<t;e+=1){let n=w.cast(ge.getChildAt(e),Se),r=Gt(n);if(!No.includes(r)&&!r.startsWith("custom:")&&!ot(r))return V(`main_unknown_child index=${e} class=${Me(n.getClass().getName())}`),!1}return!0}function ph(t){if(!fh())return!1;ge.setAlpha(1);let e=t.filter(o=>o.visible).length,n=Math.max(Number(ge.getHeight()),720),r=Math.max(72,Math.min(112,Math.floor(n/Math.max(e,1))));ge.removeAllViews();for(let o of t){let i=be.get(o.id),s=i===void 0?uh(o):i.view;if(s.setLayoutParams(vo.$new(88,r)),s.setVisibility(o.visible?Se.VISIBLE.value:Se.GONE.value),Mo(s,o.visible||i===void 0?1:i.alpha),Ht(s,o.visible||i===void 0?255:i.imageAlpha),o.icon!=="original"||i===void 0){s.setScaleType(Mn.CENTER_INSIDE.value);let l=ia(o);s.setPadding(l,l,l,l)}else s.setScaleType(i.scaleType),s.setPadding(...i.padding);if(!Wt(s,o))return!1;sa(s,o),ge.addView(s,vo.$new(88,r))}return ge.requestLayout(),ge.invalidate(),!0}function Zt(t){let e=be.get(t.id);return e!==void 0?e.view:Jt.get(t.id)||null}function aa(){for(let t of Fe.values()){if(!ot(t.icon))continue;let e=Zt(t);e===null||!Wt(e,t)||e.invalidate()}}function hh(){Vt!==null&&Vt.syncStatus(),zt!==null&&zt.syncStatus();let t=Ze(Lo)==="1"?"1":"0",e=_o(ye)?"night":"day";if(!(t===Rs&&e===js)){Rs=t,js=e;for(let n of Fe.values()){if(!rt(n.icon))continue;let r=Zt(n);r===null||!Wt(r,n)||r.invalidate()}V(`camp_mode_icon_state active=${t} theme=${e}`)}}function _h(t,e){if(!nt||Ze(ko)!==t)return;let n=0;for(let r of Fe.values()){if(!r.visible)continue;let o=Zt(r);if(o===null)continue;o.getDrawable()===null&&r.icon==="original"&&Wt(o,r);let i=o.getDrawable()!==null,s=Number(o.getVisibility())===Number(Se.VISIBLE.value)&&!!o.isShown()&&Number(o.getWidth())>0&&Number(o.getHeight())>0&&i;s&&(n+=1),V(`render_check reason=${e} id=${r.id} visible=${o.getVisibility()} shown=${o.isShown()} bounds=${o.getLeft()},${o.getTop()},${o.getRight()},${o.getBottom()} drawable=${i} rendered=${s}`)}pe(xo,n),V(`render_count reason=${e} visible=${n}`)}function Ds(t,e){let n=e.visible?1:be.get(e.id)?.alpha??1;return Number(t.getVisibility())===(e.visible?Number(Se.VISIBLE.value):Number(Se.GONE.value))&&Math.abs(na(t)-n)<.01}function mh(){if(ge===null)return!1;let t=Array.from(Fe.values()).filter(e=>e.zone==="main");if(Number(ge.getChildCount())!==t.length)return!1;for(let e=0;e<t.length;e+=1){let n=t[e],r=w.cast(ge.getChildAt(e),Se),o=Zt(n);if(o===null||!o.$isSameObject(r)||Gt(r)!==n.id||!Ds(r,n)||n.visible&&r.getDrawable()===null)return!1}for(let e of Fe.values()){if(e.zone==="main")continue;let n=Zt(e);if(n===null||!Ds(n,e)||e.visible&&n.getDrawable()===null)return!1}return!0}function Ao(){if(!(!nt||be.size!==Bt.length||ge===null)){Ut=!0;try{ge.removeAllViews();let t=No.map(e=>be.get(e)).sort((e,n)=>e.index-n.index);for(let e of t)bo(e),ge.addView(e.view,e.layoutParams);bo(be.get("navigation_user_center")),bo(be.get("navigation_home")),Jt.clear(),Fe.clear(),qt.clear(),nt=!1,pe(ko,""),pe(Vs,0),pe(xo,0),pe(zs,0),ze("installed"),V("restore_complete")}catch(t){ze("error",he(t)),V(`restore_failed error=${he(t)}`)}finally{Ut=!1}}}function Nn(t,e=""){if(!Ut){if(!_t()){Ao();return}Ut=!0;try{if(!ah()){ze("waiting","navigation_root_missing");return}let n=rh(),r=Cs(n),o=Cn(n);if(r===null||o===null){ze("error","invalid_config"),V(`apply_failed reason=${t} error=invalid_config`);return}let i=oh(r);if(e&&e!==i){ze("error","config_hash_mismatch"),V(`apply_failed reason=${t} expected=${e} actual=${i}`);return}let s=o.items.find(f=>f.zone==="top"),l=o.items.filter(f=>f.zone==="main"),a=o.items.find(f=>f.zone==="bottom");if(!lh(o.items))throw new Error("sidebar_preflight_rejected");if(Fe=new Map(o.items.map(f=>[f.id,f])),qt.clear(),!Fs(s)||!ph(l)||!Fs(a))throw new Error("sidebar_apply_rejected");let c=As(o);nt=!0,So=0,pe(ko,i),pe(Vs,c.total),pe(xo,0),pe(zs,c.custom),ze("installed"),V(`apply_complete reason=${t} hash=${i} items=${c.total} visible=${c.visible} custom=${c.custom}`);let d=i;kn.postDelayed(w.registerClass({name:`com.lingfans.frida.SidebarVerify_${Process.id}_${Date.now()}`,implements:[w.use("java.lang.Runnable")],methods:{run(){_h(d,t)}}}).$new(),300)}catch(n){be.size===Bt.length&&ge!==null&&(nt=!0,Ao()),So=Date.now()+5e3,ze("error",he(n)),V(`apply_failed reason=${t} error=${he(n)}`)}finally{Ut=!1}}}function gh(){if(!_t()){Ao();return}if(!nt){Date.now()>=So&&Nn("poll");return}let t=ra();if(t===null){ze("waiting","navigation_root_missing");return}if(yt===null||!yt.$isSameObject(t)){oa(),Nn("root_recreated");return}let e=Ze(Bs);e&&e!==wo&&(wo=e,aa(),V(`vehicle_icons_refreshed generation=${e}`)),hh(),mh()||(V("view_drift_detected reapply_config"),Nn("view_drift"))}function yh(){if(Ps)return;let t=$t.setImageResource.overload("int"),e=$t.setImageDrawable.overload("android.graphics.drawable.Drawable");t.implementation=function(n){let r=Fe.get(Gt(this));if(_t()&&r!==void 0&&r.icon!=="original"){let o=rt(r.icon)?Co(r.icon):xn(r.icon);if(o!==null){e.call(this,o);return}}if(_t()&&r!==void 0&&r.icon==="original"&&r.visible&&n===0){let o=Io(this,r.id);if(o!==null){o.setAlpha(255),e.call(this,o),Ht(this,255);return}}t.call(this,n)},e.implementation=function(n){let r=Fe.get(Gt(this));if(_t()&&r!==void 0&&r.icon!=="original"){let o=rt(r.icon)?Co(r.icon):xn(r.icon);if(o!==null){e.call(this,o);return}}if(_t()&&r!==void 0&&r.icon==="original"&&r.visible&&n===null){let o=Io(this,r.id);if(o!==null){o.setAlpha(255),e.call(this,o),Ht(this,255),V(`original_icon_restore id=${r.id} reason=cleared`);return}}e.call(this,n)},Ps=!0,V("image_hooks_installed methods=setImageResource,setImageDrawable")}function bh(){ea=w.registerClass({name:`com.lingfans.frida.SidebarClick_${mo}_${Process.id}`,implements:[w.use("android.view.View$OnClickListener")],methods:{onClick(r){let o=Gt(r),i=qt.get(o)||"none";i.startsWith("app:")?ch(i):ot(i)&&dh(i),V(`custom_click id=${o} action=${i}`)}}}).$new();let e=w.registerClass({name:`com.lingfans.frida.SidebarApply_${mo}_${Process.id}`,implements:[w.use("java.lang.Runnable")],methods:{run(){gh()}}}).$new();Os=w.registerClass({name:`com.lingfans.frida.SidebarConfigReceiver_${mo}_${Process.id}`,superClass:w.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(r,o){let i=Me(o.getAction());if(i===go){let s=Me(o.getStringExtra("config_hash")).trim();if(!/^[0-9a-f]{8}$/.test(s)){V(`config_notification_rejected hash=${he(s)}`);return}Nn("broadcast",s);return}if(i===yo){let s=Me(o.getStringExtra("generation")).trim()||Ze(Bs);if(!s){V("vehicle_icon_notification_rejected generation_missing");return}wo=s,aa(),V(`vehicle_icons_refreshed reason=broadcast generation=${s}`)}}}}}).$new();let n=Ws.$new(go);n.addAction(yo),ye.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(ye,Os,n,2),V(`runtime_receiver_registered actions=${go},${yo}`),kn.post(e),setInterval(()=>{try{kn.post(e)}catch(r){V(`poll_post_failed error=${he(r)}`)}},1e3)}w.available?w.perform(()=>{try{if(V(`java_available android=${w.androidVersion} pid=${Process.id}`),Me(w.androidVersion)!=="13"){V("unsupported_android_version");return}if(Dt=w.use("android.os.SystemProperties"),Js=w.use("android.view.WindowManagerGlobal"),Se=w.use("android.view.View"),Gs=w.use("android.view.ViewGroup"),$t=w.use("android.widget.ImageView"),Mn=w.use("android.widget.ImageView$ScaleType"),vo=w.use("android.widget.LinearLayout$LayoutParams"),Hs=w.use("android.widget.RelativeLayout$LayoutParams"),Zs=w.use("android.widget.RelativeLayout"),xs=w.use("android.os.Handler"),Ms=w.use("android.os.Looper"),qs=w.use("android.content.Intent"),Ws=w.use("android.content.IntentFilter"),mt=w.use("java.lang.String"),Ks=w.use("java.io.FileInputStream"),Qs=w.use("java.io.ByteArrayOutputStream"),eh=w.use("android.graphics.drawable.Drawable"),Ys=w.use("android.graphics.BitmapFactory"),Xs=w.use("android.graphics.drawable.BitmapDrawable"),gt=w.use("android.widget.Toast"),th()===null)throw new Error("application_context_missing");kn=xs.$new(Ms.getMainLooper()),Vt=Ls({context:ye,systemProperties:Dt,toast:gt,javaString:mt,writeProperty:pe,log:V},Up),zt=Ts({context:ye,systemProperties:Dt,toast:gt,javaString:mt,writeProperty:pe,log:V},Bp),yh(),bh(),V(`hooks_installed version=${To} profile=${Us}`)}catch(t){ze("error",he(t)),V(`install_failed error=${he(t)}`)}}):V("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: systemui_sidebar_huaqin_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_sidebar_huaqin_hook@43a8c4207d4db73b */
/* LINGFANS_PLAN_BINDING: plan.systemui_sidebar|runtime.systemui_sidebar.ee5774ccd92ab6 */
