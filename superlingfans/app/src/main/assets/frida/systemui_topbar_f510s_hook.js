"use strict";(()=>{var zc=Object.defineProperty;var Gc=(t,e)=>{for(var n in e)zc(t,n,{get:e[n],enumerable:!0})};var Oe=[],Ce=[],sr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=sr.length;t<e;++t)Oe[t]=sr[t],Ce[sr.charCodeAt(t)]=t;Ce[45]=62;Ce[95]=63;function Jc(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Hc(t,e,n){return(e+n)*3/4-n}function Fi(t){let e=Jc(t),n=e[0],r=e[1],o=new Uint8Array(Hc(t,n,r)),i=0,s=r>0?n-4:n,a;for(a=0;a<s;a+=4){let c=Ce[t.charCodeAt(a)]<<18|Ce[t.charCodeAt(a+1)]<<12|Ce[t.charCodeAt(a+2)]<<6|Ce[t.charCodeAt(a+3)];o[i++]=c>>16&255,o[i++]=c>>8&255,o[i++]=c&255}if(r===2){let c=Ce[t.charCodeAt(a)]<<2|Ce[t.charCodeAt(a+1)]>>4;o[i++]=c&255}if(r===1){let c=Ce[t.charCodeAt(a)]<<10|Ce[t.charCodeAt(a+1)]<<4|Ce[t.charCodeAt(a+2)]>>2;o[i++]=c>>8&255,o[i++]=c&255}return o}function Zc(t){return Oe[t>>18&63]+Oe[t>>12&63]+Oe[t>>6&63]+Oe[t&63]}function Wc(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Zc(i))}return r.join("")}function ar(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(Wc(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Oe[i>>2]+Oe[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Oe[i>>10]+Oe[i>>4&63]+Oe[i<<2&63]+"=")}return r.join("")}function Ut(t,e,n,r,o){let i,s,a=o*8-r-1,c=(1<<a)-1,l=c>>1,d=-7,p=n?o-1:0,f=n?-1:1,u=t[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=a;d>0;)i=i*256+t[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+p],p+=f,d-=8;if(i===0)i=1-l;else{if(i===c)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-l}return(u?-1:1)*s*Math.pow(2,i-r)}function cr(t,e,n,r,o,i){let s,a,c,l=i*8-o-1,d=(1<<l)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(a=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(c=Math.pow(2,-s))<1&&(s--,c*=2),s+p>=1?e+=f/c:e+=f*Math.pow(2,1-p),e*c>=2&&(s++,c/=2),s+p>=d?(a=0,s=d):s+p>=1?(a=(e*c-1)*Math.pow(2,o),s=s+p):(a=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=a&255,u+=_,a/=256,o-=8;for(s=s<<o|a,l+=o;l>0;)t[n+u]=s&255,u+=_,s/=256,l-=8;t[n+u-_]|=h*128}var Yc={INSPECT_MAX_BYTES:50},lr=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Be(t){if(t>lr)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return fr(t)}return Ui(t,e,n)}g.poolSize=8192;function Ui(t,e,n){if(typeof t=="string")return Xc(t,e);if(ArrayBuffer.isView(t))return el(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return ur(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=tl(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return Ui(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function Bi(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Qc(t,e,n){return Bi(t),t<=0?Be(t):e!==void 0?typeof n=="string"?Be(t).fill(e,n):Be(t).fill(e):Be(t)}g.alloc=function(t,e,n){return Qc(t,e,n)};function fr(t){return Bi(t),Be(t<0?0:hr(t)|0)}g.allocUnsafe=function(t){return fr(t)};g.allocUnsafeSlow=function(t){return fr(t)};function Xc(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=zi(t,e)|0,r=Be(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function dr(t){let e=t.length<0?0:hr(t.length)|0,n=Be(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function el(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return ur(e.buffer,e.byteOffset,e.byteLength)}return dr(t)}function ur(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function tl(t){if(g.isBuffer(t)){let e=hr(t.length)|0,n=Be(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Be(0):dr(t);if(t.type==="Buffer"&&Array.isArray(t.data))return dr(t.data)}function hr(t){if(t>=lr)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+lr.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function zi(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return pr(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Qi(t).length;default:if(o)return r?-1:pr(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=zi;function nl(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return pl(this,e,n);case"utf8":case"utf-8":return Ji(this,e,n);case"ascii":return dl(this,e,n);case"latin1":case"binary":return ul(this,e,n);case"base64":return cl(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return fl(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function nt(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)nt(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)nt(this,n,n+3),nt(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)nt(this,n,n+7),nt(this,n+1,n+6),nt(this,n+2,n+5),nt(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Ji(this,0,e):nl.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=Yc.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,a=r-n,c=Math.min(s,a),l=this.slice(o,i),d=e.slice(n,r);for(let p=0;p<c;++p)if(l[p]!==d[p]){s=l[p],a=d[p];break}return s<a?-1:a<s?1:0};function Gi(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:Di(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Di(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Di(t,e,n,r,o){let i=1,s=t.length,a=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,a/=2,n/=2}function c(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let l;if(o){let d=-1;for(l=n;l<s;l++)if(c(t,l)===c(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===a)return d*i}else d!==-1&&(l-=l-d),d=-1}else for(n+a>s&&(n=s-a),l=n;l>=0;l--){let d=!0;for(let p=0;p<a;p++)if(c(t,l+p)!==c(e,p)){d=!1;break}if(d)return l}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return Gi(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return Gi(this,e,n,r,!1)};function rl(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let a=parseInt(e.substr(s*2,2),16);if(Number.isNaN(a))return s;t[n+s]=a}return s}function ol(t,e,n,r){return gn(pr(e,t.length-n),t,n,r)}function il(t,e,n,r){return gn(gl(e),t,n,r)}function sl(t,e,n,r){return gn(Qi(e),t,n,r)}function al(t,e,n,r){return gn(yl(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return rl(this,e,n,r);case"utf8":case"utf-8":return ol(this,e,n,r);case"ascii":case"latin1":case"binary":return il(this,e,n,r);case"base64":return sl(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return al(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function cl(t,e,n){return e===0&&n===t.length?ar(t):ar(t.slice(e,n))}function Ji(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,a=i>239?4:i>223?3:i>191?2:1;if(o+a<=n){let c,l,d,p;switch(a){case 1:i<128&&(s=i);break;case 2:c=t[o+1],(c&192)===128&&(p=(i&31)<<6|c&63,p>127&&(s=p));break;case 3:c=t[o+1],l=t[o+2],(c&192)===128&&(l&192)===128&&(p=(i&15)<<12|(c&63)<<6|l&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:c=t[o+1],l=t[o+2],d=t[o+3],(c&192)===128&&(l&192)===128&&(d&192)===128&&(p=(i&15)<<18|(c&63)<<12|(l&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,a=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=a}return ll(r)}var $i=4096;function ll(t){let e=t.length;if(e<=$i)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=$i));return n}function dl(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function ul(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function pl(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=bl[t[i]];return o}function fl(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function _e(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||_e(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||_e(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||_e(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||_e(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||_e(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||_e(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||_e(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,wt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Bt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,wt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Bt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||_e(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||_e(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||_e(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||_e(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||_e(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||_e(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||_e(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,wt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Bt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,wt(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&Bt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||_e(e,4,this.length),Ut(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||_e(e,4,this.length),Ut(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||_e(e,8,this.length),Ut(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||_e(e,8,this.length),Ut(this,e,!1,52,8)};function ve(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let a=Math.pow(2,8*r)-1;ve(this,e,n,r,a,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let a=Math.pow(2,8*r)-1;ve(this,e,n,r,a,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Hi(t,e,n,r,o){Yi(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function Zi(t,e,n,r,o){Yi(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return Hi(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return Zi(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let c=Math.pow(2,8*r-1);ve(this,e,n,r,c-1,-c)}let i=0,s=1,a=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&a===0&&this[n+i-1]!==0&&(a=1),this[n+i]=(e/s>>0)-a&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let c=Math.pow(2,8*r-1);ve(this,e,n,r,c-1,-c)}let i=r-1,s=1,a=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&a===0&&this[n+i+1]!==0&&(a=1),this[n+i]=(e/s>>0)-a&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return Hi(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return Zi(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Wi(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Ki(t,e,n,r,o){return e=+e,n=n>>>0,o||Wi(t,e,n,4,34028234663852886e22,-34028234663852886e22),cr(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return Ki(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return Ki(this,e,n,!1,r)};function qi(t,e,n,r,o){return e=+e,n=n>>>0,o||Wi(t,e,n,8,17976931348623157e292,-17976931348623157e292),cr(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return qi(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return qi(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),a=s.length;if(a===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%a]}return this};var vt={};function _r(t,e,n){vt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}_r("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);_r("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);_r("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=Vi(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=Vi(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Vi(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function hl(t,e,n){wt(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&Bt(e,t.length-(n+1))}function Yi(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",a;throw i>3?e===0||e===BigInt(0)?a=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:a=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:a=`>= ${e}${s} and <= ${n}${s}`,new vt.ERR_OUT_OF_RANGE("value",a,t)}hl(r,o,i)}function wt(t,e){if(typeof t!="number")throw new vt.ERR_INVALID_ARG_TYPE(e,"number",t)}function Bt(t,e,n){throw Math.floor(t)!==t?(wt(t,n),new vt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new vt.ERR_BUFFER_OUT_OF_BOUNDS:new vt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var _l=/[^+/0-9A-Za-z-_]/g;function ml(t){if(t=t.split("=")[0],t=t.trim().replace(_l,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function pr(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function gl(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function yl(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Qi(t){return Fi(ml(t))}function gn(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var bl=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var jn={};Gc(jn,{ArtMethod:()=>xn,ArtStackVisitor:()=>Wr,DVM_JNI_ENV_OFFSET_SELF:()=>Es,HandleVector:()=>Kt,VariableSizedHandleScope:()=>qt,backtrace:()=>lo,deoptimizeBootImage:()=>_o,deoptimizeEverything:()=>ho,deoptimizeMethod:()=>fo,ensureClassInitialized:()=>Bu,getAndroidApiLevel:()=>ce,getAndroidVersion:()=>Yt,getApi:()=>Z,getArtApexVersion:()=>no,getArtClassSpec:()=>oo,getArtFieldSpec:()=>On,getArtMethodSpec:()=>Te,getArtThreadFromEnv:()=>Pn,getArtThreadSpec:()=>Nt,makeArtClassLoaderVisitor:()=>co,makeArtClassVisitor:()=>ao,makeMethodMangler:()=>Pp,makeObjectVisitorPredicate:()=>go,revertGlobalPatches:()=>uo,translateMethod:()=>jp,withAllArtThreadsSuspended:()=>so,withRunnableArtThread:()=>xe});var{pageSize:mr,pointerSize:El}=Process,gr=class{constructor(e){this.sliceSize=e,this.slicesPerPage=mr/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<mr){let{free:i}=this,s=i.length,a=o?null:ptr(n-1);for(let c=0;c!==s;c++){let l=i[c],d=r||this._isSliceNear(l,e),p=o||l.and(a).isNull();if(d&&p)return i.splice(c,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(mr,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Xi(o.sub(e)),a=Xi(o.sub(r));return s.compare(i)<=0&&a.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Xi(t){let e=El===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function yr(t){return new gr(t)}function be(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var yn={v1_0:805371904,v1_2:805372416},bn={canTagObjects:1},{pointerSize:vl}=Process,wl={exceptions:"propagate"};function ze(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}ze.prototype.deallocate=zt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});ze.prototype.getLoadedClasses=zt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);be("EnvJvmti::getLoadedClasses",r)});ze.prototype.iterateOverInstancesOfClass=zt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);be("EnvJvmti::iterateOverInstancesOfClass",i)});ze.prototype.getObjectsWithTags=zt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);be("EnvJvmti::getObjectsWithTags",s)});ze.prototype.addCapabilities=zt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function zt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*vl).readPointer(),e,n,wl));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Ge(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),a=e(s,o);if(a!==null)return a;r=s.next,o=s}return null}function ye(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var En=Process.pointerSize,We=2,Sl=28,Tl=34,Nl=37,Il=40,Cl=43,xl=46,Al=49,Ll=52,Ml=55,kl=58,Rl=61,Ol=64,Pl=67,jl=70,Fl=73,Dl=76,$l=79,Vl=82,Ul=85,Bl=88,zl=91,Gl=114,Jl=117,Hl=120,Zl=123,Wl=126,Kl=129,ql=132,Yl=135,Ql=138,Xl=141,ed=95,td=96,nd=97,rd=98,od=99,id=100,sd=101,ad=102,cd=103,ld=104,dd=105,ud=106,pd=107,fd=108,hd=109,_d=110,md=111,gd=112,yd=145,bd=146,Ed=147,vd=148,wd=149,Sd=150,Td=151,Nd=152,Id=153,Cd=154,xd=155,Ad=156,Ld=157,Md=158,kd=159,Rd=160,Od=161,Pd=162,jd={pointer:Tl,uint8:Nl,int8:Il,uint16:Cl,int16:xl,int32:Al,int64:Ll,float:Ml,double:kl,void:Rl},Fd={pointer:Ol,uint8:Pl,int8:jl,uint16:Fl,int16:Dl,int32:$l,int64:Vl,float:Ul,double:Bl,void:zl},Dd={pointer:Gl,uint8:Jl,int8:Hl,uint16:Zl,int16:Wl,int32:Kl,int64:ql,float:Yl,double:Ql,void:Xl},$d={pointer:ed,uint8:td,int8:nd,uint16:rd,int16:od,int32:id,int64:sd,float:ad,double:cd},Vd={pointer:ld,uint8:dd,int8:ud,uint16:pd,int16:fd,int32:hd,int64:_d,float:md,double:gd},Ud={pointer:yd,uint8:bd,int8:Ed,uint16:vd,int16:wd,int32:Sd,int64:Td,float:Nd,double:Id},Bd={pointer:Cd,uint8:xd,int8:Ad,uint16:Ld,int16:Md,int32:kd,int64:Rd,float:Od,double:Pd},ts={exceptions:"propagate"},br=null,Lr=[];E.dispose=function(t){Lr.forEach(t.deleteGlobalRef,t),Lr=[]};function rt(t){return Lr.push(t),t}function vn(t){return br===null&&(br=t.handle.readPointer()),br}function k(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(vn(this).add(t*En).readPointer(),e,n,ts));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=k(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=k(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,zd(this.vm,e)),o};function zd(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=k(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=k(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=k(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=k(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=k(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=k(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=k(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=k(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=k(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=k(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=k(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=k(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=k(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=k(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=k(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=k(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=k(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=k(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=k(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=k(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=k(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=k(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=k(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=k(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=k(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=k(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=k(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=k(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=k(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=k(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=k(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=k(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=k(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=k(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=k(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=k(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=k(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=k(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=k(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=k(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=k(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=k(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=k(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=k(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=k(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=k(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=k(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=k(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=k(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=k(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=k(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=k(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=k(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseByteArrayElements=k(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseCharArrayElements=k(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseShortArrayElements=k(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseIntArrayElements=k(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseLongArrayElements=k(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseFloatArrayElements=k(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.releaseDoubleArrayElements=k(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,We)});E.prototype.getByteArrayRegion=k(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=k(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=k(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=k(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=k(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=k(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=k(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=k(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=k(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=k(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=k(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=k(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=k(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=k(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var es=new Map;function wn(t,e,n,r){return kr(this,"p",Jd,t,e,n,r)}function Mr(t,e,n,r){return kr(this,"v",Hd,t,e,n,r)}function Gd(t,e,n,r){return kr(this,"n",Zd,t,e,n,r)}function kr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let a=[r,e,o].concat(i).join("|"),c=es.get(a);return c===void 0&&(c=n(t,r,o,i,ts),es.set(a,c)),c}function Jd(t,e,n,r,o){return new NativeFunction(vn(t).add(e*En).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Hd(t,e,n,r,o){return new NativeFunction(vn(t).add(e*En).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function Zd(t,e,n,r,o){return new NativeFunction(vn(t).add(e*En).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return Mr.call(this,Sl,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=jd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Mr.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=Fd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Gd.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=Dd[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Mr.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=$d[t];if(e===void 0)throw new Error("Unsupported type: "+t);return wn.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=Ud[t];if(e===void 0)throw new Error("Unsupported type: "+t);return wn.call(this,e,t,[])};E.prototype.setField=function(t){let e=Vd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return wn.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=Bd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return wn.call(this,e,"void",[t])};var Er=null;E.prototype.javaLangClass=function(){if(Er===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);Er={handle:rt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Er};var vr=null;E.prototype.javaLangObject=function(){if(vr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);vr={handle:rt(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return vr};var wr=null;E.prototype.javaLangReflectConstructor=function(){if(wr===null){let t=this.findClass("java/lang/reflect/Constructor");try{wr={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return wr};var Sr=null;E.prototype.javaLangReflectMethod=function(){if(Sr===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Sr={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Sr};var Tr=null;E.prototype.javaLangReflectField=function(){if(Tr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Tr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Tr};var Nr=null;E.prototype.javaLangReflectTypeVariable=function(){if(Nr===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);Nr={handle:rt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return Nr};var Ir=null;E.prototype.javaLangReflectWildcardType=function(){if(Ir===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Ir={handle:rt(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Ir};var Cr=null;E.prototype.javaLangReflectGenericArrayType=function(){if(Cr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Cr={handle:rt(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Cr};var xr=null;E.prototype.javaLangReflectParameterizedType=function(){if(xr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);xr={handle:rt(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return xr};var Ar=null;E.prototype.javaLangString=function(){if(Ar===null){let t=this.findClass("java/lang/String");try{Ar={handle:rt(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return Ar};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var ns=65542,St=Process.pointerSize,Rr=Process.getCurrentThreadId(),ot=new Map,Gt=new Map;function Pe(t){let e=t.vm,n=null,r=null,o=null;function i(){let a=e.readPointer(),c={exceptions:"propagate"};n=new NativeFunction(a.add(4*St).readPointer(),"int32",["pointer","pointer","pointer"],c),r=new NativeFunction(a.add(5*St).readPointer(),"int32",["pointer"],c),o=new NativeFunction(a.add(6*St).readPointer(),"int32",["pointer","pointer","int32"],c)}this.handle=e,this.perform=function(a){let c=Process.getCurrentThreadId(),l=s(c);if(l!==null)return a(l);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),ot.set(c,!0)),this.link(c,d);try{return a(d)}finally{let f=c===Rr;if(f||this.unlink(c),!p&&!f){let u=ot.get(c);ot.delete(c),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let a=Memory.alloc(St);return be("VM::AttachCurrentThread",n(e,a,NULL)),new E(a.readPointer(),this)},this.detachCurrentThread=function(){be("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let a=Process.getCurrentThreadId();ot.has(a)&&ot.set(a,!1)},this.getEnv=function(){let a=s(Process.getCurrentThreadId());if(a!==null)return a;let c=Memory.alloc(St),l=o(e,c,ns);if(l===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return be("VM::GetEnv",l),new E(c.readPointer(),this)},this.tryGetEnv=function(){let a=s(Process.getCurrentThreadId());return a!==null?a:this._tryGetEnv()},this._tryGetEnv=function(){let a=this.tryGetEnvHandle(ns);return a===null?null:new E(a,this)},this.tryGetEnvHandle=function(a){let c=Memory.alloc(St);return o(e,c,a)!==0?null:c.readPointer()},this.makeHandleDestructor=function(a){return()=>{this.perform(c=>{c.deleteGlobalRef(a)})}},this.link=function(a,c){let l=Gt.get(a);l===void 0?Gt.set(a,[c,1]):l[1]++},this.unlink=function(a){let c=Gt.get(a);c[1]===1?Gt.delete(a):c[1]--};function s(a){let c=Gt.get(a);return c===void 0?null:c[0]}i.call(this)}Pe.dispose=function(t){ot.get(Rr)===!0&&(ot.delete(Rr),t.detachCurrentThread())};var Wd=4,T=Process.pointerSize,{readU32:Kd,readPointer:qd,writeU32:Yd,writePointer:Qd}=NativePointer.prototype,Xd=1,eu=8,tu=16,In=256,nu=524288,ru=2097152,bs=1073741824,ou=524288,iu=134217728,rs=1048576,su=2097152,au=268435456,cu=268435456,lu=0,Gr=3,Jr=5,to=ptr(1).not(),du=2147467263,uu=4294963200,Rn=17*T,pu=18*T,Es=12,fu=112,hu=116,_u=0,Pr=56,os=4,mu=8,gu=10,yu=12,bu=14,Eu=28,vu=36,wu=0,Su=1,Tu=2,Nu=3,Iu=4,Cu=5,xu=6,Au=7,is=2147483648,Lu=28,Wt=3*T,Mu=3*T,ku=1,Ru=1,vs=ye(Gu),Ou=ye(rp),Te=ye(ip),Nt=ye(sp),Pu=ye(ap),ju=ye(mp),Yt=ye(up),ws=ye(pp),ce=ye(fp),no=ye(hp),Fu=ye(Ep),Du=Process.arch==="ia32"?af:sf,ne={exceptions:"propagate"},Jt={},jr=null,Fr=null,Ss=null,fe=null,ro=[],Cn=new Map,Ts=[],Dr=null,ss=0,as=!1,cs=!1,Ht=null,$u=[],$r=null,Sn=null;function Z(){return jr===null&&(jr=Vu()),jr}function Vu(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],ne)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],ne)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ce()>=26?_=Du(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],ne),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],ne);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],ne);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],ne);this["art::gc::Heap::GetInstances"]=function(h,m,y,v,C){_(h,m,y,0,v,C)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Nn(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=bp(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Nn(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Nn(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Nn(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],ne)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],ne);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],ne);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],ne);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:a={},optionals:c=new Set}=i,l=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],ne):c.has(u)||l.push(u)}for(let[u,_]of Object.entries(a)){let h=o.find(u);h!==null?_.call(o,h):c.has(u)||l.push(u)}if(l.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+l.join(", "));let d=Memory.alloc(T),p=Memory.alloc(Wd);if(be("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ce(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(T).readPointer();o.artRuntime=h;let m=vs(o),y=m.offset,v=y.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,no()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let L=h.add(y.classLinker).readPointer(),R=op(h,m).offset,P=L.add(R.quickResolutionTrampoline).readPointer(),O=L.add(R.quickImtConflictTrampoline).readPointer(),I=L.add(R.quickGenericJniTrampoline).readPointer(),w=L.add(R.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:L,quickResolutionTrampoline:P,quickImtConflictTrampoline:O,quickGenericJniTrampoline:I,quickToInterpreterBridgeTrampoline:w};let N=new Pe(o);o.artQuickGenericJniTrampoline=Vr(I,N),o.artQuickToInterpreterBridge=Vr(w,N),o.artQuickResolutionTrampoline=Vr(P,N),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Xp(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=ef(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),fe=Sp(o,N),of(o);let x=null;Object.defineProperty(o,"jvmti",{get(){return x===null&&(x=[Uu(N,this.artRuntime)]),x[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],ne),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],ne),Ss=r?Yr:Qr,o}function Uu(t,e){let n=null;return t.perform(()=>{let r=Z().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(T);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let a=yn.v1_2|1073741824,c=t.tryGetEnvHandle(a);if(c===null)return;n=new ze(c,t);let l=Memory.alloc(8);l.writeU64(bn.canTagObjects),n.addCapabilities(l)!==0&&(n=null)}),n}function Bu(t,e){Z().flavor==="art"&&t.getClassName(e)}function zu(t){return{offset:T===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Gu(t){let e=t.vm,n=t.artRuntime,r=T===4?200:384,o=r+100*T,i=ce(),s=ws(),{isApiLevel34OrApexEquivalent:a}=t,c=null;for(let d=r;d!==o;d+=T)if(n.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||a?(f=[d-4*T],u=d-T):i>=30||s==="R"?(f=[d-3*T,d-4*T],u=d-T):i>=29?f=[d-2*T]:i>=27?f=[d-Wt-3*T]:f=[d-Wt-2*T];for(let _ of f){let h=_-T,m=h-T,y;a?y=m-9*T:i>=24?y=m-8*T:i>=23?y=m-7*T:y=m-4*T;let v={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(Ns(n,v)!==null){c=v;break}}break}if(c===null)throw new Error("Unable to determine Runtime field offsets");let l=no()>=36e7;return c.offset.instrumentation=l?qu(t):Hu(t),c.offset.jniIdsIndirection=ep(t),c}var Ju={ia32:ls,x64:ls,arm:Zu,arm64:Wu};function Hu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Ge(e,Ju[Process.arch],{limit:30})}function ls(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Zu(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function Wu(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Ku={ia32:ds,x64:ds,arm:Yu,arm64:Qu};function qu(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Ge(e,Ku[Process.arch],{limit:30})}function ds(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Yu(t){return null}function Qu(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Xu={ia32:us,x64:us,arm:tp,arm64:np};function ep(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Ge(e,Xu[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function us(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function tp(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function np(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function rp(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${T}-${ce()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function op(t,e){let n=Ns(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Ns(t,e){if(Fr!==null)return Fr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=T===4?100:200,a=s+100*T,c=ce(),l=null;for(let d=s;d!==a;d+=T)if(o.add(d).readPointer().equals(i)){let f;c>=30||ws()==="R"?f=6:c>=29?f=4:c>=23?f=3:f=5;let u=d+f*T,_;c>=23?_=u-2*T:_=u-3*T,l={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-T,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+T}};break}return l!==null&&(Fr=l),l}function oo(t){let n=null;return t.perform(r=>{let o=On(t),i=Te(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},a={artArrayLengthSize:T,artArrayEntrySize:i.size,artArrayMax:100},c=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},l=(f,u,_,h)=>{try{let m=c(f,u,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let v=0;v!==y;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;xe(t,r,I=>{f=Z()["art::JavaVMExt::DecodeGlobal"](t,I,p)});let u=hs(r.getFieldId(p,"name","Ljava/lang/String;")),_=hs(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,m=-1;for(let I=0;I!==256;I+=4)h===-1&&l(f,I,_,s)&&(h=I),m===-1&&l(f,I,u,s)&&(m=I);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,v=m,C=-1,L=po(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let I=0;I!==256;I+=4)C===-1&&l(f,I,L,a)&&(C=I);if(C===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let R=-1,O=c(f,C,a.artArrayLengthSize).length;for(let I=C;I!==256;I+=4)if(f.add(I).readU16()===O){R=I;break}if(R===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:C,sfields:y,copiedMethodsOffset:R}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),n}function ip(t){let e=Z(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=po(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),a=s.base,c=a.add(s.size),l=ce(),d=l<=21?8:T,p=Xd|eu|tu|In,f=~(bs|au|su)>>>0,u=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let C=i.add(v);if(u===null){let L=C.readPointer();L.compare(a)>=0&&L.compare(c)<0&&(u=v,h--)}_===null&&(C.readU32()&f)===p&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:l<=21?m+32:m+T,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function On(t){let e=ce();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function sp(t){let e=ce(),n;return t.perform(r=>{let o=Pn(r),i=r.handle,s=null,a=null,c=null,l=null,d=null,p=null;for(let f=144;f!==256;f+=T)if(o.add(f).readPointer().equals(i)){a=f-6*T,d=f-4*T,p=f+2*T,e<=22&&(a-=T,s=a-T-9*8-3*4,c=f+6*T,d-=T,p-=T),l=f+9*T,e<=22&&(l+=2*T+4,T===8&&(l+=4)),e>=23&&(l+=T);break}if(l===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:a,throwLocation:c,topHandleScope:l,managedStack:d,self:p}}}),n}function ap(){return ce()>=23?{offset:{topQuickFrame:0,link:T}}:{offset:{topQuickFrame:2*T,link:0}}}var cp={ia32:ps,x64:ps,arm:lp,arm64:dp};function Vr(t,e){let n;return e.perform(r=>{let o=Pn(r),i=cp[Process.arch],s=Instruction.parse(t),a=i(s);a!==null?n=o.add(a).readPointer():n=t}),n}function ps(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function lp(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function dp(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Pn(t){return t.handle.add(T).readPointer()}function up(){return io("ro.build.version.release")}function pp(){return io("ro.build.version.codename")}function fp(){return parseInt(io("ro.build.version.sdk"),10)}function hp(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let a=i[10];s.includes("@")?n.set(a,s.split("@")[1]):e=a}let r=n.get(e);return r!==void 0?parseInt(r):fs()}catch{return fs()}}function fs(){return ce()*1e7}var Ur=null,_p=92;function io(t){Ur===null&&(Ur=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],ne));let e=Memory.alloc(_p);return Ur(Memory.allocUtf8String(t),e),e.readUtf8String()}function xe(t,e,n){let r=ju(t,e),o=Pn(e).toString();if(Jt[o]=n,r(e.handle),Jt[o]!==void 0)throw delete Jt[o],new Error("Unable to perform state transition; please file a bug")}function mp(t,e){let n=new NativeCallback(gp,"void",["pointer"]);return xs(t,e,n)}function gp(t){let e=t.toString(),n=Jt[e];delete Jt[e],n(t)}function so(t){let e=Z(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Hr=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function ao(t){return Z()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Hr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Zr=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function co(t){return new Zr(t)}var yp={"include-inlined-frames":0,"skip-inlined-frames":1},Wr=class{constructor(e,n,r,o=0,i=!0){let s=Z(),a=512,c=3*T,l=Memory.alloc(a+c);s["art::StackVisitor::StackVisitor"](l,e,n,yp[r],o,i?1:0);let d=l.add(a);l.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*T).writePointer(p),this.handle=l,this._onVisitFrame=p;let f=l.add(T===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(T),this._curQuickFramePc=f.add(2*T),this._curOatQuickMethodHeader=f.add(3*T),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Z()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new xn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Mn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},xn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Mn;return Z()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function bp(t){return function(e){let n=Memory.alloc(12);return Fu(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Ep(t){let e=NULL;switch(Process.arch){case"ia32":e=Tt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=Tt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=Tt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=Tt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],ne)}var vp={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Kr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function Tt(t,e){Dr===null&&(Dr=Memory.alloc(Process.pageSize));let n=Dr.add(ss),r=Process.arch,o=Kr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),ss+=t,r==="arm"?n.or(1):n}function wp(t,e){Tp(e),Ap(e)}function Sp(t,e){let n=Nt(e).offset,r=Pu().offset,o=`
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
`,i=8,s=T,a=T,c=T,d=Memory.alloc(i+s+a+c),p=d.add(i),f=p.add(s),u=f.add(a),_=t.find(T===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Tp(t){cs||(cs=!0,Np(t),Ip(),Cp(),xp())}function Np(t){let e=Z();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Ln(r);o.activate(t),Ts.push(o)})}function Ip(){let t=Z(),e=ce(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,fe.hooks.Interpreter.doCall)}function Cp(){let t=Z(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Te(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){fe.replacedMethods.synchronize(i,r,o)}})}function xp(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Z(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:a,artQuickToInterpreterBridge:c}=e,l=Te(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){fe.replacedMethods.synchronize(l,a,c)});return}}function Ap(t){if(as)return;if(as=!0,!Mp()){let{getOatQuickMethodHeaderImpl:i}=fe;if(i===null)return;try{Interceptor.replace(i,fe.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ce(),n=null,r=Z();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,fe.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,fe.hooks.Gc.runFlip)}var Lp={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Br},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Br},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Br}],instrument:Rp},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:zr},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:zr},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:zr}],instrument:Op}};function Br({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,a=Instruction.parse(n.next.add(2)),c=ptr(a.operands[0].value),l=a.address.add(a.size),d,p;return a.mnemonic==="beq"?(d=l,p=c):(d=c,p=l),Ge(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:c,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function zr({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),a=ptr(s.operands[0].value),c=t.add(12),l,d;return s.mnemonic==="b.eq"?(l=c,d=a):(l=a,d=c),Ge(l,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:a,whenRegularMethod:l,whenRuntimeMethod:d}}:null}}function Mp(){if(ce()<31)return!1;let t=Lp[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=kp})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Z().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:a}of e){let c=Memory.scanSync(r,o,i).map(({address:l,size:d})=>({address:l.sub(s),size:d+s})).filter(l=>{let d=a(l);return d===null?!1:(l.validationResult=d,!0)});n.push(...c)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function kp(){return{}}var An=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Rp({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,a=>{let c=new ThumbWriter(a,{pc:i}),l=new ThumbRelocator(t,c);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),c.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];c.putBytes(d);let p=["r0","r1","r2","r3"];c.putPushRegs(p),c.putCallAddressWithArguments(fe.replacedMethods.isReplacement,[r]),c.putCmpRegImm("r0",0),c.putPopRegs(p);let f=[189,236,16,10];c.putBytes(f),c.putBCondLabel("ne","runtime_or_replacement_method"),c.putBLabel("regular_method"),l.readOne();let u=l.input.address.equals(o.whenRegularMethod);for(c.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne();s<10;){let _=l.readOne();if(_===0){s=10;break}s=_}l.writeAll(),c.putBranchAddress(t.add(s+1)),c.putLabel(u?"runtime_or_replacement_method":"regular_method"),c.putBranchAddress(o.whenTrue),c.flush()}),ro.push(new An(t,s,i)),Memory.patchCode(t,s,a=>{let c=new ThumbWriter(a,{pc:t});c.putLdrRegAddress("pc",i.or(1)),c.flush()})}function Op({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,a=>{let c=new Arm64Writer(a,{pc:s}),l=new Arm64Relocator(t,c);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),c.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)c.putPushRegReg(d[_],d[_+1]);c.putCallAddressWithArguments(fe.replacedMethods.isReplacement,[r]),c.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)c.putPopRegReg(d[_],d[_+1]);c.putBCondLabel("ne","runtime_or_replacement_method"),c.putBLabel("regular_method"),l.readOne();let f=l.input,u=f.address.equals(i.whenRegularMethod);c.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne(),c.putBranchAddress(f.next),c.putLabel(u?"runtime_or_replacement_method":"regular_method"),c.putBranchAddress(i.whenTrue),c.flush()}),ro.push(new An(t,e,s)),Memory.patchCode(t,e,a=>{let c=new Arm64Writer(a,{pc:t});c.putLdrRegAddress(o,s),c.putBrReg(o),c.flush()})}function Pp(t){return new Ss(t)}function jp(t){return fe.replacedMethods.translate(t)}function lo(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Ht===null&&(Ht=Fp(t,r)),Ht.backtrace(r,n)}function Fp(t,e){let n=Z(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:fe.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],ne),s=new NativeFunction(o._destroy,"void",["pointer"],ne),a={exceptions:"propagate",scheduling:"exclusive"},c=new NativeFunction(o._get_id,"pointer",["pointer"],a),l=new NativeFunction(o._get_frames,"pointer",["pointer"],a),d=xs(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new qr(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>c(f).readUtf8String(),o.getFrames=f=>JSON.parse(l(f).readUtf8String()),o}var qr=class{constructor(e){this.handle=e}get id(){return Ht.getId(this.handle)}get frames(){return Ht.getFrames(this.handle)}};function uo(){Cn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Cn.clear();for(let t of Ts.splice(0))t.deactivate();for(let t of ro.splice(0))t.revert()}function po(t){return Is(t,"art::jni::JniIdManager::DecodeMethodId")}function hs(t){return Is(t,"art::jni::JniIdManager::DecodeFieldId")}function Is(t,e){let n=Z(),r=vs(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==lu){let c=s.add(o).readPointer();return n[e](c,t)}}return t}var Dp={ia32:$p,x64:Vp,arm:Up,arm64:Bp};function $p(t,e,n,r,o){let i=Nt(o).offset,s=Te(o).offset,a;return Memory.patchCode(t,128,c=>{let l=new X86Writer(c,{pc:t}),d=new X86Relocator(e,l),p=[15,174,4,36],f=[15,174,12,36];l.putPushax(),l.putMovRegReg("ebp","esp"),l.putAndRegU32("esp",4294967280),l.putSubRegImm("esp",512),l.putBytes(p),l.putMovRegFsU32Ptr("ebx",i.self),l.putCallAddressWithAlignedArguments(fe.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),l.putTestRegReg("eax","eax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("ebp",7*4,"eax"),l.putLabel("restore_registers"),l.putBytes(f),l.putMovRegReg("esp","ebp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do a=d.readOne();while(a<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(a)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("eax",s.quickCode),l.flush()}),a}function Vp(t,e,n,r,o){let i=Nt(o).offset,s=Te(o).offset,a;return Memory.patchCode(t,256,c=>{let l=new X86Writer(c,{pc:t}),d=new X86Relocator(e,l),p=[15,174,4,36],f=[15,174,12,36];l.putPushax(),l.putMovRegReg("rbp","rsp"),l.putAndRegU32("rsp",4294967280),l.putSubRegImm("rsp",512),l.putBytes(p),l.putMovRegGsU32Ptr("rbx",i.self),l.putCallAddressWithAlignedArguments(fe.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),l.putTestRegReg("rax","rax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("rbp",8*8,"rax"),l.putLabel("restore_registers"),l.putBytes(f),l.putMovRegReg("rsp","rbp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do a=d.readOne();while(a<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(a)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("rdi",s.quickCode),l.flush()}),a}function Up(t,e,n,r,o){let i=Te(o).offset,s=e.and(to),a;return Memory.patchCode(t,128,c=>{let l=new ThumbWriter(c,{pc:t}),d=new ThumbRelocator(s,l),p=[45,237,16,10],f=[189,236,16,10];l.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),l.putBytes(p),l.putSubRegRegImm("sp","sp",8),l.putStrRegRegOffset("r0","sp",0),l.putCallAddressWithArguments(fe.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),l.putCmpRegImm("r0",0),l.putBCondLabel("eq","restore_registers"),l.putStrRegRegOffset("r0","sp",0),l.putLabel("restore_registers"),l.putLdrRegRegOffset("r0","sp",0),l.putAddRegRegImm("sp","sp",8),l.putBytes(f),l.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),l.putBCondLabel("ne","invoke_replacement");do a=d.readOne();while(a<n&&!d.eoi);d.writeAll(),d.eoi||l.putLdrRegAddress("pc",e.add(a)),l.putLabel("invoke_replacement"),l.putLdrRegRegOffset("pc","r0",i.quickCode),l.flush()}),a}function Bp(t,e,n,{availableScratchRegs:r},o){let i=Te(o).offset,s;return Memory.patchCode(t,256,a=>{let c=new Arm64Writer(a,{pc:t}),l=new Arm64Relocator(e,c);c.putPushRegReg("d0","d1"),c.putPushRegReg("d2","d3"),c.putPushRegReg("d4","d5"),c.putPushRegReg("d6","d7"),c.putPushRegReg("x1","x2"),c.putPushRegReg("x3","x4"),c.putPushRegReg("x5","x6"),c.putPushRegReg("x7","x20"),c.putPushRegReg("x21","x22"),c.putPushRegReg("x23","x24"),c.putPushRegReg("x25","x26"),c.putPushRegReg("x27","x28"),c.putPushRegReg("x29","lr"),c.putSubRegRegImm("sp","sp",16),c.putStrRegRegOffset("x0","sp",0),c.putCallAddressWithArguments(fe.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),c.putCmpRegReg("x0","xzr"),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("x0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("x0","sp",0),c.putAddRegRegImm("sp","sp",16),c.putPopRegReg("x29","lr"),c.putPopRegReg("x27","x28"),c.putPopRegReg("x25","x26"),c.putPopRegReg("x23","x24"),c.putPopRegReg("x21","x22"),c.putPopRegReg("x7","x20"),c.putPopRegReg("x5","x6"),c.putPopRegReg("x3","x4"),c.putPopRegReg("x1","x2"),c.putPopRegReg("d6","d7"),c.putPopRegReg("d4","d5"),c.putPopRegReg("d2","d3"),c.putPopRegReg("d0","d1"),c.putBCondLabel("ne","invoke_replacement");do s=l.readOne();while(s<n&&!l.eoi);if(l.writeAll(),!l.eoi){let d=Array.from(r)[0];c.putLdrRegAddress(d,e.add(s)),c.putBrReg(d)}c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("x16","x0",i.quickCode),c.putBrReg("x16"),c.flush()}),s}var zp={ia32:_s,x64:_s,arm:Gp,arm64:Jp};function _s(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function Gp(t,e,n){let r=t.and(to);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Jp(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Hp={ia32:5,x64:16,arm:8,arm64:16},Ln=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(to):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Kr[Process.arch],o=vp[Process.arch],{quickCodeAddress:i}=this,s=new r(i),a=new o(i,s),c;if(Process.arch==="arm64"){let l=new Set(["x16","x17"]);do{let d=a.readOne(),p=new Set(l),{read:f,written:u}=a.input.regsAccessed;for(let _ of[f,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,p.delete(m)}if(p.size===0)break;c=d,l=p}while(c<e&&!a.eoi);n.availableScratchRegs=l}else do c=a.readOne();while(c<e&&!a.eoi);return c>=e}_allocateTrampoline(){Sn===null&&(Sn=yr(T===4?128:256));let e=Hp[Process.arch],n,r,o=1,i={};if(T===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=du):Process.arch==="arm64"&&(n=8,s=uu,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=Sn.allocateSlice(r,o),i}_destroyTrampoline(){Sn.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Dp[Process.arch],a=s(r,o,i,n,e);this.overwrittenPrologueLength=a,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,a);let c=zp[Process.arch];c(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Kr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Zp(t){let e=Z(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Yr=class{constructor(e){let n=po(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:a}=i;this.originalMethod=ms(this.methodId,o);let c=this.originalMethod.accessFlags;if((c&cu)!==0&&Wp()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*T).readPointer(),this.originalMethod=ms(this.hookedMethodId,o)}let{hookedMethodId:l}=this,d=qp(l,o);this.replacementMethodId=d,Tn(d,{jniCode:e,accessFlags:(c&~(ru|nu|rs)|In|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=bs|iu|rs;(c&In)===0&&(p|=ou),Tn(l,{accessFlags:(c&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(a!==null&&f.equals(a)&&Tn(l,{quickCode:i.artQuickToInterpreterBridge},o),!Zp(f)){let u=new Ln(f);u.activate(o),this.interceptor=u}fe.replacedMethods.set(l,d),wp(l,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Tn(n,this.originalMethod,e),fe.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function Wp(){return ce()<28}function ms(t,e){let r=Te(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let a=t.add(s),c=i==="accessFlags"?Kd:qd;return o[i]=c.call(a),o},{})}function Tn(t,e,n){let o=Te(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let a=t.add(s);(i==="accessFlags"?Yd:Qd).call(a,e[i])})}var Qr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Pr);let a=r.reduce((f,u)=>f+u.size,0);n&&a++;let c=(s.add(os).readU32()|In)>>>0,l=a,d=0,p=a;s.add(os).writeU32(c),s.add(gu).writeU16(l),s.add(yu).writeU16(d),s.add(bu).writeU16(p),s.add(vu).writeU32(Kp(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Pr)}resolveTarget(e,n,r,o){let i=r.handle.add(Es).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let a;n?a=s.add(_u).readPointer():a=s;let c=a.toString(16),l=Cn.get(c);if(l===void 0){let f=a.add(hu),u=a.add(fu),_=f.readPointer(),h=u.readS32(),m=h*T,y=Memory.alloc(2*m);Memory.copy(y,_,m),f.writePointer(y),l={classObject:a,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},Cn.set(c,l)}let d=this.methodId.toString(16),p=l.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,Pr);let f=l.shadowVtableCount++;l.shadowVtable.add(f*T).writePointer(p),p.add(mu).writeU16(f),l.vtableCountPtr.writeS32(l.shadowVtableCount),l.targetMethods.set(d,p)}return p}};function Kp(t){if(Process.arch!=="ia32")return is;let e=t.add(Eu).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return is;let n;switch(e[0]){case"V":n=wu;break;case"F":n=Su;break;case"D":n=Tu;break;case"J":n=Nu;break;case"Z":case"B":n=Au;break;case"C":n=xu;break;case"S":n=Cu;break;default:n=Iu;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Lu|r}function qp(t,e){let n=Z();if(ce()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Te(e).size)}function fo(t,e,n){Cs(t,e,Jr,n)}function ho(t,e){Cs(t,e,Gr)}function _o(t,e){let n=Z();if(ce()<26)throw new Error("This API is only available on Android >= 8.0");xe(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Cs(t,e,n,r){let o=Z();if(ce()<24)throw new Error("This API is only available on Android >= 7.0");xe(t,e,i=>{if(ce()<30){if(!o.isJdwpStarted()){let a=Yp(o);$u.push(a)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+T);switch(s.writeU32(n),n){case Gr:break;case Jr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let a=o["art::Instrumentation::EnableDeoptimization"];switch(a!==void 0&&(s.add(Ou().offset.deoptimizationEnabled).readU8()||a(s)),n){case Gr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Jr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Xr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=gs(),i=gs();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(a){let c=a[0];Memory.scanSync(c.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(a){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Yp(t){let e=new Xr;t["art::Dbg::SetJdwpAllowed"](1);let n=Qp();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Qp(){let t=ce()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Wt+2,a=Memory.alloc(s);return a.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Wt).writeU16(i),a}function gs(){$r===null&&($r=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if($r(ku,Ru,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Xp(t){let e=zu().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],a=0;return function(c,l,d){i(n,l);try{return o(r,a,d)}finally{s(n,l)}}}function ef(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var tf={ia32:ys,x64:ys,arm:nf,arm64:rf};function xs(t,e,n){let r=Z(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Rn).readPointer();let a,c=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");c!==null?a=c:a=o.add(pu).readPointer();let l=tf[Process.arch];if(l===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=Nt(t).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+T),u.add(h+2*T));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,v=>{d=l(v,y,i,a,f,u,n)}),d._code=y,d._callback=n,d}function ys(t,e,n,r,o,i,s){let a={},c=new Set,l=[n];for(;l.length>0;){let h=l.shift();if(Object.values(a).some(({begin:R,end:P})=>h.compare(R)>=0&&h.compare(P)<0))continue;let y=h.toString(),v={begin:h},C=null,L=!1;do{if(h.equals(r)){L=!0;break}let R=Instruction.parse(h);C=R;let P=a[R.address.toString()];if(P!==void 0){delete a[P.begin.toString()],a[y]=P,P.begin=v.begin,v=null;break}let O=null;switch(R.mnemonic){case"jmp":O=ptr(R.operands[0].value),L=!0;break;case"je":case"jg":case"jle":case"jne":case"js":O=ptr(R.operands[0].value);break;case"ret":L=!0;break}O!==null&&(c.add(O.toString()),l.push(O),l.sort((I,w)=>I.compare(w))),h=R.next}while(!L);v!==null&&(v.end=C.address.add(C.size),a[y]=v)}let d=Object.keys(a).map(h=>a[h]);d.sort((h,m)=>h.begin.compare(m.begin));let p=a[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,f),v;for(;(v=y.readOne())!==0;){let C=y.input,{mnemonic:L}=C,R=C.address.toString();c.has(R)&&f.putLabel(R);let P=!0;switch(L){case"jmp":f.putJmpNearLabel(we(C.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(L,we(C.operands[0]),"no-hint"),P=!1;break;case"mov":{let[O,I]=C.operands;if(O.type==="mem"&&I.type==="imm"){let w=O.value,N=w.disp;if(N===o&&I.value.valueOf()===0){if(_=w.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),T===4)f.putAndRegU32("esp",4294967280);else{let x=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(x,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",x)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,P=!1}else i.has(N)&&w.base===_&&(P=!1)}break}case"call":{let O=C.operands[0];O.type==="mem"&&O.value.disp===Rn&&(T===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,P=!1);break}}if(P?y.writeAll():y.skipOne(),v===m)break}y.dispose()}),f.dispose(),u||mo(),new NativeFunction(e,"void",["pointer"],ne)}function nf(t,e,n,r,o,i,s){let a={},c=new Set,l=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(a).some(({begin:N,end:x})=>y.compare(N)>=0&&y.compare(x)<0))continue;let C=y.and(l),L=C.toString(),R=y.and(1),P={begin:C},O=null,I=!1,w=0;do{if(y.equals(r)){I=!0;break}let N=Instruction.parse(y),{mnemonic:x}=N;O=N;let j=y.and(l).toString(),$=a[j];if($!==void 0){delete a[$.begin.toString()],a[L]=$,$.begin=P.begin,P=null;break}let U=w===0,D=null;switch(x){case"b":D=ptr(N.operands[0].value),I=U;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":D=ptr(N.operands[0].value);break;case"cbz":case"cbnz":D=ptr(N.operands[1].value);break;case"pop.w":U&&(I=N.operands.filter(z=>z.value==="pc").length===1);break}switch(x){case"it":w=1;break;case"itt":w=2;break;case"ittt":w=3;break;case"itttt":w=4;break;default:w>0&&w--;break}D!==null&&(c.add(D.toString()),d.push(D.or(R)),d.sort((z,ae)=>z.compare(ae))),y=N.next}while(!I);P!==null&&(P.end=O.address.add(O.size),a[L]=P)}let p=Object.keys(a).map(y=>a[y]);p.sort((y,v)=>y.begin.compare(v.begin));let f=a[n.and(l).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return p.forEach(y=>{let v=new ThumbRelocator(y.begin,u),C=y.begin,L=y.end,R=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let O=v.input;C=O.address,R=O.size;let{mnemonic:I}=O,w=C.toString();c.has(w)&&u.putLabel(w);let N=!0;switch(I){case"b":u.putBLabel(we(O.operands[0])),N=!1;break;case"beq.w":u.putBCondLabelWide("eq",we(O.operands[0])),N=!1;break;case"bne.w":u.putBCondLabelWide("ne",we(O.operands[0])),N=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(I.substr(1),we(O.operands[0])),N=!1;break;case"cbz":{let x=O.operands;u.putCbzRegLabel(x[0].value,we(x[1])),N=!1;break}case"cbnz":{let x=O.operands;u.putCbnzRegLabel(x[0].value,we(x[1])),N=!1;break}case"str":case"str.w":{let x=O.operands[1].value,S=x.disp;if(S===o){h=x.base;let j=h!=="r4"?"r4":"r5",$=["r0","r1","r2","r3",j,"r9","r12","lr"];u.putPushRegs($),u.putMrsRegReg(j,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",j),u.putPopRegs($),_=!0,N=!1}else i.has(S)&&x.base===h&&(N=!1);break}case"ldr":{let[x,S]=O.operands;if(S.type==="mem"){let j=S.value;j.base[0]==="r"&&j.disp===Rn&&(m=x.value)}break}case"blx":O.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,N=!1);break}N?v.writeAll():v.skipOne()}while(!C.add(R).equals(L));v.dispose()}),u.dispose(),_||mo(),new NativeFunction(e.or(1),"void",["pointer"],ne)}function rf(t,e,n,r,o,i,s){let a={},c=new Set,l=[n];for(;l.length>0;){let y=l.shift();if(Object.values(a).some(({begin:O,end:I})=>y.compare(O)>=0&&y.compare(I)<0))continue;let C=y.toString(),L={begin:y},R=null,P=!1;do{if(y.equals(r)){P=!0;break}let O;try{O=Instruction.parse(y)}catch(N){if(y.readU32()===0){P=!0;break}else throw N}R=O;let I=a[O.address.toString()];if(I!==void 0){delete a[I.begin.toString()],a[C]=I,I.begin=L.begin,L=null;break}let w=null;switch(O.mnemonic){case"b":w=ptr(O.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":w=ptr(O.operands[0].value);break;case"cbz":case"cbnz":w=ptr(O.operands[1].value);break;case"tbz":case"tbnz":w=ptr(O.operands[2].value);break;case"ret":P=!0;break}w!==null&&(c.add(w.toString()),l.push(w),l.sort((N,x)=>N.compare(x))),y=O.next}while(!P);L!==null&&(L.end=R.address.add(R.size),a[C]=L)}let d=Object.keys(a).map(y=>a[y]);d.sort((y,v)=>y.begin.compare(v.begin));let p=a[n.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let v=y.end.sub(y.begin).toInt32(),C=new Arm64Relocator(y.begin,f),L;for(;(L=C.readOne())!==0;){let R=C.input,{mnemonic:P}=R,O=R.address.toString();c.has(O)&&f.putLabel(O);let I=!0;switch(P){case"b":f.putBLabel(we(R.operands[0])),I=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(P.substr(2),we(R.operands[0])),I=!1;break;case"cbz":{let w=R.operands;f.putCbzRegLabel(w[0].value,we(w[1])),I=!1;break}case"cbnz":{let w=R.operands;f.putCbnzRegLabel(w[0].value,we(w[1])),I=!1;break}case"tbz":{let w=R.operands;f.putTbzRegImmLabel(w[0].value,w[1].value.valueOf(),we(w[2])),I=!1;break}case"tbnz":{let w=R.operands;f.putTbnzRegImmLabel(w[0].value,w[1].value.valueOf(),we(w[2])),I=!1;break}case"str":{let w=R.operands,N=w[0].value,x=w[1].value,S=x.disp;N==="xzr"&&S===o?(h=x.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,I=!1):i.has(S)&&x.base===h&&(I=!1);break}case"ldr":{let w=R.operands,N=w[1].value;N.base[0]==="x"&&N.disp===Rn&&(m=w[0].value);break}case"blr":R.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,I=!1);break}if(I?C.writeAll():C.skipOne(),L===v)break}C.dispose()}),f.dispose(),_||mo(),new NativeFunction(e,"void",["pointer"],ne)}function mo(){throw new Error("Unable to parse ART internals; please file a bug")}function of(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,fe.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function we(t){return ptr(t.value).toString()}function sf(t,e){return new NativeFunction(t,"pointer",e,ne)}function af(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),ne);return function(){let r=Memory.alloc(T);return n(r,...arguments),r.readPointer()}}function Nn(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=Tt(64,s=>{let a=1+e.length,c=a*4;s.putSubRegImm("esp",c);for(let l=0;l!==a;l++){let d=l*4;s.putMovRegRegOffsetPtr("eax","esp",c+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",c-4),s.putRet()}):r=Tt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((a,c)=>{s.putMovRegReg("x"+c,"x"+(c+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),ne),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),ne);return r.impl=t,r}}}var Mn=class{constructor(){this.handle=Memory.alloc(Wt)}dispose(){let[e,n]=this._getData();n||Z().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*T).readPointer(),n]}},eo=class{$delete(){this.dispose(),Z().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(T),this._storage=e.add(2*T),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Z().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Kt=class t extends eo{static $new(){let e=new t(Z().$new(Mu));return e.init(),e}constructor(e){super(e,T)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(T);return e}},cf=0,As=T,Ls=As+4,lf=-1,kn=class t{$delete(){this.dispose(),Z().$delete(this)}constructor(e){this.handle=e,this._link=e.add(cf),this._numberOfReferences=e.add(As)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Ms=ff(Ls),ks=Ms+T,df=ks+T,qt=class t extends kn{static $new(e,n){let r=new t(Z().$new(df));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Ms),this._currentScope=e.add(ks);let o=(64-T-4-4)/4;this._scopeLayout=Zt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(Nt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),lf),this.self=e,this.currentScope=Zt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Zt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Zt=class t extends kn{static $new(e){let n=new t(Z().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=Ls,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},uf={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,a=s+4,c=a+4;return Memory.patchCode(r,c,function(l){i.forEach((d,p)=>{l.add(p*2).writeU16(d)}),l.add(s).writeS32(t),l.add(a).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,a=s+4,c=a+8;return Memory.patchCode(r,c,function(l){i.forEach((d,p)=>{l.add(p*4).writeU32(d)}),l.add(s).writeS32(t),l.add(a).writePointer(o)}),r}};function go(t,e){return(uf[Process.arch]||pf)(t,e)}function pf(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function ff(t){let e=t%T;return e!==0?t+T-e:t}var hf=4,{pointerSize:J}=Process,_f=256,mf=65536,gf=131072,yf=33554432,bf=67108864,Ef=134217728,it={exceptions:"propagate"},js=ye(Rf),vf=ye(Pf),wf=ye(Lf),yo=null,bo=!1,Fn=new Map,Qt=new Map;function je(){return yo===null&&(yo=Sf()),yo}function Sf(){let t=Process.enumerateModules().filter(c=>/jvm.(dll|dylib|so)$/.test(c.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(c){this.vtableRedefineClasses=c},"VM_RedefineClasses::doit":function(c){this.redefineClassesDoIt=c},"VM_RedefineClasses::doit_prologue":function(c){this.redefineClassesDoItPrologue=c},"VM_RedefineClasses::doit_epilogue":function(c){this.redefineClassesDoItEpilogue=c},"VM_RedefineClasses::allow_nested_vm_operations":function(c){this.redefineClassesAllow=c},"NMethodSweeper::_traversals":function(c){this.traversals=c},"NMethodSweeper::_should_sweep":function(c){this.shouldSweep=c}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(c){let l=new NativeFunction(c,"void",["pointer"],it);this["Method::clear_code"]=function(d){l(d)}},_ZN6Method10clear_codeEb:function(c){let l=new NativeFunction(c,"void",["pointer","int"],it),d=0;this["Method::clear_code"]=function(p){l(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(c){let l=new NativeFunction(c,"void",["pointer","pointer"],it);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){l(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(c){let l=new NativeFunction(c,"void",["pointer","pointer","pointer"],it);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){l(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(c){this.redefineClass=c},_ZN18VM_RedefineClasses10_the_classE:function(c){this.redefineClass=c},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(c){this.doKlass=c},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(c){this.doKlass=c},_ZTV18VM_RedefineClasses:function(c){this.vtableRedefineClasses=c},_ZN18VM_RedefineClasses4doitEv:function(c){this.redefineClassesDoIt=c},_ZN18VM_RedefineClasses13doit_prologueEv:function(c){this.redefineClassesDoItPrologue=c},_ZN18VM_RedefineClasses13doit_epilogueEv:function(c){this.redefineClassesDoItEpilogue=c},_ZN18VM_RedefineClassesD0Ev:function(c){this.redefineClassesDispose0=c},_ZN18VM_RedefineClassesD1Ev:function(c){this.redefineClassesDispose1=c},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(c){this.redefineClassesAllow=c},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(c){this.redefineClassesOnError=c},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(c){this.createNewDefaultVtableIndices=c},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(c){this.createNewDefaultVtableIndices=c},_ZN19Abstract_VM_Version19jre_release_versionEv:function(c){let d=new NativeFunction(c,"pointer",[],it)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(c){this.traversals=c},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(c){this.fractions=c},_ZN14NMethodSweeper13_should_sweepE:function(c){this.shouldSweep=c}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(c){let l=c.module,d=c.functions||{},p=c.variables||{},f=new Set(c.optionals||[]),u=l.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=l.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],it)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let m=_[h];m!==void 0?p[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(J),s=Memory.alloc(hf);if(be("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let a=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[c,[l,d,p]]of Object.entries(a)){let f=Module.findGlobalExportByName(l);if(f===null&&(f=DebugSymbol.fromName(l).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${l}'`);n[c]=new NativeFunction(f,d,p,it)}return n.jvmti=Tf(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=If(n)),n}function Tf(t){let e=new Pe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(yn.v1_0);if(r===null)throw new Error("JVMTI not available");n=new ze(r,e);let o=Memory.alloc(8);o.writeU64(bn.canTagObjects);let i=n.addCapabilities(o);be("getEnvJvmti::AddCapabilities",i)}),n}var Nf={x64:Cf};function If(t){let e=null,n=Nf[Process.arch];if(n!==void 0){let o=new Pe(t).perform(i=>i.handle.readPointer().add(6*J).readPointer());e=Ge(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Cf(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function Fs(t,e){}var Eo=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,a=Qt.get(s);a!==void 0&&(Qt.delete(s),this.method=a.method,this.originalMethod=a.originalMethod,this.newMethod=a.newMethod,this.resolved=a.resolved),this.impl=e,Fn.set(s,this),Rs(o)}revert(e){let{key:n}=this;Fn.delete(n),Qt.set(n,this),Rs(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:a}=this;if(i!==null)return i;if(s===null)return a;s.oldMethod.vtableIndexPtr.writeS32(-2);let l=Memory.alloc(J);return l.writePointer(this.method),this.resolved=l,l}};function Rs(t){bo||(bo=!0,Script.nextTick(xf,t))}function xf(t){let e=new Map(Fn),n=new Map(Qt);Fn.clear(),Qt.clear(),bo=!1,t.perform(r=>{let o=je(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Ds(()=>{e.forEach(a=>{let{method:c,originalMethod:l,impl:d,methodId:p,newMethod:f}=a;l===null?(a.originalMethod=Vs(c),a.newMethod=Mf(c,d,i),Os(a.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(a=>{let{originalMethod:c,methodId:l,newMethod:d}=a;if(c!==null){kf(c);let p=c.oldMethod;p.oldMethod=d,Os(p,l,i),s=!0}})}),s&&Af(r.handle)})}function Af(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:a}=je();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let c=r.readS64(),l=c+2;for(;l>c;)e.writeS32(1),a(t,NULL,50),i()||Ds(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),c=r.readS64()}}function Ds(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:a,epilogueOffset:c}=wf(),l=Memory.dup(o,i),d=Memory.alloc(J*25);d.writePointer(l);let p=new NativeCallback(t,"void",["pointer"]);l.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),l.add(a).writePointer(f));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),l.add(c).writePointer(u)),r(d)}function Lf(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:a,"VMThread::execute":c}=je(),l=t.add(2*J),d=15*J,p=Memory.dup(l,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=J){let y=p.add(m),v=y.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||a!==void 0&&v.equals(a)?y.writePointer(f):v.equals(e)?u=m:v.equals(n)?(_=m,y.writePointer(i)):v.equals(r)&&(h=m,y.writePointer(f))}return{execute:c,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function $s(t){return new Eo(t)}function Os(t,e,n){let{method:r,oldMethod:o}=t,i=je();t.methodsArray.add(t.methodIndex*J).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*J).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|mf|gf)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let a=i["VM_RedefineClasses::mark_dependent_code"],c=i["VM_RedefineClasses::flush_dependent_code"];a!==void 0?(a(NULL,t.instanceKlass),c()):c(NULL,t.instanceKlass,n);let l=Memory.alloc(1);l.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,l);let d=Memory.alloc(3*J),p=Memory.alloc(J);p.writePointer(i.doKlass),d.writePointer(p),d.add(J).writePointer(n),d.add(2*J).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(l);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,l)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Mf(t,e,n){let r=je(),o=Vs(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|_f|yf|bf|Ef)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*J);s.writePointer(o.method),s.add(J).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Vs(t){let e=js(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*J,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Ps(i,o,r),a=Ps(t,n,r);return s.oldMethod=a,s}function Ps(t,e,n){let r=je(),o=js(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),a=t.add(o.method.methodCountersOffset),c=t.add(o.method.accessFlagsOffset),l=c.readU32(),d=o.getAdapterPointer(t,e),p=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),y=vf(),v=h.add(y.methodsOffset).readPointer(),C=v.readS32(),L=v.add(J),R=e.add(o.constMethod.methodIdnumOffset).readU16(),P=t.add(o.method.vtableIndexOffset),O=P.readS32(),I=h.add(y.vtableOffset),w=h.add(y.oopMapCacheOffset).readPointer(),N=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:a,stackmapPtr:_,instanceKlass:h,methodsArray:L,methodsCount:C,methodIndex:R,vtableIndex:O,vtableIndexPtr:P,vtable:I,accessFlags:l,accessFlagsPtr:c,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:N,cache:m,oopMapCache:w}}function kf(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Rf(){let t=je(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*J,i=J,s=2*J,a=3*J,c=4*J,l=n==="method:early"?J:0,d=c+l,p=d+4,f=p+4+8,u=f+J,_=l!==0?c:u,h=o-2*J,m=o-J,y=8,v=y+J,C=v+J,L=n==="const-method"?J:0,R=C+L,P=R+14,O=2*J,I=3*J;return{getAdapterPointer:L!==0?function(N,x){return x.add(C)}:function(N,x){return N.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:a,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:v,sizeOffset:R,methodIdnumOffset:P},constantPool:{cacheOffset:O,instanceKlassOffset:I}}}var Of={x64:jf};function Pf(){let{version:t,createNewDefaultVtableIndices:e}=je(),n=Of[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Ge(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*J,s=r-17*J,a=r-o*J;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:a}}function jf(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Us=Z;try{Yt()}catch{Us=je}var Xt=Us;var Ff=`#include <json-glib/json-glib.h>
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
`,Df=/(.+)!([^/]+)\/?([isu]+)?/,Ae=null,zs=null,st=class t{static build(e,n){return Bs(n),zs(e,n,r=>new t(Ae.new(e,r,n)))}static enumerateMethods(e,n,r){Bs(r);let o=e.match(Df);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),a=!1,c=!1,l=!1,d=o[3];d!==void 0&&(a=d.indexOf("s")!==-1,c=d.indexOf("i")!==-1,l=d.indexOf("u")!==-1);let p;if(n.jvmti!==null){let f=Ae.enumerateMethodsJvm(i,s,It(a),It(c),It(l),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ae.dealloc(f)}}else xe(r.vm,r,f=>{let u=Ae.enumerateMethodsArt(i,s,It(a),It(c),It(l));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;p=JSON.parse(u.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,f,ptr(y)):null,m})}finally{Ae.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return Ae.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ae.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ae.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ae.dealloc(e)}}};function Bs(t){Ae===null&&(Ae=$f(t),zs=Vf(Ae,t.vm))}function $f(t){let e=Xt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,a=10*4+5*r,c=o+i+s+a,d=Memory.alloc(c),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=f;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(O=>{y=y.writePointer(O).add(r)});let v=f.add(s),{vm:C}=t;if(e.flavor==="art"){let O;if(n!==null)O=[0,0,0,0];else{let x=oo(C).offset;O=[x.ifields,x.methods,x.sfields,x.copiedMethodsOffset]}let I=Te(C),w=On(C),N=v;[1,...O,I.size,I.offset.accessFlags,w.size,w.offset.accessFlags,4294967295].forEach(x=>{N=N.writeUInt(x).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((x,S)=>{x===void 0&&(x=NULL),N=N.writePointer(x).add(r)})}let L=new CModule(Ff,{lock:d,models:p,java_api:f,art_api:v}),R={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:L,new:new NativeFunction(L.model_new,"pointer",["pointer","pointer","pointer"],R),has:new NativeFunction(L.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(L.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(L.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(L.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],R),enumerateMethodsJvm:new NativeFunction(L.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],R),dealloc:new NativeFunction(L.dealloc,"void",["pointer"],P)}}function Vf(t,e){let n=Xt();if(n.flavor!=="art")return Uf;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let a;return xe(e,i,c=>{let l=r(e,c,o);a=s(l)}),a}}function Uf(t,e,n){return n(NULL)}function It(t){return t?1:0}var en=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,a=o.get(s);o.delete(s),this.destroy(a,r)}o.set(e,n)}};var tn=1,So=256,Gs=65536,Bf=305419896,Js=32,Hs=12,Zs=8,Ws=8,Ks=4,qs=4,Ys=12,zf=0,Gf=1,Jf=2,Hf=3,Zf=4,Wf=5,Kf=6,qf=4096,Yf=4097,Qf=4099,Xf=8192,eh=8193,th=8194,nh=8195,rh=8196,oh=8198,ih=24,sh=28,ah=2,ch=24,Qs=g.from([3,0,7,14,0]),vo="Ldalvik/annotation/Throws;",lh=g.from([0]);function dh(t){let e=new To,n=Object.assign({},t);return e.addClass(n),e.build()}var To=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=fh(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:a,annotationDirectories:c,annotationSets:l,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,m=12,y=20,v=112;u+=v;let C=u,L=f.length*qs;u+=L;let R=u,P=p.length*Ks;u+=P;let O=u,I=s.length*Hs;u+=I;let w=u,N=o.length*Zs;u+=N;let x=u,S=i.length*Ws;u+=S;let j=u,$=n.length*Js;u+=$;let U=u,D=l.map(M=>{let F=u;return M.offset=F,u+=4+M.items.length*4,F}),z=n.reduce((M,F)=>(F.classData.constructorMethods.forEach(Q=>{let[,te,X]=Q;(te&So)===0&&X>=0&&(Q.push(u),M.push({offset:u,superConstructor:X}),u+=ch)}),M),[]);c.forEach(M=>{M.offset=u,u+=16+M.methods.length*8});let ae=r.map(M=>{u=wo(u,4);let F=u;return M.offset=F,u+=4+2*M.types.length,F}),ue=a.map(M=>{u=wo(u,4);let F=u;return M.offset=F,u+=4+2*M.types.length,F}),me=[],ie=f.map(M=>{let F=u,G=g.from(Ne(M.length)),Q=g.from(M,"utf8"),te=g.concat([G,Q,lh]);return me.push(te),u+=te.length,F}),he=z.map(M=>{let F=u;return u+=Qs.length,F}),se=d.map(M=>{let F=ph(M);return M.offset=u,u+=F.length,F}),pe=n.map((M,F)=>{M.classData.offset=u;let G=uh(M);return u+=G.length,G}),Re=0,$t=0;u=wo(u,4);let q=u,Se=r.length+a.length,Ue=4+(o.length>0?1:0)+2+l.length+z.length+c.length+(Se>0?1:0)+1+he.length+d.length+n.length+1,tt=4+Ue*Ys;u+=tt;let Ze=u-U,Et=u,A=g.alloc(Et);A.write(`dex
035`),A.writeUInt32LE(Et,32),A.writeUInt32LE(v,36),A.writeUInt32LE(Bf,40),A.writeUInt32LE(Re,44),A.writeUInt32LE($t,48),A.writeUInt32LE(q,52),A.writeUInt32LE(f.length,56),A.writeUInt32LE(C,60),A.writeUInt32LE(p.length,64),A.writeUInt32LE(R,68),A.writeUInt32LE(s.length,72),A.writeUInt32LE(O,76),A.writeUInt32LE(o.length,80),A.writeUInt32LE(o.length>0?w:0,84),A.writeUInt32LE(i.length,88),A.writeUInt32LE(x,92),A.writeUInt32LE(n.length,96),A.writeUInt32LE(j,100),A.writeUInt32LE(Ze,104),A.writeUInt32LE(U,108),ie.forEach((M,F)=>{A.writeUInt32LE(M,C+F*qs)}),p.forEach((M,F)=>{A.writeUInt32LE(M,R+F*Ks)}),s.forEach((M,F)=>{let[G,Q,te]=M,X=O+F*Hs;A.writeUInt32LE(G,X),A.writeUInt32LE(Q,X+4),A.writeUInt32LE(te!==null?te.offset:0,X+8)}),o.forEach((M,F)=>{let[G,Q,te]=M,X=w+F*Zs;A.writeUInt16LE(G,X),A.writeUInt16LE(Q,X+2),A.writeUInt32LE(te,X+4)}),i.forEach((M,F)=>{let[G,Q,te]=M,X=x+F*Ws;A.writeUInt16LE(G,X),A.writeUInt16LE(Q,X+2),A.writeUInt32LE(te,X+4)}),n.forEach((M,F)=>{let{interfaces:G,annotationsDirectory:Q}=M,te=G!==null?G.offset:0,X=Q!==null?Q.offset:0,Vt=0,Ie=j+F*Js;A.writeUInt32LE(M.index,Ie),A.writeUInt32LE(M.accessFlags,Ie+4),A.writeUInt32LE(M.superClassIndex,Ie+8),A.writeUInt32LE(te,Ie+12),A.writeUInt32LE(M.sourceFileIndex,Ie+16),A.writeUInt32LE(X,Ie+20),A.writeUInt32LE(M.classData.offset,Ie+24),A.writeUInt32LE(Vt,Ie+28)}),l.forEach((M,F)=>{let{items:G}=M,Q=D[F];A.writeUInt32LE(G.length,Q),G.forEach((te,X)=>{A.writeUInt32LE(te.offset,Q+4+X*4)})}),z.forEach((M,F)=>{let{offset:G,superConstructor:Q}=M,te=1,X=1,Vt=1,Ie=0,mn=4;A.writeUInt16LE(te,G),A.writeUInt16LE(X,G+2),A.writeUInt16LE(Vt,G+4),A.writeUInt16LE(Ie,G+6),A.writeUInt32LE(he[F],G+8),A.writeUInt32LE(mn,G+12),A.writeUInt16LE(4208,G+16),A.writeUInt16LE(Q,G+18),A.writeUInt16LE(0,G+20),A.writeUInt16LE(14,G+22)}),c.forEach(M=>{let F=M.offset,G=0,Q=0,te=M.methods.length,X=0;A.writeUInt32LE(G,F),A.writeUInt32LE(Q,F+4),A.writeUInt32LE(te,F+8),A.writeUInt32LE(X,F+12),M.methods.forEach((Vt,Ie)=>{let mn=F+16+Ie*8,[Uc,Bc]=Vt;A.writeUInt32LE(Uc,mn),A.writeUInt32LE(Bc.offset,mn+4)})}),r.forEach((M,F)=>{let G=ae[F];A.writeUInt32LE(M.types.length,G),M.types.forEach((Q,te)=>{A.writeUInt16LE(Q,G+4+te*2)})}),a.forEach((M,F)=>{let G=ue[F];A.writeUInt32LE(M.types.length,G),M.types.forEach((Q,te)=>{A.writeUInt16LE(Q,G+4+te*2)})}),me.forEach((M,F)=>{M.copy(A,ie[F])}),he.forEach(M=>{Qs.copy(A,M)}),se.forEach((M,F)=>{M.copy(A,d[F].offset)}),pe.forEach((M,F)=>{M.copy(A,n[F].classData.offset)}),A.writeUInt32LE(Ue,q);let ge=[[zf,1,_],[Gf,f.length,C],[Jf,p.length,R],[Hf,s.length,O]];o.length>0&&ge.push([Zf,o.length,w]),ge.push([Wf,i.length,x]),ge.push([Kf,n.length,j]),l.forEach((M,F)=>{ge.push([Qf,M.items.length,D[F]])}),z.forEach(M=>{ge.push([eh,1,M.offset])}),c.forEach(M=>{ge.push([oh,1,M.offset])}),Se>0&&ge.push([Yf,Se,ae.concat(ue)[0]]),ge.push([th,f.length,ie[0]]),he.forEach(M=>{ge.push([nh,1,M])}),d.forEach(M=>{ge.push([rh,1,M.offset])}),n.forEach(M=>{ge.push([Xf,1,M.classData.offset])}),ge.push([qf,1,q]),ge.forEach((M,F)=>{let[G,Q,te]=M,X=q+4+F*Ys;A.writeUInt16LE(G,X),A.writeUInt32LE(Q,X+4),A.writeUInt32LE(te,X+8)});let ji=new Checksum("sha1");return ji.update(A.slice(m+y)),g.from(ji.getDigest()).copy(A,m),A.writeUInt32LE(bh(A,m),h),A}};function uh(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Ne(e.length)).concat(Ne(n.length)).concat(Ne(r.length)).concat(e.reduce((i,[s,a])=>i.concat(Ne(s)).concat(Ne(a)),[])).concat(n.reduce((i,[s,a,,c])=>i.concat(Ne(s)).concat(Ne(a)).concat(Ne(c||0)),[])).concat(r.reduce((i,[s,a])=>i.concat(Ne(s)).concat(Ne(a)).concat([0]),[])))}function ph(t){let{thrownTypes:e}=t;return g.from([ah].concat(Ne(t.type)).concat([1]).concat(Ne(t.value)).concat([sh,e.length]).concat(e.reduce((n,r)=>(n.push(ih,r),n),[])))}function fh(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},a=new Set,c=new Set;t.forEach(S=>{let{name:j,superClass:$,sourceFileName:U}=S;e.add("this"),e.add(j),n.add(j),e.add($),n.add($),e.add(U),S.interfaces.forEach(D=>{e.add(D),n.add(D)}),S.fields.forEach(D=>{let[z,ae]=D;e.add(z),e.add(ae),n.add(ae),o.push([S.name,ae,z])}),S.methods.some(([D])=>D==="<init>")||(S.methods.unshift(["<init>","V",[]]),a.add(j)),S.methods.forEach(D=>{let[z,ae,ue,me=[],ie]=D;e.add(z);let he=l(ae,ue),se=null;if(me.length>0){let pe=me.slice();pe.sort(),se=pe.join("|");let Re=s[se];Re===void 0&&(Re={id:se,types:pe},s[se]=Re),e.add(vo),n.add(vo),me.forEach($t=>{e.add($t),n.add($t)}),e.add("value")}if(i.push([S.name,he,z,se,ie]),z==="<init>"){c.add(j+"|"+he);let pe=$+"|"+he;a.has(j)&&!c.has(pe)&&(i.push([$,he,z,null,0]),c.add(pe))}})});function l(S,j){let $=[S].concat(j),U=$.join("|");if(r[U]!==void 0)return U;e.add(S),n.add(S),j.forEach(z=>{e.add(z),n.add(z)});let D=$.map(yh).join("");return e.add(D),r[U]=[U,D,S,j],U}let d=Array.from(e);d.sort();let p=d.reduce((S,j,$)=>(S[j]=$,S),{}),f=Array.from(n).map(S=>p[S]);f.sort(Xs);let u=f.reduce((S,j,$)=>(S[d[j]]=$,S),{}),_=Object.keys(r).map(S=>r[S]);_.sort(_h);let h={},m=_.map(S=>{let[,j,$,U]=S,D;if(U.length>0){let z=U.join("|");D=h[z],D===void 0&&(D={types:U.map(ae=>u[ae]),offset:-1},h[z]=D)}else D=null;return[p[j],u[$],D]}),y=_.reduce((S,j,$)=>{let[U]=j;return S[U]=$,S},{}),v=Object.keys(h).map(S=>h[S]),C=o.map(S=>{let[j,$,U]=S;return[u[j],u[$],p[U]]});C.sort(mh);let L=i.map(S=>{let[j,$,U,D,z]=S;return[u[j],y[$],p[U],D,z]});L.sort(gh);let R=Object.keys(s).map(S=>s[S]).map(S=>({id:S.id,type:u[vo],value:p.value,thrownTypes:S.types.map(j=>u[j]),offset:-1})),P=R.map(S=>({id:S.id,items:[S],offset:-1})),O=P.reduce((S,j,$)=>(S[j.id]=$,S),{}),I={},w=[],N=t.map(S=>{let j=u[S.name],$=tn,U=u[S.superClass],D,z=S.interfaces.map(q=>u[q]);if(z.length>0){z.sort(Xs);let q=z.join("|");D=I[q],D===void 0&&(D={types:z,offset:-1},I[q]=D)}else D=null;let ae=p[S.sourceFileName],ue=L.reduce((q,Se,Ue)=>{let[tt,Ze,Et,A,ge]=Se;return tt===j&&q.push([Ue,Et,A,Ze,ge]),q},[]),me=null,ie=ue.filter(([,,q])=>q!==null).map(([q,,Se])=>[q,P[O[Se]]]);ie.length>0&&(me={methods:ie,offset:-1},w.push(me));let he=C.reduce((q,Se,Ue)=>{let[tt]=Se;return tt===j&&q.push([Ue>0?1:0,tn]),q},[]),se=p["<init>"],pe=ue.filter(([,q])=>q===se).map(([q,,,Se])=>{if(a.has(S.name)){let Ue=-1,tt=L.length;for(let Ze=0;Ze!==tt;Ze++){let[Et,A,ge]=L[Ze];if(Et===U&&ge===se&&A===Se){Ue=Ze;break}}return[q,tn|Gs,Ue]}else return[q,tn|Gs|So,-1]}),Re=hh(ue.filter(([,q])=>q!==se).map(([q,,,,Se])=>[q,Se|tn|So]));return{index:j,accessFlags:$,superClassIndex:U,interfaces:D,sourceFileIndex:ae,annotationsDirectory:me,classData:{instanceFields:he,constructorMethods:pe,virtualMethods:Re,offset:-1}}}),x=Object.keys(I).map(S=>I[S]);return{classes:N,interfaces:x,fields:C,methods:L,protos:m,parameters:v,annotationDirectories:w,annotationSets:P,throwsAnnotations:R,types:f,strings:d}}function hh(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Xs(t,e){return t-e}function _h(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),a=i.join("|");return s<a?-1:s>a?1:0}function mh(t,e){let[n,r,o]=t,[i,s,a]=e;return n!==i?n-i:o!==a?o-a:r-s}function gh(t,e){let[n,r,o]=t,[i,s,a]=e;return n!==i?n-i:o!==a?o-a:r-s}function yh(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ne(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function wo(t,e){let n=t%e;return n===0?t:t+e-n}function bh(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var ea=dh;var Eh=1,No=null,ta=null;function na(t){No=t}function Io(t,e,n){let r=Ct(t);return r===null&&(t.indexOf("[")===0?r=Co(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=wh(t,e,n))),Object.assign({className:t},r)}var ra={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Le,toJni:Le,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Le,toJni:Le,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Le,toJni:Le,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Le,toJni:Le,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Le,toJni:Le,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Le,toJni:Le,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},vh=new Set(Object.values(ra).map(t=>t.name));function Ct(t){let e=ra[t];return e!==void 0?e:null}function wh(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Sh(n):o=Th(t,e,n),r[t]=o),o}function Sh(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Th(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function a(l){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,l)}function c(){if(i===null){let l=s();i=n.use("java.lang.String").class.isAssignableFrom(l)}return i}return{name:at(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(l){return l===null?!0:l===void 0?!1:l.$h instanceof NativePointer?a(l):typeof l=="string"&&c()},fromJni(l,d,p){return l.isNull()?null:c()&&e?d.stringFromJni(l):n.cast(l,n.use(t),p)},toJni(l,d){return l===null?NULL:typeof l=="string"?d.newStringUtf(l):l.$h},toString(){return this.name}}}var Nh=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Ih("["+e,n),t),{});function Ih(t,e){let n=E.prototype,r=Mh(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Lh(i,e)},fromJni(i,s,a){return xh(i,o,s,a)},toJni(i,s){return Ah(i,o,s)}}}function Co(t,e,n){let r=Nh[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=Io(o,e,n),s=0,a=o.length;for(;s!==a&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let c=o.replace(/\./g,"/");vh.has(c)?c="[".repeat(s)+c:c="[".repeat(s)+"L"+c+";";let l="["+c;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let m=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,p))}finally{p.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(l),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(l),f)}return u.$dispose=Ch,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=n.use(o).$borrowClassHandle(p);try{let m=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let y=0;y!==u;y++){let v=i.toJni(d[y],p);try{p.setObjectArrayElement(m,y,v)}finally{i.type==="pointer"&&p.getObjectRefType(v)===Eh&&p.deleteLocalRef(v)}p.throwIfExceptionPending()}return m}finally{h.unref(p)}}}}function Ch(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function xh(t,e,n,r){if(t.isNull())return null;let o=Ct(e.typeName),i=n.getArrayLength(t);return new Dn(t,e,o,i,n,r)}function Ah(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=Ct(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let a=i.byteSize,c=i.write,l=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)c(d.add(p*a),l(t[p]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Lh(t,e){if(t===null)return!0;if(t instanceof Dn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=Ct(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Dn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,ta)}ta={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Dn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Dn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=No.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=No.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let a=0;a!==t;a++){let c=r(o(i.add(a*n)));s.push(c)}return s})}},toString:{value(){return this.toJSON().toString()}}});function at(t){return"L"+t.replace(/\./g,"/")+";"}function Mh(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Le(t){return t}var kh=4,{ensureClassInitialized:oa,makeMethodMangler:da}=jn,Rh=8,Lo=1,rn=2,Je=3,xo=1,Mo=2,$n=1,ua=2,ia=Symbol("PENDING_USE"),sa="/data/local/tmp",{getCurrentThreadId:Un,pointerSize:nn}=Process,Ee={state:"empty",factories:[],loaders:null,Integer:null},W=null,re=null,pa=null,fa=null,ha=null,_a=null,ma=null,aa=null,Ao=null,At=new Map,Ke=class t{static _initialize(e,n){W=e,re=n,pa=n.flavor==="art",n.flavor==="jvm"&&(oa=Fs,da=$s)}static _disposeAll(e){Ee.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Xh(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Oo(i,e),i}constructor(){this.cacheDir=sa,this.codeCacheDir=sa+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new en(10,Ph),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],Ee.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),uo(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&Ee.state==="ready"&&this===Ee.factories[0]&&Oo(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=W.getEnv(),{_loader:s}=this,a=s!==null?Fh(e,s,i):jh(e);o=this._make(e,a,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===ia;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=ia),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Oh(),i=Object.create(jo.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(c){this[Symbol.for("w")]=c}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(c){this[Symbol.for("_s")]=c}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(c){this[Symbol.for("l")]=c}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let a=s.$borrowClassHandle(r);try{let c=a.value;oa(r,c),i.$l=st.build(c,r)}finally{a.unref(r)}return s}retain(e){let n=W.getEnv();return e.$clone(n)}cast(e,n,r){let o=W.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let a=n.$C;return new a(i,$n,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,$n,r,!1);return i.$r=Script.bindWeak(i,W.makeHandleDestructor(e)),i}array(e,n){let r=W.getEnv(),o=Ct(e);o!==null&&(e=o.name);let i=Co("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=W.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),a=e.name,c=e.implements||[],l=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:at(a),sourceFileName:t_(a),superClass:at(l.$n),interfaces:c.map(w=>at(w.$n)),fields:d,methods:p},u=c.slice();c.forEach(w=>{Array.prototype.slice.call(w.class.getInterfaces()).forEach(N=>{let x=this.cast(N,o).getCanonicalName();u.push(this.use(x))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(w=>{let N=this._getType(_[w]);d.push([w,N.name])});let h={},m={};u.forEach(w=>{let N=w.$borrowClassHandle(n);r.push(N);let x=N.value;w.$ownMembers.filter(S=>w[S].overloads!==void 0).forEach(S=>{let j=w[S],$=j.overloads,U=$.map(D=>ca(S,D.returnType,D.argumentTypes));h[S]=[j,U,x],$.forEach((D,z)=>{let ae=U[z];m[ae]=[D,x]})})});let y=e.methods||{},C=Object.keys(y).reduce((w,N)=>{let x=y[N],S=N==="$init"?"<init>":N;return x instanceof Array?w.push(...x.map(j=>[S,j])):w.push([S,x]),w},[]),L=[];C.forEach(([w,N])=>{let x=Je,S,j,$=[],U;if(typeof N=="function"){let ue=h[w];if(ue!==void 0&&Array.isArray(ue)){let[me,ie,he]=ue;if(ie.length>1)throw new Error(`More than one overload matching '${w}': signature must be specified`);delete m[ie[0]];let se=me.overloads[0];x=se.type,S=se.returnType,j=se.argumentTypes,U=N;let pe=n.toReflectedMethod(he,se.handle,0),Re=s(n.handle,pe,i.getGenericExceptionTypes);$=Po(n,Re).map(at),n.deleteLocalRef(Re),n.deleteLocalRef(pe)}else S=this._getType("void"),j=[],U=N}else{if(N.isStatic&&(x=rn),S=this._getType(N.returnType||"void"),j=(N.argumentTypes||[]).map(ie=>this._getType(ie)),U=N.implementation,typeof U!="function")throw new Error("Expected a function implementation for method: "+w);let ue=ca(w,S,j),me=m[ue];if(me!==void 0){let[ie,he]=me;delete m[ue],x=ie.type,S=ie.returnType,j=ie.argumentTypes;let se=n.toReflectedMethod(he,ie.handle,0),pe=s(n.handle,se,i.getGenericExceptionTypes);$=Po(n,pe).map(at),n.deleteLocalRef(pe),n.deleteLocalRef(se)}}let D=S.name,z=j.map(ue=>ue.name),ae="("+z.join("")+")"+D;p.push([w,D,z,$,x===rn?Rh:0]),L.push([w,ae,x,S,j,U])});let R=Object.keys(m);if(R.length>0)throw new Error("Missing implementation for: "+R.join(", "));let P=Vn.fromBuffer(ea(f),this);try{P.load()}finally{P.file.delete()}let O=this.use(e.name),I=C.length;if(I>0){let w=3*nn,N=Memory.alloc(I*w),x=[],S=[];L.forEach(([U,D,z,ae,ue,me],ie)=>{let he=Memory.allocUtf8String(U),se=Memory.allocUtf8String(D),pe=ga(U,O,z,ae,ue,me);N.add(ie*w).writePointer(he),N.add(ie*w+nn).writePointer(se),N.add(ie*w+2*nn).writePointer(pe),S.push(he,se),x.push(pe)});let j=O.$borrowClassHandle(n);r.push(j);let $=j.value;n.registerNatives($,N,I),n.throwIfExceptionPending(),O.$nativeMethods=x}return O}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=W.getEnv(),{flavor:o}=re;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=re["art::gc::Heap::VisitObjects"]===void 0;if(i&&re["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);xe(W,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=re,s=1,a=3,c=o.$borrowClassHandle(n),l=int64(c.value.toString());try{let d=new NativeCallback((y,v,C,L)=>(C.writeS64(l),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(c.value,a,d,c.value);let p=Memory.alloc(8);p.writeS64(l);let f=Memory.alloc(kh),u=Memory.alloc(nn);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*nn).readPointer());i.deallocate(h);try{for(let y of m){let v=this.cast(y,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{c.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=qt.$new(r,W),a,c=i.$borrowClassHandle(n);try{let f=re["art::JavaVMExt::DecodeGlobal"](re.vm,r,c.value);a=s.newHandle(f)}finally{c.unref(n)}let l=0,d=Kt.$new();re["art::gc::Heap::GetInstances"](re.artHeap,s,a,l,d);let p=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],a=re["art::JavaVMExt::AddGlobalRef"],c=re.vm,l,d=i.$borrowClassHandle(n);try{l=re["art::JavaVMExt::DecodeGlobal"](c,r,d.value).toInt32()}finally{d.unref(n)}let p=go(l,f=>{s.push(a(c,r,f))});re["art::gc::Heap::VisitObjects"](re.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(re.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),a;switch(Process.arch){case"arm":a="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":a="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,a,{onMatch:(c,l)=>{let d;if(Process.arch==="arm")c=c.or(1),d=new NativeFunction(c,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(c),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return re.addLocalReference=d,W.perform(p=>{i(this,p)}),"stop"},onError(c){},onComplete(){re.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,a){let{DVM_JNI_ENV_OFFSET_SELF:c}=jn,l=a.handle.add(c).readPointer(),d,p=o.$borrowClassHandle(a);try{d=re.dvmDecodeIndirectRef(l,p.value)}finally{p.unref(a)}let f=d.toMatchPattern(),u=re.dvmHeapSourceGetBase(),h=re.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(m,y)=>{re.dvmIsValidObject(m)&&W.perform(v=>{let C=v.handle.add(c).readPointer(),L,R=re.addLocalReference(C,m);try{L=s.cast(R,o)}finally{v.deleteLocalRef(R)}if(r.onMatch(L)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Vn(e,null,this)}_getType(e,n=!0){return Io(e,n,this)}};function Oh(){return function(t,e,n,r){return jo.call(this,t,e,n,r)}}function jo(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,W.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,fa)}fa={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(jo.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=W.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=W.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:W.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=W.getEnv(),e=this.$s.$C;return new e(this.$h,ua,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=W.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let a=Dh(this);e=s._make(i,a,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return W.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=W.getEnv(),o=this.$borrowClassHandle(r);try{n=$h(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Fo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=W.getEnv(),a=this.$borrowClassHandle(s);try{n=Vh(t,o,a.value,this.$w,s)}finally{a.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Fo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Fo.prototype.ref=function(){return this.refs++,this};Fo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Ph(t,e){t.unref(e)}function jh(t){let e=t.replace(/\./g,"/");return function(n){let r=Un();ba(r);try{return n.findClass(e)}finally{Ea(r)}}}function Fh(t,e,n){return Ao===null&&(aa=n.vaMethod("pointer",["pointer"]),Ao=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=Un();ba(i);try{let s=aa(r.handle,e.$h,Ao,o);return r.throwIfExceptionPending(),s}finally{Ea(i),r.deleteLocalRef(o)}}}function Dh(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function $h(t,e,n){let{$n:r,$f:o}=e,i=e_(r),s=n.javaLangClass(),a=n.javaLangReflectConstructor(),c=n.vaMethod("pointer",[]),l=n.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=c(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,v,C=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(C),v=c(n.handle,C,a.getGenericParameterTypes)}finally{n.deleteLocalRef(C)}let L;try{L=Po(n,v).map(R=>o._getType(R))}finally{n.deleteLocalRef(v)}d.push(xt(i,e,Lo,y,f,L,n)),p.push(xt(i,e,Je,y,u,L,n))}else{if(l(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),v=n.getMethodId(y,"<init>","()V");d.push(xt(i,e,Lo,v,f,[],n)),p.push(xt(i,e,Je,v,u,[],n))}}finally{n.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:ko(d),initOnly:ko(p)}}function Vh(t,e,n,r,o){return e.startsWith("m")?Uh(t,e,n,r,o):qh(t,e,n,r,o)}function Uh(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),a=o.javaLangReflectMethod(),c=o.vaMethod("pointer",[]),l=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?rn:Je,_=ptr(f.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,u===rn?1:0);try{let v=!!l(o.handle,y,a.isVarArgs),C=c(o.handle,y,a.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(C))}finally{o.deleteLocalRef(C)}let L=c(o.handle,y,a.getParameterTypes);try{let R=o.getArrayLength(L);for(let P=0;P!==R;P++){let O=o.getObjectArrayElement(L,P),I;try{I=v&&P===R-1?o.getArrayTypeName(O):o.getTypeName(O)}finally{o.deleteLocalRef(O)}let w=i._getType(I);m.push(w)}}finally{o.deleteLocalRef(L)}}catch{return null}finally{o.deleteLocalRef(y)}return xt(t,r,u,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&Zh(d);let p=ko(d);return function(f){return p}}function ko(t){let e=Bh();return Object.setPrototypeOf(e,ha),e._o=t,e}function Bh(){let t=function(){return t.invoke(this,arguments)};return t}ha=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(c=>c.className).join(":")===r)return i}Ro(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return ct(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return ct(this),this._o[0].implementation},set(t){ct(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return ct(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return ct(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return ct(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return ct(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Je&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;Ro(this.methodName,this.overloads,"argument types do not match any of:")}}});function ca(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function ct(t){let e=t._o;e.length>1&&Ro(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function Ro(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(a=>a.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function xt(t,e,n,r,o,i,s,a){let c=o.type,l=i.map(f=>f.type);s===null&&(s=W.getEnv());let d,p;return n===Je?(d=s.vaMethod(c,l,a),p=s.nonvirtualVaMethod(c,l,a)):n===rn?(d=s.staticVaMethod(c,l,a),p=d):(d=s.constructor(l,a),p=d),zh([t,e,n,r,o,i,d,p])}function zh(t){let e=Gh();return Object.setPrototypeOf(e,_a),e._p=t,e}function Gh(){let t=function(){return t.invoke(this,arguments)};return t}_a=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===Lo)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(W),this._r=void 0),t!==null){let[i,s,a,c,l,d]=e,p=ga(i,s,a,l,d,t,this),f=da(c);p._m=f,this._r=p,f.replace(p,a===Je,d,W,re),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return xt(...e,null,t)}},invoke:{value(t,e){let n=W.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],a=this._r,c=o===Je,l=e.length,d=2+l;n.pushLocalFrame(d);let p=null;try{let f;c?f=t.$getHandle():(p=t.$borrowClassHandle(n),f=p.value);let u,_=t.$t;a===void 0?u=r[3]:(u=a._m.resolveTarget(t,c,n,re),pa&&a._c.has(Un())&&(_=ua));let h=[n.handle,f,u];for(let v=0;v!==l;v++)h.push(s[v].toJni(e[v],n));let m;_===$n?m=r[6]:(m=r[7],c&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{p!==null&&p.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function ga(t,e,n,r,o,i,s=null){let a=new Set,c=Jh([t,e,n,r,o,i,s,a]),l=new NativeCallback(c,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return l._c=a,l}function Jh(t){return function(){return Hh(arguments,t)}}function Hh(t,e){let n=new E(t[0],W),[r,o,i,s,a,c,l,d]=e,p=[],f;if(i===Je){let h=o.$C;f=new h(t[1],$n,n,!1)}else f=o;let u=Un();n.pushLocalFrame(3);let _=!0;W.link(u,n);try{d.add(u);let h;l===null||!At.has(u)?h=c:h=l;let m=[],y=t.length-2;for(let L=0;L!==y;L++){let P=a[L].fromJni(t[2+L],n,!1);m.push(P),p.push(P)}let v=h.apply(f,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let C=s.toJni(v,n);return s.type==="pointer"&&(C=n.popLocalFrame(C),_=!1,p.push(v)),C}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{W.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function Zh(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Wh([e,n]))}function Wh(t){let e=Kh();return Object.setPrototypeOf(e,ma),e._p=t,e}function Kh(){return function(){return this}}ma=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function qh(t,e,n,r,o){let i=e[2]==="s"?xo:Mo,s=ptr(e.substr(3)),{$f:a}=r,c,l=o.toReflectedField(n,s,i===xo?1:0);try{c=o.vaMethod("pointer",[])(o.handle,l,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(l)}let d;try{d=a._getType(o.getTypeName(c))}finally{o.deleteLocalRef(c)}let p,f,u=d.type;return i===xo?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),Yh([i,d,s,p,f])}function Yh(t){return function(e){return new ya([e].concat(t))}}function ya(t){this._p=t}Object.defineProperties(ya.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=W.getEnv();i.pushLocalFrame(4);let s=null;try{let a;if(e===Mo){if(a=t.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),a=s.value;let c=o(i.handle,a,r);return i.throwIfExceptionPending(),n.fromJni(c,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=W.getEnv();s.pushLocalFrame(4);let a=null;try{let c;if(n===Mo){if(c=e.$getHandle(),c===null)throw new Error("Cannot access an instance field without an instance")}else a=e.$borrowClassHandle(s),c=a.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let l=r.toJni(t,s);i(s.handle,c,o,l),s.throwIfExceptionPending()}finally{a!==null&&a.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Vn=class t{static fromBuffer(e,n){let r=la(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Qh(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),W.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=la(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function la(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Qh(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Xh(){switch(Ee.state){case"empty":{Ee.state="pending";let t=Ee.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");Ee.loaders=e.$new(),Ee.Integer=n;let r=t.loader;return r!==null&&Oo(t,r),Ee.state="ready",Ee}case"pending":do Thread.sleep(.05);while(Ee.state==="pending");return Ee;case"ready":return Ee}}function Oo(t,e){let{factories:n,loaders:r,Integer:o}=Ee,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function ba(t){let e=At.get(t);e===void 0&&(e=0),e++,At.set(t,e)}function Ea(t){let e=At.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?At.delete(t):At.set(t,e)}function e_(t){return t.slice(t.lastIndexOf(".")+1)}function Po(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function t_(t){let e=t.split(".");return e[e.length-1]+".java"}var n_=4,va=Process.pointerSize,Do=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Ke,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Xt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Pe(e);return this.vm=n,na(n),Ke._initialize(n,e),this.classFactory=new Ke,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Ke._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Pe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Yt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();be("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(n_),a=Memory.alloc(va);o.getLoadedClasses(s,a);let c=s.readS32(),l=a.readPointer(),d=[];for(let p=0;p!==c;p++)d.push(l.add(p*va).readPointer());o.deallocate(l);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;xe(n,o,a=>{let c=ao(l=>{let d=i(s,a,l);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,c)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let a=n.use("java.lang.ClassLoader"),c=[],l=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;xe(r,i,p=>{let f=co(u=>(c.push(l(d,p,u)),!0));so(()=>{s(o.artClassLinker.address,f)})});try{c.forEach(p=>{let f=n.cast(p,a);e.onMatch(f)})}finally{c.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,a=n.gDvm.add(o).readPointer(),c=a.readS32(),d=a.add(12).readPointer(),p=c*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return st.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&wa(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){wa(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",a=n.handleBindApplication;a.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,Sa(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}a.apply(this,arguments)};let l=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];l.implementation=function(...d){let p=l.call(this,...d);return!i&&s==="early"&&(i=!0,Sa(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return lo(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return ho(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return _o(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return fo(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let a=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(a)}else e=!0;this._cachedIsAppProcess=e}return e}};function wa(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Sa(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var $o=new Do;Script.bindWeak($o,()=>{$o._dispose()});var b=$o;var lt=Object.freeze(["metric_power","metric_energy","metric_trip_energy","metric_trip_average_energy","metric_dynamic_range","metric_voltage","metric_trip_distance"]),dt="metric_trip_energy",ut="metric_trip_average_energy",Lt="metric_dynamic_range",r_=Object.freeze({metric_power:"battery",metric_energy:"battery",metric_trip_energy:"trip_efficiency",metric_trip_average_energy:"trip_efficiency",metric_dynamic_range:"trip_efficiency",metric_voltage:"low_voltage",metric_trip_distance:"trip_distance"});function Vo(t){return r_[t]||""}var pt="metric_date_weekday",o_=2,i_=Object.freeze([3,5,10]),Uo=Object.freeze([...lt,pt]);function Bo(t,e=Uo){if(typeof t!="string"||t.trim()===""||t.trim()==="off")throw new RangeError("topbar config must be V2 JSON");let n;try{n=JSON.parse(t.trim())}catch{throw new RangeError("invalid V2 JSON")}if(n===null||typeof n!="object"||Array.isArray(n))throw new RangeError("topbar config must be an object");if(Object.keys(n).sort().join(",")!=="hiddenElements,popupAutoCloseSeconds,residentMetrics,schemaVersion,showDateWeekday")throw new RangeError("unknown topbar config field");if(n.schemaVersion!==o_||!Array.isArray(n.residentMetrics)||n.residentMetrics.length<1||n.residentMetrics.length>3||!Array.isArray(n.hiddenElements)||typeof n.showDateWeekday!="boolean"||typeof n.popupAutoCloseSeconds!="number"||!i_.includes(n.popupAutoCloseSeconds))throw new RangeError("invalid topbar config value");let o=new Set(n.residentMetrics);if(o.size!==n.residentMetrics.length||n.residentMetrics.some(l=>!lt.includes(l)))throw new RangeError("invalid resident metric");let i=new Set(e.filter(l=>!lt.includes(l)&&l!==pt)),s=new Set(n.hiddenElements);if(s.size!==n.hiddenElements.length||n.hiddenElements.some(l=>!i.has(l)))throw new RangeError("invalid hidden element");let a=lt.filter(l=>o.has(l)),c=e.filter(l=>s.has(l));return Object.freeze({schemaVersion:2,residentMetrics:a,popupAutoCloseSeconds:n.popupAutoCloseSeconds,showDateWeekday:n.showDateWeekday,hiddenElements:c})}function s_(t,e){if(!Array.isArray(e))throw new TypeError("allowedTokens must be an array");let n=Bo(JSON.stringify(t),e);return JSON.stringify(n)}function zo(t){let e=String(t),n=2166136261;for(let r=0;r<e.length;r+=1)n^=e.charCodeAt(r),n=Math.imul(n,16777619);return(n>>>0).toString(16).padStart(8,"0")}function Ta(t,e){return zo(s_(t,e))}var a_=Object.freeze(["\u661F\u671F\u65E5","\u661F\u671F\u4E00","\u661F\u671F\u4E8C","\u661F\u671F\u4E09","\u661F\u671F\u56DB","\u661F\u671F\u4E94","\u661F\u671F\u516D"]);function Na(t,e,n){let r=a_[Number(n)-1];if(!r)throw new RangeError(`invalid dayOfWeek: ${n}`);return`${Number(t)} \u6708 ${Number(e)} \u65E5 ${r}`}function Bn(t,e){if(!Array.isArray(t))throw new TypeError("selectedTokens must be an array");let n=new Set(t);if(n.size!==t.length||t.some(o=>typeof o!="string"||!e.includes(o)))throw new RangeError("invalid selected topbar token");let r=0;return e.forEach((o,i)=>{n.has(o)&&(r+=2**i)}),r.toString(16)}function Ia({enabledTokens:t=[],renderedSelection:e="",containerAttached:n=!1,compact:r=!1,currentCompact:o=!1}={}){return!Array.isArray(t)||!n||e!==t.join(",")?!0:r!==o}var c_=Object.freeze(["dateWeekdaySelected","compact","text","textWidth","containerWidth","maxLines","singleLine","gravity","width","paddingLeft","paddingTop","paddingRight","paddingBottom"]);function Go(t,e){if(e==null)return!1;for(let n of c_)if(t[n]!==e[n])return!1;return!0}var l_="android.intent.action.SCREEN_ON",d_="android.intent.action.USER_PRESENT";function u_(t){return Number.isFinite(t)&&t>0&&t<8191}function Ca(t,e){return u_(t)||Number.isFinite(e)&&e!==0}function xa(t,e,n,r,o,i){if(typeof i!="boolean")return{charging:t===!0,energyStartOdometer:e,tripStartEnergy:n,event:"unknown",persist:!1};let a=t===!0!==i;return!i&&!a?{charging:!1,energyStartOdometer:e,tripStartEnergy:n,event:"none",persist:!1}:{charging:i,energyStartOdometer:Number.isFinite(r)&&r>=0?r:e,tripStartEnergy:Number.isFinite(o)&&o>=0?o:n,event:a?i?"started":"ended":"active",persist:a}}function Aa(t=[]){let e=[l_,d_,...t].map(n=>String(n||"").trim()).filter(n=>n.length>0);return Array.from(new Set(e))}function Jo(t,e){return String(t||"").length>0&&String(t)!==String(e||"")}function La(t,e,n,r=t){let o=Number.isFinite(t)&&t>=0,i=Number.isFinite(e)&&e>=0&&Number.isFinite(n)&&n>=0;if(!o||!i)return{distanceKm:o?t:Number.NaN,energyKwh:Number.NaN,averageKwhPer100Km:Number.NaN,dynamicRangeKm:Number.NaN};let s=Math.max(0,e-n),a=Number.isFinite(r)&&r>=3&&s>0?s/r*100:Number.NaN,c=Number.isFinite(a)&&a>0?Math.round(n/a*100):Number.NaN,l=Number.isFinite(c)&&c>0&&c<=999?c:Number.NaN;return{distanceKm:t,energyKwh:s,averageKwhPer100Km:a,dynamicRangeKm:l}}var Ye="metric_trip_distance",Xo=5*60*1e3,p_=10*1e3,ei=500,f_=.1,h_="lingfans_topbar_trip",on=3,ka="state_version",Ra="trip_valid",Ko="trip_start_odometer",qo="trip_start_energy",Yo="energy_start_odometer",Oa="charging",Pa="trip_date_key",ja="trip_start_wall_ms",Fa="last_wake_elapsed",zn=null,Ho=null,sn=0,an=0,Zo=0;function le(t){console.log(`[LINGFANS_TOPBAR_TRIP] ${t}`);try{b.use("android.util.Log").i("LingFansTopbarTrip",t)}catch{}}function ft(t){try{return t==null?"":String(t)}catch{return""}}function Gn(){if(zn===null&&(zn=b.use("android.app.ActivityThread").currentApplication()),zn===null)throw new Error("app_context_missing");return zn}function Da(){if(Ho===null){let t=b.use("java.lang.String");Ho=Gn().getSharedPreferences.overload("java.lang.String","int").call(Gn(),t.$new(h_),0)}return Ho}function ti(){return Number(b.use("android.os.SystemClock").elapsedRealtime())}function ln(){return Number(b.use("android.os.SystemClock").uptimeMillis())}function Qo(){return Number(b.use("java.lang.System").currentTimeMillis())}function ni(){let t=b.use("java.util.Calendar"),e=t.getInstance();return`${Number(e.get(t.YEAR.value))}-${Number(e.get(t.DAY_OF_YEAR.value))}`}function qe(t){return Number.isFinite(t)&&t>=f_}function cn(t){return Number.isFinite(t)&&t>=0}function Wo(){return{tripValid:!1,tripStartOdometer:Number.NaN,tripStartEnergy:Number.NaN,energyStartOdometer:Number.NaN,charging:!1,tripDateKey:"",tripStartWallMs:0,lastWakeElapsed:0}}function ht(t){try{let e=Da().edit();e.putInt(ka,on),e.putBoolean(Ra,t.tripValid),Number.isFinite(t.tripStartOdometer)?e.putFloat(Ko,t.tripStartOdometer):e.remove(Ko),Number.isFinite(t.tripStartEnergy)?e.putFloat(qo,t.tripStartEnergy):e.remove(qo),Number.isFinite(t.energyStartOdometer)?e.putFloat(Yo,t.energyStartOdometer):e.remove(Yo),e.putBoolean(Oa,t.charging===!0),e.putString(Pa,t.tripDateKey),e.putLong(ja,t.tripStartWallMs),e.putLong(Fa,t.lastWakeElapsed),e.commit()}catch(e){le(`commit_failed error=${ft(e)}`)}}function $a(){try{let t=Da(),e=Number(t.getInt(ka,0));if(e!==2&&e!==on){let r=Wo();return r.lastWakeElapsed=0,ht(r),r}let n=Wo();return n.tripValid=t.getBoolean(Ra,!1),n.tripStartOdometer=Number(t.getFloat(Ko,Number.NaN)),n.tripStartEnergy=Number(t.getFloat(qo,Number.NaN)),n.energyStartOdometer=e===on?Number(t.getFloat(Yo,Number.NaN)):n.tripStartOdometer,n.charging=e===on&&t.getBoolean(Oa,!1),n.tripDateKey=ft(t.getString(Pa,"")),n.tripStartWallMs=Number(t.getLong(ja,0)),n.lastWakeElapsed=Number(t.getLong(Fa,0)),e===2&&(ht(n),le(`state_migrated from=2 to=${on}`)),n}catch(t){return le(`load_failed error=${ft(t)}`),Wo()}}function Jn(t,e){t.tripValid=!1,t.tripStartOdometer=Number.NaN,t.tripStartEnergy=Number.NaN,t.energyStartOdometer=Number.NaN,t.charging=!1,t.tripDateKey="",t.tripStartWallMs=0,t.lastWakeElapsed=e,sn=e,an=ln(),ht(t),le(`trip_rotation pending=true elapsed=${e}`)}function Hn(t,e,n,r,o){t.tripValid=!0,t.tripStartOdometer=e,t.tripStartEnergy=cn(n)?n:Number.NaN,t.energyStartOdometer=e,t.charging=!1,t.tripDateKey=ni(),t.tripStartWallMs=o,t.lastWakeElapsed=r,sn=r,an=ln(),ht(t),le(`trip_started odometer=${e.toFixed(1)} energy=${cn(n)?n.toFixed(1):"na"} date=${t.tripDateKey} elapsed=${r}`)}function __(t,e,n,r,o,i){if(t.lastWakeElapsed<=0||r<t.lastWakeElapsed||r-t.lastWakeElapsed>=Xo?Jn(t,r):t.lastWakeElapsed!==r&&(t.lastWakeElapsed=r,ht(t)),!t.tripValid)return qe(e)?(Hn(t,e,n,r,i),!0):!1;if(!qe(e))return!1;let a=e-t.tripStartOdometer;return a<0||a>ei?(le(`odometer_jump_rejected delta=${a.toFixed(1)} start=${t.tripStartOdometer.toFixed(1)} now=${e.toFixed(1)}`),Hn(t,e,n,r,i),!0):!1}function Va(t){let e=ti(),n=ln(),r=t.lastWakeElapsed<=0||e<t.lastWakeElapsed||e-t.lastWakeElapsed>=Xo,o=t.tripValid&&Jo(t.tripDateKey,ni());(r||o)&&(o&&le(`date_boundary previous=${t.tripDateKey}`),Jn(t,e)),sn=e,an=n}function ri(t,e,n=Number.NaN){let r=ti(),o=ln(),i=r-sn-(o-an);sn=r,an=o,i>=Xo&&(le(`deep_sleep_detected sleepGapMs=${Math.round(i)}`),Jn(t,r));let s=ni();if(t.tripValid&&Jo(t.tripDateKey,s)&&(le(`date_boundary previous=${t.tripDateKey} current=${s}`),Jn(t,r)),!t.tripValid)return qe(e)?(Hn(t,e,n,r,Qo()),!0):(le(`odometer_invalid value=${Number.isFinite(e)?e:"na"}`),!1);if(!qe(e))return le(`odometer_invalid value=${Number.isFinite(e)?e:"na"}`),!1;let a=e-t.tripStartOdometer;return a<0||a>ei?(le(`odometer_jump_rejected delta=${a.toFixed(1)} start=${t.tripStartOdometer.toFixed(1)} now=${e.toFixed(1)}`),Hn(t,e,n,r,Qo()),!0):(!cn(t.tripStartEnergy)&&cn(n)&&(t.tripStartEnergy=n,t.energyStartOdometer=e,ht(t),le(`trip_energy_started odometer=${e.toFixed(1)} energy=${n.toFixed(1)}`)),!1)}function Ua(t,e,n,r){if(!t.tripValid)return"none";let o=xa(t.charging,t.energyStartOdometer,t.tripStartEnergy,e,n,r);return t.charging=o.charging,t.energyStartOdometer=o.energyStartOdometer,t.tripStartEnergy=o.tripStartEnergy,o.persist&&ht(t),(o.event==="started"||o.event==="ended")&&le(`charging_${o.event} odometer=${qe(e)?e.toFixed(1):"na"} energy=${cn(n)?n.toFixed(1):"na"}`),o.event}function Ma(t){let e=ti();Zo>0&&e-Zo<p_||(Zo=e,__(t,Number.NaN,Number.NaN,e,ln(),Qo()))}function Ba(t,e){try{let n=Gn(),r=b.use("android.content.IntentFilter"),i=b.registerClass({name:`com.lingfans.systemui.TopbarTripWakeReceiver_${Process.id}_${Date.now()}`,superClass:b.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(l,d){let p=d===null?"":ft(d.getAction());le(`wakeup_broadcast action=${p||"unknown"}`),Ma(t)}}}}).$new(),s=r.$new(),a=Aa(e);for(let l of a)s.addAction(l);Number(b.use("android.os.Build$VERSION").SDK_INT.value)>=33?n.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(n,i,s,2):n.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(n,i,s),globalThis.__lingfansTopbarTripWakeReceiver=i,le(`wakeup_broadcast_receiver_registered actions=${a.join("|")}`)}catch(n){le(`wakeup_broadcast_receiver_register_failed error=${ft(n)}`)}try{let n=Gn(),r=b.use("java.lang.String"),o=b.use("android.hardware.display.DisplayManager"),i=b.use("android.view.Display"),s=b.use("android.os.Handler"),a=b.use("android.os.Looper"),c=b.registerClass({name:`com.lingfans.systemui.TopbarTripDisplayListener_${Process.id}_${Date.now()}`,implements:[b.use("android.hardware.display.DisplayManager$DisplayListener")],methods:{onDisplayAdded:{returnType:"void",argumentTypes:["int"],implementation(){}},onDisplayRemoved:{returnType:"void",argumentTypes:["int"],implementation(){}},onDisplayChanged:{returnType:"void",argumentTypes:["int"],implementation(p){try{let u=b.cast(n.getSystemService(r.$new("display")),o).getDisplay(Number(p));if(u===null)return;Number(u.getState())===i.STATE_ON.value&&Ma(t)}catch(f){le(`display_listener_error error=${ft(f)}`)}}}}}),l=b.retain(c.$new());b.cast(n.getSystemService(r.$new("display")),o).registerDisplayListener(l,s.$new(a.getMainLooper())),le("wake_listener_registered")}catch(n){le(`wake_listener_register_failed error=${ft(n)}`)}}function m_(t,e){if(!t.tripValid||!qe(e))return Number.NaN;let n=e-t.tripStartOdometer;return!Number.isFinite(n)||n<0||n>ei?Number.NaN:n}function oi(t){return`v=${t.tripValid?1:0},t=${Number.isFinite(t.tripStartOdometer)?t.tripStartOdometer.toFixed(1):"na"},eo=${Number.isFinite(t.energyStartOdometer)?t.energyStartOdometer.toFixed(1):"na"},e=${Number.isFinite(t.tripStartEnergy)?t.tripStartEnergy.toFixed(1):"na"},c=${t.charging?1:0},d=${t.tripDateKey||"na"},w=${t.lastWakeElapsed}`}function za(t,e,n){ri(t,e,n);let r=m_(t,e),o=qe(e)&&qe(t.energyStartOdometer)?e-t.energyStartOdometer:Number.NaN;return La(r,t.tripStartEnergy,n,o)}var g_="[LINGFANS_SYSTEMUI_TOPBAR_F510S]",xi="opensource-systemui_topbar_f510s_hook@71225d04bbb7d806",y_="/data/local/tmp/lf_superlingfans_topbar_config",un="com.pateo.systemui.ui.biz.statusbar.StatusBarView",oc="com.pateo.systemui.ui.biz.statusbar.StatusBarView$1",ic="com.pateo.systemui.ui.havc.CarServiceHolder",sc="lingfans_systemui_topbar_metrics_f510s",b_="debug.lf.systemui_topbar_state",E_="debug.lf.systemui_topbar_pid",v_="debug.lf.systemui_topbar_version",w_="debug.lf.systemui_topbar_profile",S_="debug.lf.systemui_topbar_config",ac="debug.lf.systemui_topbar_elements",T_="debug.lf.systemui_topbar_last_error",cc="debug.lf.systemui_topbar_time_recoveries",lc="debug.lf.systemui_topbar_rebuilds",dc="debug.lf.systemui_topbar_apply_count",N_=3e4,I_=1e3,C_=5e3,Ga=32,uc=559997750,pc=559960134,fc=559960151,hc=559960152,Ai=559960370,Li=559960376,yi=557863043,bi=557863288,qn=[uc,pc,fc,hc,Ai,Li,yi,bi],x_="android.intent.action.ACTION_BOOT_HU",A_="debug.lf.systemui_topbar_trip",_c="debug.lf.systemui_topbar_trip_render",L_="debug.lf.systemui_topbar_trip_energy",M_="debug.lf.systemui_topbar_trip_average_energy",k_="debug.lf.systemui_topbar_dynamic_range",mc="debug.lf.systemui_topbar_config_hash",Ja="com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",$e="debug.lf.systemui_topbar_popup",Mi=new Map([["upload","hide_upload"],["location","hide_location"],["voice","hide_voice"],["usb","hide_usb"],["dvr","hide_dvr"],["messagebox","hide_message"],["bt","hide_bluetooth"],["wifi","hide_wifi"],["signal","hide_traffic"],["time","hide_time"]]),pn=[...Uo,...Array.from(Mi.values())],Ha=Array.from(Mi.values()),Za=JSON.stringify({schemaVersion:2,residentMetrics:["metric_power","metric_energy","metric_voltage"],popupAutoCloseSeconds:5,showDateWeekday:!0,hiddenElements:["hide_location","hide_voice","hide_message"]}),R_={metric_power:"\u5B9E\u65F6\u529F\u7387",metric_energy:"\u5269\u4F59\u7535\u91CF",[dt]:"\u672C\u6B21\u80FD\u8017",[ut]:"\u767E\u516C\u91CC\u80FD\u8017",[Lt]:"\u52A8\u6001\u7EED\u822A",metric_voltage:"\u5C0F\u7535\u74F6\u7535\u538B",[Ye]:"\u672C\u6B21\u884C\u9A76\u91CC\u7A0B"},ii=null,He=new Set,Xn="",Wa=new Map,Zn=new Set,Wn=new Map,fn=new Map,Ve=new Map,ki=[],ke=null,Y=null,ee=null,Ot="",Pt=!1,si=!1,Ka="",Ei="",ai=0,ci=0,Xe=null,Mt=null,Yn="",dn="",li=null,di=null,_t="",qa=0,tr=new Map,vi=0,Ri=0,wi=0,mt=0,Ya="",Kn=null,kt=null,Qn=null,ui=null,pi=null,Qa=!1,fi=!1,hi=null,Rt=null,Si=0,Ti=0,Ni=0,gc=-1,hn=new Map,nr=[],de=null,_i=null,Xa=!1,ec=0,mi=new Set,et=new Map,De=null,Fe=null,jt="",gi=null;function B(t){console.log(`${g_} ${t}`)}function V(t){try{return t==null?"":String(t)}catch{return""}}function tc(t){try{return V(t.getClass().getName())}catch{return""}}function yc(t){try{let e=Number(t.getId());return e>0?V(t.getResources().getResourceEntryName(e)):""}catch{return""}}function bc(t){try{return`${tc(t)}#${V(t.hashCode())}`}catch{return tc(t)}}function K(t,e){return Math.round(e*Number(t.getResources().getDisplayMetrics().density.value))}function yt(t){return Number(t.getResources().getDisplayMetrics().widthPixels.value)}function O_(){try{if(Kn===null&&ke!==null){let t=b.use("android.view.View"),e=b.cast(ke,t).getContext();Kn=b.cast(e.getSystemService("power"),b.use("android.os.PowerManager"))}return Kn===null||Kn.isInteractive()}catch{return!0}}function P_(t,e){let n=t.getClass().getDeclaredField(e);return n.setAccessible(!0),n.get(t)}function j_(t,e){let n=t.getDeclaredField(e);return n.setAccessible(!0),n.get(null)}function H(t,e){try{b.use("android.os.SystemProperties").set(t,V(e))}catch(n){B(`property_write_failed name=${t} error=${V(n)}`)}}function Me(t,e){let n=`${t}
${e}
${Xn}`;n!==Ka&&(H(b_,t),H(E_,Process.id),H(v_,xi),H(w_,"f510s"),H(S_,Bn(Array.from(He),pn)),jt&&H(mc,jt),H(T_,e),Ka=n)}function F_(t){let e=0;for(let n=0;n<Ha.length;n+=1)t.has(Ha[n])&&(e|=1<<n);H(ac,e.toString(16))}function D_(){try{if(Mt===null&&(Mt=b.use("java.io.File").$new(y_)),!Mt.exists())return Yn="missing",dn=Za,dn;let t=`${V(Mt.lastModified())}:${V(Mt.length())}`;if(t===Yn)return dn;let e=b.use("java.io.BufferedReader").$new(b.use("java.io.FileReader").$new(Mt)),n=e.readLine();return e.close(),Yn=t,dn=n===null?"":V(n),dn}catch(t){return B(`config_read_failed error=${V(t)}`),Xn||Za}}function rr(){let t=D_().trim(),e="",n=null,r="";try{t==="off"?r=zo("off"):(n=Bo(t,pn),r=Ta(n,pn)),Fe=n,Fe!==null&&(e=[...Fe.residentMetrics,...Fe.showDateWeekday?[pt]:[],...Fe.hiddenElements].join(","))}catch(o){return B(`config_v2_parse_failed error=${V(o)}`),Fe=null,!1}return e===Xn&&r===jt?!1:(de!==null&&gt("config_changed"),jt=r,Xn=e,He=new Set(e?e.split(","):[]),B(`config_changed mask=${Bn(Array.from(He),pn)} selected=${e||"none"}`),!0)}function $_(t){gi===null&&(gi=b.registerClass({name:`com.lingfans.topbar.F510sConfigReceiver${Process.id}`,superClass:b.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(e,n){let r=V(n.getStringExtra("config_hash")).trim();if(/^[0-9a-f]{8}$/.test(r)){if(Yn="",rr(),H(mc,jt),jt!==r){Me("unavailable","config_hash_mismatch");return}Dt("broadcast")}}}}}).$new(),t.registerReceiver(gi,b.use("android.content.IntentFilter").$new(Ja)),B(`runtime_receiver_registered action=${Ja}`))}function gt(t){Qn!==null&&(clearTimeout(Qn),Qn=null);let e=de,n=kt;if(de=null,kt=null,nr.length=0,hn.clear(),e!==null&&n!==null)try{Rt!==null&&e.getViewTreeObserver().removeOnGlobalLayoutListener(Rt),n.removeView.overload("android.view.View").call(n,e)}catch{}B(`popup_closed reason=${t}`)}function V_(t){let e=t>>16&255,n=t>>8&255,r=t&255;return(e*299+n*587+r*114)/1e3>150?3995083044:4009294330}function Ec(t,e){let n=b.use("android.graphics.drawable.GradientDrawable").$new();return n.setColor.overload("int").call(n,V_(e)),n.setCornerRadius(K(t,10)),n}function nc(t,e,n,r){let o=b.use("android.widget.TextView").$new(t);return o.setText(b.use("java.lang.String").$new(e)),o.setTextColor(r),o.setTextSize(n),o.setSingleLine(!0),o.setIncludeFontPadding(!1),nr.push(o),o}function U_(){if(de===null||Y===null)return;let t=Number(Y.getCurrentTextColor());for(let e of nr)e.setTextColor(t);de.setBackground(Ec(de.getContext(),t));for(let[e,n]of hn.entries()){let r="\u6570\u636E\u51C6\u5907\u4E2D";try{r=`${ir(e)} ${Ft(e)}`}catch{}n.setText(b.use("java.lang.String").$new(r))}}function B_(){if(de===null||kt===null)return;let t=b.array("int",[0,0]);de.getLocationOnScreen(t);let e=Number(t[0]),n=Number(t[1]),r=Si-e,o=Ti-n;if((r!==0||o!==0)&&Ni<2){Ni+=1;let i=b.cast(de.getLayoutParams(),b.use("android.view.WindowManager$LayoutParams"));i.x.value=Number(i.x.value)+r,i.y.value=Number(i.y.value)+o,kt.updateViewLayout.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(kt,de,i);return}de.getViewTreeObserver().removeOnGlobalLayoutListener(Rt),H($e,`opened:${de.getWidth()}:${hn.size}:${e},${n}`),B(`popup_position left=${e} top=${n} width=${de.getWidth()} height=${de.getHeight()} target=${Si},${Ti}`)}function z_(){if(ee===null||Fe===null){H($e,"open_skipped_no_metrics_or_config"),B(`popup_open_skipped metrics=${ee!==null} config=${Fe!==null}`);return}if(de!==null){gt("toggle");return}let t=Y;if(t===null){H($e,"open_skipped_no_time"),B("popup_open_skipped time_source=false");return}let n=b.cast(t,b.use("android.view.View")).getContext(),r=b.use("android.widget.LinearLayout"),o=b.use("android.widget.LinearLayout$LayoutParams"),i=b.use("android.view.Gravity"),s=r.$new(n);s.setOrientation(r.VERTICAL.value),s.setPadding(K(n,28),K(n,22),K(n,28),K(n,24));let a=Number(t.getCurrentTextColor());s.setBackground(Ec(n,a)),hn.clear(),nr.length=0;let c=lt.filter(N=>!Fe.residentMetrics.includes(N)),l=Math.min(4,Math.ceil(c.length/2));for(let N=0;N<l;N+=1){let x=r.$new(n);x.setOrientation(r.HORIZONTAL.value),x.setGravity(i.TOP.value),N>0&&x.setPadding(0,K(n,14),0,0);for(let S=0;S<2;S+=1){let j=c[N*2+S],$=r.$new(n);$.setOrientation(r.VERTICAL.value);let U=o.$new(0,-2,1);if(U.setMargins(S===0?0:K(n,24),0,0,0),j){$.addView.overload("android.view.View").call($,nc(n,R_[j],16,a));let D="\u6570\u636E\u51C6\u5907\u4E2D";try{D=`${ir(j)} ${Ft(j)}`}catch{}let z=nc(n,D,26,a);$.addView.overload("android.view.View").call($,z),hn.set(j,z)}x.addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(x,$,U)}s.addView.overload("android.view.View").call(s,x)}let d=b.cast(ee,b.use("android.view.View")),p=b.array("int",[0,0]);d.getLocationOnScreen(p);let f=Number(p[0]),u=Number(p[1]),_=Number(d.getWidth()),h=Number(d.getHeight()),m=Number.POSITIVE_INFINITY,y=Number.NEGATIVE_INFINITY;for(let N of Ve.values()){let x=b.cast(N,b.use("android.view.View"));if(Number(x.getVisibility())!==0||Number(x.getWidth())<=0)continue;let S=b.array("int",[0,0]);x.getLocationOnScreen(S),m=Math.min(m,Number(S[0])),y=Math.max(y,Number(S[0])+Number(x.getWidth()))}if(!Number.isFinite(m)||!Number.isFinite(y))return;let v=yt(n),C=Math.min(v-K(n,32),Math.max(K(n,700),y-m+K(n,120))),L=Math.round((m+y-C)/2),R=Math.min(Math.max(K(n,16),L),v-C-K(n,16)),P=u+h+K(n,6),I=b.use("android.view.WindowManager$LayoutParams").$new();I.type.value=2014,I.flags.value=17039656,I.format.value=-2,I.gravity.value=i.TOP.value|i.LEFT.value,I.x.value=R,I.y.value=P,I.width.value=C,I.height.value=-2,I.setTitle(b.use("java.lang.String").$new("LingFansTopbarPopup")),hi===null&&(hi=b.registerClass({name:`com.lingfans.topbar.F510sPopupOutside${Process.id}`,implements:[b.use("android.view.View$OnTouchListener")],methods:{onTouch(N,x){return Number(x.getActionMasked())===4&&(gc=Number(x.getDownTime()),b.scheduleOnMainThread(()=>gt("outside"))),!0}}}).$new()),s.setOnTouchListener(hi),Rt===null&&(Rt=b.registerClass({name:`com.lingfans.topbar.F510sPopupLayout${Process.id}`,implements:[b.use("android.view.ViewTreeObserver$OnGlobalLayoutListener")],methods:{onGlobalLayout(){B_()}}}).$new()),Si=R,Ti=P,Ni=0,s.getViewTreeObserver().addOnGlobalLayoutListener(Rt);let w=b.cast(n.getSystemService.overload("java.lang.String").call(n,"window"),b.use("android.view.WindowManagerImpl"));w.addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(w,s,I),de=s,kt=w,H($e,"opening"),B(`popup_opened width=${C} details=${c.length} left=${R} top=${P} data=${m},${y} anchor=${f},${u},${_},${h}`),Qn=setTimeout(()=>b.perform(()=>b.scheduleOnMainThread(()=>gt("timeout"))),Fe.popupAutoCloseSeconds*1e3)}function Ii(t=0){t>0&&t===gc||fi||(fi=!0,b.perform(()=>b.scheduleOnMainThread(()=>{try{z_()}catch(e){H($e,`open_failed:${V(e)}`),B(`popup_open_failed error=${V(e)}`)}finally{fi=!1}})))}function G_(t){ui===null&&(ui=b.registerClass({name:`com.lingfans.topbar.F510sPopupClick${Process.id}`,implements:[b.use("android.view.View$OnClickListener")],methods:{onClick(){H($e,"click"),B("popup_click"),Ii()}}}).$new()),pi===null&&(pi=b.registerClass({name:`com.lingfans.topbar.F510sPopupTouch${Process.id}`,implements:[b.use("android.view.View$OnTouchListener")],methods:{onTouch(e,n){return Number(n.getActionMasked())!==1||(H($e,"click"),B("popup_touch_up"),Ii(Number(n.getDownTime()))),!0}}}).$new()),t.setClickable(!0),t.bringToFront(),t.setOnClickListener(ui),t.setOnTouchListener(pi),H($e,`listener:${t.getWidth()}:${t.getHeight()}`),B(`popup_listener_attached width=${t.getWidth()} height=${t.getHeight()}`)}function J_(t){if(Qa)return;let e=t.dispatchTouchEvent.overload("android.view.MotionEvent");e.implementation=function(n){let r=e.call(this,n);if(Number(n.getActionMasked())!==1||ee===null)return r;try{let o=b.array("int",[0,0]);b.cast(ee,b.use("android.view.View")).getLocationOnScreen(o);let i=Number(n.getRawX()),s=Number(n.getRawY()),a=Number(ee.getWidth()),c=Number(ee.getHeight());if(i>=Number(o[0])&&i<Number(o[0])+a&&s>=Number(o[1])&&s<Number(o[1])+c)return H($e,"click"),B("popup_dispatch_touch_up"),Ii(Number(n.getDownTime())),!0}catch(o){B(`popup_dispatch_failed error=${V(o)}`)}return r},Qa=!0}function _n(){if(ii!==null)return ii;let t=b.enumerateMethods(`${un}!onAttachedToWindow`);for(let e of t)if(!(e.loader===null||!e.classes.some(n=>n.name===un)))try{let n=b.ClassFactory.get(e.loader);return n.use(un),n.use(oc),n.use(ic),ii=n,B("classloader_matched loaded=true"),n}catch{}throw new Error("plugin_classloader_not_found")}function vc(){let t=_n().use(un);return j_(t.class,"instance")}function Oi(t,e){let n=b.use("android.view.ViewGroup");e(t);try{let r=b.cast(t,n);for(let o=0;o<Number(r.getChildCount());o+=1)Oi(r.getChildAt(o),e)}catch{}}function H_(t){return Mi.get(yc(t))||null}function wc(t,e){let n=bc(t),r=Number(t.getVisibility());if(He.has(e)){(!Zn.has(n)||r!==8)&&Wa.set(n,r),r!==8&&t.setVisibility(8),Zn.add(n);return}Zn.has(n)&&(t.setVisibility(Wa.get(n)??0),Zn.delete(n))}function Sc(t){let e=new Set;return fn.clear(),Oi(t,n=>{let r=H_(n);r!==null&&(e.add(r),fn.has(r)||fn.set(r,n),wc(n,r))}),e}function Z_(){for(let t of["hide_location","hide_voice"]){let e=fn.get(t);e!==void 0&&e.getParent()!==null&&wc(e,t)}}function W_(t){let e=b.use("android.view.ViewGroup"),n=b.cast(t,e);for(let r=0;r<Number(n.getChildCount());r+=1){let o=n.getChildAt(r);if(V(o.getTag())===sc)return o}return null}function K_(t){let e=W_(t);e!==null&&b.cast(t,b.use("android.view.ViewGroup")).removeView(e)}function Tc(t){let e=null;if(Oi(t,n=>{e===null&&yc(n)==="time"&&(e=n)}),e===null)throw new Error("time_missing");return b.cast(e,b.use("android.widget.TextView"))}function Nc(t,e){t.setText.overload("java.lang.CharSequence").call(t,e)}function er(t,e,n){V(t.getText())!==n&&Nc(t,e)}function Ic(){let t=new Date,e=t.getMinutes();return{date:Na(t.getMonth()+1,t.getDate(),t.getDay()+1),clock:`${t.getHours()}:${e<10?"0":""}${e}`}}function q_(t){if(!He.has(pt))return"";let e=Ic(),n=t.getContext();return yt(n)<=K(n,1280)?`${e.date}
${e.clock}`:`${e.date} ${e.clock}`}function Y_(t){let e=Tc(t);Y=e;let n=bc(e),r=e.getLayoutParams();!Wn.has(n)&&r!==null&&Wn.set(n,{width:Number(r.width.value),maxLines:Number(e.getMaxLines()),gravity:Number(e.getGravity()),translationX:Number(e.getTranslationX()),paddingLeft:Number(e.getPaddingLeft()),paddingTop:Number(e.getPaddingTop()),paddingRight:Number(e.getPaddingRight()),paddingBottom:Number(e.getPaddingBottom())});let o=Ic(),i=e.getContext(),s=yt(i)<=K(i,1280);if(He.has(pt)){let d=b.use("android.view.Gravity"),p=d.RIGHT.value|d.CENTER_VERTICAL.value,f=Wn.get(n),u=f===void 0?Number(e.getPaddingLeft())+K(i,Ga):f.paddingLeft+K(i,Ga),_=s?`${o.date}
${o.clock}`:`${o.date} ${o.clock}`,h={dateWeekdaySelected:!0,compact:s,text:_,maxLines:s?2:1,singleLine:!s,gravity:p,width:-2,paddingLeft:u,paddingTop:f?.paddingTop??Number(e.getPaddingTop()),paddingRight:f?.paddingRight??Number(e.getPaddingRight()),paddingBottom:f?.paddingBottom??Number(e.getPaddingBottom())};return Go(h,Xe)?!1:(r!==null&&(r.width.value=-2,e.setLayoutParams(r)),e.setSingleLine(!s),e.setMaxLines(s?2:1),e.setGravity(p),f!==void 0&&e.setPadding(h.paddingLeft,h.paddingTop,h.paddingRight,h.paddingBottom),er(e,b.use("java.lang.String").$new(_),_),_t=_,e.setTranslationX(f?.translationX??0),Xe=h,!0)}let a=Wn.get(n),c=V(e.getText());_t&&c===_t&&(c=`${o.clock.split(":",1)[0].length<2?"0":""}${o.clock}`);let l={dateWeekdaySelected:!1,compact:s,text:c,maxLines:a===void 0?Number(e.getMaxLines()):a.maxLines,singleLine:a===void 0?Number(e.getSingleLine())!==0:a.maxLines===1,gravity:a===void 0?Number(e.getGravity()):a.gravity,width:a===void 0?r===null?-1:Number(r.width.value):a.width,paddingLeft:a===void 0?Number(e.getPaddingLeft()):a.paddingLeft,paddingTop:a===void 0?Number(e.getPaddingTop()):a.paddingTop,paddingRight:a===void 0?Number(e.getPaddingRight()):a.paddingRight,paddingBottom:a===void 0?Number(e.getPaddingBottom()):a.paddingBottom};return Go(l,Xe)?!1:(a!==void 0&&(r!==null&&(r.width.value=a.width,e.setLayoutParams(r)),e.setSingleLine(a.maxLines===1),e.setMaxLines(a.maxLines),e.setGravity(a.gravity),e.setTranslationX(a.translationX),e.setPadding(a.paddingLeft,a.paddingTop,a.paddingRight,a.paddingBottom)),c!==V(e.getText())&&er(e,b.use("java.lang.String").$new(c),c),_t="",Xe=l,!0)}function Cc(t){if(Y===null||!He.has(pt)||Y.getParent()===null)return!1;let e=Number(Y.getWidth());if(e<=0)return!1;let n=b.array("int",[0,0]);Y.getLocationOnScreen(n);let r=yt(Y.getContext())-K(Y.getContext(),24),o=Number(n[0])+e,i=r-o;return i!==0&&Y.setTranslationX(Number(Y.getTranslationX())+i),B(`time_position reason=${t} width=${e} right=${r}`),!0}function Q_(t){for(let e of[50,200])setTimeout(()=>b.perform(()=>b.scheduleOnMainThread(()=>{try{Cc(`${t}_${e}`)}catch(n){B(`time_position_failed reason=${t} delay=${e} error=${V(n)}`)}})),e)}function xc(t,e){return K(t,e?10:18)}function Pi(t,e){return yt(t)<=K(t,1280)||e>=7}function or(t,e,n){return e?`${t}${n?"":" "}${e}`:t}function Ac(t,e,n){let r=b.use("android.text.SpannableString"),o=b.use("android.text.Spanned"),i=b.use("android.text.style.RelativeSizeSpan"),s=b.use("android.text.style.TypefaceSpan"),a=or(t,e,n),c=t.length+(n?0:1),l=r.$new(b.use("java.lang.String").$new(a)),d=o.SPAN_EXCLUSIVE_EXCLUSIVE.value;return e&&(l.setSpan(i.$new(.7),c,a.length,d),l.setSpan(s.$new("sans-serif-light"),c,a.length,d)),l}function X_(t,e){let n=e?"":" ";return t==="metric_energy"||t===dt?`99.9${n}kWh`:t===ut?`99.9${n}kWh/100km`:t==="metric_voltage"?`99.9${n}V`:t===Ye?`999.9${n}km`:t===Lt?`999${n}km`:`-999.9${n}kW`}function em(t,e){return K(t,e?13:21)}function Lc(t,e){return t.length>0&&Vo(t)!==Vo(e)}function tm(t,e,n){let r=b.use("android.view.View"),o=b.use("android.widget.LinearLayout$LayoutParams"),i=r.$new(t),s=o.$new(K(t,1),K(t,n?22:26)),a=K(t,n?6:10);return s.leftMargin.value=a,s.rightMargin.value=a,i.setLayoutParams(s),i.setBackgroundColor(Number(e.getCurrentTextColor())&16777215|1493172224),i}function nm(t,e,n,r,o,i){let s=b.use("android.widget.TextView"),a=b.use("android.widget.LinearLayout$LayoutParams"),c=b.use("android.util.TypedValue"),l=b.use("android.view.Gravity"),d=s.$new(t);Nc(d,Ac(n,r,o)),d.setTextColor(e.getCurrentTextColor()),d.setTypeface(e.getTypeface()),d.setTextSize.overload("int","float").call(d,c.COMPLEX_UNIT_PX.value,Number(e.getTextSize())),d.setSingleLine(!0),d.setIncludeFontPadding(!1),d.setGravity(l.LEFT.value|l.CENTER_VERTICAL.value);let p=a.$new(-2,-2);return p.leftMargin.value=i?xc(t,o):0,d.setLayoutParams(p),d}function rm(t,e,n,r){let o=0;for(let i=0;i<n.length;i+=1){let s=i>0&&Lc(n[i-1],n[i]);o+=(i===0||s?0:xc(t,r))+(s?em(t,r):0)+Math.ceil(Number(e.getPaint().measureText(X_(n[i],r))))}return o+K(t,2)}function Mc(){if(li===null){let t=_n().use(ic),e=P_(t.getInstance(),"mCarPropertyManager");if(e===null)throw new Error("car_property_manager_missing");li=b.cast(e,b.use("android.car.hardware.property.CarPropertyManager"))}return li}function kc(t){let e=Number.NaN;try{di===null&&(di=b.use("java.lang.Number")),e=Number(b.cast(t,di).doubleValue())}catch{let n=t===null?"":V(t.getClass().getName());(n==="[B"||n==="[I"||n==="[S"||n==="[J")&&Number(t.length)>0?(e=Number(t[0]),n==="[B"&&(e&=255)):n==="java.lang.Boolean"?e=b.cast(t,b.use("java.lang.Boolean")).booleanValue()?1:0:e=Number(V(t))}if(!Number.isFinite(e))throw new Error("car_property_value_not_numeric");return e}function om(t){let e=Mc();for(let n of[1,0])try{let r=e.getProperty.overload("int","int").call(e,t,n);if(r!==null&&r.getValue()!==null)return kc(r.getValue())}catch{}throw new Error(`property_unavailable_0x${t.toString(16)}`)}function im(t){try{let e=Number(t.getPropertyId());if(!qn.includes(e)||t.getValue()===null)return;et.set(e,kc(t.getValue()))}catch(e){B(`property_event_ignored error=${V(e)}`)}}function Rc(){if(Xa||Date.now()-ec<C_)return;ec=Date.now();let t=Mc();if(_i===null){let n=b.registerClass({name:`com.lingfans.systemui.F510STopbarCarPropertyListenerV6_${Process.id}_${Date.now()}`,implements:[b.use("android.car.hardware.property.CarPropertyManager$CarPropertyEventListener")],methods:{onChangeEvent:[{returnType:"void",argumentTypes:["android.car.hardware.CarPropertyValue"],implementation(r){im(r)}}],onErrorEvent:[{returnType:"void",argumentTypes:["int","int"],implementation(r,o){B(`property_event_error id=0x${Number(r).toString(16)} area=${o}`)}}]}});_i=b.retain(n.$new())}let e=t.registerListener.overload("android.car.hardware.property.CarPropertyManager$CarPropertyEventListener","int","float");for(let n of qn)if(!mi.has(n))try{e.call(t,_i,n,1),mi.add(n)}catch(r){B(`property_subscribe_failed id=0x${n.toString(16)} error=${V(r)}`)}for(let n of qn)if(!et.has(n))try{et.set(n,om(n))}catch(r){B(`property_seed_failed id=0x${n.toString(16)} error=${V(r)}`)}Xa=mi.size===qn.length}function Qe(t){let e=et.get(t);if(e===void 0)throw new Error(`property_unavailable_0x${t.toString(16)}`);return e}function sm(){let t=et.has(yi),e=et.has(bi);return!t&&!e?null:Ca(t?et.get(yi):Number.NaN,e?et.get(bi):Number.NaN)}function Ft(t){return t==="metric_energy"||t===dt?"kWh":t===ut?"kWh/100km":t==="metric_voltage"?"V":t===Ye||t===Lt?"km":"kW"}function ir(t){if(t==="metric_voltage")return Qe(uc).toFixed(1);if(t==="metric_energy"||t===Ye||t===dt||t===ut||t===Lt){let e=Qe(Ai);if(t==="metric_energy")return e.toFixed(1);if(De===null)throw new Error("trip_state_missing");let n=Qe(Li),r=za(De,n,e);return t===Ye?Number.isFinite(r.distanceKm)?r.distanceKm.toFixed(1):"--.-":t===dt?Number.isFinite(r.energyKwh)?r.energyKwh.toFixed(1):"--.-":t===ut?Number.isFinite(r.averageKwhPer100Km)?r.averageKwhPer100Km.toFixed(1):"--.-":Number.isFinite(r.dynamicRangeKm)?r.dynamicRangeKm.toFixed(0):"--"}try{let e=Qe(fc),n=Qe(hc);return(e*n/1e3).toFixed(1)}catch{return Qe(pc).toFixed(1)}}function bt(){return lt.filter(t=>He.has(t))}function am(t){return"--.-"}function rc(){de!==null&&gt("rebuild"),wi+=1,mt=0,Ve.clear(),ki.length=0,tr.clear(),ee=null,Ot="",Ei="",Ri=0}function cm(t){let e="remove";try{K_(t),rc(),e="selection";let n=bt();if(n.length===0)return 0;e="source";let r=Tc(t),o=r.getContext(),i=b.use("android.widget.LinearLayout"),s=b.use("android.widget.FrameLayout$LayoutParams"),a=b.use("android.view.Gravity"),c=Pi(o,n.length);Pt=c;let l=i.$new(o);l.setTag(b.use("java.lang.String").$new(sc)),l.setOrientation(i.HORIZONTAL.value),l.setGravity(a.RIGHT.value|a.CENTER_VERTICAL.value),e="children";for(let f=0;f<n.length;f+=1){let u=n[f],_=f>0&&Lc(n[f-1],u);if(_){e=`divider_${u}`;let y=tm(o,r,c);l.addView.overload("android.view.View").call(l,y),ki.push(y)}let h=am(u);try{h=ir(u),tr.set(u,h),u===Ye&&H(_c,or(h,Ft(u),c))}catch{}e=`view_${u}`;let m=nm(o,r,h,Ft(u),c,f>0&&!_);e=`add_${u}`,l.addView.overload("android.view.View").call(l,m),Ve.set(u,m)}e="attach";let d=s.$new(rm(o,r,n,c),K(o,80));d.gravity.value=a.LEFT.value|a.TOP.value,b.cast(t,b.use("android.widget.FrameLayout")).addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,l,d);let p=yt(o)<=K(o,1280)?432:470;return d.leftMargin.value=K(o,p),d.topMargin.value=0,l.setLayoutParams(d),ee=l,G_(l),Ot=n.join(","),mt=3,n.length}catch(n){throw rc(),new Error(`${e}:${V(n)}`)}}function Oc(t){let e=bt();if(e.length===0&&ee===null&&Ot==="")return!1;let n=b.use("android.view.View"),r=b.cast(t,n).getContext(),o=Pi(r,e.length),i=ee!==null&&ee.getParent()!==null;return Ia({enabledTokens:e,renderedSelection:Ot,containerAttached:i,compact:Pt,currentCompact:o})?(cm(t),ci+=1,H(lc,ci),B(`metrics_rebuilt count=${ci}`),!0):!1}function Pc(t){let e="parent";try{if(ke===null||ee===null||ee.getParent()===null)return!1;e="status_location";let n=b.use("android.view.View"),r=b.cast(ke,n),o=b.cast(ee,n);Sc(ke);let i=b.array("int",[0,0]);r.getLocationOnScreen(i),e="anchors";let s=yt(o.getContext()),a=0;for(let u of fn.values()){let _=b.cast(u,n);if(Number(_.getVisibility())!==0||Number(_.getWidth())<=0||_.getParent()===null)continue;let h=b.array("int",[0,0]);_.getLocationOnScreen(h);let m=Number(h[0])-Number(i[0]);m<0||(s=Math.min(s,m),a+=1)}e="container_width";let c=Number(o.getWidth());if(a===0||c<=0)return!1;e="layout_params";let l=b.cast(ee.getLayoutParams(),b.use("android.widget.FrameLayout$LayoutParams")),d=Math.max(0,s-c-K(ee.getContext(),24)),p=K(ee.getContext(),80);(Number(l.leftMargin.value)!==d||Number(l.height.value)!==p)&&(l.leftMargin.value=d,l.height.value=p,ee.setLayoutParams(l));let f=`${d}:${c}:${s}:${a}:${p}`;return f!==Ei&&(H("debug.lf.systemui_topbar_layout",`left=${d} width=${c} boundary=${s} anchors=${a}`),B(`metrics_position reason=${t} anchors=${a} boundary=${s} width=${c} left=${d}`),Ei=f),de===null&&H($e,`listener:${c}:${Number(o.getHeight())}`),Ri=Date.now(),!0}catch(n){throw new Error(`${e}:${V(n)}`)}}function jc(t){if(mt<=0)return;mt=Pc(t)?0:mt-1}function Fc(){let t=wi;for(let e of[100,400,1e3])setTimeout(()=>b.perform(()=>b.scheduleOnMainThread(()=>{try{t===wi&&(Cc(`settle_${e}`),jc(`settle_${e}`))}catch(n){B(`metrics_position_failed delay=${e} error=${V(n)}`)}})),e)}function lm(){let t=new Map,e="";for(let n of bt())try{t.set(n,ir(n))}catch(r){e||(e=V(r))}return{timeText:Y===null?"":q_(Y),metricValues:t,error:e}}function Ci(){if(ke===null||Y===null||Ot!==bt().join(","))return!1;try{if(!b.cast(ke,b.use("android.view.View")).isAttachedToWindow()||Y.getParent()===null||Ve.size>0&&(ee===null||ee.getParent()===null))return!1;for(let t of Ve.values())if(t.getParent()===null)return!1;return!0}catch{return!1}}function dm(t){if(Y!==null&&t.timeText){let e=V(Y.getText())!==t.timeText;er(Y,b.use("java.lang.String").$new(t.timeText),t.timeText),_t=t.timeText,e&&Q_("text_update"),Xe!==null&&Xe.text!==t.timeText&&(Xe={...Xe,text:t.timeText})}for(let[e,n]of t.metricValues.entries()){let r=Ve.get(e);if(r===void 0)continue;let o=Ft(e),i=or(n,o,Pt);er(r,Ac(n,o,Pt),i),tr.set(e,n),e===Ye&&H(_c,i),e===dt&&H(L_,i),e===ut&&H(M_,i),e===Lt&&H(k_,i)}U_()}function Dc(){if(Y===null)return;let t=b.use("android.util.TypedValue");for(let n of Ve.values())n.setTextColor(Y.getCurrentTextColor()),n.setTypeface(Y.getTypeface()),n.setTextSize.overload("int","float").call(n,t.COMPLEX_UNIT_PX.value,Number(Y.getTextSize()));let e=Number(Y.getCurrentTextColor())&16777215|1493172224;for(let n of ki)n.setBackgroundColor(e)}function um(t){if(t.timeText){if(t.timeText!==_t||Y===null)return!0;let e=V(Y.getText());if(e!==t.timeText)return qa+=1,H(cc,qa),B(`time_text_overwritten actual=${e} expected=${t.timeText}`),!0}for(let[e,n]of t.metricValues.entries()){if(tr.get(e)!==n)return!0;let r=Ve.get(e);if(r!==void 0&&V(r.getText())!==or(n,Ft(e),Pt))return!0}return!1}function pm(){if(ee===null)return!1;try{let t=ee.getContext();return Pt!==Pi(t,bt().length)}catch{return!1}}function $c(t){let e="config";try{rr(),e="statusbar";let n=vc();if(n===null){Me("waiting","statusbar_missing");return}ke=n;let r=b.use("android.view.View");$_(b.cast(n,r).getContext()),e="elements";let o=Sc(n);F_(o),e="time_area";let i=Y_(n);e="metrics";let s=Oc(n);(s||i)&&Fc(),Dc(),vi=Date.now(),ai+=1,H(dc,ai);let a=o.size>0;Me(a?"installed":"unavailable",a?"":`incomplete:${o.size}`),B(`apply reason=${t} found=${Array.from(o).join(",")} metrics=${bt().length} rebuildMetrics=${s?"yes":"no"} timeAreaChanged=${i?"yes":"no"} applyCount=${ai} mask=${Bn(Array.from(He),pn)} complete=${a}`)}catch(n){throw new Error(`${e}:${V(n)}`)}}function Dt(t){b.scheduleOnMainThread(()=>{try{$c(t)}catch(e){Me("unavailable",`apply_${t}:${V(e)}`),B(`apply_failed reason=${t} error=${V(e)}`)}})}function fm(){let t=b.use("android.view.View");if(ke===null||!b.cast(ke,t).isAttachedToWindow()||Y===null||Y.getParent()===null||Ot!==bt().join(",")){de!==null&&gt("detached"),$c("recover");return}let e=ee===null||ee.getParent()===null;if(!e&&Ve.size>0){for(let n of Ve.values())if(n.getParent()===null){e=!0;break}}if(e)try{Oc(ke)&&Fc()}catch(n){B(`metrics_recover_failed error=${V(n)}`)}}function hm(){try{if(!O_()&&de!==null&&gt("screen_off"),De!==null)try{let r=Qe(Li),o=Qe(Ai);ri(De,r,o),Ua(De,r,o,sm());let i=oi(De);i!==Ya&&(H(A_,i),Ya=i)}catch(r){B(`trip_tick_skipped error=${V(r)}`)}if(rr()){Dt("config");return}if(pm()){Dt("display");return}if(Rc(),si)return;let t=lm(),e=Date.now()-vi>=N_,n=ee!==null&&Date.now()-Ri>=I_;if(!um(t)&&!e&&!n&&mt<=0){Me(t.error?"unavailable":"installed",t.error);return}si=!0,b.scheduleOnMainThread(()=>{let r="cache_health";try{Ci()||fm(),r="text_update",Ci()&&dm(t),r="metrics_position",n?Pc("layout_watch")&&(mt=0):jc("poll_settle"),r="state",vi=Date.now(),Me(t.error?"unavailable":"installed",t.error)}catch(o){Me("unavailable",`text_refresh_${r}:${V(o)}`),B(`text_refresh_failed stage=${r} error=${V(o)}`)}finally{si=!1}})}catch(t){Me("unavailable",`text_read:${V(t)}`),B(`text_read_failed error=${V(t)}`)}}function _m(){let t=_n().use(un);J_(t);let e=t.onAttachedToWindow.overload();e.implementation=function(){e.call(this),Dt("attached")};let n=t.onThemeUpdate.overload("java.lang.String");n.implementation=function(i){n.call(this,i),b.scheduleOnMainThread(()=>{Ci()?(Dc(),_t=""):Dt("theme_recover")})};let o=_n().use(oc).handlePrivacy.overload("boolean","boolean");o.implementation=function(i,s){o.call(this,i,s),Z_()}}function Vc(t){try{_n();let e=vc();if(e===null||!b.cast(e,b.use("android.view.View")).isAttachedToWindow())throw new Error("statusbar_not_ready");rr(),De=$a(),Va(De),Ba(De,[x_]);try{Rc()}catch(n){B(`property_subscription_deferred error=${V(n)}`)}H(ac,""),H(cc,"0"),H(lc,"0"),H(dc,"0"),_m(),Me("waiting","initial_apply_pending"),Dt("initial"),setInterval(()=>b.perform(hm),1e3),B(`hooks_installed version=${xi} profile=f510s trip=${oi(De)}`)}catch(e){let n=V(e);if(t<20&&(n.includes("plugin_classloader_not_found")||n.includes("statusbar_not_ready"))){Me("waiting","systemui_initializing"),B(`initialization_wait attempt=${t+1} reason=${n}`),setTimeout(()=>b.perform(()=>Vc(t+1)),500);return}Me("unavailable",n),B(`install_failed error=${n}`)}}function mm(){if(B(`loaded version=${xi} pid=${Process.id} arch=${Process.arch}`),!b.available){B("java_bridge_loaded_but_vm_unavailable");return}b.perform(()=>{B(`java_available android=${b.androidVersion}`),Vc(0)})}setImmediate(mm);})();
/* LINGFANS_SCRIPT_ID: systemui_topbar_f510s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_topbar_f510s_hook@71225d04bbb7d806 */
/* LINGFANS_PLAN_BINDING: plan.systemui_topbar|runtime.systemui_topbar.5695e42cbb3cade6 */
