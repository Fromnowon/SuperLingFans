"use strict";(()=>{var Ni=Object.defineProperty;var ki=(n,e)=>{for(var t in e)Ni(n,t,{get:e[t],enumerable:!0})};var Ie=[],be=[],Kt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let n=0,e=Kt.length;n<e;++n)Ie[n]=Kt[n],be[Kt.charCodeAt(n)]=n;be[45]=62;be[95]=63;function xi(n){let e=n.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let t=n.indexOf("=");t===-1&&(t=e);let r=t===e?0:4-t%4;return[t,r]}function Mi(n,e,t){return(e+t)*3/4-t}function Or(n){let e=xi(n),t=e[0],r=e[1],o=new Uint8Array(Mi(n,t,r)),i=0,s=r>0?t-4:t,c;for(c=0;c<s;c+=4){let a=be[n.charCodeAt(c)]<<18|be[n.charCodeAt(c+1)]<<12|be[n.charCodeAt(c+2)]<<6|be[n.charCodeAt(c+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=be[n.charCodeAt(c)]<<2|be[n.charCodeAt(c+1)]>>4;o[i++]=a&255}if(r===1){let a=be[n.charCodeAt(c)]<<10|be[n.charCodeAt(c+1)]<<4|be[n.charCodeAt(c+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Oi(n){return Ie[n>>18&63]+Ie[n>>12&63]+Ie[n>>6&63]+Ie[n&63]}function Ri(n,e,t){let r=[];for(let o=e;o<t;o+=3){let i=(n[o]<<16&16711680)+(n[o+1]<<8&65280)+(n[o+2]&255);r.push(Oi(i))}return r.join("")}function qt(n){let e=n.length,t=e%3,r=[],o=16383;for(let i=0,s=e-t;i<s;i+=o)r.push(Ri(n,i,i+o>s?s:i+o));if(t===1){let i=n[e-1];r.push(Ie[i>>2]+Ie[i<<4&63]+"==")}else if(t===2){let i=(n[e-2]<<8)+n[e-1];r.push(Ie[i>>10]+Ie[i>>4&63]+Ie[i<<2&63]+"=")}return r.join("")}function tt(n,e,t,r,o){let i,s,c=o*8-r-1,a=(1<<c)-1,l=a>>1,d=-7,f=t?o-1:0,p=t?-1:1,u=n[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=c;d>0;)i=i*256+n[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+n[e+f],f+=p,d-=8;if(i===0)i=1-l;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-l}return(u?-1:1)*s*Math.pow(2,i-r)}function Wt(n,e,t,r,o,i){let s,c,a,l=i*8-o-1,d=(1<<l)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(c=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(c=0,s=d):s+f>=1?(c=(e*a-1)*Math.pow(2,o),s=s+f):(c=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)n[t+u]=c&255,u+=_,c/=256,o-=8;for(s=s<<o|c,l+=o;l>0;)n[t+u]=s&255,u+=_,s/=256,l-=8;n[t+u-_]|=h*128}var Fi={INSPECT_MAX_BYTES:50},Qt=2147483647;y.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(y.prototype,"parent",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.buffer}});Object.defineProperty(y.prototype,"offset",{enumerable:!0,get:function(){if(y.isBuffer(this))return this.byteOffset}});function Le(n){if(n>Qt)throw new RangeError('The value "'+n+'" is invalid for option "size"');let e=new Uint8Array(n);return Object.setPrototypeOf(e,y.prototype),e}function y(n,e,t){if(typeof n=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return tn(n)}return Fr(n,e,t)}y.poolSize=8192;function Fr(n,e,t){if(typeof n=="string")return Ui(n,e);if(ArrayBuffer.isView(n))return Bi(n);if(n==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof n);if(n instanceof ArrayBuffer||n&&n.buffer instanceof ArrayBuffer||n instanceof SharedArrayBuffer||n&&n.buffer instanceof SharedArrayBuffer)return Xt(n,e,t);if(typeof n=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=n.valueOf&&n.valueOf();if(r!=null&&r!==n)return y.from(r,e,t);let o=zi(n);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof n[Symbol.toPrimitive]=="function")return y.from(n[Symbol.toPrimitive]("string"),e,t);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof n)}y.from=function(n,e,t){return Fr(n,e,t)};Object.setPrototypeOf(y.prototype,Uint8Array.prototype);Object.setPrototypeOf(y,Uint8Array);function Dr(n){if(typeof n!="number")throw new TypeError('"size" argument must be of type number');if(n<0)throw new RangeError('The value "'+n+'" is invalid for option "size"')}function Di(n,e,t){return Dr(n),n<=0?Le(n):e!==void 0?typeof t=="string"?Le(n).fill(e,t):Le(n).fill(e):Le(n)}y.alloc=function(n,e,t){return Di(n,e,t)};function tn(n){return Dr(n),Le(n<0?0:nn(n)|0)}y.allocUnsafe=function(n){return tn(n)};y.allocUnsafeSlow=function(n){return tn(n)};function Ui(n,e){if((typeof e!="string"||e==="")&&(e="utf8"),!y.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let t=Ur(n,e)|0,r=Le(t),o=r.write(n,e);return o!==t&&(r=r.slice(0,o)),r}function Yt(n){let e=n.length<0?0:nn(n.length)|0,t=Le(e);for(let r=0;r<e;r+=1)t[r]=n[r]&255;return t}function Bi(n){if(n instanceof Uint8Array){let e=new Uint8Array(n);return Xt(e.buffer,e.byteOffset,e.byteLength)}return Yt(n)}function Xt(n,e,t){if(e<0||n.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(n.byteLength<e+(t||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&t===void 0?r=new Uint8Array(n):t===void 0?r=new Uint8Array(n,e):r=new Uint8Array(n,e,t),Object.setPrototypeOf(r,y.prototype),r}function zi(n){if(y.isBuffer(n)){let e=nn(n.length)|0,t=Le(e);return t.length===0||n.copy(t,0,0,e),t}if(n.length!==void 0)return typeof n.length!="number"||Number.isNaN(n.length)?Le(0):Yt(n);if(n.type==="Buffer"&&Array.isArray(n.data))return Yt(n.data)}function nn(n){if(n>=Qt)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Qt.toString(16)+" bytes");return n|0}y.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==y.prototype};y.compare=function(e,t){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),t instanceof Uint8Array&&(t=y.from(t,t.offset,t.byteLength)),!y.isBuffer(e)||!y.isBuffer(t))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===t)return 0;let r=e.length,o=t.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==t[i]){r=e[i],o=t[i];break}return r<o?-1:o<r?1:0};y.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};y.concat=function(e,t){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return y.alloc(0);let r;if(t===void 0)for(t=0,r=0;r<e.length;++r)t+=e[r].length;let o=y.allocUnsafe(t),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(y.isBuffer(s)||(s=y.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(y.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Ur(n,e){if(y.isBuffer(n))return n.length;if(ArrayBuffer.isView(n)||n instanceof ArrayBuffer)return n.byteLength;if(typeof n!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof n);let t=n.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&t===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return t;case"utf8":case"utf-8":return en(n).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return t*2;case"hex":return t>>>1;case"base64":return Kr(n).length;default:if(o)return r?-1:en(n).length;e=(""+e).toLowerCase(),o=!0}}y.byteLength=Ur;function Vi(n,e,t){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((t===void 0||t>this.length)&&(t=this.length),t<=0)||(t>>>=0,e>>>=0,t<=e))return"";for(n||(n="utf8");;)switch(n){case"hex":return Yi(this,e,t);case"utf8":case"utf-8":return zr(this,e,t);case"ascii":return Wi(this,e,t);case"latin1":case"binary":return Qi(this,e,t);case"base64":return Ki(this,e,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Xi(this,e,t);default:if(r)throw new TypeError("Unknown encoding: "+n);n=(n+"").toLowerCase(),r=!0}}y.prototype._isBuffer=!0;function Pe(n,e,t){let r=n[e];n[e]=n[t],n[t]=r}y.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let t=0;t<e;t+=2)Pe(this,t,t+1);return this};y.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let t=0;t<e;t+=4)Pe(this,t,t+3),Pe(this,t+1,t+2);return this};y.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let t=0;t<e;t+=8)Pe(this,t,t+7),Pe(this,t+1,t+6),Pe(this,t+2,t+5),Pe(this,t+3,t+4);return this};y.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?zr(this,0,e):Vi.apply(this,arguments)};y.prototype.toLocaleString=y.prototype.toString;y.prototype.equals=function(e){if(!y.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:y.compare(this,e)===0};y.prototype.inspect=function(){let e="",t=Fi.INSPECT_MAX_BYTES;return e=this.toString("hex",0,t).replace(/(.{2})/g,"$1 ").trim(),this.length>t&&(e+=" ... "),"<Buffer "+e+">"};y.prototype[Symbol.for("nodejs.util.inspect.custom")]=y.prototype.inspect;y.prototype.compare=function(e,t,r,o,i){if(e instanceof Uint8Array&&(e=y.from(e,e.offset,e.byteLength)),!y.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(t===void 0&&(t=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),t<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&t>=r)return 0;if(o>=i)return-1;if(t>=r)return 1;if(t>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,c=r-t,a=Math.min(s,c),l=this.slice(o,i),d=e.slice(t,r);for(let f=0;f<a;++f)if(l[f]!==d[f]){s=l[f],c=d[f];break}return s<c?-1:c<s?1:0};function Br(n,e,t,r,o){if(n.length===0)return-1;if(typeof t=="string"?(r=t,t=0):t>2147483647?t=2147483647:t<-2147483648&&(t=-2147483648),t=+t,Number.isNaN(t)&&(t=o?0:n.length-1),t<0&&(t=n.length+t),t>=n.length){if(o)return-1;t=n.length-1}else if(t<0)if(o)t=0;else return-1;if(typeof e=="string"&&(e=y.from(e,r)),y.isBuffer(e))return e.length===0?-1:Rr(n,e,t,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(n,e,t):Uint8Array.prototype.lastIndexOf.call(n,e,t):Rr(n,[e],t,r,o);throw new TypeError("val must be string, number or Buffer")}function Rr(n,e,t,r,o){let i=1,s=n.length,c=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(n.length<2||e.length<2)return-1;i=2,s/=2,c/=2,t/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let l;if(o){let d=-1;for(l=t;l<s;l++)if(a(n,l)===a(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===c)return d*i}else d!==-1&&(l-=l-d),d=-1}else for(t+c>s&&(t=s-c),l=t;l>=0;l--){let d=!0;for(let f=0;f<c;f++)if(a(n,l+f)!==a(e,f)){d=!1;break}if(d)return l}return-1}y.prototype.includes=function(e,t,r){return this.indexOf(e,t,r)!==-1};y.prototype.indexOf=function(e,t,r){return Br(this,e,t,r,!0)};y.prototype.lastIndexOf=function(e,t,r){return Br(this,e,t,r,!1)};function Ji(n,e,t,r){t=Number(t)||0;let o=n.length-t;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let c=parseInt(e.substr(s*2,2),16);if(Number.isNaN(c))return s;n[t+s]=c}return s}function $i(n,e,t,r){return Et(en(e,n.length-t),n,t,r)}function Gi(n,e,t,r){return Et(rs(e),n,t,r)}function Hi(n,e,t,r){return Et(Kr(e),n,t,r)}function Zi(n,e,t,r){return Et(os(e,n.length-t),n,t,r)}y.prototype.write=function(e,t,r,o){if(t===void 0)o="utf8",r=this.length,t=0;else if(r===void 0&&typeof t=="string")o=t,r=this.length,t=0;else if(isFinite(t))t=t>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-t;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||t<0)||t>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Ji(this,e,t,r);case"utf8":case"utf-8":return $i(this,e,t,r);case"ascii":case"latin1":case"binary":return Gi(this,e,t,r);case"base64":return Hi(this,e,t,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Zi(this,e,t,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Ki(n,e,t){return e===0&&t===n.length?qt(n):qt(n.slice(e,t))}function zr(n,e,t){t=Math.min(n.length,t);let r=[],o=e;for(;o<t;){let i=n[o],s=null,c=i>239?4:i>223?3:i>191?2:1;if(o+c<=t){let a,l,d,f;switch(c){case 1:i<128&&(s=i);break;case 2:a=n[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=n[o+1],l=n[o+2],(a&192)===128&&(l&192)===128&&(f=(i&15)<<12|(a&63)<<6|l&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=n[o+1],l=n[o+2],d=n[o+3],(a&192)===128&&(l&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(l&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,c=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=c}return qi(r)}var jr=4096;function qi(n){let e=n.length;if(e<=jr)return String.fromCharCode.apply(String,n);let t="",r=0;for(;r<e;)t+=String.fromCharCode.apply(String,n.slice(r,r+=jr));return t}function Wi(n,e,t){let r="";t=Math.min(n.length,t);for(let o=e;o<t;++o)r+=String.fromCharCode(n[o]&127);return r}function Qi(n,e,t){let r="";t=Math.min(n.length,t);for(let o=e;o<t;++o)r+=String.fromCharCode(n[o]);return r}function Yi(n,e,t){let r=n.length;(!e||e<0)&&(e=0),(!t||t<0||t>r)&&(t=r);let o="";for(let i=e;i<t;++i)o+=is[n[i]];return o}function Xi(n,e,t){let r=n.slice(e,t),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}y.prototype.slice=function(e,t){let r=this.length;e=~~e,t=t===void 0?r:~~t,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),t<0?(t+=r,t<0&&(t=0)):t>r&&(t=r),t<e&&(t=e);let o=this.subarray(e,t);return Object.setPrototypeOf(o,y.prototype),o};function ce(n,e,t){if(n%1!==0||n<0)throw new RangeError("offset is not uint");if(n+e>t)throw new RangeError("Trying to access beyond buffer length")}y.prototype.readUintLE=y.prototype.readUIntLE=function(e,t,r){e=e>>>0,t=t>>>0,r||ce(e,t,this.length);let o=this[e],i=1,s=0;for(;++s<t&&(i*=256);)o+=this[e+s]*i;return o};y.prototype.readUintBE=y.prototype.readUIntBE=function(e,t,r){e=e>>>0,t=t>>>0,r||ce(e,t,this.length);let o=this[e+--t],i=1;for(;t>0&&(i*=256);)o+=this[e+--t]*i;return o};y.prototype.readUint8=y.prototype.readUInt8=function(e,t){return e=e>>>0,t||ce(e,1,this.length),this[e]};y.prototype.readUint16LE=y.prototype.readUInt16LE=function(e,t){return e=e>>>0,t||ce(e,2,this.length),this[e]|this[e+1]<<8};y.prototype.readUint16BE=y.prototype.readUInt16BE=function(e,t){return e=e>>>0,t||ce(e,2,this.length),this[e]<<8|this[e+1]};y.prototype.readUint32LE=y.prototype.readUInt32LE=function(e,t){return e=e>>>0,t||ce(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};y.prototype.readUint32BE=y.prototype.readUInt32BE=function(e,t){return e=e>>>0,t||ce(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};y.prototype.readBigUInt64LE=function(e){e=e>>>0,Ge(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&nt(e,this.length-8);let o=t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};y.prototype.readBigUInt64BE=function(e){e=e>>>0,Ge(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&nt(e,this.length-8);let o=t*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};y.prototype.readIntLE=function(e,t,r){e=e>>>0,t=t>>>0,r||ce(e,t,this.length);let o=this[e],i=1,s=0;for(;++s<t&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*t)),o};y.prototype.readIntBE=function(e,t,r){e=e>>>0,t=t>>>0,r||ce(e,t,this.length);let o=t,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*t)),s};y.prototype.readInt8=function(e,t){return e=e>>>0,t||ce(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};y.prototype.readInt16LE=function(e,t){e=e>>>0,t||ce(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};y.prototype.readInt16BE=function(e,t){e=e>>>0,t||ce(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};y.prototype.readInt32LE=function(e,t){return e=e>>>0,t||ce(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};y.prototype.readInt32BE=function(e,t){return e=e>>>0,t||ce(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};y.prototype.readBigInt64LE=function(e){e=e>>>0,Ge(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&nt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};y.prototype.readBigInt64BE=function(e){e=e>>>0,Ge(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&nt(e,this.length-8);let o=(t<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};y.prototype.readFloatLE=function(e,t){return e=e>>>0,t||ce(e,4,this.length),tt(this,e,!0,23,4)};y.prototype.readFloatBE=function(e,t){return e=e>>>0,t||ce(e,4,this.length),tt(this,e,!1,23,4)};y.prototype.readDoubleLE=function(e,t){return e=e>>>0,t||ce(e,8,this.length),tt(this,e,!0,52,8)};y.prototype.readDoubleBE=function(e,t){return e=e>>>0,t||ce(e,8,this.length),tt(this,e,!1,52,8)};function pe(n,e,t,r,o,i){if(!y.isBuffer(n))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(t+r>n.length)throw new RangeError("Index out of range")}y.prototype.writeUintLE=y.prototype.writeUIntLE=function(e,t,r,o){if(e=+e,t=t>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;pe(this,e,t,r,c,0)}let i=1,s=0;for(this[t]=e&255;++s<r&&(i*=256);)this[t+s]=e/i&255;return t+r};y.prototype.writeUintBE=y.prototype.writeUIntBE=function(e,t,r,o){if(e=+e,t=t>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;pe(this,e,t,r,c,0)}let i=r-1,s=1;for(this[t+i]=e&255;--i>=0&&(s*=256);)this[t+i]=e/s&255;return t+r};y.prototype.writeUint8=y.prototype.writeUInt8=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,1,255,0),this[t]=e&255,t+1};y.prototype.writeUint16LE=y.prototype.writeUInt16LE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2};y.prototype.writeUint16BE=y.prototype.writeUInt16BE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2};y.prototype.writeUint32LE=y.prototype.writeUInt32LE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4};y.prototype.writeUint32BE=y.prototype.writeUInt32BE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function Vr(n,e,t,r,o){Zr(e,r,o,n,t,7);let i=Number(e&BigInt(4294967295));n[t++]=i,i=i>>8,n[t++]=i,i=i>>8,n[t++]=i,i=i>>8,n[t++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return n[t++]=s,s=s>>8,n[t++]=s,s=s>>8,n[t++]=s,s=s>>8,n[t++]=s,t}function Jr(n,e,t,r,o){Zr(e,r,o,n,t,7);let i=Number(e&BigInt(4294967295));n[t+7]=i,i=i>>8,n[t+6]=i,i=i>>8,n[t+5]=i,i=i>>8,n[t+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return n[t+3]=s,s=s>>8,n[t+2]=s,s=s>>8,n[t+1]=s,s=s>>8,n[t]=s,t+8}y.prototype.writeBigUInt64LE=function(e,t=0){return Vr(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeBigUInt64BE=function(e,t=0){return Jr(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))};y.prototype.writeIntLE=function(e,t,r,o){if(e=+e,t=t>>>0,!o){let a=Math.pow(2,8*r-1);pe(this,e,t,r,a-1,-a)}let i=0,s=1,c=0;for(this[t]=e&255;++i<r&&(s*=256);)e<0&&c===0&&this[t+i-1]!==0&&(c=1),this[t+i]=(e/s>>0)-c&255;return t+r};y.prototype.writeIntBE=function(e,t,r,o){if(e=+e,t=t>>>0,!o){let a=Math.pow(2,8*r-1);pe(this,e,t,r,a-1,-a)}let i=r-1,s=1,c=0;for(this[t+i]=e&255;--i>=0&&(s*=256);)e<0&&c===0&&this[t+i+1]!==0&&(c=1),this[t+i]=(e/s>>0)-c&255;return t+r};y.prototype.writeInt8=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1};y.prototype.writeInt16LE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2};y.prototype.writeInt16BE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2};y.prototype.writeInt32LE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4};y.prototype.writeInt32BE=function(e,t,r){return e=+e,t=t>>>0,r||pe(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};y.prototype.writeBigInt64LE=function(e,t=0){return Vr(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};y.prototype.writeBigInt64BE=function(e,t=0){return Jr(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function $r(n,e,t,r,o,i){if(t+r>n.length)throw new RangeError("Index out of range");if(t<0)throw new RangeError("Index out of range")}function Gr(n,e,t,r,o){return e=+e,t=t>>>0,o||$r(n,e,t,4,34028234663852886e22,-34028234663852886e22),Wt(n,e,t,r,23,4),t+4}y.prototype.writeFloatLE=function(e,t,r){return Gr(this,e,t,!0,r)};y.prototype.writeFloatBE=function(e,t,r){return Gr(this,e,t,!1,r)};function Hr(n,e,t,r,o){return e=+e,t=t>>>0,o||$r(n,e,t,8,17976931348623157e292,-17976931348623157e292),Wt(n,e,t,r,52,8),t+8}y.prototype.writeDoubleLE=function(e,t,r){return Hr(this,e,t,!0,r)};y.prototype.writeDoubleBE=function(e,t,r){return Hr(this,e,t,!1,r)};y.prototype.copy=function(e,t,r,o){if(!y.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),t>=e.length&&(t=e.length),t||(t=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(t<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-t<o-r&&(o=e.length-t+r);let i=o-r;return this===e?this.copyWithin(t,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),t),i};y.prototype.fill=function(e,t,r,o){if(typeof e=="string"){if(typeof t=="string"?(o=t,t=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!y.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(t<0||this.length<t||this.length<r)throw new RangeError("Out of range index");if(r<=t)return this;t=t>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=t;i<r;++i)this[i]=e;else{let s=y.isBuffer(e)?e:y.from(e,o),c=s.length;if(c===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-t;++i)this[i+t]=s[i%c]}return this};var $e={};function rn(n,e,t){$e[n]=class extends t{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${n}]`,this.stack,delete this.name}get code(){return n}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${n}]: ${this.message}`}}}rn("ERR_BUFFER_OUT_OF_BOUNDS",function(n){return n?`${n} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);rn("ERR_INVALID_ARG_TYPE",function(n,e){return`The "${n}" argument must be of type number. Received type ${typeof e}`},TypeError);rn("ERR_OUT_OF_RANGE",function(n,e,t){let r=`The value of "${n}" is out of range.`,o=t;return Number.isInteger(t)&&Math.abs(t)>2**32?o=Pr(String(t)):typeof t=="bigint"&&(o=String(t),(t>BigInt(2)**BigInt(32)||t<-(BigInt(2)**BigInt(32)))&&(o=Pr(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Pr(n){let e="",t=n.length,r=n[0]==="-"?1:0;for(;t>=r+4;t-=3)e=`_${n.slice(t-3,t)}${e}`;return`${n.slice(0,t)}${e}`}function es(n,e,t){Ge(e,"offset"),(n[e]===void 0||n[e+t]===void 0)&&nt(e,n.length-(t+1))}function Zr(n,e,t,r,o,i){if(n>t||n<e){let s=typeof e=="bigint"?"n":"",c;throw i>3?e===0||e===BigInt(0)?c=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:c=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:c=`>= ${e}${s} and <= ${t}${s}`,new $e.ERR_OUT_OF_RANGE("value",c,n)}es(r,o,i)}function Ge(n,e){if(typeof n!="number")throw new $e.ERR_INVALID_ARG_TYPE(e,"number",n)}function nt(n,e,t){throw Math.floor(n)!==n?(Ge(n,t),new $e.ERR_OUT_OF_RANGE(t||"offset","an integer",n)):e<0?new $e.ERR_BUFFER_OUT_OF_BOUNDS:new $e.ERR_OUT_OF_RANGE(t||"offset",`>= ${t?1:0} and <= ${e}`,n)}var ts=/[^+/0-9A-Za-z-_]/g;function ns(n){if(n=n.split("=")[0],n=n.trim().replace(ts,""),n.length<2)return"";for(;n.length%4!==0;)n=n+"=";return n}function en(n,e){e=e||1/0;let t,r=n.length,o=null,i=[];for(let s=0;s<r;++s){if(t=n.charCodeAt(s),t>55295&&t<57344){if(!o){if(t>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=t;continue}if(t<56320){(e-=3)>-1&&i.push(239,191,189),o=t;continue}t=(o-55296<<10|t-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,t<128){if((e-=1)<0)break;i.push(t)}else if(t<2048){if((e-=2)<0)break;i.push(t>>6|192,t&63|128)}else if(t<65536){if((e-=3)<0)break;i.push(t>>12|224,t>>6&63|128,t&63|128)}else if(t<1114112){if((e-=4)<0)break;i.push(t>>18|240,t>>12&63|128,t>>6&63|128,t&63|128)}else throw new Error("Invalid code point")}return i}function rs(n){let e=[];for(let t=0;t<n.length;++t)e.push(n.charCodeAt(t)&255);return e}function os(n,e){let t,r,o,i=[];for(let s=0;s<n.length&&!((e-=2)<0);++s)t=n.charCodeAt(s),r=t>>8,o=t%256,i.push(o),i.push(r);return i}function Kr(n){return Or(ns(n))}function Et(n,e,t,r){let o;for(o=0;o<r&&!(o+t>=e.length||o>=n.length);++o)e[o+t]=n[o];return o}var is=function(){let n="0123456789abcdef",e=new Array(256);for(let t=0;t<16;++t){let r=t*16;for(let o=0;o<16;++o)e[r+o]=n[t]+n[o]}return e}();var Ut={};ki(Ut,{ArtMethod:()=>xt,ArtStackVisitor:()=>Fn,DVM_JNI_ENV_OFFSET_SELF:()=>go,HandleVector:()=>lt,VariableSizedHandleScope:()=>dt,backtrace:()=>Yn,deoptimizeBootImage:()=>rr,deoptimizeEverything:()=>nr,deoptimizeMethod:()=>tr,ensureClassInitialized:()=>Lc,getAndroidApiLevel:()=>ie,getAndroidVersion:()=>ut,getApi:()=>G,getArtApexVersion:()=>Gn,getArtClassSpec:()=>Zn,getArtFieldSpec:()=>Ft,getArtMethodSpec:()=>me,getArtThreadFromEnv:()=>Dt,getArtThreadSpec:()=>Ke,makeArtClassLoaderVisitor:()=>Qn,makeArtClassVisitor:()=>Wn,makeMethodMangler:()=>vl,makeObjectVisitorPredicate:()=>ir,revertGlobalPatches:()=>Xn,translateMethod:()=>Sl,withAllArtThreadsSuspended:()=>qn,withRunnableArtThread:()=>Ee});var{pageSize:on,pointerSize:ss}=Process,sn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=on/e,this.pages=[],this.free=[]}allocateSlice(e,t){let r=e.near===void 0,o=t===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(t<on){let{free:i}=this,s=i.length,c=o?null:ptr(t-1);for(let a=0;a!==s;a++){let l=i[a],d=r||this._isSliceNear(l,e),f=o||l.and(c).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let t=Memory.alloc(on,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=t.add(i*r);this.free.push(s)}return this.pages.push(t),t}_isSliceNear(e,t){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=t,s=qr(o.sub(e)),c=qr(o.sub(r));return s.compare(i)<=0&&c.compare(i)<=0}freeSlice(e){this.free.push(e)}};function qr(n){let e=ss===4?31:63,t=ptr(1).shl(e).not();return n.and(t)}function an(n){return new sn(n)}function ue(n,e){if(e!==0)throw new Error(n+" failed: "+e)}var vt={v1_0:805371904,v1_2:805372416},St={canTagObjects:1},{pointerSize:as}=Process,cs={exceptions:"propagate"};function Ne(n,e){this.handle=n,this.vm=e,this.vtable=n.readPointer()}Ne.prototype.deallocate=rt(47,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});Ne.prototype.getLoadedClasses=rt(78,"int32",["pointer","pointer","pointer"],function(n,e,t){let r=n(this.handle,e,t);ue("EnvJvmti::getLoadedClasses",r)});Ne.prototype.iterateOverInstancesOfClass=rt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(n,e,t,r,o){let i=n(this.handle,e,t,r,o);ue("EnvJvmti::iterateOverInstancesOfClass",i)});Ne.prototype.getObjectsWithTags=rt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(n,e,t,r,o,i){let s=n(this.handle,e,t,r,o,i);ue("EnvJvmti::getObjectsWithTags",s)});Ne.prototype.addCapabilities=rt(142,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});function rt(n,e,t,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((n-1)*as).readPointer(),e,t,cs));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function ke(n,e,{limit:t}){let r=n,o=null;for(let i=0;i!==t;i++){let s=Instruction.parse(r),c=e(s,o);if(c!==null)return c;r=s.next,o=s}return null}function de(n){let e=null,t=!1;return function(...r){return t||(e=n(...r),t=!0),e}}function E(n,e){this.handle=n,this.vm=e}var wt=Process.pointerSize,Oe=2,ls=28,ds=34,us=37,fs=40,ps=43,hs=46,_s=49,ms=52,gs=55,ys=58,bs=61,Es=64,vs=67,Ss=70,ws=73,Is=76,Cs=79,As=82,Ts=85,Ls=88,Ns=91,ks=114,xs=117,Ms=120,Os=123,Rs=126,js=129,Ps=132,Fs=135,Ds=138,Us=141,Bs=95,zs=96,Vs=97,Js=98,$s=99,Gs=100,Hs=101,Zs=102,Ks=103,qs=104,Ws=105,Qs=106,Ys=107,Xs=108,ea=109,ta=110,na=111,ra=112,oa=145,ia=146,sa=147,aa=148,ca=149,la=150,da=151,ua=152,fa=153,pa=154,ha=155,_a=156,ma=157,ga=158,ya=159,ba=160,Ea=161,va=162,Sa={pointer:ds,uint8:us,int8:fs,uint16:ps,int16:hs,int32:_s,int64:ms,float:gs,double:ys,void:bs},wa={pointer:Es,uint8:vs,int8:Ss,uint16:ws,int16:Is,int32:Cs,int64:As,float:Ts,double:Ls,void:Ns},Ia={pointer:ks,uint8:xs,int8:Ms,uint16:Os,int16:Rs,int32:js,int64:Ps,float:Fs,double:Ds,void:Us},Ca={pointer:Bs,uint8:zs,int8:Vs,uint16:Js,int16:$s,int32:Gs,int64:Hs,float:Zs,double:Ks},Aa={pointer:qs,uint8:Ws,int8:Qs,uint16:Ys,int16:Xs,int32:ea,int64:ta,float:na,double:ra},Ta={pointer:oa,uint8:ia,int8:sa,uint16:aa,int16:ca,int32:la,int64:da,float:ua,double:fa},La={pointer:pa,uint8:ha,int8:_a,uint16:ma,int16:ga,int32:ya,int64:ba,float:Ea,double:va},Qr={exceptions:"propagate"},cn=null,bn=[];E.dispose=function(n){bn.forEach(n.deleteGlobalRef,n),bn=[]};function Fe(n){return bn.push(n),n}function It(n){return cn===null&&(cn=n.handle.readPointer()),cn}function x(n,e,t,r){let o=null;return function(){o===null&&(o=new NativeFunction(It(this).add(n*wt).readPointer(),e,t,Qr));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=x(4,"int32",["pointer"],function(n){return n(this.handle)});E.prototype.findClass=x(6,"pointer",["pointer","pointer"],function(n,e){let t=n(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),t});E.prototype.throwIfExceptionPending=function(){let n=this.exceptionOccurred();if(n.isNull())return;this.exceptionClear();let e=this.newGlobalRef(n);this.deleteLocalRef(n);let t=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(t);this.deleteLocalRef(t);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Na(this.vm,e)),o};function Na(n,e){return function(){n.perform(t=>{t.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=x(7,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.fromReflectedField=x(8,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.toReflectedMethod=x(9,"pointer",["pointer","pointer","pointer","uint8"],function(n,e,t,r){return n(this.handle,e,t,r)});E.prototype.getSuperclass=x(10,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.isAssignableFrom=x(11,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});E.prototype.toReflectedField=x(12,"pointer",["pointer","pointer","pointer","uint8"],function(n,e,t,r){return n(this.handle,e,t,r)});E.prototype.throw=x(13,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.exceptionOccurred=x(15,"pointer",["pointer"],function(n){return n(this.handle)});E.prototype.exceptionDescribe=x(16,"void",["pointer"],function(n){n(this.handle)});E.prototype.exceptionClear=x(17,"void",["pointer"],function(n){n(this.handle)});E.prototype.pushLocalFrame=x(19,"int32",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.popLocalFrame=x(20,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.newGlobalRef=x(21,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.deleteGlobalRef=x(22,"void",["pointer","pointer"],function(n,e){n(this.handle,e)});E.prototype.deleteLocalRef=x(23,"void",["pointer","pointer"],function(n,e){n(this.handle,e)});E.prototype.isSameObject=x(24,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});E.prototype.newLocalRef=x(25,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.allocObject=x(27,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.getObjectClass=x(31,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.isInstanceOf=x(32,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});E.prototype.getMethodId=x(33,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});E.prototype.getFieldId=x(94,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});E.prototype.getIntField=x(100,"int32",["pointer","pointer","pointer"],function(n,e,t){return n(this.handle,e,t)});E.prototype.getStaticMethodId=x(113,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=x(144,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=x(150,"int32",["pointer","pointer","pointer"],function(n,e,t){return n(this.handle,e,t)});E.prototype.getStringLength=x(164,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.getStringChars=x(165,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.releaseStringChars=x(166,"void",["pointer","pointer","pointer"],function(n,e,t){n(this.handle,e,t)});E.prototype.newStringUtf=x(167,"pointer",["pointer","pointer"],function(n,e){let t=Memory.allocUtf8String(e);return n(this.handle,t)});E.prototype.getStringUtfChars=x(169,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=x(170,"void",["pointer","pointer","pointer"],function(n,e,t){n(this.handle,e,t)});E.prototype.getArrayLength=x(171,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.newObjectArray=x(172,"pointer",["pointer","int32","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,t,r)});E.prototype.getObjectArrayElement=x(173,"pointer",["pointer","pointer","int32"],function(n,e,t){return n(this.handle,e,t)});E.prototype.setObjectArrayElement=x(174,"void",["pointer","pointer","int32","pointer"],function(n,e,t,r){n(this.handle,e,t,r)});E.prototype.newBooleanArray=x(175,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newByteArray=x(176,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newCharArray=x(177,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newShortArray=x(178,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newIntArray=x(179,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newLongArray=x(180,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newFloatArray=x(181,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.newDoubleArray=x(182,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});E.prototype.getBooleanArrayElements=x(183,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getByteArrayElements=x(184,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getCharArrayElements=x(185,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getShortArrayElements=x(186,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getIntArrayElements=x(187,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getLongArrayElements=x(188,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getFloatArrayElements=x(189,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=x(190,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=x(191,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseByteArrayElements=x(192,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseCharArrayElements=x(193,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseShortArrayElements=x(194,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseIntArrayElements=x(195,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseLongArrayElements=x(196,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseFloatArrayElements=x(197,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.releaseDoubleArrayElements=x(198,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,Oe)});E.prototype.getByteArrayRegion=x(200,"void",["pointer","pointer","int","int","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setBooleanArrayRegion=x(207,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setByteArrayRegion=x(208,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setCharArrayRegion=x(209,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setShortArrayRegion=x(210,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setIntArrayRegion=x(211,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setLongArrayRegion=x(212,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setFloatArrayRegion=x(213,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.setDoubleArrayRegion=x(214,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});E.prototype.registerNatives=x(215,"int32",["pointer","pointer","pointer","int32"],function(n,e,t,r){return n(this.handle,e,t,r)});E.prototype.monitorEnter=x(217,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.monitorExit=x(218,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.getDirectBufferAddress=x(230,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});E.prototype.getObjectRefType=x(232,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});var Wr=new Map;function Ct(n,e,t,r){return vn(this,"p",xa,n,e,t,r)}function En(n,e,t,r){return vn(this,"v",Ma,n,e,t,r)}function ka(n,e,t,r){return vn(this,"n",Oa,n,e,t,r)}function vn(n,e,t,r,o,i,s){if(s!==void 0)return t(n,r,o,i,s);let c=[r,e,o].concat(i).join("|"),a=Wr.get(c);return a===void 0&&(a=t(n,r,o,i,Qr),Wr.set(c,a)),a}function xa(n,e,t,r,o){return new NativeFunction(It(n).add(e*wt).readPointer(),t,["pointer","pointer","pointer"].concat(r),o)}function Ma(n,e,t,r,o){return new NativeFunction(It(n).add(e*wt).readPointer(),t,["pointer","pointer","pointer","..."].concat(r),o)}function Oa(n,e,t,r,o){return new NativeFunction(It(n).add(e*wt).readPointer(),t,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(n,e){return En.call(this,ls,"pointer",n,e)};E.prototype.vaMethod=function(n,e,t){let r=Sa[n];if(r===void 0)throw new Error("Unsupported type: "+n);return En.call(this,r,n,e,t)};E.prototype.nonvirtualVaMethod=function(n,e,t){let r=wa[n];if(r===void 0)throw new Error("Unsupported type: "+n);return ka.call(this,r,n,e,t)};E.prototype.staticVaMethod=function(n,e,t){let r=Ia[n];if(r===void 0)throw new Error("Unsupported type: "+n);return En.call(this,r,n,e,t)};E.prototype.getField=function(n){let e=Ca[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Ct.call(this,e,n,[])};E.prototype.getStaticField=function(n){let e=Ta[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Ct.call(this,e,n,[])};E.prototype.setField=function(n){let e=Aa[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Ct.call(this,e,"void",[n])};E.prototype.setStaticField=function(n){let e=La[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Ct.call(this,e,"void",[n])};var ln=null;E.prototype.javaLangClass=function(){if(ln===null){let n=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,n);ln={handle:Fe(this.newGlobalRef(n)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(n)}}return ln};var dn=null;E.prototype.javaLangObject=function(){if(dn===null){let n=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,n);dn={handle:Fe(this.newGlobalRef(n)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(n)}}return dn};var un=null;E.prototype.javaLangReflectConstructor=function(){if(un===null){let n=this.findClass("java/lang/reflect/Constructor");try{un={getGenericParameterTypes:this.getMethodId(n,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return un};var fn=null;E.prototype.javaLangReflectMethod=function(){if(fn===null){let n=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,n);fn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(n)}}return fn};var pn=null;E.prototype.javaLangReflectField=function(){if(pn===null){let n=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,n);pn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(n)}}return pn};var hn=null;E.prototype.javaLangReflectTypeVariable=function(){if(hn===null){let n=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,n);hn={handle:Fe(this.newGlobalRef(n)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(n)}}return hn};var _n=null;E.prototype.javaLangReflectWildcardType=function(){if(_n===null){let n=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,n);_n={handle:Fe(this.newGlobalRef(n)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return _n};var mn=null;E.prototype.javaLangReflectGenericArrayType=function(){if(mn===null){let n=this.findClass("java/lang/reflect/GenericArrayType");try{mn={handle:Fe(this.newGlobalRef(n)),getGenericComponentType:this.getMethodId(n,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return mn};var gn=null;E.prototype.javaLangReflectParameterizedType=function(){if(gn===null){let n=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,n);gn={handle:Fe(this.newGlobalRef(n)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return gn};var yn=null;E.prototype.javaLangString=function(){if(yn===null){let n=this.findClass("java/lang/String");try{yn={handle:Fe(this.newGlobalRef(n))}}finally{this.deleteLocalRef(n)}}return yn};E.prototype.getClassName=function(n){let e=this.vaMethod("pointer",[])(this.handle,n,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(n){let e=this.getObjectClass(n);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(n){let e=this.vaMethod("pointer",[])(this.handle,n,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(n){if(this.getArrayLength(n)>0){let t=this.getObjectArrayElement(n,0);try{return this.getTypeName(t)}finally{this.deleteLocalRef(t)}}else return"java.lang.Object"};E.prototype.getTypeName=function(n,e){let t=this.vaMethod("pointer",[]);if(this.isInstanceOf(n,this.javaLangClass().handle))return this.getClassName(n);if(this.isInstanceOf(n,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(n);if(this.isInstanceOf(n,this.javaLangReflectParameterizedType().handle)){let r=t(this.handle,n,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(n)+">"),o}else return this.isInstanceOf(n,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(n,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(n){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(n,this.javaLangClass().handle))return this.getClassName(n);if(this.isInstanceOf(n,this.javaLangReflectGenericArrayType().handle)){let t=e(this.handle,n,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(t)+";"}finally{this.deleteLocalRef(t)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(n){let e=this.getStringChars(n);if(e.isNull())throw new Error("Unable to access string");try{let t=this.getStringLength(n);return e.readUtf16String(t)}finally{this.releaseStringChars(n,e)}};var Yr=65542,He=Process.pointerSize,Sn=Process.getCurrentThreadId(),De=new Map,ot=new Map;function Ce(n){let e=n.vm,t=null,r=null,o=null;function i(){let c=e.readPointer(),a={exceptions:"propagate"};t=new NativeFunction(c.add(4*He).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(c.add(5*He).readPointer(),"int32",["pointer"],a),o=new NativeFunction(c.add(6*He).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(c){let a=Process.getCurrentThreadId(),l=s(a);if(l!==null)return c(l);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),De.set(a,!0)),this.link(a,d);try{return c(d)}finally{let p=a===Sn;if(p||this.unlink(a),!f&&!p){let u=De.get(a);De.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let c=Memory.alloc(He);return ue("VM::AttachCurrentThread",t(e,c,NULL)),new E(c.readPointer(),this)},this.detachCurrentThread=function(){ue("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let c=Process.getCurrentThreadId();De.has(c)&&De.set(c,!1)},this.getEnv=function(){let c=s(Process.getCurrentThreadId());if(c!==null)return c;let a=Memory.alloc(He),l=o(e,a,Yr);if(l===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ue("VM::GetEnv",l),new E(a.readPointer(),this)},this.tryGetEnv=function(){let c=s(Process.getCurrentThreadId());return c!==null?c:this._tryGetEnv()},this._tryGetEnv=function(){let c=this.tryGetEnvHandle(Yr);return c===null?null:new E(c,this)},this.tryGetEnvHandle=function(c){let a=Memory.alloc(He);return o(e,a,c)!==0?null:a.readPointer()},this.makeHandleDestructor=function(c){return()=>{this.perform(a=>{a.deleteGlobalRef(c)})}},this.link=function(c,a){let l=ot.get(c);l===void 0?ot.set(c,[a,1]):l[1]++},this.unlink=function(c){let a=ot.get(c);a[1]===1?ot.delete(c):a[1]--};function s(c){let a=ot.get(c);return a===void 0?null:a[0]}i.call(this)}Ce.dispose=function(n){De.get(Sn)===!0&&(De.delete(Sn),n.detachCurrentThread())};var Ra=4,I=Process.pointerSize,{readU32:ja,readPointer:Pa,writeU32:Fa,writePointer:Da}=NativePointer.prototype,Ua=1,Ba=8,za=16,Nt=256,Va=524288,Ja=2097152,mo=1073741824,$a=524288,Ga=134217728,Xr=1048576,Ha=2097152,Za=268435456,Ka=268435456,qa=0,On=3,Rn=5,$n=ptr(1).not(),Wa=2147467263,Qa=4294963200,Pt=17*I,Ya=18*I,go=12,Xa=112,ec=116,tc=0,In=56,eo=4,nc=8,rc=10,oc=12,ic=14,sc=28,ac=36,cc=0,lc=1,dc=2,uc=3,fc=4,pc=5,hc=6,_c=7,to=2147483648,mc=28,ct=3*I,gc=3*I,yc=1,bc=1,yo=de(kc),Ec=de(Jc),me=de(Gc),Ke=de(Hc),vc=de(Zc),Sc=de(nl),ut=de(Qc),bo=de(Yc),ie=de(Xc),Gn=de(el),wc=de(sl),Ic=Process.arch==="ia32"?Hl:Gl,Q={exceptions:"propagate"},it={},Cn=null,An=null,Eo=null,ae=null,Hn=[],kt=new Map,vo=[],Tn=null,no=0,ro=!1,oo=!1,st=null,Cc=[],Ln=null,At=null;function G(){return Cn===null&&(Cn=Ac()),Cn}function Ac(){let n=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(n.length===0)return null;let e=n[0],t=e.name.indexOf("art")!==-1?"art":"dalvik",r=t==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:t,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ie()>=26?_=Ic(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],Q),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,b){return _(h,b)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],Q);this["art::ThreadList::SuspendAll"]=function(h,m,b){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],Q);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],Q);this["art::gc::Heap::GetInstances"]=function(h,m,b,w,A){_(h,m,b,0,w,A)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Lt(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=il(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Lt(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Lt(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Lt(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],Q)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],Q);this["art::mirror::Object::Clone"]=function(h,m){let b=NULL;return _(h,m,b)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],Q);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],Q);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:c={},optionals:a=new Set}=i,l=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],Q):a.has(u)||l.push(u)}for(let[u,_]of Object.entries(c)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||l.push(u)}if(l.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+l.join(", "));let d=Memory.alloc(I),f=Memory.alloc(Ra);if(ue("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ie(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(I).readPointer();o.artRuntime=h;let m=yo(o),b=m.offset,w=b.instrumentation;o.artInstrumentation=w!==null?h.add(w):null,Gn()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(b.heap).readPointer(),o.artThreadList=h.add(b.threadList).readPointer();let L=h.add(b.classLinker).readPointer(),N=$c(h,m).offset,j=L.add(N.quickResolutionTrampoline).readPointer(),O=L.add(N.quickImtConflictTrampoline).readPointer(),M=L.add(N.quickGenericJniTrampoline).readPointer(),g=L.add(N.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:L,quickResolutionTrampoline:j,quickImtConflictTrampoline:O,quickGenericJniTrampoline:M,quickToInterpreterBridgeTrampoline:g};let v=new Ce(o);o.artQuickGenericJniTrampoline=Nn(M,v),o.artQuickToInterpreterBridge=Nn(g,v),o.artQuickResolutionTrampoline=Nn(j,v),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Ul(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Bl(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ae=ll(o,v),$l(o);let C=null;Object.defineProperty(o,"jvmti",{get(){return C===null&&(C=[Tc(v,this.artRuntime)]),C[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],Q),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],Q),Eo=r?Bn:zn,o}function Tc(n,e){let t=null;return n.perform(()=>{let r=G().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(I);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let c=vt.v1_2|1073741824,a=n.tryGetEnvHandle(c);if(a===null)return;t=new Ne(a,n);let l=Memory.alloc(8);l.writeU64(St.canTagObjects),t.addCapabilities(l)!==0&&(t=null)}),t}function Lc(n,e){G().flavor==="art"&&n.getClassName(e)}function Nc(n){return{offset:I===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function kc(n){let e=n.vm,t=n.artRuntime,r=I===4?200:384,o=r+100*I,i=ie(),s=bo(),{isApiLevel34OrApexEquivalent:c}=n,a=null;for(let d=r;d!==o;d+=I)if(t.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||c?(p=[d-4*I],u=d-I):i>=30||s==="R"?(p=[d-3*I,d-4*I],u=d-I):i>=29?p=[d-2*I]:i>=27?p=[d-ct-3*I]:p=[d-ct-2*I];for(let _ of p){let h=_-I,m=h-I,b;c?b=m-9*I:i>=24?b=m-8*I:i>=23?b=m-7*I:b=m-4*I;let w={offset:{heap:b,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(So(t,w)!==null){a=w;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let l=Gn()>=36e7;return a.offset.instrumentation=l?Pc(n):Mc(n),a.offset.jniIdsIndirection=Bc(n),a}var xc={ia32:io,x64:io,arm:Oc,arm64:Rc};function Mc(n){let e=n["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:ke(e,xc[Process.arch],{limit:30})}function io(n){if(n.mnemonic!=="lea")return null;let e=n.operands[1].value.disp;return e<256||e>1024?null:e}function Oc(n){if(n.mnemonic!=="add.w")return null;let e=n.operands;if(e.length!==3)return null;let t=e[2];return t.type!=="imm"?null:t.value}function Rc(n){if(n.mnemonic!=="add")return null;let e=n.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let t=e[2];if(t.type!=="imm")return null;let r=t.value.valueOf();return r<256||r>1024?null:r}var jc={ia32:so,x64:so,arm:Fc,arm64:Dc};function Pc(n){let e=n["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:ke(e,jc[Process.arch],{limit:30})}function so(n){if(n.mnemonic!=="mov")return null;let e=n.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Fc(n){return null}function Dc(n){if(n.mnemonic!=="ldr")return null;let e=n.operands;if(e[0].value==="x0")return null;let t=e[1].value;if(t.base!=="x0")return null;let r=t.disp;return r<256||r>1024?null:r}var Uc={ia32:ao,x64:ao,arm:zc,arm64:Vc};function Bc(n){let e=n.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let t=ke(e,Uc[Process.arch],{limit:20});if(t===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return t}function ao(n){return n.mnemonic==="cmp"?n.operands[0].value.disp:null}function zc(n){return n.mnemonic==="ldr.w"?n.operands[1].value.disp:null}function Vc(n,e){if(e===null)return null;let{mnemonic:t}=n,{mnemonic:r}=e;return t==="cmp"&&r==="ldr"||t==="bl"&&r==="str"?e.operands[1].value.disp:null}function Jc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${I}-${ie()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function $c(n,e){let t=So(n,e);if(t===null)throw new Error("Unable to determine ClassLinker field offsets");return t}function So(n,e){if(An!==null)return An;let{classLinker:t,internTable:r}=e.offset,o=n.add(t).readPointer(),i=n.add(r).readPointer(),s=I===4?100:200,c=s+100*I,a=ie(),l=null;for(let d=s;d!==c;d+=I)if(o.add(d).readPointer().equals(i)){let p;a>=30||bo()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*I,_;a>=23?_=u-2*I:_=u-3*I,l={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-I,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+I}};break}return l!==null&&(An=l),l}function Zn(n){let t=null;return n.perform(r=>{let o=Ft(n),i=me(n),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},c={artArrayLengthSize:I,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,_)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},l=(p,u,_,h)=>{try{let m=a(p,u,h.artArrayLengthSize);if(m===null)return!1;let b=Math.min(m.length,h.artArrayMax);for(let w=0;w!==b;w++)if(m.data.add(w*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Ee(n,r,M=>{p=G()["art::JavaVMExt::DecodeGlobal"](n,M,f)});let u=uo(r.getFieldId(f,"name","Ljava/lang/String;")),_=uo(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,m=-1;for(let M=0;M!==256;M+=4)h===-1&&l(p,M,_,s)&&(h=M),m===-1&&l(p,M,u,s)&&(m=M);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let b=m!==h?h:0,w=m,A=-1,L=er(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let M=0;M!==256;M+=4)A===-1&&l(p,M,L,c)&&(A=M);if(A===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let N=-1,O=a(p,A,c.artArrayLengthSize).length;for(let M=A;M!==256;M+=4)if(p.add(M).readU16()===O){N=M;break}if(N===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");t={offset:{ifields:w,methods:A,sfields:b,copiedMethodsOffset:N}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),t}function Gc(n){let e=G(),t;return n.perform(r=>{let o=r.findClass("android/os/Process"),i=er(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),c=s.base,a=c.add(s.size),l=ie(),d=l<=21?8:I,f=Ua|Ba|za|Nt,p=~(mo|Za|Ha)>>>0,u=null,_=null,h=2;for(let w=0;w!==64&&h!==0;w+=4){let A=i.add(w);if(u===null){let L=A.readPointer();L.compare(c)>=0&&L.compare(a)<0&&(u=w,h--)}_===null&&(A.readU32()&p)===f&&(_=w,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;t={size:l<=21?m+32:m+I,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(t.offset.interpreterCode=u-d)}),t}function Ft(n){let e=ie();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Hc(n){let e=ie(),t;return n.perform(r=>{let o=Dt(r),i=r.handle,s=null,c=null,a=null,l=null,d=null,f=null;for(let p=144;p!==256;p+=I)if(o.add(p).readPointer().equals(i)){c=p-6*I,d=p-4*I,f=p+2*I,e<=22&&(c-=I,s=c-I-9*8-3*4,a=p+6*I,d-=I,f-=I),l=p+9*I,e<=22&&(l+=2*I+4,I===8&&(l+=4)),e>=23&&(l+=I);break}if(l===null)throw new Error("Unable to determine ArtThread field offsets");t={offset:{isExceptionReportedToInstrumentation:s,exception:c,throwLocation:a,topHandleScope:l,managedStack:d,self:f}}}),t}function Zc(){return ie()>=23?{offset:{topQuickFrame:0,link:I}}:{offset:{topQuickFrame:2*I,link:0}}}var Kc={ia32:co,x64:co,arm:qc,arm64:Wc};function Nn(n,e){let t;return e.perform(r=>{let o=Dt(r),i=Kc[Process.arch],s=Instruction.parse(n),c=i(s);c!==null?t=o.add(c).readPointer():t=n}),t}function co(n){return n.mnemonic==="jmp"?n.operands[0].value.disp:null}function qc(n){return n.mnemonic==="ldr.w"?n.operands[1].value.disp:null}function Wc(n){return n.mnemonic==="ldr"?n.operands[1].value.disp:null}function Dt(n){return n.handle.add(I).readPointer()}function Qc(){return Kn("ro.build.version.release")}function Yc(){return Kn("ro.build.version.codename")}function Xc(){return parseInt(Kn("ro.build.version.sdk"),10)}function el(){try{let n=File.readAllText("/proc/self/mountinfo"),e=null,t=new Map;for(let o of n.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let c=i[10];s.includes("@")?t.set(c,s.split("@")[1]):e=c}let r=t.get(e);return r!==void 0?parseInt(r):lo()}catch{return lo()}}function lo(){return ie()*1e7}var kn=null,tl=92;function Kn(n){kn===null&&(kn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],Q));let e=Memory.alloc(tl);return kn(Memory.allocUtf8String(n),e),e.readUtf8String()}function Ee(n,e,t){let r=Sc(n,e),o=Dt(e).toString();if(it[o]=t,r(e.handle),it[o]!==void 0)throw delete it[o],new Error("Unable to perform state transition; please file a bug")}function nl(n,e){let t=new NativeCallback(rl,"void",["pointer"]);return Co(n,e,t)}function rl(n){let e=n.toString(),t=it[e];delete it[e],t(n)}function qn(n){let e=G(),t=e.artThreadList;e["art::ThreadList::SuspendAll"](t,Memory.allocUtf8String("frida"),!1?1:0);try{n()}finally{e["art::ThreadList::ResumeAll"](t)}}var jn=class{constructor(e){let t=Memory.alloc(4*I),r=t.add(I);t.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*I).writePointer(o),this.handle=t,this._onVisit=o}};function Wn(n){return G()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new jn(n):new NativeCallback(t=>n(t)===!0?1:0,"bool",["pointer","pointer"])}var Pn=class{constructor(e){let t=Memory.alloc(4*I),r=t.add(I);t.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*I).writePointer(o),this.handle=t,this._onVisit=o}};function Qn(n){return new Pn(n)}var ol={"include-inlined-frames":0,"skip-inlined-frames":1},Fn=class{constructor(e,t,r,o=0,i=!0){let s=G(),c=512,a=3*I,l=Memory.alloc(c+a);s["art::StackVisitor::StackVisitor"](l,e,t,ol[r],o,i?1:0);let d=l.add(c);l.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*I).writePointer(f),this.handle=l,this._onVisitFrame=f;let p=l.add(I===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(I),this._curQuickFramePc=p.add(2*I),this._curOatQuickMethodHeader=p.add(3*I),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){G()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new xt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Rt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},xt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let t=new Rt;return G()["art::ArtMethod::PrettyMethod"](t,this.handle,e?1:0),t.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function il(n){return function(e){let t=Memory.alloc(12);return wc(n)(t,e),{frameSizeInBytes:t.readU32(),coreSpillMask:t.add(4).readU32(),fpSpillMask:t.add(8).readU32()}}}function sl(n){let e=NULL;switch(Process.arch){case"ia32":e=Ze(32,t=>{t.putMovRegRegOffsetPtr("ecx","esp",4),t.putMovRegRegOffsetPtr("edx","esp",8),t.putCallAddressWithArguments(n,["ecx","edx"]),t.putMovRegReg("esp","ebp"),t.putPopReg("ebp"),t.putRet()});break;case"x64":e=Ze(32,t=>{t.putPushReg("rdi"),t.putCallAddressWithArguments(n,["rsi"]),t.putPopReg("rdi"),t.putMovRegPtrReg("rdi","rax"),t.putMovRegOffsetPtrReg("rdi",8,"edx"),t.putRet()});break;case"arm":e=Ze(16,t=>{t.putCallAddressWithArguments(n,["r0","r1"]),t.putPopRegs(["r0","lr"]),t.putMovRegReg("pc","lr")});break;case"arm64":e=Ze(64,t=>{t.putPushRegReg("x0","lr"),t.putCallAddressWithArguments(n,["x1"]),t.putPopRegReg("x2","lr"),t.putStrRegRegOffset("x0","x2",0),t.putStrRegRegOffset("w1","x2",8),t.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],Q)}var al={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Dn={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function Ze(n,e){Tn===null&&(Tn=Memory.alloc(Process.pageSize));let t=Tn.add(no),r=Process.arch,o=Dn[r];return Memory.patchCode(t,n,i=>{let s=new o(i,{pc:t});if(e(s),s.flush(),s.offset>n)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${n}`)}),no+=n,r==="arm"?t.or(1):t}function cl(n,e){dl(e),_l(e)}function ll(n,e){let t=Ke(e).offset,r=vc().offset,o=`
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
  managed_stack = thread + ${t.managedStack};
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
`,i=8,s=I,c=I,a=I,d=Memory.alloc(i+s+c+a),f=d.add(i),p=f.add(s),u=p.add(c),_=n.find(I===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function dl(n){oo||(oo=!0,ul(n),fl(),pl(),hl())}function ul(n){let e=G();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Ot(r);o.activate(n),vo.push(o)})}function fl(){let n=G(),e=ie(),{isApiLevel34OrApexEquivalent:t}=n,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!t)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(t)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=n.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ae.hooks.Interpreter.doCall)}function pl(){let n=G(),t=n.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(t===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=n,i=me(n.vm).offset.quickCode;Interceptor.attach(t,{onLeave(){ae.replacedMethods.synchronize(i,r,o)}})}function hl(){let n=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=G(),t=e.module;for(let[r,o]of n){let i=t.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:c,artQuickToInterpreterBridge:a}=e,l=me(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ae.replacedMethods.synchronize(l,c,a)});return}}function _l(n){if(ro)return;if(ro=!0,!gl()){let{getOatQuickMethodHeaderImpl:i}=ae;if(i===null)return;try{Interceptor.replace(i,ae.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ie(),t=null,r=G();e>28?t=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(t=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),t!==null&&Interceptor.attach(t,ae.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ae.hooks.Gc.runFlip)}var ml={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:xn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:xn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:xn}],instrument:bl},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Mn},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Mn},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Mn}],instrument:El}};function xn({address:n,size:e}){let t=Instruction.parse(n.or(1)),[r,o]=t.operands,i=o.value.base,s=r.value,c=Instruction.parse(t.next.add(2)),a=ptr(c.operands[0].value),l=c.address.add(c.size),d,f;return c.mnemonic==="beq"?(d=l,f=a):(d=a,f=l),ke(d.or(1),p,{limit:3});function p(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function Mn({address:n,size:e}){let[t,r]=Instruction.parse(n).operands,o=r.value.base,i="x"+t.value.substring(1),s=Instruction.parse(n.add(8)),c=ptr(s.operands[0].value),a=n.add(12),l,d;return s.mnemonic==="b.eq"?(l=a,d=c):(l=c,d=a),ke(l,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:_}=p.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:c,whenRegularMethod:l,whenRuntimeMethod:d}}:null}}function gl(){if(ie()<31)return!1;let n=ml[Process.arch];if(n===void 0)return!1;let e=n.signatures.map(({pattern:r,offset:o=0,validateMatch:i=yl})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),t=[];for(let{base:r,size:o}of G().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:c}of e){let a=Memory.scanSync(r,o,i).map(({address:l,size:d})=>({address:l.sub(s),size:d+s})).filter(l=>{let d=c(l);return d===null?!1:(l.validationResult=d,!0)});t.push(...a)}return t.length===0?!1:(t.forEach(n.instrument),!0)}function yl(){return{}}var Mt=class{constructor(e,t,r){this.address=e,this.size=t,this.originalCode=e.readByteArray(t),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function bl({address:n,size:e,validationResult:t}){let{methodReg:r,target:o}=t,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,c=>{let a=new ThumbWriter(c,{pc:i}),l=new ThumbRelocator(n,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(ae.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let u=l.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne();s<10;){let _=l.readOne();if(_===0){s=10;break}s=_}l.writeAll(),a.putBranchAddress(n.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Hn.push(new Mt(n,s,i)),Memory.patchCode(n,s,c=>{let a=new ThumbWriter(c,{pc:n});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function El({address:n,size:e,validationResult:t}){let{methodReg:r,scratchReg:o,target:i}=t,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,c=>{let a=new Arm64Writer(c,{pc:s}),l=new Arm64Relocator(n,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let _=0;_!==f;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ae.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=f-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let p=l.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Hn.push(new Mt(n,e,s)),Memory.patchCode(n,e,c=>{let a=new Arm64Writer(c,{pc:n});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function vl(n){return new Eo(n)}function Sl(n){return ae.replacedMethods.translate(n)}function Yn(n,e={}){let{limit:t=16}=e,r=n.getEnv();return st===null&&(st=wl(n,r)),st.backtrace(r,t)}function wl(n,e){let t=G(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:t["art::Thread::GetLongJumpContext"]??t["art::Context::Create"],art_stack_visitor_init:t["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:t["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:t["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:t["art::StackVisitor::DescribeLocation"],translate_method:ae.replacedMethods.translate,translate_location:t["art::Monitor::TranslateLocation"],get_class_location:t["art::mirror::Class::GetLocation"],cxx_delete:t.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],Q),s=new NativeFunction(o._destroy,"void",["pointer"],Q),c={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],c),l=new NativeFunction(o._get_frames,"pointer",["pointer"],c),d=Co(n,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let _=i(p,u),h=new Un(_);return Script.bindWeak(h,f.bind(null,_)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(l(p).readUtf8String()),o}var Un=class{constructor(e){this.handle=e}get id(){return st.getId(this.handle)}get frames(){return st.getFrames(this.handle)}};function Xn(){kt.forEach(n=>{n.vtablePtr.writePointer(n.vtable),n.vtableCountPtr.writeS32(n.vtableCount)}),kt.clear();for(let n of vo.splice(0))n.deactivate();for(let n of Hn.splice(0))n.revert()}function er(n){return wo(n,"art::jni::JniIdManager::DecodeMethodId")}function uo(n){return wo(n,"art::jni::JniIdManager::DecodeFieldId")}function wo(n,e){let t=G(),r=yo(t).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=t.artRuntime;if(s.add(i).readInt()!==qa){let a=s.add(o).readPointer();return t[e](a,n)}}return n}var Il={ia32:Cl,x64:Al,arm:Tl,arm64:Ll};function Cl(n,e,t,r,o){let i=Ke(o).offset,s=me(o).offset,c;return Memory.patchCode(n,128,a=>{let l=new X86Writer(a,{pc:n}),d=new X86Relocator(e,l),f=[15,174,4,36],p=[15,174,12,36];l.putPushax(),l.putMovRegReg("ebp","esp"),l.putAndRegU32("esp",4294967280),l.putSubRegImm("esp",512),l.putBytes(f),l.putMovRegFsU32Ptr("ebx",i.self),l.putCallAddressWithAlignedArguments(ae.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),l.putTestRegReg("eax","eax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("ebp",7*4,"eax"),l.putLabel("restore_registers"),l.putBytes(p),l.putMovRegReg("esp","ebp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<t&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("eax",s.quickCode),l.flush()}),c}function Al(n,e,t,r,o){let i=Ke(o).offset,s=me(o).offset,c;return Memory.patchCode(n,256,a=>{let l=new X86Writer(a,{pc:n}),d=new X86Relocator(e,l),f=[15,174,4,36],p=[15,174,12,36];l.putPushax(),l.putMovRegReg("rbp","rsp"),l.putAndRegU32("rsp",4294967280),l.putSubRegImm("rsp",512),l.putBytes(f),l.putMovRegGsU32Ptr("rbx",i.self),l.putCallAddressWithAlignedArguments(ae.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),l.putTestRegReg("rax","rax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("rbp",8*8,"rax"),l.putLabel("restore_registers"),l.putBytes(p),l.putMovRegReg("rsp","rbp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<t&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("rdi",s.quickCode),l.flush()}),c}function Tl(n,e,t,r,o){let i=me(o).offset,s=e.and($n),c;return Memory.patchCode(n,128,a=>{let l=new ThumbWriter(a,{pc:n}),d=new ThumbRelocator(s,l),f=[45,237,16,10],p=[189,236,16,10];l.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),l.putBytes(f),l.putSubRegRegImm("sp","sp",8),l.putStrRegRegOffset("r0","sp",0),l.putCallAddressWithArguments(ae.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),l.putCmpRegImm("r0",0),l.putBCondLabel("eq","restore_registers"),l.putStrRegRegOffset("r0","sp",0),l.putLabel("restore_registers"),l.putLdrRegRegOffset("r0","sp",0),l.putAddRegRegImm("sp","sp",8),l.putBytes(p),l.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),l.putBCondLabel("ne","invoke_replacement");do c=d.readOne();while(c<t&&!d.eoi);d.writeAll(),d.eoi||l.putLdrRegAddress("pc",e.add(c)),l.putLabel("invoke_replacement"),l.putLdrRegRegOffset("pc","r0",i.quickCode),l.flush()}),c}function Ll(n,e,t,{availableScratchRegs:r},o){let i=me(o).offset,s;return Memory.patchCode(n,256,c=>{let a=new Arm64Writer(c,{pc:n}),l=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ae.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=l.readOne();while(s<t&&!l.eoi);if(l.writeAll(),!l.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Nl={ia32:fo,x64:fo,arm:kl,arm64:xl};function fo(n,e,t){Memory.patchCode(n,16,r=>{let o=new X86Writer(r,{pc:n});o.putJmpAddress(e),o.flush()})}function kl(n,e,t){let r=n.and($n);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function xl(n,e,t){Memory.patchCode(n,16,r=>{let o=new Arm64Writer(r,{pc:n});t===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Ml={ia32:5,x64:16,arm:8,arm64:16},Ot=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and($n):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,t){let r=Dn[Process.arch],o=al[Process.arch],{quickCodeAddress:i}=this,s=new r(i),c=new o(i,s),a;if(Process.arch==="arm64"){let l=new Set(["x16","x17"]);do{let d=c.readOne(),f=new Set(l),{read:p,written:u}=c.input.regsAccessed;for(let _ of[p,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,f.delete(m)}if(f.size===0)break;a=d,l=f}while(a<e&&!c.eoi);t.availableScratchRegs=l}else do a=c.readOne();while(a<e&&!c.eoi);return a>=e}_allocateTrampoline(){At===null&&(At=an(I===4?128:256));let e=Ml[Process.arch],t,r,o=1,i={};if(I===4||this._canRelocateCode(e,i))t=e,r={};else{let s;Process.arch==="x64"?(t=5,s=Wa):Process.arch==="arm64"&&(t=8,s=Qa,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=t,this.trampoline=At.allocateSlice(r,o),i}_destroyTrampoline(){At.freeSlice(this.trampoline)}activate(e){let t=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Il[Process.arch],c=s(r,o,i,t,e);this.overwrittenPrologueLength=c,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,c);let a=Nl[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:t}=this,r=Dn[Process.arch];Memory.patchCode(e,t,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(t)),i.flush()}),this._destroyTrampoline()}};function Ol(n){let e=G(),{module:t,artClassLinker:r}=e;return n.equals(r.quickGenericJniTrampoline)||n.equals(r.quickToInterpreterBridgeTrampoline)||n.equals(r.quickResolutionTrampoline)||n.equals(r.quickImtConflictTrampoline)||n.compare(t.base)>=0&&n.compare(t.base.add(t.size))<0}var Bn=class{constructor(e){let t=er(e);this.methodId=t,this.originalMethod=null,this.hookedMethodId=t,this.replacementMethodId=null,this.interceptor=null}replace(e,t,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:c}=i;this.originalMethod=po(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Ka)!==0&&Rl()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*I).readPointer(),this.originalMethod=po(this.hookedMethodId,o)}let{hookedMethodId:l}=this,d=Pl(l,o);this.replacementMethodId=d,Tt(d,{jniCode:e,accessFlags:(a&~(Ja|Va|Xr)|Nt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=mo|Ga|Xr;(a&Nt)===0&&(f|=$a),Tt(l,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(c!==null&&p.equals(c)&&Tt(l,{quickCode:i.artQuickToInterpreterBridge},o),!Ol(p)){let u=new Ot(p);u.activate(o),this.interceptor=u}ae.replacedMethods.set(l,d),cl(l,o)}revert(e){let{hookedMethodId:t,interceptor:r}=this;Tt(t,this.originalMethod,e),ae.replacedMethods.delete(t),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,t,r,o){return this.hookedMethodId}};function Rl(){return ie()<28}function po(n,e){let r=me(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let c=n.add(s),a=i==="accessFlags"?ja:Pa;return o[i]=a.call(c),o},{})}function Tt(n,e,t){let o=me(t).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let c=n.add(s);(i==="accessFlags"?Fa:Da).call(c,e[i])})}var zn=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,t,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,In);let c=r.reduce((p,u)=>p+u.size,0);t&&c++;let a=(s.add(eo).readU32()|Nt)>>>0,l=c,d=0,f=c;s.add(eo).writeU32(a),s.add(rc).writeU16(l),s.add(oc).writeU16(d),s.add(ic).writeU16(f),s.add(ac).writeU32(jl(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,In)}resolveTarget(e,t,r,o){let i=r.handle.add(go).readPointer(),s;if(t)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let c;t?c=s.add(tc).readPointer():c=s;let a=c.toString(16),l=kt.get(a);if(l===void 0){let p=c.add(ec),u=c.add(Xa),_=p.readPointer(),h=u.readS32(),m=h*I,b=Memory.alloc(2*m);Memory.copy(b,_,m),p.writePointer(b),l={classObject:c,vtablePtr:p,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:b,shadowVtableCount:h,targetMethods:new Map},kt.set(a,l)}let d=this.methodId.toString(16),f=l.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,In);let p=l.shadowVtableCount++;l.shadowVtable.add(p*I).writePointer(f),f.add(nc).writeU16(p),l.vtableCountPtr.writeS32(l.shadowVtableCount),l.targetMethods.set(d,f)}return f}};function jl(n){if(Process.arch!=="ia32")return to;let e=n.add(sc).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return to;let t;switch(e[0]){case"V":t=cc;break;case"F":t=lc;break;case"D":t=dc;break;case"J":t=uc;break;case"Z":case"B":t=_c;break;case"C":t=hc;break;case"S":t=pc;break;default:t=fc;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return t<<mc|r}function Pl(n,e){let t=G();if(ie()<23){let r=t["art::Thread::CurrentFromGdb"]();return t["art::mirror::Object::Clone"](n,r)}return Memory.dup(n,me(e).size)}function tr(n,e,t){Io(n,e,Rn,t)}function nr(n,e){Io(n,e,On)}function rr(n,e){let t=G();if(ie()<26)throw new Error("This API is only available on Android >= 8.0");Ee(n,e,r=>{t["art::Runtime::DeoptimizeBootImage"](t.artRuntime)})}function Io(n,e,t,r){let o=G();if(ie()<24)throw new Error("This API is only available on Android >= 7.0");Ee(n,e,i=>{if(ie()<30){if(!o.isJdwpStarted()){let c=Fl(o);Cc.push(c)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+I);switch(s.writeU32(t),t){case On:break;case Rn:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let c=o["art::Instrumentation::EnableDeoptimization"];switch(c!==void 0&&(s.add(Ec().offset.deoptimizationEnabled).readU8()||c(s)),t){case On:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Rn:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Vn=class{constructor(){let e=Process.getModuleByName("libart.so"),t=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=ho(),i=ho();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(t,function(c){let a=c[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(c){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),t=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await t.writeAll(r),await e.readAll(r.length)}catch{}}};function Fl(n){let e=new Vn;n["art::Dbg::SetJdwpAllowed"](1);let t=Dl();n["art::Dbg::ConfigureJdwp"](t);let r=n["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):n["art::Dbg::StartJdwp"](),e}function Dl(){let n=ie()<28?2:3,e=0,t=n,r=!0,o=!1,i=e,s=8+ct+2,c=Memory.alloc(s);return c.writeU32(t).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(ct).writeU16(i),c}function ho(){Ln===null&&(Ln=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let n=Memory.alloc(8);if(Ln(yc,bc,0,n)===-1)throw new Error("Unable to create socketpair for JDWP");return[n.readS32(),n.add(4).readS32()]}function Ul(n){let e=Nc().offset,t=n.vm.add(e.globalsLock),r=n.vm.add(e.globals),o=n["art::IndirectReferenceTable::Add"],i=n["art::ReaderWriterMutex::ExclusiveLock"],s=n["art::ReaderWriterMutex::ExclusiveUnlock"],c=0;return function(a,l,d){i(t,l);try{return o(r,c,d)}finally{s(t,l)}}}function Bl(n){let e=n["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(t,r,o){return e(r,o)}}var zl={ia32:_o,x64:_o,arm:Vl,arm64:Jl};function Co(n,e,t){let r=G(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Pt).readPointer();let c,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?c=a:c=o.add(Ya).readPointer();let l=zl[Process.arch];if(l===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=Ke(n).offset,p=f.exception,u=new Set,_=f.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+I),u.add(h+2*I));let m=65536,b=Memory.alloc(m);return Memory.patchCode(b,m,w=>{d=l(w,b,i,c,p,u,t)}),d._code=b,d._callback=t,d}function _o(n,e,t,r,o,i,s){let c={},a=new Set,l=[t];for(;l.length>0;){let h=l.shift();if(Object.values(c).some(({begin:N,end:j})=>h.compare(N)>=0&&h.compare(j)<0))continue;let b=h.toString(),w={begin:h},A=null,L=!1;do{if(h.equals(r)){L=!0;break}let N=Instruction.parse(h);A=N;let j=c[N.address.toString()];if(j!==void 0){delete c[j.begin.toString()],c[b]=j,j.begin=w.begin,w=null;break}let O=null;switch(N.mnemonic){case"jmp":O=ptr(N.operands[0].value),L=!0;break;case"je":case"jg":case"jle":case"jne":case"js":O=ptr(N.operands[0].value);break;case"ret":L=!0;break}O!==null&&(a.add(O.toString()),l.push(O),l.sort((M,g)=>M.compare(g))),h=N.next}while(!L);w!==null&&(w.end=A.address.add(A.size),c[b]=w)}let d=Object.keys(c).map(h=>c[h]);d.sort((h,m)=>h.begin.compare(m.begin));let f=c[t.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(n,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),b=new X86Relocator(h.begin,p),w;for(;(w=b.readOne())!==0;){let A=b.input,{mnemonic:L}=A,N=A.address.toString();a.has(N)&&p.putLabel(N);let j=!0;switch(L){case"jmp":p.putJmpNearLabel(he(A.operands[0])),j=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(L,he(A.operands[0]),"no-hint"),j=!1;break;case"mov":{let[O,M]=A.operands;if(O.type==="mem"&&M.type==="imm"){let g=O.value,v=g.disp;if(v===o&&M.value.valueOf()===0){if(_=g.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),I===4)p.putAndRegU32("esp",4294967280);else{let C=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(C,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",C)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,j=!1}else i.has(v)&&g.base===_&&(j=!1)}break}case"call":{let O=A.operands[0];O.type==="mem"&&O.value.disp===Pt&&(I===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,j=!1);break}}if(j?b.writeAll():b.skipOne(),w===m)break}b.dispose()}),p.dispose(),u||or(),new NativeFunction(e,"void",["pointer"],Q)}function Vl(n,e,t,r,o,i,s){let c={},a=new Set,l=ptr(1).not(),d=[t];for(;d.length>0;){let b=d.shift();if(Object.values(c).some(({begin:v,end:C})=>b.compare(v)>=0&&b.compare(C)<0))continue;let A=b.and(l),L=A.toString(),N=b.and(1),j={begin:A},O=null,M=!1,g=0;do{if(b.equals(r)){M=!0;break}let v=Instruction.parse(b),{mnemonic:C}=v;O=v;let R=b.and(l).toString(),D=c[R];if(D!==void 0){delete c[D.begin.toString()],c[L]=D,D.begin=j.begin,j=null;break}let U=g===0,F=null;switch(C){case"b":F=ptr(v.operands[0].value),M=U;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":F=ptr(v.operands[0].value);break;case"cbz":case"cbnz":F=ptr(v.operands[1].value);break;case"pop.w":U&&(M=v.operands.filter(B=>B.value==="pc").length===1);break}switch(C){case"it":g=1;break;case"itt":g=2;break;case"ittt":g=3;break;case"itttt":g=4;break;default:g>0&&g--;break}F!==null&&(a.add(F.toString()),d.push(F.or(N)),d.sort((B,ne)=>B.compare(ne))),b=v.next}while(!M);j!==null&&(j.end=O.address.add(O.size),c[L]=j)}let f=Object.keys(c).map(b=>c[b]);f.sort((b,w)=>b.begin.compare(w.begin));let p=c[t.and(l).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(n,{pc:e}),_=!1,h=null,m=null;return f.forEach(b=>{let w=new ThumbRelocator(b.begin,u),A=b.begin,L=b.end,N=0;do{if(w.readOne()===0)throw new Error("Unexpected end of block");let O=w.input;A=O.address,N=O.size;let{mnemonic:M}=O,g=A.toString();a.has(g)&&u.putLabel(g);let v=!0;switch(M){case"b":u.putBLabel(he(O.operands[0])),v=!1;break;case"beq.w":u.putBCondLabelWide("eq",he(O.operands[0])),v=!1;break;case"bne.w":u.putBCondLabelWide("ne",he(O.operands[0])),v=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(M.substr(1),he(O.operands[0])),v=!1;break;case"cbz":{let C=O.operands;u.putCbzRegLabel(C[0].value,he(C[1])),v=!1;break}case"cbnz":{let C=O.operands;u.putCbnzRegLabel(C[0].value,he(C[1])),v=!1;break}case"str":case"str.w":{let C=O.operands[1].value,S=C.disp;if(S===o){h=C.base;let R=h!=="r4"?"r4":"r5",D=["r0","r1","r2","r3",R,"r9","r12","lr"];u.putPushRegs(D),u.putMrsRegReg(R,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",R),u.putPopRegs(D),_=!0,v=!1}else i.has(S)&&C.base===h&&(v=!1);break}case"ldr":{let[C,S]=O.operands;if(S.type==="mem"){let R=S.value;R.base[0]==="r"&&R.disp===Pt&&(m=C.value)}break}case"blx":O.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,v=!1);break}v?w.writeAll():w.skipOne()}while(!A.add(N).equals(L));w.dispose()}),u.dispose(),_||or(),new NativeFunction(e.or(1),"void",["pointer"],Q)}function Jl(n,e,t,r,o,i,s){let c={},a=new Set,l=[t];for(;l.length>0;){let b=l.shift();if(Object.values(c).some(({begin:O,end:M})=>b.compare(O)>=0&&b.compare(M)<0))continue;let A=b.toString(),L={begin:b},N=null,j=!1;do{if(b.equals(r)){j=!0;break}let O;try{O=Instruction.parse(b)}catch(v){if(b.readU32()===0){j=!0;break}else throw v}N=O;let M=c[O.address.toString()];if(M!==void 0){delete c[M.begin.toString()],c[A]=M,M.begin=L.begin,L=null;break}let g=null;switch(O.mnemonic){case"b":g=ptr(O.operands[0].value),j=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":g=ptr(O.operands[0].value);break;case"cbz":case"cbnz":g=ptr(O.operands[1].value);break;case"tbz":case"tbnz":g=ptr(O.operands[2].value);break;case"ret":j=!0;break}g!==null&&(a.add(g.toString()),l.push(g),l.sort((v,C)=>v.compare(C))),b=O.next}while(!j);L!==null&&(L.end=N.address.add(N.size),c[A]=L)}let d=Object.keys(c).map(b=>c[b]);d.sort((b,w)=>b.begin.compare(w.begin));let f=c[t.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(n,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(b=>{let w=b.end.sub(b.begin).toInt32(),A=new Arm64Relocator(b.begin,p),L;for(;(L=A.readOne())!==0;){let N=A.input,{mnemonic:j}=N,O=N.address.toString();a.has(O)&&p.putLabel(O);let M=!0;switch(j){case"b":p.putBLabel(he(N.operands[0])),M=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(j.substr(2),he(N.operands[0])),M=!1;break;case"cbz":{let g=N.operands;p.putCbzRegLabel(g[0].value,he(g[1])),M=!1;break}case"cbnz":{let g=N.operands;p.putCbnzRegLabel(g[0].value,he(g[1])),M=!1;break}case"tbz":{let g=N.operands;p.putTbzRegImmLabel(g[0].value,g[1].value.valueOf(),he(g[2])),M=!1;break}case"tbnz":{let g=N.operands;p.putTbnzRegImmLabel(g[0].value,g[1].value.valueOf(),he(g[2])),M=!1;break}case"str":{let g=N.operands,v=g[0].value,C=g[1].value,S=C.disp;v==="xzr"&&S===o?(h=C.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),_=!0,M=!1):i.has(S)&&C.base===h&&(M=!1);break}case"ldr":{let g=N.operands,v=g[1].value;v.base[0]==="x"&&v.disp===Pt&&(m=g[0].value);break}case"blr":N.operands[0].value===m&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,M=!1);break}if(M?A.writeAll():A.skipOne(),L===w)break}A.dispose()}),p.dispose(),_||or(),new NativeFunction(e,"void",["pointer"],Q)}function or(){throw new Error("Unable to parse ART internals; please file a bug")}function $l(n){let e=n["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ae.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function he(n){return ptr(n.value).toString()}function Gl(n,e){return new NativeFunction(n,"pointer",e,Q)}function Hl(n,e){let t=new NativeFunction(n,"void",["pointer"].concat(e),Q);return function(){let r=Memory.alloc(I);return t(r,...arguments),r.readPointer()}}function Lt(n,e){let{arch:t}=Process;switch(t){case"ia32":case"arm64":{let r;t==="ia32"?r=Ze(64,s=>{let c=1+e.length,a=c*4;s.putSubRegImm("esp",a);for(let l=0;l!==c;l++){let d=l*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(n),s.putAddRegImm("esp",a-4),s.putRet()}):r=Ze(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((c,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",n),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),Q),i=function(...s){o(...s)};return i.handle=r,i.impl=n,i}default:{let r=new NativeFunction(n,"void",["pointer"].concat(e),Q);return r.impl=n,r}}}var Rt=class{constructor(){this.handle=Memory.alloc(ct)}dispose(){let[e,t]=this._getData();t||G().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,t=(e.readU8()&1)===0;return[t?e.add(1):e.add(2*I).readPointer(),t]}},Jn=class{$delete(){this.dispose(),G().$delete(this)}constructor(e,t){this.handle=e,this._begin=e,this._end=e.add(I),this._storage=e.add(2*I),this._elementSize=t}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){G().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},lt=class n extends Jn{static $new(){let e=new n(G().$new(gc));return e.init(),e}constructor(e){super(e,I)}get handles(){let e=[],t=this.begin,r=this.end;for(;!t.equals(r);)e.push(t.readPointer()),t=t.add(I);return e}},Zl=0,Ao=I,To=Ao+4,Kl=-1,jt=class n{$delete(){this.dispose(),G().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Zl),this._numberOfReferences=e.add(Ao)}init(e,t){this.link=e,this.numberOfReferences=t}dispose(){}get link(){return new n(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Lo=Yl(To),No=Lo+I,ql=No+I,dt=class n extends jt{static $new(e,t){let r=new n(G().$new(ql));return r.init(e,t),r}constructor(e){super(e),this._self=e.add(Lo),this._currentScope=e.add(No);let o=(64-I-4-4)/4;this._scopeLayout=at.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,t){let r=e.add(Ke(t).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Kl),this.self=e,this.currentScope=at.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let t=e.link;e.$delete(),this.currentScope=t}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new at(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},at=class n extends jt{static $new(e){let t=new n(G().$new(e.size),e);return t.init(),t}constructor(e,t){super(e);let{offset:r}=t;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=t}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let t=this.pos,r=this._refsStorage.add(t*4);return r.writeS32(e.toInt32()),this.pos=t+1,r}static layoutForCapacity(e){let t=To,r=t+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:t,pos:r}}}},Wl={arm:function(n,e){let t=Process.pageSize,r=Memory.alloc(t);Memory.protect(r,t,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,c=s+4,a=c+4;return Memory.patchCode(r,a,function(l){i.forEach((d,f)=>{l.add(f*2).writeU16(d)}),l.add(s).writeS32(n),l.add(c).writePointer(o)}),r.or(1)},arm64:function(n,e){let t=Process.pageSize,r=Memory.alloc(t);Memory.protect(r,t,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,c=s+4,a=c+8;return Memory.patchCode(r,a,function(l){i.forEach((d,f)=>{l.add(f*4).writeU32(d)}),l.add(s).writeS32(n),l.add(c).writePointer(o)}),r}};function ir(n,e){return(Wl[Process.arch]||Ql)(n,e)}function Ql(n,e){return new NativeCallback(t=>{t.readS32()===n&&e(t)},"void",["pointer","pointer"])}function Yl(n){let e=n%I;return e!==0?n+I-e:n}var Xl=4,{pointerSize:$}=Process,ed=256,td=65536,nd=131072,rd=33554432,od=67108864,id=134217728,Ue={exceptions:"propagate"},Oo=de(yd),sd=de(Ed),ad=de(_d),sr=null,ar=!1,Bt=new Map,ft=new Map;function Ae(){return sr===null&&(sr=cd()),sr}function cd(){let n=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(n.length===0)return null;let e=n[0],t={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let l=new NativeFunction(a,"void",["pointer"],Ue);this["Method::clear_code"]=function(d){l(d)}},_ZN6Method10clear_codeEb:function(a){let l=new NativeFunction(a,"void",["pointer","int"],Ue),d=0;this["Method::clear_code"]=function(f){l(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer"],Ue);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){l(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ue);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){l(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ue)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let l=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=l.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=l.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let b=d[h];typeof b=="function"?b.call(t,m.address):t[b[0]]=new NativeFunction(m.address,b[1],b[2],Ue)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let m=_[h];m!==void 0?f[h].call(t,m.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc($),s=Memory.alloc(Xl);if(ue("JNI_GetCreatedJavaVMs",t.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;t.vm=i.readPointer();let c=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[l,d,f]]of Object.entries(c)){let p=Module.findGlobalExportByName(l);if(p===null&&(p=DebugSymbol.fromName(l).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${l}'`);t[a]=new NativeFunction(p,d,f,Ue)}return t.jvmti=ld(t),t["JavaThread::thread_from_jni_environment"]===void 0&&(t["JavaThread::thread_from_jni_environment"]=ud(t)),t}function ld(n){let e=new Ce(n),t;return e.perform(()=>{let r=e.tryGetEnvHandle(vt.v1_0);if(r===null)throw new Error("JVMTI not available");t=new Ne(r,e);let o=Memory.alloc(8);o.writeU64(St.canTagObjects);let i=t.addCapabilities(o);ue("getEnvJvmti::AddCapabilities",i)}),t}var dd={x64:fd};function ud(n){let e=null,t=dd[Process.arch];if(t!==void 0){let o=new Ce(n).perform(i=>i.handle.readPointer().add(6*$).readPointer());e=ke(o,t,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function fd(n){if(n.mnemonic!=="lea")return null;let{base:e,disp:t}=n.operands[1].value;return e==="rdi"&&t<0?t:null}function Ro(n,e){}var cr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,t,r,o,i){let{key:s}=this,c=ft.get(s);c!==void 0&&(ft.delete(s),this.method=c.method,this.originalMethod=c.originalMethod,this.newMethod=c.newMethod,this.resolved=c.resolved),this.impl=e,Bt.set(s,this),ko(o)}revert(e){let{key:t}=this;Bt.delete(t),ft.set(t,this),ko(e)}resolveTarget(e,t,r,o){let{resolved:i,originalMethod:s,methodId:c}=this;if(i!==null)return i;if(s===null)return c;s.oldMethod.vtableIndexPtr.writeS32(-2);let l=Memory.alloc($);return l.writePointer(this.method),this.resolved=l,l}};function ko(n){ar||(ar=!0,Script.nextTick(pd,n))}function pd(n){let e=new Map(Bt),t=new Map(ft);Bt.clear(),ft.clear(),ar=!1,n.perform(r=>{let o=Ae(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;jo(()=>{e.forEach(c=>{let{method:a,originalMethod:l,impl:d,methodId:f,newMethod:p}=c;l===null?(c.originalMethod=Fo(a),c.newMethod=md(a,d,i),xo(c.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),t.forEach(c=>{let{originalMethod:a,methodId:l,newMethod:d}=c;if(a!==null){gd(a);let f=a.oldMethod;f.oldMethod=d,xo(f,l,i),s=!0}})}),s&&hd(r.handle)})}function hd(n){let{fractions:e,shouldSweep:t,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:c}=Ae();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),l=a+2;for(;l>a;)e.writeS32(1),c(n,NULL,50),i()||jo(()=>{Thread.sleep(.05)}),t.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function jo(n,e,t){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:c,epilogueOffset:a}=ad(),l=Memory.dup(o,i),d=Memory.alloc($*25);d.writePointer(l);let f=new NativeCallback(n,"void",["pointer"]);l.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),l.add(c).writePointer(p));let u=null;t!==void 0&&(u=new NativeCallback(t,"void",["pointer"]),l.add(a).writePointer(u)),r(d)}function _d(){let{vtableRedefineClasses:n,redefineClassesDoIt:e,redefineClassesDoItPrologue:t,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:c,"VMThread::execute":a}=Ae(),l=n.add(2*$),d=15*$,f=Memory.dup(l,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=$){let b=f.add(m),w=b.readPointer();o!==void 0&&w.equals(o)||s!==void 0&&w.equals(s)||c!==void 0&&w.equals(c)?b.writePointer(p):w.equals(e)?u=m:w.equals(t)?(_=m,b.writePointer(i)):w.equals(r)&&(h=m,b.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function Po(n){return new cr(n)}function xo(n,e,t){let{method:r,oldMethod:o}=n,i=Ae();n.methodsArray.add(n.methodIndex*$).writePointer(r),n.vtableIndex>=0&&n.vtable.add(n.vtableIndex*$).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|td|nd)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=n;_.isNull()||s(_)}let c=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];c!==void 0?(c(NULL,n.instanceKlass),a()):a(NULL,n.instanceKlass,t);let l=Memory.alloc(1);l.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](n.cache,n.instanceKlass,l);let d=Memory.alloc(3*$),f=Memory.alloc($);f.writePointer(i.doKlass),d.writePointer(f),d.add($).writePointer(t),d.add(2*$).writePointer(t),i.redefineClass!==void 0&&i.redefineClass.writePointer(n.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(l);else{let{memberNames:_}=n;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,n.instanceKlass,l)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function md(n,e,t){let r=Ae(),o=Fo(n);o.constPtr.writePointer(o.const);let i=(o.accessFlags|ed|rd|od|id)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,t),r.version>=17){let s=Memory.alloc(2*$);s.writePointer(o.method),s.add($).writePointer(t),r["Method::link_method"](o.method,s,t)}return o}function Fo(n){let e=Oo(),t=n.add(e.method.constMethodOffset).readPointer(),r=t.add(e.constMethod.sizeOffset).readS32()*$,o=Memory.alloc(r+e.method.size);Memory.copy(o,t,r);let i=o.add(r);Memory.copy(i,n,e.method.size);let s=Mo(i,o,r),c=Mo(n,t,r);return s.oldMethod=c,s}function Mo(n,e,t){let r=Ae(),o=Oo(),i=n.add(o.method.constMethodOffset),s=n.add(o.method.methodDataOffset),c=n.add(o.method.methodCountersOffset),a=n.add(o.method.accessFlagsOffset),l=a.readU32(),d=o.getAdapterPointer(n,e),f=n.add(o.method.i2iEntryOffset),p=n.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),b=sd(),w=h.add(b.methodsOffset).readPointer(),A=w.readS32(),L=w.add($),N=e.add(o.constMethod.methodIdnumOffset).readU16(),j=n.add(o.method.vtableIndexOffset),O=j.readS32(),M=h.add(b.vtableOffset),g=h.add(b.oopMapCacheOffset).readPointer(),v=r.version>=10?h.add(b.memberNamesOffset).readPointer():NULL;return{method:n,methodSize:o.method.size,const:e,constSize:t,constPtr:i,dataPtr:s,countersPtr:c,stackmapPtr:_,instanceKlass:h,methodsArray:L,methodsCount:A,methodIndex:N,vtableIndex:O,vtableIndexPtr:j,vtable:M,accessFlags:l,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:v,cache:m,oopMapCache:g}}function gd(n){let{oldMethod:e}=n;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function yd(){let n=Ae(),{version:e}=n,t;e>=17?t="method:early":e>=9&&e<=16?t="const-method":t="method:late";let o=n["Method::size"](1)*$,i=$,s=2*$,c=3*$,a=4*$,l=t==="method:early"?$:0,d=a+l,f=d+4,p=f+4+8,u=p+$,_=l!==0?a:u,h=o-2*$,m=o-$,b=8,w=b+$,A=w+$,L=t==="const-method"?$:0,N=A+L,j=N+14,O=2*$,M=3*$;return{getAdapterPointer:L!==0?function(v,C){return C.add(A)}:function(v,C){return v.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:c,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:b,stackmapDataOffset:w,sizeOffset:N,methodIdnumOffset:j},constantPool:{cacheOffset:O,instanceKlassOffset:M}}}var bd={x64:vd};function Ed(){let{version:n,createNewDefaultVtableIndices:e}=Ae(),t=bd[Process.arch];if(t===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=ke(e,t,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=n>=10&&n<=11||n>=15?17:18,i=r-7*$,s=r-17*$,c=r-o*$;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:c}}function vd(n){if(n.mnemonic!=="mov")return null;let e=n.operands[0];if(e.type!=="mem")return null;let{value:t}=e;if(t.scale!==1)return null;let{disp:r}=t;return r<256?null:r+16}var Do=G;try{ut()}catch{Do=Ae}var pt=Do;var Sd=`#include <json-glib/json-glib.h>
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
`,wd=/(.+)!([^/]+)\/?([isu]+)?/,ve=null,Bo=null,Be=class n{static build(e,t){return Uo(t),Bo(e,t,r=>new n(ve.new(e,r,t)))}static enumerateMethods(e,t,r){Uo(r);let o=e.match(wd);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),c=!1,a=!1,l=!1,d=o[3];d!==void 0&&(c=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,l=d.indexOf("u")!==-1);let f;if(t.jvmti!==null){let p=ve.enumerateMethodsJvm(i,s,qe(c),qe(a),qe(l),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{ve.dealloc(p)}}else Ee(r.vm,r,p=>{let u=ve.enumerateMethodsArt(i,s,qe(c),qe(a),qe(l));try{let _=t["art::JavaVMExt::AddGlobalRef"],{vm:h}=t;f=JSON.parse(u.readUtf8String()).map(m=>{let b=m.loader;return m.loader=b!==0?_(h,p,ptr(b)):null,m})}finally{ve.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return ve.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return ve.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=ve.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{ve.dealloc(e)}}};function Uo(n){ve===null&&(ve=Id(n),Bo=Cd(ve,n.vm))}function Id(n){let e=pt(),{jvmti:t=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,c=10*4+5*r,a=o+i+s+c,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=n.javaLangClass(),h=n.javaLangReflectMethod(),m=n.javaLangReflectField(),b=p;[t!==null?t:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(O=>{b=b.writePointer(O).add(r)});let w=p.add(s),{vm:A}=n;if(e.flavor==="art"){let O;if(t!==null)O=[0,0,0,0];else{let C=Zn(A).offset;O=[C.ifields,C.methods,C.sfields,C.copiedMethodsOffset]}let M=me(A),g=Ft(A),v=w;[1,...O,M.size,M.offset.accessFlags,g.size,g.offset.accessFlags,4294967295].forEach(C=>{v=v.writeUInt(C).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((C,S)=>{C===void 0&&(C=NULL),v=v.writePointer(C).add(r)})}let L=new CModule(Sd,{lock:d,models:f,java_api:p,art_api:w}),N={exceptions:"propagate"},j={exceptions:"propagate",scheduling:"exclusive"};return{handle:L,new:new NativeFunction(L.model_new,"pointer",["pointer","pointer","pointer"],N),has:new NativeFunction(L.model_has,"bool",["pointer","pointer"],j),find:new NativeFunction(L.model_find,"pointer",["pointer","pointer"],j),list:new NativeFunction(L.model_list,"pointer",["pointer"],j),enumerateMethodsArt:new NativeFunction(L.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],N),enumerateMethodsJvm:new NativeFunction(L.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],N),dealloc:new NativeFunction(L.dealloc,"void",["pointer"],j)}}function Cd(n,e){let t=pt();if(t.flavor!=="art")return Ad;let r=t["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let c;return Ee(e,i,a=>{let l=r(e,a,o);c=s(l)}),c}}function Ad(n,e,t){return t(NULL)}function qe(n){return n?1:0}var ht=class{constructor(e,t){this.items=new Map,this.capacity=e,this.destroy=t}dispose(e){let{items:t,destroy:r}=this;t.forEach(o=>{r(o,e)}),t.clear()}get(e){let{items:t}=this,r=t.get(e);return r!==void 0&&(t.delete(e),t.set(e,r)),r}set(e,t,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,c=o.get(s);o.delete(s),this.destroy(c,r)}o.set(e,t)}};var _t=1,ur=256,zo=65536,Td=305419896,Vo=32,Jo=12,$o=8,Go=8,Ho=4,Zo=4,Ko=12,Ld=0,Nd=1,kd=2,xd=3,Md=4,Od=5,Rd=6,jd=4096,Pd=4097,Fd=4099,Dd=8192,Ud=8193,Bd=8194,zd=8195,Vd=8196,Jd=8198,$d=24,Gd=28,Hd=2,Zd=24,qo=y.from([3,0,7,14,0]),lr="Ldalvik/annotation/Throws;",Kd=y.from([0]);function qd(n){let e=new fr,t=Object.assign({},n);return e.addClass(t),e.build()}var fr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Yd(this.classes),{classes:t,interfaces:r,fields:o,methods:i,protos:s,parameters:c,annotationDirectories:a,annotationSets:l,throwsAnnotations:d,types:f,strings:p}=e,u=0,_=0,h=8,m=12,b=20,w=112;u+=w;let A=u,L=p.length*Zo;u+=L;let N=u,j=f.length*Ho;u+=j;let O=u,M=s.length*Jo;u+=M;let g=u,v=o.length*$o;u+=v;let C=u,S=i.length*Go;u+=S;let R=u,D=t.length*Vo;u+=D;let U=u,F=l.map(k=>{let P=u;return k.offset=P,u+=4+k.items.length*4,P}),B=t.reduce((k,P)=>(P.classData.constructorMethods.forEach(K=>{let[,W,q]=K;(W&ur)===0&&q>=0&&(K.push(u),k.push({offset:u,superConstructor:q}),u+=Zd)}),k),[]);a.forEach(k=>{k.offset=u,u+=16+k.methods.length*8});let ne=r.map(k=>{u=dr(u,4);let P=u;return k.offset=P,u+=4+2*k.types.length,P}),te=c.map(k=>{u=dr(u,4);let P=u;return k.offset=P,u+=4+2*k.types.length,P}),J=[],ee=p.map(k=>{let P=u,V=y.from(ge(k.length)),K=y.from(k,"utf8"),W=y.concat([V,K,Kd]);return J.push(W),u+=W.length,P}),re=B.map(k=>{let P=u;return u+=qo.length,P}),z=d.map(k=>{let P=Qd(k);return k.offset=u,u+=P.length,P}),se=t.map((k,P)=>{k.classData.offset=u;let V=Wd(k);return u+=V.length,V}),we=0,Xe=0;u=dr(u,4);let Z=u,_e=r.length+c.length,Te=4+(o.length>0?1:0)+2+l.length+B.length+a.length+(_e>0?1:0)+1+re.length+d.length+t.length+1,je=4+Te*Ko;u+=je;let Me=u-U,Je=u,T=y.alloc(Je);T.write(`dex
035`),T.writeUInt32LE(Je,32),T.writeUInt32LE(w,36),T.writeUInt32LE(Td,40),T.writeUInt32LE(we,44),T.writeUInt32LE(Xe,48),T.writeUInt32LE(Z,52),T.writeUInt32LE(p.length,56),T.writeUInt32LE(A,60),T.writeUInt32LE(f.length,64),T.writeUInt32LE(N,68),T.writeUInt32LE(s.length,72),T.writeUInt32LE(O,76),T.writeUInt32LE(o.length,80),T.writeUInt32LE(o.length>0?g:0,84),T.writeUInt32LE(i.length,88),T.writeUInt32LE(C,92),T.writeUInt32LE(t.length,96),T.writeUInt32LE(R,100),T.writeUInt32LE(Me,104),T.writeUInt32LE(U,108),ee.forEach((k,P)=>{T.writeUInt32LE(k,A+P*Zo)}),f.forEach((k,P)=>{T.writeUInt32LE(k,N+P*Ho)}),s.forEach((k,P)=>{let[V,K,W]=k,q=O+P*Jo;T.writeUInt32LE(V,q),T.writeUInt32LE(K,q+4),T.writeUInt32LE(W!==null?W.offset:0,q+8)}),o.forEach((k,P)=>{let[V,K,W]=k,q=g+P*$o;T.writeUInt16LE(V,q),T.writeUInt16LE(K,q+2),T.writeUInt32LE(W,q+4)}),i.forEach((k,P)=>{let[V,K,W]=k,q=C+P*Go;T.writeUInt16LE(V,q),T.writeUInt16LE(K,q+2),T.writeUInt32LE(W,q+4)}),t.forEach((k,P)=>{let{interfaces:V,annotationsDirectory:K}=k,W=V!==null?V.offset:0,q=K!==null?K.offset:0,et=0,ye=R+P*Vo;T.writeUInt32LE(k.index,ye),T.writeUInt32LE(k.accessFlags,ye+4),T.writeUInt32LE(k.superClassIndex,ye+8),T.writeUInt32LE(W,ye+12),T.writeUInt32LE(k.sourceFileIndex,ye+16),T.writeUInt32LE(q,ye+20),T.writeUInt32LE(k.classData.offset,ye+24),T.writeUInt32LE(et,ye+28)}),l.forEach((k,P)=>{let{items:V}=k,K=F[P];T.writeUInt32LE(V.length,K),V.forEach((W,q)=>{T.writeUInt32LE(W.offset,K+4+q*4)})}),B.forEach((k,P)=>{let{offset:V,superConstructor:K}=k,W=1,q=1,et=1,ye=0,bt=4;T.writeUInt16LE(W,V),T.writeUInt16LE(q,V+2),T.writeUInt16LE(et,V+4),T.writeUInt16LE(ye,V+6),T.writeUInt32LE(re[P],V+8),T.writeUInt32LE(bt,V+12),T.writeUInt16LE(4208,V+16),T.writeUInt16LE(K,V+18),T.writeUInt16LE(0,V+20),T.writeUInt16LE(14,V+22)}),a.forEach(k=>{let P=k.offset,V=0,K=0,W=k.methods.length,q=0;T.writeUInt32LE(V,P),T.writeUInt32LE(K,P+4),T.writeUInt32LE(W,P+8),T.writeUInt32LE(q,P+12),k.methods.forEach((et,ye)=>{let bt=P+16+ye*8,[Ti,Li]=et;T.writeUInt32LE(Ti,bt),T.writeUInt32LE(Li.offset,bt+4)})}),r.forEach((k,P)=>{let V=ne[P];T.writeUInt32LE(k.types.length,V),k.types.forEach((K,W)=>{T.writeUInt16LE(K,V+4+W*2)})}),c.forEach((k,P)=>{let V=te[P];T.writeUInt32LE(k.types.length,V),k.types.forEach((K,W)=>{T.writeUInt16LE(K,V+4+W*2)})}),J.forEach((k,P)=>{k.copy(T,ee[P])}),re.forEach(k=>{qo.copy(T,k)}),z.forEach((k,P)=>{k.copy(T,d[P].offset)}),se.forEach((k,P)=>{k.copy(T,t[P].classData.offset)}),T.writeUInt32LE(Te,Z);let le=[[Ld,1,_],[Nd,p.length,A],[kd,f.length,N],[xd,s.length,O]];o.length>0&&le.push([Md,o.length,g]),le.push([Od,i.length,C]),le.push([Rd,t.length,R]),l.forEach((k,P)=>{le.push([Fd,k.items.length,F[P]])}),B.forEach(k=>{le.push([Ud,1,k.offset])}),a.forEach(k=>{le.push([Jd,1,k.offset])}),_e>0&&le.push([Pd,_e,ne.concat(te)[0]]),le.push([Bd,p.length,ee[0]]),re.forEach(k=>{le.push([zd,1,k])}),d.forEach(k=>{le.push([Vd,1,k.offset])}),t.forEach(k=>{le.push([Dd,1,k.classData.offset])}),le.push([jd,1,Z]),le.forEach((k,P)=>{let[V,K,W]=k,q=Z+4+P*Ko;T.writeUInt16LE(V,q),T.writeUInt32LE(K,q+4),T.writeUInt32LE(W,q+8)});let Mr=new Checksum("sha1");return Mr.update(T.slice(m+b)),y.from(Mr.getDigest()).copy(T,m),T.writeUInt32LE(ou(T,m),h),T}};function Wd(n){let{instanceFields:e,constructorMethods:t,virtualMethods:r}=n.classData;return y.from([0].concat(ge(e.length)).concat(ge(t.length)).concat(ge(r.length)).concat(e.reduce((i,[s,c])=>i.concat(ge(s)).concat(ge(c)),[])).concat(t.reduce((i,[s,c,,a])=>i.concat(ge(s)).concat(ge(c)).concat(ge(a||0)),[])).concat(r.reduce((i,[s,c])=>i.concat(ge(s)).concat(ge(c)).concat([0]),[])))}function Qd(n){let{thrownTypes:e}=n;return y.from([Hd].concat(ge(n.type)).concat([1]).concat(ge(n.value)).concat([Gd,e.length]).concat(e.reduce((t,r)=>(t.push($d,r),t),[])))}function Yd(n){let e=new Set,t=new Set,r={},o=[],i=[],s={},c=new Set,a=new Set;n.forEach(S=>{let{name:R,superClass:D,sourceFileName:U}=S;e.add("this"),e.add(R),t.add(R),e.add(D),t.add(D),e.add(U),S.interfaces.forEach(F=>{e.add(F),t.add(F)}),S.fields.forEach(F=>{let[B,ne]=F;e.add(B),e.add(ne),t.add(ne),o.push([S.name,ne,B])}),S.methods.some(([F])=>F==="<init>")||(S.methods.unshift(["<init>","V",[]]),c.add(R)),S.methods.forEach(F=>{let[B,ne,te,J=[],ee]=F;e.add(B);let re=l(ne,te),z=null;if(J.length>0){let se=J.slice();se.sort(),z=se.join("|");let we=s[z];we===void 0&&(we={id:z,types:se},s[z]=we),e.add(lr),t.add(lr),J.forEach(Xe=>{e.add(Xe),t.add(Xe)}),e.add("value")}if(i.push([S.name,re,B,z,ee]),B==="<init>"){a.add(R+"|"+re);let se=D+"|"+re;c.has(R)&&!a.has(se)&&(i.push([D,re,B,null,0]),a.add(se))}})});function l(S,R){let D=[S].concat(R),U=D.join("|");if(r[U]!==void 0)return U;e.add(S),t.add(S),R.forEach(B=>{e.add(B),t.add(B)});let F=D.map(ru).join("");return e.add(F),r[U]=[U,F,S,R],U}let d=Array.from(e);d.sort();let f=d.reduce((S,R,D)=>(S[R]=D,S),{}),p=Array.from(t).map(S=>f[S]);p.sort(Wo);let u=p.reduce((S,R,D)=>(S[d[R]]=D,S),{}),_=Object.keys(r).map(S=>r[S]);_.sort(eu);let h={},m=_.map(S=>{let[,R,D,U]=S,F;if(U.length>0){let B=U.join("|");F=h[B],F===void 0&&(F={types:U.map(ne=>u[ne]),offset:-1},h[B]=F)}else F=null;return[f[R],u[D],F]}),b=_.reduce((S,R,D)=>{let[U]=R;return S[U]=D,S},{}),w=Object.keys(h).map(S=>h[S]),A=o.map(S=>{let[R,D,U]=S;return[u[R],u[D],f[U]]});A.sort(tu);let L=i.map(S=>{let[R,D,U,F,B]=S;return[u[R],b[D],f[U],F,B]});L.sort(nu);let N=Object.keys(s).map(S=>s[S]).map(S=>({id:S.id,type:u[lr],value:f.value,thrownTypes:S.types.map(R=>u[R]),offset:-1})),j=N.map(S=>({id:S.id,items:[S],offset:-1})),O=j.reduce((S,R,D)=>(S[R.id]=D,S),{}),M={},g=[],v=n.map(S=>{let R=u[S.name],D=_t,U=u[S.superClass],F,B=S.interfaces.map(Z=>u[Z]);if(B.length>0){B.sort(Wo);let Z=B.join("|");F=M[Z],F===void 0&&(F={types:B,offset:-1},M[Z]=F)}else F=null;let ne=f[S.sourceFileName],te=L.reduce((Z,_e,Te)=>{let[je,Me,Je,T,le]=_e;return je===R&&Z.push([Te,Je,T,Me,le]),Z},[]),J=null,ee=te.filter(([,,Z])=>Z!==null).map(([Z,,_e])=>[Z,j[O[_e]]]);ee.length>0&&(J={methods:ee,offset:-1},g.push(J));let re=A.reduce((Z,_e,Te)=>{let[je]=_e;return je===R&&Z.push([Te>0?1:0,_t]),Z},[]),z=f["<init>"],se=te.filter(([,Z])=>Z===z).map(([Z,,,_e])=>{if(c.has(S.name)){let Te=-1,je=L.length;for(let Me=0;Me!==je;Me++){let[Je,T,le]=L[Me];if(Je===U&&le===z&&T===_e){Te=Me;break}}return[Z,_t|zo,Te]}else return[Z,_t|zo|ur,-1]}),we=Xd(te.filter(([,Z])=>Z!==z).map(([Z,,,,_e])=>[Z,_e|_t|ur]));return{index:R,accessFlags:D,superClassIndex:U,interfaces:F,sourceFileIndex:ne,annotationsDirectory:J,classData:{instanceFields:re,constructorMethods:se,virtualMethods:we,offset:-1}}}),C=Object.keys(M).map(S=>M[S]);return{classes:v,interfaces:C,fields:A,methods:L,protos:m,parameters:w,annotationDirectories:g,annotationSets:j,throwsAnnotations:N,types:p,strings:d}}function Xd(n){let e=0;return n.map(([t,r],o)=>{let i;return o===0?i=[t,r]:i=[t-e,r],e=t,i})}function Wo(n,e){return n-e}function eu(n,e){let[,,t,r]=n,[,,o,i]=e;if(t<o)return-1;if(t>o)return 1;let s=r.join("|"),c=i.join("|");return s<c?-1:s>c?1:0}function tu(n,e){let[t,r,o]=n,[i,s,c]=e;return t!==i?t-i:o!==c?o-c:r-s}function nu(n,e){let[t,r,o]=n,[i,s,c]=e;return t!==i?t-i:o!==c?o-c:r-s}function ru(n){let e=n[0];return e==="L"||e==="["?"L":n}function ge(n){if(n<=127)return[n];let e=[],t=!1;do{let r=n&127;n>>=7,t=n!==0,t&&(r|=128),e.push(r)}while(t);return e}function dr(n,e){let t=n%e;return t===0?n:n+e-t}function ou(n,e){let t=1,r=0,o=n.length;for(let i=e;i<o;i++)t=(t+n[i])%65521,r=(r+t)%65521;return(r<<16|t)>>>0}var Qo=qd;var iu=1,pr=null,Yo=null;function Xo(n){pr=n}function hr(n,e,t){let r=We(n);return r===null&&(n.indexOf("[")===0?r=_r(n,e,t):(n[0]==="L"&&n[n.length-1]===";"&&(n=n.substring(1,n.length-1)),r=au(n,e,t))),Object.assign({className:n},r)}var ei={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(n){return typeof n=="boolean"},fromJni(n){return!!n},toJni(n){return n?1:0},read(n){return n.readU8()},write(n,e){n.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-128&&n<=127},fromJni:Se,toJni:Se,read(n){return n.readS8()},write(n,e){n.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(n){if(typeof n!="string"||n.length!==1)return!1;let e=n.charCodeAt(0);return e>=0&&e<=65535},fromJni(n){return String.fromCharCode(n)},toJni(n){return n.charCodeAt(0)},read(n){return n.readU16()},write(n,e){n.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-32768&&n<=32767},fromJni:Se,toJni:Se,read(n){return n.readS16()},write(n,e){n.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-2147483648&&n<=2147483647},fromJni:Se,toJni:Se,read(n){return n.readS32()},write(n,e){n.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(n){return typeof n=="number"||n instanceof Int64},fromJni:Se,toJni:Se,read(n){return n.readS64()},write(n,e){n.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(n){return typeof n=="number"},fromJni:Se,toJni:Se,read(n){return n.readFloat()},write(n,e){n.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(n){return typeof n=="number"},fromJni:Se,toJni:Se,read(n){return n.readDouble()},write(n,e){n.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(n){return n===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},su=new Set(Object.values(ei).map(n=>n.name));function We(n){let e=ei[n];return e!==void 0?e:null}function au(n,e,t){let r=t._types[e?1:0],o=r[n];return o!==void 0||(n==="java.lang.Object"?o=cu(t):o=lu(n,e,t),r[n]=o),o}function cu(n){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,t,r){return e.isNull()?null:n.cast(e,n.use("java.lang.Object"),r)},toJni(e,t){return e===null?NULL:typeof e=="string"?t.newStringUtf(e):e.$h}}}function lu(n,e,t){let r=null,o=null,i=null;function s(){return r===null&&(r=t.use(n).class),r}function c(l){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,l)}function a(){if(i===null){let l=s();i=t.use("java.lang.String").class.isAssignableFrom(l)}return i}return{name:ze(n),type:"pointer",size:1,defaultValue:NULL,isCompatible(l){return l===null?!0:l===void 0?!1:l.$h instanceof NativePointer?c(l):typeof l=="string"&&a()},fromJni(l,d,f){return l.isNull()?null:a()&&e?d.stringFromJni(l):t.cast(l,t.use(n),f)},toJni(l,d){return l===null?NULL:typeof l=="string"?d.newStringUtf(l):l.$h},toString(){return this.name}}}var du=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((n,[e,t])=>(n["["+e]=uu("["+e,t),n),{});function uu(n,e){let t=E.prototype,r=mu(e),o={typeName:e,newArray:t["new"+r+"Array"],setRegion:t["set"+r+"ArrayRegion"],getElements:t["get"+r+"ArrayElements"],releaseElements:t["release"+r+"ArrayElements"]};return{name:n,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return _u(i,e)},fromJni(i,s,c){return pu(i,o,s,c)},toJni(i,s){return hu(i,o,s)}}}function _r(n,e,t){let r=du[n];if(r!==void 0)return r;if(n.indexOf("[")!==0)throw new Error("Unsupported type: "+n);let o=n.substring(1),i=hr(o,e,t),s=0,c=o.length;for(;s!==c&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");su.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let l="["+a;return o="[".repeat(s)+o,{name:n.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],_=f.getArrayLength(d);for(let h=0;h!==_;h++){let m=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,f))}finally{f.deleteLocalRef(m)}}try{u.$w=t.cast(d,t.use(l),p)}catch{t.use("java.lang.reflect.Array").newInstance(t.use(o).class,0),u.$w=t.cast(d,t.use(l),p)}return u.$dispose=fu,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=t.use(o).$borrowClassHandle(f);try{let m=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let b=0;b!==u;b++){let w=i.toJni(d[b],f);try{f.setObjectArrayElement(m,b,w)}finally{i.type==="pointer"&&f.getObjectRefType(w)===iu&&f.deleteLocalRef(w)}f.throwIfExceptionPending()}return m}finally{h.unref(f)}}}}function fu(){let n=this.length;for(let e=0;e!==n;e++){let t=this[e];if(t===null)continue;let r=t.$dispose;if(r===void 0)break;r.call(t)}this.$w.$dispose()}function pu(n,e,t,r){if(n.isNull())return null;let o=We(e.typeName),i=t.getArrayLength(n);return new zt(n,e,o,i,t,r)}function hu(n,e,t){if(n===null)return NULL;let r=n.$h;if(r!==void 0)return r;let o=n.length,i=We(e.typeName),s=e.newArray.call(t,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let c=i.byteSize,a=i.write,l=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*c),l(n[f]));e.setRegion.call(t,s,0,o,d),t.throwIfExceptionPending()}return s}function _u(n,e){if(n===null)return!0;if(n instanceof zt)return n.$s.typeName===e;if(!(typeof n=="object"&&n.length!==void 0))return!1;let r=We(e);return Array.prototype.every.call(n,o=>r.isCompatible(o))}function zt(n,e,t,r,o,i=!0){if(i){let s=o.newGlobalRef(n);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=n,this.$r=null;return this.$s=e,this.$t=t,this.length=r,new Proxy(this,Yo)}Yo={has(n,e){return e in n?!0:n.tryParseIndex(e)!==null},get(n,e,t){let r=n.tryParseIndex(e);return r===null?n[e]:n.readElement(r)},set(n,e,t,r){let o=n.tryParseIndex(e);return o===null?(n[e]=t,!0):(n.writeElement(o,t),!0)},ownKeys(n){let e=[],{length:t}=n;for(let r=0;r!==t;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(n,e){return n.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(n,e)}};Object.defineProperties(zt.prototype,{$dispose:{enumerable:!0,value(){let n=this.$r;n!==null&&(this.$r=null,Script.unbindWeak(n))}},$clone:{value(n){return new zt(this.$h,this.$s,this.$t,this.length,n)}},tryParseIndex:{value(n){if(typeof n=="symbol")return null;let e=parseInt(n);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(n){return this.withElements(e=>{let t=this.$t;return t.fromJni(t.read(e.add(n*t.byteSize)))})}},writeElement:{value(n,e){let{$h:t,$s:r,$t:o}=this,i=pr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,t,n,1,s)}},withElements:{value(n){let{$h:e,$s:t}=this,r=pr.getEnv(),o=t.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return n(o)}finally{t.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:n,$t:e}=this,{byteSize:t,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let c=0;c!==n;c++){let a=r(o(i.add(c*t)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function ze(n){return"L"+n.replace(/\./g,"/")+";"}function mu(n){return n.charAt(0).toUpperCase()+n.slice(1)}function Se(n){return n}var gu=4,{ensureClassInitialized:ti,makeMethodMangler:ai}=Ut,yu=8,yr=1,gt=2,xe=3,mr=1,br=2,Vt=1,ci=2,ni=Symbol("PENDING_USE"),ri="/data/local/tmp",{getCurrentThreadId:$t,pointerSize:mt}=Process,fe={state:"empty",factories:[],loaders:null,Integer:null},H=null,Y=null,li=null,di=null,ui=null,fi=null,pi=null,oi=null,gr=null,Ye=new Map,Re=class n{static _initialize(e,t){H=e,Y=t,li=t.flavor==="art",t.flavor==="jvm"&&(ti=Ro,ai=Po)}static _disposeAll(e){fe.factories.forEach(t=>{t._dispose(e)})}static get(e){let t=Du(),r=t.factories[0];if(e===null)return r;let o=t.loaders.get(e);if(o!==null){let s=r.cast(o,t.Integer);return t.factories[s.intValue()]}let i=new n;return i.loader=e,i.cacheDir=r.cacheDir,Sr(i,e),i}constructor(){this.cacheDir=ri,this.codeCacheDir=ri+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new ht(10,Eu),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],fe.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(t=>{t.implementation=null}),this._patchedMethods.clear(),Xn(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let t=this._loader===null&&e!==null;this._loader=e,t&&fe.state==="ready"&&this===fe.factories[0]&&Sr(this,e)}use(e,t={}){let r=t.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=H.getEnv(),{_loader:s}=this,c=s!==null?Su(e,s,i):vu(e);o=this._make(e,c,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let t;for(;(t=this._classes[e])===ni;)Thread.sleep(.05);return t===void 0&&(this._classes[e]=ni),t}_setUsedClass(e,t){t!==void 0?this._classes[e]=t:delete this._classes[e]}_make(e,t,r){let o=bu(),i=Object.create(Ir.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:t},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let c=s.$borrowClassHandle(r);try{let a=c.value;ti(r,a),i.$l=Be.build(a,r)}finally{c.unref(r)}return s}retain(e){let t=H.getEnv();return e.$clone(t)}cast(e,t,r){let o=H.getEnv(),i=e.$h;i===void 0&&(i=e);let s=t.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${t.$n}' isn't possible`)}finally{s.unref(o)}let c=t.$C;return new c(i,Vt,o,r)}wrap(e,t,r){let o=t.$C,i=new o(e,Vt,r,!1);return i.$r=Script.bindWeak(i,H.makeHandleDestructor(e)),i}array(e,t){let r=H.getEnv(),o=We(e);o!==null&&(e=o.name);let i=_r("["+e,!1,this),s=i.toJni(t,r);return i.fromJni(s,r,!0)}registerClass(e){let t=H.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=t.javaLangReflectMethod(),s=t.vaMethod("pointer",[]),c=e.name,a=e.implements||[],l=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:ze(c),sourceFileName:Bu(c),superClass:ze(l.$n),interfaces:a.map(g=>ze(g.$n)),fields:d,methods:f},u=a.slice();a.forEach(g=>{Array.prototype.slice.call(g.class.getInterfaces()).forEach(v=>{let C=this.cast(v,o).getCanonicalName();u.push(this.use(C))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(g=>{let v=this._getType(_[g]);d.push([g,v.name])});let h={},m={};u.forEach(g=>{let v=g.$borrowClassHandle(t);r.push(v);let C=v.value;g.$ownMembers.filter(S=>g[S].overloads!==void 0).forEach(S=>{let R=g[S],D=R.overloads,U=D.map(F=>ii(S,F.returnType,F.argumentTypes));h[S]=[R,U,C],D.forEach((F,B)=>{let ne=U[B];m[ne]=[F,C]})})});let b=e.methods||{},A=Object.keys(b).reduce((g,v)=>{let C=b[v],S=v==="$init"?"<init>":v;return C instanceof Array?g.push(...C.map(R=>[S,R])):g.push([S,C]),g},[]),L=[];A.forEach(([g,v])=>{let C=xe,S,R,D=[],U;if(typeof v=="function"){let te=h[g];if(te!==void 0&&Array.isArray(te)){let[J,ee,re]=te;if(ee.length>1)throw new Error(`More than one overload matching '${g}': signature must be specified`);delete m[ee[0]];let z=J.overloads[0];C=z.type,S=z.returnType,R=z.argumentTypes,U=v;let se=t.toReflectedMethod(re,z.handle,0),we=s(t.handle,se,i.getGenericExceptionTypes);D=wr(t,we).map(ze),t.deleteLocalRef(we),t.deleteLocalRef(se)}else S=this._getType("void"),R=[],U=v}else{if(v.isStatic&&(C=gt),S=this._getType(v.returnType||"void"),R=(v.argumentTypes||[]).map(ee=>this._getType(ee)),U=v.implementation,typeof U!="function")throw new Error("Expected a function implementation for method: "+g);let te=ii(g,S,R),J=m[te];if(J!==void 0){let[ee,re]=J;delete m[te],C=ee.type,S=ee.returnType,R=ee.argumentTypes;let z=t.toReflectedMethod(re,ee.handle,0),se=s(t.handle,z,i.getGenericExceptionTypes);D=wr(t,se).map(ze),t.deleteLocalRef(se),t.deleteLocalRef(z)}}let F=S.name,B=R.map(te=>te.name),ne="("+B.join("")+")"+F;f.push([g,F,B,D,C===gt?yu:0]),L.push([g,ne,C,S,R,U])});let N=Object.keys(m);if(N.length>0)throw new Error("Missing implementation for: "+N.join(", "));let j=Jt.fromBuffer(Qo(p),this);try{j.load()}finally{j.file.delete()}let O=this.use(e.name),M=A.length;if(M>0){let g=3*mt,v=Memory.alloc(M*g),C=[],S=[];L.forEach(([U,F,B,ne,te,J],ee)=>{let re=Memory.allocUtf8String(U),z=Memory.allocUtf8String(F),se=hi(U,O,B,ne,te,J);v.add(ee*g).writePointer(re),v.add(ee*g+mt).writePointer(z),v.add(ee*g+2*mt).writePointer(se),S.push(re,z),C.push(se)});let R=O.$borrowClassHandle(t);r.push(R);let D=R.value;t.registerNatives(D,v,M),t.throwIfExceptionPending(),O.$nativeMethods=C}return O}finally{r.forEach(o=>{o.unref(t)})}}choose(e,t){let r=H.getEnv(),{flavor:o}=Y;if(o==="jvm")this._chooseObjectsJvm(e,r,t);else if(o==="art"){let i=Y["art::gc::Heap::VisitObjects"]===void 0;if(i&&Y["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,t);Ee(H,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,t):this._chooseObjectsArtLegacy(e,r,s,t)})}else this._chooseObjectsDalvik(e,r,t)}_chooseObjectsJvm(e,t,r){let o=this.use(e),{jvmti:i}=Y,s=1,c=3,a=o.$borrowClassHandle(t),l=int64(a.value.toString());try{let d=new NativeCallback((b,w,A,L)=>(A.writeS64(l),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,c,d,a.value);let f=Memory.alloc(8);f.writeS64(l);let p=Memory.alloc(gu),u=Memory.alloc(mt);i.getObjectsWithTags(1,f,p,u,NULL);let _=p.readS32(),h=u.readPointer(),m=[];for(let b=0;b!==_;b++)m.push(h.add(b*mt).readPointer());i.deallocate(h);try{for(let b of m){let w=this.cast(b,o);if(r.onMatch(w)==="stop")break}r.onComplete()}finally{m.forEach(b=>{t.deleteLocalRef(b)})}}finally{a.unref(t)}}_chooseObjectsArtPreA12(e,t,r,o){let i=this.use(e),s=dt.$new(r,H),c,a=i.$borrowClassHandle(t);try{let p=Y["art::JavaVMExt::DecodeGlobal"](Y.vm,r,a.value);c=s.newHandle(p)}finally{a.unref(t)}let l=0,d=lt.$new();Y["art::gc::Heap::GetInstances"](Y.artHeap,s,c,l,d);let f=d.handles.map(p=>t.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{t.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,t,r,o){let i=this.use(e),s=[],c=Y["art::JavaVMExt::AddGlobalRef"],a=Y.vm,l,d=i.$borrowClassHandle(t);try{l=Y["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(t)}let f=ir(l,p=>{s.push(c(a,r,p))});Y["art::gc::Heap::VisitObjects"](Y.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{t.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,t,r){let o=this.use(e);if(Y.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),c;switch(Process.arch){case"arm":c="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":c="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,c,{onMatch:(a,l)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return Y.addLocalReference=d,H.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){Y.addLocalReference===null&&r.onComplete()}})}else i(this,t);function i(s,c){let{DVM_JNI_ENV_OFFSET_SELF:a}=Ut,l=c.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(c);try{d=Y.dvmDecodeIndirectRef(l,f.value)}finally{f.unref(c)}let p=d.toMatchPattern(),u=Y.dvmHeapSourceGetBase(),h=Y.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(m,b)=>{Y.dvmIsValidObject(m)&&H.perform(w=>{let A=w.handle.add(a).readPointer(),L,N=Y.addLocalReference(A,m);try{L=s.cast(N,o)}finally{w.deleteLocalRef(N)}if(r.onMatch(L)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Jt(e,null,this)}_getType(e,t=!0){return hr(e,t,this)}};function bu(){return function(n,e,t,r){return Ir.call(this,n,e,t,r)}}function Ir(n,e,t,r=!0){if(n!==null)if(r){let o=t.newGlobalRef(n);this.$h=o,this.$r=Script.bindWeak(this,H.makeHandleDestructor(o))}else this.$h=n,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,di)}di={has(n,e){return e in n?!0:n.$has(e)},get(n,e,t){if(typeof e!="string"||e.startsWith("$")||e==="class")return n[e];let r=n.$find(e);return r!==null?r(t):n[e]},set(n,e,t,r){return n[e]=t,!0},ownKeys(n){return n.$list()},getOwnPropertyDescriptor(n,e){return Object.prototype.hasOwnProperty.call(n,e)?Object.getOwnPropertyDescriptor(n,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Ir.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let n=H.getEnv(),e=this.$borrowClassHandle(n);try{let t=n.allocObject(e.value);return this.$f.cast(t,this)}finally{e.unref(n)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let n=this.$r;n!==null&&(this.$r=null,Script.unbindWeak(n)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(n){let e=this.$C;return new e(this.$h,this.$t,n)}},$clone:{value(n){return this[Symbol.for("clone")](n)}},[Symbol.for("class")]:{enumerable:!1,get(){let n=H.getEnv(),e=this.$borrowClassHandle(n);try{let t=this.$f;return t.cast(e.value,t.use("java.lang.Class"))}finally{e.unref(n)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let n=this.$h;return n===null?this.$n:H.getEnv().getObjectClassName(n)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let n=H.getEnv(),e=this.$s.$C;return new e(this.$h,ci,n)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let n=Object.getPrototypeOf(this),e=n.$_s;if(e===void 0){let t=H.getEnv(),r=this.$borrowClassHandle(t);try{let o=t.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=t.getClassName(o),s=n.$f;if(e=s._getUsedClass(i),e===void 0)try{let c=wu(this);e=s._make(i,c,t)}finally{s._setUsedClass(i,e)}}finally{t.deleteLocalRef(o)}}finally{r.unref(t)}n.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(n){return H.getEnv().isSameObject(n.$h,this.$h)}},$isSameObject:{value(n){return this[Symbol.for("isSameObject")](n)}},[Symbol.for("getCtor")]:{enumerable:!1,value(n){let e=this.$c,t=e[0];if(t===null){let r=H.getEnv(),o=this.$borrowClassHandle(r);try{t=Iu(o.value,this.$w,r),e[0]=t}finally{o.unref(r)}}return t[n]}},$getCtor:{value(n){return this[Symbol.for("getCtor")](n)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(n){let e=this.$n,t=this.$f._classHandles,r=t.get(e);return r===void 0&&(r=new Cr(this.$gch(n),n),t.set(e,r,n)),r.ref()}},$borrowClassHandle:{value(n){return this[Symbol.for("borrowClassHandle")](n)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(n){let e=this.$borrowClassHandle(n);try{return n.newLocalRef(e.value)}finally{e.unref(n)}}},$copyClassHandle:{value(n){return this[Symbol.for("copyClassHandle")](n)}},[Symbol.for("getHandle")]:{enumerable:!1,value(n){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(n){return this[Symbol.for("getHandle")](n)}},[Symbol.for("list")]:{enumerable:!1,value(){let n=this.$s,e=n!==null?n.$list():[],t=this.$l;return Array.from(new Set(e.concat(t.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(n){if(this.$m.has(n)||this.$l.has(n))return!0;let r=this.$s;return!!(r!==null&&r.$has(n))}},$has:{value(n){return this[Symbol.for("has")](n)}},[Symbol.for("find")]:{enumerable:!1,value(n){let e=this.$m,t=e.get(n);if(t!==void 0)return t;let o=this.$l.find(n);if(o!==null){let s=H.getEnv(),c=this.$borrowClassHandle(s);try{t=Cu(n,o,c.value,this.$w,s)}finally{c.unref(s)}return e.set(n,t),t}let i=this.$s;return i!==null?i.$find(n):null}},$find:{value(n){return this[Symbol.for("find")](n)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let n=this.$n;if(this.$h===null)return`<class: ${n}>`;let t=this.$className;return n===t?`<instance: ${n}>`:`<instance: ${n}, $className: ${t}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Cr(n,e){this.value=e.newGlobalRef(n),e.deleteLocalRef(n),this.refs=1}Cr.prototype.ref=function(){return this.refs++,this};Cr.prototype.unref=function(n){--this.refs===0&&n.deleteGlobalRef(this.value)};function Eu(n,e){n.unref(e)}function vu(n){let e=n.replace(/\./g,"/");return function(t){let r=$t();mi(r);try{return t.findClass(e)}finally{gi(r)}}}function Su(n,e,t){return gr===null&&(oi=t.vaMethod("pointer",["pointer"]),gr=e.loadClass.overload("java.lang.String").handle),t=null,function(r){let o=r.newStringUtf(n),i=$t();mi(i);try{let s=oi(r.handle,e.$h,gr,o);return r.throwIfExceptionPending(),s}finally{gi(i),r.deleteLocalRef(o)}}}function wu(n){return function(e){let t=n.$borrowClassHandle(e);try{return e.getSuperclass(t.value)}finally{t.unref(e)}}}function Iu(n,e,t){let{$n:r,$f:o}=e,i=Uu(r),s=t.javaLangClass(),c=t.javaLangReflectConstructor(),a=t.vaMethod("pointer",[]),l=t.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),_=a(t.handle,n,s.getDeclaredConstructors);try{let h=t.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let b,w,A=t.getObjectArrayElement(_,m);try{b=t.fromReflectedMethod(A),w=a(t.handle,A,c.getGenericParameterTypes)}finally{t.deleteLocalRef(A)}let L;try{L=wr(t,w).map(N=>o._getType(N))}finally{t.deleteLocalRef(w)}d.push(Qe(i,e,yr,b,p,L,t)),f.push(Qe(i,e,xe,b,u,L,t))}else{if(l(t.handle,n,s.isInterface))throw new Error("cannot instantiate an interface");let b=t.javaLangObject(),w=t.getMethodId(b,"<init>","()V");d.push(Qe(i,e,yr,w,p,[],t)),f.push(Qe(i,e,xe,w,u,[],t))}}finally{t.deleteLocalRef(_)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:Er(d),initOnly:Er(f)}}function Cu(n,e,t,r,o){return e.startsWith("m")?Au(n,e,t,r,o):ju(n,e,t,r,o)}function Au(n,e,t,r,o){let{$f:i}=r,s=e.split(":").slice(1),c=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),l=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?gt:xe,_=ptr(p.substr(1)),h,m=[],b=o.toReflectedMethod(t,_,u===gt?1:0);try{let w=!!l(o.handle,b,c.isVarArgs),A=a(o.handle,b,c.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(A))}finally{o.deleteLocalRef(A)}let L=a(o.handle,b,c.getParameterTypes);try{let N=o.getArrayLength(L);for(let j=0;j!==N;j++){let O=o.getObjectArrayElement(L,j),M;try{M=w&&j===N-1?o.getArrayTypeName(O):o.getTypeName(O)}finally{o.deleteLocalRef(O)}let g=i._getType(M);m.push(g)}}finally{o.deleteLocalRef(L)}}catch{return null}finally{o.deleteLocalRef(b)}return Qe(n,r,u,_,h,m,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");n==="valueOf"&&Mu(d);let f=Er(d);return function(p){return f}}function Er(n){let e=Tu();return Object.setPrototypeOf(e,ui),e._o=n,e}function Tu(){let n=function(){return n.invoke(this,arguments)};return n}ui=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...n){let e=this._o,t=n.length,r=n.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==t)continue;if(s.map(a=>a.className).join(":")===r)return i}vr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Ve(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Ve(this),this._o[0].implementation},set(n){Ve(this),this._o[0].implementation=n}},returnType:{enumerable:!0,get(){return Ve(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Ve(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(n){return Ve(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(n){return Ve(this),this._o[0].clone(n)}},invoke:{value(n,e){let t=this._o,r=n.$h!==null;for(let o=0;o!==t.length;o++){let i=t[o];if(i.canInvokeWith(e)){if(i.type===xe&&!r){let s=this.methodName;if(s==="toString")return`<class: ${n.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(n,e)}}if(this.methodName==="toString")return`<class: ${n.$n}>`;vr(this.methodName,this.overloads,"argument types do not match any of:")}}});function ii(n,e,t){return`${e.className} ${n}(${t.map(r=>r.className).join(", ")})`}function Ve(n){let e=n._o;e.length>1&&vr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function vr(n,e,t){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(c=>c.className).join("', '")+"')":".overload()");throw new Error(`${n}(): ${t}
	${o.join(`
	`)}`)}function Qe(n,e,t,r,o,i,s,c){let a=o.type,l=i.map(p=>p.type);s===null&&(s=H.getEnv());let d,f;return t===xe?(d=s.vaMethod(a,l,c),f=s.nonvirtualVaMethod(a,l,c)):t===gt?(d=s.staticVaMethod(a,l,c),f=d):(d=s.constructor(l,c),f=d),Lu([n,e,t,r,o,i,d,f])}function Lu(n){let e=Nu();return Object.setPrototypeOf(e,fi),e._p=n,e}function Nu(){let n=function(){return n.invoke(this,arguments)};return n}fi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let n=this._r;return n!==void 0?n:null},set(n){let e=this._p,t=e[1];if(e[2]===yr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(t.$f._patchedMethods.delete(this),o._m.revert(H),this._r=void 0),n!==null){let[i,s,c,a,l,d]=e,f=hi(i,s,c,l,d,n,this),p=ai(a);f._m=p,this._r=f,p.replace(f,c===xe,d,H,Y),t.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(n){let e=this._p[5];return n.length!==e.length?!1:e.every((t,r)=>t.isCompatible(n[r]))}},clone:{enumerable:!0,value(n){let e=this._p.slice(0,6);return Qe(...e,null,n)}},invoke:{value(n,e){let t=H.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],c=this._r,a=o===xe,l=e.length,d=2+l;t.pushLocalFrame(d);let f=null;try{let p;a?p=n.$getHandle():(f=n.$borrowClassHandle(t),p=f.value);let u,_=n.$t;c===void 0?u=r[3]:(u=c._m.resolveTarget(n,a,t,Y),li&&c._c.has($t())&&(_=ci));let h=[t.handle,p,u];for(let w=0;w!==l;w++)h.push(s[w].toJni(e[w],t));let m;_===Vt?m=r[6]:(m=r[7],a&&h.splice(2,0,n.$copyClassHandle(t)));let b=m.apply(null,h);return t.throwIfExceptionPending(),i.fromJni(b,t,!0)}finally{f!==null&&f.unref(t),t.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(n=>n.className).join(", ")}): ${this.returnType.className}`}}});function hi(n,e,t,r,o,i,s=null){let c=new Set,a=ku([n,e,t,r,o,i,s,c]),l=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return l._c=c,l}function ku(n){return function(){return xu(arguments,n)}}function xu(n,e){let t=new E(n[0],H),[r,o,i,s,c,a,l,d]=e,f=[],p;if(i===xe){let h=o.$C;p=new h(n[1],Vt,t,!1)}else p=o;let u=$t();t.pushLocalFrame(3);let _=!0;H.link(u,t);try{d.add(u);let h;l===null||!Ye.has(u)?h=a:h=l;let m=[],b=n.length-2;for(let L=0;L!==b;L++){let j=c[L].fromJni(n[2+L],t,!1);m.push(j),f.push(j)}let w=h.apply(p,m);if(!s.isCompatible(w))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let A=s.toJni(w,t);return s.type==="pointer"&&(A=t.popLocalFrame(A),_=!1,f.push(w)),A}catch(h){let m=h.$h;return m!==void 0?t.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{H.unlink(u),_&&t.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function Mu(n){let{holder:e,type:t}=n[0];n.some(o=>o.type===t&&o.argumentTypes.length===0)||n.push(Ou([e,t]))}function Ou(n){let e=Ru();return Object.setPrototypeOf(e,pi),e._p=n,e}function Ru(){return function(){return this}}pi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(n){}},returnType:{enumerable:!0,get(){let n=this.holder;return n.$f.use(n.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(n){return n.length===0}},clone:{enumerable:!0,value(n){throw new Error("Invalid operation")}}});function ju(n,e,t,r,o){let i=e[2]==="s"?mr:br,s=ptr(e.substr(3)),{$f:c}=r,a,l=o.toReflectedField(t,s,i===mr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,l,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(l)}let d;try{d=c._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===mr?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),Pu([i,d,s,f,p])}function Pu(n){return function(e){return new _i([e].concat(n))}}function _i(n){this._p=n}Object.defineProperties(_i.prototype,{value:{enumerable:!0,get(){let[n,e,t,r,o]=this._p,i=H.getEnv();i.pushLocalFrame(4);let s=null;try{let c;if(e===br){if(c=n.$getHandle(),c===null)throw new Error("Cannot access an instance field without an instance")}else s=n.$borrowClassHandle(i),c=s.value;let a=o(i.handle,c,r);return i.throwIfExceptionPending(),t.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(n){let[e,t,r,o,,i]=this._p,s=H.getEnv();s.pushLocalFrame(4);let c=null;try{let a;if(t===br){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else c=e.$borrowClassHandle(s),a=c.value;if(!r.isCompatible(n))throw new Error(`Expected value compatible with ${r.className}`);let l=r.toJni(n,s);i(s.handle,a,o,l),s.throwIfExceptionPending()}finally{c!==null&&c.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let n=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return n.length<200?n:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(t=>t.length>200?t.slice(0,t.indexOf(" ")+1)+"...,":t).join(`
`)}}});var Jt=class n{static fromBuffer(e,t){let r=si(t),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Fu(o,t),new n(o,r,t)}constructor(e,t,r){this.path=e,this.file=t,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:t}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(t).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),t,null,e.loader),H.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,t=e.use("dalvik.system.DexFile"),r=si(e),o=t.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function si(n){let{cacheDir:e,tempFileNaming:t}=n,r=n.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(t.prefix,t.suffix+".dex",o)}function Fu(n,e){e.use("java.io.File").$new(n).setWritable(!1,!1)}function Du(){switch(fe.state){case"empty":{fe.state="pending";let n=fe.factories[0],e=n.use("java.util.HashMap"),t=n.use("java.lang.Integer");fe.loaders=e.$new(),fe.Integer=t;let r=n.loader;return r!==null&&Sr(n,r),fe.state="ready",fe}case"pending":do Thread.sleep(.05);while(fe.state==="pending");return fe;case"ready":return fe}}function Sr(n,e){let{factories:t,loaders:r,Integer:o}=fe,i=o.$new(t.indexOf(n));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function mi(n){let e=Ye.get(n);e===void 0&&(e=0),e++,Ye.set(n,e)}function gi(n){let e=Ye.get(n);if(e===void 0)throw new Error(`Thread ${n} is not ignored`);e--,e===0?Ye.delete(n):Ye.set(n,e)}function Uu(n){return n.slice(n.lastIndexOf(".")+1)}function wr(n,e){let t=[],r=n.getArrayLength(e);for(let o=0;o!==r;o++){let i=n.getObjectArrayElement(e,o);try{t.push(n.getTypeName(i))}finally{n.deleteLocalRef(i)}}return t}function Bu(n){let e=n.split(".");return e[e.length-1]+".java"}var zu=4,yi=Process.pointerSize,Ar=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Re,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=pt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let t=new Ce(e);return this.vm=t,Xo(t),Re._initialize(t,e),this.classFactory=new Re,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(t=>{Re._disposeAll(t),E.dispose(t)}),Script.nextTick(()=>{Ce.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return ut()}synchronized(e,t){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ue("VM::MonitorEnter",o.monitorEnter(r));try{t()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:t}=this.api;t==="jvm"?this._enumerateLoadedClassesJvm(e):t==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(t){e.push(t)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:t}=this.api;if(t==="jvm")this._enumerateClassLoadersJvm(e);else if(t==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(t){e.push(t)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:t,vm:r}=this,{jvmti:o}=t,i=r.getEnv(),s=Memory.alloc(zu),c=Memory.alloc(yi);o.getLoadedClasses(s,c);let a=s.readS32(),l=c.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(l.add(f*yi).readPointer());o.deallocate(l);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:t,api:r}=this,o=t.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ee(t,o,c=>{let a=Wn(l=>{let d=i(s,c,l);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:t,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let c=t.use("java.lang.ClassLoader"),a=[],l=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ee(r,i,f=>{let p=Qn(u=>(a.push(l(d,f,u)),!0));qn(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=t.cast(f,c);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:t}=this,r=ptr("0xcbcacccd"),o=172,i=8,c=t.gDvm.add(o).readPointer(),a=c.readS32(),d=c.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let b=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(b)}}e.onComplete()}enumerateMethods(e){let{classFactory:t}=this,r=this.vm.getEnv(),o=t.use("java.lang.ClassLoader");return Be.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?t.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:t}=this;if(t===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");t=o.$new(i.getMainLooper()),this._wakeupHandler=t}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),t.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:t}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=t.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(t){Script.nextTick(()=>{throw t})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:t}=this;if(this._isAppProcess()&&t.loader===null){let o=t.use("android.app.ActivityThread").currentApplication();o!==null&&bi(t,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,t=e.use("android.app.ActivityThread"),r=t.currentApplication();if(r!==null){bi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",c=t.handleBindApplication;c.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,_){return i||(i=!0,Ei(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}c.apply(this,arguments)};let l=t.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];l.implementation=function(...d){let f=l.call(this,...d);return!i&&s==="early"&&(i=!0,Ei(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:t}=this,r;for(;(r=t.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,t){return this.classFactory.use(e,t)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,t){this.classFactory.choose(e,t)}retain(e){return this.classFactory.retain(e)}cast(e,t){return this.classFactory.cast(e,t)}array(e,t){return this.classFactory.array(e,t)}backtrace(e){return Yn(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),t=e.getMainLooper(),r=e.myLooper();return r===null?!1:t.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return nr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return rr(e,e.getEnv())}deoptimizeMethod(e){let{vm:t}=this;return tr(t,t.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let t=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=t(r,i,ptr(o)).toInt32();if(s!==-1){let c=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(c)}else e=!0;this._cachedIsAppProcess=e}return e}};function bi(n,e){let t=n.use("android.os.Process");n.loader=e.getClassLoader(),t.myUid()===t.SYSTEM_UID.value?(n.cacheDir="/data/system",n.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(n.cacheDir=e.getCacheDir().getCanonicalPath(),n.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(n.cacheDir=e.getFilesDir().getCanonicalPath(),n.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ei(n,e){let t=n.use("java.io.File");n.loader=e.getClassLoader();let r=t.$new(e.getDataDir()).getCanonicalPath();n.cacheDir=r,n.codeCacheDir=r+"/cache"}var Tr=new Ar;Script.bindWeak(Tr,()=>{Tr._dispose()});var X=Tr;var Vu="[LINGFANS_STEERING_HARDKEY_HOOK]",vi="__LINGFANS_STEERING_HARDKEY_HOOK_INSTALLED_VERSION__",Gt="debug.lf.steering_hook_state",Lr="debug.lf.steering_hook_pid",Nr="debug.lf.steering_hook_version",Ju="debug.lf.steering_hook_enabled",$u="debug.lf.steering_hook_capture_enabled",Gu="debug.lf.steering_hook_entry_count",Hu="debug.lf.steering_hook_last_entry_time",Zu="debug.lf.steering_hook_last_entry_source",Ku="debug.lf.steering_hook_last_raw_code",qu="debug.lf.steering_hook_last_raw_action",Wu="debug.lf.steering_hook_last_event_time",Qu="debug.lf.steering_hook_last_source",Yu="debug.lf.steering_hook_map_count",Xu="debug.lf.steering_hook_block_count",ef="debug.lf.steering_hook_last_block_source",tf="debug.lf.steering_hook_last_block_code",nf="debug.lf.steering_hook_last_block_action",rf="debug.lf.steering_hook_inject_fail_count",of="installing",kr="installed",Zt="com.sgmw.hardkeyservice.HardKeyService",Si="/data/local/tmp/js/steering_hardkey_rules.json",sf="com.zzh.superlingfans.action.STEERING_KEY_CAPTURED",af="com.zzh.superlingfans",cf="raw_code",lf="raw_action",df="event_time_millis",uf="init.svc.bootanim",ff="stopped",pf=128;function hf(n){return String(n?.className??n?.name??n)}function _f(n){return n.argumentTypes.map(hf).join(",")}function mf(n){try{return{target:X.use(Zt),loaderText:"default"}}catch(t){n(`hardkey_default_loader_unavailable error=${t}`)}let e=null;try{X.enumerateClassLoaders({onMatch(t){if(e===null)try{e={target:X.ClassFactory.get(t).use(Zt),loaderText:String(t)}}catch{}},onComplete(){}})}catch(t){n(`hardkey_class_loader_scan_failed error=${t}`)}return e}function Ii(n){try{let e=X.use("android.os.SystemClock");return Number(e.elapsedRealtime())}catch(e){return n(`elapsed_realtime_failed error=${e}`),Date.now()}}function wi(n,e,t){try{let r=String(n.get(e,"0")).trim().toLowerCase();return r==="1"||r==="true"}catch(r){return t(`prop_read_failed prop=${e} error=${r}`),!1}}function Ht(n,e,t,r){try{n.set(e,String(t))}catch(o){r(`counter_write_failed prop=${e} value=${t} error=${o}`)}}function xr(n){return n<=5||n%20===0}function gf(n){let e=X.use("java.io.File"),t=X.use("java.io.FileInputStream"),r=X.use("java.io.ByteArrayOutputStream"),o=X.use("java.lang.String"),i=e.$new(n);if(!i.isFile())return"[]";let s=t.$new(i),c=r.$new(),a=X.array("byte",new Array(4096).fill(0));try{let l=s.read(a);for(;l>0;)c.write(a,0,l),l=s.read(a);return o.$new(c.toByteArray(),"UTF-8").toString()}finally{try{s.close()}catch{}try{c.close()}catch{}}}function Ci(n){if(!Array.isArray(n))throw new Error("rules_not_array");let e=new Map;for(let t of n){if(t===null||typeof t!="object")continue;let r=t,o=Number(r.rawCode??0),i=Number(r.targetKeyCode??0);!Number.isInteger(o)||!Number.isInteger(i)||o<=0||i<=0||e.set(o,{rawCode:o,targetKeyCode:i,interceptOriginalAction:r.interceptOriginalAction===!0})}return Array.from(e.values())}function yf(n){let e="",t=[];return()=>{let o=X.use("java.io.File").$new(Si),i=o.isFile()?`${Number(o.length())}:${Number(o.lastModified())}`:"missing";if(i===e)return t;try{let s=JSON.parse(gf(Si));return t=Ci(s),e=i,n(`rules_reloaded count=${t.length} signature=${i}`),t}catch(s){throw n(`rules_load_failed signature=${i} error=${s}`),s}}}function bf(n,e,t=()=>{}){try{let r=X.use("android.view.KeyEvent"),o=X.use("android.hardware.input.InputManager"),i=r.$new(e,n),s=o.getInstance().injectInputEvent(i,0);return t(`mapped_key_injected action=${e} targetKeyCode=${n} result=${s}`),!!s}catch(r){return t(`mapped_key_inject_failed action=${e} targetKeyCode=${n} error=${r}`),!1}}function Ef(n,e){try{if(n==null)return null;let t=n;try{let i=X.use("java.util.List");t=X.cast(n,i)}catch(i){e(`custom_event_list_cast_failed error=${i}`)}let r;try{r=Number(t.size())}catch(i){return e(`custom_event_size_failed error=${i}`),null}if(!Number.isInteger(r)||r<0||r>pf)return e(`custom_event_parse_failed reason=invalid_size size=${r}`),null;let o=[];for(let i=0;i<r;i+=1){let s;try{s=t.get(i)}catch(d){return e(`custom_event_get_failed index=${i} error=${d}`),null}if(s==null)return e(`custom_event_parse_failed reason=null_event index=${i}`),null;let c=s;try{let d=X.use("android.car.input.CustomInputEvent");c=X.cast(s,d)}catch(d){e(`custom_event_cast_failed index=${i} error=${d}`)}let a,l;try{a=Number(c.getInputCode()),l=Number(c.getRepeatCounter())}catch(d){return e(`custom_event_fields_failed index=${i} error=${d}`),null}if(!Number.isInteger(a)||!Number.isInteger(l)||a<=0||a===255)return e(`custom_event_parse_failed index=${i} rawCode=${a} rawAction=${l}`),null;o.push({rawCode:a,rawAction:l,original:c})}return o}catch(t){return e(`custom_event_parse_failed error=${t}`),null}}function vf(n,e){try{return String(n.get(uf,""))===ff}catch(t){return e(`bootanim_read_failed error=${t}`),!1}}function Sf(n,e,t,r){let o=Ii(r);try{n.set(Ku,String(t.rawCode)),n.set(qu,String(t.rawAction)),n.set(Wu,String(o)),n.set(Qu,"carinput")}catch(i){r(`last_capture_write_failed rawCode=${t.rawCode} rawAction=${t.rawAction} error=${i}`)}try{let s=X.use("android.content.Intent").$new(sf);s.setPackage(af),s.putExtra.overload("java.lang.String","int").call(s,cf,t.rawCode),s.putExtra.overload("java.lang.String","int").call(s,lf,t.rawAction),s.putExtra.overload("java.lang.String","long").call(s,df,o),e.sendBroadcast(s)}catch(i){r(`capture_broadcast_failed rawCode=${t.rawCode} rawAction=${t.rawAction} error=${i}`)}}function yt(n,e,t){if(n!==void 0)try{n(e.map(r=>({rawCode:r.rawCode,rawAction:r.rawAction})))}catch(r){t(`original_dispatch_observer_failed error=${r}`)}}function Ai(n){let e=n.tag??Vu,t=r=>console.log(`${e} ${r}`);if(t(`pid=${Process.id} arch=${Process.arch}`),!X.available){t("java_bridge_loaded_but_vm_unavailable");return}X.perform(()=>{let r=X.use("android.os.SystemProperties"),o=globalThis;if(o[vi]===n.hookVersion){try{r.set(Gt,kr),r.set(Lr,String(Process.id)),r.set(Nr,n.hookVersion)}catch(g){t(`hook_mark_write_failed error=${g}`)}t("already_installed_runtime");return}try{r.set(Gt,of),r.set(Lr,String(Process.id)),r.set(Nr,n.hookVersion)}catch(g){t(`hook_mark_installing_failed error=${g}`)}let i=mf(t);if(i===null){try{r.set(Gt,"class_unavailable")}catch(g){t(`hardkey_unavailable_state_write_failed error=${g}`)}t(`hardkey_class_unavailable class=${Zt}`);return}let s=i.target.onCustomInputEvents.overload("int","java.util.List"),c=_f(s),a=n.ruleProvider??yf(t),l=n.injector??((g,v)=>bf(g,v,t)),d=n.enabledProvider??(()=>wi(r,Ju,t)),f=n.captureEnabledProvider??(()=>wi(r,$u,t)),p=n.bootReadyProvider??(()=>vf(r,t)),u=n.originalDispatcher??((g,v,C)=>{s.call(g,v,C)}),_=new Map,h=new Set,m={entryCount:0,mapCount:0,blockCount:0,injectFailCount:0},b=()=>({...m}),w=()=>{if(m.entryCount+=1,!!xr(m.entryCount)){Ht(r,Gu,m.entryCount,t);try{r.set(Zu,"carinput"),r.set(Hu,String(Ii(t)))}catch(g){t(`entry_telemetry_write_failed error=${g}`)}}},A=()=>{m.mapCount+=1,xr(m.mapCount)&&Ht(r,Yu,m.mapCount,t)},L=(g,v)=>{m.injectFailCount+=1,Ht(r,rf,m.injectFailCount,t),t(`inject_failed_fail_open rawCode=${g.rawCode} rawAction=${g.rawAction} targetKeyCode=${v}`)},N=g=>{if(m.blockCount+=1,!!xr(m.blockCount)){Ht(r,Xu,m.blockCount,t);try{r.set(ef,"carinput"),r.set(tf,String(g.rawCode)),r.set(nf,String(g.rawAction))}catch(v){t(`block_telemetry_write_failed error=${v}`)}}},j=(g,v)=>{let C=!1;try{C=!!l(v,g.rawAction)}catch(S){t(`injector_failed rawCode=${g.rawCode} rawAction=${g.rawAction} error=${S}`)}return C?A():L(g,v),C},O=g=>{if(g.rawAction!==1)return!1;let v=_.get(g.rawCode);if(v===void 0)return!1;let C=!v.suppressOriginal;return v.injectTarget&&!j(g,v.targetKeyCode)&&(t(`capture_release_inject_retry rawCode=${g.rawCode} targetKeyCode=${v.targetKeyCode}`),j(g,v.targetKeyCode)),_.delete(g.rawCode),C},M=(g,v,C)=>{if(h.has(g.rawCode))return g.rawAction===1&&h.delete(g.rawCode),N(g),!1;if(g.rawAction!==0&&g.rawAction!==1)return!0;let S=_.get(g.rawCode);if(g.rawAction===1&&S!==void 0)return S.injectTarget&&(j(g,S.targetKeyCode)||(t(`release_inject_retry rawCode=${g.rawCode} targetKeyCode=${S.targetKeyCode}`),j(g,S.targetKeyCode))),_.delete(g.rawCode),S.suppressOriginal?(N(g),!1):!0;if(!C||g.rawAction===1)return!0;if(S!==void 0)return S.injectTarget&&j(g,S.targetKeyCode),S.suppressOriginal?(N(g),!1):!0;let R=v.get(g.rawCode);if(R===void 0)return!0;let D=j(g,R.targetKeyCode),U=R.interceptOriginalAction&&D;return _.set(g.rawCode,{targetKeyCode:R.targetKeyCode,injectTarget:D,suppressOriginal:U}),U?(N(g),!1):!0};s.implementation=function(g,v){w();let C=!1,S=!1;try{C=!!f(),S=!!d()}catch(J){t(`state_provider_failed error=${J}`)}if(!C&&!S&&_.size===0&&h.size===0)return u(this,g,v);let R=Ef(v,t);if(R===null)return t("custom_events_fallback_original reason=parse_failed"),u(this,g,v);if(C){let J=[];for(let z of R){if((z.rawAction===0||z.rawAction===1)&&Sf(r,this,z,t),z.rawAction===0){h.add(z.rawCode),N(z);continue}if(h.has(z.rawCode)){z.rawAction===1&&h.delete(z.rawCode),N(z);continue}O(z)?J.push(z):N(z)}if(J.length===0)return;if(yt(n.onOriginalDispatch,J,t),J.length===R.length)return u(this,g,v);let re=X.use("java.util.ArrayList").$new();for(let z of J)re.add(z.original);return u(this,g,re)}if(R.length===0)return yt(n.onOriginalDispatch,R,t),u(this,g,v);let D=!1;try{D=!!p()}catch(J){t(`boot_state_provider_failed error=${J}`)}if(!S&&_.size===0&&h.size===0||!D&&_.size===0&&h.size===0)return yt(n.onOriginalDispatch,R,t),u(this,g,v);let U;try{U=Ci(a())}catch(J){if(t(`rules_provider_failed error=${J}`),U=[],_.size===0)return yt(n.onOriginalDispatch,R,t),u(this,g,v)}let F=new Map;for(let J of U)F.set(J.rawCode,J);let B=[];for(let J of R)M(J,F,S)&&B.push(J);if(B.length===0)return;if(yt(n.onOriginalDispatch,B,t),B.length===R.length)return u(this,g,v);let te=X.use("java.util.ArrayList").$new();for(let J of B)te.add(J.original);return u(this,g,te)},o[vi]=n.hookVersion;try{r.set(Gt,kr),r.set(Lr,String(Process.id)),r.set(Nr,n.hookVersion)}catch(g){t(`hook_mark_write_failed error=${g}`)}t(`java_available android=${X.androidVersion}`),t(`hooked ${Zt}.onCustomInputEvents(${c}) loader=${i.loaderText}`),t(`hooks_installed version=${n.hookVersion} state=${kr}`),n.onReady!==void 0&&n.onReady(b)})}var wf="opensource-steering_wheel_hardkey_hook@e1a3fc0dc09bc599";Ai({hookVersion:wf,tag:"[LINGFANS_STEERING_HARDKEY_HOOK]"});})();
/* LINGFANS_SCRIPT_ID: steering_wheel_hardkey_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-steering_wheel_hardkey_hook@e1a3fc0dc09bc599 */
/* LINGFANS_PLAN_BINDING: plan.steering_hook|runtime.steering_hook.c6369dd67be3b3b */
