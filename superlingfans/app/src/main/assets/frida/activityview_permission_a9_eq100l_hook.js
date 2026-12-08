"use strict";(()=>{var zi=Object.defineProperty;var $i=(t,e)=>{for(var n in e)zi(t,n,{get:e[n],enumerable:!0})};var Pe=[],Ne=[],sn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=sn.length;t<e;++t)Pe[t]=sn[t],Ne[sn.charCodeAt(t)]=t;Ne[45]=62;Ne[95]=63;function Ji(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Gi(t,e,n){return(e+n)*3/4-n}function Zr(t){let e=Ji(t),n=e[0],r=e[1],o=new Uint8Array(Gi(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Ne[t.charCodeAt(l)]<<18|Ne[t.charCodeAt(l+1)]<<12|Ne[t.charCodeAt(l+2)]<<6|Ne[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Ne[t.charCodeAt(l)]<<2|Ne[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Ne[t.charCodeAt(l)]<<10|Ne[t.charCodeAt(l+1)]<<4|Ne[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Hi(t){return Pe[t>>18&63]+Pe[t>>12&63]+Pe[t>>6&63]+Pe[t&63]}function Zi(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Hi(i))}return r.join("")}function an(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(Zi(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Pe[i>>2]+Pe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Pe[i>>10]+Pe[i>>4&63]+Pe[i<<2&63]+"=")}return r.join("")}function ct(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,p=n?o-1:0,f=n?-1:1,u=t[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+p],p+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function ln(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+p>=1?e+=f/a:e+=f*Math.pow(2,1-p),e*a>=2&&(s++,a/=2),s+p>=d?(l=0,s=d):s+p>=1?(l=(e*a-1)*Math.pow(2,o),s=s+p):(l=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=h*128}var Ki={INSPECT_MAX_BYTES:50},cn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Ve(t){if(t>cn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return fn(t)}return Qr(t,e,n)}g.poolSize=8192;function Qr(t,e,n){if(typeof t=="string")return Yi(t,e);if(ArrayBuffer.isView(t))return Xi(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return un(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=es(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return Qr(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function Yr(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Qi(t,e,n){return Yr(t),t<=0?Ve(t):e!==void 0?typeof n=="string"?Ve(t).fill(e,n):Ve(t).fill(e):Ve(t)}g.alloc=function(t,e,n){return Qi(t,e,n)};function fn(t){return Yr(t),Ve(t<0?0:hn(t)|0)}g.allocUnsafe=function(t){return fn(t)};g.allocUnsafeSlow=function(t){return fn(t)};function Yi(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Xr(t,e)|0,r=Ve(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function dn(t){let e=t.length<0?0:hn(t.length)|0,n=Ve(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Xi(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return un(e.buffer,e.byteOffset,e.byteLength)}return dn(t)}function un(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function es(t){if(g.isBuffer(t)){let e=hn(t.length)|0,n=Ve(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ve(0):dn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return dn(t.data)}function hn(t){if(t>=cn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+cn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Xr(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return pn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return lo(t).length;default:if(o)return r?-1:pn(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=Xr;function ts(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return us(this,e,n);case"utf8":case"utf-8":return to(this,e,n);case"ascii":return cs(this,e,n);case"latin1":case"binary":return ds(this,e,n);case"base64":return as(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ps(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function Ze(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)Ze(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)Ze(this,n,n+3),Ze(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)Ze(this,n,n+7),Ze(this,n+1,n+6),Ze(this,n+2,n+5),Ze(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?to(this,0,e):ts.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=Ki.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let p=0;p<a;++p)if(c[p]!==d[p]){s=c[p],l=d[p];break}return s<l?-1:l<s?1:0};function eo(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:qr(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):qr(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function qr(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let p=0;p<l;p++)if(a(t,c+p)!==a(e,p)){d=!1;break}if(d)return c}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return eo(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return eo(this,e,n,r,!1)};function ns(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function rs(t,e,n,r){return Ct(pn(e,t.length-n),t,n,r)}function os(t,e,n,r){return Ct(ms(e),t,n,r)}function is(t,e,n,r){return Ct(lo(e),t,n,r)}function ss(t,e,n,r){return Ct(gs(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return ns(this,e,n,r);case"utf8":case"utf-8":return rs(this,e,n,r);case"ascii":case"latin1":case"binary":return os(this,e,n,r);case"base64":return is(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return ss(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function as(t,e,n){return e===0&&n===t.length?an(t):an(t.slice(e,n))}function to(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,p;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(p=(i&31)<<6|a&63,p>127&&(s=p));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(p=(i&15)<<12|(a&63)<<6|c&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(p=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return ls(r)}var Wr=4096;function ls(t){let e=t.length;if(e<=Wr)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=Wr));return n}function cs(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function ds(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function us(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=ys[t[i]];return o}function ps(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function ye(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ye(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ye(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||ye(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||ye(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||ye(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||ye(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||ye(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ye(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ye(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||ye(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||ye(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||ye(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||ye(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||ye(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,tt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&dt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||ye(e,4,this.length),ct(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||ye(e,4,this.length),ct(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||ye(e,8,this.length),ct(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||ye(e,8,this.length),ct(this,e,!1,52,8)};function Ae(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ae(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;Ae(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function no(t,e,n,r,o){ao(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function ro(t,e,n,r,o){ao(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return no(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return ro(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ae(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);Ae(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||Ae(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return no(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return ro(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function oo(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function io(t,e,n,r,o){return e=+e,n=n>>>0,o||oo(t,e,n,4,34028234663852886e22,-34028234663852886e22),ln(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return io(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return io(this,e,n,!1,r)};function so(t,e,n,r,o){return e=+e,n=n>>>0,o||oo(t,e,n,8,17976931348623157e292,-17976931348623157e292),ln(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return so(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return so(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var et={};function _n(t,e,n){et[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}_n("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);_n("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);_n("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=Kr(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=Kr(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Kr(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function fs(t,e,n){tt(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&dt(e,t.length-(n+1))}function ao(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new et.ERR_OUT_OF_RANGE("value",l,t)}fs(r,o,i)}function tt(t,e){if(typeof t!="number")throw new et.ERR_INVALID_ARG_TYPE(e,"number",t)}function dt(t,e,n){throw Math.floor(t)!==t?(tt(t,n),new et.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new et.ERR_BUFFER_OUT_OF_BOUNDS:new et.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var hs=/[^+/0-9A-Za-z-_]/g;function _s(t){if(t=t.split("=")[0],t=t.trim().replace(hs,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function pn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function ms(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function gs(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function lo(t){return Zr(_s(t))}function Ct(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var ys=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var qt={};$i(qt,{ArtMethod:()=>Vt,ArtStackVisitor:()=>qn,DVM_JNI_ENV_OFFSET_SELF:()=>xo,HandleVector:()=>gt,VariableSizedHandleScope:()=>yt,backtrace:()=>cr,deoptimizeBootImage:()=>hr,deoptimizeEverything:()=>fr,deoptimizeMethod:()=>pr,ensureClassInitialized:()=>Bl,getAndroidApiLevel:()=>fe,getAndroidVersion:()=>bt,getApi:()=>Y,getArtApexVersion:()=>nr,getArtClassSpec:()=>or,getArtFieldSpec:()=>Ht,getArtMethodSpec:()=>Te,getArtThreadFromEnv:()=>Zt,getArtThreadSpec:()=>ot,makeArtClassLoaderVisitor:()=>lr,makeArtClassVisitor:()=>ar,makeMethodMangler:()=>Rc,makeObjectVisitorPredicate:()=>mr,revertGlobalPatches:()=>dr,translateMethod:()=>jc,withAllArtThreadsSuspended:()=>sr,withRunnableArtThread:()=>xe});var{pageSize:mn,pointerSize:bs}=Process,gn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=mn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<mn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),p=o||c.and(l).isNull();if(d&&p)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(mn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=co(o.sub(e)),l=co(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function co(t){let e=bs===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function yn(t){return new gn(t)}function ve(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Nt={v1_0:805371904,v1_2:805372416},xt={canTagObjects:1},{pointerSize:Es}=Process,vs={exceptions:"propagate"};function Be(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Be.prototype.deallocate=ut(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Be.prototype.getLoadedClasses=ut(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ve("EnvJvmti::getLoadedClasses",r)});Be.prototype.iterateOverInstancesOfClass=ut(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ve("EnvJvmti::iterateOverInstancesOfClass",i)});Be.prototype.getObjectsWithTags=ut(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ve("EnvJvmti::getObjectsWithTags",s)});Be.prototype.addCapabilities=ut(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function ut(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Es).readPointer(),e,n,vs));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function ze(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function be(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var Mt=Process.pointerSize,Ge=2,Ss=28,ws=34,Is=37,As=40,ks=43,Ts=46,Ls=49,Cs=52,Ns=55,xs=58,Ms=61,Os=64,Rs=67,js=70,Ps=73,Fs=76,Ds=79,Us=82,Vs=85,Bs=88,zs=91,$s=114,Js=117,Gs=120,Hs=123,Zs=126,qs=129,Ws=132,Ks=135,Qs=138,Ys=141,Xs=95,ea=96,ta=97,na=98,ra=99,oa=100,ia=101,sa=102,aa=103,la=104,ca=105,da=106,ua=107,pa=108,fa=109,ha=110,_a=111,ma=112,ga=145,ya=146,ba=147,Ea=148,va=149,Sa=150,wa=151,Ia=152,Aa=153,ka=154,Ta=155,La=156,Ca=157,Na=158,xa=159,Ma=160,Oa=161,Ra=162,ja={pointer:ws,uint8:Is,int8:As,uint16:ks,int16:Ts,int32:Ls,int64:Cs,float:Ns,double:xs,void:Ms},Pa={pointer:Os,uint8:Rs,int8:js,uint16:Ps,int16:Fs,int32:Ds,int64:Us,float:Vs,double:Bs,void:zs},Fa={pointer:$s,uint8:Js,int8:Gs,uint16:Hs,int16:Zs,int32:qs,int64:Ws,float:Ks,double:Qs,void:Ys},Da={pointer:Xs,uint8:ea,int8:ta,uint16:na,int16:ra,int32:oa,int64:ia,float:sa,double:aa},Ua={pointer:la,uint8:ca,int8:da,uint16:ua,int16:pa,int32:fa,int64:ha,float:_a,double:ma},Va={pointer:ga,uint8:ya,int8:ba,uint16:Ea,int16:va,int32:Sa,int64:wa,float:Ia,double:Aa},Ba={pointer:ka,uint8:Ta,int8:La,uint16:Ca,int16:Na,int32:xa,int64:Ma,float:Oa,double:Ra},po={exceptions:"propagate"},bn=null,Nn=[];E.dispose=function(t){Nn.forEach(t.deleteGlobalRef,t),Nn=[]};function qe(t){return Nn.push(t),t}function Ot(t){return bn===null&&(bn=t.handle.readPointer()),bn}function M(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Ot(this).add(t*Mt).readPointer(),e,n,po));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=M(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=M(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,za(this.vm,e)),o};function za(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=M(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=M(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=M(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=M(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=M(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=M(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=M(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=M(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=M(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=M(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=M(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=M(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=M(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=M(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=M(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=M(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=M(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=M(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=M(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=M(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=M(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=M(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=M(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=M(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=M(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=M(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=M(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=M(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=M(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=M(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=M(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=M(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=M(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=M(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=M(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=M(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=M(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=M(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=M(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=M(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=M(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=M(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=M(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=M(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=M(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=M(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=M(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=M(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=M(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=M(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=M(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=M(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=M(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseByteArrayElements=M(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseCharArrayElements=M(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseShortArrayElements=M(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseIntArrayElements=M(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseLongArrayElements=M(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseFloatArrayElements=M(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.releaseDoubleArrayElements=M(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});E.prototype.getByteArrayRegion=M(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=M(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=M(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=M(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=M(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=M(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=M(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=M(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=M(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=M(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=M(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=M(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=M(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=M(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var uo=new Map;function Rt(t,e,n,r){return Mn(this,"p",Ja,t,e,n,r)}function xn(t,e,n,r){return Mn(this,"v",Ga,t,e,n,r)}function $a(t,e,n,r){return Mn(this,"n",Ha,t,e,n,r)}function Mn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=uo.get(l);return a===void 0&&(a=n(t,r,o,i,po),uo.set(l,a)),a}function Ja(t,e,n,r,o){return new NativeFunction(Ot(t).add(e*Mt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Ga(t,e,n,r,o){return new NativeFunction(Ot(t).add(e*Mt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function Ha(t,e,n,r,o){return new NativeFunction(Ot(t).add(e*Mt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return xn.call(this,Ss,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=ja[t];if(r===void 0)throw new Error("Unsupported type: "+t);return xn.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=Pa[t];if(r===void 0)throw new Error("Unsupported type: "+t);return $a.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=Fa[t];if(r===void 0)throw new Error("Unsupported type: "+t);return xn.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=Da[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=Va[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,t,[])};E.prototype.setField=function(t){let e=Ua[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=Ba[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Rt.call(this,e,"void",[t])};var En=null;E.prototype.javaLangClass=function(){if(En===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);En={handle:qe(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return En};var vn=null;E.prototype.javaLangObject=function(){if(vn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);vn={handle:qe(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return vn};var Sn=null;E.prototype.javaLangReflectConstructor=function(){if(Sn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Sn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Sn};var wn=null;E.prototype.javaLangReflectMethod=function(){if(wn===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);wn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return wn};var In=null;E.prototype.javaLangReflectField=function(){if(In===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);In={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return In};var An=null;E.prototype.javaLangReflectTypeVariable=function(){if(An===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);An={handle:qe(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return An};var kn=null;E.prototype.javaLangReflectWildcardType=function(){if(kn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);kn={handle:qe(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return kn};var Tn=null;E.prototype.javaLangReflectGenericArrayType=function(){if(Tn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Tn={handle:qe(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Tn};var Ln=null;E.prototype.javaLangReflectParameterizedType=function(){if(Ln===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Ln={handle:qe(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Ln};var Cn=null;E.prototype.javaLangString=function(){if(Cn===null){let t=this.findClass("java/lang/String");try{Cn={handle:qe(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Cn};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var fo=65542,nt=Process.pointerSize,On=Process.getCurrentThreadId(),We=new Map,pt=new Map;function Fe(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*nt).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*nt).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*nt).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),We.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===On;if(f||this.unlink(a),!p&&!f){let u=We.get(a);We.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(nt);return ve("VM::AttachCurrentThread",n(e,l,NULL)),new E(l.readPointer(),this)},this.detachCurrentThread=function(){ve("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();We.has(l)&&We.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(nt),c=o(e,a,fo);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ve("VM::GetEnv",c),new E(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(fo);return l===null?null:new E(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(nt);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=pt.get(l);c===void 0?pt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=pt.get(l);a[1]===1?pt.delete(l):a[1]--};function s(l){let a=pt.get(l);return a===void 0?null:a[0]}i.call(this)}Fe.dispose=function(t){We.get(On)===!0&&(We.delete(On),t.detachCurrentThread())};var Za=4,A=Process.pointerSize,{readU32:qa,readPointer:Wa,writeU32:Ka,writePointer:Qa}=NativePointer.prototype,Ya=1,Xa=8,el=16,Dt=256,tl=524288,nl=2097152,No=1073741824,rl=524288,ol=134217728,ho=1048576,il=2097152,sl=268435456,al=268435456,ll=0,Jn=3,Gn=5,tr=ptr(1).not(),cl=2147467263,dl=4294963200,Gt=17*A,ul=18*A,xo=12,pl=112,fl=116,hl=0,jn=56,_o=4,_l=8,ml=10,gl=12,yl=14,bl=28,El=36,vl=0,Sl=1,wl=2,Il=3,Al=4,kl=5,Tl=6,Ll=7,mo=2147483648,Cl=28,mt=3*A,Nl=3*A,xl=1,Ml=1,Mo=be($l),Ol=be(nc),Te=be(oc),ot=be(ic),Rl=be(sc),jl=be(_c),bt=be(dc),Oo=be(uc),fe=be(pc),nr=be(fc),Pl=be(bc),Fl=Process.arch==="ia32"?id:od,ae={exceptions:"propagate"},ft={},Pn=null,Fn=null,Ro=null,me=null,rr=[],Ut=new Map,jo=[],Dn=null,go=0,yo=!1,bo=!1,ht=null,Dl=[],Un=null,jt=null;function Y(){return Pn===null&&(Pn=Ul()),Pn}function Ul(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],ae)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],ae)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;fe()>=26?_=Fl(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],ae),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],ae);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],ae);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],ae);this["art::gc::Heap::GetInstances"]=function(h,m,y,v,L){_(h,m,y,0,v,L)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Ft(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=yc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Ft(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Ft(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Ft(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],ae)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],ae);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],ae);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],ae);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],ae):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(A),p=Memory.alloc(Za);if(ve("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=fe(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(A).readPointer();o.artRuntime=h;let m=Mo(o),y=m.offset,v=y.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,nr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let N=h.add(y.classLinker).readPointer(),P=rc(h,m).offset,D=N.add(P.quickResolutionTrampoline).readPointer(),O=N.add(P.quickImtConflictTrampoline).readPointer(),R=N.add(P.quickGenericJniTrampoline).readPointer(),w=N.add(P.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:N,quickResolutionTrampoline:D,quickImtConflictTrampoline:O,quickGenericJniTrampoline:R,quickToInterpreterBridgeTrampoline:w};let C=new Fe(o);o.artQuickGenericJniTrampoline=Vn(R,C),o.artQuickToInterpreterBridge=Vn(w,C),o.artQuickResolutionTrampoline=Vn(D,C),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Yc(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Xc(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),me=Sc(o,C),rd(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[Vl(C,this.artRuntime)]),j[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],ae),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],ae),Ro=r?Qn:Yn,o}function Vl(t,e){let n=null;return t.perform(()=>{let r=Y().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(A);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Nt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Be(a,t);let c=Memory.alloc(8);c.writeU64(xt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function Bl(t,e){Y().flavor==="art"&&t.getClassName(e)}function zl(t){return{offset:A===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function $l(t){let e=t.vm,n=t.artRuntime,r=A===4?200:384,o=r+100*A,i=fe(),s=Oo(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=A)if(n.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||l?(f=[d-4*A],u=d-A):i>=30||s==="R"?(f=[d-3*A,d-4*A],u=d-A):i>=29?f=[d-2*A]:i>=27?f=[d-mt-3*A]:f=[d-mt-2*A];for(let _ of f){let h=_-A,m=h-A,y;l?y=m-9*A:i>=24?y=m-8*A:i>=23?y=m-7*A:y=m-4*A;let v={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(Po(n,v)!==null){a=v;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=nr()>=36e7;return a.offset.instrumentation=c?Wl(t):Gl(t),a.offset.jniIdsIndirection=Xl(t),a}var Jl={ia32:Eo,x64:Eo,arm:Hl,arm64:Zl};function Gl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:ze(e,Jl[Process.arch],{limit:30})}function Eo(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Hl(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function Zl(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var ql={ia32:vo,x64:vo,arm:Kl,arm64:Ql};function Wl(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:ze(e,ql[Process.arch],{limit:30})}function vo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Kl(t){return null}function Ql(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Yl={ia32:So,x64:So,arm:ec,arm64:tc};function Xl(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=ze(e,Yl[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function So(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function ec(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function tc(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function nc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${A}-${fe()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function rc(t,e){let n=Po(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Po(t,e){if(Fn!==null)return Fn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=A===4?100:200,l=s+100*A,a=fe(),c=null;for(let d=s;d!==l;d+=A)if(o.add(d).readPointer().equals(i)){let f;a>=30||Oo()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let u=d+f*A,_;a>=23?_=u-2*A:_=u-3*A,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-A,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+A}};break}return c!==null&&(Fn=c),c}function or(t){let n=null;return t.perform(r=>{let o=Ht(t),i=Te(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:A,artArrayEntrySize:i.size,artArrayMax:100},a=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},c=(f,u,_,h)=>{try{let m=a(f,u,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let v=0;v!==y;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;xe(t,r,R=>{f=Y()["art::JavaVMExt::DecodeGlobal"](t,R,p)});let u=Ao(r.getFieldId(p,"name","Ljava/lang/String;")),_=Ao(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,m=-1;for(let R=0;R!==256;R+=4)h===-1&&c(f,R,_,s)&&(h=R),m===-1&&c(f,R,u,s)&&(m=R);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,v=m,L=-1,N=ur(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let R=0;R!==256;R+=4)L===-1&&c(f,R,N,l)&&(L=R);if(L===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let P=-1,O=a(f,L,l.artArrayLengthSize).length;for(let R=L;R!==256;R+=4)if(f.add(R).readU16()===O){P=R;break}if(P===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:L,sfields:y,copiedMethodsOffset:P}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),n}function oc(t){let e=Y(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=ur(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=fe(),d=c<=21?8:A,p=Ya|Xa|el|Dt,f=~(No|sl|il)>>>0,u=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let L=i.add(v);if(u===null){let N=L.readPointer();N.compare(l)>=0&&N.compare(a)<0&&(u=v,h--)}_===null&&(L.readU32()&f)===p&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+A,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function Ht(t){let e=fe();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function ic(t){let e=fe(),n;return t.perform(r=>{let o=Zt(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,p=null;for(let f=144;f!==256;f+=A)if(o.add(f).readPointer().equals(i)){l=f-6*A,d=f-4*A,p=f+2*A,e<=22&&(l-=A,s=l-A-9*8-3*4,a=f+6*A,d-=A,p-=A),c=f+9*A,e<=22&&(c+=2*A+4,A===8&&(c+=4)),e>=23&&(c+=A);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:p}}}),n}function sc(){return fe()>=23?{offset:{topQuickFrame:0,link:A}}:{offset:{topQuickFrame:2*A,link:0}}}var ac={ia32:wo,x64:wo,arm:lc,arm64:cc};function Vn(t,e){let n;return e.perform(r=>{let o=Zt(r),i=ac[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function wo(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function lc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function cc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Zt(t){return t.handle.add(A).readPointer()}function dc(){return ir("ro.build.version.release")}function uc(){return ir("ro.build.version.codename")}function pc(){return parseInt(ir("ro.build.version.sdk"),10)}function fc(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Io()}catch{return Io()}}function Io(){return fe()*1e7}var Bn=null,hc=92;function ir(t){Bn===null&&(Bn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ae));let e=Memory.alloc(hc);return Bn(Memory.allocUtf8String(t),e),e.readUtf8String()}function xe(t,e,n){let r=jl(t,e),o=Zt(e).toString();if(ft[o]=n,r(e.handle),ft[o]!==void 0)throw delete ft[o],new Error("Unable to perform state transition; please file a bug")}function _c(t,e){let n=new NativeCallback(mc,"void",["pointer"]);return Uo(t,e,n)}function mc(t){let e=t.toString(),n=ft[e];delete ft[e],n(t)}function sr(t){let e=Y(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Hn=class{constructor(e){let n=Memory.alloc(4*A),r=n.add(A);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*A).writePointer(o),this.handle=n,this._onVisit=o}};function ar(t){return Y()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Hn(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Zn=class{constructor(e){let n=Memory.alloc(4*A),r=n.add(A);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*A).writePointer(o),this.handle=n,this._onVisit=o}};function lr(t){return new Zn(t)}var gc={"include-inlined-frames":0,"skip-inlined-frames":1},qn=class{constructor(e,n,r,o=0,i=!0){let s=Y(),l=512,a=3*A,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,gc[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*A).writePointer(p),this.handle=c,this._onVisitFrame=p;let f=c.add(A===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(A),this._curQuickFramePc=f.add(2*A),this._curOatQuickMethodHeader=f.add(3*A),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Y()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Vt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new $t;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Vt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new $t;return Y()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function yc(t){return function(e){let n=Memory.alloc(12);return Pl(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function bc(t){let e=NULL;switch(Process.arch){case"ia32":e=rt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=rt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=rt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=rt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ae)}var Ec={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Wn={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function rt(t,e){Dn===null&&(Dn=Memory.alloc(Process.pageSize));let n=Dn.add(go),r=Process.arch,o=Wn[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),go+=t,r==="arm"?n.or(1):n}function vc(t,e){wc(e),Lc(e)}function Sc(t,e){let n=ot(e).offset,r=Rl().offset,o=`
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
`,i=8,s=A,l=A,a=A,d=Memory.alloc(i+s+l+a),p=d.add(i),f=p.add(s),u=f.add(l),_=t.find(A===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function wc(t){bo||(bo=!0,Ic(t),Ac(),kc(),Tc())}function Ic(t){let e=Y();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new zt(r);o.activate(t),jo.push(o)})}function Ac(){let t=Y(),e=fe(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,me.hooks.Interpreter.doCall)}function kc(){let t=Y(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Te(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){me.replacedMethods.synchronize(i,r,o)}})}function Tc(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Y(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=Te(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){me.replacedMethods.synchronize(c,l,a)});return}}function Lc(t){if(yo)return;if(yo=!0,!Nc()){let{getOatQuickMethodHeaderImpl:i}=me;if(i===null)return;try{Interceptor.replace(i,me.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=fe(),n=null,r=Y();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,me.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,me.hooks.Gc.runFlip)}var Cc={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:zn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:zn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:zn}],instrument:Mc},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:$n},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:$n},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:$n}],instrument:Oc}};function zn({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,p;return l.mnemonic==="beq"?(d=c,p=a):(d=a,p=c),ze(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function $n({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),ze(c,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Nc(){if(fe()<31)return!1;let t=Cc[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=xc})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Y().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function xc(){return{}}var Bt=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Mc({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let p=["r0","r1","r2","r3"];a.putPushRegs(p),a.putCallAddressWithArguments(me.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(p);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),rr.push(new Bt(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Oc({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(me.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,u=f.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),rr.push(new Bt(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function Rc(t){return new Ro(t)}function jc(t){return me.replacedMethods.translate(t)}function cr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return ht===null&&(ht=Pc(t,r)),ht.backtrace(r,n)}function Pc(t,e){let n=Y(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:me.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ae),s=new NativeFunction(o._destroy,"void",["pointer"],ae),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=Uo(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new Kn(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var Kn=class{constructor(e){this.handle=e}get id(){return ht.getId(this.handle)}get frames(){return ht.getFrames(this.handle)}};function dr(){Ut.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Ut.clear();for(let t of jo.splice(0))t.deactivate();for(let t of rr.splice(0))t.revert()}function ur(t){return Fo(t,"art::jni::JniIdManager::DecodeMethodId")}function Ao(t){return Fo(t,"art::jni::JniIdManager::DecodeFieldId")}function Fo(t,e){let n=Y(),r=Mo(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==ll){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Fc={ia32:Dc,x64:Uc,arm:Vc,arm64:Bc};function Dc(t,e,n,r,o){let i=ot(o).offset,s=Te(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(p),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(me.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function Uc(t,e,n,r,o){let i=ot(o).offset,s=Te(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(p),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(me.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function Vc(t,e,n,r,o){let i=Te(o).offset,s=e.and(tr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),p=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(p),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(me.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Bc(t,e,n,{availableScratchRegs:r},o){let i=Te(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(me.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var zc={ia32:ko,x64:ko,arm:$c,arm64:Jc};function ko(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function $c(t,e,n){let r=t.and(tr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Jc(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Gc={ia32:5,x64:16,arm:8,arm64:16},zt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(tr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Wn[Process.arch],o=Ec[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),p=new Set(c),{read:f,written:u}=l.input.regsAccessed;for(let _ of[f,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,p.delete(m)}if(p.size===0)break;a=d,c=p}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){jt===null&&(jt=yn(A===4?128:256));let e=Gc[Process.arch],n,r,o=1,i={};if(A===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=cl):Process.arch==="arm64"&&(n=8,s=dl,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=jt.allocateSlice(r,o),i}_destroyTrampoline(){jt.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Fc[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=zc[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Wn[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Hc(t){let e=Y(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Qn=class{constructor(e){let n=ur(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=To(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&al)!==0&&Zc()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*A).readPointer(),this.originalMethod=To(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=Wc(c,o);this.replacementMethodId=d,Pt(d,{jniCode:e,accessFlags:(a&~(nl|tl|ho)|Dt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=No|ol|ho;(a&Dt)===0&&(p|=rl),Pt(c,{accessFlags:(a&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&Pt(c,{quickCode:i.artQuickToInterpreterBridge},o),!Hc(f)){let u=new zt(f);u.activate(o),this.interceptor=u}me.replacedMethods.set(c,d),vc(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Pt(n,this.originalMethod,e),me.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function Zc(){return fe()<28}function To(t,e){let r=Te(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?qa:Wa;return o[i]=a.call(l),o},{})}function Pt(t,e,n){let o=Te(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?Ka:Qa).call(l,e[i])})}var Yn=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,jn);let l=r.reduce((f,u)=>f+u.size,0);n&&l++;let a=(s.add(_o).readU32()|Dt)>>>0,c=l,d=0,p=l;s.add(_o).writeU32(a),s.add(ml).writeU16(c),s.add(gl).writeU16(d),s.add(yl).writeU16(p),s.add(El).writeU32(qc(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,jn)}resolveTarget(e,n,r,o){let i=r.handle.add(xo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;n?l=s.add(hl).readPointer():l=s;let a=l.toString(16),c=Ut.get(a);if(c===void 0){let f=l.add(fl),u=l.add(pl),_=f.readPointer(),h=u.readS32(),m=h*A,y=Memory.alloc(2*m);Memory.copy(y,_,m),f.writePointer(y),c={classObject:l,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},Ut.set(a,c)}let d=this.methodId.toString(16),p=c.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,jn);let f=c.shadowVtableCount++;c.shadowVtable.add(f*A).writePointer(p),p.add(_l).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,p)}return p}};function qc(t){if(Process.arch!=="ia32")return mo;let e=t.add(bl).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return mo;let n;switch(e[0]){case"V":n=vl;break;case"F":n=Sl;break;case"D":n=wl;break;case"J":n=Il;break;case"Z":case"B":n=Ll;break;case"C":n=Tl;break;case"S":n=kl;break;default:n=Al;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Cl|r}function Wc(t,e){let n=Y();if(fe()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Te(e).size)}function pr(t,e,n){Do(t,e,Gn,n)}function fr(t,e){Do(t,e,Jn)}function hr(t,e){let n=Y();if(fe()<26)throw new Error("This API is only available on Android >= 8.0");xe(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Do(t,e,n,r){let o=Y();if(fe()<24)throw new Error("This API is only available on Android >= 7.0");xe(t,e,i=>{if(fe()<30){if(!o.isJdwpStarted()){let l=Kc(o);Dl.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+A);switch(s.writeU32(n),n){case Jn:break;case Gn:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Ol().offset.deoptimizationEnabled).readU8()||l(s)),n){case Jn:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Gn:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Xn=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Lo(),i=Lo();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Kc(t){let e=new Xn;t["art::Dbg::SetJdwpAllowed"](1);let n=Qc();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Qc(){let t=fe()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+mt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(mt).writeU16(i),l}function Lo(){Un===null&&(Un=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Un(xl,Ml,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Yc(t){let e=zl().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Xc(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var ed={ia32:Co,x64:Co,arm:td,arm64:nd};function Uo(t,e,n){let r=Y(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Gt).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(ul).readPointer();let c=ed[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=ot(t).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+A),u.add(h+2*A));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,v=>{d=c(v,y,i,l,f,u,n)}),d._code=y,d._callback=n,d}function Co(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:P,end:D})=>h.compare(P)>=0&&h.compare(D)<0))continue;let y=h.toString(),v={begin:h},L=null,N=!1;do{if(h.equals(r)){N=!0;break}let P=Instruction.parse(h);L=P;let D=l[P.address.toString()];if(D!==void 0){delete l[D.begin.toString()],l[y]=D,D.begin=v.begin,v=null;break}let O=null;switch(P.mnemonic){case"jmp":O=ptr(P.operands[0].value),N=!0;break;case"je":case"jg":case"jle":case"jne":case"js":O=ptr(P.operands[0].value);break;case"ret":N=!0;break}O!==null&&(a.add(O.toString()),c.push(O),c.sort((R,w)=>R.compare(w))),h=P.next}while(!N);v!==null&&(v.end=L.address.add(L.size),l[y]=v)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,m)=>h.begin.compare(m.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,f),v;for(;(v=y.readOne())!==0;){let L=y.input,{mnemonic:N}=L,P=L.address.toString();a.has(P)&&f.putLabel(P);let D=!0;switch(N){case"jmp":f.putJmpNearLabel(ke(L.operands[0])),D=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(N,ke(L.operands[0]),"no-hint"),D=!1;break;case"mov":{let[O,R]=L.operands;if(O.type==="mem"&&R.type==="imm"){let w=O.value,C=w.disp;if(C===o&&R.value.valueOf()===0){if(_=w.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),A===4)f.putAndRegU32("esp",4294967280);else{let j=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(j,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",j)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,D=!1}else i.has(C)&&w.base===_&&(D=!1)}break}case"call":{let O=L.operands[0];O.type==="mem"&&O.value.disp===Gt&&(A===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,D=!1);break}}if(D?y.writeAll():y.skipOne(),v===m)break}y.dispose()}),f.dispose(),u||_r(),new NativeFunction(e,"void",["pointer"],ae)}function td(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(l).some(({begin:C,end:j})=>y.compare(C)>=0&&y.compare(j)<0))continue;let L=y.and(c),N=L.toString(),P=y.and(1),D={begin:L},O=null,R=!1,w=0;do{if(y.equals(r)){R=!0;break}let C=Instruction.parse(y),{mnemonic:j}=C;O=C;let V=y.and(c).toString(),J=l[V];if(J!==void 0){delete l[J.begin.toString()],l[N]=J,J.begin=D.begin,D=null;break}let q=w===0,z=null;switch(j){case"b":z=ptr(C.operands[0].value),R=q;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":z=ptr(C.operands[0].value);break;case"cbz":case"cbnz":z=ptr(C.operands[1].value);break;case"pop.w":q&&(R=C.operands.filter(H=>H.value==="pc").length===1);break}switch(j){case"it":w=1;break;case"itt":w=2;break;case"ittt":w=3;break;case"itttt":w=4;break;default:w>0&&w--;break}z!==null&&(a.add(z.toString()),d.push(z.or(P)),d.sort((H,re)=>H.compare(re))),y=C.next}while(!R);D!==null&&(D.end=O.address.add(O.size),l[N]=D)}let p=Object.keys(l).map(y=>l[y]);p.sort((y,v)=>y.begin.compare(v.begin));let f=l[n.and(c).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return p.forEach(y=>{let v=new ThumbRelocator(y.begin,u),L=y.begin,N=y.end,P=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let O=v.input;L=O.address,P=O.size;let{mnemonic:R}=O,w=L.toString();a.has(w)&&u.putLabel(w);let C=!0;switch(R){case"b":u.putBLabel(ke(O.operands[0])),C=!1;break;case"beq.w":u.putBCondLabelWide("eq",ke(O.operands[0])),C=!1;break;case"bne.w":u.putBCondLabelWide("ne",ke(O.operands[0])),C=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(R.substr(1),ke(O.operands[0])),C=!1;break;case"cbz":{let j=O.operands;u.putCbzRegLabel(j[0].value,ke(j[1])),C=!1;break}case"cbnz":{let j=O.operands;u.putCbnzRegLabel(j[0].value,ke(j[1])),C=!1;break}case"str":case"str.w":{let j=O.operands[1].value,I=j.disp;if(I===o){h=j.base;let V=h!=="r4"?"r4":"r5",J=["r0","r1","r2","r3",V,"r9","r12","lr"];u.putPushRegs(J),u.putMrsRegReg(V,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",V),u.putPopRegs(J),_=!0,C=!1}else i.has(I)&&j.base===h&&(C=!1);break}case"ldr":{let[j,I]=O.operands;if(I.type==="mem"){let V=I.value;V.base[0]==="r"&&V.disp===Gt&&(m=j.value)}break}case"blx":O.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,C=!1);break}C?v.writeAll():v.skipOne()}while(!L.add(P).equals(N));v.dispose()}),u.dispose(),_||_r(),new NativeFunction(e.or(1),"void",["pointer"],ae)}function nd(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let y=c.shift();if(Object.values(l).some(({begin:O,end:R})=>y.compare(O)>=0&&y.compare(R)<0))continue;let L=y.toString(),N={begin:y},P=null,D=!1;do{if(y.equals(r)){D=!0;break}let O;try{O=Instruction.parse(y)}catch(C){if(y.readU32()===0){D=!0;break}else throw C}P=O;let R=l[O.address.toString()];if(R!==void 0){delete l[R.begin.toString()],l[L]=R,R.begin=N.begin,N=null;break}let w=null;switch(O.mnemonic){case"b":w=ptr(O.operands[0].value),D=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":w=ptr(O.operands[0].value);break;case"cbz":case"cbnz":w=ptr(O.operands[1].value);break;case"tbz":case"tbnz":w=ptr(O.operands[2].value);break;case"ret":D=!0;break}w!==null&&(a.add(w.toString()),c.push(w),c.sort((C,j)=>C.compare(j))),y=O.next}while(!D);N!==null&&(N.end=P.address.add(P.size),l[L]=N)}let d=Object.keys(l).map(y=>l[y]);d.sort((y,v)=>y.begin.compare(v.begin));let p=l[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let v=y.end.sub(y.begin).toInt32(),L=new Arm64Relocator(y.begin,f),N;for(;(N=L.readOne())!==0;){let P=L.input,{mnemonic:D}=P,O=P.address.toString();a.has(O)&&f.putLabel(O);let R=!0;switch(D){case"b":f.putBLabel(ke(P.operands[0])),R=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(D.substr(2),ke(P.operands[0])),R=!1;break;case"cbz":{let w=P.operands;f.putCbzRegLabel(w[0].value,ke(w[1])),R=!1;break}case"cbnz":{let w=P.operands;f.putCbnzRegLabel(w[0].value,ke(w[1])),R=!1;break}case"tbz":{let w=P.operands;f.putTbzRegImmLabel(w[0].value,w[1].value.valueOf(),ke(w[2])),R=!1;break}case"tbnz":{let w=P.operands;f.putTbnzRegImmLabel(w[0].value,w[1].value.valueOf(),ke(w[2])),R=!1;break}case"str":{let w=P.operands,C=w[0].value,j=w[1].value,I=j.disp;C==="xzr"&&I===o?(h=j.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,R=!1):i.has(I)&&j.base===h&&(R=!1);break}case"ldr":{let w=P.operands,C=w[1].value;C.base[0]==="x"&&C.disp===Gt&&(m=w[0].value);break}case"blr":P.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,R=!1);break}if(R?L.writeAll():L.skipOne(),N===v)break}L.dispose()}),f.dispose(),_||_r(),new NativeFunction(e,"void",["pointer"],ae)}function _r(){throw new Error("Unable to parse ART internals; please file a bug")}function rd(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,me.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ke(t){return ptr(t.value).toString()}function od(t,e){return new NativeFunction(t,"pointer",e,ae)}function id(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ae);return function(){let r=Memory.alloc(A);return n(r,...arguments),r.readPointer()}}function Ft(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=rt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=rt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ae),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ae);return r.impl=t,r}}}var $t=class{constructor(){this.handle=Memory.alloc(mt)}dispose(){let[e,n]=this._getData();n||Y().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*A).readPointer(),n]}},er=class{$delete(){this.dispose(),Y().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(A),this._storage=e.add(2*A),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Y().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},gt=class t extends er{static $new(){let e=new t(Y().$new(Nl));return e.init(),e}constructor(e){super(e,A)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(A);return e}},sd=0,Vo=A,Bo=Vo+4,ad=-1,Jt=class t{$delete(){this.dispose(),Y().$delete(this)}constructor(e){this.handle=e,this._link=e.add(sd),this._numberOfReferences=e.add(Vo)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},zo=ud(Bo),$o=zo+A,ld=$o+A,yt=class t extends Jt{static $new(e,n){let r=new t(Y().$new(ld));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(zo),this._currentScope=e.add($o);let o=(64-A-4-4)/4;this._scopeLayout=_t.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(ot(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),ad),this.self=e,this.currentScope=_t.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new _t(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},_t=class t extends Jt{static $new(e){let n=new t(Y().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Bo,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},cd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function mr(t,e){return(cd[Process.arch]||dd)(t,e)}function dd(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function ud(t){let e=t%A;return e!==0?t+A-e:t}var pd=4,{pointerSize:K}=Process,fd=256,hd=65536,_d=131072,md=33554432,gd=67108864,yd=134217728,Ke={exceptions:"propagate"},Zo=be(xd),bd=be(Od),Ed=be(Ld),gr=null,yr=!1,Wt=new Map,Et=new Map;function De(){return gr===null&&(gr=vd()),gr}function vd(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Ke);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Ke),d=0;this["Method::clear_code"]=function(p){c(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Ke);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Ke);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Ke)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},p=a.variables||{},f=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=c.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],Ke)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let m=_[h];m!==void 0?p[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(K),s=Memory.alloc(pd);if(ve("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,p]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(f,d,p,Ke)}return n.jvmti=Sd(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Id(n)),n}function Sd(t){let e=new Fe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Nt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Be(r,e);let o=Memory.alloc(8);o.writeU64(xt.canTagObjects);let i=n.addCapabilities(o);ve("getEnvJvmti::AddCapabilities",i)}),n}var wd={x64:Ad};function Id(t){let e=null,n=wd[Process.arch];if(n!==void 0){let o=new Fe(t).perform(i=>i.handle.readPointer().add(6*K).readPointer());e=ze(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Ad(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function qo(t,e){}var br=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=Et.get(s);l!==void 0&&(Et.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,Wt.set(s,this),Jo(o)}revert(e){let{key:n}=this;Wt.delete(n),Et.set(n,this),Jo(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(K);return c.writePointer(this.method),this.resolved=c,c}};function Jo(t){yr||(yr=!0,Script.nextTick(kd,t))}function kd(t){let e=new Map(Wt),n=new Map(Et);Wt.clear(),Et.clear(),yr=!1,t.perform(r=>{let o=De(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Wo(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:p,newMethod:f}=l;c===null?(l.originalMethod=Qo(a),l.newMethod=Cd(a,d,i),Go(l.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Nd(a);let p=a.oldMethod;p.oldMethod=d,Go(p,c,i),s=!0}})}),s&&Td(r.handle)})}function Td(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=De();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||Wo(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Wo(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Ed(),c=Memory.dup(o,i),d=Memory.alloc(K*25);d.writePointer(c);let p=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function Ld(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=De(),c=t.add(2*K),d=15*K,p=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=K){let y=p.add(m),v=y.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||l!==void 0&&v.equals(l)?y.writePointer(f):v.equals(e)?u=m:v.equals(n)?(_=m,y.writePointer(i)):v.equals(r)&&(h=m,y.writePointer(f))}return{execute:a,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function Ko(t){return new br(t)}function Go(t,e,n){let{method:r,oldMethod:o}=t,i=De();t.methodsArray.add(t.methodIndex*K).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*K).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|hd|_d)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*K),p=Memory.alloc(K);p.writePointer(i.doKlass),d.writePointer(p),d.add(K).writePointer(n),d.add(2*K).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Cd(t,e,n){let r=De(),o=Qo(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|fd|md|gd|yd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*K);s.writePointer(o.method),s.add(K).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Qo(t){let e=Zo(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*K,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Ho(i,o,r),l=Ho(t,n,r);return s.oldMethod=l,s}function Ho(t,e,n){let r=De(),o=Zo(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),p=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),y=bd(),v=h.add(y.methodsOffset).readPointer(),L=v.readS32(),N=v.add(K),P=e.add(o.constMethod.methodIdnumOffset).readU16(),D=t.add(o.method.vtableIndexOffset),O=D.readS32(),R=h.add(y.vtableOffset),w=h.add(y.oopMapCacheOffset).readPointer(),C=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:N,methodsCount:L,methodIndex:P,vtableIndex:O,vtableIndexPtr:D,vtable:R,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:C,cache:m,oopMapCache:w}}function Nd(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function xd(){let t=De(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*K,i=K,s=2*K,l=3*K,a=4*K,c=n==="method:early"?K:0,d=a+c,p=d+4,f=p+4+8,u=f+K,_=c!==0?a:u,h=o-2*K,m=o-K,y=8,v=y+K,L=v+K,N=n==="const-method"?K:0,P=L+N,D=P+14,O=2*K,R=3*K;return{getAdapterPointer:N!==0?function(C,j){return j.add(L)}:function(C,j){return C.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:v,sizeOffset:P,methodIdnumOffset:D},constantPool:{cacheOffset:O,instanceKlassOffset:R}}}var Md={x64:Rd};function Od(){let{version:t,createNewDefaultVtableIndices:e}=De(),n=Md[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=ze(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*K,s=r-17*K,l=r-o*K;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function Rd(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Yo=Y;try{bt()}catch{Yo=De}var vt=Yo;var jd=`#include <json-glib/json-glib.h>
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
`,Pd=/(.+)!([^/]+)\/?([isu]+)?/,Me=null,ei=null,Qe=class t{static build(e,n){return Xo(n),ei(e,n,r=>new t(Me.new(e,r,n)))}static enumerateMethods(e,n,r){Xo(r);let o=e.match(Pd);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let p;if(n.jvmti!==null){let f=Me.enumerateMethodsJvm(i,s,it(l),it(a),it(c),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Me.dealloc(f)}}else xe(r.vm,r,f=>{let u=Me.enumerateMethodsArt(i,s,it(l),it(a),it(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;p=JSON.parse(u.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,f,ptr(y)):null,m})}finally{Me.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return Me.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Me.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Me.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Me.dealloc(e)}}};function Xo(t){Me===null&&(Me=Fd(t),ei=Dd(Me,t.vm))}function Fd(t){let e=vt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=f;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(O=>{y=y.writePointer(O).add(r)});let v=f.add(s),{vm:L}=t;if(e.flavor==="art"){let O;if(n!==null)O=[0,0,0,0];else{let j=or(L).offset;O=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let R=Te(L),w=Ht(L),C=v;[1,...O,R.size,R.offset.accessFlags,w.size,w.offset.accessFlags,4294967295].forEach(j=>{C=C.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,I)=>{j===void 0&&(j=NULL),C=C.writePointer(j).add(r)})}let N=new CModule(jd,{lock:d,models:p,java_api:f,art_api:v}),P={exceptions:"propagate"},D={exceptions:"propagate",scheduling:"exclusive"};return{handle:N,new:new NativeFunction(N.model_new,"pointer",["pointer","pointer","pointer"],P),has:new NativeFunction(N.model_has,"bool",["pointer","pointer"],D),find:new NativeFunction(N.model_find,"pointer",["pointer","pointer"],D),list:new NativeFunction(N.model_list,"pointer",["pointer"],D),enumerateMethodsArt:new NativeFunction(N.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],P),enumerateMethodsJvm:new NativeFunction(N.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],P),dealloc:new NativeFunction(N.dealloc,"void",["pointer"],D)}}function Dd(t,e){let n=vt();if(n.flavor!=="art")return Ud;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return xe(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Ud(t,e,n){return n(NULL)}function it(t){return t?1:0}var St=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var wt=1,Sr=256,ti=65536,Vd=305419896,ni=32,ri=12,oi=8,ii=8,si=4,ai=4,li=12,Bd=0,zd=1,$d=2,Jd=3,Gd=4,Hd=5,Zd=6,qd=4096,Wd=4097,Kd=4099,Qd=8192,Yd=8193,Xd=8194,eu=8195,tu=8196,nu=8198,ru=24,ou=28,iu=2,su=24,ci=g.from([3,0,7,14,0]),Er="Ldalvik/annotation/Throws;",au=g.from([0]);function lu(t){let e=new wr,n=Object.assign({},t);return e.addClass(n),e.build()}var wr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=uu(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,m=12,y=20,v=112;u+=v;let L=u,N=f.length*ai;u+=N;let P=u,D=p.length*si;u+=D;let O=u,R=s.length*ri;u+=R;let w=u,C=o.length*oi;u+=C;let j=u,I=i.length*ii;u+=I;let V=u,J=n.length*ni;u+=J;let q=u,z=c.map(T=>{let B=u;return T.offset=B,u+=4+T.items.length*4,B}),H=n.reduce((T,B)=>(B.classData.constructorMethods.forEach(ne=>{let[,F,$]=ne;(F&Sr)===0&&$>=0&&(ne.push(u),T.push({offset:u,superConstructor:$}),u+=su)}),T),[]);a.forEach(T=>{T.offset=u,u+=16+T.methods.length*8});let re=r.map(T=>{u=vr(u,4);let B=u;return T.offset=B,u+=4+2*T.types.length,B}),ce=l.map(T=>{u=vr(u,4);let B=u;return T.offset=B,u+=4+2*T.types.length,B}),ue=[],oe=f.map(T=>{let B=u,Z=g.from(Le(T.length)),ne=g.from(T,"utf8"),F=g.concat([Z,ne,au]);return ue.push(F),u+=F.length,B}),pe=H.map(T=>{let B=u;return u+=ci.length,B}),se=d.map(T=>{let B=du(T);return T.offset=u,u+=B.length,B}),de=n.map((T,B)=>{T.classData.offset=u;let Z=cu(T);return u+=Z.length,Z}),Ce=0,Re=0;u=vr(u,4);let X=u,b=r.length+l.length,k=4+(o.length>0?1:0)+2+c.length+H.length+a.length+(b>0?1:0)+1+pe.length+d.length+n.length+1,x=4+k*li;u+=x;let G=u-q,W=u,S=g.alloc(W);S.write(`dex
035`),S.writeUInt32LE(W,32),S.writeUInt32LE(v,36),S.writeUInt32LE(Vd,40),S.writeUInt32LE(Ce,44),S.writeUInt32LE(Re,48),S.writeUInt32LE(X,52),S.writeUInt32LE(f.length,56),S.writeUInt32LE(L,60),S.writeUInt32LE(p.length,64),S.writeUInt32LE(P,68),S.writeUInt32LE(s.length,72),S.writeUInt32LE(O,76),S.writeUInt32LE(o.length,80),S.writeUInt32LE(o.length>0?w:0,84),S.writeUInt32LE(i.length,88),S.writeUInt32LE(j,92),S.writeUInt32LE(n.length,96),S.writeUInt32LE(V,100),S.writeUInt32LE(G,104),S.writeUInt32LE(q,108),oe.forEach((T,B)=>{S.writeUInt32LE(T,L+B*ai)}),p.forEach((T,B)=>{S.writeUInt32LE(T,P+B*si)}),s.forEach((T,B)=>{let[Z,ne,F]=T,$=O+B*ri;S.writeUInt32LE(Z,$),S.writeUInt32LE(ne,$+4),S.writeUInt32LE(F!==null?F.offset:0,$+8)}),o.forEach((T,B)=>{let[Z,ne,F]=T,$=w+B*oi;S.writeUInt16LE(Z,$),S.writeUInt16LE(ne,$+2),S.writeUInt32LE(F,$+4)}),i.forEach((T,B)=>{let[Z,ne,F]=T,$=j+B*ii;S.writeUInt16LE(Z,$),S.writeUInt16LE(ne,$+2),S.writeUInt32LE(F,$+4)}),n.forEach((T,B)=>{let{interfaces:Z,annotationsDirectory:ne}=T,F=Z!==null?Z.offset:0,$=ne!==null?ne.offset:0,te=0,Q=V+B*ni;S.writeUInt32LE(T.index,Q),S.writeUInt32LE(T.accessFlags,Q+4),S.writeUInt32LE(T.superClassIndex,Q+8),S.writeUInt32LE(F,Q+12),S.writeUInt32LE(T.sourceFileIndex,Q+16),S.writeUInt32LE($,Q+20),S.writeUInt32LE(T.classData.offset,Q+24),S.writeUInt32LE(te,Q+28)}),c.forEach((T,B)=>{let{items:Z}=T,ne=z[B];S.writeUInt32LE(Z.length,ne),Z.forEach((F,$)=>{S.writeUInt32LE(F.offset,ne+4+$*4)})}),H.forEach((T,B)=>{let{offset:Z,superConstructor:ne}=T,F=1,$=1,te=1,Q=0,he=4;S.writeUInt16LE(F,Z),S.writeUInt16LE($,Z+2),S.writeUInt16LE(te,Z+4),S.writeUInt16LE(Q,Z+6),S.writeUInt32LE(pe[B],Z+8),S.writeUInt32LE(he,Z+12),S.writeUInt16LE(4208,Z+16),S.writeUInt16LE(ne,Z+18),S.writeUInt16LE(0,Z+20),S.writeUInt16LE(14,Z+22)}),a.forEach(T=>{let B=T.offset,Z=0,ne=0,F=T.methods.length,$=0;S.writeUInt32LE(Z,B),S.writeUInt32LE(ne,B+4),S.writeUInt32LE(F,B+8),S.writeUInt32LE($,B+12),T.methods.forEach((te,Q)=>{let he=B+16+Q*8,[we,Ee]=te;S.writeUInt32LE(we,he),S.writeUInt32LE(Ee.offset,he+4)})}),r.forEach((T,B)=>{let Z=re[B];S.writeUInt32LE(T.types.length,Z),T.types.forEach((ne,F)=>{S.writeUInt16LE(ne,Z+4+F*2)})}),l.forEach((T,B)=>{let Z=ce[B];S.writeUInt32LE(T.types.length,Z),T.types.forEach((ne,F)=>{S.writeUInt16LE(ne,Z+4+F*2)})}),ue.forEach((T,B)=>{T.copy(S,oe[B])}),pe.forEach(T=>{ci.copy(S,T)}),se.forEach((T,B)=>{T.copy(S,d[B].offset)}),de.forEach((T,B)=>{T.copy(S,n[B].classData.offset)}),S.writeUInt32LE(k,X);let ie=[[Bd,1,_],[zd,f.length,L],[$d,p.length,P],[Jd,s.length,O]];o.length>0&&ie.push([Gd,o.length,w]),ie.push([Hd,i.length,j]),ie.push([Zd,n.length,V]),c.forEach((T,B)=>{ie.push([Kd,T.items.length,z[B]])}),H.forEach(T=>{ie.push([Yd,1,T.offset])}),a.forEach(T=>{ie.push([nu,1,T.offset])}),b>0&&ie.push([Wd,b,re.concat(ce)[0]]),ie.push([Xd,f.length,oe[0]]),pe.forEach(T=>{ie.push([eu,1,T])}),d.forEach(T=>{ie.push([tu,1,T.offset])}),n.forEach(T=>{ie.push([Qd,1,T.classData.offset])}),ie.push([qd,1,X]),ie.forEach((T,B)=>{let[Z,ne,F]=T,$=X+4+B*li;S.writeUInt16LE(Z,$),S.writeUInt32LE(ne,$+4),S.writeUInt32LE(F,$+8)});let Je=new Checksum("sha1");return Je.update(S.slice(m+y)),g.from(Je.getDigest()).copy(S,m),S.writeUInt32LE(gu(S,m),h),S}};function cu(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Le(e.length)).concat(Le(n.length)).concat(Le(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Le(s)).concat(Le(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Le(s)).concat(Le(l)).concat(Le(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Le(s)).concat(Le(l)).concat([0]),[])))}function du(t){let{thrownTypes:e}=t;return g.from([iu].concat(Le(t.type)).concat([1]).concat(Le(t.value)).concat([ou,e.length]).concat(e.reduce((n,r)=>(n.push(ru,r),n),[])))}function uu(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(I=>{let{name:V,superClass:J,sourceFileName:q}=I;e.add("this"),e.add(V),n.add(V),e.add(J),n.add(J),e.add(q),I.interfaces.forEach(z=>{e.add(z),n.add(z)}),I.fields.forEach(z=>{let[H,re]=z;e.add(H),e.add(re),n.add(re),o.push([I.name,re,H])}),I.methods.some(([z])=>z==="<init>")||(I.methods.unshift(["<init>","V",[]]),l.add(V)),I.methods.forEach(z=>{let[H,re,ce,ue=[],oe]=z;e.add(H);let pe=c(re,ce),se=null;if(ue.length>0){let de=ue.slice();de.sort(),se=de.join("|");let Ce=s[se];Ce===void 0&&(Ce={id:se,types:de},s[se]=Ce),e.add(Er),n.add(Er),ue.forEach(Re=>{e.add(Re),n.add(Re)}),e.add("value")}if(i.push([I.name,pe,H,se,oe]),H==="<init>"){a.add(V+"|"+pe);let de=J+"|"+pe;l.has(V)&&!a.has(de)&&(i.push([J,pe,H,null,0]),a.add(de))}})});function c(I,V){let J=[I].concat(V),q=J.join("|");if(r[q]!==void 0)return q;e.add(I),n.add(I),V.forEach(H=>{e.add(H),n.add(H)});let z=J.map(mu).join("");return e.add(z),r[q]=[q,z,I,V],q}let d=Array.from(e);d.sort();let p=d.reduce((I,V,J)=>(I[V]=J,I),{}),f=Array.from(n).map(I=>p[I]);f.sort(di);let u=f.reduce((I,V,J)=>(I[d[V]]=J,I),{}),_=Object.keys(r).map(I=>r[I]);_.sort(fu);let h={},m=_.map(I=>{let[,V,J,q]=I,z;if(q.length>0){let H=q.join("|");z=h[H],z===void 0&&(z={types:q.map(re=>u[re]),offset:-1},h[H]=z)}else z=null;return[p[V],u[J],z]}),y=_.reduce((I,V,J)=>{let[q]=V;return I[q]=J,I},{}),v=Object.keys(h).map(I=>h[I]),L=o.map(I=>{let[V,J,q]=I;return[u[V],u[J],p[q]]});L.sort(hu);let N=i.map(I=>{let[V,J,q,z,H]=I;return[u[V],y[J],p[q],z,H]});N.sort(_u);let P=Object.keys(s).map(I=>s[I]).map(I=>({id:I.id,type:u[Er],value:p.value,thrownTypes:I.types.map(V=>u[V]),offset:-1})),D=P.map(I=>({id:I.id,items:[I],offset:-1})),O=D.reduce((I,V,J)=>(I[V.id]=J,I),{}),R={},w=[],C=t.map(I=>{let V=u[I.name],J=wt,q=u[I.superClass],z,H=I.interfaces.map(X=>u[X]);if(H.length>0){H.sort(di);let X=H.join("|");z=R[X],z===void 0&&(z={types:H,offset:-1},R[X]=z)}else z=null;let re=p[I.sourceFileName],ce=N.reduce((X,b,k)=>{let[x,G,W,S,ie]=b;return x===V&&X.push([k,W,S,G,ie]),X},[]),ue=null,oe=ce.filter(([,,X])=>X!==null).map(([X,,b])=>[X,D[O[b]]]);oe.length>0&&(ue={methods:oe,offset:-1},w.push(ue));let pe=L.reduce((X,b,k)=>{let[x]=b;return x===V&&X.push([k>0?1:0,wt]),X},[]),se=p["<init>"],de=ce.filter(([,X])=>X===se).map(([X,,,b])=>{if(l.has(I.name)){let k=-1,x=N.length;for(let G=0;G!==x;G++){let[W,S,ie]=N[G];if(W===q&&ie===se&&S===b){k=G;break}}return[X,wt|ti,k]}else return[X,wt|ti|Sr,-1]}),Ce=pu(ce.filter(([,X])=>X!==se).map(([X,,,,b])=>[X,b|wt|Sr]));return{index:V,accessFlags:J,superClassIndex:q,interfaces:z,sourceFileIndex:re,annotationsDirectory:ue,classData:{instanceFields:pe,constructorMethods:de,virtualMethods:Ce,offset:-1}}}),j=Object.keys(R).map(I=>R[I]);return{classes:C,interfaces:j,fields:L,methods:N,protos:m,parameters:v,annotationDirectories:w,annotationSets:D,throwsAnnotations:P,types:f,strings:d}}function pu(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function di(t,e){return t-e}function fu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function hu(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function _u(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function mu(t){let e=t[0];return e==="L"||e==="["?"L":t}function Le(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function vr(t,e){let n=t%e;return n===0?t:t+e-n}function gu(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var ui=lu;var yu=1,Ir=null,pi=null;function fi(t){Ir=t}function Ar(t,e,n){let r=st(t);return r===null&&(t.indexOf("[")===0?r=kr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=Eu(t,e,n))),Object.assign({className:t},r)}var hi={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Oe,toJni:Oe,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Oe,toJni:Oe,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Oe,toJni:Oe,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Oe,toJni:Oe,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Oe,toJni:Oe,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Oe,toJni:Oe,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},bu=new Set(Object.values(hi).map(t=>t.name));function st(t){let e=hi[t];return e!==void 0?e:null}function Eu(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=vu(n):o=Su(t,e,n),r[t]=o),o}function vu(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Su(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:Ye(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,p){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),p)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var wu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Iu("["+e,n),t),{});function Iu(t,e){let n=E.prototype,r=Cu(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Lu(i,e)},fromJni(i,s,l){return ku(i,o,s,l)},toJni(i,s){return Tu(i,o,s)}}}function kr(t,e,n){let r=wu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Ar(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");bu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let m=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,p))}finally{p.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),f)}return u.$dispose=Au,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=n.use(o).$borrowClassHandle(p);try{let m=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let y=0;y!==u;y++){let v=i.toJni(d[y],p);try{p.setObjectArrayElement(m,y,v)}finally{i.type==="pointer"&&p.getObjectRefType(v)===yu&&p.deleteLocalRef(v)}p.throwIfExceptionPending()}return m}finally{h.unref(p)}}}}function Au(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function ku(t,e,n,r){if(t.isNull())return null;let o=st(e.typeName),i=n.getArrayLength(t);return new Kt(t,e,o,i,n,r)}function Tu(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=st(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)a(d.add(p*l),c(t[p]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Lu(t,e){if(t===null)return!0;if(t instanceof Kt)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=st(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Kt(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,pi)}pi={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Kt.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Kt(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Ir.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Ir.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function Ye(t){return"L"+t.replace(/\./g,"/")+";"}function Cu(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Oe(t){return t}var Nu=4,{ensureClassInitialized:_i,makeMethodMangler:vi}=qt,xu=8,Cr=1,At=2,$e=3,Tr=1,Nr=2,Qt=1,Si=2,mi=Symbol("PENDING_USE"),gi="/data/local/tmp",{getCurrentThreadId:Xt,pointerSize:It}=Process,Se={state:"empty",factories:[],loaders:null,Integer:null},ee=null,le=null,wi=null,Ii=null,Ai=null,ki=null,Ti=null,yi=null,Lr=null,lt=new Map,He=class t{static _initialize(e,n){ee=e,le=n,wi=n.flavor==="art",n.flavor==="jvm"&&(_i=qo,vi=Ko)}static _disposeAll(e){Se.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Qu(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Or(i,e),i}constructor(){this.cacheDir=gi,this.codeCacheDir=gi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new St(10,Ou),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Se.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),dr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Se.state==="ready"&&this===Se.factories[0]&&Or(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=ee.getEnv(),{_loader:s}=this,l=s!==null?ju(e,s,i):Ru(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===mi;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=mi),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Mu(),i=Object.create(jr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;_i(r,a),i.$l=Qe.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=ee.getEnv();return e.$clone(n)}cast(e,n,r){let o=ee.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,Qt,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,Qt,r,!1);return i.$r=Script.bindWeak(i,ee.makeHandleDestructor(e)),i}array(e,n){let r=ee.getEnv(),o=st(e);o!==null&&(e=o.name);let i=kr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=ee.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:Ye(l),sourceFileName:Xu(l),superClass:Ye(c.$n),interfaces:a.map(w=>Ye(w.$n)),fields:d,methods:p},u=a.slice();a.forEach(w=>{Array.prototype.slice.call(w.class.getInterfaces()).forEach(C=>{let j=this.cast(C,o).getCanonicalName();u.push(this.use(j))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(w=>{let C=this._getType(_[w]);d.push([w,C.name])});let h={},m={};u.forEach(w=>{let C=w.$borrowClassHandle(n);r.push(C);let j=C.value;w.$ownMembers.filter(I=>w[I].overloads!==void 0).forEach(I=>{let V=w[I],J=V.overloads,q=J.map(z=>bi(I,z.returnType,z.argumentTypes));h[I]=[V,q,j],J.forEach((z,H)=>{let re=q[H];m[re]=[z,j]})})});let y=e.methods||{},L=Object.keys(y).reduce((w,C)=>{let j=y[C],I=C==="$init"?"<init>":C;return j instanceof Array?w.push(...j.map(V=>[I,V])):w.push([I,j]),w},[]),N=[];L.forEach(([w,C])=>{let j=$e,I,V,J=[],q;if(typeof C=="function"){let ce=h[w];if(ce!==void 0&&Array.isArray(ce)){let[ue,oe,pe]=ce;if(oe.length>1)throw new Error(`More than one overload matching '${w}': signature must be specified`);delete m[oe[0]];let se=ue.overloads[0];j=se.type,I=se.returnType,V=se.argumentTypes,q=C;let de=n.toReflectedMethod(pe,se.handle,0),Ce=s(n.handle,de,i.getGenericExceptionTypes);J=Rr(n,Ce).map(Ye),n.deleteLocalRef(Ce),n.deleteLocalRef(de)}else I=this._getType("void"),V=[],q=C}else{if(C.isStatic&&(j=At),I=this._getType(C.returnType||"void"),V=(C.argumentTypes||[]).map(oe=>this._getType(oe)),q=C.implementation,typeof q!="function")throw new Error("Expected a function implementation for method: "+w);let ce=bi(w,I,V),ue=m[ce];if(ue!==void 0){let[oe,pe]=ue;delete m[ce],j=oe.type,I=oe.returnType,V=oe.argumentTypes;let se=n.toReflectedMethod(pe,oe.handle,0),de=s(n.handle,se,i.getGenericExceptionTypes);J=Rr(n,de).map(Ye),n.deleteLocalRef(de),n.deleteLocalRef(se)}}let z=I.name,H=V.map(ce=>ce.name),re="("+H.join("")+")"+z;p.push([w,z,H,J,j===At?xu:0]),N.push([w,re,j,I,V,q])});let P=Object.keys(m);if(P.length>0)throw new Error("Missing implementation for: "+P.join(", "));let D=Yt.fromBuffer(ui(f),this);try{D.load()}finally{D.file.delete()}let O=this.use(e.name),R=L.length;if(R>0){let w=3*It,C=Memory.alloc(R*w),j=[],I=[];N.forEach(([q,z,H,re,ce,ue],oe)=>{let pe=Memory.allocUtf8String(q),se=Memory.allocUtf8String(z),de=Li(q,O,H,re,ce,ue);C.add(oe*w).writePointer(pe),C.add(oe*w+It).writePointer(se),C.add(oe*w+2*It).writePointer(de),I.push(pe,se),j.push(de)});let V=O.$borrowClassHandle(n);r.push(V);let J=V.value;n.registerNatives(J,C,R),n.throwIfExceptionPending(),O.$nativeMethods=j}return O}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=ee.getEnv(),{flavor:o}=le;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=le["art::gc::Heap::VisitObjects"]===void 0;if(i&&le["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);xe(ee,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=le,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((y,v,L,N)=>(L.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let p=Memory.alloc(8);p.writeS64(c);let f=Memory.alloc(Nu),u=Memory.alloc(It);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*It).readPointer());i.deallocate(h);try{for(let y of m){let v=this.cast(y,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=yt.$new(r,ee),l,a=i.$borrowClassHandle(n);try{let f=le["art::JavaVMExt::DecodeGlobal"](le.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(n)}let c=0,d=gt.$new();le["art::gc::Heap::GetInstances"](le.artHeap,s,l,c,d);let p=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=le["art::JavaVMExt::AddGlobalRef"],a=le.vm,c,d=i.$borrowClassHandle(n);try{c=le["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let p=mr(c,f=>{s.push(l(a,r,f))});le["art::gc::Heap::VisitObjects"](le.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(le.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return le.addLocalReference=d,ee.perform(p=>{i(this,p)}),"stop"},onError(a){},onComplete(){le.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=qt,c=l.handle.add(a).readPointer(),d,p=o.$borrowClassHandle(l);try{d=le.dvmDecodeIndirectRef(c,p.value)}finally{p.unref(l)}let f=d.toMatchPattern(),u=le.dvmHeapSourceGetBase(),h=le.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(m,y)=>{le.dvmIsValidObject(m)&&ee.perform(v=>{let L=v.handle.add(a).readPointer(),N,P=le.addLocalReference(L,m);try{N=s.cast(P,o)}finally{v.deleteLocalRef(P)}if(r.onMatch(N)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Yt(e,null,this)}_getType(e,n=!0){return Ar(e,n,this)}};function Mu(){return function(t,e,n,r){return jr.call(this,t,e,n,r)}}function jr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,ee.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Ii)}Ii={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(jr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=ee.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=ee.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:ee.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=ee.getEnv(),e=this.$s.$C;return new e(this.$h,Si,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=ee.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Pu(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return ee.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=ee.getEnv(),o=this.$borrowClassHandle(r);try{n=Fu(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Pr(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=ee.getEnv(),l=this.$borrowClassHandle(s);try{n=Du(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Pr(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Pr.prototype.ref=function(){return this.refs++,this};Pr.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Ou(t,e){t.unref(e)}function Ru(t){let e=t.replace(/\./g,"/");return function(n){let r=Xt();Ni(r);try{return n.findClass(e)}finally{xi(r)}}}function ju(t,e,n){return Lr===null&&(yi=n.vaMethod("pointer",["pointer"]),Lr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=Xt();Ni(i);try{let s=yi(r.handle,e.$h,Lr,o);return r.throwIfExceptionPending(),s}finally{xi(i),r.deleteLocalRef(o)}}}function Pu(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Fu(t,e,n){let{$n:r,$f:o}=e,i=Yu(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,v,L=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(L),v=a(n.handle,L,l.getGenericParameterTypes)}finally{n.deleteLocalRef(L)}let N;try{N=Rr(n,v).map(P=>o._getType(P))}finally{n.deleteLocalRef(v)}d.push(at(i,e,Cr,y,f,N,n)),p.push(at(i,e,$e,y,u,N,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),v=n.getMethodId(y,"<init>","()V");d.push(at(i,e,Cr,v,f,[],n)),p.push(at(i,e,$e,v,u,[],n))}}finally{n.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:xr(d),initOnly:xr(p)}}function Du(t,e,n,r,o){return e.startsWith("m")?Uu(t,e,n,r,o):qu(t,e,n,r,o)}function Uu(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?At:$e,_=ptr(f.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,u===At?1:0);try{let v=!!c(o.handle,y,l.isVarArgs),L=a(o.handle,y,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(L))}finally{o.deleteLocalRef(L)}let N=a(o.handle,y,l.getParameterTypes);try{let P=o.getArrayLength(N);for(let D=0;D!==P;D++){let O=o.getObjectArrayElement(N,D),R;try{R=v&&D===P-1?o.getArrayTypeName(O):o.getTypeName(O)}finally{o.deleteLocalRef(O)}let w=i._getType(R);m.push(w)}}finally{o.deleteLocalRef(N)}}catch{return null}finally{o.deleteLocalRef(y)}return at(t,r,u,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Gu(d);let p=xr(d);return function(f){return p}}function xr(t){let e=Vu();return Object.setPrototypeOf(e,Ai),e._o=t,e}function Vu(){let t=function(){return t.invoke(this,arguments)};return t}Ai=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}Mr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return Xe(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return Xe(this),this._o[0].implementation},set(t){Xe(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return Xe(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return Xe(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return Xe(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return Xe(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===$e&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Mr(this.methodName,this.overloads,"argument types do not match any of:")}}});function bi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function Xe(t){let e=t._o;e.length>1&&Mr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Mr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function at(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=ee.getEnv());let d,p;return n===$e?(d=s.vaMethod(a,c,l),p=s.nonvirtualVaMethod(a,c,l)):n===At?(d=s.staticVaMethod(a,c,l),p=d):(d=s.constructor(c,l),p=d),Bu([t,e,n,r,o,i,d,p])}function Bu(t){let e=zu();return Object.setPrototypeOf(e,ki),e._p=t,e}function zu(){let t=function(){return t.invoke(this,arguments)};return t}ki=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Cr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(ee),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,p=Li(i,s,l,c,d,t,this),f=vi(a);p._m=f,this._r=p,f.replace(p,l===$e,d,ee,le),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return at(...e,null,t)}},invoke:{value(t,e){let n=ee.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===$e,c=e.length,d=2+c;n.pushLocalFrame(d);let p=null;try{let f;a?f=t.$getHandle():(p=t.$borrowClassHandle(n),f=p.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,le),wi&&l._c.has(Xt())&&(_=Si));let h=[n.handle,f,u];for(let v=0;v!==c;v++)h.push(s[v].toJni(e[v],n));let m;_===Qt?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{p!==null&&p.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Li(t,e,n,r,o,i,s=null){let l=new Set,a=$u([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function $u(t){return function(){return Ju(arguments,t)}}function Ju(t,e){let n=new E(t[0],ee),[r,o,i,s,l,a,c,d]=e,p=[],f;if(i===$e){let h=o.$C;f=new h(t[1],Qt,n,!1)}else f=o;let u=Xt();n.pushLocalFrame(3);let _=!0;ee.link(u,n);try{d.add(u);let h;c===null||!lt.has(u)?h=a:h=c;let m=[],y=t.length-2;for(let N=0;N!==y;N++){let D=l[N].fromJni(t[2+N],n,!1);m.push(D),p.push(D)}let v=h.apply(f,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let L=s.toJni(v,n);return s.type==="pointer"&&(L=n.popLocalFrame(L),_=!1,p.push(v)),L}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{ee.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function Gu(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Hu([e,n]))}function Hu(t){let e=Zu();return Object.setPrototypeOf(e,Ti),e._p=t,e}function Zu(){return function(){return this}}Ti=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function qu(t,e,n,r,o){let i=e[2]==="s"?Tr:Nr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Tr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let p,f,u=d.type;return i===Tr?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),Wu([i,d,s,p,f])}function Wu(t){return function(e){return new Ci([e].concat(t))}}function Ci(t){this._p=t}Object.defineProperties(Ci.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=ee.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Nr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=ee.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===Nr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Yt=class t{static fromBuffer(e,n){let r=Ei(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Ku(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),ee.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Ei(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Ei(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Ku(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Qu(){switch(Se.state){case"empty":{Se.state="pending";let t=Se.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Se.loaders=e.$new(),Se.Integer=n;let r=t.loader;return r!==null&&Or(t,r),Se.state="ready",Se}case"pending":do Thread.sleep(.05);while(Se.state==="pending");return Se;case"ready":return Se}}function Or(t,e){let{factories:n,loaders:r,Integer:o}=Se,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Ni(t){let e=lt.get(t);e===void 0&&(e=0),e++,lt.set(t,e)}function xi(t){let e=lt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?lt.delete(t):lt.set(t,e)}function Yu(t){return t.slice(t.lastIndexOf(".")+1)}function Rr(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Xu(t){let e=t.split(".");return e[e.length-1]+".java"}var ep=4,Mi=Process.pointerSize,Fr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=He,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=vt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Fe(e);return this.vm=n,fi(n),He._initialize(n,e),this.classFactory=new He,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{He._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Fe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return bt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ve("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(ep),l=Memory.alloc(Mi);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let p=0;p!==a;p++)d.push(c.add(p*Mi).readPointer());o.deallocate(c);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;xe(n,o,l=>{let a=ar(c=>{let d=i(s,l,c);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;xe(r,i,p=>{let f=lr(u=>(a.push(c(d,p,u)),!0));sr(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(p=>{let f=n.cast(p,l);e.onMatch(f)})}finally{a.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),p=a*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Qe.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Oi(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Oi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,Ri(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];c.implementation=function(...d){let p=c.call(this,...d);return!i&&s==="early"&&(i=!0,Ri(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return cr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return fr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return hr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return pr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Oi(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ri(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var Dr=new Fr;Script.bindWeak(Dr,()=>{Dr._dispose()});var ge=Dr;var tp="[LINGFANS_ACTIVITYVIEW_HOOK] profile=A9_EQ100L",en="A9_EQ100L",tn=["com.zzh.launcher50s.alpha"],nn=["com.zzh.superlingfans"],np="LegacyActivityView",rp="ActivityViewVirtualDisplay",op=1e3,ip="android",sp=64,ap=1024,Di="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_VERSION__",Ui="__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_METHODS__",lp="debug.lf.av_hook_state",cp="debug.lf.av_hook_pid",dp="debug.lf.av_hook_version",up="debug.lf.av_hook_methods",pp="debug.lf.av_hook_profile",fp="installed",hp="debug.lf.floating_av_enabled",_p="debug.lf.floating_av_displays",mp="debug.lf.floating_av_targets",rn="opensource-activityview_permission_a9_eq100l_hook@aa0884db5305a8df";function U(t){console.log(`${tp} ${t}`);try{ge.use("android.util.Log").i("LINGFANS_AV_PERMISSION",`[A9_EQ100L] ${t}`)}catch{}}function gp(t){if(t===null)return!1;for(let e=0;e<t.length;e+=1)if(tn.indexOf(String(t[e]))>=0)return!0;return!1}function yp(t){return t==null?!1:tn.indexOf(String(t))>=0}function bp(t){return t!==null&&t.some(e=>nn.indexOf(String(e))>=0)}function Ep(t){return t!=null&&nn.indexOf(String(t))>=0}function ji(t){if(t==null)return"";try{return String(t.getClass().getName())}catch{return""}}function vp(t){return String(t)===np}function Sp(t){return String(t).startsWith(rp)}function wp(){let t=globalThis;return t[Di]===rn&&t.__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__===en}function Ip(t){if(Ur()){let e=[];return(t.has("d")||t.has("a9_display_createVirtualDisplayInternal"))&&e.push("d"),(t.has("bd")||t.has("a9_display_handleBinderDiedLocked"))&&e.push("bd"),(t.has("vbd")||t.has("a9_display_virtualDisplayDevice_binderDied"))&&e.push("vbd"),(t.has("a")||t.has("a9_am_isCallerAllowedToLaunchOnDisplay"))&&e.push("a"),(t.has("w")||t.has("a9_wm_isCallerAllowedToLaunchOnDisplay"))&&e.push("w"),(t.has("i")||t.has("a9_input_createInputForwarder"))&&e.push("i"),(t.has("ip")||t.has("a9_input_checkInjectEventsPermission"))&&e.push("ip"),(t.has("c")||t.has("a9_activity_display_capability"))&&e.push("c"),(t.has("t")||t.has("a9_task_display_capability"))&&e.push("t"),`a9:${e.join(",")}`}return Array.from(t).sort().join(",")}function Pi(t,e){let n=globalThis;n[Di]=rn,n.__LINGFANS_ACTIVITYVIEW_HOOK_INSTALLED_PROFILE__=en;let r=Ip(e);n[Ui]=r;try{t.set(lp,fp),t.set(cp,String(Process.id)),t.set(dp,rn),t.set(up,r),t.set(pp,en)}catch(o){U(`hook_mark_write_failed error=${o}`)}}function Ap(){let e=globalThis[Ui],n=new Set;return typeof e!="string"||e.split(",").forEach(r=>{let o=r.trim(),i=o.indexOf(":");i>=0&&i+1<o.length&&(o=o.substring(i+1)),o.length>0&&n.add(o)}),n}function kp(){let e=String(ge.androidVersion||"").split(".")[0],n=Number(e);return Number.isFinite(n)?n:-1}function Ur(){return kp()===9}function Tp(t){try{let e=t;if(e.className!==void 0)return String(e.className);if(e.name!==void 0)return String(e.name)}catch{}return String(t)}function Lp(t){let e=t.indexOf("android.content.pm.ActivityInfo");if(e<0)return null;let n=[];for(let r=0;r<e;r+=1)t[r]==="int"&&n.push(r);return n.length<3?null:{callingPidIndex:n[0],callingUidIndex:n[1],launchDisplayIdIndex:n[2]}}function Fi(t){return(t.has("d")||t.has("a9_display_createVirtualDisplayInternal"))&&(t.has("bd")||t.has("a9_display_handleBinderDiedLocked"))&&(t.has("vbd")||t.has("a9_display_virtualDisplayDevice_binderDied"))&&(t.has("a")||t.has("w")||t.has("a9_am_isCallerAllowedToLaunchOnDisplay")||t.has("a9_wm_isCallerAllowedToLaunchOnDisplay"))&&(t.has("i")||t.has("a9_input_createInputForwarder"))&&(t.has("ip")||t.has("a9_input_checkInjectEventsPermission"))}function Cp(){let t=ge.use("android.os.Binder"),e=ge.use("android.app.AppGlobals"),n=ge.use("android.os.SystemProperties"),o=ge.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").class.getDeclaredField("mUniqueIndex");if(o.setAccessible(!0),wp()){let b=Ap();if(Ur()&&!Fi(b))throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(b).sort().join(",")}`);Pi(n,b),U("hooks_already_installed");return}let i=e.getPackageManager(),s=new Set,l=new Map,a=new Set,c=new Map,d=new Set,p=new Set,f=[],u=new Map;function _(){n.set(_p,Array.from(p).sort((b,k)=>b-k).join(","))}function h(){n.set(mp,Array.from(u.entries()).filter(([,b])=>p.has(b)).map(([b,k])=>`${b}=${k}`).join(","))}function m(b){if(b==null)return null;try{return b.asBinder!==void 0?b.asBinder():b}catch{return null}}function y(b,k){try{let x=m(k);return b==null||x===null?null:b.mVirtualDisplayDevices.value.get(x)}catch{return null}}function v(b){try{return b==null?-1:Number(o.getInt(b))}catch{return-1}}function L(b){let k=new Set;try{let x=b.mVirtualDisplayDevices.value,G=Number(x.size());for(let W=0;W<G;W+=1){let S=v(x.valueAt(W));S>=0&&k.add(S)}}catch(x){U(`floating_display_device_snapshot_failed error=${x}`)}return k}function N(b,k){try{let x=b.mVirtualDisplayDevices.value,G=Number(x.size()),W=[];for(let S=0;S<G;S+=1){let ie=x.valueAt(S),Je=v(ie);Je>=0&&!k.has(Je)&&W.push(ie)}if(W.length===1)return W[0];U(`floating_display_device_create_delta_invalid count=${W.length}`)}catch(x){U(`floating_display_device_create_delta_failed error=${x}`)}return null}function P(b,k){let x=v(b);if(x<0||k<=0){U(`floating_display_device_track_skipped displayId=${k} uniqueIndex=${x}`);return}f.push({deviceUniqueIndex:x,displayId:k}),U(`floating_display_device_tracked displayId=${k} uniqueIndex=${x}`)}function D(b,k){let x=f.findIndex(S=>S.deviceUniqueIndex===b);if(x<0){U(`floating_display_cleanup_miss reason=${k} uniqueIndex=${b} tracked=${f.map(S=>`${S.displayId}:${S.deviceUniqueIndex}`).join("|")||"none"}`);return}let W=f.splice(x,1)[0].displayId;U(`floating_display_device_matched reason=${k} displayId=${W} uniqueIndex=${b}`),p.delete(W);for(let[S,ie]of u.entries())ie===W&&(u.delete(S),U(`managed_target_unbound package=${S} displayId=${W}`));_(),h(),U(`untrack_floating_display reason=${k} displayId=${W}`)}function O(b,k){D(v(b),k)}function R(){for(let b=0;b<tn.length;b+=1){let k=tn[b];try{let x=i.getPackageUid(k,0,0);x>=0&&(s.add(x),l.set(x,!0))}catch(x){U(`launcher_uid_resolve_failed package=${k} error=${x}`)}}for(let b=0;b<nn.length;b+=1){let k=nn[b];try{let x=i.getPackageUid(k,0,0);x>=0&&(a.add(x),c.set(x,!0))}catch(x){U(`floating_host_uid_resolve_failed package=${k} error=${x}`)}}}function w(b){try{let k=i.getPackagesForUid(b);if(k===null)return null;let x=[];for(let G=0;G<k.length;G+=1)x.push(String(k[G]));return x}catch(k){return U(`packagesForUid_failed uid=${b} error=${k}`),null}}function C(b){if(s.has(b))return!0;let k=l.get(b);if(k!==void 0)return k;let x=gp(w(b));return l.set(b,x),x&&s.add(b),x}function j(b){if(a.has(b))return!0;let k=c.get(b);if(k!==void 0)return k;let x=bp(w(b));return c.set(b,x),x&&a.add(b),x}function I(){return String(n.get(hp,"0"))==="1"}function V(b,k){try{if(b==null)return;let x=Number(b),G=Number.isFinite(x)?x:Number(b.getDisplay().getDisplayId());G>0&&!d.has(G)&&(d.add(G),U(`track_legacy_display reason=${k} displayId=${G}`))}catch(x){U(`track_legacy_display_failed reason=${k} class=${ji(b)} error=${x}`)}}function J(b,k){try{if(b==null)return;let x=Number(b),G=Number.isFinite(x)?x:Number(b.getDisplay().getDisplayId());G>0&&!p.has(G)&&(p.add(G),_(),U(`track_floating_display reason=${k} displayId=${G}`))}catch(x){U(`track_floating_display_failed reason=${k} class=${ji(b)} error=${x}`)}}function q(b){return b>0&&d.has(b)}function z(b){try{return Number(b.getDisplayId())}catch{return-1}}function H(b,k){return C(k)&&q(b)}function re(b,k){return I()&&j(k)&&b>0&&p.has(b)}function ce(b){for(let k of w(b)||[]){let x=u.get(k);if(x!==void 0&&p.has(x))return x}return-1}function ue(b,k){return I()&&b>0&&ce(k)===b}function oe(b,k){return b.length===0||!d.has(k)&&!p.has(k)?!1:u.get(b)===k}function pe(b,k,x){if(b===null||!H(k,x)&&!re(k,x))return;let G=String(b.packageName.value);if(G.length===0)return;let W=u.get(G);u.set(G,k),h(),W!==k&&U(`managed_target_bound package=${G} displayId=${k}`)}function se(b){if(!b.has("a9_activity_display_capability"))try{let x=ge.use("com.android.server.am.ActivityRecord").canBeLaunchedOnDisplay.overload("int");x.implementation=function(G){if(x.call(this,G))return!0;try{let W=String(this.packageName.value);if(oe(W,Number(G)))return U(`allow_managed_activity_on_display package=${W} displayId=${G}`),!0}catch(W){U(`managed_activity_display_capability_failed error=${W}`)}return!1},b.add("a9_activity_display_capability"),U("hook_installed api=android9 method=ActivityRecord.canBeLaunchedOnDisplay")}catch(k){U(`android9_activity_display_capability_unavailable error=${k}`)}}function de(b){if(!b.has("a9_task_display_capability"))try{let x=ge.use("com.android.server.am.TaskRecord").canBeLaunchedOnDisplay.overload("int");x.implementation=function(G){if(x.call(this,G))return!0;try{let W="",S=this.getTopActivity();if(S!==null?W=String(S.packageName.value):this.realActivity.value!==null&&(W=String(this.realActivity.value.getPackageName())),oe(W,Number(G)))return U(`allow_managed_task_on_display package=${W} displayId=${G}`),!0}catch(W){U(`managed_task_display_capability_failed error=${W}`)}return!1},b.add("a9_task_display_capability"),U("hook_installed api=android9 method=TaskRecord.canBeLaunchedOnDisplay")}catch(k){U(`android9_task_display_capability_unavailable error=${k}`)}}function Ce(b){let k=b.size,x,G,W,S;try{x=ge.use("com.android.server.display.DisplayManagerService")}catch(F){U(`android9_display_service_unavailable error=${F}`)}try{G=ge.use("com.android.server.am.ActivityStackSupervisor")}catch(F){U(`android9_activity_stack_supervisor_unavailable error=${F}`)}try{W=ge.use("com.android.server.wm.ActivityTaskSupervisor")}catch(F){U(`android9_activity_task_supervisor_unavailable error=${F}`)}try{S=ge.use("com.android.server.input.InputManagerService")}catch(F){U(`android9_input_service_unavailable error=${F}`)}if(x!==void 0)try{let F=x.createVirtualDisplayInternal.overload("android.hardware.display.IVirtualDisplayCallback","android.media.projection.IMediaProjection","int","java.lang.String","java.lang.String","int","int","int","android.view.Surface","int","java.lang.String");F.implementation=function(Ee,Ie,Vr,Ue,je,Br,zr,$r,Jr,kt,Gr){let Vi=yp(Ue)&&vp(je),Tt=I()&&Ep(Ue)&&Sp(je);if(Vi||Tt){let Hr=Tt?this.mVirtualDisplayAdapter.value:null,Bi=Tt?L(Hr):new Set,on=kt|sp|ap;on!==kt&&U(`patch_a9_create_virtual_display package=${Ue} name=${je} flags=${kt} patchedFlags=${on}`);let Lt=F.call(this,Ee,Ie,op,ip,je,Br,zr,$r,Jr,on,Gr);return Tt?(J(Lt,"a9_createVirtualDisplayInternal"),P(N(Hr,Bi),Number(Lt))):V(Lt,"a9_createVirtualDisplayInternal"),Number(Lt)}return Number(F.call(this,Ee,Ie,Vr,Ue,je,Br,zr,$r,Jr,kt,Gr))},b.add("a9_display_createVirtualDisplayInternal"),U("hook_installed api=android9 method=createVirtualDisplayInternal");let $=ge.use("com.android.server.display.VirtualDisplayAdapter"),te=$.releaseVirtualDisplayLocked.overload("android.os.IBinder");te.implementation=function(Ee){let Ie=te.call(this,Ee);return O(Ie,"releaseVirtualDisplayLocked"),Ie},b.add("a9_display_releaseVirtualDisplayLocked"),U("hook_installed api=android9 method=VirtualDisplayAdapter.releaseVirtualDisplayLocked");let Q=$.handleBinderDiedLocked.overload("android.os.IBinder");Q.implementation=function(Ee){let Ie=y(this,Ee);try{Q.call(this,Ee)}finally{O(Ie,"handleBinderDiedLocked")}},b.add("a9_display_handleBinderDiedLocked"),U("hook_installed api=android9 method=VirtualDisplayAdapter.handleBinderDiedLocked");let we=ge.use("com.android.server.display.VirtualDisplayAdapter$VirtualDisplayDevice").binderDied.overload();we.implementation=function(){let Ee=v(this);try{we.call(this)}finally{D(Ee,"VirtualDisplayDevice.binderDied")}},b.add("a9_display_virtualDisplayDevice_binderDied"),U("hook_installed api=android9 method=VirtualDisplayDevice.binderDied")}catch(F){U(`android9_createVirtualDisplayInternal_hook_unavailable error=${F}`)}if(G!==void 0)try{let F=G.isCallerAllowedToLaunchOnDisplay.overload("int","int","int","android.content.pm.ActivityInfo");F.implementation=function($,te,Q,he){return pe(he,Q,te),F.call(this,$,te,Q,he)?!0:H(Q,te)||re(Q,te)||ue(Q,te)?(U(`allow_a9_am_activity_start displayId=${Q} uid=${te}`),!0):!1},b.add("a9_am_isCallerAllowedToLaunchOnDisplay"),U("hook_installed api=android9 method=isCallerAllowedToLaunchOnDisplay"),U("android9_am_signature_installed signature=int,int,int,android.content.pm.ActivityInfo")}catch(F){U(`android9_isCallerAllowedToLaunchOnDisplay_hook_unavailable error=${F}`)}try{let F=ge.use("com.android.server.am.ActivityManagerService"),$=F.getTasks.overload("int");$.implementation=function(he){if(I()&&j(Number(t.getCallingUid()))){let we=t.clearCallingIdentity();try{return $.call(this,he)}finally{t.restoreCallingIdentity(we)}}return $.call(this,he)},b.add("a9_am_getTasks"),U("hook_installed api=android9 method=ActivityManagerService.getTasks");let te=F.getAllStackInfos.overload();te.implementation=function(){if(I()&&j(Number(t.getCallingUid()))){let he=t.clearCallingIdentity();try{return te.call(this)}finally{t.restoreCallingIdentity(he)}}return te.call(this)},b.add("a9_am_getAllStackInfos"),U("hook_installed api=android9 method=ActivityManagerService.getAllStackInfos");let Q=F.enforceCallerIsRecentsOrHasPermission.overload("java.lang.String","java.lang.String");Q.implementation=function(he,we){let Ee=String(he),Ie=Number(t.getCallingUid());if(Ee==="android.permission.REMOVE_TASKS"&&I()&&j(Ie)){U(`allow_remove_tasks uid=${Ie} function=${String(we)}`);return}Q.call(this,he,we)},b.add("a9_am_removeTasksPermission"),U("hook_installed api=android9 method=enforceCallerIsRecentsOrHasPermission")}catch(F){U(`android9_task_query_hooks_unavailable error=${F}`)}if(W!==void 0)try{let F=W.isCallerAllowedToLaunchOnDisplay.overloads,$=!1;for(let te=0;te<F.length;te+=1){let Q=F[te],he=Q.argumentTypes.map(Tp),we=Lp(he),Ee=he.join(",");if(we===null){U(`android9_wm_signature_skip signature=${Ee}`);continue}Q.implementation=function(...Ie){if(Q.call(this,...Ie))return!0;let Ue=Number(Ie[we.callingUidIndex]),je=Number(Ie[we.launchDisplayIdIndex]);return H(je,Ue)||re(je,Ue)||ue(je,Ue)?(U(`allow_a9_wm_activity_start displayId=${je} uid=${Ue}`),!0):!1},$=!0,U(`android9_wm_signature_installed signature=${Ee}`)}$?(b.add("a9_wm_isCallerAllowedToLaunchOnDisplay"),U("hook_installed api=android9 method=wm.ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay")):U("android9_wm_signature_missing method=wm.ActivityTaskSupervisor.isCallerAllowedToLaunchOnDisplay")}catch(F){U(`android9_wm_signature_missing error=${F}`)}if(S!==void 0){try{let F=S.createInputForwarder.overload("int");F.implementation=function($){let te=t.getCallingUid();if(H($,Number(te))||re($,Number(te))){let Q=t.clearCallingIdentity();try{return F.call(this,$)}finally{t.restoreCallingIdentity(Q)}}return F.call(this,$)},b.add("a9_input_createInputForwarder"),U("hook_installed api=android9 method=createInputForwarder")}catch(F){U(`android9_createInputForwarder_hook_unavailable error=${F}`)}try{let F=S.checkInjectEventsPermission.overload("int","int");F.implementation=function($,te){return!!(F.call(this,$,te)||C(te)||I()&&j(te))},b.add("a9_input_checkInjectEventsPermission"),U("hook_installed api=android9 method=checkInjectEventsPermission")}catch(F){U(`android9_checkInjectEventsPermission_hook_unavailable error=${F}`)}}se(b),de(b);let ie=b.has("a9_display_createVirtualDisplayInternal"),Je=b.has("a9_am_isCallerAllowedToLaunchOnDisplay"),T=b.has("a9_wm_isCallerAllowedToLaunchOnDisplay"),B=Je||T,Z=b.has("a9_input_createInputForwarder"),ne=b.has("a9_input_checkInjectEventsPermission");return U(!ie||!B||!Z||!ne?`android9_ready_incomplete display=${ie} start=${B} amStart=${Je} wmStart=${T} inputForwarder=${Z} injectPermission=${ne}`:T?"android9_start_profile_ready profile=wm_activity_task_supervisor":"android9_start_profile_ready profile=am_activity_stack_supervisor"),b.size-k}R(),_(),h();let Re=new Set,X=Ce(Re);if(X<=0)throw new Error("No ActivityView hook signatures were installed");if(Ur()&&!Fi(Re))throw new Error(`ActivityView Android 9 hook methods incomplete: ${Array.from(Re).sort().join(",")}`);Pi(n,Re),U(`hooks_installed profile=${en} version=${rn} count=${X} methods=${Array.from(Re).sort().join(",")}`)}U(`pid=${Process.id} arch=${Process.arch}`);ge.available?ge.perform(()=>{U(`java_available android=${ge.androidVersion}`),Cp()}):U("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: activityview_permission_a9_eq100l_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-activityview_permission_a9_eq100l_hook@aa0884db5305a8df */
/* LINGFANS_PLAN_BINDING: plan.av_hook_eq100|runtime.av_hook_eq100.dbac1684a3c844 */
