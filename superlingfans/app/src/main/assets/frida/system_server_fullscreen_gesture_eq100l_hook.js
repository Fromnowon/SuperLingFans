"use strict";(()=>{var os=Object.defineProperty;var is=(n,e)=>{for(var t in e)os(n,t,{get:e[t],enumerable:!0})};var Le=[],Ie=[],fn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let n=0,e=fn.length;n<e;++n)Le[n]=fn[n],Ie[fn.charCodeAt(n)]=n;Ie[45]=62;Ie[95]=63;function ss(n){let e=n.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let t=n.indexOf("=");t===-1&&(t=e);let r=t===e?0:4-t%4;return[t,r]}function as(n,e,t){return(e+t)*3/4-t}function Yr(n){let e=ss(n),t=e[0],r=e[1],o=new Uint8Array(as(n,t,r)),i=0,s=r>0?t-4:t,l;for(l=0;l<s;l+=4){let a=Ie[n.charCodeAt(l)]<<18|Ie[n.charCodeAt(l+1)]<<12|Ie[n.charCodeAt(l+2)]<<6|Ie[n.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Ie[n.charCodeAt(l)]<<2|Ie[n.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Ie[n.charCodeAt(l)]<<10|Ie[n.charCodeAt(l+1)]<<4|Ie[n.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function ls(n){return Le[n>>18&63]+Le[n>>12&63]+Le[n>>6&63]+Le[n&63]}function cs(n,e,t){let r=[];for(let o=e;o<t;o+=3){let i=(n[o]<<16&16711680)+(n[o+1]<<8&65280)+(n[o+2]&255);r.push(ls(i))}return r.join("")}function pn(n){let e=n.length,t=e%3,r=[],o=16383;for(let i=0,s=e-t;i<s;i+=o)r.push(cs(n,i,i+o>s?s:i+o));if(t===1){let i=n[e-1];r.push(Le[i>>2]+Le[i<<4&63]+"==")}else if(t===2){let i=(n[e-2]<<8)+n[e-1];r.push(Le[i>>10]+Le[i>>4&63]+Le[i<<2&63]+"=")}return r.join("")}function ht(n,e,t,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,f=t?o-1:0,p=t?-1:1,u=n[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+n[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+n[e+f],f+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function hn(n,e,t,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(l=0,s=d):s+f>=1?(l=(e*a-1)*Math.pow(2,o),s=s+f):(l=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)n[t+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)n[t+u]=s&255,u+=_,s/=256,c-=8;n[t+u-_]|=h*128}var fs={INSPECT_MAX_BYTES:50},_n=2147483647;m.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(m.prototype,"parent",{enumerable:!0,get:function(){if(m.isBuffer(this))return this.buffer}});Object.defineProperty(m.prototype,"offset",{enumerable:!0,get:function(){if(m.isBuffer(this))return this.byteOffset}});function Re(n){if(n>_n)throw new RangeError('The value "'+n+'" is invalid for option "size"');let e=new Uint8Array(n);return Object.setPrototypeOf(e,m.prototype),e}function m(n,e,t){if(typeof n=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return bn(n)}return to(n,e,t)}m.poolSize=8192;function to(n,e,t){if(typeof n=="string")return hs(n,e);if(ArrayBuffer.isView(n))return _s(n);if(n==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof n);if(n instanceof ArrayBuffer||n&&n.buffer instanceof ArrayBuffer||n instanceof SharedArrayBuffer||n&&n.buffer instanceof SharedArrayBuffer)return gn(n,e,t);if(typeof n=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=n.valueOf&&n.valueOf();if(r!=null&&r!==n)return m.from(r,e,t);let o=ms(n);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof n[Symbol.toPrimitive]=="function")return m.from(n[Symbol.toPrimitive]("string"),e,t);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof n)}m.from=function(n,e,t){return to(n,e,t)};Object.setPrototypeOf(m.prototype,Uint8Array.prototype);Object.setPrototypeOf(m,Uint8Array);function no(n){if(typeof n!="number")throw new TypeError('"size" argument must be of type number');if(n<0)throw new RangeError('The value "'+n+'" is invalid for option "size"')}function ps(n,e,t){return no(n),n<=0?Re(n):e!==void 0?typeof t=="string"?Re(n).fill(e,t):Re(n).fill(e):Re(n)}m.alloc=function(n,e,t){return ps(n,e,t)};function bn(n){return no(n),Re(n<0?0:En(n)|0)}m.allocUnsafe=function(n){return bn(n)};m.allocUnsafeSlow=function(n){return bn(n)};function hs(n,e){if((typeof e!="string"||e==="")&&(e="utf8"),!m.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let t=ro(n,e)|0,r=Re(t),o=r.write(n,e);return o!==t&&(r=r.slice(0,o)),r}function mn(n){let e=n.length<0?0:En(n.length)|0,t=Re(e);for(let r=0;r<e;r+=1)t[r]=n[r]&255;return t}function _s(n){if(n instanceof Uint8Array){let e=new Uint8Array(n);return gn(e.buffer,e.byteOffset,e.byteLength)}return mn(n)}function gn(n,e,t){if(e<0||n.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(n.byteLength<e+(t||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&t===void 0?r=new Uint8Array(n):t===void 0?r=new Uint8Array(n,e):r=new Uint8Array(n,e,t),Object.setPrototypeOf(r,m.prototype),r}function ms(n){if(m.isBuffer(n)){let e=En(n.length)|0,t=Re(e);return t.length===0||n.copy(t,0,0,e),t}if(n.length!==void 0)return typeof n.length!="number"||Number.isNaN(n.length)?Re(0):mn(n);if(n.type==="Buffer"&&Array.isArray(n.data))return mn(n.data)}function En(n){if(n>=_n)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+_n.toString(16)+" bytes");return n|0}m.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==m.prototype};m.compare=function(e,t){if(e instanceof Uint8Array&&(e=m.from(e,e.offset,e.byteLength)),t instanceof Uint8Array&&(t=m.from(t,t.offset,t.byteLength)),!m.isBuffer(e)||!m.isBuffer(t))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===t)return 0;let r=e.length,o=t.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==t[i]){r=e[i],o=t[i];break}return r<o?-1:o<r?1:0};m.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};m.concat=function(e,t){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return m.alloc(0);let r;if(t===void 0)for(t=0,r=0;r<e.length;++r)t+=e[r].length;let o=m.allocUnsafe(t),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(m.isBuffer(s)||(s=m.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(m.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function ro(n,e){if(m.isBuffer(n))return n.length;if(ArrayBuffer.isView(n)||n instanceof ArrayBuffer)return n.byteLength;if(typeof n!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof n);let t=n.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&t===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return t;case"utf8":case"utf-8":return yn(n).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return t*2;case"hex":return t>>>1;case"base64":return po(n).length;default:if(o)return r?-1:yn(n).length;e=(""+e).toLowerCase(),o=!0}}m.byteLength=ro;function gs(n,e,t){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((t===void 0||t>this.length)&&(t=this.length),t<=0)||(t>>>=0,e>>>=0,t<=e))return"";for(n||(n="utf8");;)switch(n){case"hex":return Ts(this,e,t);case"utf8":case"utf-8":return io(this,e,t);case"ascii":return As(this,e,t);case"latin1":case"binary":return Cs(this,e,t);case"base64":return ws(this,e,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ns(this,e,t);default:if(r)throw new TypeError("Unknown encoding: "+n);n=(n+"").toLowerCase(),r=!0}}m.prototype._isBuffer=!0;function Ge(n,e,t){let r=n[e];n[e]=n[t],n[t]=r}m.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let t=0;t<e;t+=2)Ge(this,t,t+1);return this};m.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let t=0;t<e;t+=4)Ge(this,t,t+3),Ge(this,t+1,t+2);return this};m.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let t=0;t<e;t+=8)Ge(this,t,t+7),Ge(this,t+1,t+6),Ge(this,t+2,t+5),Ge(this,t+3,t+4);return this};m.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?io(this,0,e):gs.apply(this,arguments)};m.prototype.toLocaleString=m.prototype.toString;m.prototype.equals=function(e){if(!m.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:m.compare(this,e)===0};m.prototype.inspect=function(){let e="",t=fs.INSPECT_MAX_BYTES;return e=this.toString("hex",0,t).replace(/(.{2})/g,"$1 ").trim(),this.length>t&&(e+=" ... "),"<Buffer "+e+">"};m.prototype[Symbol.for("nodejs.util.inspect.custom")]=m.prototype.inspect;m.prototype.compare=function(e,t,r,o,i){if(e instanceof Uint8Array&&(e=m.from(e,e.offset,e.byteLength)),!m.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(t===void 0&&(t=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),t<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&t>=r)return 0;if(o>=i)return-1;if(t>=r)return 1;if(t>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-t,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(t,r);for(let f=0;f<a;++f)if(c[f]!==d[f]){s=c[f],l=d[f];break}return s<l?-1:l<s?1:0};function oo(n,e,t,r,o){if(n.length===0)return-1;if(typeof t=="string"?(r=t,t=0):t>2147483647?t=2147483647:t<-2147483648&&(t=-2147483648),t=+t,Number.isNaN(t)&&(t=o?0:n.length-1),t<0&&(t=n.length+t),t>=n.length){if(o)return-1;t=n.length-1}else if(t<0)if(o)t=0;else return-1;if(typeof e=="string"&&(e=m.from(e,r)),m.isBuffer(e))return e.length===0?-1:Qr(n,e,t,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(n,e,t):Uint8Array.prototype.lastIndexOf.call(n,e,t):Qr(n,[e],t,r,o);throw new TypeError("val must be string, number or Buffer")}function Qr(n,e,t,r,o){let i=1,s=n.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(n.length<2||e.length<2)return-1;i=2,s/=2,l/=2,t/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let c;if(o){let d=-1;for(c=t;c<s;c++)if(a(n,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(t+l>s&&(t=s-l),c=t;c>=0;c--){let d=!0;for(let f=0;f<l;f++)if(a(n,c+f)!==a(e,f)){d=!1;break}if(d)return c}return-1}m.prototype.includes=function(e,t,r){return this.indexOf(e,t,r)!==-1};m.prototype.indexOf=function(e,t,r){return oo(this,e,t,r,!0)};m.prototype.lastIndexOf=function(e,t,r){return oo(this,e,t,r,!1)};function ys(n,e,t,r){t=Number(t)||0;let o=n.length-t;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;n[t+s]=l}return s}function bs(n,e,t,r){return jt(yn(e,n.length-t),n,t,r)}function Es(n,e,t,r){return jt(ks(e),n,t,r)}function vs(n,e,t,r){return jt(po(e),n,t,r)}function Ss(n,e,t,r){return jt(Rs(e,n.length-t),n,t,r)}m.prototype.write=function(e,t,r,o){if(t===void 0)o="utf8",r=this.length,t=0;else if(r===void 0&&typeof t=="string")o=t,r=this.length,t=0;else if(isFinite(t))t=t>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-t;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||t<0)||t>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return ys(this,e,t,r);case"utf8":case"utf-8":return bs(this,e,t,r);case"ascii":case"latin1":case"binary":return Es(this,e,t,r);case"base64":return vs(this,e,t,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ss(this,e,t,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};m.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function ws(n,e,t){return e===0&&t===n.length?pn(n):pn(n.slice(e,t))}function io(n,e,t){t=Math.min(n.length,t);let r=[],o=e;for(;o<t;){let i=n[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=t){let a,c,d,f;switch(l){case 1:i<128&&(s=i);break;case 2:a=n[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=n[o+1],c=n[o+2],(a&192)===128&&(c&192)===128&&(f=(i&15)<<12|(a&63)<<6|c&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=n[o+1],c=n[o+2],d=n[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return Is(r)}var Xr=4096;function Is(n){let e=n.length;if(e<=Xr)return String.fromCharCode.apply(String,n);let t="",r=0;for(;r<e;)t+=String.fromCharCode.apply(String,n.slice(r,r+=Xr));return t}function As(n,e,t){let r="";t=Math.min(n.length,t);for(let o=e;o<t;++o)r+=String.fromCharCode(n[o]&127);return r}function Cs(n,e,t){let r="";t=Math.min(n.length,t);for(let o=e;o<t;++o)r+=String.fromCharCode(n[o]);return r}function Ts(n,e,t){let r=n.length;(!e||e<0)&&(e=0),(!t||t<0||t>r)&&(t=r);let o="";for(let i=e;i<t;++i)o+=Os[n[i]];return o}function Ns(n,e,t){let r=n.slice(e,t),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}m.prototype.slice=function(e,t){let r=this.length;e=~~e,t=t===void 0?r:~~t,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),t<0?(t+=r,t<0&&(t=0)):t>r&&(t=r),t<e&&(t=e);let o=this.subarray(e,t);return Object.setPrototypeOf(o,m.prototype),o};function ae(n,e,t){if(n%1!==0||n<0)throw new RangeError("offset is not uint");if(n+e>t)throw new RangeError("Trying to access beyond buffer length")}m.prototype.readUintLE=m.prototype.readUIntLE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=this[e],i=1,s=0;for(;++s<t&&(i*=256);)o+=this[e+s]*i;return o};m.prototype.readUintBE=m.prototype.readUIntBE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=this[e+--t],i=1;for(;t>0&&(i*=256);)o+=this[e+--t]*i;return o};m.prototype.readUint8=m.prototype.readUInt8=function(e,t){return e=e>>>0,t||ae(e,1,this.length),this[e]};m.prototype.readUint16LE=m.prototype.readUInt16LE=function(e,t){return e=e>>>0,t||ae(e,2,this.length),this[e]|this[e+1]<<8};m.prototype.readUint16BE=m.prototype.readUInt16BE=function(e,t){return e=e>>>0,t||ae(e,2,this.length),this[e]<<8|this[e+1]};m.prototype.readUint32LE=m.prototype.readUInt32LE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};m.prototype.readUint32BE=m.prototype.readUInt32BE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};m.prototype.readBigUInt64LE=function(e){e=e>>>0,et(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&_t(e,this.length-8);let o=t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};m.prototype.readBigUInt64BE=function(e){e=e>>>0,et(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&_t(e,this.length-8);let o=t*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};m.prototype.readIntLE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=this[e],i=1,s=0;for(;++s<t&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*t)),o};m.prototype.readIntBE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=t,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*t)),s};m.prototype.readInt8=function(e,t){return e=e>>>0,t||ae(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};m.prototype.readInt16LE=function(e,t){e=e>>>0,t||ae(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};m.prototype.readInt16BE=function(e,t){e=e>>>0,t||ae(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};m.prototype.readInt32LE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};m.prototype.readInt32BE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};m.prototype.readBigInt64LE=function(e){e=e>>>0,et(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&_t(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};m.prototype.readBigInt64BE=function(e){e=e>>>0,et(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&_t(e,this.length-8);let o=(t<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};m.prototype.readFloatLE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),ht(this,e,!0,23,4)};m.prototype.readFloatBE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),ht(this,e,!1,23,4)};m.prototype.readDoubleLE=function(e,t){return e=e>>>0,t||ae(e,8,this.length),ht(this,e,!0,52,8)};m.prototype.readDoubleBE=function(e,t){return e=e>>>0,t||ae(e,8,this.length),ht(this,e,!1,52,8)};function me(n,e,t,r,o,i){if(!m.isBuffer(n))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(t+r>n.length)throw new RangeError("Index out of range")}m.prototype.writeUintLE=m.prototype.writeUIntLE=function(e,t,r,o){if(e=+e,t=t>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;me(this,e,t,r,l,0)}let i=1,s=0;for(this[t]=e&255;++s<r&&(i*=256);)this[t+s]=e/i&255;return t+r};m.prototype.writeUintBE=m.prototype.writeUIntBE=function(e,t,r,o){if(e=+e,t=t>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;me(this,e,t,r,l,0)}let i=r-1,s=1;for(this[t+i]=e&255;--i>=0&&(s*=256);)this[t+i]=e/s&255;return t+r};m.prototype.writeUint8=m.prototype.writeUInt8=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,1,255,0),this[t]=e&255,t+1};m.prototype.writeUint16LE=m.prototype.writeUInt16LE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2};m.prototype.writeUint16BE=m.prototype.writeUInt16BE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2};m.prototype.writeUint32LE=m.prototype.writeUInt32LE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4};m.prototype.writeUint32BE=m.prototype.writeUInt32BE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function so(n,e,t,r,o){fo(e,r,o,n,t,7);let i=Number(e&BigInt(4294967295));n[t++]=i,i=i>>8,n[t++]=i,i=i>>8,n[t++]=i,i=i>>8,n[t++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return n[t++]=s,s=s>>8,n[t++]=s,s=s>>8,n[t++]=s,s=s>>8,n[t++]=s,t}function ao(n,e,t,r,o){fo(e,r,o,n,t,7);let i=Number(e&BigInt(4294967295));n[t+7]=i,i=i>>8,n[t+6]=i,i=i>>8,n[t+5]=i,i=i>>8,n[t+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return n[t+3]=s,s=s>>8,n[t+2]=s,s=s>>8,n[t+1]=s,s=s>>8,n[t]=s,t+8}m.prototype.writeBigUInt64LE=function(e,t=0){return so(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))};m.prototype.writeBigUInt64BE=function(e,t=0){return ao(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))};m.prototype.writeIntLE=function(e,t,r,o){if(e=+e,t=t>>>0,!o){let a=Math.pow(2,8*r-1);me(this,e,t,r,a-1,-a)}let i=0,s=1,l=0;for(this[t]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[t+i-1]!==0&&(l=1),this[t+i]=(e/s>>0)-l&255;return t+r};m.prototype.writeIntBE=function(e,t,r,o){if(e=+e,t=t>>>0,!o){let a=Math.pow(2,8*r-1);me(this,e,t,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[t+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[t+i+1]!==0&&(l=1),this[t+i]=(e/s>>0)-l&255;return t+r};m.prototype.writeInt8=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1};m.prototype.writeInt16LE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2};m.prototype.writeInt16BE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2};m.prototype.writeInt32LE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4};m.prototype.writeInt32BE=function(e,t,r){return e=+e,t=t>>>0,r||me(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};m.prototype.writeBigInt64LE=function(e,t=0){return so(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};m.prototype.writeBigInt64BE=function(e,t=0){return ao(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function lo(n,e,t,r,o,i){if(t+r>n.length)throw new RangeError("Index out of range");if(t<0)throw new RangeError("Index out of range")}function co(n,e,t,r,o){return e=+e,t=t>>>0,o||lo(n,e,t,4,34028234663852886e22,-34028234663852886e22),hn(n,e,t,r,23,4),t+4}m.prototype.writeFloatLE=function(e,t,r){return co(this,e,t,!0,r)};m.prototype.writeFloatBE=function(e,t,r){return co(this,e,t,!1,r)};function uo(n,e,t,r,o){return e=+e,t=t>>>0,o||lo(n,e,t,8,17976931348623157e292,-17976931348623157e292),hn(n,e,t,r,52,8),t+8}m.prototype.writeDoubleLE=function(e,t,r){return uo(this,e,t,!0,r)};m.prototype.writeDoubleBE=function(e,t,r){return uo(this,e,t,!1,r)};m.prototype.copy=function(e,t,r,o){if(!m.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),t>=e.length&&(t=e.length),t||(t=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(t<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-t<o-r&&(o=e.length-t+r);let i=o-r;return this===e?this.copyWithin(t,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),t),i};m.prototype.fill=function(e,t,r,o){if(typeof e=="string"){if(typeof t=="string"?(o=t,t=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!m.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(t<0||this.length<t||this.length<r)throw new RangeError("Out of range index");if(r<=t)return this;t=t>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=t;i<r;++i)this[i]=e;else{let s=m.isBuffer(e)?e:m.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-t;++i)this[i+t]=s[i%l]}return this};var Xe={};function vn(n,e,t){Xe[n]=class extends t{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${n}]`,this.stack,delete this.name}get code(){return n}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${n}]: ${this.message}`}}}vn("ERR_BUFFER_OUT_OF_BOUNDS",function(n){return n?`${n} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);vn("ERR_INVALID_ARG_TYPE",function(n,e){return`The "${n}" argument must be of type number. Received type ${typeof e}`},TypeError);vn("ERR_OUT_OF_RANGE",function(n,e,t){let r=`The value of "${n}" is out of range.`,o=t;return Number.isInteger(t)&&Math.abs(t)>2**32?o=eo(String(t)):typeof t=="bigint"&&(o=String(t),(t>BigInt(2)**BigInt(32)||t<-(BigInt(2)**BigInt(32)))&&(o=eo(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function eo(n){let e="",t=n.length,r=n[0]==="-"?1:0;for(;t>=r+4;t-=3)e=`_${n.slice(t-3,t)}${e}`;return`${n.slice(0,t)}${e}`}function Ls(n,e,t){et(e,"offset"),(n[e]===void 0||n[e+t]===void 0)&&_t(e,n.length-(t+1))}function fo(n,e,t,r,o,i){if(n>t||n<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${t}${s}`,new Xe.ERR_OUT_OF_RANGE("value",l,n)}Ls(r,o,i)}function et(n,e){if(typeof n!="number")throw new Xe.ERR_INVALID_ARG_TYPE(e,"number",n)}function _t(n,e,t){throw Math.floor(n)!==n?(et(n,t),new Xe.ERR_OUT_OF_RANGE(t||"offset","an integer",n)):e<0?new Xe.ERR_BUFFER_OUT_OF_BOUNDS:new Xe.ERR_OUT_OF_RANGE(t||"offset",`>= ${t?1:0} and <= ${e}`,n)}var xs=/[^+/0-9A-Za-z-_]/g;function Ms(n){if(n=n.split("=")[0],n=n.trim().replace(xs,""),n.length<2)return"";for(;n.length%4!==0;)n=n+"=";return n}function yn(n,e){e=e||1/0;let t,r=n.length,o=null,i=[];for(let s=0;s<r;++s){if(t=n.charCodeAt(s),t>55295&&t<57344){if(!o){if(t>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=t;continue}if(t<56320){(e-=3)>-1&&i.push(239,191,189),o=t;continue}t=(o-55296<<10|t-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,t<128){if((e-=1)<0)break;i.push(t)}else if(t<2048){if((e-=2)<0)break;i.push(t>>6|192,t&63|128)}else if(t<65536){if((e-=3)<0)break;i.push(t>>12|224,t>>6&63|128,t&63|128)}else if(t<1114112){if((e-=4)<0)break;i.push(t>>18|240,t>>12&63|128,t>>6&63|128,t&63|128)}else throw new Error("Invalid code point")}return i}function ks(n){let e=[];for(let t=0;t<n.length;++t)e.push(n.charCodeAt(t)&255);return e}function Rs(n,e){let t,r,o,i=[];for(let s=0;s<n.length&&!((e-=2)<0);++s)t=n.charCodeAt(s),r=t>>8,o=t%256,i.push(o),i.push(r);return i}function po(n){return Yr(Ms(n))}function jt(n,e,t,r){let o;for(o=0;o<r&&!(o+t>=e.length||o>=n.length);++o)e[o+t]=n[o];return o}var Os=function(){let n="0123456789abcdef",e=new Array(256);for(let t=0;t<16;++t){let r=t*16;for(let o=0;o<16;++o)e[r+o]=n[t]+n[o]}return e}();var tn={};is(tn,{ArtMethod:()=>Zt,ArtStackVisitor:()=>er,DVM_JNI_ENV_OFFSET_SELF:()=>Po,HandleVector:()=>St,VariableSizedHandleScope:()=>wt,backtrace:()=>_r,deoptimizeBootImage:()=>Er,deoptimizeEverything:()=>br,deoptimizeMethod:()=>yr,ensureClassInitialized:()=>rc,getAndroidApiLevel:()=>ne,getAndroidVersion:()=>It,getApi:()=>G,getArtApexVersion:()=>lr,getArtClassSpec:()=>dr,getArtFieldSpec:()=>Xt,getArtMethodSpec:()=>be,getArtThreadFromEnv:()=>en,getArtThreadSpec:()=>rt,makeArtClassLoaderVisitor:()=>hr,makeArtClassVisitor:()=>pr,makeMethodMangler:()=>Kc,makeObjectVisitorPredicate:()=>Sr,revertGlobalPatches:()=>mr,translateMethod:()=>Yc,withAllArtThreadsSuspended:()=>fr,withRunnableArtThread:()=>Ae});var{pageSize:Sn,pointerSize:Ps}=Process,wn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Sn/e,this.pages=[],this.free=[]}allocateSlice(e,t){let r=e.near===void 0,o=t===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(t<Sn){let{free:i}=this,s=i.length,l=o?null:ptr(t-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),f=o||c.and(l).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let t=Memory.alloc(Sn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=t.add(i*r);this.free.push(s)}return this.pages.push(t),t}_isSliceNear(e,t){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=t,s=ho(o.sub(e)),l=ho(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function ho(n){let e=Ps===4?31:63,t=ptr(1).shl(e).not();return n.and(t)}function In(n){return new wn(n)}function he(n,e){if(e!==0)throw new Error(n+" failed: "+e)}var Ft={v1_0:805371904,v1_2:805372416},Dt={canTagObjects:1},{pointerSize:js}=Process,Fs={exceptions:"propagate"};function Oe(n,e){this.handle=n,this.vm=e,this.vtable=n.readPointer()}Oe.prototype.deallocate=mt(47,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});Oe.prototype.getLoadedClasses=mt(78,"int32",["pointer","pointer","pointer"],function(n,e,t){let r=n(this.handle,e,t);he("EnvJvmti::getLoadedClasses",r)});Oe.prototype.iterateOverInstancesOfClass=mt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(n,e,t,r,o){let i=n(this.handle,e,t,r,o);he("EnvJvmti::iterateOverInstancesOfClass",i)});Oe.prototype.getObjectsWithTags=mt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(n,e,t,r,o,i){let s=n(this.handle,e,t,r,o,i);he("EnvJvmti::getObjectsWithTags",s)});Oe.prototype.addCapabilities=mt(142,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});function mt(n,e,t,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((n-1)*js).readPointer(),e,t,Fs));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Pe(n,e,{limit:t}){let r=n,o=null;for(let i=0;i!==t;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function de(n){let e=null,t=!1;return function(...r){return t||(e=n(...r),t=!0),e}}function b(n,e){this.handle=n,this.vm=e}var Ut=Process.pointerSize,De=2,Ds=28,Us=34,Vs=37,Bs=40,zs=43,$s=46,Gs=49,Js=52,Hs=55,Zs=58,qs=61,Ws=64,Ks=67,Ys=70,Qs=73,Xs=76,ea=79,ta=82,na=85,ra=88,oa=91,ia=114,sa=117,aa=120,la=123,ca=126,da=129,ua=132,fa=135,pa=138,ha=141,_a=95,ma=96,ga=97,ya=98,ba=99,Ea=100,va=101,Sa=102,wa=103,Ia=104,Aa=105,Ca=106,Ta=107,Na=108,La=109,xa=110,Ma=111,ka=112,Ra=145,Oa=146,Pa=147,ja=148,Fa=149,Da=150,Ua=151,Va=152,Ba=153,za=154,$a=155,Ga=156,Ja=157,Ha=158,Za=159,qa=160,Wa=161,Ka=162,Ya={pointer:Us,uint8:Vs,int8:Bs,uint16:zs,int16:$s,int32:Gs,int64:Js,float:Hs,double:Zs,void:qs},Qa={pointer:Ws,uint8:Ks,int8:Ys,uint16:Qs,int16:Xs,int32:ea,int64:ta,float:na,double:ra,void:oa},Xa={pointer:ia,uint8:sa,int8:aa,uint16:la,int16:ca,int32:da,int64:ua,float:fa,double:pa,void:ha},el={pointer:_a,uint8:ma,int8:ga,uint16:ya,int16:ba,int32:Ea,int64:va,float:Sa,double:wa},tl={pointer:Ia,uint8:Aa,int8:Ca,uint16:Ta,int16:Na,int32:La,int64:xa,float:Ma,double:ka},nl={pointer:Ra,uint8:Oa,int8:Pa,uint16:ja,int16:Fa,int32:Da,int64:Ua,float:Va,double:Ba},rl={pointer:za,uint8:$a,int8:Ga,uint16:Ja,int16:Ha,int32:Za,int64:qa,float:Wa,double:Ka},mo={exceptions:"propagate"},An=null,jn=[];b.dispose=function(n){jn.forEach(n.deleteGlobalRef,n),jn=[]};function Je(n){return jn.push(n),n}function Vt(n){return An===null&&(An=n.handle.readPointer()),An}function L(n,e,t,r){let o=null;return function(){o===null&&(o=new NativeFunction(Vt(this).add(n*Ut).readPointer(),e,t,mo));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}b.prototype.getVersion=L(4,"int32",["pointer"],function(n){return n(this.handle)});b.prototype.findClass=L(6,"pointer",["pointer","pointer"],function(n,e){let t=n(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),t});b.prototype.throwIfExceptionPending=function(){let n=this.exceptionOccurred();if(n.isNull())return;this.exceptionClear();let e=this.newGlobalRef(n);this.deleteLocalRef(n);let t=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(t);this.deleteLocalRef(t);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,ol(this.vm,e)),o};function ol(n,e){return function(){n.perform(t=>{t.deleteGlobalRef(e)})}}b.prototype.fromReflectedMethod=L(7,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.fromReflectedField=L(8,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.toReflectedMethod=L(9,"pointer",["pointer","pointer","pointer","uint8"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.getSuperclass=L(10,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.isAssignableFrom=L(11,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});b.prototype.toReflectedField=L(12,"pointer",["pointer","pointer","pointer","uint8"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.throw=L(13,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.exceptionOccurred=L(15,"pointer",["pointer"],function(n){return n(this.handle)});b.prototype.exceptionDescribe=L(16,"void",["pointer"],function(n){n(this.handle)});b.prototype.exceptionClear=L(17,"void",["pointer"],function(n){n(this.handle)});b.prototype.pushLocalFrame=L(19,"int32",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.popLocalFrame=L(20,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.newGlobalRef=L(21,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.deleteGlobalRef=L(22,"void",["pointer","pointer"],function(n,e){n(this.handle,e)});b.prototype.deleteLocalRef=L(23,"void",["pointer","pointer"],function(n,e){n(this.handle,e)});b.prototype.isSameObject=L(24,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});b.prototype.newLocalRef=L(25,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.allocObject=L(27,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getObjectClass=L(31,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.isInstanceOf=L(32,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});b.prototype.getMethodId=L(33,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getFieldId=L(94,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getIntField=L(100,"int32",["pointer","pointer","pointer"],function(n,e,t){return n(this.handle,e,t)});b.prototype.getStaticMethodId=L(113,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getStaticFieldId=L(144,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getStaticIntField=L(150,"int32",["pointer","pointer","pointer"],function(n,e,t){return n(this.handle,e,t)});b.prototype.getStringLength=L(164,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getStringChars=L(165,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.releaseStringChars=L(166,"void",["pointer","pointer","pointer"],function(n,e,t){n(this.handle,e,t)});b.prototype.newStringUtf=L(167,"pointer",["pointer","pointer"],function(n,e){let t=Memory.allocUtf8String(e);return n(this.handle,t)});b.prototype.getStringUtfChars=L(169,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.releaseStringUtfChars=L(170,"void",["pointer","pointer","pointer"],function(n,e,t){n(this.handle,e,t)});b.prototype.getArrayLength=L(171,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.newObjectArray=L(172,"pointer",["pointer","int32","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.getObjectArrayElement=L(173,"pointer",["pointer","pointer","int32"],function(n,e,t){return n(this.handle,e,t)});b.prototype.setObjectArrayElement=L(174,"void",["pointer","pointer","int32","pointer"],function(n,e,t,r){n(this.handle,e,t,r)});b.prototype.newBooleanArray=L(175,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newByteArray=L(176,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newCharArray=L(177,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newShortArray=L(178,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newIntArray=L(179,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newLongArray=L(180,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newFloatArray=L(181,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newDoubleArray=L(182,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.getBooleanArrayElements=L(183,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getByteArrayElements=L(184,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getCharArrayElements=L(185,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getShortArrayElements=L(186,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getIntArrayElements=L(187,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getLongArrayElements=L(188,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getFloatArrayElements=L(189,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getDoubleArrayElements=L(190,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.releaseBooleanArrayElements=L(191,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseByteArrayElements=L(192,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseCharArrayElements=L(193,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseShortArrayElements=L(194,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseIntArrayElements=L(195,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseLongArrayElements=L(196,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseFloatArrayElements=L(197,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.releaseDoubleArrayElements=L(198,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,De)});b.prototype.getByteArrayRegion=L(200,"void",["pointer","pointer","int","int","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setBooleanArrayRegion=L(207,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setByteArrayRegion=L(208,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setCharArrayRegion=L(209,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setShortArrayRegion=L(210,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setIntArrayRegion=L(211,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setLongArrayRegion=L(212,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setFloatArrayRegion=L(213,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setDoubleArrayRegion=L(214,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.registerNatives=L(215,"int32",["pointer","pointer","pointer","int32"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.monitorEnter=L(217,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.monitorExit=L(218,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getDirectBufferAddress=L(230,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getObjectRefType=L(232,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});var _o=new Map;function Bt(n,e,t,r){return Dn(this,"p",sl,n,e,t,r)}function Fn(n,e,t,r){return Dn(this,"v",al,n,e,t,r)}function il(n,e,t,r){return Dn(this,"n",ll,n,e,t,r)}function Dn(n,e,t,r,o,i,s){if(s!==void 0)return t(n,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=_o.get(l);return a===void 0&&(a=t(n,r,o,i,mo),_o.set(l,a)),a}function sl(n,e,t,r,o){return new NativeFunction(Vt(n).add(e*Ut).readPointer(),t,["pointer","pointer","pointer"].concat(r),o)}function al(n,e,t,r,o){return new NativeFunction(Vt(n).add(e*Ut).readPointer(),t,["pointer","pointer","pointer","..."].concat(r),o)}function ll(n,e,t,r,o){return new NativeFunction(Vt(n).add(e*Ut).readPointer(),t,["pointer","pointer","pointer","pointer","..."].concat(r),o)}b.prototype.constructor=function(n,e){return Fn.call(this,Ds,"pointer",n,e)};b.prototype.vaMethod=function(n,e,t){let r=Ya[n];if(r===void 0)throw new Error("Unsupported type: "+n);return Fn.call(this,r,n,e,t)};b.prototype.nonvirtualVaMethod=function(n,e,t){let r=Qa[n];if(r===void 0)throw new Error("Unsupported type: "+n);return il.call(this,r,n,e,t)};b.prototype.staticVaMethod=function(n,e,t){let r=Xa[n];if(r===void 0)throw new Error("Unsupported type: "+n);return Fn.call(this,r,n,e,t)};b.prototype.getField=function(n){let e=el[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Bt.call(this,e,n,[])};b.prototype.getStaticField=function(n){let e=nl[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Bt.call(this,e,n,[])};b.prototype.setField=function(n){let e=tl[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Bt.call(this,e,"void",[n])};b.prototype.setStaticField=function(n){let e=rl[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Bt.call(this,e,"void",[n])};var Cn=null;b.prototype.javaLangClass=function(){if(Cn===null){let n=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,n);Cn={handle:Je(this.newGlobalRef(n)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(n)}}return Cn};var Tn=null;b.prototype.javaLangObject=function(){if(Tn===null){let n=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,n);Tn={handle:Je(this.newGlobalRef(n)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(n)}}return Tn};var Nn=null;b.prototype.javaLangReflectConstructor=function(){if(Nn===null){let n=this.findClass("java/lang/reflect/Constructor");try{Nn={getGenericParameterTypes:this.getMethodId(n,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return Nn};var Ln=null;b.prototype.javaLangReflectMethod=function(){if(Ln===null){let n=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,n);Ln={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(n)}}return Ln};var xn=null;b.prototype.javaLangReflectField=function(){if(xn===null){let n=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,n);xn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(n)}}return xn};var Mn=null;b.prototype.javaLangReflectTypeVariable=function(){if(Mn===null){let n=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,n);Mn={handle:Je(this.newGlobalRef(n)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(n)}}return Mn};var kn=null;b.prototype.javaLangReflectWildcardType=function(){if(kn===null){let n=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,n);kn={handle:Je(this.newGlobalRef(n)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return kn};var Rn=null;b.prototype.javaLangReflectGenericArrayType=function(){if(Rn===null){let n=this.findClass("java/lang/reflect/GenericArrayType");try{Rn={handle:Je(this.newGlobalRef(n)),getGenericComponentType:this.getMethodId(n,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return Rn};var On=null;b.prototype.javaLangReflectParameterizedType=function(){if(On===null){let n=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,n);On={handle:Je(this.newGlobalRef(n)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return On};var Pn=null;b.prototype.javaLangString=function(){if(Pn===null){let n=this.findClass("java/lang/String");try{Pn={handle:Je(this.newGlobalRef(n))}}finally{this.deleteLocalRef(n)}}return Pn};b.prototype.getClassName=function(n){let e=this.vaMethod("pointer",[])(this.handle,n,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};b.prototype.getObjectClassName=function(n){let e=this.getObjectClass(n);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};b.prototype.getActualTypeArgument=function(n){let e=this.vaMethod("pointer",[])(this.handle,n,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};b.prototype.getTypeNameFromFirstTypeElement=function(n){if(this.getArrayLength(n)>0){let t=this.getObjectArrayElement(n,0);try{return this.getTypeName(t)}finally{this.deleteLocalRef(t)}}else return"java.lang.Object"};b.prototype.getTypeName=function(n,e){let t=this.vaMethod("pointer",[]);if(this.isInstanceOf(n,this.javaLangClass().handle))return this.getClassName(n);if(this.isInstanceOf(n,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(n);if(this.isInstanceOf(n,this.javaLangReflectParameterizedType().handle)){let r=t(this.handle,n,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(n)+">"),o}else return this.isInstanceOf(n,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(n,this.javaLangReflectWildcardType().handle),"java.lang.Object"};b.prototype.getArrayTypeName=function(n){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(n,this.javaLangClass().handle))return this.getClassName(n);if(this.isInstanceOf(n,this.javaLangReflectGenericArrayType().handle)){let t=e(this.handle,n,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(t)+";"}finally{this.deleteLocalRef(t)}}else return"[Ljava.lang.Object;"};b.prototype.stringFromJni=function(n){let e=this.getStringChars(n);if(e.isNull())throw new Error("Unable to access string");try{let t=this.getStringLength(n);return e.readUtf16String(t)}finally{this.releaseStringChars(n,e)}};var go=65542,tt=Process.pointerSize,Un=Process.getCurrentThreadId(),He=new Map,gt=new Map;function xe(n){let e=n.vm,t=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};t=new NativeFunction(l.add(4*tt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*tt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*tt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),He.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===Un;if(p||this.unlink(a),!f&&!p){let u=He.get(a);He.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(tt);return he("VM::AttachCurrentThread",t(e,l,NULL)),new b(l.readPointer(),this)},this.detachCurrentThread=function(){he("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();He.has(l)&&He.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(tt),c=o(e,a,go);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return he("VM::GetEnv",c),new b(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(go);return l===null?null:new b(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(tt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=gt.get(l);c===void 0?gt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=gt.get(l);a[1]===1?gt.delete(l):a[1]--};function s(l){let a=gt.get(l);return a===void 0?null:a[0]}i.call(this)}xe.dispose=function(n){He.get(Un)===!0&&(He.delete(Un),n.detachCurrentThread())};var cl=4,v=Process.pointerSize,{readU32:dl,readPointer:ul,writeU32:fl,writePointer:pl}=NativePointer.prototype,hl=1,_l=8,ml=16,Jt=256,gl=524288,yl=2097152,Oo=1073741824,bl=524288,El=134217728,yo=1048576,vl=2097152,Sl=268435456,wl=268435456,Il=0,Kn=3,Yn=5,ar=ptr(1).not(),Al=2147467263,Cl=4294963200,Qt=17*v,Tl=18*v,Po=12,Nl=112,Ll=116,xl=0,Bn=56,bo=4,Ml=8,kl=10,Rl=12,Ol=14,Pl=28,jl=36,Fl=0,Dl=1,Ul=2,Vl=3,Bl=4,zl=5,$l=6,Gl=7,Eo=2147483648,Jl=28,vt=3*v,Hl=3*v,Zl=1,ql=1,jo=de(ic),Wl=de(yc),be=de(Ec),rt=de(vc),Kl=de(Sc),Yl=de(Mc),It=de(Cc),Fo=de(Tc),ne=de(Nc),lr=de(Lc),Ql=de(Pc),Xl=Process.arch==="ia32"?vd:Ed,K={exceptions:"propagate"},yt={},zn=null,$n=null,Do=null,ie=null,cr=[],Ht=new Map,Uo=[],Gn=null,vo=0,So=!1,wo=!1,bt=null,ec=[],Jn=null,zt=null;function G(){return zn===null&&(zn=tc()),zn}function tc(){let n=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(n.length===0)return null;let e=n[0],t=e.name.indexOf("art")!==-1?"art":"dalvik",r=t==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:t,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],K)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],K)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ne()>=26?_=Xl(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],K),this["art::JavaVMExt::DecodeGlobal"]=function(h,g,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],K);this["art::ThreadList::SuspendAll"]=function(h,g,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],K);this["art::ClassLinker::VisitClasses"]=function(h,g){_(h,g,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],K);this["art::gc::Heap::GetInstances"]=function(h,g,y,E,A){_(h,g,y,0,E,A)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Gt(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Oc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Gt(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Gt(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Gt(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],K)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],K);this["art::mirror::Object::Clone"]=function(h,g){let y=NULL;return _(h,g,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],K);this["art::mirror::Object::Clone"]=function(h,g){return _(h,g,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],K);this["art::Instrumentation::DeoptimizeEverything"]=function(h,g){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],K):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(v),f=Memory.alloc(cl);if(he("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ne(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(v).readPointer();o.artRuntime=h;let g=jo(o),y=g.offset,E=y.instrumentation;o.artInstrumentation=E!==null?h.add(E):null,lr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let T=h.add(y.classLinker).readPointer(),k=bc(h,g).offset,P=T.add(k.quickResolutionTrampoline).readPointer(),M=T.add(k.quickImtConflictTrampoline).readPointer(),x=T.add(k.quickGenericJniTrampoline).readPointer(),S=T.add(k.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:T,quickResolutionTrampoline:P,quickImtConflictTrampoline:M,quickGenericJniTrampoline:x,quickToInterpreterBridgeTrampoline:S};let N=new xe(o);o.artQuickGenericJniTrampoline=Hn(x,N),o.artQuickToInterpreterBridge=Hn(S,N),o.artQuickResolutionTrampoline=Hn(P,N),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=hd(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=_d(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ie=Dc(o,N),bd(o);let R=null;Object.defineProperty(o,"jvmti",{get(){return R===null&&(R=[nc(N,this.artRuntime)]),R[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],K),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],K),Do=r?rr:or,o}function nc(n,e){let t=null;return n.perform(()=>{let r=G().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(v);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Ft.v1_2|1073741824,a=n.tryGetEnvHandle(l);if(a===null)return;t=new Oe(a,n);let c=Memory.alloc(8);c.writeU64(Dt.canTagObjects),t.addCapabilities(c)!==0&&(t=null)}),t}function rc(n,e){G().flavor==="art"&&n.getClassName(e)}function oc(n){return{offset:v===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function ic(n){let e=n.vm,t=n.artRuntime,r=v===4?200:384,o=r+100*v,i=ne(),s=Fo(),{isApiLevel34OrApexEquivalent:l}=n,a=null;for(let d=r;d!==o;d+=v)if(t.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*v],u=d-v):i>=30||s==="R"?(p=[d-3*v,d-4*v],u=d-v):i>=29?p=[d-2*v]:i>=27?p=[d-vt-3*v]:p=[d-vt-2*v];for(let _ of p){let h=_-v,g=h-v,y;l?y=g-9*v:i>=24?y=g-8*v:i>=23?y=g-7*v:y=g-4*v;let E={offset:{heap:y,threadList:g,internTable:h,classLinker:_,jniIdManager:u}};if(Vo(t,E)!==null){a=E;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=lr()>=36e7;return a.offset.instrumentation=c?uc(n):ac(n),a.offset.jniIdsIndirection=_c(n),a}var sc={ia32:Io,x64:Io,arm:lc,arm64:cc};function ac(n){let e=n["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Pe(e,sc[Process.arch],{limit:30})}function Io(n){if(n.mnemonic!=="lea")return null;let e=n.operands[1].value.disp;return e<256||e>1024?null:e}function lc(n){if(n.mnemonic!=="add.w")return null;let e=n.operands;if(e.length!==3)return null;let t=e[2];return t.type!=="imm"?null:t.value}function cc(n){if(n.mnemonic!=="add")return null;let e=n.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let t=e[2];if(t.type!=="imm")return null;let r=t.value.valueOf();return r<256||r>1024?null:r}var dc={ia32:Ao,x64:Ao,arm:fc,arm64:pc};function uc(n){let e=n["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Pe(e,dc[Process.arch],{limit:30})}function Ao(n){if(n.mnemonic!=="mov")return null;let e=n.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function fc(n){return null}function pc(n){if(n.mnemonic!=="ldr")return null;let e=n.operands;if(e[0].value==="x0")return null;let t=e[1].value;if(t.base!=="x0")return null;let r=t.disp;return r<256||r>1024?null:r}var hc={ia32:Co,x64:Co,arm:mc,arm64:gc};function _c(n){let e=n.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let t=Pe(e,hc[Process.arch],{limit:20});if(t===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return t}function Co(n){return n.mnemonic==="cmp"?n.operands[0].value.disp:null}function mc(n){return n.mnemonic==="ldr.w"?n.operands[1].value.disp:null}function gc(n,e){if(e===null)return null;let{mnemonic:t}=n,{mnemonic:r}=e;return t==="cmp"&&r==="ldr"||t==="bl"&&r==="str"?e.operands[1].value.disp:null}function yc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${v}-${ne()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function bc(n,e){let t=Vo(n,e);if(t===null)throw new Error("Unable to determine ClassLinker field offsets");return t}function Vo(n,e){if($n!==null)return $n;let{classLinker:t,internTable:r}=e.offset,o=n.add(t).readPointer(),i=n.add(r).readPointer(),s=v===4?100:200,l=s+100*v,a=ne(),c=null;for(let d=s;d!==l;d+=v)if(o.add(d).readPointer().equals(i)){let p;a>=30||Fo()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*v,_;a>=23?_=u-2*v:_=u-3*v,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-v,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+v}};break}return c!==null&&($n=c),c}function dr(n){let t=null;return n.perform(r=>{let o=Xt(n),i=be(n),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:v,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,_)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let g=_===4?h.readU32():h.readU64().valueOf();return g<=0?null:{length:g,data:h.add(_)}},c=(p,u,_,h)=>{try{let g=a(p,u,h.artArrayLengthSize);if(g===null)return!1;let y=Math.min(g.length,h.artArrayMax);for(let E=0;E!==y;E++)if(g.data.add(E*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Ae(n,r,x=>{p=G()["art::JavaVMExt::DecodeGlobal"](n,x,f)});let u=Lo(r.getFieldId(f,"name","Ljava/lang/String;")),_=Lo(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,g=-1;for(let x=0;x!==256;x+=4)h===-1&&c(p,x,_,s)&&(h=x),g===-1&&c(p,x,u,s)&&(g=x);if(g===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=g!==h?h:0,E=g,A=-1,T=gr(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let x=0;x!==256;x+=4)A===-1&&c(p,x,T,l)&&(A=x);if(A===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let k=-1,M=a(p,A,l.artArrayLengthSize).length;for(let x=A;x!==256;x+=4)if(p.add(x).readU16()===M){k=x;break}if(k===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");t={offset:{ifields:E,methods:A,sfields:y,copiedMethodsOffset:k}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),t}function Ec(n){let e=G(),t;return n.perform(r=>{let o=r.findClass("android/os/Process"),i=gr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ne(),d=c<=21?8:v,f=hl|_l|ml|Jt,p=~(Oo|Sl|vl)>>>0,u=null,_=null,h=2;for(let E=0;E!==64&&h!==0;E+=4){let A=i.add(E);if(u===null){let T=A.readPointer();T.compare(l)>=0&&T.compare(a)<0&&(u=E,h--)}_===null&&(A.readU32()&p)===f&&(_=E,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let g=u+d;t={size:c<=21?g+32:g+v,offset:{jniCode:u,quickCode:g,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(t.offset.interpreterCode=u-d)}),t}function Xt(n){let e=ne();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function vc(n){let e=ne(),t;return n.perform(r=>{let o=en(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,f=null;for(let p=144;p!==256;p+=v)if(o.add(p).readPointer().equals(i)){l=p-6*v,d=p-4*v,f=p+2*v,e<=22&&(l-=v,s=l-v-9*8-3*4,a=p+6*v,d-=v,f-=v),c=p+9*v,e<=22&&(c+=2*v+4,v===8&&(c+=4)),e>=23&&(c+=v);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");t={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:f}}}),t}function Sc(){return ne()>=23?{offset:{topQuickFrame:0,link:v}}:{offset:{topQuickFrame:2*v,link:0}}}var wc={ia32:To,x64:To,arm:Ic,arm64:Ac};function Hn(n,e){let t;return e.perform(r=>{let o=en(r),i=wc[Process.arch],s=Instruction.parse(n),l=i(s);l!==null?t=o.add(l).readPointer():t=n}),t}function To(n){return n.mnemonic==="jmp"?n.operands[0].value.disp:null}function Ic(n){return n.mnemonic==="ldr.w"?n.operands[1].value.disp:null}function Ac(n){return n.mnemonic==="ldr"?n.operands[1].value.disp:null}function en(n){return n.handle.add(v).readPointer()}function Cc(){return ur("ro.build.version.release")}function Tc(){return ur("ro.build.version.codename")}function Nc(){return parseInt(ur("ro.build.version.sdk"),10)}function Lc(){try{let n=File.readAllText("/proc/self/mountinfo"),e=null,t=new Map;for(let o of n.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?t.set(l,s.split("@")[1]):e=l}let r=t.get(e);return r!==void 0?parseInt(r):No()}catch{return No()}}function No(){return ne()*1e7}var Zn=null,xc=92;function ur(n){Zn===null&&(Zn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],K));let e=Memory.alloc(xc);return Zn(Memory.allocUtf8String(n),e),e.readUtf8String()}function Ae(n,e,t){let r=Yl(n,e),o=en(e).toString();if(yt[o]=t,r(e.handle),yt[o]!==void 0)throw delete yt[o],new Error("Unable to perform state transition; please file a bug")}function Mc(n,e){let t=new NativeCallback(kc,"void",["pointer"]);return $o(n,e,t)}function kc(n){let e=n.toString(),t=yt[e];delete yt[e],t(n)}function fr(n){let e=G(),t=e.artThreadList;e["art::ThreadList::SuspendAll"](t,Memory.allocUtf8String("frida"),!1?1:0);try{n()}finally{e["art::ThreadList::ResumeAll"](t)}}var Qn=class{constructor(e){let t=Memory.alloc(4*v),r=t.add(v);t.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*v).writePointer(o),this.handle=t,this._onVisit=o}};function pr(n){return G()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Qn(n):new NativeCallback(t=>n(t)===!0?1:0,"bool",["pointer","pointer"])}var Xn=class{constructor(e){let t=Memory.alloc(4*v),r=t.add(v);t.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*v).writePointer(o),this.handle=t,this._onVisit=o}};function hr(n){return new Xn(n)}var Rc={"include-inlined-frames":0,"skip-inlined-frames":1},er=class{constructor(e,t,r,o=0,i=!0){let s=G(),l=512,a=3*v,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,t,Rc[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*v).writePointer(f),this.handle=c,this._onVisitFrame=f;let p=c.add(v===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(v),this._curQuickFramePc=p.add(2*v),this._curOatQuickMethodHeader=p.add(3*v),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){G()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Zt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Kt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Zt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let t=new Kt;return G()["art::ArtMethod::PrettyMethod"](t,this.handle,e?1:0),t.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Oc(n){return function(e){let t=Memory.alloc(12);return Ql(n)(t,e),{frameSizeInBytes:t.readU32(),coreSpillMask:t.add(4).readU32(),fpSpillMask:t.add(8).readU32()}}}function Pc(n){let e=NULL;switch(Process.arch){case"ia32":e=nt(32,t=>{t.putMovRegRegOffsetPtr("ecx","esp",4),t.putMovRegRegOffsetPtr("edx","esp",8),t.putCallAddressWithArguments(n,["ecx","edx"]),t.putMovRegReg("esp","ebp"),t.putPopReg("ebp"),t.putRet()});break;case"x64":e=nt(32,t=>{t.putPushReg("rdi"),t.putCallAddressWithArguments(n,["rsi"]),t.putPopReg("rdi"),t.putMovRegPtrReg("rdi","rax"),t.putMovRegOffsetPtrReg("rdi",8,"edx"),t.putRet()});break;case"arm":e=nt(16,t=>{t.putCallAddressWithArguments(n,["r0","r1"]),t.putPopRegs(["r0","lr"]),t.putMovRegReg("pc","lr")});break;case"arm64":e=nt(64,t=>{t.putPushRegReg("x0","lr"),t.putCallAddressWithArguments(n,["x1"]),t.putPopRegReg("x2","lr"),t.putStrRegRegOffset("x0","x2",0),t.putStrRegRegOffset("w1","x2",8),t.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],K)}var jc={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},tr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function nt(n,e){Gn===null&&(Gn=Memory.alloc(Process.pageSize));let t=Gn.add(vo),r=Process.arch,o=tr[r];return Memory.patchCode(t,n,i=>{let s=new o(i,{pc:t});if(e(s),s.flush(),s.offset>n)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${n}`)}),vo+=n,r==="arm"?t.or(1):t}function Fc(n,e){Uc(e),Gc(e)}function Dc(n,e){let t=rt(e).offset,r=Kl().offset,o=`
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
`,i=8,s=v,l=v,a=v,d=Memory.alloc(i+s+l+a),f=d.add(i),p=f.add(s),u=p.add(l),_=n.find(v===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),g={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],g),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],g),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],g),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],g),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],g),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],g),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Uc(n){wo||(wo=!0,Vc(n),Bc(),zc(),$c())}function Vc(n){let e=G();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Wt(r);o.activate(n),Uo.push(o)})}function Bc(){let n=G(),e=ne(),{isApiLevel34OrApexEquivalent:t}=n,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!t)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(t)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=n.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ie.hooks.Interpreter.doCall)}function zc(){let n=G(),t=n.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(t===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=n,i=be(n.vm).offset.quickCode;Interceptor.attach(t,{onLeave(){ie.replacedMethods.synchronize(i,r,o)}})}function $c(){let n=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=G(),t=e.module;for(let[r,o]of n){let i=t.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=be(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ie.replacedMethods.synchronize(c,l,a)});return}}function Gc(n){if(So)return;if(So=!0,!Hc()){let{getOatQuickMethodHeaderImpl:i}=ie;if(i===null)return;try{Interceptor.replace(i,ie.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ne(),t=null,r=G();e>28?t=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(t=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),t!==null&&Interceptor.attach(t,ie.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ie.hooks.Gc.runFlip)}var Jc={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:qn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:qn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:qn}],instrument:qc},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Wn},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Wn},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Wn}],instrument:Wc}};function qn({address:n,size:e}){let t=Instruction.parse(n.or(1)),[r,o]=t.operands,i=o.value.base,s=r.value,l=Instruction.parse(t.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,f;return l.mnemonic==="beq"?(d=c,f=a):(d=a,f=c),Pe(d.or(1),p,{limit:3});function p(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:g}=u.operands[1].value;return h===i&&g===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function Wn({address:n,size:e}){let[t,r]=Instruction.parse(n).operands,o=r.value.base,i="x"+t.value.substring(1),s=Instruction.parse(n.add(8)),l=ptr(s.operands[0].value),a=n.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Pe(c,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:_}=p.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Hc(){if(ne()<31)return!1;let n=Jc[Process.arch];if(n===void 0)return!1;let e=n.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Zc})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),t=[];for(let{base:r,size:o}of G().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});t.push(...a)}return t.length===0?!1:(t.forEach(n.instrument),!0)}function Zc(){return{}}var qt=class{constructor(e,t,r){this.address=e,this.size=t,this.originalCode=e.readByteArray(t),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function qc({address:n,size:e,validationResult:t}){let{methodReg:r,target:o}=t,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(n,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(ie.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(n.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),cr.push(new qt(n,s,i)),Memory.patchCode(n,s,l=>{let a=new ThumbWriter(l,{pc:n});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Wc({address:n,size:e,validationResult:t}){let{methodReg:r,scratchReg:o,target:i}=t,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(n,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let _=0;_!==f;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ie.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=f-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),cr.push(new qt(n,e,s)),Memory.patchCode(n,e,l=>{let a=new Arm64Writer(l,{pc:n});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function Kc(n){return new Do(n)}function Yc(n){return ie.replacedMethods.translate(n)}function _r(n,e={}){let{limit:t=16}=e,r=n.getEnv();return bt===null&&(bt=Qc(n,r)),bt.backtrace(r,t)}function Qc(n,e){let t=G(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:t["art::Thread::GetLongJumpContext"]??t["art::Context::Create"],art_stack_visitor_init:t["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:t["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:t["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:t["art::StackVisitor::DescribeLocation"],translate_method:ie.replacedMethods.translate,translate_location:t["art::Monitor::TranslateLocation"],get_class_location:t["art::mirror::Class::GetLocation"],cxx_delete:t.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],K),s=new NativeFunction(o._destroy,"void",["pointer"],K),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=$o(n,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let _=i(p,u),h=new nr(_);return Script.bindWeak(h,f.bind(null,_)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var nr=class{constructor(e){this.handle=e}get id(){return bt.getId(this.handle)}get frames(){return bt.getFrames(this.handle)}};function mr(){Ht.forEach(n=>{n.vtablePtr.writePointer(n.vtable),n.vtableCountPtr.writeS32(n.vtableCount)}),Ht.clear();for(let n of Uo.splice(0))n.deactivate();for(let n of cr.splice(0))n.revert()}function gr(n){return Bo(n,"art::jni::JniIdManager::DecodeMethodId")}function Lo(n){return Bo(n,"art::jni::JniIdManager::DecodeFieldId")}function Bo(n,e){let t=G(),r=jo(t).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=t.artRuntime;if(s.add(i).readInt()!==Il){let a=s.add(o).readPointer();return t[e](a,n)}}return n}var Xc={ia32:ed,x64:td,arm:nd,arm64:rd};function ed(n,e,t,r,o){let i=rt(o).offset,s=be(o).offset,l;return Memory.patchCode(n,128,a=>{let c=new X86Writer(a,{pc:n}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(f),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ie.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<t&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function td(n,e,t,r,o){let i=rt(o).offset,s=be(o).offset,l;return Memory.patchCode(n,256,a=>{let c=new X86Writer(a,{pc:n}),d=new X86Relocator(e,c),f=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(f),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ie.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<t&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function nd(n,e,t,r,o){let i=be(o).offset,s=e.and(ar),l;return Memory.patchCode(n,128,a=>{let c=new ThumbWriter(a,{pc:n}),d=new ThumbRelocator(s,c),f=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(f),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ie.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<t&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function rd(n,e,t,{availableScratchRegs:r},o){let i=be(o).offset,s;return Memory.patchCode(n,256,l=>{let a=new Arm64Writer(l,{pc:n}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ie.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<t&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var od={ia32:xo,x64:xo,arm:id,arm64:sd};function xo(n,e,t){Memory.patchCode(n,16,r=>{let o=new X86Writer(r,{pc:n});o.putJmpAddress(e),o.flush()})}function id(n,e,t){let r=n.and(ar);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function sd(n,e,t){Memory.patchCode(n,16,r=>{let o=new Arm64Writer(r,{pc:n});t===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var ad={ia32:5,x64:16,arm:8,arm64:16},Wt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(ar):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,t){let r=tr[Process.arch],o=jc[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),f=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let _ of[p,u])for(let h of _){let g;h.startsWith("w")?g="x"+h.substring(1):g=h,f.delete(g)}if(f.size===0)break;a=d,c=f}while(a<e&&!l.eoi);t.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){zt===null&&(zt=In(v===4?128:256));let e=ad[Process.arch],t,r,o=1,i={};if(v===4||this._canRelocateCode(e,i))t=e,r={};else{let s;Process.arch==="x64"?(t=5,s=Al):Process.arch==="arm64"&&(t=8,s=Cl,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=t,this.trampoline=zt.allocateSlice(r,o),i}_destroyTrampoline(){zt.freeSlice(this.trampoline)}activate(e){let t=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Xc[Process.arch],l=s(r,o,i,t,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=od[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:t}=this,r=tr[Process.arch];Memory.patchCode(e,t,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(t)),i.flush()}),this._destroyTrampoline()}};function ld(n){let e=G(),{module:t,artClassLinker:r}=e;return n.equals(r.quickGenericJniTrampoline)||n.equals(r.quickToInterpreterBridgeTrampoline)||n.equals(r.quickResolutionTrampoline)||n.equals(r.quickImtConflictTrampoline)||n.compare(t.base)>=0&&n.compare(t.base.add(t.size))<0}var rr=class{constructor(e){let t=gr(e);this.methodId=t,this.originalMethod=null,this.hookedMethodId=t,this.replacementMethodId=null,this.interceptor=null}replace(e,t,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Mo(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&wl)!==0&&cd()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*v).readPointer(),this.originalMethod=Mo(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=ud(c,o);this.replacementMethodId=d,$t(d,{jniCode:e,accessFlags:(a&~(yl|gl|yo)|Jt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=Oo|El|yo;(a&Jt)===0&&(f|=bl),$t(c,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&$t(c,{quickCode:i.artQuickToInterpreterBridge},o),!ld(p)){let u=new Wt(p);u.activate(o),this.interceptor=u}ie.replacedMethods.set(c,d),Fc(c,o)}revert(e){let{hookedMethodId:t,interceptor:r}=this;$t(t,this.originalMethod,e),ie.replacedMethods.delete(t),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,t,r,o){return this.hookedMethodId}};function cd(){return ne()<28}function Mo(n,e){let r=be(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=n.add(s),a=i==="accessFlags"?dl:ul;return o[i]=a.call(l),o},{})}function $t(n,e,t){let o=be(t).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=n.add(s);(i==="accessFlags"?fl:pl).call(l,e[i])})}var or=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,t,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Bn);let l=r.reduce((p,u)=>p+u.size,0);t&&l++;let a=(s.add(bo).readU32()|Jt)>>>0,c=l,d=0,f=l;s.add(bo).writeU32(a),s.add(kl).writeU16(c),s.add(Rl).writeU16(d),s.add(Ol).writeU16(f),s.add(jl).writeU32(dd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Bn)}resolveTarget(e,t,r,o){let i=r.handle.add(Po).readPointer(),s;if(t)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;t?l=s.add(xl).readPointer():l=s;let a=l.toString(16),c=Ht.get(a);if(c===void 0){let p=l.add(Ll),u=l.add(Nl),_=p.readPointer(),h=u.readS32(),g=h*v,y=Memory.alloc(2*g);Memory.copy(y,_,g),p.writePointer(y),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},Ht.set(a,c)}let d=this.methodId.toString(16),f=c.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,Bn);let p=c.shadowVtableCount++;c.shadowVtable.add(p*v).writePointer(f),f.add(Ml).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,f)}return f}};function dd(n){if(Process.arch!=="ia32")return Eo;let e=n.add(Pl).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Eo;let t;switch(e[0]){case"V":t=Fl;break;case"F":t=Dl;break;case"D":t=Ul;break;case"J":t=Vl;break;case"Z":case"B":t=Gl;break;case"C":t=$l;break;case"S":t=zl;break;default:t=Bl;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return t<<Jl|r}function ud(n,e){let t=G();if(ne()<23){let r=t["art::Thread::CurrentFromGdb"]();return t["art::mirror::Object::Clone"](n,r)}return Memory.dup(n,be(e).size)}function yr(n,e,t){zo(n,e,Yn,t)}function br(n,e){zo(n,e,Kn)}function Er(n,e){let t=G();if(ne()<26)throw new Error("This API is only available on Android >= 8.0");Ae(n,e,r=>{t["art::Runtime::DeoptimizeBootImage"](t.artRuntime)})}function zo(n,e,t,r){let o=G();if(ne()<24)throw new Error("This API is only available on Android >= 7.0");Ae(n,e,i=>{if(ne()<30){if(!o.isJdwpStarted()){let l=fd(o);ec.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+v);switch(s.writeU32(t),t){case Kn:break;case Yn:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Wl().offset.deoptimizationEnabled).readU8()||l(s)),t){case Kn:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Yn:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var ir=class{constructor(){let e=Process.getModuleByName("libart.so"),t=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=ko(),i=ko();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(t,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),t=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await t.writeAll(r),await e.readAll(r.length)}catch{}}};function fd(n){let e=new ir;n["art::Dbg::SetJdwpAllowed"](1);let t=pd();n["art::Dbg::ConfigureJdwp"](t);let r=n["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):n["art::Dbg::StartJdwp"](),e}function pd(){let n=ne()<28?2:3,e=0,t=n,r=!0,o=!1,i=e,s=8+vt+2,l=Memory.alloc(s);return l.writeU32(t).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(vt).writeU16(i),l}function ko(){Jn===null&&(Jn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let n=Memory.alloc(8);if(Jn(Zl,ql,0,n)===-1)throw new Error("Unable to create socketpair for JDWP");return[n.readS32(),n.add(4).readS32()]}function hd(n){let e=oc().offset,t=n.vm.add(e.globalsLock),r=n.vm.add(e.globals),o=n["art::IndirectReferenceTable::Add"],i=n["art::ReaderWriterMutex::ExclusiveLock"],s=n["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(t,c);try{return o(r,l,d)}finally{s(t,c)}}}function _d(n){let e=n["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(t,r,o){return e(r,o)}}var md={ia32:Ro,x64:Ro,arm:gd,arm64:yd};function $o(n,e,t){let r=G(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Qt).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Tl).readPointer();let c=md[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=rt(n).offset,p=f.exception,u=new Set,_=f.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+v),u.add(h+2*v));let g=65536,y=Memory.alloc(g);return Memory.patchCode(y,g,E=>{d=c(E,y,i,l,p,u,t)}),d._code=y,d._callback=t,d}function Ro(n,e,t,r,o,i,s){let l={},a=new Set,c=[t];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:k,end:P})=>h.compare(k)>=0&&h.compare(P)<0))continue;let y=h.toString(),E={begin:h},A=null,T=!1;do{if(h.equals(r)){T=!0;break}let k=Instruction.parse(h);A=k;let P=l[k.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[y]=P,P.begin=E.begin,E=null;break}let M=null;switch(k.mnemonic){case"jmp":M=ptr(k.operands[0].value),T=!0;break;case"je":case"jg":case"jle":case"jne":case"js":M=ptr(k.operands[0].value);break;case"ret":T=!0;break}M!==null&&(a.add(M.toString()),c.push(M),c.sort((x,S)=>x.compare(S))),h=k.next}while(!T);E!==null&&(E.end=A.address.add(A.size),l[y]=E)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,g)=>h.begin.compare(g.begin));let f=l[t.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(n,{pc:e}),u=!1,_=null;return d.forEach(h=>{let g=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,p),E;for(;(E=y.readOne())!==0;){let A=y.input,{mnemonic:T}=A,k=A.address.toString();a.has(k)&&p.putLabel(k);let P=!0;switch(T){case"jmp":p.putJmpNearLabel(ge(A.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(T,ge(A.operands[0]),"no-hint"),P=!1;break;case"mov":{let[M,x]=A.operands;if(M.type==="mem"&&x.type==="imm"){let S=M.value,N=S.disp;if(N===o&&x.value.valueOf()===0){if(_=S.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),v===4)p.putAndRegU32("esp",4294967280);else{let R=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(R,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",R)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,P=!1}else i.has(N)&&S.base===_&&(P=!1)}break}case"call":{let M=A.operands[0];M.type==="mem"&&M.value.disp===Qt&&(v===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,P=!1);break}}if(P?y.writeAll():y.skipOne(),E===g)break}y.dispose()}),p.dispose(),u||vr(),new NativeFunction(e,"void",["pointer"],K)}function gd(n,e,t,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[t];for(;d.length>0;){let y=d.shift();if(Object.values(l).some(({begin:N,end:R})=>y.compare(N)>=0&&y.compare(R)<0))continue;let A=y.and(c),T=A.toString(),k=y.and(1),P={begin:A},M=null,x=!1,S=0;do{if(y.equals(r)){x=!0;break}let N=Instruction.parse(y),{mnemonic:R}=N;M=N;let j=y.and(c).toString(),U=l[j];if(U!==void 0){delete l[U.begin.toString()],l[T]=U,U.begin=P.begin,P=null;break}let V=S===0,D=null;switch(R){case"b":D=ptr(N.operands[0].value),x=V;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":D=ptr(N.operands[0].value);break;case"cbz":case"cbnz":D=ptr(N.operands[1].value);break;case"pop.w":V&&(x=N.operands.filter(z=>z.value==="pc").length===1);break}switch(R){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}D!==null&&(a.add(D.toString()),d.push(D.or(k)),d.sort((z,ee)=>z.compare(ee))),y=N.next}while(!x);P!==null&&(P.end=M.address.add(M.size),l[T]=P)}let f=Object.keys(l).map(y=>l[y]);f.sort((y,E)=>y.begin.compare(E.begin));let p=l[t.and(c).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(n,{pc:e}),_=!1,h=null,g=null;return f.forEach(y=>{let E=new ThumbRelocator(y.begin,u),A=y.begin,T=y.end,k=0;do{if(E.readOne()===0)throw new Error("Unexpected end of block");let M=E.input;A=M.address,k=M.size;let{mnemonic:x}=M,S=A.toString();a.has(S)&&u.putLabel(S);let N=!0;switch(x){case"b":u.putBLabel(ge(M.operands[0])),N=!1;break;case"beq.w":u.putBCondLabelWide("eq",ge(M.operands[0])),N=!1;break;case"bne.w":u.putBCondLabelWide("ne",ge(M.operands[0])),N=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(x.substr(1),ge(M.operands[0])),N=!1;break;case"cbz":{let R=M.operands;u.putCbzRegLabel(R[0].value,ge(R[1])),N=!1;break}case"cbnz":{let R=M.operands;u.putCbnzRegLabel(R[0].value,ge(R[1])),N=!1;break}case"str":case"str.w":{let R=M.operands[1].value,w=R.disp;if(w===o){h=R.base;let j=h!=="r4"?"r4":"r5",U=["r0","r1","r2","r3",j,"r9","r12","lr"];u.putPushRegs(U),u.putMrsRegReg(j,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",j),u.putPopRegs(U),_=!0,N=!1}else i.has(w)&&R.base===h&&(N=!1);break}case"ldr":{let[R,w]=M.operands;if(w.type==="mem"){let j=w.value;j.base[0]==="r"&&j.disp===Qt&&(g=R.value)}break}case"blx":M.operands[0].value===g&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,g=null,N=!1);break}N?E.writeAll():E.skipOne()}while(!A.add(k).equals(T));E.dispose()}),u.dispose(),_||vr(),new NativeFunction(e.or(1),"void",["pointer"],K)}function yd(n,e,t,r,o,i,s){let l={},a=new Set,c=[t];for(;c.length>0;){let y=c.shift();if(Object.values(l).some(({begin:M,end:x})=>y.compare(M)>=0&&y.compare(x)<0))continue;let A=y.toString(),T={begin:y},k=null,P=!1;do{if(y.equals(r)){P=!0;break}let M;try{M=Instruction.parse(y)}catch(N){if(y.readU32()===0){P=!0;break}else throw N}k=M;let x=l[M.address.toString()];if(x!==void 0){delete l[x.begin.toString()],l[A]=x,x.begin=T.begin,T=null;break}let S=null;switch(M.mnemonic){case"b":S=ptr(M.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(M.operands[0].value);break;case"cbz":case"cbnz":S=ptr(M.operands[1].value);break;case"tbz":case"tbnz":S=ptr(M.operands[2].value);break;case"ret":P=!0;break}S!==null&&(a.add(S.toString()),c.push(S),c.sort((N,R)=>N.compare(R))),y=M.next}while(!P);T!==null&&(T.end=k.address.add(k.size),l[A]=T)}let d=Object.keys(l).map(y=>l[y]);d.sort((y,E)=>y.begin.compare(E.begin));let f=l[t.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(n,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,h=null,g=null;return d.forEach(y=>{let E=y.end.sub(y.begin).toInt32(),A=new Arm64Relocator(y.begin,p),T;for(;(T=A.readOne())!==0;){let k=A.input,{mnemonic:P}=k,M=k.address.toString();a.has(M)&&p.putLabel(M);let x=!0;switch(P){case"b":p.putBLabel(ge(k.operands[0])),x=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(P.substr(2),ge(k.operands[0])),x=!1;break;case"cbz":{let S=k.operands;p.putCbzRegLabel(S[0].value,ge(S[1])),x=!1;break}case"cbnz":{let S=k.operands;p.putCbnzRegLabel(S[0].value,ge(S[1])),x=!1;break}case"tbz":{let S=k.operands;p.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),ge(S[2])),x=!1;break}case"tbnz":{let S=k.operands;p.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),ge(S[2])),x=!1;break}case"str":{let S=k.operands,N=S[0].value,R=S[1].value,w=R.disp;N==="xzr"&&w===o?(h=R.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),_=!0,x=!1):i.has(w)&&R.base===h&&(x=!1);break}case"ldr":{let S=k.operands,N=S[1].value;N.base[0]==="x"&&N.disp===Qt&&(g=S[0].value);break}case"blr":k.operands[0].value===g&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,g=null,x=!1);break}if(x?A.writeAll():A.skipOne(),T===E)break}A.dispose()}),p.dispose(),_||vr(),new NativeFunction(e,"void",["pointer"],K)}function vr(){throw new Error("Unable to parse ART internals; please file a bug")}function bd(n){let e=n["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ie.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ge(n){return ptr(n.value).toString()}function Ed(n,e){return new NativeFunction(n,"pointer",e,K)}function vd(n,e){let t=new NativeFunction(n,"void",["pointer"].concat(e),K);return function(){let r=Memory.alloc(v);return t(r,...arguments),r.readPointer()}}function Gt(n,e){let{arch:t}=Process;switch(t){case"ia32":case"arm64":{let r;t==="ia32"?r=nt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(n),s.putAddRegImm("esp",a-4),s.putRet()}):r=nt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",n),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),K),i=function(...s){o(...s)};return i.handle=r,i.impl=n,i}default:{let r=new NativeFunction(n,"void",["pointer"].concat(e),K);return r.impl=n,r}}}var Kt=class{constructor(){this.handle=Memory.alloc(vt)}dispose(){let[e,t]=this._getData();t||G().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,t=(e.readU8()&1)===0;return[t?e.add(1):e.add(2*v).readPointer(),t]}},sr=class{$delete(){this.dispose(),G().$delete(this)}constructor(e,t){this.handle=e,this._begin=e,this._end=e.add(v),this._storage=e.add(2*v),this._elementSize=t}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){G().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},St=class n extends sr{static $new(){let e=new n(G().$new(Hl));return e.init(),e}constructor(e){super(e,v)}get handles(){let e=[],t=this.begin,r=this.end;for(;!t.equals(r);)e.push(t.readPointer()),t=t.add(v);return e}},Sd=0,Go=v,Jo=Go+4,wd=-1,Yt=class n{$delete(){this.dispose(),G().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Sd),this._numberOfReferences=e.add(Go)}init(e,t){this.link=e,this.numberOfReferences=t}dispose(){}get link(){return new n(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Ho=Td(Jo),Zo=Ho+v,Id=Zo+v,wt=class n extends Yt{static $new(e,t){let r=new n(G().$new(Id));return r.init(e,t),r}constructor(e){super(e),this._self=e.add(Ho),this._currentScope=e.add(Zo);let o=(64-v-4-4)/4;this._scopeLayout=Et.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,t){let r=e.add(rt(t).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),wd),this.self=e,this.currentScope=Et.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let t=e.link;e.$delete(),this.currentScope=t}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Et(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Et=class n extends Yt{static $new(e){let t=new n(G().$new(e.size),e);return t.init(),t}constructor(e,t){super(e);let{offset:r}=t;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=t}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let t=this.pos,r=this._refsStorage.add(t*4);return r.writeS32(e.toInt32()),this.pos=t+1,r}static layoutForCapacity(e){let t=Jo,r=t+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:t,pos:r}}}},Ad={arm:function(n,e){let t=Process.pageSize,r=Memory.alloc(t);Memory.protect(r,t,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*2).writeU16(d)}),c.add(s).writeS32(n),c.add(l).writePointer(o)}),r.or(1)},arm64:function(n,e){let t=Process.pageSize,r=Memory.alloc(t);Memory.protect(r,t,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,f)=>{c.add(f*4).writeU32(d)}),c.add(s).writeS32(n),c.add(l).writePointer(o)}),r}};function Sr(n,e){return(Ad[Process.arch]||Cd)(n,e)}function Cd(n,e){return new NativeCallback(t=>{t.readS32()===n&&e(t)},"void",["pointer","pointer"])}function Td(n){let e=n%v;return e!==0?n+v-e:n}var Nd=4,{pointerSize:$}=Process,Ld=256,xd=65536,Md=131072,kd=33554432,Rd=67108864,Od=134217728,Ze={exceptions:"propagate"},Yo=de(Zd),Pd=de(Wd),jd=de(Gd),wr=null,Ir=!1,nn=new Map,At=new Map;function Me(){return wr===null&&(wr=Fd()),wr}function Fd(){let n=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(n.length===0)return null;let e=n[0],t={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Ze);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Ze),d=0;this["Method::clear_code"]=function(f){c(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Ze);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ze);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){c(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ze)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,g){return h[g.name]=g,h},{}),_=c.enumerateSymbols().reduce(function(h,g){return h[g.name]=g,h},u);Object.keys(d).forEach(function(h){let g=_[h];if(g!==void 0){let y=d[h];typeof y=="function"?y.call(t,g.address):t[y[0]]=new NativeFunction(g.address,y[1],y[2],Ze)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let g=_[h];g!==void 0?f[h].call(t,g.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc($),s=Memory.alloc(Nd);if(he("JNI_GetCreatedJavaVMs",t.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;t.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,f]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);t[a]=new NativeFunction(p,d,f,Ze)}return t.jvmti=Dd(t),t["JavaThread::thread_from_jni_environment"]===void 0&&(t["JavaThread::thread_from_jni_environment"]=Vd(t)),t}function Dd(n){let e=new xe(n),t;return e.perform(()=>{let r=e.tryGetEnvHandle(Ft.v1_0);if(r===null)throw new Error("JVMTI not available");t=new Oe(r,e);let o=Memory.alloc(8);o.writeU64(Dt.canTagObjects);let i=t.addCapabilities(o);he("getEnvJvmti::AddCapabilities",i)}),t}var Ud={x64:Bd};function Vd(n){let e=null,t=Ud[Process.arch];if(t!==void 0){let o=new xe(n).perform(i=>i.handle.readPointer().add(6*$).readPointer());e=Pe(o,t,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Bd(n){if(n.mnemonic!=="lea")return null;let{base:e,disp:t}=n.operands[1].value;return e==="rdi"&&t<0?t:null}function Qo(n,e){}var Ar=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,t,r,o,i){let{key:s}=this,l=At.get(s);l!==void 0&&(At.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,nn.set(s,this),qo(o)}revert(e){let{key:t}=this;nn.delete(t),At.set(t,this),qo(e)}resolveTarget(e,t,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc($);return c.writePointer(this.method),this.resolved=c,c}};function qo(n){Ir||(Ir=!0,Script.nextTick(zd,n))}function zd(n){let e=new Map(nn),t=new Map(At);nn.clear(),At.clear(),Ir=!1,n.perform(r=>{let o=Me(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Xo(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:f,newMethod:p}=l;c===null?(l.originalMethod=ti(a),l.newMethod=Jd(a,d,i),Wo(l.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),t.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Hd(a);let f=a.oldMethod;f.oldMethod=d,Wo(f,c,i),s=!0}})}),s&&$d(r.handle)})}function $d(n){let{fractions:e,shouldSweep:t,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Me();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(n,NULL,50),i()||Xo(()=>{Thread.sleep(.05)}),t.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Xo(n,e,t){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=jd(),c=Memory.dup(o,i),d=Memory.alloc($*25);d.writePointer(c);let f=new NativeCallback(n,"void",["pointer"]);c.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;t!==void 0&&(u=new NativeCallback(t,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function Gd(){let{vtableRedefineClasses:n,redefineClassesDoIt:e,redefineClassesDoItPrologue:t,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Me(),c=n.add(2*$),d=15*$,f=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let g=0;g!==d;g+=$){let y=f.add(g),E=y.readPointer();o!==void 0&&E.equals(o)||s!==void 0&&E.equals(s)||l!==void 0&&E.equals(l)?y.writePointer(p):E.equals(e)?u=g:E.equals(t)?(_=g,y.writePointer(i)):E.equals(r)&&(h=g,y.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function ei(n){return new Ar(n)}function Wo(n,e,t){let{method:r,oldMethod:o}=n,i=Me();n.methodsArray.add(n.methodIndex*$).writePointer(r),n.vtableIndex>=0&&n.vtable.add(n.vtableIndex*$).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|xd|Md)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=n;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,n.instanceKlass),a()):a(NULL,n.instanceKlass,t);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](n.cache,n.instanceKlass,c);let d=Memory.alloc(3*$),f=Memory.alloc($);f.writePointer(i.doKlass),d.writePointer(f),d.add($).writePointer(t),d.add(2*$).writePointer(t),i.redefineClass!==void 0&&i.redefineClass.writePointer(n.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:_}=n;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,n.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Jd(n,e,t){let r=Me(),o=ti(n);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Ld|kd|Rd|Od)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,t),r.version>=17){let s=Memory.alloc(2*$);s.writePointer(o.method),s.add($).writePointer(t),r["Method::link_method"](o.method,s,t)}return o}function ti(n){let e=Yo(),t=n.add(e.method.constMethodOffset).readPointer(),r=t.add(e.constMethod.sizeOffset).readS32()*$,o=Memory.alloc(r+e.method.size);Memory.copy(o,t,r);let i=o.add(r);Memory.copy(i,n,e.method.size);let s=Ko(i,o,r),l=Ko(n,t,r);return s.oldMethod=l,s}function Ko(n,e,t){let r=Me(),o=Yo(),i=n.add(o.method.constMethodOffset),s=n.add(o.method.methodDataOffset),l=n.add(o.method.methodCountersOffset),a=n.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(n,e),f=n.add(o.method.i2iEntryOffset),p=n.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),g=u.add(o.constantPool.cacheOffset).readPointer(),y=Pd(),E=h.add(y.methodsOffset).readPointer(),A=E.readS32(),T=E.add($),k=e.add(o.constMethod.methodIdnumOffset).readU16(),P=n.add(o.method.vtableIndexOffset),M=P.readS32(),x=h.add(y.vtableOffset),S=h.add(y.oopMapCacheOffset).readPointer(),N=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:n,methodSize:o.method.size,const:e,constSize:t,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:T,methodsCount:A,methodIndex:k,vtableIndex:M,vtableIndexPtr:P,vtable:x,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:N,cache:g,oopMapCache:S}}function Hd(n){let{oldMethod:e}=n;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Zd(){let n=Me(),{version:e}=n,t;e>=17?t="method:early":e>=9&&e<=16?t="const-method":t="method:late";let o=n["Method::size"](1)*$,i=$,s=2*$,l=3*$,a=4*$,c=t==="method:early"?$:0,d=a+c,f=d+4,p=f+4+8,u=p+$,_=c!==0?a:u,h=o-2*$,g=o-$,y=8,E=y+$,A=E+$,T=t==="const-method"?$:0,k=A+T,P=k+14,M=2*$,x=3*$;return{getAdapterPointer:T!==0?function(N,R){return R.add(A)}:function(N,R){return N.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:g},constMethod:{constantPoolOffset:y,stackmapDataOffset:E,sizeOffset:k,methodIdnumOffset:P},constantPool:{cacheOffset:M,instanceKlassOffset:x}}}var qd={x64:Kd};function Wd(){let{version:n,createNewDefaultVtableIndices:e}=Me(),t=qd[Process.arch];if(t===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Pe(e,t,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=n>=10&&n<=11||n>=15?17:18,i=r-7*$,s=r-17*$,l=r-o*$;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function Kd(n){if(n.mnemonic!=="mov")return null;let e=n.operands[0];if(e.type!=="mem")return null;let{value:t}=e;if(t.scale!==1)return null;let{disp:r}=t;return r<256?null:r+16}var ni=G;try{It()}catch{ni=Me}var Ct=ni;var Yd=`#include <json-glib/json-glib.h>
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
`,Qd=/(.+)!([^/]+)\/?([isu]+)?/,Ce=null,oi=null,qe=class n{static build(e,t){return ri(t),oi(e,t,r=>new n(Ce.new(e,r,t)))}static enumerateMethods(e,t,r){ri(r);let o=e.match(Qd);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let f;if(t.jvmti!==null){let p=Ce.enumerateMethodsJvm(i,s,ot(l),ot(a),ot(c),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ce.dealloc(p)}}else Ae(r.vm,r,p=>{let u=Ce.enumerateMethodsArt(i,s,ot(l),ot(a),ot(c));try{let _=t["art::JavaVMExt::AddGlobalRef"],{vm:h}=t;f=JSON.parse(u.readUtf8String()).map(g=>{let y=g.loader;return g.loader=y!==0?_(h,p,ptr(y)):null,g})}finally{Ce.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return Ce.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ce.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ce.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ce.dealloc(e)}}};function ri(n){Ce===null&&(Ce=Xd(n),oi=eu(Ce,n.vm))}function Xd(n){let e=Ct(),{jvmti:t=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=n.javaLangClass(),h=n.javaLangReflectMethod(),g=n.javaLangReflectField(),y=p;[t!==null?t:NULL,u,_,h.getName,h.getModifiers,g.getName,g.getModifiers].forEach(M=>{y=y.writePointer(M).add(r)});let E=p.add(s),{vm:A}=n;if(e.flavor==="art"){let M;if(t!==null)M=[0,0,0,0];else{let R=dr(A).offset;M=[R.ifields,R.methods,R.sfields,R.copiedMethodsOffset]}let x=be(A),S=Xt(A),N=E;[1,...M,x.size,x.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(R=>{N=N.writeUInt(R).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((R,w)=>{R===void 0&&(R=NULL),N=N.writePointer(R).add(r)})}let T=new CModule(Yd,{lock:d,models:f,java_api:p,art_api:E}),k={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:T,new:new NativeFunction(T.model_new,"pointer",["pointer","pointer","pointer"],k),has:new NativeFunction(T.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(T.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(T.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(T.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],k),enumerateMethodsJvm:new NativeFunction(T.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],k),dealloc:new NativeFunction(T.dealloc,"void",["pointer"],P)}}function eu(n,e){let t=Ct();if(t.flavor!=="art")return tu;let r=t["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Ae(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function tu(n,e,t){return t(NULL)}function ot(n){return n?1:0}var Tt=class{constructor(e,t){this.items=new Map,this.capacity=e,this.destroy=t}dispose(e){let{items:t,destroy:r}=this;t.forEach(o=>{r(o,e)}),t.clear()}get(e){let{items:t}=this,r=t.get(e);return r!==void 0&&(t.delete(e),t.set(e,r)),r}set(e,t,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,t)}};var Nt=1,Nr=256,ii=65536,nu=305419896,si=32,ai=12,li=8,ci=8,di=4,ui=4,fi=12,ru=0,ou=1,iu=2,su=3,au=4,lu=5,cu=6,du=4096,uu=4097,fu=4099,pu=8192,hu=8193,_u=8194,mu=8195,gu=8196,yu=8198,bu=24,Eu=28,vu=2,Su=24,pi=m.from([3,0,7,14,0]),Cr="Ldalvik/annotation/Throws;",wu=m.from([0]);function Iu(n){let e=new Lr,t=Object.assign({},n);return e.addClass(t),e.build()}var Lr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Tu(this.classes),{classes:t,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:f,strings:p}=e,u=0,_=0,h=8,g=12,y=20,E=112;u+=E;let A=u,T=p.length*ui;u+=T;let k=u,P=f.length*di;u+=P;let M=u,x=s.length*ai;u+=x;let S=u,N=o.length*li;u+=N;let R=u,w=i.length*ci;u+=w;let j=u,U=t.length*si;u+=U;let V=u,D=c.map(C=>{let F=u;return C.offset=F,u+=4+C.items.length*4,F}),z=t.reduce((C,F)=>(F.classData.constructorMethods.forEach(Z=>{let[,W,q]=Z;(W&Nr)===0&&q>=0&&(Z.push(u),C.push({offset:u,superConstructor:q}),u+=Su)}),C),[]);a.forEach(C=>{C.offset=u,u+=16+C.methods.length*8});let ee=r.map(C=>{u=Tr(u,4);let F=u;return C.offset=F,u+=4+2*C.types.length,F}),re=l.map(C=>{u=Tr(u,4);let F=u;return C.offset=F,u+=4+2*C.types.length,F}),le=[],Q=p.map(C=>{let F=u,B=m.from(Ee(C.length)),Z=m.from(C,"utf8"),W=m.concat([B,Z,wu]);return le.push(W),u+=W.length,F}),se=z.map(C=>{let F=u;return u+=pi.length,F}),X=d.map(C=>{let F=Cu(C);return C.offset=u,u+=F.length,F}),oe=t.map((C,F)=>{C.classData.offset=u;let B=Au(C);return u+=B.length,B}),Ne=0,ft=0;u=Tr(u,4);let H=u,ye=r.length+l.length,ke=4+(o.length>0?1:0)+2+c.length+z.length+a.length+(ye>0?1:0)+1+se.length+d.length+t.length+1,$e=4+ke*fi;u+=$e;let Fe=u-V,Qe=u,I=m.alloc(Qe);I.write(`dex
035`),I.writeUInt32LE(Qe,32),I.writeUInt32LE(E,36),I.writeUInt32LE(nu,40),I.writeUInt32LE(Ne,44),I.writeUInt32LE(ft,48),I.writeUInt32LE(H,52),I.writeUInt32LE(p.length,56),I.writeUInt32LE(A,60),I.writeUInt32LE(f.length,64),I.writeUInt32LE(k,68),I.writeUInt32LE(s.length,72),I.writeUInt32LE(M,76),I.writeUInt32LE(o.length,80),I.writeUInt32LE(o.length>0?S:0,84),I.writeUInt32LE(i.length,88),I.writeUInt32LE(R,92),I.writeUInt32LE(t.length,96),I.writeUInt32LE(j,100),I.writeUInt32LE(Fe,104),I.writeUInt32LE(V,108),Q.forEach((C,F)=>{I.writeUInt32LE(C,A+F*ui)}),f.forEach((C,F)=>{I.writeUInt32LE(C,k+F*di)}),s.forEach((C,F)=>{let[B,Z,W]=C,q=M+F*ai;I.writeUInt32LE(B,q),I.writeUInt32LE(Z,q+4),I.writeUInt32LE(W!==null?W.offset:0,q+8)}),o.forEach((C,F)=>{let[B,Z,W]=C,q=S+F*li;I.writeUInt16LE(B,q),I.writeUInt16LE(Z,q+2),I.writeUInt32LE(W,q+4)}),i.forEach((C,F)=>{let[B,Z,W]=C,q=R+F*ci;I.writeUInt16LE(B,q),I.writeUInt16LE(Z,q+2),I.writeUInt32LE(W,q+4)}),t.forEach((C,F)=>{let{interfaces:B,annotationsDirectory:Z}=C,W=B!==null?B.offset:0,q=Z!==null?Z.offset:0,pt=0,we=j+F*si;I.writeUInt32LE(C.index,we),I.writeUInt32LE(C.accessFlags,we+4),I.writeUInt32LE(C.superClassIndex,we+8),I.writeUInt32LE(W,we+12),I.writeUInt32LE(C.sourceFileIndex,we+16),I.writeUInt32LE(q,we+20),I.writeUInt32LE(C.classData.offset,we+24),I.writeUInt32LE(pt,we+28)}),c.forEach((C,F)=>{let{items:B}=C,Z=D[F];I.writeUInt32LE(B.length,Z),B.forEach((W,q)=>{I.writeUInt32LE(W.offset,Z+4+q*4)})}),z.forEach((C,F)=>{let{offset:B,superConstructor:Z}=C,W=1,q=1,pt=1,we=0,Pt=4;I.writeUInt16LE(W,B),I.writeUInt16LE(q,B+2),I.writeUInt16LE(pt,B+4),I.writeUInt16LE(we,B+6),I.writeUInt32LE(se[F],B+8),I.writeUInt32LE(Pt,B+12),I.writeUInt16LE(4208,B+16),I.writeUInt16LE(Z,B+18),I.writeUInt16LE(0,B+20),I.writeUInt16LE(14,B+22)}),a.forEach(C=>{let F=C.offset,B=0,Z=0,W=C.methods.length,q=0;I.writeUInt32LE(B,F),I.writeUInt32LE(Z,F+4),I.writeUInt32LE(W,F+8),I.writeUInt32LE(q,F+12),C.methods.forEach((pt,we)=>{let Pt=F+16+we*8,[ns,rs]=pt;I.writeUInt32LE(ns,Pt),I.writeUInt32LE(rs.offset,Pt+4)})}),r.forEach((C,F)=>{let B=ee[F];I.writeUInt32LE(C.types.length,B),C.types.forEach((Z,W)=>{I.writeUInt16LE(Z,B+4+W*2)})}),l.forEach((C,F)=>{let B=re[F];I.writeUInt32LE(C.types.length,B),C.types.forEach((Z,W)=>{I.writeUInt16LE(Z,B+4+W*2)})}),le.forEach((C,F)=>{C.copy(I,Q[F])}),se.forEach(C=>{pi.copy(I,C)}),X.forEach((C,F)=>{C.copy(I,d[F].offset)}),oe.forEach((C,F)=>{C.copy(I,t[F].classData.offset)}),I.writeUInt32LE(ke,H);let ce=[[ru,1,_],[ou,p.length,A],[iu,f.length,k],[su,s.length,M]];o.length>0&&ce.push([au,o.length,S]),ce.push([lu,i.length,R]),ce.push([cu,t.length,j]),c.forEach((C,F)=>{ce.push([fu,C.items.length,D[F]])}),z.forEach(C=>{ce.push([hu,1,C.offset])}),a.forEach(C=>{ce.push([yu,1,C.offset])}),ye>0&&ce.push([uu,ye,ee.concat(re)[0]]),ce.push([_u,p.length,Q[0]]),se.forEach(C=>{ce.push([mu,1,C])}),d.forEach(C=>{ce.push([gu,1,C.offset])}),t.forEach(C=>{ce.push([pu,1,C.classData.offset])}),ce.push([du,1,H]),ce.forEach((C,F)=>{let[B,Z,W]=C,q=H+4+F*fi;I.writeUInt16LE(B,q),I.writeUInt32LE(Z,q+4),I.writeUInt32LE(W,q+8)});let Kr=new Checksum("sha1");return Kr.update(I.slice(g+y)),m.from(Kr.getDigest()).copy(I,g),I.writeUInt32LE(Ru(I,g),h),I}};function Au(n){let{instanceFields:e,constructorMethods:t,virtualMethods:r}=n.classData;return m.from([0].concat(Ee(e.length)).concat(Ee(t.length)).concat(Ee(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ee(s)).concat(Ee(l)),[])).concat(t.reduce((i,[s,l,,a])=>i.concat(Ee(s)).concat(Ee(l)).concat(Ee(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ee(s)).concat(Ee(l)).concat([0]),[])))}function Cu(n){let{thrownTypes:e}=n;return m.from([vu].concat(Ee(n.type)).concat([1]).concat(Ee(n.value)).concat([Eu,e.length]).concat(e.reduce((t,r)=>(t.push(bu,r),t),[])))}function Tu(n){let e=new Set,t=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;n.forEach(w=>{let{name:j,superClass:U,sourceFileName:V}=w;e.add("this"),e.add(j),t.add(j),e.add(U),t.add(U),e.add(V),w.interfaces.forEach(D=>{e.add(D),t.add(D)}),w.fields.forEach(D=>{let[z,ee]=D;e.add(z),e.add(ee),t.add(ee),o.push([w.name,ee,z])}),w.methods.some(([D])=>D==="<init>")||(w.methods.unshift(["<init>","V",[]]),l.add(j)),w.methods.forEach(D=>{let[z,ee,re,le=[],Q]=D;e.add(z);let se=c(ee,re),X=null;if(le.length>0){let oe=le.slice();oe.sort(),X=oe.join("|");let Ne=s[X];Ne===void 0&&(Ne={id:X,types:oe},s[X]=Ne),e.add(Cr),t.add(Cr),le.forEach(ft=>{e.add(ft),t.add(ft)}),e.add("value")}if(i.push([w.name,se,z,X,Q]),z==="<init>"){a.add(j+"|"+se);let oe=U+"|"+se;l.has(j)&&!a.has(oe)&&(i.push([U,se,z,null,0]),a.add(oe))}})});function c(w,j){let U=[w].concat(j),V=U.join("|");if(r[V]!==void 0)return V;e.add(w),t.add(w),j.forEach(z=>{e.add(z),t.add(z)});let D=U.map(ku).join("");return e.add(D),r[V]=[V,D,w,j],V}let d=Array.from(e);d.sort();let f=d.reduce((w,j,U)=>(w[j]=U,w),{}),p=Array.from(t).map(w=>f[w]);p.sort(hi);let u=p.reduce((w,j,U)=>(w[d[j]]=U,w),{}),_=Object.keys(r).map(w=>r[w]);_.sort(Lu);let h={},g=_.map(w=>{let[,j,U,V]=w,D;if(V.length>0){let z=V.join("|");D=h[z],D===void 0&&(D={types:V.map(ee=>u[ee]),offset:-1},h[z]=D)}else D=null;return[f[j],u[U],D]}),y=_.reduce((w,j,U)=>{let[V]=j;return w[V]=U,w},{}),E=Object.keys(h).map(w=>h[w]),A=o.map(w=>{let[j,U,V]=w;return[u[j],u[U],f[V]]});A.sort(xu);let T=i.map(w=>{let[j,U,V,D,z]=w;return[u[j],y[U],f[V],D,z]});T.sort(Mu);let k=Object.keys(s).map(w=>s[w]).map(w=>({id:w.id,type:u[Cr],value:f.value,thrownTypes:w.types.map(j=>u[j]),offset:-1})),P=k.map(w=>({id:w.id,items:[w],offset:-1})),M=P.reduce((w,j,U)=>(w[j.id]=U,w),{}),x={},S=[],N=n.map(w=>{let j=u[w.name],U=Nt,V=u[w.superClass],D,z=w.interfaces.map(H=>u[H]);if(z.length>0){z.sort(hi);let H=z.join("|");D=x[H],D===void 0&&(D={types:z,offset:-1},x[H]=D)}else D=null;let ee=f[w.sourceFileName],re=T.reduce((H,ye,ke)=>{let[$e,Fe,Qe,I,ce]=ye;return $e===j&&H.push([ke,Qe,I,Fe,ce]),H},[]),le=null,Q=re.filter(([,,H])=>H!==null).map(([H,,ye])=>[H,P[M[ye]]]);Q.length>0&&(le={methods:Q,offset:-1},S.push(le));let se=A.reduce((H,ye,ke)=>{let[$e]=ye;return $e===j&&H.push([ke>0?1:0,Nt]),H},[]),X=f["<init>"],oe=re.filter(([,H])=>H===X).map(([H,,,ye])=>{if(l.has(w.name)){let ke=-1,$e=T.length;for(let Fe=0;Fe!==$e;Fe++){let[Qe,I,ce]=T[Fe];if(Qe===V&&ce===X&&I===ye){ke=Fe;break}}return[H,Nt|ii,ke]}else return[H,Nt|ii|Nr,-1]}),Ne=Nu(re.filter(([,H])=>H!==X).map(([H,,,,ye])=>[H,ye|Nt|Nr]));return{index:j,accessFlags:U,superClassIndex:V,interfaces:D,sourceFileIndex:ee,annotationsDirectory:le,classData:{instanceFields:se,constructorMethods:oe,virtualMethods:Ne,offset:-1}}}),R=Object.keys(x).map(w=>x[w]);return{classes:N,interfaces:R,fields:A,methods:T,protos:g,parameters:E,annotationDirectories:S,annotationSets:P,throwsAnnotations:k,types:p,strings:d}}function Nu(n){let e=0;return n.map(([t,r],o)=>{let i;return o===0?i=[t,r]:i=[t-e,r],e=t,i})}function hi(n,e){return n-e}function Lu(n,e){let[,,t,r]=n,[,,o,i]=e;if(t<o)return-1;if(t>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function xu(n,e){let[t,r,o]=n,[i,s,l]=e;return t!==i?t-i:o!==l?o-l:r-s}function Mu(n,e){let[t,r,o]=n,[i,s,l]=e;return t!==i?t-i:o!==l?o-l:r-s}function ku(n){let e=n[0];return e==="L"||e==="["?"L":n}function Ee(n){if(n<=127)return[n];let e=[],t=!1;do{let r=n&127;n>>=7,t=n!==0,t&&(r|=128),e.push(r)}while(t);return e}function Tr(n,e){let t=n%e;return t===0?n:n+e-t}function Ru(n,e){let t=1,r=0,o=n.length;for(let i=e;i<o;i++)t=(t+n[i])%65521,r=(r+t)%65521;return(r<<16|t)>>>0}var _i=Iu;var Ou=1,xr=null,mi=null;function gi(n){xr=n}function Mr(n,e,t){let r=it(n);return r===null&&(n.indexOf("[")===0?r=kr(n,e,t):(n[0]==="L"&&n[n.length-1]===";"&&(n=n.substring(1,n.length-1)),r=ju(n,e,t))),Object.assign({className:n},r)}var yi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(n){return typeof n=="boolean"},fromJni(n){return!!n},toJni(n){return n?1:0},read(n){return n.readU8()},write(n,e){n.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-128&&n<=127},fromJni:Te,toJni:Te,read(n){return n.readS8()},write(n,e){n.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(n){if(typeof n!="string"||n.length!==1)return!1;let e=n.charCodeAt(0);return e>=0&&e<=65535},fromJni(n){return String.fromCharCode(n)},toJni(n){return n.charCodeAt(0)},read(n){return n.readU16()},write(n,e){n.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-32768&&n<=32767},fromJni:Te,toJni:Te,read(n){return n.readS16()},write(n,e){n.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-2147483648&&n<=2147483647},fromJni:Te,toJni:Te,read(n){return n.readS32()},write(n,e){n.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(n){return typeof n=="number"||n instanceof Int64},fromJni:Te,toJni:Te,read(n){return n.readS64()},write(n,e){n.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(n){return typeof n=="number"},fromJni:Te,toJni:Te,read(n){return n.readFloat()},write(n,e){n.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(n){return typeof n=="number"},fromJni:Te,toJni:Te,read(n){return n.readDouble()},write(n,e){n.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(n){return n===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Pu=new Set(Object.values(yi).map(n=>n.name));function it(n){let e=yi[n];return e!==void 0?e:null}function ju(n,e,t){let r=t._types[e?1:0],o=r[n];return o!==void 0||(n==="java.lang.Object"?o=Fu(t):o=Du(n,e,t),r[n]=o),o}function Fu(n){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,t,r){return e.isNull()?null:n.cast(e,n.use("java.lang.Object"),r)},toJni(e,t){return e===null?NULL:typeof e=="string"?t.newStringUtf(e):e.$h}}}function Du(n,e,t){let r=null,o=null,i=null;function s(){return r===null&&(r=t.use(n).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=t.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:We(n),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,f){return c.isNull()?null:a()&&e?d.stringFromJni(c):t.cast(c,t.use(n),f)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Uu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((n,[e,t])=>(n["["+e]=Vu("["+e,t),n),{});function Vu(n,e){let t=b.prototype,r=Ju(e),o={typeName:e,newArray:t["new"+r+"Array"],setRegion:t["set"+r+"ArrayRegion"],getElements:t["get"+r+"ArrayElements"],releaseElements:t["release"+r+"ArrayElements"]};return{name:n,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Gu(i,e)},fromJni(i,s,l){return zu(i,o,s,l)},toJni(i,s){return $u(i,o,s)}}}function kr(n,e,t){let r=Uu[n];if(r!==void 0)return r;if(n.indexOf("[")!==0)throw new Error("Unsupported type: "+n);let o=n.substring(1),i=Mr(o,e,t),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Pu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:n.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],_=f.getArrayLength(d);for(let h=0;h!==_;h++){let g=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(g,f))}finally{f.deleteLocalRef(g)}}try{u.$w=t.cast(d,t.use(c),p)}catch{t.use("java.lang.reflect.Array").newInstance(t.use(o).class,0),u.$w=t.cast(d,t.use(c),p)}return u.$dispose=Bu,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=t.use(o).$borrowClassHandle(f);try{let g=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let y=0;y!==u;y++){let E=i.toJni(d[y],f);try{f.setObjectArrayElement(g,y,E)}finally{i.type==="pointer"&&f.getObjectRefType(E)===Ou&&f.deleteLocalRef(E)}f.throwIfExceptionPending()}return g}finally{h.unref(f)}}}}function Bu(){let n=this.length;for(let e=0;e!==n;e++){let t=this[e];if(t===null)continue;let r=t.$dispose;if(r===void 0)break;r.call(t)}this.$w.$dispose()}function zu(n,e,t,r){if(n.isNull())return null;let o=it(e.typeName),i=t.getArrayLength(n);return new rn(n,e,o,i,t,r)}function $u(n,e,t){if(n===null)return NULL;let r=n.$h;if(r!==void 0)return r;let o=n.length,i=it(e.typeName),s=e.newArray.call(t,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*l),c(n[f]));e.setRegion.call(t,s,0,o,d),t.throwIfExceptionPending()}return s}function Gu(n,e){if(n===null)return!0;if(n instanceof rn)return n.$s.typeName===e;if(!(typeof n=="object"&&n.length!==void 0))return!1;let r=it(e);return Array.prototype.every.call(n,o=>r.isCompatible(o))}function rn(n,e,t,r,o,i=!0){if(i){let s=o.newGlobalRef(n);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=n,this.$r=null;return this.$s=e,this.$t=t,this.length=r,new Proxy(this,mi)}mi={has(n,e){return e in n?!0:n.tryParseIndex(e)!==null},get(n,e,t){let r=n.tryParseIndex(e);return r===null?n[e]:n.readElement(r)},set(n,e,t,r){let o=n.tryParseIndex(e);return o===null?(n[e]=t,!0):(n.writeElement(o,t),!0)},ownKeys(n){let e=[],{length:t}=n;for(let r=0;r!==t;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(n,e){return n.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(n,e)}};Object.defineProperties(rn.prototype,{$dispose:{enumerable:!0,value(){let n=this.$r;n!==null&&(this.$r=null,Script.unbindWeak(n))}},$clone:{value(n){return new rn(this.$h,this.$s,this.$t,this.length,n)}},tryParseIndex:{value(n){if(typeof n=="symbol")return null;let e=parseInt(n);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(n){return this.withElements(e=>{let t=this.$t;return t.fromJni(t.read(e.add(n*t.byteSize)))})}},writeElement:{value(n,e){let{$h:t,$s:r,$t:o}=this,i=xr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,t,n,1,s)}},withElements:{value(n){let{$h:e,$s:t}=this,r=xr.getEnv(),o=t.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return n(o)}finally{t.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:n,$t:e}=this,{byteSize:t,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==n;l++){let a=r(o(i.add(l*t)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function We(n){return"L"+n.replace(/\./g,"/")+";"}function Ju(n){return n.charAt(0).toUpperCase()+n.slice(1)}function Te(n){return n}var Hu=4,{ensureClassInitialized:bi,makeMethodMangler:Ai}=tn,Zu=8,Pr=1,xt=2,je=3,Rr=1,jr=2,on=1,Ci=2,Ei=Symbol("PENDING_USE"),vi="/data/local/tmp",{getCurrentThreadId:an,pointerSize:Lt}=Process,_e={state:"empty",factories:[],loaders:null,Integer:null},J=null,Y=null,Ti=null,Ni=null,Li=null,xi=null,Mi=null,Si=null,Or=null,at=new Map,Ue=class n{static _initialize(e,t){J=e,Y=t,Ti=t.flavor==="art",t.flavor==="jvm"&&(bi=Qo,Ai=ei)}static _disposeAll(e){_e.factories.forEach(t=>{t._dispose(e)})}static get(e){let t=hf(),r=t.factories[0];if(e===null)return r;let o=t.loaders.get(e);if(o!==null){let s=r.cast(o,t.Integer);return t.factories[s.intValue()]}let i=new n;return i.loader=e,i.cacheDir=r.cacheDir,Ur(i,e),i}constructor(){this.cacheDir=vi,this.codeCacheDir=vi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Tt(10,Wu),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],_e.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(t=>{t.implementation=null}),this._patchedMethods.clear(),mr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let t=this._loader===null&&e!==null;this._loader=e,t&&_e.state==="ready"&&this===_e.factories[0]&&Ur(this,e)}use(e,t={}){let r=t.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=J.getEnv(),{_loader:s}=this,l=s!==null?Yu(e,s,i):Ku(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let t;for(;(t=this._classes[e])===Ei;)Thread.sleep(.05);return t===void 0&&(this._classes[e]=Ei),t}_setUsedClass(e,t){t!==void 0?this._classes[e]=t:delete this._classes[e]}_make(e,t,r){let o=qu(),i=Object.create(Br.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:t},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;bi(r,a),i.$l=qe.build(a,r)}finally{l.unref(r)}return s}retain(e){let t=J.getEnv();return e.$clone(t)}cast(e,t,r){let o=J.getEnv(),i=e.$h;i===void 0&&(i=e);let s=t.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${t.$n}' isn't possible`)}finally{s.unref(o)}let l=t.$C;return new l(i,on,o,r)}wrap(e,t,r){let o=t.$C,i=new o(e,on,r,!1);return i.$r=Script.bindWeak(i,J.makeHandleDestructor(e)),i}array(e,t){let r=J.getEnv(),o=it(e);o!==null&&(e=o.name);let i=kr("["+e,!1,this),s=i.toJni(t,r);return i.fromJni(s,r,!0)}registerClass(e){let t=J.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=t.javaLangReflectMethod(),s=t.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:We(l),sourceFileName:mf(l),superClass:We(c.$n),interfaces:a.map(S=>We(S.$n)),fields:d,methods:f},u=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(N=>{let R=this.cast(N,o).getCanonicalName();u.push(this.use(R))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(S=>{let N=this._getType(_[S]);d.push([S,N.name])});let h={},g={};u.forEach(S=>{let N=S.$borrowClassHandle(t);r.push(N);let R=N.value;S.$ownMembers.filter(w=>S[w].overloads!==void 0).forEach(w=>{let j=S[w],U=j.overloads,V=U.map(D=>wi(w,D.returnType,D.argumentTypes));h[w]=[j,V,R],U.forEach((D,z)=>{let ee=V[z];g[ee]=[D,R]})})});let y=e.methods||{},A=Object.keys(y).reduce((S,N)=>{let R=y[N],w=N==="$init"?"<init>":N;return R instanceof Array?S.push(...R.map(j=>[w,j])):S.push([w,R]),S},[]),T=[];A.forEach(([S,N])=>{let R=je,w,j,U=[],V;if(typeof N=="function"){let re=h[S];if(re!==void 0&&Array.isArray(re)){let[le,Q,se]=re;if(Q.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete g[Q[0]];let X=le.overloads[0];R=X.type,w=X.returnType,j=X.argumentTypes,V=N;let oe=t.toReflectedMethod(se,X.handle,0),Ne=s(t.handle,oe,i.getGenericExceptionTypes);U=Vr(t,Ne).map(We),t.deleteLocalRef(Ne),t.deleteLocalRef(oe)}else w=this._getType("void"),j=[],V=N}else{if(N.isStatic&&(R=xt),w=this._getType(N.returnType||"void"),j=(N.argumentTypes||[]).map(Q=>this._getType(Q)),V=N.implementation,typeof V!="function")throw new Error("Expected a function implementation for method: "+S);let re=wi(S,w,j),le=g[re];if(le!==void 0){let[Q,se]=le;delete g[re],R=Q.type,w=Q.returnType,j=Q.argumentTypes;let X=t.toReflectedMethod(se,Q.handle,0),oe=s(t.handle,X,i.getGenericExceptionTypes);U=Vr(t,oe).map(We),t.deleteLocalRef(oe),t.deleteLocalRef(X)}}let D=w.name,z=j.map(re=>re.name),ee="("+z.join("")+")"+D;f.push([S,D,z,U,R===xt?Zu:0]),T.push([S,ee,R,w,j,V])});let k=Object.keys(g);if(k.length>0)throw new Error("Missing implementation for: "+k.join(", "));let P=sn.fromBuffer(_i(p),this);try{P.load()}finally{P.file.delete()}let M=this.use(e.name),x=A.length;if(x>0){let S=3*Lt,N=Memory.alloc(x*S),R=[],w=[];T.forEach(([V,D,z,ee,re,le],Q)=>{let se=Memory.allocUtf8String(V),X=Memory.allocUtf8String(D),oe=ki(V,M,z,ee,re,le);N.add(Q*S).writePointer(se),N.add(Q*S+Lt).writePointer(X),N.add(Q*S+2*Lt).writePointer(oe),w.push(se,X),R.push(oe)});let j=M.$borrowClassHandle(t);r.push(j);let U=j.value;t.registerNatives(U,N,x),t.throwIfExceptionPending(),M.$nativeMethods=R}return M}finally{r.forEach(o=>{o.unref(t)})}}choose(e,t){let r=J.getEnv(),{flavor:o}=Y;if(o==="jvm")this._chooseObjectsJvm(e,r,t);else if(o==="art"){let i=Y["art::gc::Heap::VisitObjects"]===void 0;if(i&&Y["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,t);Ae(J,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,t):this._chooseObjectsArtLegacy(e,r,s,t)})}else this._chooseObjectsDalvik(e,r,t)}_chooseObjectsJvm(e,t,r){let o=this.use(e),{jvmti:i}=Y,s=1,l=3,a=o.$borrowClassHandle(t),c=int64(a.value.toString());try{let d=new NativeCallback((y,E,A,T)=>(A.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let f=Memory.alloc(8);f.writeS64(c);let p=Memory.alloc(Hu),u=Memory.alloc(Lt);i.getObjectsWithTags(1,f,p,u,NULL);let _=p.readS32(),h=u.readPointer(),g=[];for(let y=0;y!==_;y++)g.push(h.add(y*Lt).readPointer());i.deallocate(h);try{for(let y of g){let E=this.cast(y,o);if(r.onMatch(E)==="stop")break}r.onComplete()}finally{g.forEach(y=>{t.deleteLocalRef(y)})}}finally{a.unref(t)}}_chooseObjectsArtPreA12(e,t,r,o){let i=this.use(e),s=wt.$new(r,J),l,a=i.$borrowClassHandle(t);try{let p=Y["art::JavaVMExt::DecodeGlobal"](Y.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(t)}let c=0,d=St.$new();Y["art::gc::Heap::GetInstances"](Y.artHeap,s,l,c,d);let f=d.handles.map(p=>t.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{t.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,t,r,o){let i=this.use(e),s=[],l=Y["art::JavaVMExt::AddGlobalRef"],a=Y.vm,c,d=i.$borrowClassHandle(t);try{c=Y["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(t)}let f=Sr(c,p=>{s.push(l(a,r,p))});Y["art::gc::Heap::VisitObjects"](Y.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{t.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,t,r){let o=this.use(e);if(Y.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return Y.addLocalReference=d,J.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){Y.addLocalReference===null&&r.onComplete()}})}else i(this,t);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=tn,c=l.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(l);try{d=Y.dvmDecodeIndirectRef(c,f.value)}finally{f.unref(l)}let p=d.toMatchPattern(),u=Y.dvmHeapSourceGetBase(),h=Y.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(g,y)=>{Y.dvmIsValidObject(g)&&J.perform(E=>{let A=E.handle.add(a).readPointer(),T,k=Y.addLocalReference(A,g);try{T=s.cast(k,o)}finally{E.deleteLocalRef(k)}if(r.onMatch(T)==="stop")return"stop"})},onError(g){},onComplete(){r.onComplete()}})}}openClassFile(e){return new sn(e,null,this)}_getType(e,t=!0){return Mr(e,t,this)}};function qu(){return function(n,e,t,r){return Br.call(this,n,e,t,r)}}function Br(n,e,t,r=!0){if(n!==null)if(r){let o=t.newGlobalRef(n);this.$h=o,this.$r=Script.bindWeak(this,J.makeHandleDestructor(o))}else this.$h=n,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Ni)}Ni={has(n,e){return e in n?!0:n.$has(e)},get(n,e,t){if(typeof e!="string"||e.startsWith("$")||e==="class")return n[e];let r=n.$find(e);return r!==null?r(t):n[e]},set(n,e,t,r){return n[e]=t,!0},ownKeys(n){return n.$list()},getOwnPropertyDescriptor(n,e){return Object.prototype.hasOwnProperty.call(n,e)?Object.getOwnPropertyDescriptor(n,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Br.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let n=J.getEnv(),e=this.$borrowClassHandle(n);try{let t=n.allocObject(e.value);return this.$f.cast(t,this)}finally{e.unref(n)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let n=this.$r;n!==null&&(this.$r=null,Script.unbindWeak(n)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(n){let e=this.$C;return new e(this.$h,this.$t,n)}},$clone:{value(n){return this[Symbol.for("clone")](n)}},[Symbol.for("class")]:{enumerable:!1,get(){let n=J.getEnv(),e=this.$borrowClassHandle(n);try{let t=this.$f;return t.cast(e.value,t.use("java.lang.Class"))}finally{e.unref(n)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let n=this.$h;return n===null?this.$n:J.getEnv().getObjectClassName(n)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let n=J.getEnv(),e=this.$s.$C;return new e(this.$h,Ci,n)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let n=Object.getPrototypeOf(this),e=n.$_s;if(e===void 0){let t=J.getEnv(),r=this.$borrowClassHandle(t);try{let o=t.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=t.getClassName(o),s=n.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Qu(this);e=s._make(i,l,t)}finally{s._setUsedClass(i,e)}}finally{t.deleteLocalRef(o)}}finally{r.unref(t)}n.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(n){return J.getEnv().isSameObject(n.$h,this.$h)}},$isSameObject:{value(n){return this[Symbol.for("isSameObject")](n)}},[Symbol.for("getCtor")]:{enumerable:!1,value(n){let e=this.$c,t=e[0];if(t===null){let r=J.getEnv(),o=this.$borrowClassHandle(r);try{t=Xu(o.value,this.$w,r),e[0]=t}finally{o.unref(r)}}return t[n]}},$getCtor:{value(n){return this[Symbol.for("getCtor")](n)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(n){let e=this.$n,t=this.$f._classHandles,r=t.get(e);return r===void 0&&(r=new zr(this.$gch(n),n),t.set(e,r,n)),r.ref()}},$borrowClassHandle:{value(n){return this[Symbol.for("borrowClassHandle")](n)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(n){let e=this.$borrowClassHandle(n);try{return n.newLocalRef(e.value)}finally{e.unref(n)}}},$copyClassHandle:{value(n){return this[Symbol.for("copyClassHandle")](n)}},[Symbol.for("getHandle")]:{enumerable:!1,value(n){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(n){return this[Symbol.for("getHandle")](n)}},[Symbol.for("list")]:{enumerable:!1,value(){let n=this.$s,e=n!==null?n.$list():[],t=this.$l;return Array.from(new Set(e.concat(t.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(n){if(this.$m.has(n)||this.$l.has(n))return!0;let r=this.$s;return!!(r!==null&&r.$has(n))}},$has:{value(n){return this[Symbol.for("has")](n)}},[Symbol.for("find")]:{enumerable:!1,value(n){let e=this.$m,t=e.get(n);if(t!==void 0)return t;let o=this.$l.find(n);if(o!==null){let s=J.getEnv(),l=this.$borrowClassHandle(s);try{t=ef(n,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(n,t),t}let i=this.$s;return i!==null?i.$find(n):null}},$find:{value(n){return this[Symbol.for("find")](n)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let n=this.$n;if(this.$h===null)return`<class: ${n}>`;let t=this.$className;return n===t?`<instance: ${n}>`:`<instance: ${n}, $className: ${t}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function zr(n,e){this.value=e.newGlobalRef(n),e.deleteLocalRef(n),this.refs=1}zr.prototype.ref=function(){return this.refs++,this};zr.prototype.unref=function(n){--this.refs===0&&n.deleteGlobalRef(this.value)};function Wu(n,e){n.unref(e)}function Ku(n){let e=n.replace(/\./g,"/");return function(t){let r=an();Oi(r);try{return t.findClass(e)}finally{Pi(r)}}}function Yu(n,e,t){return Or===null&&(Si=t.vaMethod("pointer",["pointer"]),Or=e.loadClass.overload("java.lang.String").handle),t=null,function(r){let o=r.newStringUtf(n),i=an();Oi(i);try{let s=Si(r.handle,e.$h,Or,o);return r.throwIfExceptionPending(),s}finally{Pi(i),r.deleteLocalRef(o)}}}function Qu(n){return function(e){let t=n.$borrowClassHandle(e);try{return e.getSuperclass(t.value)}finally{t.unref(e)}}}function Xu(n,e,t){let{$n:r,$f:o}=e,i=_f(r),s=t.javaLangClass(),l=t.javaLangReflectConstructor(),a=t.vaMethod("pointer",[]),c=t.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),_=a(t.handle,n,s.getDeclaredConstructors);try{let h=t.getArrayLength(_);if(h!==0)for(let g=0;g!==h;g++){let y,E,A=t.getObjectArrayElement(_,g);try{y=t.fromReflectedMethod(A),E=a(t.handle,A,l.getGenericParameterTypes)}finally{t.deleteLocalRef(A)}let T;try{T=Vr(t,E).map(k=>o._getType(k))}finally{t.deleteLocalRef(E)}d.push(st(i,e,Pr,y,p,T,t)),f.push(st(i,e,je,y,u,T,t))}else{if(c(t.handle,n,s.isInterface))throw new Error("cannot instantiate an interface");let y=t.javaLangObject(),E=t.getMethodId(y,"<init>","()V");d.push(st(i,e,Pr,E,p,[],t)),f.push(st(i,e,je,E,u,[],t))}}finally{t.deleteLocalRef(_)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:Fr(d),initOnly:Fr(f)}}function ef(n,e,t,r,o){return e.startsWith("m")?tf(n,e,t,r,o):uf(n,e,t,r,o)}function tf(n,e,t,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?xt:je,_=ptr(p.substr(1)),h,g=[],y=o.toReflectedMethod(t,_,u===xt?1:0);try{let E=!!c(o.handle,y,l.isVarArgs),A=a(o.handle,y,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(A))}finally{o.deleteLocalRef(A)}let T=a(o.handle,y,l.getParameterTypes);try{let k=o.getArrayLength(T);for(let P=0;P!==k;P++){let M=o.getObjectArrayElement(T,P),x;try{x=E&&P===k-1?o.getArrayTypeName(M):o.getTypeName(M)}finally{o.deleteLocalRef(M)}let S=i._getType(x);g.push(S)}}finally{o.deleteLocalRef(T)}}catch{return null}finally{o.deleteLocalRef(y)}return st(n,r,u,_,h,g,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");n==="valueOf"&&lf(d);let f=Fr(d);return function(p){return f}}function Fr(n){let e=nf();return Object.setPrototypeOf(e,Li),e._o=n,e}function nf(){let n=function(){return n.invoke(this,arguments)};return n}Li=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...n){let e=this._o,t=n.length,r=n.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==t)continue;if(s.map(a=>a.className).join(":")===r)return i}Dr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Ke(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Ke(this),this._o[0].implementation},set(n){Ke(this),this._o[0].implementation=n}},returnType:{enumerable:!0,get(){return Ke(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Ke(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(n){return Ke(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(n){return Ke(this),this._o[0].clone(n)}},invoke:{value(n,e){let t=this._o,r=n.$h!==null;for(let o=0;o!==t.length;o++){let i=t[o];if(i.canInvokeWith(e)){if(i.type===je&&!r){let s=this.methodName;if(s==="toString")return`<class: ${n.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(n,e)}}if(this.methodName==="toString")return`<class: ${n.$n}>`;Dr(this.methodName,this.overloads,"argument types do not match any of:")}}});function wi(n,e,t){return`${e.className} ${n}(${t.map(r=>r.className).join(", ")})`}function Ke(n){let e=n._o;e.length>1&&Dr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Dr(n,e,t){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${n}(): ${t}
	${o.join(`
	`)}`)}function st(n,e,t,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=J.getEnv());let d,f;return t===je?(d=s.vaMethod(a,c,l),f=s.nonvirtualVaMethod(a,c,l)):t===xt?(d=s.staticVaMethod(a,c,l),f=d):(d=s.constructor(c,l),f=d),rf([n,e,t,r,o,i,d,f])}function rf(n){let e=of();return Object.setPrototypeOf(e,xi),e._p=n,e}function of(){let n=function(){return n.invoke(this,arguments)};return n}xi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let n=this._r;return n!==void 0?n:null},set(n){let e=this._p,t=e[1];if(e[2]===Pr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(t.$f._patchedMethods.delete(this),o._m.revert(J),this._r=void 0),n!==null){let[i,s,l,a,c,d]=e,f=ki(i,s,l,c,d,n,this),p=Ai(a);f._m=p,this._r=f,p.replace(f,l===je,d,J,Y),t.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(n){let e=this._p[5];return n.length!==e.length?!1:e.every((t,r)=>t.isCompatible(n[r]))}},clone:{enumerable:!0,value(n){let e=this._p.slice(0,6);return st(...e,null,n)}},invoke:{value(n,e){let t=J.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===je,c=e.length,d=2+c;t.pushLocalFrame(d);let f=null;try{let p;a?p=n.$getHandle():(f=n.$borrowClassHandle(t),p=f.value);let u,_=n.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(n,a,t,Y),Ti&&l._c.has(an())&&(_=Ci));let h=[t.handle,p,u];for(let E=0;E!==c;E++)h.push(s[E].toJni(e[E],t));let g;_===on?g=r[6]:(g=r[7],a&&h.splice(2,0,n.$copyClassHandle(t)));let y=g.apply(null,h);return t.throwIfExceptionPending(),i.fromJni(y,t,!0)}finally{f!==null&&f.unref(t),t.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(n=>n.className).join(", ")}): ${this.returnType.className}`}}});function ki(n,e,t,r,o,i,s=null){let l=new Set,a=sf([n,e,t,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function sf(n){return function(){return af(arguments,n)}}function af(n,e){let t=new b(n[0],J),[r,o,i,s,l,a,c,d]=e,f=[],p;if(i===je){let h=o.$C;p=new h(n[1],on,t,!1)}else p=o;let u=an();t.pushLocalFrame(3);let _=!0;J.link(u,t);try{d.add(u);let h;c===null||!at.has(u)?h=a:h=c;let g=[],y=n.length-2;for(let T=0;T!==y;T++){let P=l[T].fromJni(n[2+T],t,!1);g.push(P),f.push(P)}let E=h.apply(p,g);if(!s.isCompatible(E))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let A=s.toJni(E,t);return s.type==="pointer"&&(A=t.popLocalFrame(A),_=!1,f.push(E)),A}catch(h){let g=h.$h;return g!==void 0?t.throw(g):Script.nextTick(()=>{throw h}),s.defaultValue}finally{J.unlink(u),_&&t.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let g=h.$dispose;g!==void 0&&g.call(h)})}}function lf(n){let{holder:e,type:t}=n[0];n.some(o=>o.type===t&&o.argumentTypes.length===0)||n.push(cf([e,t]))}function cf(n){let e=df();return Object.setPrototypeOf(e,Mi),e._p=n,e}function df(){return function(){return this}}Mi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(n){}},returnType:{enumerable:!0,get(){let n=this.holder;return n.$f.use(n.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(n){return n.length===0}},clone:{enumerable:!0,value(n){throw new Error("Invalid operation")}}});function uf(n,e,t,r,o){let i=e[2]==="s"?Rr:jr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(t,s,i===Rr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===Rr?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),ff([i,d,s,f,p])}function ff(n){return function(e){return new Ri([e].concat(n))}}function Ri(n){this._p=n}Object.defineProperties(Ri.prototype,{value:{enumerable:!0,get(){let[n,e,t,r,o]=this._p,i=J.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===jr){if(l=n.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=n.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),t.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(n){let[e,t,r,o,,i]=this._p,s=J.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(t===jr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(n))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(n,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let n=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return n.length<200?n:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(t=>t.length>200?t.slice(0,t.indexOf(" ")+1)+"...,":t).join(`
`)}}});var sn=class n{static fromBuffer(e,t){let r=Ii(t),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),pf(o,t),new n(o,r,t)}constructor(e,t,r){this.path=e,this.file=t,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:t}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(t).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),t,null,e.loader),J.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,t=e.use("dalvik.system.DexFile"),r=Ii(e),o=t.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Ii(n){let{cacheDir:e,tempFileNaming:t}=n,r=n.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(t.prefix,t.suffix+".dex",o)}function pf(n,e){e.use("java.io.File").$new(n).setWritable(!1,!1)}function hf(){switch(_e.state){case"empty":{_e.state="pending";let n=_e.factories[0],e=n.use("java.util.HashMap"),t=n.use("java.lang.Integer");_e.loaders=e.$new(),_e.Integer=t;let r=n.loader;return r!==null&&Ur(n,r),_e.state="ready",_e}case"pending":do Thread.sleep(.05);while(_e.state==="pending");return _e;case"ready":return _e}}function Ur(n,e){let{factories:t,loaders:r,Integer:o}=_e,i=o.$new(t.indexOf(n));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Oi(n){let e=at.get(n);e===void 0&&(e=0),e++,at.set(n,e)}function Pi(n){let e=at.get(n);if(e===void 0)throw new Error(`Thread ${n} is not ignored`);e--,e===0?at.delete(n):at.set(n,e)}function _f(n){return n.slice(n.lastIndexOf(".")+1)}function Vr(n,e){let t=[],r=n.getArrayLength(e);for(let o=0;o!==r;o++){let i=n.getObjectArrayElement(e,o);try{t.push(n.getTypeName(i))}finally{n.deleteLocalRef(i)}}return t}function mf(n){let e=n.split(".");return e[e.length-1]+".java"}var gf=4,ji=Process.pointerSize,$r=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Ue,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Ct(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let t=new xe(e);return this.vm=t,gi(t),Ue._initialize(t,e),this.classFactory=new Ue,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(t=>{Ue._disposeAll(t),b.dispose(t)}),Script.nextTick(()=>{xe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return It()}synchronized(e,t){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();he("VM::MonitorEnter",o.monitorEnter(r));try{t()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:t}=this.api;t==="jvm"?this._enumerateLoadedClassesJvm(e):t==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(t){e.push(t)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:t}=this.api;if(t==="jvm")this._enumerateClassLoadersJvm(e);else if(t==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(t){e.push(t)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:t,vm:r}=this,{jvmti:o}=t,i=r.getEnv(),s=Memory.alloc(gf),l=Memory.alloc(ji);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(c.add(f*ji).readPointer());o.deallocate(c);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:t,api:r}=this,o=t.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ae(t,o,l=>{let a=pr(c=>{let d=i(s,l,c);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:t,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=t.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ae(r,i,f=>{let p=hr(u=>(a.push(c(d,f,u)),!0));fr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=t.cast(f,l);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:t}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=t.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let g=_.add(24).readPointer().readUtf8String();if(g.startsWith("L")){let y=g.substring(1,g.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:t}=this,r=this.vm.getEnv(),o=t.use("java.lang.ClassLoader");return qe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?t.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:t}=this;if(t===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");t=o.$new(i.getMainLooper()),this._wakeupHandler=t}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),t.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:t}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=t.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(t){Script.nextTick(()=>{throw t})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:t}=this;if(this._isAppProcess()&&t.loader===null){let o=t.use("android.app.ActivityThread").currentApplication();o!==null&&Fi(t,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,t=e.use("android.app.ActivityThread"),r=t.currentApplication();if(r!==null){Fi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=t.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,_){return i||(i=!0,Di(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=t.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];c.implementation=function(...d){let f=c.call(this,...d);return!i&&s==="early"&&(i=!0,Di(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:t}=this,r;for(;(r=t.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,t){return this.classFactory.use(e,t)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,t){this.classFactory.choose(e,t)}retain(e){return this.classFactory.retain(e)}cast(e,t){return this.classFactory.cast(e,t)}array(e,t){return this.classFactory.array(e,t)}backtrace(e){return _r(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),t=e.getMainLooper(),r=e.myLooper();return r===null?!1:t.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return br(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Er(e,e.getEnv())}deoptimizeMethod(e){let{vm:t}=this;return yr(t,t.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let t=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=t(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Fi(n,e){let t=n.use("android.os.Process");n.loader=e.getClassLoader(),t.myUid()===t.SYSTEM_UID.value?(n.cacheDir="/data/system",n.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(n.cacheDir=e.getCacheDir().getCanonicalPath(),n.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(n.cacheDir=e.getFilesDir().getCanonicalPath(),n.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Di(n,e){let t=n.use("java.io.File");n.loader=e.getClassLoader();let r=t.$new(e.getDataDir()).getCanonicalPath();n.cacheDir=r,n.codeCacheDir=r+"/cache"}var Gr=new $r;Script.bindWeak(Gr,()=>{Gr._dispose()});var O=Gr;var Zr=["up","down","left","right"],Jr=[];for(let n=2;n<=5;n+=1)for(let e of Zr)Jr.push(`${n}_${e}`);var Hr=/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/,yf=new Set(["none","launch_app","back","home","force_stop_foreground","restart_foreground","media_play_pause","media_previous","media_next"]),Ui={high:80,standard:120,low:180};function ve(n){try{return n==null?"":String(n)}catch{return""}}function ue(n,e=88){return ve(n).replace(/[\r\n]+/g," ").slice(0,e)}function Mt(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)?Object.keys(n):[]}function Vi(n,e){let t=JSON.parse(n);if(Mt(t).length!==4||t.schemaVersion!==2)throw new Error("schema_invalid");let r=ve(t.sensitivity);if(!Object.prototype.hasOwnProperty.call(Ui,r))throw new Error("sensitivity_invalid");let o=t.feedback;if(Mt(o).length!==2||typeof o.trailEnabled!="boolean"||typeof o.toastEnabled!="boolean")throw new Error("feedback_invalid");let i=t.gestures;if(Mt(i).length!==Jr.length)throw new Error("gestures_key_count_invalid");let s={},l=new Set,a=0;for(let d of Jr){let f=i[d],p=ve(f?.type);if(!yf.has(p))throw new Error(`action_invalid:${d}`);let u;if(p==="launch_app"){let _=ve(f.packageName).trim();if(Mt(f).length!==2||!Hr.test(_))throw new Error(`launch_app_invalid:${d}`);if(!l.has(_)){if(e.getPackageManager().getLaunchIntentForPackage(_)===null)throw new Error(`target_app_unavailable:${d}`);l.add(_)}u={type:p,packageName:_}}else{if(Mt(f).length!==1)throw new Error(`action_fields_invalid:${d}`);u={type:p}}p!=="none"&&(a+=1),s[d]=u}if(a===0)throw new Error("gestures_empty");let c={schemaVersion:2,sensitivity:r,feedback:{trailEnabled:o.trailEnabled,toastEnabled:o.toastEnabled},gestures:s};return{...c,enabledCount:a,triggerDistancePx:Ui[r],signature:JSON.stringify(c)}}function Bi(n){let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(16).padStart(8,"0")}function qr(n,e){if(Number(n.getPointerCount())<e)return null;let t=0,r=0;for(let o=0;o<e;o+=1)t+=Number(n.getX(o)),r+=Number(n.getY(o));return{x:t/e,y:r/e}}function zi(n,e,t,r=1.2){let o=Math.abs(n),i=Math.abs(e);return o>=t&&o>i*r?n>0?"right":"left":i>=t&&i>o*r?e>0?"down":"up":null}var ln=class{context;handler;ownPackage;stopMode;foregroundActionDelegate;restartRunnableClass=null;pendingRestartPackages=[];toastCount=0;constructor(e,t,r,o=null){this.context=O.retain(e),this.ownPackage=ve(e.getPackageName()),this.stopMode=r,this.foregroundActionDelegate=o;let i=O.use("android.os.Handler"),s=O.use("android.os.Looper");this.handler=i.$new(s.getMainLooper()),this.restartRunnableClass=O.registerClass({name:`com.lingfans.fullscreengesture.RestartRunnable_${t}_${Process.id}`,implements:[O.use("java.lang.Runnable")],methods:{run:()=>{let l=this.pendingRestartPackages.shift()||"";try{let a=this.context.getPackageManager().getLaunchIntentForPackage(l);if(a===null)throw new Error("launch_intent_missing");let c=O.use("android.content.Intent");a.addFlags(c.FLAG_ACTIVITY_NEW_TASK.value|c.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED.value),O.use("android.content.Context").startActivity.overload("android.content.Intent").call(this.context,a)}catch(a){console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] restart_launch_failed package=${l} error=${ue(a,180)}`)}}}})}execute(e,t){let r;try{e.type==="launch_app"?r=this.launch(e.packageName||""):e.type==="back"?r=this.injectKey(4,"back","\u8FD4\u56DE"):e.type==="home"?r=this.injectKey(3,"home","\u56DE\u5230\u4E3B\u9875"):e.type==="media_play_pause"?r=this.dispatchMediaKey(85,"media_play_pause","\u64AD\u653E / \u6682\u505C"):e.type==="media_previous"?r=this.dispatchMediaKey(88,"media_previous","\u4E0A\u4E00\u66F2"):e.type==="media_next"?r=this.dispatchMediaKey(87,"media_next","\u4E0B\u4E00\u66F2"):e.type==="force_stop_foreground"?r=this.stopForeground(!1,t):e.type==="restart_foreground"?r=this.stopForeground(!0,t):r={event:"none",message:""}}catch(o){console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] failed type=${e.type} error=${ue(o,180)} stack=${ue(o?.stack,280)}`),r={event:`action_failed:${ue(o)}`,message:"\u64CD\u4F5C\u672A\u5B8C\u6210"}}return t&&r.message&&this.showToast(r.message),r}completeDelegatedAction(e,t){t&&e.message&&this.showToast(e.message)}launch(e){if(!Hr.test(e))return{event:"launch_rejected",message:"\u5E94\u7528\u4E0D\u53EF\u7528"};let t=this.context.getPackageManager().getLaunchIntentForPackage(e);if(t===null)return{event:"launch_unavailable",message:"\u5E94\u7528\u4E0D\u53EF\u7528"};let r=O.use("android.content.Intent");return t.addFlags(r.FLAG_ACTIVITY_NEW_TASK.value|r.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED.value),O.use("android.content.Context").startActivity.overload("android.content.Intent").call(this.context,t),{event:`launch_app:${e}`,message:`\u542F\u52A8\uFF1A${this.appLabel(e)}`}}injectKey(e,t,r){let o=O.use("android.hardware.input.InputManager"),i=O.use("android.view.KeyEvent"),s=O.use("android.os.SystemClock"),l=o.getInstance(),a=Number(s.uptimeMillis()),c=i.$new(a,a,i.ACTION_DOWN.value,e,0,0,-1,0,i.FLAG_FROM_SYSTEM.value,257),d=i.$new(a,Number(s.uptimeMillis()),i.ACTION_UP.value,e,0,0,-1,0,i.FLAG_FROM_SYSTEM.value,257),f=o.injectInputEvent.overload("android.view.InputEvent","int"),p=!!f.call(l,c,0),u=!!f.call(l,d,0);if(!p||!u)throw new Error("key_injection_rejected");return{event:t,message:r}}dispatchMediaKey(e,t,r){let o=O.use("android.content.Context"),i=O.use("android.view.KeyEvent"),s=this.context.getSystemService(o.AUDIO_SERVICE.value),a=O.use("android.media.AudioManager").dispatchMediaKeyEvent.overload("android.view.KeyEvent");return a.call(s,i.$new(i.ACTION_DOWN.value,e)),a.call(s,i.$new(i.ACTION_UP.value,e)),{event:t,message:r}}stopForeground(e,t=!1){if(this.stopMode==="delegate"){if(this.foregroundActionDelegate===null)throw new Error("foreground_action_delegate_missing");return this.foregroundActionDelegate(e,t)}let r=this.foregroundTarget(),o=e?"\u5F53\u524D\u5E94\u7528\u4E0D\u80FD\u91CD\u65B0\u542F\u52A8":"\u5F53\u524D\u5E94\u7528\u4E0D\u80FD\u7ED3\u675F";if(r===null||!this.canStop(r.packageName,e))return{event:"foreground_protected",message:o};let i=O.use("android.content.Context"),s=this.context.getSystemService(i.ACTIVITY_SERVICE.value);return O.use("android.app.ActivityManager").forceStopPackage.overload("java.lang.String").call(s,r.packageName),e?(this.pendingRestartPackages.push(r.packageName),this.handler.postDelayed(this.restartRunnableClass.$new(),280),{event:`restart:${r.packageName}`,message:`\u6B63\u5728\u91CD\u65B0\u542F\u52A8\uFF1A${r.label}`}):{event:`force_stop:${r.packageName}`,message:`\u5DF2\u7ED3\u675F\uFF1A${r.label}`}}foregroundTarget(){let e=O.use("android.content.Context"),t=this.context.getSystemService(e.ACTIVITY_SERVICE.value),o=O.use("android.app.ActivityManager").getRunningTasks.overload("int").call(t,1);if(o===null||o.size()!==1)return null;let i=O.use("android.app.ActivityManager$RunningTaskInfo"),l=O.cast(o.get(0),i).topActivity.value;if(l===null)return null;let a=ve(l.getPackageName());return Hr.test(a)?{packageName:a,label:this.appLabel(a)}:null}canStop(e,t){if(e==="com.android.systemui"||e===this.ownPackage||e==="com.zzh.superlingfans")return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=protected_package package=${e} own=${this.ownPackage}`),!1;let r=O.use("android.content.Intent"),o=r.$new(r.ACTION_MAIN.value);o.addCategory(r.CATEGORY_HOME.value);let i=this.context.getPackageManager().resolveActivity(o,0);if(i!==null&&i.activityInfo.value!==null&&ve(i.activityInfo.value.packageName.value)===e)return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=home package=${e}`),!1;try{let s=O.use("android.content.pm.ApplicationInfo"),l=this.context.getPackageManager().getApplicationInfo(e,0),a=s.FLAG_SYSTEM.value|s.FLAG_UPDATED_SYSTEM_APP.value;if((Number(l.flags.value)&a)!==0||Number(l.uid.value)<1e4)return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=system_app package=${e} flags=${Number(l.flags.value)} uid=${Number(l.uid.value)} systemFlags=${a}`),!1;let c=!t||this.context.getPackageManager().getLaunchIntentForPackage(e)!==null;return c||console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=no_launch_intent package=${e}`),c}catch(s){return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=package_lookup_failed package=${e} error=${ue(s,180)}`),!1}}appLabel(e){try{let t=this.context.getPackageManager(),r=t.getApplicationInfo(e,0);return ve(t.getApplicationLabel(r)).trim()||e}catch{return e}}showToast(e){let t=O.use("android.widget.Toast");t.makeText(this.context,O.use("java.lang.String").$new(e),t.LENGTH_SHORT.value).show(),this.toastCount+=1;try{let r=O.use("android.os.SystemProperties");r.set("debug.lf.fullscreen_gesture_toast_count",String(this.toastCount)),r.set("debug.lf.fullscreen_gesture_toast_message",ue(e,60))}catch{}}},cn=class{context;windowManager;view=null;bitmap=null;canvas=null;outerPaint=null;innerPaint=null;points=[];lastDrawAt=0;generation=0;watchdogDeadline=0;lifecycleActive=!1;finishRequested=!1;constructor(e,t){this.context=O.retain(e);let r=O.use("android.content.Context");this.windowManager=e.getSystemService(r.WINDOW_SERVICE.value)}markDiagnostic(e,t=""){try{let r=O.use("android.os.SystemProperties");r.set("debug.lf.fullscreen_gesture_trail_state",e),r.set("debug.lf.fullscreen_gesture_trail_generation",String(this.generation)),r.set("debug.lf.fullscreen_gesture_trail_points",String(this.points.length)),r.set("debug.lf.fullscreen_gesture_trail_error",ue(t,80))}catch{}}start(e){this.clearImmediate(),this.points=e.slice(-128),this.generation+=1,this.lifecycleActive=!0,this.finishRequested=!1;let t=this.generation;this.markDiagnostic("start_requested"),this.onMain(()=>{if(t!==this.generation)return;let r="layout_params";try{let o=O.use("android.view.WindowManager$LayoutParams"),i=O.use("android.graphics.PixelFormat"),s=O.use("android.view.Gravity"),l=Number(O.use("android.os.Build$VERSION").SDK_INT.value),a=l<=28?o.TYPE_VOLUME_OVERLAY.value:o.TYPE_APPLICATION_OVERLAY.value,c=o.FLAG_NOT_FOCUSABLE.value|o.FLAG_NOT_TOUCHABLE.value|o.FLAG_LAYOUT_IN_SCREEN.value|o.FLAG_LAYOUT_NO_LIMITS.value|(l<=28?o.FLAG_LAYOUT_INSET_DECOR.value:0),d=o.$new(-1,-1,a,c,i.TRANSLUCENT.value);d.gravity.value=s.TOP.value|s.LEFT.value;try{d.setFitInsetsTypes(0)}catch{}d.setTitle(O.use("java.lang.String").$new("LingFansGestureTrail")),r="bitmap";let f=this.context.getResources().getDisplayMetrics(),p=O.use("android.graphics.Bitmap"),u=O.use("android.graphics.Bitmap$Config");this.bitmap=p.createBitmap(Number(f.widthPixels.value),Number(f.heightPixels.value),u.ARGB_8888.value),this.canvas=O.use("android.graphics.Canvas").$new(this.bitmap),r="paint",this.createPaints(Number(f.density.value)),this.drawExistingPoints(),r="view";let _=O.use("android.view.View"),h=_.$new(this.context);l<=28&&h.setSystemUiVisibility(_.SYSTEM_UI_FLAG_LAYOUT_STABLE.value|_.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION.value|_.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN.value);let g=O.use("android.graphics.drawable.BitmapDrawable").$new(this.context.getResources(),this.bitmap);h.setBackground(g),this.view=O.retain(h),this.view.setAlpha(1),r="add_window",O.use("android.view.ViewManager").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(this.windowManager,this.view,d),this.view.invalidate(),this.watchdogDeadline=Date.now()+1e3,this.markDiagnostic("window_added"),this.scheduleWatchdog(t)}catch(o){this.clearImmediate(),this.markDiagnostic("start_failed",o),console.log(`[LINGFANS_FULLSCREEN_GESTURE_TRAIL] start_failed stage=${r} error=${ue(o,160)}`)}})}append(e){let t=this.points[this.points.length-1];if(t&&Math.hypot(e.x-t.x,e.y-t.y)<3)return;this.points.push(e),this.points.length>128&&this.points.shift();let r=Date.now();if(r-this.lastDrawAt<16)return;this.lastDrawAt=r;let o=this.generation;this.onMain(()=>{o!==this.generation||this.view===null||this.canvas===null||(t&&this.drawSegment(t,e),this.view.invalidate(),this.watchdogDeadline=Date.now()+1e3)})}finish(){if(!this.lifecycleActive||this.finishRequested)return;this.finishRequested=!0;let e=this.generation;this.markDiagnostic("finish_requested"),this.onMain(()=>{if(!(e!==this.generation||this.view===null))try{this.view.animate().alpha(0).setDuration(220).start(),this.markDiagnostic("fading"),this.scheduleCleanup(240,e)}catch{this.clearImmediate()}})}clearImmediate(){this.generation+=1;let e=this.view,t=this.bitmap;this.view=null,this.bitmap=null,this.canvas=null,this.outerPaint=null,this.innerPaint=null,this.points=[],this.lastDrawAt=0,this.watchdogDeadline=0,this.lifecycleActive=!1,this.finishRequested=!1,this.markDiagnostic("cleared"),!(e===null&&t===null)&&this.onMain(()=>{if(e!==null)try{O.use("android.view.WindowManager").removeViewImmediate.overload("android.view.View").call(this.windowManager,e)}catch{}if(t!==null)try{t.recycle()}catch{}})}cleanupGeneration(e){e===this.generation&&this.clearImmediate()}scheduleCleanup(e,t=this.generation){setTimeout(()=>{this.onMain(()=>this.cleanupGeneration(t))},e)}scheduleWatchdog(e,t=1e3){setTimeout(()=>{this.onMain(()=>{if(e!==this.generation)return;let r=this.watchdogDeadline-Date.now();r>0?this.scheduleWatchdog(e,Math.max(1,r)):this.cleanupGeneration(e)})},t)}onMain(e){O.isMainThread()?e():O.scheduleOnMainThread(e)}createPaints(e){let t=O.use("android.graphics.Paint"),r=O.use("android.graphics.Paint$Style"),o=O.use("android.graphics.Paint$Cap"),i=O.use("android.graphics.Paint$Join"),s=O.use("android.graphics.Color");this.outerPaint=t.$new(t.ANTI_ALIAS_FLAG.value),this.outerPaint.setStyle(r.STROKE.value),this.outerPaint.setStrokeCap(o.ROUND.value),this.outerPaint.setStrokeJoin(i.ROUND.value),this.outerPaint.setColor(s.argb(150,12,18,24)),this.outerPaint.setStrokeWidth(12*e),this.innerPaint=t.$new(t.ANTI_ALIAS_FLAG.value),this.innerPaint.setStyle(r.STROKE.value),this.innerPaint.setStrokeCap(o.ROUND.value),this.innerPaint.setStrokeJoin(i.ROUND.value),this.innerPaint.setColor(s.argb(235,245,248,250)),this.innerPaint.setStrokeWidth(6*e)}drawExistingPoints(){for(let e=1;e<this.points.length;e+=1)this.drawSegment(this.points[e-1],this.points[e])}drawSegment(e,t){this.canvas.drawLine(e.x,e.y,t.x,t.y,this.outerPaint),this.canvas.drawLine(e.x,e.y,t.x,t.y,this.innerPaint)}};var bf="[LINGFANS_FULLSCREEN_GESTURE_EQ100L]",Ef="opensource-system_server_fullscreen_gesture_eq100l_hook@45a324230ad36a11",kt=Ef,Yi="EQ100L",vf="/data/local/tmp/lf_superlingfans_fullscreen_gesture_config.json",$i="com.zzh.superlingfans.action.FULLSCREEN_GESTURE_CONFIG_CHANGED",Sf=.45,wf="debug.lf.fullscreen_gesture_eq100l_state",If="debug.lf.fullscreen_gesture_eq100l_pid",Af="debug.lf.fullscreen_gesture_eq100l_version",Cf="debug.lf.fullscreen_gesture_eq100l_profile",Qi="debug.lf.fullscreen_gesture_eq100l_active_version",Tf="debug.lf.fullscreen_gesture_enabled",Gi="debug.lf.fullscreen_gesture_config_hash",Ji="debug.lf.fullscreen_gesture_eq100l_enabled_count",Hi="debug.lf.fullscreen_gesture_eq100l_sensitivity",Nf="debug.lf.fullscreen_gesture_eq100l_fingers",Xi="debug.lf.fullscreen_gesture_eq100l_direction",Lf="debug.lf.fullscreen_gesture_eq100l_event",xf="debug.lf.fullscreen_gesture_eq100l_error",Wr=null,Ve=null,Rt=null,dn=null,Mf=null,Zi=null,qi=null,es=null,ut=null,Se=0,lt=0,Ye=!1,un=new Map,ct=[],fe=null;function ze(n){console.log(`${bf} ${n}`)}function Wi(n){try{return ve(Wr.get(n,""))}catch{return""}}function pe(n,e){try{Wr.set(n,ue(e))}catch(t){ze(`property_failed name=${n} error=${ue(t)}`)}}function dt(n,e=""){pe(wf,n),pe(If,Process.id),pe(Af,kt),pe(Cf,Yi),pe(xf,e)}function Ot(n){pe(Lf,n)}function kf(){return Wi(Tf)==="1"&&Wi(Qi)===kt&&fe!==null}function Rf(){let e=O.use("java.io.File").$new(vf);if(!e.exists())throw new Error("config_missing");let t=O.use("java.io.BufferedReader"),r=O.use("java.io.FileReader"),o=t.$new(r.$new(e)),i=[];try{let s=o.readLine();for(;s!==null;)i.push(ve(s)),s=o.readLine()}finally{o.close()}return i.join(`
`).trim()}function Be(n,e=!0){(Se>0||Ye)&&ze(`gesture_reset reason=${n} fingers=${Se} triggered=${Ye}`),e&&ut?.finish(),Se=0,lt=0,Ye=!1,un=new Map,ct=[]}function ts(n,e=""){try{let t=Vi(Rf(),Rt),r=Bi(t.signature);if(e!==""&&e!==r)return Ot("config_notification_rejected"),ze(`config_notification_rejected expected=${e} actual=${r}`),!1;let o=fe?.feedback.trailEnabled===!0;return(fe===null||fe.signature!==t.signature)&&(Be("config_changed",!1),fe=t,o&&!t.feedback.trailEnabled&&ut?.clearImmediate(),ze(`config_changed reason=${n} enabled=${t.enabledCount} sensitivity=${t.sensitivity} hash=${r}`)),pe(Gi,r),pe(Ji,t.enabledCount),pe(Hi,t.sensitivity),dt(dn===null?"waiting":"installed"),!0}catch(t){return fe!==null?(Ot("config_notification_rejected"),dt(dn===null?"waiting":"installed",`config_rejected:${ue(t)}`),ze(`config_update_rejected reason=${n} error=${ue(t,160)}`),!1):(fe=null,Be("config_invalid",!1),ut?.clearImmediate(),pe(Gi,""),pe(Ji,"0"),pe(Hi,""),dt("unavailable",`config:${ue(t)}`),!1)}}function Of(){let n=O.use("android.content.BroadcastReceiver"),e=O.use("android.content.IntentFilter");Zi=O.registerClass({name:`com.lingfans.fullscreengesture.F510CConfigReceiverV4_${Process.id}`,superClass:n,methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(t,r){if(ve(r.getAction())!==$i)return;let o=ve(r.getStringExtra("config_hash")).trim();if(!/^[0-9a-f]{8}$/.test(o)){Ot("config_notification_rejected");return}ts("broadcast",o)}}}}),qi=Zi.$new(),Rt.registerReceiver(qi,e.$new($i))}function Pf(n){return fe!==null&&Zr.some(e=>fe?.gestures[`${n}_${e}`].type!=="none")}function jf(n,e){let t=new Map;for(let o=0;o<e;o+=1)t.set(Number(n.getPointerId(o)),{x:Number(n.getX(o)),y:Number(n.getY(o))});un=t,Se=e,Ye=!1;let r=qr(n,e);ct=r===null?[]:[r],pe(Nf,e),pe(Xi,""),Ot(`${e}_armed`)}function Ff(n){let e=0,t=0;for(let r=0;r<Se;r+=1){let o=un.get(Number(n.getPointerId(r)));if(!o)return null;e+=Number(n.getX(r))-o.x,t+=Number(n.getY(r))-o.y}return{x:e/Se,y:t/Se}}function Df(n,e){if(fe===null)return!1;let t=fe.triggerDistancePx*Sf;for(let r=0;r<Se;r+=1){let o=un.get(Number(n.getPointerId(r)));if(!o)return!1;let i=Number(n.getX(r))-o.x,s=Number(n.getY(r))-o.y;if(e==="left"&&!(i<=-t&&Math.abs(i)>Math.abs(s))||e==="right"&&!(i>=t&&Math.abs(i)>Math.abs(s))||e==="up"&&!(s<=-t&&Math.abs(s)>Math.abs(i))||e==="down"&&!(s>=t&&Math.abs(s)>Math.abs(i)))return!1}return!0}function Ki(n,e){if(e!==0||!kf()){Se>0&&Be("inactive_or_other_display");return}let t=Number(n.getActionMasked()),r=Number(n.getPointerCount());if(t===Ve.ACTION_DOWN.value){Be("new_down"),lt=1;return}if(t===Ve.ACTION_POINTER_DOWN.value){lt=Math.max(lt,r),r>=2&&r<=5&&Pf(r)?jf(n,r):r>=2&&(Be(r>5?"too_many_fingers":"finger_count_disabled"),lt=r);return}if(t===Ve.ACTION_MOVE.value&&Se>=2){if(r!==Se||lt>5){Be("pointer_structure_changed");return}let o=qr(n,Se);if(o!==null&&(ct.length>=128&&ct.splice(1,1),ct.push(o),Ye&&ut?.append(o)),Ye||fe===null)return;let i=Ff(n);if(i===null){Be("pointer_identity_changed");return}let s=zi(i.x,i.y,fe.triggerDistancePx);if(s===null||!Df(n,s))return;let l=`${Se}_${s}`,a=fe.gestures[l];if(a.type==="none")return;Ye=!0,pe(Xi,s),fe.feedback.trailEnabled&&ut?.start(ct);let c=es?.execute(a,fe.feedback.toastEnabled);Ot(`${l}_${c?.event||"submitted"}`),dt("installed");return}(t===Ve.ACTION_POINTER_UP.value||t===Ve.ACTION_UP.value||t===Ve.ACTION_CANCEL.value)&&Be(t===Ve.ACTION_CANCEL.value?"cancel":"up")}O.perform(()=>{Wr=O.use("android.os.SystemProperties"),Ve=O.use("android.view.MotionEvent"),pe(Qi,kt),dt("starting"),ze(`java_available android=${O.androidVersion} pid=${Process.id} version=${kt}`);try{let n=O.use("android.view.WindowManagerPolicyConstants$PointerEventListener");dn=O.registerClass({name:`com.lingfans.fullscreengesture.F510CPointerListenerV4_${Process.id}`,implements:[n],methods:{onPointerEvent:[{returnType:"void",argumentTypes:["android.view.MotionEvent"],implementation(r){Ki(r,0)}},{returnType:"void",argumentTypes:["android.view.MotionEvent","int"],implementation(r,o){Ki(r,Number(o))}}]}}).$new();let t=!1;O.choose("com.android.server.wm.WindowManagerService",{onMatch(r){if(t)return;t=!0,Mf=r;let o=r.getClass().getDeclaredField("mContext");o.setAccessible(!0),Rt=O.cast(o.get(r),O.use("android.content.Context")),es=new ln(Rt,"F510CV4","force_stop"),ut=new cn(Rt,"F510CV4"),Of(),r.registerPointerEventListener(dn),ts("listener_registered"),ze(`hooks_installed version=${kt} profile=${Yi}`)},onComplete(){if(!t)throw new Error("window_manager_instance_missing")}})}catch(n){dt("failed",`install:${ue(n)}`),ze(`listener_register_failed error=${ue(n,180)}`)}});})();
/* LINGFANS_SCRIPT_ID: system_server_fullscreen_gesture_eq100l_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-system_server_fullscreen_gesture_eq100l_hook@45a324230ad36a11 */
/* LINGFANS_PLAN_BINDING: plan.fullscreen_gesture_eq100|runtime.fullscreen_gesture_eq100.ac75197356207289 */
