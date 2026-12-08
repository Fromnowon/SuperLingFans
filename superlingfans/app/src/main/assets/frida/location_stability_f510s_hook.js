"use strict";(()=>{var ms=Object.defineProperty;var gs=(t,e)=>{for(var n in e)ms(t,n,{get:e[n],enumerable:!0})};var Ae=[],Se=[],Sn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Sn.length;t<e;++t)Ae[t]=Sn[t],Se[Sn.charCodeAt(t)]=t;Se[45]=62;Se[95]=63;function bs(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function ys(t,e,n){return(e+n)*3/4-n}function po(t){let e=bs(t),n=e[0],r=e[1],o=new Uint8Array(ys(t,n,r)),i=0,s=r>0?n-4:n,l;for(l=0;l<s;l+=4){let a=Se[t.charCodeAt(l)]<<18|Se[t.charCodeAt(l+1)]<<12|Se[t.charCodeAt(l+2)]<<6|Se[t.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Se[t.charCodeAt(l)]<<2|Se[t.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=Se[t.charCodeAt(l)]<<10|Se[t.charCodeAt(l+1)]<<4|Se[t.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function Es(t){return Ae[t>>18&63]+Ae[t>>12&63]+Ae[t>>6&63]+Ae[t&63]}function vs(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(Es(i))}return r.join("")}function wn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(vs(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(Ae[i>>2]+Ae[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(Ae[i>>10]+Ae[i>>4&63]+Ae[i<<2&63]+"=")}return r.join("")}function pt(t,e,n,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,h=n?o-1:0,p=n?-1:1,u=t[e+h];for(h+=p,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+t[e+h],h+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+h],h+=p,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function In(t,e,n,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,h=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,f=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+h>=1?e+=p/a:e+=p*Math.pow(2,1-h),e*a>=2&&(s++,a/=2),s+h>=d?(l=0,s=d):s+h>=1?(l=(e*a-1)*Math.pow(2,o),s=s+h):(l=e*Math.pow(2,h-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)t[n+u]=s&255,u+=_,s/=256,c-=8;t[n+u-_]|=f*128}var Is={INSPECT_MAX_BYTES:50},Mn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function ke(t){if(t>Mn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Cn(t)}return mo(t,e,n)}g.poolSize=8192;function mo(t,e,n){if(typeof t=="string")return Ls(t,e);if(ArrayBuffer.isView(t))return Ns(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Nn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=As(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return mo(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function go(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Ms(t,e,n){return go(t),t<=0?ke(t):e!==void 0?typeof n=="string"?ke(t).fill(e,n):ke(t).fill(e):ke(t)}g.alloc=function(t,e,n){return Ms(t,e,n)};function Cn(t){return go(t),ke(t<0?0:Tn(t)|0)}g.allocUnsafe=function(t){return Cn(t)};g.allocUnsafeSlow=function(t){return Cn(t)};function Ls(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=bo(t,e)|0,r=ke(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Ln(t){let e=t.length<0?0:Tn(t.length)|0,n=ke(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Ns(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Nn(e.buffer,e.byteOffset,e.byteLength)}return Ln(t)}function Nn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function As(t){if(g.isBuffer(t)){let e=Tn(t.length)|0,n=ke(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?ke(0):Ln(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Ln(t.data)}function Tn(t){if(t>=Mn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Mn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function bo(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return An(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return No(t).length;default:if(o)return r?-1:An(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=bo;function Cs(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Us(this,e,n);case"utf8":case"utf-8":return Eo(this,e,n);case"ascii":return Fs(this,e,n);case"latin1":case"binary":return Ds(this,e,n);case"base64":return Ps(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Bs(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function Je(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)Je(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)Je(this,n,n+3),Je(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)Je(this,n,n+7),Je(this,n+1,n+6),Je(this,n+2,n+5),Je(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Eo(this,0,e):Cs.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=Is.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-n,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(n,r);for(let h=0;h<a;++h)if(c[h]!==d[h]){s=c[h],l=d[h];break}return s<l?-1:l<s?1:0};function yo(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:ho(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):ho(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function ho(t,e,n,r,o){let i=1,s=t.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,l/=2,n/=2}function a(d,h){return i===1?d[h]:d.readUInt16BE(h*i)}let c;if(o){let d=-1;for(c=n;c<s;c++)if(a(t,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(n+l>s&&(n=s-l),c=n;c>=0;c--){let d=!0;for(let h=0;h<l;h++)if(a(t,c+h)!==a(e,h)){d=!1;break}if(d)return c}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return yo(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return yo(this,e,n,r,!1)};function Ts(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;t[n+s]=l}return s}function xs(t,e,n,r){return Ut(An(e,t.length-n),t,n,r)}function ks(t,e,n,r){return Ut(Gs(e),t,n,r)}function Rs(t,e,n,r){return Ut(No(e),t,n,r)}function Os(t,e,n,r){return Ut($s(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Ts(this,e,n,r);case"utf8":case"utf-8":return xs(this,e,n,r);case"ascii":case"latin1":case"binary":return ks(this,e,n,r);case"base64":return Rs(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Os(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Ps(t,e,n){return e===0&&n===t.length?wn(t):wn(t.slice(e,n))}function Eo(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=n){let a,c,d,h;switch(l){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(h=(i&31)<<6|a&63,h>127&&(s=h));break;case 3:a=t[o+1],c=t[o+2],(a&192)===128&&(c&192)===128&&(h=(i&15)<<12|(a&63)<<6|c&63,h>2047&&(h<55296||h>57343)&&(s=h));break;case 4:a=t[o+1],c=t[o+2],d=t[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(h=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,h>65535&&h<1114112&&(s=h))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return js(r)}var fo=4096;function js(t){let e=t.length;if(e<=fo)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=fo));return n}function Fs(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Ds(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Us(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Hs[t[i]];return o}function Bs(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function ae(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ae(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ae(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||ae(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||ae(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||ae(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||ae(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||ae(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,Xe(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ht(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,Xe(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ht(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ae(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ae(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||ae(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||ae(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||ae(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||ae(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||ae(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,Xe(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ht(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,Xe(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&ht(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||ae(e,4,this.length),pt(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||ae(e,4,this.length),pt(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||ae(e,8,this.length),pt(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||ae(e,8,this.length),pt(this,e,!1,52,8)};function me(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;me(this,e,n,r,l,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;me(this,e,n,r,l,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function vo(t,e,n,r,o){Lo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function So(t,e,n,r,o){Lo(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return vo(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return So(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);me(this,e,n,r,a-1,-a)}let i=0,s=1,l=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[n+i-1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);me(this,e,n,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[n+i+1]!==0&&(l=1),this[n+i]=(e/s>>0)-l&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||me(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return vo(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return So(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function wo(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function Io(t,e,n,r,o){return e=+e,n=n>>>0,o||wo(t,e,n,4,34028234663852886e22,-34028234663852886e22),In(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return Io(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return Io(this,e,n,!1,r)};function Mo(t,e,n,r,o){return e=+e,n=n>>>0,o||wo(t,e,n,8,17976931348623157e292,-17976931348623157e292),In(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return Mo(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return Mo(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%l]}return this};var Ye={};function xn(t,e,n){Ye[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}xn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);xn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);xn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=_o(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=_o(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function _o(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function zs(t,e,n){Xe(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&ht(e,t.length-(n+1))}function Lo(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${n}${s}`,new Ye.ERR_OUT_OF_RANGE("value",l,t)}zs(r,o,i)}function Xe(t,e){if(typeof t!="number")throw new Ye.ERR_INVALID_ARG_TYPE(e,"number",t)}function ht(t,e,n){throw Math.floor(t)!==t?(Xe(t,n),new Ye.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new Ye.ERR_BUFFER_OUT_OF_BOUNDS:new Ye.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var Vs=/[^+/0-9A-Za-z-_]/g;function Js(t){if(t=t.split("=")[0],t=t.trim().replace(Vs,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function An(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Gs(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function $s(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function No(t){return po(Js(t))}function Ut(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Hs=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var on={};gs(on,{ArtMethod:()=>Kt,ArtStackVisitor:()=>dr,DVM_JNI_ENV_OFFSET_SELF:()=>Wo,HandleVector:()=>Et,VariableSizedHandleScope:()=>vt,backtrace:()=>Mr,deoptimizeBootImage:()=>Tr,deoptimizeEverything:()=>Cr,deoptimizeMethod:()=>Ar,ensureClassInitialized:()=>_c,getAndroidApiLevel:()=>ne,getAndroidVersion:()=>St,getApi:()=>G,getArtApexVersion:()=>br,getArtClassSpec:()=>Er,getArtFieldSpec:()=>nn,getArtMethodSpec:()=>ye,getArtThreadFromEnv:()=>rn,getArtThreadSpec:()=>nt,makeArtClassLoaderVisitor:()=>Ir,makeArtClassVisitor:()=>wr,makeMethodMangler:()=>ld,makeObjectVisitorPredicate:()=>kr,revertGlobalPatches:()=>Lr,translateMethod:()=>cd,withAllArtThreadsSuspended:()=>Sr,withRunnableArtThread:()=>we});var{pageSize:kn,pointerSize:Zs}=Process,Rn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=kn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<kn){let{free:i}=this,s=i.length,l=o?null:ptr(n-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),h=o||c.and(l).isNull();if(d&&h)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(kn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Ao(o.sub(e)),l=Ao(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Ao(t){let e=Zs===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function On(t){return new Rn(t)}function he(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var Bt={v1_0:805371904,v1_2:805372416},zt={canTagObjects:1},{pointerSize:qs}=Process,Ws={exceptions:"propagate"};function Re(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Re.prototype.deallocate=ft(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Re.prototype.getLoadedClasses=ft(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);he("EnvJvmti::getLoadedClasses",r)});Re.prototype.iterateOverInstancesOfClass=ft(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);he("EnvJvmti::iterateOverInstancesOfClass",i)});Re.prototype.getObjectsWithTags=ft(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);he("EnvJvmti::getObjectsWithTags",s)});Re.prototype.addCapabilities=ft(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function ft(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*qs).readPointer(),e,n,Ws));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Oe(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function ue(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function y(t,e){this.handle=t,this.vm=e}var Vt=Process.pointerSize,Ue=2,Ks=28,Qs=34,Ys=37,Xs=40,ea=43,ta=46,na=49,ra=52,oa=55,ia=58,sa=61,aa=64,la=67,ca=70,da=73,ua=76,pa=79,ha=82,fa=85,_a=88,ma=91,ga=114,ba=117,ya=120,Ea=123,va=126,Sa=129,wa=132,Ia=135,Ma=138,La=141,Na=95,Aa=96,Ca=97,Ta=98,xa=99,ka=100,Ra=101,Oa=102,Pa=103,ja=104,Fa=105,Da=106,Ua=107,Ba=108,za=109,Va=110,Ja=111,Ga=112,$a=145,Ha=146,Za=147,qa=148,Wa=149,Ka=150,Qa=151,Ya=152,Xa=153,el=154,tl=155,nl=156,rl=157,ol=158,il=159,sl=160,al=161,ll=162,cl={pointer:Qs,uint8:Ys,int8:Xs,uint16:ea,int16:ta,int32:na,int64:ra,float:oa,double:ia,void:sa},dl={pointer:aa,uint8:la,int8:ca,uint16:da,int16:ua,int32:pa,int64:ha,float:fa,double:_a,void:ma},ul={pointer:ga,uint8:ba,int8:ya,uint16:Ea,int16:va,int32:Sa,int64:wa,float:Ia,double:Ma,void:La},pl={pointer:Na,uint8:Aa,int8:Ca,uint16:Ta,int16:xa,int32:ka,int64:Ra,float:Oa,double:Pa},hl={pointer:ja,uint8:Fa,int8:Da,uint16:Ua,int16:Ba,int32:za,int64:Va,float:Ja,double:Ga},fl={pointer:$a,uint8:Ha,int8:Za,uint16:qa,int16:Wa,int32:Ka,int64:Qa,float:Ya,double:Xa},_l={pointer:el,uint8:tl,int8:nl,uint16:rl,int16:ol,int32:il,int64:sl,float:al,double:ll},To={exceptions:"propagate"},Pn=null,Hn=[];y.dispose=function(t){Hn.forEach(t.deleteGlobalRef,t),Hn=[]};function Ge(t){return Hn.push(t),t}function Jt(t){return Pn===null&&(Pn=t.handle.readPointer()),Pn}function T(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(Jt(this).add(t*Vt).readPointer(),e,n,To));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}y.prototype.getVersion=T(4,"int32",["pointer"],function(t){return t(this.handle)});y.prototype.findClass=T(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});y.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,ml(this.vm,e)),o};function ml(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}y.prototype.fromReflectedMethod=T(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.fromReflectedField=T(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.toReflectedMethod=T(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});y.prototype.getSuperclass=T(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.isAssignableFrom=T(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});y.prototype.toReflectedField=T(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});y.prototype.throw=T(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.exceptionOccurred=T(15,"pointer",["pointer"],function(t){return t(this.handle)});y.prototype.exceptionDescribe=T(16,"void",["pointer"],function(t){t(this.handle)});y.prototype.exceptionClear=T(17,"void",["pointer"],function(t){t(this.handle)});y.prototype.pushLocalFrame=T(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.popLocalFrame=T(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.newGlobalRef=T(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.deleteGlobalRef=T(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});y.prototype.deleteLocalRef=T(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});y.prototype.isSameObject=T(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});y.prototype.newLocalRef=T(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.allocObject=T(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.getObjectClass=T(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.isInstanceOf=T(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});y.prototype.getMethodId=T(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});y.prototype.getFieldId=T(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});y.prototype.getIntField=T(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});y.prototype.getStaticMethodId=T(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});y.prototype.getStaticFieldId=T(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});y.prototype.getStaticIntField=T(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});y.prototype.getStringLength=T(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.getStringChars=T(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.releaseStringChars=T(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});y.prototype.newStringUtf=T(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});y.prototype.getStringUtfChars=T(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.releaseStringUtfChars=T(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});y.prototype.getArrayLength=T(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.newObjectArray=T(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});y.prototype.getObjectArrayElement=T(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});y.prototype.setObjectArrayElement=T(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});y.prototype.newBooleanArray=T(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newByteArray=T(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newCharArray=T(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newShortArray=T(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newIntArray=T(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newLongArray=T(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newFloatArray=T(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.newDoubleArray=T(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});y.prototype.getBooleanArrayElements=T(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getByteArrayElements=T(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getCharArrayElements=T(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getShortArrayElements=T(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getIntArrayElements=T(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getLongArrayElements=T(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getFloatArrayElements=T(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.getDoubleArrayElements=T(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});y.prototype.releaseBooleanArrayElements=T(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseByteArrayElements=T(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseCharArrayElements=T(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseShortArrayElements=T(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseIntArrayElements=T(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseLongArrayElements=T(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseFloatArrayElements=T(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.releaseDoubleArrayElements=T(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ue)});y.prototype.getByteArrayRegion=T(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setBooleanArrayRegion=T(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setByteArrayRegion=T(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setCharArrayRegion=T(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setShortArrayRegion=T(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setIntArrayRegion=T(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setLongArrayRegion=T(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setFloatArrayRegion=T(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.setDoubleArrayRegion=T(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});y.prototype.registerNatives=T(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});y.prototype.monitorEnter=T(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.monitorExit=T(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.getDirectBufferAddress=T(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});y.prototype.getObjectRefType=T(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Co=new Map;function Gt(t,e,n,r){return qn(this,"p",bl,t,e,n,r)}function Zn(t,e,n,r){return qn(this,"v",yl,t,e,n,r)}function gl(t,e,n,r){return qn(this,"n",El,t,e,n,r)}function qn(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=Co.get(l);return a===void 0&&(a=n(t,r,o,i,To),Co.set(l,a)),a}function bl(t,e,n,r,o){return new NativeFunction(Jt(t).add(e*Vt).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function yl(t,e,n,r,o){return new NativeFunction(Jt(t).add(e*Vt).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function El(t,e,n,r,o){return new NativeFunction(Jt(t).add(e*Vt).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}y.prototype.constructor=function(t,e){return Zn.call(this,Ks,"pointer",t,e)};y.prototype.vaMethod=function(t,e,n){let r=cl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Zn.call(this,r,t,e,n)};y.prototype.nonvirtualVaMethod=function(t,e,n){let r=dl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return gl.call(this,r,t,e,n)};y.prototype.staticVaMethod=function(t,e,n){let r=ul[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Zn.call(this,r,t,e,n)};y.prototype.getField=function(t){let e=pl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Gt.call(this,e,t,[])};y.prototype.getStaticField=function(t){let e=fl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Gt.call(this,e,t,[])};y.prototype.setField=function(t){let e=hl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Gt.call(this,e,"void",[t])};y.prototype.setStaticField=function(t){let e=_l[t];if(e===void 0)throw new Error("Unsupported type: "+t);return Gt.call(this,e,"void",[t])};var jn=null;y.prototype.javaLangClass=function(){if(jn===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);jn={handle:Ge(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return jn};var Fn=null;y.prototype.javaLangObject=function(){if(Fn===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);Fn={handle:Ge(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return Fn};var Dn=null;y.prototype.javaLangReflectConstructor=function(){if(Dn===null){let t=this.findClass("java/lang/reflect/Constructor");try{Dn={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Dn};var Un=null;y.prototype.javaLangReflectMethod=function(){if(Un===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);Un={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return Un};var Bn=null;y.prototype.javaLangReflectField=function(){if(Bn===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);Bn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return Bn};var zn=null;y.prototype.javaLangReflectTypeVariable=function(){if(zn===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);zn={handle:Ge(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return zn};var Vn=null;y.prototype.javaLangReflectWildcardType=function(){if(Vn===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);Vn={handle:Ge(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Vn};var Jn=null;y.prototype.javaLangReflectGenericArrayType=function(){if(Jn===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{Jn={handle:Ge(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Jn};var Gn=null;y.prototype.javaLangReflectParameterizedType=function(){if(Gn===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);Gn={handle:Ge(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return Gn};var $n=null;y.prototype.javaLangString=function(){if($n===null){let t=this.findClass("java/lang/String");try{$n={handle:Ge(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return $n};y.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};y.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};y.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};y.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};y.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};y.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};y.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var xo=65542,et=Process.pointerSize,Wn=Process.getCurrentThreadId(),$e=new Map,_t=new Map;function Ce(t){let e=t.vm,n=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(l.add(4*et).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*et).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*et).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),h=d!==null;h||(d=this.attachCurrentThread(),$e.set(a,!0)),this.link(a,d);try{return l(d)}finally{let p=a===Wn;if(p||this.unlink(a),!h&&!p){let u=$e.get(a);$e.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(et);return he("VM::AttachCurrentThread",n(e,l,NULL)),new y(l.readPointer(),this)},this.detachCurrentThread=function(){he("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();$e.has(l)&&$e.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(et),c=o(e,a,xo);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return he("VM::GetEnv",c),new y(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(xo);return l===null?null:new y(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(et);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=_t.get(l);c===void 0?_t.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=_t.get(l);a[1]===1?_t.delete(l):a[1]--};function s(l){let a=_t.get(l);return a===void 0?null:a[0]}i.call(this)}Ce.dispose=function(t){$e.get(Wn)===!0&&($e.delete(Wn),t.detachCurrentThread())};var vl=4,I=Process.pointerSize,{readU32:Sl,readPointer:wl,writeU32:Il,writePointer:Ml}=NativePointer.prototype,Ll=1,Nl=8,Al=16,qt=256,Cl=524288,Tl=2097152,qo=1073741824,xl=524288,kl=134217728,ko=1048576,Rl=2097152,Ol=268435456,Pl=268435456,jl=0,sr=3,ar=5,gr=ptr(1).not(),Fl=2147467263,Dl=4294963200,tn=17*I,Ul=18*I,Wo=12,Bl=112,zl=116,Vl=0,Qn=56,Ro=4,Jl=8,Gl=10,$l=12,Hl=14,Zl=28,ql=36,Wl=0,Kl=1,Ql=2,Yl=3,Xl=4,ec=5,tc=6,nc=7,Oo=2147483648,rc=28,yt=3*I,oc=3*I,ic=1,sc=1,Ko=ue(gc),ac=ue(Tc),ye=ue(kc),nt=ue(Rc),lc=ue(Oc),cc=ue(Jc),St=ue(Dc),Qo=ue(Uc),ne=ue(Bc),br=ue(zc),dc=ue(Zc),uc=Process.arch==="ia32"?Rd:kd,Q={exceptions:"propagate"},mt={},Yn=null,Xn=null,Yo=null,ie=null,yr=[],Wt=new Map,Xo=[],er=null,Po=0,jo=!1,Fo=!1,gt=null,pc=[],tr=null,$t=null;function G(){return Yn===null&&(Yn=hc()),Yn}function hc(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,f=_.findExportByName(u);return f===null&&(f=_.findSymbolByName(u)),f},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],Q)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ne()>=26?_=uc(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],Q),this["art::JavaVMExt::DecodeGlobal"]=function(f,m,b){return _(f,b)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],Q);this["art::ThreadList::SuspendAll"]=function(f,m,b){return _(f)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],Q);this["art::ClassLinker::VisitClasses"]=function(f,m){_(f,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],Q);this["art::gc::Heap::GetInstances"]=function(f,m,b,E,S){_(f,m,b,0,E,S)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=Zt(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Hc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=Zt(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=Zt(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=Zt(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],Q)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],Q);this["art::mirror::Object::Clone"]=function(f,m){let b=NULL;return _(f,m,b)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],Q);this["art::mirror::Object::Clone"]=function(f,m){return _(f,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],Q);this["art::Instrumentation::DeoptimizeEverything"]=function(f,m){_(f)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let f=o.find(u);f!==null?typeof _=="function"?_.call(o,f):o[_[0]]=new NativeFunction(f,_[1],_[2],Q):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let f=o.find(u);f!==null?_.call(o,f):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(I),h=Memory.alloc(vl);if(he("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,h)),h.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ne(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let f=o.vm.add(I).readPointer();o.artRuntime=f;let m=Ko(o),b=m.offset,E=b.instrumentation;o.artInstrumentation=E!==null?f.add(E):null,br()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=f.add(b.heap).readPointer(),o.artThreadList=f.add(b.threadList).readPointer();let w=f.add(b.classLinker).readPointer(),R=xc(f,m).offset,A=w.add(R.quickResolutionTrampoline).readPointer(),x=w.add(R.quickImtConflictTrampoline).readPointer(),k=w.add(R.quickGenericJniTrampoline).readPointer(),v=w.add(R.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:w,quickResolutionTrampoline:A,quickImtConflictTrampoline:x,quickGenericJniTrampoline:k,quickToInterpreterBridgeTrampoline:v};let L=new Ce(o);o.artQuickGenericJniTrampoline=nr(k,L),o.artQuickToInterpreterBridge=nr(v,L),o.artQuickResolutionTrampoline=nr(A,L),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Ld(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Nd(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ie=Kc(o,L),xd(o);let O=null;Object.defineProperty(o,"jvmti",{get(){return O===null&&(O=[fc(L,this.artRuntime)]),O[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],Q),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],Q),Yo=r?hr:fr,o}function fc(t,e){let n=null;return t.perform(()=>{let r=G().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(I);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Bt.v1_2|1073741824,a=t.tryGetEnvHandle(l);if(a===null)return;n=new Re(a,t);let c=Memory.alloc(8);c.writeU64(zt.canTagObjects),n.addCapabilities(c)!==0&&(n=null)}),n}function _c(t,e){G().flavor==="art"&&t.getClassName(e)}function mc(t){return{offset:I===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function gc(t){let e=t.vm,n=t.artRuntime,r=I===4?200:384,o=r+100*I,i=ne(),s=Qo(),{isApiLevel34OrApexEquivalent:l}=t,a=null;for(let d=r;d!==o;d+=I)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||l?(p=[d-4*I],u=d-I):i>=30||s==="R"?(p=[d-3*I,d-4*I],u=d-I):i>=29?p=[d-2*I]:i>=27?p=[d-yt-3*I]:p=[d-yt-2*I];for(let _ of p){let f=_-I,m=f-I,b;l?b=m-9*I:i>=24?b=m-8*I:i>=23?b=m-7*I:b=m-4*I;let E={offset:{heap:b,threadList:m,internTable:f,classLinker:_,jniIdManager:u}};if(ei(n,E)!==null){a=E;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=br()>=36e7;return a.offset.instrumentation=c?wc(t):yc(t),a.offset.jniIdsIndirection=Nc(t),a}var bc={ia32:Do,x64:Do,arm:Ec,arm64:vc};function yc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Oe(e,bc[Process.arch],{limit:30})}function Do(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function Ec(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function vc(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Sc={ia32:Uo,x64:Uo,arm:Ic,arm64:Mc};function wc(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Oe(e,Sc[Process.arch],{limit:30})}function Uo(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Ic(t){return null}function Mc(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Lc={ia32:Bo,x64:Bo,arm:Ac,arm64:Cc};function Nc(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Oe(e,Lc[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Bo(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Ac(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Cc(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Tc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${I}-${ne()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function xc(t,e){let n=ei(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function ei(t,e){if(Xn!==null)return Xn;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=I===4?100:200,l=s+100*I,a=ne(),c=null;for(let d=s;d!==l;d+=I)if(o.add(d).readPointer().equals(i)){let p;a>=30||Qo()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*I,_;a>=23?_=u-2*I:_=u-3*I,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-I,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+I}};break}return c!==null&&(Xn=c),c}function Er(t){let n=null;return t.perform(r=>{let o=nn(t),i=ye(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:I,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,_)=>{let f=p.add(u).readPointer();if(f.isNull())return null;let m=_===4?f.readU32():f.readU64().valueOf();return m<=0?null:{length:m,data:f.add(_)}},c=(p,u,_,f)=>{try{let m=a(p,u,f.artArrayLengthSize);if(m===null)return!1;let b=Math.min(m.length,f.artArrayMax);for(let E=0;E!==b;E++)if(m.data.add(E*f.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),h=r.newGlobalRef(d);try{let p;we(t,r,k=>{p=G()["art::JavaVMExt::DecodeGlobal"](t,k,h)});let u=Jo(r.getFieldId(h,"name","Ljava/lang/String;")),_=Jo(r.getStaticFieldId(h,"MAX_PRIORITY","I")),f=-1,m=-1;for(let k=0;k!==256;k+=4)f===-1&&c(p,k,_,s)&&(f=k),m===-1&&c(p,k,u,s)&&(m=k);if(m===-1||f===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let b=m!==f?f:0,E=m,S=-1,w=Nr(r.getMethodId(h,"getName","()Ljava/lang/String;"));for(let k=0;k!==256;k+=4)S===-1&&c(p,k,w,l)&&(S=k);if(S===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let R=-1,x=a(p,S,l.artArrayLengthSize).length;for(let k=S;k!==256;k+=4)if(p.add(k).readU16()===x){R=k;break}if(R===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:E,methods:S,sfields:b,copiedMethodsOffset:R}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(h)}}),n}function kc(t){let e=G(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Nr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ne(),d=c<=21?8:I,h=Ll|Nl|Al|qt,p=~(qo|Ol|Rl)>>>0,u=null,_=null,f=2;for(let E=0;E!==64&&f!==0;E+=4){let S=i.add(E);if(u===null){let w=S.readPointer();w.compare(l)>=0&&w.compare(a)<0&&(u=E,f--)}_===null&&(S.readU32()&p)===h&&(_=E,f--)}if(f!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:c<=21?m+32:m+I,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function nn(t){let e=ne();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Rc(t){let e=ne(),n;return t.perform(r=>{let o=rn(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,h=null;for(let p=144;p!==256;p+=I)if(o.add(p).readPointer().equals(i)){l=p-6*I,d=p-4*I,h=p+2*I,e<=22&&(l-=I,s=l-I-9*8-3*4,a=p+6*I,d-=I,h-=I),c=p+9*I,e<=22&&(c+=2*I+4,I===8&&(c+=4)),e>=23&&(c+=I);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:h}}}),n}function Oc(){return ne()>=23?{offset:{topQuickFrame:0,link:I}}:{offset:{topQuickFrame:2*I,link:0}}}var Pc={ia32:zo,x64:zo,arm:jc,arm64:Fc};function nr(t,e){let n;return e.perform(r=>{let o=rn(r),i=Pc[Process.arch],s=Instruction.parse(t),l=i(s);l!==null?n=o.add(l).readPointer():n=t}),n}function zo(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function jc(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Fc(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function rn(t){return t.handle.add(I).readPointer()}function Dc(){return vr("ro.build.version.release")}function Uc(){return vr("ro.build.version.codename")}function Bc(){return parseInt(vr("ro.build.version.sdk"),10)}function zc(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?n.set(l,s.split("@")[1]):e=l}let r=n.get(e);return r!==void 0?parseInt(r):Vo()}catch{return Vo()}}function Vo(){return ne()*1e7}var rr=null,Vc=92;function vr(t){rr===null&&(rr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],Q));let e=Memory.alloc(Vc);return rr(Memory.allocUtf8String(t),e),e.readUtf8String()}function we(t,e,n){let r=cc(t,e),o=rn(e).toString();if(mt[o]=n,r(e.handle),mt[o]!==void 0)throw delete mt[o],new Error("Unable to perform state transition; please file a bug")}function Jc(t,e){let n=new NativeCallback(Gc,"void",["pointer"]);return ri(t,e,n)}function Gc(t){let e=t.toString(),n=mt[e];delete mt[e],n(t)}function Sr(t){let e=G(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var lr=class{constructor(e){let n=Memory.alloc(4*I),r=n.add(I);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*I).writePointer(o),this.handle=n,this._onVisit=o}};function wr(t){return G()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new lr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var cr=class{constructor(e){let n=Memory.alloc(4*I),r=n.add(I);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*I).writePointer(o),this.handle=n,this._onVisit=o}};function Ir(t){return new cr(t)}var $c={"include-inlined-frames":0,"skip-inlined-frames":1},dr=class{constructor(e,n,r,o=0,i=!0){let s=G(),l=512,a=3*I,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,n,$c[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let h=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*I).writePointer(h),this.handle=c,this._onVisitFrame=h;let p=c.add(I===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(I),this._curQuickFramePc=p.add(2*I),this._curOatQuickMethodHeader=p.add(3*I),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){G()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Kt(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new Xt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Kt=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new Xt;return G()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Hc(t){return function(e){let n=Memory.alloc(12);return dc(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Zc(t){let e=NULL;switch(Process.arch){case"ia32":e=tt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=tt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=tt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=tt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],Q)}var qc={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},ur={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function tt(t,e){er===null&&(er=Memory.alloc(Process.pageSize));let n=er.add(Po),r=Process.arch,o=ur[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Po+=t,r==="arm"?n.or(1):n}function Wc(t,e){Qc(e),nd(e)}function Kc(t,e){let n=nt(e).offset,r=lc().offset,o=`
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
`,i=8,s=I,l=I,a=I,d=Memory.alloc(i+s+l+a),h=d.add(i),p=h.add(s),u=p.add(l),_=t.find(I===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),f=new CModule(o,{lock:d,methods:h,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:f,replacedMethods:{isReplacement:new NativeFunction(f.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(f.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(f.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(f.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(f.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(f.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:f.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:f.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:f.on_art_method_get_oat_quick_method_header,prettyMethod:f.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:f.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:f.on_leave_gc_concurrent_copying_copying_phase}}}}}function Qc(t){Fo||(Fo=!0,Yc(t),Xc(),ed(),td())}function Yc(t){let e=G();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Yt(r);o.activate(t),Xo.push(o)})}function Xc(){let t=G(),e=ne(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ie.hooks.Interpreter.doCall)}function ed(){let t=G(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=ye(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){ie.replacedMethods.synchronize(i,r,o)}})}function td(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=G(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=ye(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ie.replacedMethods.synchronize(c,l,a)});return}}function nd(t){if(jo)return;if(jo=!0,!od()){let{getOatQuickMethodHeaderImpl:i}=ie;if(i===null)return;try{Interceptor.replace(i,ie.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ne(),n=null,r=G();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,ie.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ie.hooks.Gc.runFlip)}var rd={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:or},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:or},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:or}],instrument:sd},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:ir},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:ir},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:ir}],instrument:ad}};function or({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,l=Instruction.parse(n.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,h;return l.mnemonic==="beq"?(d=c,h=a):(d=a,h=c),Oe(d.or(1),p,{limit:3});function p(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:f,disp:m}=u.operands[1].value;return f===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:h}}:null}}function ir({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),l=ptr(s.operands[0].value),a=t.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Oe(c,h,{limit:3});function h(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:_}=p.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function od(){if(ne()<31)return!1;let t=rd[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=id})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of G().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function id(){return{}}var Qt=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function sd({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let h=["r0","r1","r2","r3"];a.putPushRegs(h),a.putCallAddressWithArguments(ie.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(h);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),yr.push(new Qt(t,s,i)),Memory.patchCode(t,s,l=>{let a=new ThumbWriter(l,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function ad({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],h=d.length;for(let _=0;_!==h;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ie.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=h-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let p=c.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),yr.push(new Qt(t,e,s)),Memory.patchCode(t,e,l=>{let a=new Arm64Writer(l,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function ld(t){return new Yo(t)}function cd(t){return ie.replacedMethods.translate(t)}function Mr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return gt===null&&(gt=dd(t,r)),gt.backtrace(r,n)}function dd(t,e){let n=G(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:ie.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],Q),s=new NativeFunction(o._destroy,"void",["pointer"],Q),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=ri(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let _=i(p,u),f=new pr(_);return Script.bindWeak(f,h.bind(null,_)),f};function h(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(c(p).readUtf8String()),o}var pr=class{constructor(e){this.handle=e}get id(){return gt.getId(this.handle)}get frames(){return gt.getFrames(this.handle)}};function Lr(){Wt.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),Wt.clear();for(let t of Xo.splice(0))t.deactivate();for(let t of yr.splice(0))t.revert()}function Nr(t){return ti(t,"art::jni::JniIdManager::DecodeMethodId")}function Jo(t){return ti(t,"art::jni::JniIdManager::DecodeFieldId")}function ti(t,e){let n=G(),r=Ko(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==jl){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var ud={ia32:pd,x64:hd,arm:fd,arm64:_d};function pd(t,e,n,r,o){let i=nt(o).offset,s=ye(o).offset,l;return Memory.patchCode(t,128,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),h=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(h),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ie.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function hd(t,e,n,r,o){let i=nt(o).offset,s=ye(o).offset,l;return Memory.patchCode(t,256,a=>{let c=new X86Writer(a,{pc:t}),d=new X86Relocator(e,c),h=[15,174,4,36],p=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(h),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ie.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(p),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function fd(t,e,n,r,o){let i=ye(o).offset,s=e.and(gr),l;return Memory.patchCode(t,128,a=>{let c=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,c),h=[45,237,16,10],p=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(h),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ie.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(p),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<n&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function _d(t,e,n,{availableScratchRegs:r},o){let i=ye(o).offset,s;return Memory.patchCode(t,256,l=>{let a=new Arm64Writer(l,{pc:t}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ie.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<n&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var md={ia32:Go,x64:Go,arm:gd,arm64:bd};function Go(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function gd(t,e,n){let r=t.and(gr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function bd(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var yd={ia32:5,x64:16,arm:8,arm64:16},Yt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(gr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=ur[Process.arch],o=qc[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),h=new Set(c),{read:p,written:u}=l.input.regsAccessed;for(let _ of[p,u])for(let f of _){let m;f.startsWith("w")?m="x"+f.substring(1):m=f,h.delete(m)}if(h.size===0)break;a=d,c=h}while(a<e&&!l.eoi);n.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){$t===null&&($t=On(I===4?128:256));let e=yd[Process.arch],n,r,o=1,i={};if(I===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Fl):Process.arch==="arm64"&&(n=8,s=Dl,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=$t.allocateSlice(r,o),i}_destroyTrampoline(){$t.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=ud[Process.arch],l=s(r,o,i,n,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=md[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=ur[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function Ed(t){let e=G(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var hr=class{constructor(e){let n=Nr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=$o(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Pl)!==0&&vd()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*I).readPointer(),this.originalMethod=$o(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=wd(c,o);this.replacementMethodId=d,Ht(d,{jniCode:e,accessFlags:(a&~(Tl|Cl|ko)|qt|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let h=qo|kl|ko;(a&qt)===0&&(h|=xl),Ht(c,{accessFlags:(a&~h|s)>>>0},o);let p=this.originalMethod.quickCode;if(l!==null&&p.equals(l)&&Ht(c,{quickCode:i.artQuickToInterpreterBridge},o),!Ed(p)){let u=new Yt(p);u.activate(o),this.interceptor=u}ie.replacedMethods.set(c,d),Wc(c,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;Ht(n,this.originalMethod,e),ie.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function vd(){return ne()<28}function $o(t,e){let r=ye(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=t.add(s),a=i==="accessFlags"?Sl:wl;return o[i]=a.call(l),o},{})}function Ht(t,e,n){let o=ye(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=t.add(s);(i==="accessFlags"?Il:Ml).call(l,e[i])})}var fr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Qn);let l=r.reduce((p,u)=>p+u.size,0);n&&l++;let a=(s.add(Ro).readU32()|qt)>>>0,c=l,d=0,h=l;s.add(Ro).writeU32(a),s.add(Gl).writeU16(c),s.add($l).writeU16(d),s.add(Hl).writeU16(h),s.add(ql).writeU32(Sd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Qn)}resolveTarget(e,n,r,o){let i=r.handle.add(Wo).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let l;n?l=s.add(Vl).readPointer():l=s;let a=l.toString(16),c=Wt.get(a);if(c===void 0){let p=l.add(zl),u=l.add(Bl),_=p.readPointer(),f=u.readS32(),m=f*I,b=Memory.alloc(2*m);Memory.copy(b,_,m),p.writePointer(b),c={classObject:l,vtablePtr:p,vtableCountPtr:u,vtable:_,vtableCount:f,shadowVtable:b,shadowVtableCount:f,targetMethods:new Map},Wt.set(a,c)}let d=this.methodId.toString(16),h=c.targetMethods.get(d);if(h===void 0){h=Memory.dup(this.originalMethod,Qn);let p=c.shadowVtableCount++;c.shadowVtable.add(p*I).writePointer(h),h.add(Jl).writeU16(p),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,h)}return h}};function Sd(t){if(Process.arch!=="ia32")return Oo;let e=t.add(Zl).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Oo;let n;switch(e[0]){case"V":n=Wl;break;case"F":n=Kl;break;case"D":n=Ql;break;case"J":n=Yl;break;case"Z":case"B":n=nc;break;case"C":n=tc;break;case"S":n=ec;break;default:n=Xl;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<rc|r}function wd(t,e){let n=G();if(ne()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,ye(e).size)}function Ar(t,e,n){ni(t,e,ar,n)}function Cr(t,e){ni(t,e,sr)}function Tr(t,e){let n=G();if(ne()<26)throw new Error("This API is only available on Android >= 8.0");we(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function ni(t,e,n,r){let o=G();if(ne()<24)throw new Error("This API is only available on Android >= 7.0");we(t,e,i=>{if(ne()<30){if(!o.isJdwpStarted()){let l=Id(o);pc.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+I);switch(s.writeU32(n),n){case sr:break;case ar:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(ac().offset.deoptimizationEnabled).readU8()||l(s)),n){case sr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case ar:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var _r=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Ho(),i=Ho();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Id(t){let e=new _r;t["art::Dbg::SetJdwpAllowed"](1);let n=Md();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Md(){let t=ne()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+yt+2,l=Memory.alloc(s);return l.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(yt).writeU16(i),l}function Ho(){tr===null&&(tr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(tr(ic,sc,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Ld(t){let e=mc().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(n,c);try{return o(r,l,d)}finally{s(n,c)}}}function Nd(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Ad={ia32:Zo,x64:Zo,arm:Cd,arm64:Td};function ri(t,e,n){let r=G(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(tn).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(Ul).readPointer();let c=Ad[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,h=nt(t).offset,p=h.exception,u=new Set,_=h.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let f=h.throwLocation;f!==null&&(u.add(f),u.add(f+I),u.add(f+2*I));let m=65536,b=Memory.alloc(m);return Memory.patchCode(b,m,E=>{d=c(E,b,i,l,p,u,n)}),d._code=b,d._callback=n,d}function Zo(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let f=c.shift();if(Object.values(l).some(({begin:R,end:A})=>f.compare(R)>=0&&f.compare(A)<0))continue;let b=f.toString(),E={begin:f},S=null,w=!1;do{if(f.equals(r)){w=!0;break}let R=Instruction.parse(f);S=R;let A=l[R.address.toString()];if(A!==void 0){delete l[A.begin.toString()],l[b]=A,A.begin=E.begin,E=null;break}let x=null;switch(R.mnemonic){case"jmp":x=ptr(R.operands[0].value),w=!0;break;case"je":case"jg":case"jle":case"jne":case"js":x=ptr(R.operands[0].value);break;case"ret":w=!0;break}x!==null&&(a.add(x.toString()),c.push(x),c.sort((k,v)=>k.compare(v))),f=R.next}while(!w);E!==null&&(E.end=S.address.add(S.size),l[b]=E)}let d=Object.keys(l).map(f=>l[f]);d.sort((f,m)=>f.begin.compare(m.begin));let h=l[n.toString()];d.splice(d.indexOf(h),1),d.unshift(h);let p=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(f=>{let m=f.end.sub(f.begin).toInt32(),b=new X86Relocator(f.begin,p),E;for(;(E=b.readOne())!==0;){let S=b.input,{mnemonic:w}=S,R=S.address.toString();a.has(R)&&p.putLabel(R);let A=!0;switch(w){case"jmp":p.putJmpNearLabel(ge(S.operands[0])),A=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(w,ge(S.operands[0]),"no-hint"),A=!1;break;case"mov":{let[x,k]=S.operands;if(x.type==="mem"&&k.type==="imm"){let v=x.value,L=v.disp;if(L===o&&k.value.valueOf()===0){if(_=v.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),I===4)p.putAndRegU32("esp",4294967280);else{let O=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(O,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",O)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,A=!1}else i.has(L)&&v.base===_&&(A=!1)}break}case"call":{let x=S.operands[0];x.type==="mem"&&x.value.disp===tn&&(I===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,A=!1);break}}if(A?b.writeAll():b.skipOne(),E===m)break}b.dispose()}),p.dispose(),u||xr(),new NativeFunction(e,"void",["pointer"],Q)}function Cd(t,e,n,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[n];for(;d.length>0;){let b=d.shift();if(Object.values(l).some(({begin:L,end:O})=>b.compare(L)>=0&&b.compare(O)<0))continue;let S=b.and(c),w=S.toString(),R=b.and(1),A={begin:S},x=null,k=!1,v=0;do{if(b.equals(r)){k=!0;break}let L=Instruction.parse(b),{mnemonic:O}=L;x=L;let P=b.and(c).toString(),D=l[P];if(D!==void 0){delete l[D.begin.toString()],l[w]=D,D.begin=A.begin,A=null;break}let U=v===0,F=null;switch(O){case"b":F=ptr(L.operands[0].value),k=U;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":F=ptr(L.operands[0].value);break;case"cbz":case"cbnz":F=ptr(L.operands[1].value);break;case"pop.w":U&&(k=L.operands.filter(z=>z.value==="pc").length===1);break}switch(O){case"it":v=1;break;case"itt":v=2;break;case"ittt":v=3;break;case"itttt":v=4;break;default:v>0&&v--;break}F!==null&&(a.add(F.toString()),d.push(F.or(R)),d.sort((z,te)=>z.compare(te))),b=L.next}while(!k);A!==null&&(A.end=x.address.add(x.size),l[w]=A)}let h=Object.keys(l).map(b=>l[b]);h.sort((b,E)=>b.begin.compare(E.begin));let p=l[n.and(c).toString()];h.splice(h.indexOf(p),1),h.unshift(p);let u=new ThumbWriter(t,{pc:e}),_=!1,f=null,m=null;return h.forEach(b=>{let E=new ThumbRelocator(b.begin,u),S=b.begin,w=b.end,R=0;do{if(E.readOne()===0)throw new Error("Unexpected end of block");let x=E.input;S=x.address,R=x.size;let{mnemonic:k}=x,v=S.toString();a.has(v)&&u.putLabel(v);let L=!0;switch(k){case"b":u.putBLabel(ge(x.operands[0])),L=!1;break;case"beq.w":u.putBCondLabelWide("eq",ge(x.operands[0])),L=!1;break;case"bne.w":u.putBCondLabelWide("ne",ge(x.operands[0])),L=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(k.substr(1),ge(x.operands[0])),L=!1;break;case"cbz":{let O=x.operands;u.putCbzRegLabel(O[0].value,ge(O[1])),L=!1;break}case"cbnz":{let O=x.operands;u.putCbnzRegLabel(O[0].value,ge(O[1])),L=!1;break}case"str":case"str.w":{let O=x.operands[1].value,M=O.disp;if(M===o){f=O.base;let P=f!=="r4"?"r4":"r5",D=["r0","r1","r2","r3",P,"r9","r12","lr"];u.putPushRegs(D),u.putMrsRegReg(P,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[f]),u.putMsrRegReg("apsr-nzcvq",P),u.putPopRegs(D),_=!0,L=!1}else i.has(M)&&O.base===f&&(L=!1);break}case"ldr":{let[O,M]=x.operands;if(M.type==="mem"){let P=M.value;P.base[0]==="r"&&P.disp===tn&&(m=O.value)}break}case"blx":x.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,L=!1);break}L?E.writeAll():E.skipOne()}while(!S.add(R).equals(w));E.dispose()}),u.dispose(),_||xr(),new NativeFunction(e.or(1),"void",["pointer"],Q)}function Td(t,e,n,r,o,i,s){let l={},a=new Set,c=[n];for(;c.length>0;){let b=c.shift();if(Object.values(l).some(({begin:x,end:k})=>b.compare(x)>=0&&b.compare(k)<0))continue;let S=b.toString(),w={begin:b},R=null,A=!1;do{if(b.equals(r)){A=!0;break}let x;try{x=Instruction.parse(b)}catch(L){if(b.readU32()===0){A=!0;break}else throw L}R=x;let k=l[x.address.toString()];if(k!==void 0){delete l[k.begin.toString()],l[S]=k,k.begin=w.begin,w=null;break}let v=null;switch(x.mnemonic){case"b":v=ptr(x.operands[0].value),A=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":v=ptr(x.operands[0].value);break;case"cbz":case"cbnz":v=ptr(x.operands[1].value);break;case"tbz":case"tbnz":v=ptr(x.operands[2].value);break;case"ret":A=!0;break}v!==null&&(a.add(v.toString()),c.push(v),c.sort((L,O)=>L.compare(O))),b=x.next}while(!A);w!==null&&(w.end=R.address.add(R.size),l[S]=w)}let d=Object.keys(l).map(b=>l[b]);d.sort((b,E)=>b.begin.compare(E.begin));let h=l[n.toString()];d.splice(d.indexOf(h),1),d.unshift(h);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,f=null,m=null;return d.forEach(b=>{let E=b.end.sub(b.begin).toInt32(),S=new Arm64Relocator(b.begin,p),w;for(;(w=S.readOne())!==0;){let R=S.input,{mnemonic:A}=R,x=R.address.toString();a.has(x)&&p.putLabel(x);let k=!0;switch(A){case"b":p.putBLabel(ge(R.operands[0])),k=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(A.substr(2),ge(R.operands[0])),k=!1;break;case"cbz":{let v=R.operands;p.putCbzRegLabel(v[0].value,ge(v[1])),k=!1;break}case"cbnz":{let v=R.operands;p.putCbnzRegLabel(v[0].value,ge(v[1])),k=!1;break}case"tbz":{let v=R.operands;p.putTbzRegImmLabel(v[0].value,v[1].value.valueOf(),ge(v[2])),k=!1;break}case"tbnz":{let v=R.operands;p.putTbnzRegImmLabel(v[0].value,v[1].value.valueOf(),ge(v[2])),k=!1;break}case"str":{let v=R.operands,L=v[0].value,O=v[1].value,M=O.disp;L==="xzr"&&M===o?(f=O.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",f),p.putBlImm(u),p.putPopRegReg("x0","lr"),_=!0,k=!1):i.has(M)&&O.base===f&&(k=!1);break}case"ldr":{let v=R.operands,L=v[1].value;L.base[0]==="x"&&L.disp===tn&&(m=v[0].value);break}case"blr":R.operands[0].value===m&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,k=!1);break}if(k?S.writeAll():S.skipOne(),w===E)break}S.dispose()}),p.dispose(),_||xr(),new NativeFunction(e,"void",["pointer"],Q)}function xr(){throw new Error("Unable to parse ART internals; please file a bug")}function xd(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ie.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function ge(t){return ptr(t.value).toString()}function kd(t,e){return new NativeFunction(t,"pointer",e,Q)}function Rd(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),Q);return function(){let r=Memory.alloc(I);return n(r,...arguments),r.readPointer()}}function Zt(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=tt(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=tt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),Q),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),Q);return r.impl=t,r}}}var Xt=class{constructor(){this.handle=Memory.alloc(yt)}dispose(){let[e,n]=this._getData();n||G().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*I).readPointer(),n]}},mr=class{$delete(){this.dispose(),G().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(I),this._storage=e.add(2*I),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){G().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Et=class t extends mr{static $new(){let e=new t(G().$new(oc));return e.init(),e}constructor(e){super(e,I)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(I);return e}},Od=0,oi=I,ii=oi+4,Pd=-1,en=class t{$delete(){this.dispose(),G().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Od),this._numberOfReferences=e.add(oi)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},si=Ud(ii),ai=si+I,jd=ai+I,vt=class t extends en{static $new(e,n){let r=new t(G().$new(jd));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(si),this._currentScope=e.add(ai);let o=(64-I-4-4)/4;this._scopeLayout=bt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(nt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Pd),this.self=e,this.currentScope=bt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new bt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},bt=class t extends en{static $new(e){let n=new t(G().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=ii,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Fd={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,h)=>{c.add(h*2).writeU16(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,h)=>{c.add(h*4).writeU32(d)}),c.add(s).writeS32(t),c.add(l).writePointer(o)}),r}};function kr(t,e){return(Fd[Process.arch]||Dd)(t,e)}function Dd(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Ud(t){let e=t%I;return e!==0?t+I-e:t}var Bd=4,{pointerSize:V}=Process,zd=256,Vd=65536,Jd=131072,Gd=33554432,$d=67108864,Hd=134217728,He={exceptions:"propagate"},ui=ue(iu),Zd=ue(au),qd=ue(nu),Rr=null,Or=!1,sn=new Map,wt=new Map;function Te(){return Rr===null&&(Rr=Wd()),Rr}function Wd(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],He);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],He),d=0;this["Method::clear_code"]=function(h){c(h,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],He);this["ConstantPoolCache::adjust_method_entries"]=function(d,h,p){c(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],He);this["ConstantPoolCache::adjust_method_entries"]=function(d,h,p){c(d,h,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],He)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},h=a.variables||{},p=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(f,m){return f[m.name]=m,f},{}),_=c.enumerateSymbols().reduce(function(f,m){return f[m.name]=m,f},u);Object.keys(d).forEach(function(f){let m=_[f];if(m!==void 0){let b=d[f];typeof b=="function"?b.call(n,m.address):n[b[0]]=new NativeFunction(m.address,b[1],b[2],He)}else p.has(f)||o.push(f)}),Object.keys(h).forEach(function(f){let m=_[f];m!==void 0?h[f].call(n,m.address):p.has(f)||o.push(f)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(V),s=Memory.alloc(Bd);if(he("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,h]]of Object.entries(l)){let p=Module.findGlobalExportByName(c);if(p===null&&(p=DebugSymbol.fromName(c).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);n[a]=new NativeFunction(p,d,h,He)}return n.jvmti=Kd(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Yd(n)),n}function Kd(t){let e=new Ce(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(Bt.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Re(r,e);let o=Memory.alloc(8);o.writeU64(zt.canTagObjects);let i=n.addCapabilities(o);he("getEnvJvmti::AddCapabilities",i)}),n}var Qd={x64:Xd};function Yd(t){let e=null,n=Qd[Process.arch];if(n!==void 0){let o=new Ce(t).perform(i=>i.handle.readPointer().add(6*V).readPointer());e=Oe(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Xd(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function pi(t,e){}var Pr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,l=wt.get(s);l!==void 0&&(wt.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,sn.set(s,this),li(o)}revert(e){let{key:n}=this;sn.delete(n),wt.set(n,this),li(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(V);return c.writePointer(this.method),this.resolved=c,c}};function li(t){Or||(Or=!0,Script.nextTick(eu,t))}function eu(t){let e=new Map(sn),n=new Map(wt);sn.clear(),wt.clear(),Or=!1,t.perform(r=>{let o=Te(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;hi(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:h,newMethod:p}=l;c===null?(l.originalMethod=_i(a),l.newMethod=ru(a,d,i),ci(l.newMethod,h,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){ou(a);let h=a.oldMethod;h.oldMethod=d,ci(h,c,i),s=!0}})}),s&&tu(r.handle)})}function tu(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Te();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(t,NULL,50),i()||hi(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function hi(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=qd(),c=Memory.dup(o,i),d=Memory.alloc(V*25);d.writePointer(c);let h=new NativeCallback(t,"void",["pointer"]);c.add(s).writePointer(h);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function nu(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Te(),c=t.add(2*V),d=15*V,h=Memory.dup(c,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,_,f;for(let m=0;m!==d;m+=V){let b=h.add(m),E=b.readPointer();o!==void 0&&E.equals(o)||s!==void 0&&E.equals(s)||l!==void 0&&E.equals(l)?b.writePointer(p):E.equals(e)?u=m:E.equals(n)?(_=m,b.writePointer(i)):E.equals(r)&&(f=m,b.writePointer(p))}return{execute:a,emptyCallback:p,vtable:h,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:f}}function fi(t){return new Pr(t)}function ci(t,e,n){let{method:r,oldMethod:o}=t,i=Te();t.methodsArray.add(t.methodIndex*V).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*V).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Vd|Jd)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,c);let d=Memory.alloc(3*V),h=Memory.alloc(V);h.writePointer(i.doKlass),d.writePointer(h),d.add(V).writePointer(n),d.add(2*V).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(c);else{let{memberNames:_}=t;if(!_.isNull()){let f=i["MemberNameTable::adjust_method_entries"];f!==void 0&&f(_,t.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function ru(t,e,n){let r=Te(),o=_i(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|zd|Gd|$d|Hd)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*V);s.writePointer(o.method),s.add(V).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function _i(t){let e=ui(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*V,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=di(i,o,r),l=di(t,n,r);return s.oldMethod=l,s}function di(t,e,n){let r=Te(),o=ui(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),l=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(t,e),h=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),f=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),b=Zd(),E=f.add(b.methodsOffset).readPointer(),S=E.readS32(),w=E.add(V),R=e.add(o.constMethod.methodIdnumOffset).readU16(),A=t.add(o.method.vtableIndexOffset),x=A.readS32(),k=f.add(b.vtableOffset),v=f.add(b.oopMapCacheOffset).readPointer(),L=r.version>=10?f.add(b.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:f,methodsArray:w,methodsCount:S,methodIndex:R,vtableIndex:x,vtableIndexPtr:A,vtable:k,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:h,signatureHandler:p,memberNames:L,cache:m,oopMapCache:v}}function ou(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function iu(){let t=Te(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*V,i=V,s=2*V,l=3*V,a=4*V,c=n==="method:early"?V:0,d=a+c,h=d+4,p=h+4+8,u=p+V,_=c!==0?a:u,f=o-2*V,m=o-V,b=8,E=b+V,S=E+V,w=n==="const-method"?V:0,R=S+w,A=R+14,x=2*V,k=3*V;return{getAdapterPointer:w!==0?function(L,O){return O.add(S)}:function(L,O){return L.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:h,i2iEntryOffset:p,nativeFunctionOffset:f,signatureHandlerOffset:m},constMethod:{constantPoolOffset:b,stackmapDataOffset:E,sizeOffset:R,methodIdnumOffset:A},constantPool:{cacheOffset:x,instanceKlassOffset:k}}}var su={x64:lu};function au(){let{version:t,createNewDefaultVtableIndices:e}=Te(),n=su[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Oe(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*V,s=r-17*V,l=r-o*V;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function lu(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var mi=G;try{St()}catch{mi=Te}var It=mi;var cu=`#include <json-glib/json-glib.h>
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
`,du=/(.+)!([^/]+)\/?([isu]+)?/,Ie=null,bi=null,Ze=class t{static build(e,n){return gi(n),bi(e,n,r=>new t(Ie.new(e,r,n)))}static enumerateMethods(e,n,r){gi(r);let o=e.match(du);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let h;if(n.jvmti!==null){let p=Ie.enumerateMethodsJvm(i,s,rt(l),rt(a),rt(c),r);try{h=JSON.parse(p.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Ie.dealloc(p)}}else we(r.vm,r,p=>{let u=Ie.enumerateMethodsArt(i,s,rt(l),rt(a),rt(c));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:f}=n;h=JSON.parse(u.readUtf8String()).map(m=>{let b=m.loader;return m.loader=b!==0?_(f,p,ptr(b)):null,m})}finally{Ie.dealloc(u)}});return h}constructor(e){this.handle=e}has(e){return Ie.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ie.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ie.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ie.dealloc(e)}}};function gi(t){Ie===null&&(Ie=uu(t),bi=pu(Ie,t.vm))}function uu(t){let e=It(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),h=d.add(o),p=h.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),f=t.javaLangReflectMethod(),m=t.javaLangReflectField(),b=p;[n!==null?n:NULL,u,_,f.getName,f.getModifiers,m.getName,m.getModifiers].forEach(x=>{b=b.writePointer(x).add(r)});let E=p.add(s),{vm:S}=t;if(e.flavor==="art"){let x;if(n!==null)x=[0,0,0,0];else{let O=Er(S).offset;x=[O.ifields,O.methods,O.sfields,O.copiedMethodsOffset]}let k=ye(S),v=nn(S),L=E;[1,...x,k.size,k.offset.accessFlags,v.size,v.offset.accessFlags,4294967295].forEach(O=>{L=L.writeUInt(O).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((O,M)=>{O===void 0&&(O=NULL),L=L.writePointer(O).add(r)})}let w=new CModule(cu,{lock:d,models:h,java_api:p,art_api:E}),R={exceptions:"propagate"},A={exceptions:"propagate",scheduling:"exclusive"};return{handle:w,new:new NativeFunction(w.model_new,"pointer",["pointer","pointer","pointer"],R),has:new NativeFunction(w.model_has,"bool",["pointer","pointer"],A),find:new NativeFunction(w.model_find,"pointer",["pointer","pointer"],A),list:new NativeFunction(w.model_list,"pointer",["pointer"],A),enumerateMethodsArt:new NativeFunction(w.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],R),enumerateMethodsJvm:new NativeFunction(w.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],R),dealloc:new NativeFunction(w.dealloc,"void",["pointer"],A)}}function pu(t,e){let n=It();if(n.flavor!=="art")return hu;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return we(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function hu(t,e,n){return n(NULL)}function rt(t){return t?1:0}var Mt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,n)}};var Lt=1,Dr=256,yi=65536,fu=305419896,Ei=32,vi=12,Si=8,wi=8,Ii=4,Mi=4,Li=12,_u=0,mu=1,gu=2,bu=3,yu=4,Eu=5,vu=6,Su=4096,wu=4097,Iu=4099,Mu=8192,Lu=8193,Nu=8194,Au=8195,Cu=8196,Tu=8198,xu=24,ku=28,Ru=2,Ou=24,Ni=g.from([3,0,7,14,0]),jr="Ldalvik/annotation/Throws;",Pu=g.from([0]);function ju(t){let e=new Ur,n=Object.assign({},t);return e.addClass(n),e.build()}var Ur=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Uu(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:h,strings:p}=e,u=0,_=0,f=8,m=12,b=20,E=112;u+=E;let S=u,w=p.length*Mi;u+=w;let R=u,A=h.length*Ii;u+=A;let x=u,k=s.length*vi;u+=k;let v=u,L=o.length*Si;u+=L;let O=u,M=i.length*wi;u+=M;let P=u,D=n.length*Ei;u+=D;let U=u,F=c.map(C=>{let j=u;return C.offset=j,u+=4+C.items.length*4,j}),z=n.reduce((C,j)=>(j.classData.constructorMethods.forEach(Z=>{let[,W,q]=Z;(W&Dr)===0&&q>=0&&(Z.push(u),C.push({offset:u,superConstructor:q}),u+=Ou)}),C),[]);a.forEach(C=>{C.offset=u,u+=16+C.methods.length*8});let te=r.map(C=>{u=Fr(u,4);let j=u;return C.offset=j,u+=4+2*C.types.length,j}),re=l.map(C=>{u=Fr(u,4);let j=u;return C.offset=j,u+=4+2*C.types.length,j}),ce=[],X=p.map(C=>{let j=u,B=g.from(Ee(C.length)),Z=g.from(C,"utf8"),W=g.concat([B,Z,Pu]);return ce.push(W),u+=W.length,j}),se=z.map(C=>{let j=u;return u+=Ni.length,j}),ee=d.map(C=>{let j=Du(C);return C.offset=u,u+=j.length,j}),oe=n.map((C,j)=>{C.classData.offset=u;let B=Fu(C);return u+=B.length,B}),Ne=0,dt=0;u=Fr(u,4);let H=u,be=r.length+l.length,xe=4+(o.length>0?1:0)+2+c.length+z.length+a.length+(be>0?1:0)+1+se.length+d.length+n.length+1,Ve=4+xe*Li;u+=Ve;let De=u-U,Qe=u,N=g.alloc(Qe);N.write(`dex
035`),N.writeUInt32LE(Qe,32),N.writeUInt32LE(E,36),N.writeUInt32LE(fu,40),N.writeUInt32LE(Ne,44),N.writeUInt32LE(dt,48),N.writeUInt32LE(H,52),N.writeUInt32LE(p.length,56),N.writeUInt32LE(S,60),N.writeUInt32LE(h.length,64),N.writeUInt32LE(R,68),N.writeUInt32LE(s.length,72),N.writeUInt32LE(x,76),N.writeUInt32LE(o.length,80),N.writeUInt32LE(o.length>0?v:0,84),N.writeUInt32LE(i.length,88),N.writeUInt32LE(O,92),N.writeUInt32LE(n.length,96),N.writeUInt32LE(P,100),N.writeUInt32LE(De,104),N.writeUInt32LE(U,108),X.forEach((C,j)=>{N.writeUInt32LE(C,S+j*Mi)}),h.forEach((C,j)=>{N.writeUInt32LE(C,R+j*Ii)}),s.forEach((C,j)=>{let[B,Z,W]=C,q=x+j*vi;N.writeUInt32LE(B,q),N.writeUInt32LE(Z,q+4),N.writeUInt32LE(W!==null?W.offset:0,q+8)}),o.forEach((C,j)=>{let[B,Z,W]=C,q=v+j*Si;N.writeUInt16LE(B,q),N.writeUInt16LE(Z,q+2),N.writeUInt32LE(W,q+4)}),i.forEach((C,j)=>{let[B,Z,W]=C,q=O+j*wi;N.writeUInt16LE(B,q),N.writeUInt16LE(Z,q+2),N.writeUInt32LE(W,q+4)}),n.forEach((C,j)=>{let{interfaces:B,annotationsDirectory:Z}=C,W=B!==null?B.offset:0,q=Z!==null?Z.offset:0,ut=0,ve=P+j*Ei;N.writeUInt32LE(C.index,ve),N.writeUInt32LE(C.accessFlags,ve+4),N.writeUInt32LE(C.superClassIndex,ve+8),N.writeUInt32LE(W,ve+12),N.writeUInt32LE(C.sourceFileIndex,ve+16),N.writeUInt32LE(q,ve+20),N.writeUInt32LE(C.classData.offset,ve+24),N.writeUInt32LE(ut,ve+28)}),c.forEach((C,j)=>{let{items:B}=C,Z=F[j];N.writeUInt32LE(B.length,Z),B.forEach((W,q)=>{N.writeUInt32LE(W.offset,Z+4+q*4)})}),z.forEach((C,j)=>{let{offset:B,superConstructor:Z}=C,W=1,q=1,ut=1,ve=0,Dt=4;N.writeUInt16LE(W,B),N.writeUInt16LE(q,B+2),N.writeUInt16LE(ut,B+4),N.writeUInt16LE(ve,B+6),N.writeUInt32LE(se[j],B+8),N.writeUInt32LE(Dt,B+12),N.writeUInt16LE(4208,B+16),N.writeUInt16LE(Z,B+18),N.writeUInt16LE(0,B+20),N.writeUInt16LE(14,B+22)}),a.forEach(C=>{let j=C.offset,B=0,Z=0,W=C.methods.length,q=0;N.writeUInt32LE(B,j),N.writeUInt32LE(Z,j+4),N.writeUInt32LE(W,j+8),N.writeUInt32LE(q,j+12),C.methods.forEach((ut,ve)=>{let Dt=j+16+ve*8,[fs,_s]=ut;N.writeUInt32LE(fs,Dt),N.writeUInt32LE(_s.offset,Dt+4)})}),r.forEach((C,j)=>{let B=te[j];N.writeUInt32LE(C.types.length,B),C.types.forEach((Z,W)=>{N.writeUInt16LE(Z,B+4+W*2)})}),l.forEach((C,j)=>{let B=re[j];N.writeUInt32LE(C.types.length,B),C.types.forEach((Z,W)=>{N.writeUInt16LE(Z,B+4+W*2)})}),ce.forEach((C,j)=>{C.copy(N,X[j])}),se.forEach(C=>{Ni.copy(N,C)}),ee.forEach((C,j)=>{C.copy(N,d[j].offset)}),oe.forEach((C,j)=>{C.copy(N,n[j].classData.offset)}),N.writeUInt32LE(xe,H);let de=[[_u,1,_],[mu,p.length,S],[gu,h.length,R],[bu,s.length,x]];o.length>0&&de.push([yu,o.length,v]),de.push([Eu,i.length,O]),de.push([vu,n.length,P]),c.forEach((C,j)=>{de.push([Iu,C.items.length,F[j]])}),z.forEach(C=>{de.push([Lu,1,C.offset])}),a.forEach(C=>{de.push([Tu,1,C.offset])}),be>0&&de.push([wu,be,te.concat(re)[0]]),de.push([Nu,p.length,X[0]]),se.forEach(C=>{de.push([Au,1,C])}),d.forEach(C=>{de.push([Cu,1,C.offset])}),n.forEach(C=>{de.push([Mu,1,C.classData.offset])}),de.push([Su,1,H]),de.forEach((C,j)=>{let[B,Z,W]=C,q=H+4+j*Li;N.writeUInt16LE(B,q),N.writeUInt32LE(Z,q+4),N.writeUInt32LE(W,q+8)});let uo=new Checksum("sha1");return uo.update(N.slice(m+b)),g.from(uo.getDigest()).copy(N,m),N.writeUInt32LE($u(N,m),f),N}};function Fu(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Ee(e.length)).concat(Ee(n.length)).concat(Ee(r.length)).concat(e.reduce((i,[s,l])=>i.concat(Ee(s)).concat(Ee(l)),[])).concat(n.reduce((i,[s,l,,a])=>i.concat(Ee(s)).concat(Ee(l)).concat(Ee(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(Ee(s)).concat(Ee(l)).concat([0]),[])))}function Du(t){let{thrownTypes:e}=t;return g.from([Ru].concat(Ee(t.type)).concat([1]).concat(Ee(t.value)).concat([ku,e.length]).concat(e.reduce((n,r)=>(n.push(xu,r),n),[])))}function Uu(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;t.forEach(M=>{let{name:P,superClass:D,sourceFileName:U}=M;e.add("this"),e.add(P),n.add(P),e.add(D),n.add(D),e.add(U),M.interfaces.forEach(F=>{e.add(F),n.add(F)}),M.fields.forEach(F=>{let[z,te]=F;e.add(z),e.add(te),n.add(te),o.push([M.name,te,z])}),M.methods.some(([F])=>F==="<init>")||(M.methods.unshift(["<init>","V",[]]),l.add(P)),M.methods.forEach(F=>{let[z,te,re,ce=[],X]=F;e.add(z);let se=c(te,re),ee=null;if(ce.length>0){let oe=ce.slice();oe.sort(),ee=oe.join("|");let Ne=s[ee];Ne===void 0&&(Ne={id:ee,types:oe},s[ee]=Ne),e.add(jr),n.add(jr),ce.forEach(dt=>{e.add(dt),n.add(dt)}),e.add("value")}if(i.push([M.name,se,z,ee,X]),z==="<init>"){a.add(P+"|"+se);let oe=D+"|"+se;l.has(P)&&!a.has(oe)&&(i.push([D,se,z,null,0]),a.add(oe))}})});function c(M,P){let D=[M].concat(P),U=D.join("|");if(r[U]!==void 0)return U;e.add(M),n.add(M),P.forEach(z=>{e.add(z),n.add(z)});let F=D.map(Gu).join("");return e.add(F),r[U]=[U,F,M,P],U}let d=Array.from(e);d.sort();let h=d.reduce((M,P,D)=>(M[P]=D,M),{}),p=Array.from(n).map(M=>h[M]);p.sort(Ai);let u=p.reduce((M,P,D)=>(M[d[P]]=D,M),{}),_=Object.keys(r).map(M=>r[M]);_.sort(zu);let f={},m=_.map(M=>{let[,P,D,U]=M,F;if(U.length>0){let z=U.join("|");F=f[z],F===void 0&&(F={types:U.map(te=>u[te]),offset:-1},f[z]=F)}else F=null;return[h[P],u[D],F]}),b=_.reduce((M,P,D)=>{let[U]=P;return M[U]=D,M},{}),E=Object.keys(f).map(M=>f[M]),S=o.map(M=>{let[P,D,U]=M;return[u[P],u[D],h[U]]});S.sort(Vu);let w=i.map(M=>{let[P,D,U,F,z]=M;return[u[P],b[D],h[U],F,z]});w.sort(Ju);let R=Object.keys(s).map(M=>s[M]).map(M=>({id:M.id,type:u[jr],value:h.value,thrownTypes:M.types.map(P=>u[P]),offset:-1})),A=R.map(M=>({id:M.id,items:[M],offset:-1})),x=A.reduce((M,P,D)=>(M[P.id]=D,M),{}),k={},v=[],L=t.map(M=>{let P=u[M.name],D=Lt,U=u[M.superClass],F,z=M.interfaces.map(H=>u[H]);if(z.length>0){z.sort(Ai);let H=z.join("|");F=k[H],F===void 0&&(F={types:z,offset:-1},k[H]=F)}else F=null;let te=h[M.sourceFileName],re=w.reduce((H,be,xe)=>{let[Ve,De,Qe,N,de]=be;return Ve===P&&H.push([xe,Qe,N,De,de]),H},[]),ce=null,X=re.filter(([,,H])=>H!==null).map(([H,,be])=>[H,A[x[be]]]);X.length>0&&(ce={methods:X,offset:-1},v.push(ce));let se=S.reduce((H,be,xe)=>{let[Ve]=be;return Ve===P&&H.push([xe>0?1:0,Lt]),H},[]),ee=h["<init>"],oe=re.filter(([,H])=>H===ee).map(([H,,,be])=>{if(l.has(M.name)){let xe=-1,Ve=w.length;for(let De=0;De!==Ve;De++){let[Qe,N,de]=w[De];if(Qe===U&&de===ee&&N===be){xe=De;break}}return[H,Lt|yi,xe]}else return[H,Lt|yi|Dr,-1]}),Ne=Bu(re.filter(([,H])=>H!==ee).map(([H,,,,be])=>[H,be|Lt|Dr]));return{index:P,accessFlags:D,superClassIndex:U,interfaces:F,sourceFileIndex:te,annotationsDirectory:ce,classData:{instanceFields:se,constructorMethods:oe,virtualMethods:Ne,offset:-1}}}),O=Object.keys(k).map(M=>k[M]);return{classes:L,interfaces:O,fields:S,methods:w,protos:m,parameters:E,annotationDirectories:v,annotationSets:A,throwsAnnotations:R,types:p,strings:d}}function Bu(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Ai(t,e){return t-e}function zu(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Vu(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Ju(t,e){let[n,r,o]=t,[i,s,l]=e;return n!==i?n-i:o!==l?o-l:r-s}function Gu(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ee(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function Fr(t,e){let n=t%e;return n===0?t:t+e-n}function $u(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var Ci=ju;var Hu=1,Br=null,Ti=null;function xi(t){Br=t}function zr(t,e,n){let r=ot(t);return r===null&&(t.indexOf("[")===0?r=Vr(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=qu(t,e,n))),Object.assign({className:t},r)}var ki={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Me,toJni:Me,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Me,toJni:Me,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Me,toJni:Me,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Me,toJni:Me,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Me,toJni:Me,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Me,toJni:Me,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Zu=new Set(Object.values(ki).map(t=>t.name));function ot(t){let e=ki[t];return e!==void 0?e:null}function qu(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Wu(n):o=Ku(t,e,n),r[t]=o),o}function Wu(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Ku(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=n.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:qe(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,h){return c.isNull()?null:a()&&e?d.stringFromJni(c):n.cast(c,n.use(t),h)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var Qu=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Yu("["+e,n),t),{});function Yu(t,e){let n=y.prototype,r=rp(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return np(i,e)},fromJni(i,s,l){return ep(i,o,s,l)},toJni(i,s){return tp(i,o,s)}}}function Vr(t,e,n){let r=Qu[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=zr(o,e,n),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Zu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(h){return i.isCompatible(h)})},fromJni(d,h,p){if(d.isNull())return null;let u=[],_=h.getArrayLength(d);for(let f=0;f!==_;f++){let m=h.getObjectArrayElement(d,f);try{u.push(i.fromJni(m,h))}finally{h.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(c),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(c),p)}return u.$dispose=Xu,u},toJni(d,h){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,f=n.use(o).$borrowClassHandle(h);try{let m=h.newObjectArray(u,f.value,NULL);h.throwIfExceptionPending();for(let b=0;b!==u;b++){let E=i.toJni(d[b],h);try{h.setObjectArrayElement(m,b,E)}finally{i.type==="pointer"&&h.getObjectRefType(E)===Hu&&h.deleteLocalRef(E)}h.throwIfExceptionPending()}return m}finally{f.unref(h)}}}}function Xu(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function ep(t,e,n,r){if(t.isNull())return null;let o=ot(e.typeName),i=n.getArrayLength(t);return new an(t,e,o,i,n,r)}function tp(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=ot(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let h=0;h!==o;h++)a(d.add(h*l),c(t[h]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function np(t,e){if(t===null)return!0;if(t instanceof an)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=ot(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function an(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,Ti)}Ti={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(an.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new an(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=Br.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=Br.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==t;l++){let a=r(o(i.add(l*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function qe(t){return"L"+t.replace(/\./g,"/")+";"}function rp(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Me(t){return t}var op=4,{ensureClassInitialized:Ri,makeMethodMangler:Ui}=on,ip=8,$r=1,At=2,Pe=3,Jr=1,Hr=2,ln=1,Bi=2,Oi=Symbol("PENDING_USE"),Pi="/data/local/tmp",{getCurrentThreadId:dn,pointerSize:Nt}=Process,fe={state:"empty",factories:[],loaders:null,Integer:null},$=null,Y=null,zi=null,Vi=null,Ji=null,Gi=null,$i=null,ji=null,Gr=null,st=new Map,Be=class t{static _initialize(e,n){$=e,Y=n,zi=n.flavor==="art",n.flavor==="jvm"&&(Ri=pi,Ui=fi)}static _disposeAll(e){fe.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Mp(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,Wr(i,e),i}constructor(){this.cacheDir=Pi,this.codeCacheDir=Pi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Mt(10,ap),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],fe.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Lr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&fe.state==="ready"&&this===fe.factories[0]&&Wr(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=$.getEnv(),{_loader:s}=this,l=s!==null?cp(e,s,i):lp(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Oi;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Oi),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=sp(),i=Object.create(Qr.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;Ri(r,a),i.$l=Ze.build(a,r)}finally{l.unref(r)}return s}retain(e){let n=$.getEnv();return e.$clone(n)}cast(e,n,r){let o=$.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let l=n.$C;return new l(i,ln,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,ln,r,!1);return i.$r=Script.bindWeak(i,$.makeHandleDestructor(e)),i}array(e,n){let r=$.getEnv(),o=ot(e);o!==null&&(e=o.name);let i=Vr("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=$.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],h=[],p={name:qe(l),sourceFileName:Np(l),superClass:qe(c.$n),interfaces:a.map(v=>qe(v.$n)),fields:d,methods:h},u=a.slice();a.forEach(v=>{Array.prototype.slice.call(v.class.getInterfaces()).forEach(L=>{let O=this.cast(L,o).getCanonicalName();u.push(this.use(O))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(v=>{let L=this._getType(_[v]);d.push([v,L.name])});let f={},m={};u.forEach(v=>{let L=v.$borrowClassHandle(n);r.push(L);let O=L.value;v.$ownMembers.filter(M=>v[M].overloads!==void 0).forEach(M=>{let P=v[M],D=P.overloads,U=D.map(F=>Fi(M,F.returnType,F.argumentTypes));f[M]=[P,U,O],D.forEach((F,z)=>{let te=U[z];m[te]=[F,O]})})});let b=e.methods||{},S=Object.keys(b).reduce((v,L)=>{let O=b[L],M=L==="$init"?"<init>":L;return O instanceof Array?v.push(...O.map(P=>[M,P])):v.push([M,O]),v},[]),w=[];S.forEach(([v,L])=>{let O=Pe,M,P,D=[],U;if(typeof L=="function"){let re=f[v];if(re!==void 0&&Array.isArray(re)){let[ce,X,se]=re;if(X.length>1)throw new Error(`More than one overload matching '${v}': signature must be specified`);delete m[X[0]];let ee=ce.overloads[0];O=ee.type,M=ee.returnType,P=ee.argumentTypes,U=L;let oe=n.toReflectedMethod(se,ee.handle,0),Ne=s(n.handle,oe,i.getGenericExceptionTypes);D=Kr(n,Ne).map(qe),n.deleteLocalRef(Ne),n.deleteLocalRef(oe)}else M=this._getType("void"),P=[],U=L}else{if(L.isStatic&&(O=At),M=this._getType(L.returnType||"void"),P=(L.argumentTypes||[]).map(X=>this._getType(X)),U=L.implementation,typeof U!="function")throw new Error("Expected a function implementation for method: "+v);let re=Fi(v,M,P),ce=m[re];if(ce!==void 0){let[X,se]=ce;delete m[re],O=X.type,M=X.returnType,P=X.argumentTypes;let ee=n.toReflectedMethod(se,X.handle,0),oe=s(n.handle,ee,i.getGenericExceptionTypes);D=Kr(n,oe).map(qe),n.deleteLocalRef(oe),n.deleteLocalRef(ee)}}let F=M.name,z=P.map(re=>re.name),te="("+z.join("")+")"+F;h.push([v,F,z,D,O===At?ip:0]),w.push([v,te,O,M,P,U])});let R=Object.keys(m);if(R.length>0)throw new Error("Missing implementation for: "+R.join(", "));let A=cn.fromBuffer(Ci(p),this);try{A.load()}finally{A.file.delete()}let x=this.use(e.name),k=S.length;if(k>0){let v=3*Nt,L=Memory.alloc(k*v),O=[],M=[];w.forEach(([U,F,z,te,re,ce],X)=>{let se=Memory.allocUtf8String(U),ee=Memory.allocUtf8String(F),oe=Hi(U,x,z,te,re,ce);L.add(X*v).writePointer(se),L.add(X*v+Nt).writePointer(ee),L.add(X*v+2*Nt).writePointer(oe),M.push(se,ee),O.push(oe)});let P=x.$borrowClassHandle(n);r.push(P);let D=P.value;n.registerNatives(D,L,k),n.throwIfExceptionPending(),x.$nativeMethods=O}return x}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=$.getEnv(),{flavor:o}=Y;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=Y["art::gc::Heap::VisitObjects"]===void 0;if(i&&Y["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);we($,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=Y,s=1,l=3,a=o.$borrowClassHandle(n),c=int64(a.value.toString());try{let d=new NativeCallback((b,E,S,w)=>(S.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let h=Memory.alloc(8);h.writeS64(c);let p=Memory.alloc(op),u=Memory.alloc(Nt);i.getObjectsWithTags(1,h,p,u,NULL);let _=p.readS32(),f=u.readPointer(),m=[];for(let b=0;b!==_;b++)m.push(f.add(b*Nt).readPointer());i.deallocate(f);try{for(let b of m){let E=this.cast(b,o);if(r.onMatch(E)==="stop")break}r.onComplete()}finally{m.forEach(b=>{n.deleteLocalRef(b)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=vt.$new(r,$),l,a=i.$borrowClassHandle(n);try{let p=Y["art::JavaVMExt::DecodeGlobal"](Y.vm,r,a.value);l=s.newHandle(p)}finally{a.unref(n)}let c=0,d=Et.$new();Y["art::gc::Heap::GetInstances"](Y.artHeap,s,l,c,d);let h=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of h){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{h.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],l=Y["art::JavaVMExt::AddGlobalRef"],a=Y.vm,c,d=i.$borrowClassHandle(n);try{c=Y["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let h=kr(c,p=>{s.push(l(a,r,p))});Y["art::gc::Heap::VisitObjects"](Y.artHeap,h,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(Y.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let h=Memory.alloc(Process.pageSize);Memory.patchCode(h,16,p=>{let u=new X86Writer(p,{pc:h});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(h,"pointer",["pointer","pointer"]),d._thunk=h}return Y.addLocalReference=d,$.perform(h=>{i(this,h)}),"stop"},onError(a){},onComplete(){Y.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=on,c=l.handle.add(a).readPointer(),d,h=o.$borrowClassHandle(l);try{d=Y.dvmDecodeIndirectRef(c,h.value)}finally{h.unref(l)}let p=d.toMatchPattern(),u=Y.dvmHeapSourceGetBase(),f=Y.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,f,p,{onMatch:(m,b)=>{Y.dvmIsValidObject(m)&&$.perform(E=>{let S=E.handle.add(a).readPointer(),w,R=Y.addLocalReference(S,m);try{w=s.cast(R,o)}finally{E.deleteLocalRef(R)}if(r.onMatch(w)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new cn(e,null,this)}_getType(e,n=!0){return zr(e,n,this)}};function sp(){return function(t,e,n,r){return Qr.call(this,t,e,n,r)}}function Qr(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,$.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,Vi)}Vi={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Qr.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=$.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=$.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:$.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=$.getEnv(),e=this.$s.$C;return new e(this.$h,Bi,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=$.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=dp(this);e=s._make(i,l,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return $.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=$.getEnv(),o=this.$borrowClassHandle(r);try{n=up(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new Yr(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=$.getEnv(),l=this.$borrowClassHandle(s);try{n=pp(t,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Yr(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}Yr.prototype.ref=function(){return this.refs++,this};Yr.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function ap(t,e){t.unref(e)}function lp(t){let e=t.replace(/\./g,"/");return function(n){let r=dn();qi(r);try{return n.findClass(e)}finally{Wi(r)}}}function cp(t,e,n){return Gr===null&&(ji=n.vaMethod("pointer",["pointer"]),Gr=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=dn();qi(i);try{let s=ji(r.handle,e.$h,Gr,o);return r.throwIfExceptionPending(),s}finally{Wi(i),r.deleteLocalRef(o)}}}function dp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function up(t,e,n){let{$n:r,$f:o}=e,i=Lp(r),s=n.javaLangClass(),l=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),c=n.vaMethod("uint8",[]),d=[],h=[],p=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let f=n.getArrayLength(_);if(f!==0)for(let m=0;m!==f;m++){let b,E,S=n.getObjectArrayElement(_,m);try{b=n.fromReflectedMethod(S),E=a(n.handle,S,l.getGenericParameterTypes)}finally{n.deleteLocalRef(S)}let w;try{w=Kr(n,E).map(R=>o._getType(R))}finally{n.deleteLocalRef(E)}d.push(it(i,e,$r,b,p,w,n)),h.push(it(i,e,Pe,b,u,w,n))}else{if(c(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let b=n.javaLangObject(),E=n.getMethodId(b,"<init>","()V");d.push(it(i,e,$r,E,p,[],n)),h.push(it(i,e,Pe,E,u,[],n))}}finally{n.deleteLocalRef(_)}if(h.length===0)throw new Error("no supported overloads");return{allocAndInit:Zr(d),initOnly:Zr(h)}}function pp(t,e,n,r,o){return e.startsWith("m")?hp(t,e,n,r,o):Sp(t,e,n,r,o)}function hp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?At:Pe,_=ptr(p.substr(1)),f,m=[],b=o.toReflectedMethod(n,_,u===At?1:0);try{let E=!!c(o.handle,b,l.isVarArgs),S=a(o.handle,b,l.getGenericReturnType);o.throwIfExceptionPending();try{f=i._getType(o.getTypeName(S))}finally{o.deleteLocalRef(S)}let w=a(o.handle,b,l.getParameterTypes);try{let R=o.getArrayLength(w);for(let A=0;A!==R;A++){let x=o.getObjectArrayElement(w,A),k;try{k=E&&A===R-1?o.getArrayTypeName(x):o.getTypeName(x)}finally{o.deleteLocalRef(x)}let v=i._getType(k);m.push(v)}}finally{o.deleteLocalRef(w)}}catch{return null}finally{o.deleteLocalRef(b)}return it(t,r,u,_,f,m,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&yp(d);let h=Zr(d);return function(p){return h}}function Zr(t){let e=fp();return Object.setPrototypeOf(e,Ji),e._o=t,e}function fp(){let t=function(){return t.invoke(this,arguments)};return t}Ji=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}qr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return We(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return We(this),this._o[0].implementation},set(t){We(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return We(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return We(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return We(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return We(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Pe&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;qr(this.methodName,this.overloads,"argument types do not match any of:")}}});function Fi(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function We(t){let e=t._o;e.length>1&&qr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function qr(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function it(t,e,n,r,o,i,s,l){let a=o.type,c=i.map(p=>p.type);s===null&&(s=$.getEnv());let d,h;return n===Pe?(d=s.vaMethod(a,c,l),h=s.nonvirtualVaMethod(a,c,l)):n===At?(d=s.staticVaMethod(a,c,l),h=d):(d=s.constructor(c,l),h=d),_p([t,e,n,r,o,i,d,h])}function _p(t){let e=mp();return Object.setPrototypeOf(e,Gi),e._p=t,e}function mp(){let t=function(){return t.invoke(this,arguments)};return t}Gi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===$r)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert($),this._r=void 0),t!==null){let[i,s,l,a,c,d]=e,h=Hi(i,s,l,c,d,t,this),p=Ui(a);h._m=p,this._r=h,p.replace(h,l===Pe,d,$,Y),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return it(...e,null,t)}},invoke:{value(t,e){let n=$.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Pe,c=e.length,d=2+c;n.pushLocalFrame(d);let h=null;try{let p;a?p=t.$getHandle():(h=t.$borrowClassHandle(n),p=h.value);let u,_=t.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(t,a,n,Y),zi&&l._c.has(dn())&&(_=Bi));let f=[n.handle,p,u];for(let E=0;E!==c;E++)f.push(s[E].toJni(e[E],n));let m;_===ln?m=r[6]:(m=r[7],a&&f.splice(2,0,t.$copyClassHandle(n)));let b=m.apply(null,f);return n.throwIfExceptionPending(),i.fromJni(b,n,!0)}finally{h!==null&&h.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Hi(t,e,n,r,o,i,s=null){let l=new Set,a=gp([t,e,n,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function gp(t){return function(){return bp(arguments,t)}}function bp(t,e){let n=new y(t[0],$),[r,o,i,s,l,a,c,d]=e,h=[],p;if(i===Pe){let f=o.$C;p=new f(t[1],ln,n,!1)}else p=o;let u=dn();n.pushLocalFrame(3);let _=!0;$.link(u,n);try{d.add(u);let f;c===null||!st.has(u)?f=a:f=c;let m=[],b=t.length-2;for(let w=0;w!==b;w++){let A=l[w].fromJni(t[2+w],n,!1);m.push(A),h.push(A)}let E=f.apply(p,m);if(!s.isCompatible(E))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let S=s.toJni(E,n);return s.type==="pointer"&&(S=n.popLocalFrame(S),_=!1,h.push(E)),S}catch(f){let m=f.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw f}),s.defaultValue}finally{$.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),h.forEach(f=>{if(f===null)return;let m=f.$dispose;m!==void 0&&m.call(f)})}}function yp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(Ep([e,n]))}function Ep(t){let e=vp();return Object.setPrototypeOf(e,$i),e._p=t,e}function vp(){return function(){return this}}$i=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function Sp(t,e,n,r,o){let i=e[2]==="s"?Jr:Hr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(n,s,i===Jr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let h,p,u=d.type;return i===Jr?(h=o.getStaticField(u),p=o.setStaticField(u)):(h=o.getField(u),p=o.setField(u)),wp([i,d,s,h,p])}function wp(t){return function(e){return new Zi([e].concat(t))}}function Zi(t){this._p=t}Object.defineProperties(Zi.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=$.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Hr){if(l=t.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=$.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(n===Hr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(t,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var cn=class t{static fromBuffer(e,n){let r=Di(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Ip(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),$.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Di(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Di(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Ip(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Mp(){switch(fe.state){case"empty":{fe.state="pending";let t=fe.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");fe.loaders=e.$new(),fe.Integer=n;let r=t.loader;return r!==null&&Wr(t,r),fe.state="ready",fe}case"pending":do Thread.sleep(.05);while(fe.state==="pending");return fe;case"ready":return fe}}function Wr(t,e){let{factories:n,loaders:r,Integer:o}=fe,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function qi(t){let e=st.get(t);e===void 0&&(e=0),e++,st.set(t,e)}function Wi(t){let e=st.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?st.delete(t):st.set(t,e)}function Lp(t){return t.slice(t.lastIndexOf(".")+1)}function Kr(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Np(t){let e=t.split(".");return e[e.length-1]+".java"}var Ap=4,Ki=Process.pointerSize,Xr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Be,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=It(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Ce(e);return this.vm=n,xi(n),Be._initialize(n,e),this.classFactory=new Be,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Be._disposeAll(n),y.dispose(n)}),Script.nextTick(()=>{Ce.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return St()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();he("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(Ap),l=Memory.alloc(Ki);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let h=0;h!==a;h++)d.push(c.add(h*Ki).readPointer());o.deallocate(c);try{for(let h of d){let p=i.getClassName(h);e.onMatch(p,h)}e.onComplete()}finally{d.forEach(h=>{i.deleteLocalRef(h)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;we(n,o,l=>{let a=wr(c=>{let d=i(s,l,c);try{let h=o.getClassName(d);e.onMatch(h,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=n.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;we(r,i,h=>{let p=Ir(u=>(a.push(c(d,h,u)),!0));Sr(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(h=>{let p=n.cast(h,l);e.onMatch(p)})}finally{a.forEach(h=>{i.deleteGlobalRef(h)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=n.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),h=a*i;for(let p=0;p<h;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let b=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(b)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return Ze.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Qi(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Qi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=n.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,_){return i||(i=!0,Yi(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}l.apply(this,arguments)};let c=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[h])=>h-d).map(([d,h])=>h)[0];c.implementation=function(...d){let h=c.call(this,...d);return!i&&s==="early"&&(i=!0,Yi(e,h),o._performPendingVmOps()),h}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Mr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Cr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Tr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Ar(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function Qi(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Yi(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var eo=new Xr;Script.bindWeak(eo,()=>{eo._dispose()});var je=eo;function Xi(t,e,n,r,o=!1){let i=w=>({ready:!1,reason:w}),s=w=>w&&typeof w.epoch=="string"&&/^\d+-\d+\.\d+$/.test(w.epoch)&&["vehicleMs","imuMs","speedMps","angleRad","travelRad","offsetMs","speedRangeMps"].every(R=>Number.isFinite(w[R]))&&w.vehicleMs>0&&w.imuMs>0&&w.speedMps>=3&&w.speedMps<=45&&w.travelRad>=0&&w.speedRangeMps>=0;if(!s(t)||!s(e))return i("prediction_missing");if(t.epoch!==e.epoch||Math.abs(e.offsetMs-t.offsetMs)>20||e.travelRad<t.travelRad)return i("prediction_epoch");let l=(e.vehicleMs-t.vehicleMs)/1e3,a=(e.imuMs-t.imuMs)/1e3,c=(r-n)/1e3;if(![l,a,c].every(Number.isFinite)||Math.min(l,a,c)<.2||Math.max(l,a,c)>1.5)return i("prediction_time");let d=Math.max(Math.abs(t.vehicleMs-t.imuMs),Math.abs(e.vehicleMs-e.imuMs)),h=Math.max(Math.abs(t.vehicleMs-n),Math.abs(t.imuMs-n),Math.abs(e.vehicleMs-r),Math.abs(e.imuMs-r))/1e3,p=Math.max(Math.abs(l-c),Math.abs(a-c),Math.abs(l-a));if(d>250||h>1||p>.15)return i("prediction_time");let u=e.travelRad-t.travelRad,_=e.angleRad-t.angleRad;if(u>2*Math.PI/180||Math.abs(_)>u+2e-4)return i("prediction_turn");let f=Math.max(t.speedRangeMps,e.speedRangeMps,Math.abs(e.speedMps-t.speedMps)),m=Math.max(t.speedMps,e.speedMps)*p+f*h;if(m>2)return i("prediction_spread");let b=o?c:l,E=(t.speedMps+e.speedMps)*.5*b,S=o?0:Math.max(t.speedMps,e.speedMps);return{ready:!0,reason:"motion_step",distanceM:E,yawRad:_,halfYawRad:_*.5,durationMs:b*1e3,vehicleDurationMs:l*1e3,spreadM:m,timingScaleM:S,preciseInterval:o}}var Fe=Object.freeze({UNKNOWN:"UNKNOWN",STILL:"STILL",MOVING:"MOVING"}),_e=Object.freeze({IDLE:"IDLE",LOCKED:"LOCKED",RELEASE:"RELEASE",HOLD:"HOLD"}),Cp=Object.freeze({stillSpeedMps:.35,stillFrames:3,anchorSamples:5,unlockDistanceM:50,reanchorAfterNanos:0,movingSpeedMps:.5,lockConvergeMps:.5,releaseExtraMps:.5,settleEpsilonM:.05,lockEnabled:!0,jumpGuard:!1,lateralSlackM:4.5,lateralMinSpeedMps:3,lateralMaxAccuracyM:5,lateralMaxBearingAccuracyDeg:10,lateralStraightAngleDeg:3,lateralStableIntervals:3,requireMotionEvidence:!1}),Tt=110540,Tp=111320,Le=t=>typeof t=="number"&&Number.isFinite(t),un=t=>Tp*Math.cos(t*Math.PI/180),to=t=>Math.atan2(Math.sin(t),Math.cos(t));function es(t,e,n,r){return Math.hypot((n-t)*Tt,(r-e)*un(t))}function Ct(t,e){return e<=0?0:t.slice(0,e).sort((n,r)=>n-r)[Math.floor(e/2)]}var xt=class{constructor(e={}){this.config={...Cp,...e},this.state=_e.IDLE,this.stillFrames=0,this.lastNanos=0,this.lockStartNanos=0,this.ringLat=new Array(Math.max(1,this.config.anchorSamples)).fill(0),this.ringLon=new Array(Math.max(1,this.config.anchorSamples)).fill(0),this.ringCount=0,this.ringIndex=0,this.anchorLat=0,this.anchorLon=0,this.outLat=0,this.outLon=0,this.targetLat=0,this.targetLon=0,this.lockCount=0,this.guardHeld=0,this.clearGuard()}isLocked(){return this.state===_e.LOCKED}clearGuard(){this.guardLat=0,this.guardLon=0,this.guardNanos=0,this.guardHeading=NaN,this.guardAccuracy=NaN,this.guardBearingAccuracy=NaN,this.lastRawHeading=NaN,this.straightIntervals=0,this.guardStreak=0,this.lastLateralResidual=0,this.guardMotion=null,this.guardTimePrecise=!1,this.headingSamples=[]}reset(){this.state=_e.IDLE,this.stillFrames=0,this.ringCount=0,this.ringIndex=0,this.lastNanos=0,this.lockStartNanos=0,this.clearGuard()}onFrame(e){if(!e||!Le(e.latitude)||!Le(e.longitude)){let i=e&&Le(e.latitude)?e.latitude:0,s=e&&Le(e.longitude)?e.longitude:0;return this.reset(),{latitude:i,longitude:s,speedMps:0,state:_e.IDLE,rewritten:!1,reason:"invalid_input"}}let n=e.hasSpeed!==!1&&Le(e.speedMps)&&e.speedMps>=0,r=n?e.speedMps:0,o=e.wheels||Fe.UNKNOWN;return this.config.jumpGuard?this.lateralGuard(e,r,n):this.config.lockEnabled?(this.pushRing(e.latitude,e.longitude),this.state===_e.IDLE?this.idle(e,r,n,o):this.state===_e.LOCKED?this.locked(e,r,n,o):this.release(e,r)):this.passThrough(e,r,"lock_disabled")}lateralGuard(e,n,r){let o=A=>({...this.passThrough(e,n,"lock_disabled"),guardMode:"lateral",guardReason:A}),i=e.hasBearing!==!1&&Le(e.bearingDeg)&&e.bearingDeg>=0&&e.bearingDeg<360?e.bearingDeg*Math.PI/180:NaN,s=Le(i)&&Le(e.accuracyM)&&e.accuracyM>0&&e.accuracyM<=this.config.lateralMaxAccuracyM&&Le(e.bearingAccuracyDeg)&&e.bearingAccuracyDeg>=0&&e.bearingAccuracyDeg<=this.config.lateralMaxBearingAccuracyDeg;if(!Le(e.elapsedNanos)||e.elapsedNanos<=0||!r||n<this.config.lateralMinSpeedMps||!s)return this.clearGuard(),o(!r||n<this.config.lateralMinSpeedMps?"low_speed":"quality");if(this.config.requireMotionEvidence&&e.motionEvidence?.ready!==!0)return this.clearGuard(),o(e.motionEvidence?.reason||"motion_unavailable");let l=(e.elapsedNanos-this.guardNanos)/1e9,a=this.guardNanos<=0;if(a||l<=0||l>3)return this.clearGuard(),this.acceptGuard(e,i),o(a?"baseline":"gap");let c=to(i-this.lastRawHeading),d=to(i-this.guardHeading),h=Math.max(Math.abs(c),Math.abs(d))<=this.config.lateralStraightAngleDeg*Math.PI/180;if(this.straightIntervals=h?this.straightIntervals+1:0,this.lastRawHeading=i,!h||this.straightIntervals<this.config.lateralStableIntervals)return this.acceptGuard(e,i),o(h?"settling":"turn");if(this.guardStreak>0)return this.straightIntervals=0,this.acceptGuard(e,i),o("continuous_release");let p=this.guardHeading+d*.5,u=Math.sin(p),_=Math.cos(p),f=un(e.latitude),m=(e.longitude-this.guardLon)*f,b=(e.latitude-this.guardLat)*Tt,E=m*_-b*u,S=m*u+b*_;this.lastLateralResidual=E;let w=(this.config.requireMotionEvidence?1:2)*Math.hypot(this.guardAccuracy,e.accuracyM)+Math.abs(S)*Math.sin(Math.max(this.guardBearingAccuracy,e.bearingAccuracyDeg)*Math.PI/180),R=Math.max(this.config.lateralSlackM,w);if(S>0&&Math.abs(E)>R){if(this.config.requireMotionEvidence){let A=Xi(this.guardMotion,e.motionEvidence.sample,this.guardNanos/1e6,e.elapsedNanos/1e6,this.guardTimePrecise&&e.predictionTimePrecise===!0);if(!A.ready)return this.clearGuard(),this.acceptGuard(e,i),o(A.reason);let x=this.headingSamples.map(U=>to(U.heading+this.guardMotion.angleRad-U.angleRad-this.guardHeading)),v=this.guardHeading+Ct(x,x.length)+A.halfYawRad,L=m*Math.sin(v)+b*Math.cos(v);if(L<=0)return this.clearGuard(),this.acceptGuard(e,i),o("prediction_direction");let O=Math.hypot(this.guardAccuracy,e.accuracyM),M=Math.hypot(A.timingScaleM,A.spreadM),P=A.preciseInterval?1:O**2/(O**2+M**2),D=L+P*(A.distanceM-L);return this.guardStreak=1,this.guardHeld+=1,{latitude:this.guardLat+D*Math.cos(v)/Tt,longitude:this.guardLon+D*Math.sin(v)/un(this.guardLat),speedMps:n,state:_e.HOLD,rewritten:!0,reason:"motion_prediction",guardMode:"lateral",guardReason:"spike",prediction:{distanceM:D,motionDistanceM:A.distanceM,observedForwardM:L,motionWeight:P,timingScaleM:A.timingScaleM,preciseInterval:A.preciseInterval,headingRad:v,spreadM:A.spreadM,durationMs:A.durationMs,vehicleDurationMs:A.vehicleDurationMs}}}return this.guardStreak=1,this.guardHeld+=1,{latitude:e.latitude+E*u/Tt,longitude:e.longitude-E*_/f,speedMps:n,state:_e.HOLD,rewritten:!0,reason:"lateral_spike",guardMode:"lateral",guardReason:"spike"}}return this.acceptGuard(e,i),o(S<=0?"no_forward":"within_uncertainty")}acceptGuard(e,n){this.guardLat=e.latitude,this.guardLon=e.longitude,this.guardNanos=e.elapsedNanos,this.guardHeading=n,this.lastRawHeading=n,this.guardAccuracy=e.accuracyM,this.guardBearingAccuracy=e.bearingAccuracyDeg,this.guardStreak=0;let r=e.motionEvidence?.sample;(!r||r.epoch!==this.guardMotion?.epoch)&&(this.headingSamples=[]),this.guardMotion=r?{...r}:null,this.guardTimePrecise=e.predictionTimePrecise===!0,r&&(this.headingSamples.push({heading:n,angleRad:r.angleRad}),this.headingSamples.length>5&&this.headingSamples.shift())}idle(e,n,r,o){return this.isStill(n,r,o)?this.stillFrames+=1:this.stillFrames=0,this.stillFrames>=this.config.stillFrames?(this.anchorLat=Ct(this.ringLat,this.ringCount),this.anchorLon=Ct(this.ringLon,this.ringCount),this.targetLat=this.anchorLat,this.targetLon=this.anchorLon,this.outLat=e.latitude,this.outLon=e.longitude,this.state=_e.LOCKED,this.lockStartNanos=e.elapsedNanos,this.lockCount+=1,this.stepToward(1,this.config.lockConvergeMps),this.output(_e.LOCKED,0,!0,"locked")):this.passThrough(e,n,"idle")}locked(e,n,r,o){let i=es(this.outLat,this.outLon,e.latitude,e.longitude);if(this.isMoving(n,r,o)||i>this.config.unlockDistanceM)return this.state=_e.RELEASE,this.lockStartNanos=0,this.release(e,n);this.config.reanchorAfterNanos>0&&e.elapsedNanos-this.lockStartNanos>=this.config.reanchorAfterNanos&&(this.lockStartNanos=e.elapsedNanos,this.targetLat=Ct(this.ringLat,this.ringCount),this.targetLon=Ct(this.ringLon,this.ringCount));let s=this.frameDeltaSeconds(e);return this.stepToward(s,this.config.lockConvergeMps),this.output(_e.LOCKED,0,!0,"locked")}release(e,n){let r=this.frameDeltaSeconds(e);return this.targetLat=e.latitude,this.targetLon=e.longitude,this.stepToward(r,Math.max(this.config.lockConvergeMps,n+this.config.releaseExtraMps)),es(this.outLat,this.outLon,e.latitude,e.longitude)<=this.config.settleEpsilonM?(this.outLat=e.latitude,this.outLon=e.longitude,this.state=_e.IDLE,this.stillFrames=0,this.passThrough(e,n,"released")):this.output(_e.RELEASE,n,!0,"releasing")}stepToward(e,n){let r=Math.max(.02,n)*Math.max(.02,e),o=this.targetLat-this.outLat,i=this.targetLon-this.outLon,s=Math.hypot(o*Tt,i*un(this.outLat));if(!Le(s)||s<=1e-9){this.outLat=this.targetLat,this.outLon=this.targetLon;return}let l=Math.min(1,r/s);this.outLat+=o*l,this.outLon+=i*l}frameDeltaSeconds(e){let n=this.lastNanos===0?1:(e.elapsedNanos-this.lastNanos)/1e9;return(!Le(n)||n<=0||n>5)&&(n=1),this.lastNanos=e.elapsedNanos,n}passThrough(e,n,r){return{latitude:e.latitude,longitude:e.longitude,speedMps:n,state:_e.IDLE,rewritten:!1,reason:r}}output(e,n,r,o){return{latitude:this.outLat,longitude:this.outLon,speedMps:n,state:e,rewritten:r,reason:o}}pushRing(e,n){this.ringLat[this.ringIndex]=e,this.ringLon[this.ringIndex]=n,this.ringIndex=(this.ringIndex+1)%this.ringLat.length,this.ringCount<this.ringLat.length&&(this.ringCount+=1)}isStill(e,n,r){return r===Fe.MOVING?!1:r===Fe.STILL?!n||e<this.config.stillSpeedMps:n&&e<this.config.stillSpeedMps}isMoving(e,n,r){return r===Fe.MOVING?!0:n&&e>=this.config.movingSpeedMps}};function ts(t,e){return Number.isFinite(t)&&t>0?!0:Number.isFinite(e)&&e>0&&e%1e3!==0}function ns(t,e,n,r){if(Number.isFinite(t)&&t>0)return{key:String(t),elapsedNanos:t};if(Number.isFinite(e)&&e>0&&Number.isFinite(n)&&n>0){if(Number.isFinite(r)){let o=r-e;return Math.abs(o)>3e3||n-o<=0?null:{key:`utc:${e}`,elapsedNanos:(n-o)*1e6}}return{key:`utc:${e}`,elapsedNanos:n*1e6}}return null}function rs(t,e,n=e){let r={speedMps:NaN,steerAngleDeg:NaN,elapsedMs:0},o=String(t).split(",");if(o.length!==3||!/^\d+$/.test(o[0]))return r;let i=Number(o[0]),s=e-i;if(!Number.isSafeInteger(i)||i<=0||!Number.isFinite(s)||s<0||s>3e3||!Number.isFinite(n)||i>n||n-i>3e3)return r;let l=d=>d.trim()===""||d==="na"?NaN:Number(d),a=l(o[1]),c=l(o[2]);return{speedMps:Number.isFinite(a)?Math.abs(a):NaN,steerAngleDeg:Number.isFinite(c)?c:NaN,elapsedMs:i}}var pn=class{constructor(){this.reset()}reset(){this.points=[],this.turnUntil=0,this.lastNow=0}evaluate(e,n,r,o){let i=S=>({ready:!1,reason:S,speedMps:NaN,steerAngleDeg:NaN,vehicleElapsedMs:0,imuEndpointMs:0,gyroDeltaRad:NaN});if(!Number.isFinite(r)||r<=this.lastNow)return this.reset(),i("motion_clock");this.lastNow=r;let s=rs(e,r),l=String(n).split(","),a=S=>S==null||S.trim()===""||S==="na"?NaN:Number(S),c=a(l[1]),d=a(l[2]),h=a(l[3]),p=a(l[4]),u=a(l[5]);if(l.length!==7||!/^\d+-\d+\.\d+$/.test(l[0])||l[6]!=="ready"||![c,d,h,p,u].every(Number.isFinite)||c<=0||p<0||r-c<0||r-c>300||!Number.isSafeInteger(u)||u<=0||!Number.isFinite(s.speedMps)||!Number.isFinite(s.steerAngleDeg)||r-s.elapsedMs>700)return i("motion_unavailable");let _={ready:!1,reason:"motion_warming",speedMps:s.speedMps,steerAngleDeg:s.steerAngleDeg,vehicleElapsedMs:s.elapsedMs,imuEndpointMs:c,gyroDeltaRad:NaN},f=this.points.at(-1);for(f&&(f.epoch!==l[0]||Math.abs(f.offset-u)>20||c<=f.at||p<f.travel||c-f.at>2e3)&&(this.points=[],this.turnUntil=r+3e3),this.points.push({at:c,angle:d,travel:p,offset:u,epoch:l[0],speedMps:s.speedMps});this.points.length>12||this.points.length>2&&c-this.points[1].at>5e3;)this.points.shift();let m=this.points[0];_.gyroDeltaRad=d-m.angle;let b=p-m.travel>2*Math.PI/180||Math.abs(h)>Math.PI/180||Math.abs(s.steerAngleDeg)>8;if(b&&(this.turnUntil=r+3e3),!Number.isFinite(o)||s.speedMps<3||s.speedMps>45||Math.abs(s.speedMps-o)>Math.max(2,s.speedMps*.2))return _.reason="motion_speed",_;if(b||r<this.turnUntil)return _.reason="motion_turn",_;if(c-m.at<3e3)return _;_.ready=!0,_.reason="motion_straight";let E=this.points.filter(S=>c-S.at<=3e3).map(S=>S.speedMps);return _.sample={epoch:l[0],vehicleMs:s.elapsedMs,imuMs:c,speedMps:s.speedMps,angleRad:d,travelRad:p,offsetMs:u,speedRangeMps:Math.max(...E)-Math.min(...E)},_}};var no="debug.lf.location_stability_t";var xp=["pid","generation","sequence","utcMs","rawElapsedNanos","receivedElapsedMs","measurementElapsedNanos","rawLatitude","rawLongitude","gpsSpeedMps","bearingDeg","hasBearing","usedSpeedMps","speedSource","steerAngleDeg","wheels","gyroDeltaRad","gyroState","vehicleElapsedMs","imuEndpointMs","decisionState","decisionReason","guardMode","guardReason","plannedLatitude","plannedLongitude","actualLatitude","actualLongitude","plannedRewrite","rewriteApplied","accuracyM","bearingAccuracyDeg"],kp=t=>t==null||typeof t=="number"&&!Number.isFinite(t)?"":String(t),hn=class{constructor(e,n){this.pid=e,this.version=n,this.generation=1,this.sequence=0,this.committed=0,this.dropped=0,this.failed=0,this.queue=[]}reset(){this.generation+=1}record(e){let n=++this.sequence,r={...e,pid:this.pid,generation:this.generation,sequence:n},o=xp.map(s=>kp(r[s]));if(o.some(s=>/[^\x20-\x7e]|[,|]/.test(s))){this.failed+=1;return}let i=o.join(",");if(i.length>64*10){this.failed+=1;return}this.queue.length===8&&(this.queue.shift(),this.dropped+=1),this.queue.push({sequence:n,payload:i})}flush(e){let n=this.queue.splice(0);for(let r of n){let o=r.sequence%8,i=Math.ceil(r.payload.length/64);try{for(let s=0;s<i;s+=1){let l=r.payload.slice(s*64,(s+1)*64),a=`${this.pid}.${r.sequence}|${l}`;if(a.length>91)throw new Error("trace_property_too_long");e(`${no}${o}_${s}`,a)}e(`${no}${o}_h`,`${this.pid},${r.sequence},${i}`),this.committed=r.sequence}catch{this.failed+=1}}if(this.committed>0)try{e(`${no}_head`,`2,${this.pid},${this.committed},${this.dropped},${this.failed},${this.version}`)}catch{this.failed+=1}}};var os="[LF_LOC_STAB]",io="opensource-location_stability_f510s_hook@4cb9c12d5735b99e",bn=new hn(Process.id,io),so="",as="trinket_510s00_a13",Rp="f510c_a9",fn=as,Op={lockEnabled:!1,jumpGuard:!0,lateralSlackM:3.5,requireMotionEvidence:!0},ls=new pn,le=null;function cs(t){return t===28?Op:{}}var ds="debug.lf.location_stability_enabled",Pp="debug.lf.location_stability_still",_n="debug.lf.location_stability_state",ro="debug.lf.location_stability_a9_state",jp="debug.lf.location_stability_gyro",ao=0,lo=0,yn=!1,Fp="debug.lf.location_stability_heading",Dp="debug.lf.location_stability_resid",Up="debug.lf.location_stability_steer",Bp="debug.lf.location_stability_vehicle_used",zp="debug.lf.location_stability_speed_mps",Vp="debug.lf.location_stability_speed_src",Jp="debug.lf.location_stability_phase",Gp="debug.lf.location_stability_locks",$p="debug.lf.location_stability_cut",Hp="debug.lf.location_stability_pid",Zp="debug.lf.location_stability_version",qp="debug.lf.location_stability_profile",mn="debug.lf.location_stability_err",Wp="debug.lf.location_stability_guard",Kp="debug.lf.location_stability_frames",Qp="debug.lf.location_stability_beat",gn=0,vn=null,co=null,pe=null,is=!1,kt=0,Rt=0,ct="",lt=new Set;function Ke(t){console.log(`${os} ${t}`);try{je.use("android.util.Log").i(os,t)}catch{}}function Pt(t,e){try{return String(vn.get(t,e))}catch{return e}}function us(){try{J(Qp,String(Math.floor(Date.now()/1e3)))}catch{}}function J(t,e){try{vn.set(t,e)}catch{}}function Ft(t){ct=t,J(mn,t.replace(/[^\x20-\x7e]/g,"?").slice(0,80))}function Yp(){let t=Pt(Pp,"");return t==="1"?Fe.STILL:t==="0"?Fe.MOVING:Fe.UNKNOWN}var jt=Number.NaN,Ot="unknown",En=0,ze=0,ps=0;function hs(){pe&&pe.reset(),ls.reset(),le=null,lt.clear(),ao=0,lo=0,En=0,bn.reset(),so="",yn=!1}function at(t){if(kt+=1,Pt(ds,"0")!=="1"){yn&&hs();return}yn=!0;let e=Number(co.elapsedRealtime());ze=Number(t.getElapsedRealtimeNanos());let n=Number(t.getTime()),r=ns(ze,n,e,Date.now());if(!r){Ft("location_timestamp_missing_or_old");let _=`${ze},${n}`;if(_!==so){so=_;let f=Number(t.getLatitude()),m=Number(t.getLongitude());bn.record({utcMs:n,rawElapsedNanos:ze,receivedElapsedMs:e,rawLatitude:f,rawLongitude:m,actualLatitude:f,actualLongitude:m,gpsSpeedMps:t.hasSpeed()?Number(t.getSpeed()):Number.NaN,hasBearing:t.hasBearing(),bearingDeg:t.hasBearing()?Number(t.getBearing()):Number.NaN,decisionState:"PASS",decisionReason:"timestamp_rejected",guardMode:"none",guardReason:"timestamp_rejected",plannedRewrite:!1,rewriteApplied:!1})}return}if(lt.has(r.key)||r.elapsedNanos<=ao||ze===0&&n<=lo)return;lt.add(r.key),lt.size>512&&lt.delete(lt.values().next().value),ao=r.elapsedNanos,lo=n,ps+=1,pe||(pe=new xt(cs(gn))),En=e;let o=t.hasSpeed()?Number(t.getSpeed()):Number.NaN;le=gn===28?ls.evaluate(Pt("debug.lf.location_stability_vehicle",""),Pt("debug.lf.location_stability_imu",""),e,o):null,Ot=le&&Number.isFinite(le.speedMps)?"vehicle":Number.isFinite(o)&&o>=0?"gps":"unknown",jt=Ot==="vehicle"?le.speedMps:o;let i=gn===28?Fe.UNKNOWN:Yp(),s=t.hasAccuracy()?Number(t.getAccuracy()):Number.NaN,l=t.hasBearingAccuracy()?Number(t.getBearingAccuracyDegrees()):Number.NaN,a=Number(t.getLatitude()),c=Number(t.getLongitude()),d=t.hasBearing(),h=d?Number(t.getBearing()):Number.NaN,p=pe.onFrame({elapsedNanos:r.elapsedNanos,predictionTimePrecise:ts(ze,n),latitude:a,longitude:c,speedMps:jt,hasSpeed:Ot!=="unknown",wheels:i,hasBearing:d,bearingDeg:h,accuracyM:s,bearingAccuracyDeg:l,motionEvidence:le||void 0}),u=!1;if(p.rewritten)try{t.setLatitude(p.latitude),t.setLongitude(p.longitude),u=!0,Rt+=1}catch(_){Ft(`rewrite_failed:${_}`)}bn.record({utcMs:n,rawElapsedNanos:ze,receivedElapsedMs:e,measurementElapsedNanos:r.elapsedNanos,rawLatitude:a,rawLongitude:c,gpsSpeedMps:o,bearingDeg:h,hasBearing:d,usedSpeedMps:jt,speedSource:Ot,wheels:i,steerAngleDeg:le?.steerAngleDeg,vehicleElapsedMs:le?.vehicleElapsedMs,gyroDeltaRad:le?.gyroDeltaRad,imuEndpointMs:le?.imuEndpointMs,gyroState:le?.reason||"off",accuracyM:s,bearingAccuracyDeg:l,decisionState:p.state,decisionReason:p.reason,guardMode:p.guardMode||"lock",guardReason:p.guardReason||p.reason,plannedLatitude:p.latitude,plannedLongitude:p.longitude,actualLatitude:Number(t.getLatitude()),actualLongitude:Number(t.getLongitude()),plannedRewrite:p.rewritten,rewriteApplied:u})}function Xp(){try{return Number(je.use("android.os.Build$VERSION").SDK_INT.value)}catch{return-1}}function oo(t,e,n){try{let r=t[e].overload("boolean","android.location.Location");return r.implementation=function(o,i){try{i&&n(i)}catch(s){Ft(`hook_${e}:${s}`)}return r.call(this,o,i)},1}catch{return 0}}function eh(t,e,n){try{let r=t[e].overload("android.location.LocationResult");return r.implementation=function(o){try{if(o&&typeof o.getLocations=="function"){let i=o.getLocations(),s=i?Number(i.size()):0;for(let l=0;l<s;l+=1)n(i.get(l))}}catch{}return r.call(this,o)},1}catch{return 0}}function ss(t,e,n){try{let r=t[e].overload("[Landroid.location.Location;");return r.implementation=function(o){try{let i=o?Number(o.length):0;for(let s=0;s<i;s+=1)n(o[s])}catch(i){Ft(`hook_batch:${i}`)}return r.call(this,o)},1}catch{return 0}}function th(){let t=Xp();if(t!==33&&t!==28){ct=`sdk_${t}`,J(mn,ct),J(_n,"off"),J(ro,"off"),Ke(`target_mismatch sdk=${t} profile=${fn}`);return}if(is){Ke("already_installed");return}gn=t,fn=t===33?as:Rp,pe=new xt(cs(t)),vn=je.use("android.os.SystemProperties"),co=je.use("android.os.SystemClock");let e=t===33?"com.android.server.location.gnss.GnssLocationProvider":"com.android.server.location.GnssLocationProvider",n=je.use(e),r=0;if(r+=oo(n,"onReportLocation",at),r+=oo(n,"handleReportLocation",at),r+=oo(n,"reportLocation",at),r+=eh(n,"reportLocation",at),r+=ss(n,"onReportLocations",at),r+=ss(n,"reportLocationBatch",at),r===0){ct="no_entry_point",J(mn,ct),J(_n,"off"),J(ro,"off"),Ke(`hook_install_failed reason=no_entry_point class=${e}`);return}is=!0,J(Hp,String(Process.id)),J(Zp,io),J(qp,fn),J(_n,"installed"),J(ro,"installed"),J(mn,""),us(),Ke(`hooks_installed profile=${fn} version=${io}`)}je.perform(()=>{if(!je.available){Ke("java_bridge_loaded_but_vm_unavailable");return}try{th()}catch(s){Ke(`install_failed ${s}`);return}let t="",e="",n=-1,r=-1,o=-1,i=-1;setInterval(()=>je.perform(()=>{try{bn.flush((f,m)=>vn.set(f,m)),us(),J("debug.lf.location_stability_frame_elapsed",String(ze)),J("debug.lf.location_stability_unique",String(ps));let s=Pt(ds,"0")==="1",l=Number(co.elapsedRealtime()),a=s&&En>0&&l-En<=3e3;!s&&yn&&hs(),J(Up,a&&Number.isFinite(le?.steerAngleDeg)?String(le.steerAngleDeg):"na"),J(zp,a&&Number.isFinite(jt)?jt.toFixed(3):"na"),J(Vp,a?Ot:"unknown"),J(Bp,a?String(le?.vehicleElapsedMs||""):""),J(jp,a&&le?.reason||"off"),J("debug.lf.location_stability_gyro_delta",a&&Number.isFinite(le?.gyroDeltaRad)?le.gyroDeltaRad.toFixed(5):"na"),J("debug.lf.location_stability_imu_used",a?String(le?.imuEndpointMs||""):""),J("debug.lf.location_stability_imu_frames","0"),J("debug.lf.location_stability_imu_cover","");let c=pe.guardHeading,d=pe.lastLateralResidual;J(Fp,Number.isFinite(c)?(c*57.29578).toFixed(1):"na"),J(Dp,Number.isFinite(d)?d.toFixed(2):"na");let h=s?"installed":"off";h!==t&&(t=h,J(_n,h));let p=s?pe?pe.state.toLowerCase():"idle":"off";p!==e&&(e=p,J(Jp,p));let u=pe?pe.lockCount:0;u!==n&&(n=u,J(Gp,String(u))),Rt!==r&&(r=Rt,J($p,String(Rt)));let _=pe?pe.guardHeld:0;_!==o&&(o=_,J(Wp,String(_))),kt!==i&&(i=kt,J(Kp,String(kt)))}catch(s){Ft(`publish:${s}`)}}),1e3),setTimeout(()=>{Ke(`stat frames=${kt} cut=${Rt} state=${pe?pe.state:"-"} err=${ct||"-"}`)},8e3)});})();
/* LINGFANS_SCRIPT_ID: location_stability_f510s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-location_stability_f510s_hook@4cb9c12d5735b99e */
/* LINGFANS_PLAN_BINDING: plan.location_stability_a9|runtime.location_stability_a9.8f4f6f493fbbcc9f */
/* LINGFANS_PLAN_BINDING: plan.location_stability|runtime.location_stability.b70cddf18cf0b545 */
