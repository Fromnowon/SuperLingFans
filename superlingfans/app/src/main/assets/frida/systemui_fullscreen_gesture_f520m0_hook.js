"use strict";(()=>{var Ki=Object.defineProperty;var Yi=(n,e)=>{for(var t in e)Ki(n,t,{get:e[t],enumerable:!0})};var Ce=[],ve=[],on="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let n=0,e=on.length;n<e;++n)Ce[n]=on[n],ve[on.charCodeAt(n)]=n;ve[45]=62;ve[95]=63;function Qi(n){let e=n.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let t=n.indexOf("=");t===-1&&(t=e);let r=t===e?0:4-t%4;return[t,r]}function Xi(n,e,t){return(e+t)*3/4-t}function Gr(n){let e=Qi(n),t=e[0],r=e[1],o=new Uint8Array(Xi(n,t,r)),i=0,s=r>0?t-4:t,l;for(l=0;l<s;l+=4){let a=ve[n.charCodeAt(l)]<<18|ve[n.charCodeAt(l+1)]<<12|ve[n.charCodeAt(l+2)]<<6|ve[n.charCodeAt(l+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=ve[n.charCodeAt(l)]<<2|ve[n.charCodeAt(l+1)]>>4;o[i++]=a&255}if(r===1){let a=ve[n.charCodeAt(l)]<<10|ve[n.charCodeAt(l+1)]<<4|ve[n.charCodeAt(l+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function es(n){return Ce[n>>18&63]+Ce[n>>12&63]+Ce[n>>6&63]+Ce[n&63]}function ts(n,e,t){let r=[];for(let o=e;o<t;o+=3){let i=(n[o]<<16&16711680)+(n[o+1]<<8&65280)+(n[o+2]&255);r.push(es(i))}return r.join("")}function sn(n){let e=n.length,t=e%3,r=[],o=16383;for(let i=0,s=e-t;i<s;i+=o)r.push(ts(n,i,i+o>s?s:i+o));if(t===1){let i=n[e-1];r.push(Ce[i>>2]+Ce[i<<4&63]+"==")}else if(t===2){let i=(n[e-2]<<8)+n[e-1];r.push(Ce[i>>10]+Ce[i>>4&63]+Ce[i<<2&63]+"=")}return r.join("")}function ct(n,e,t,r,o){let i,s,l=o*8-r-1,a=(1<<l)-1,c=a>>1,d=-7,p=t?o-1:0,f=t?-1:1,u=n[e+p];for(p+=f,i=u&(1<<-d)-1,u>>=-d,d+=l;d>0;)i=i*256+n[e+p],p+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+n[e+p],p+=f,d-=8;if(i===0)i=1-c;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-c}return(u?-1:1)*s*Math.pow(2,i-r)}function an(n,e,t,r,o,i){let s,l,a,c=i*8-o-1,d=(1<<c)-1,p=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(l=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+p>=1?e+=f/a:e+=f*Math.pow(2,1-p),e*a>=2&&(s++,a/=2),s+p>=d?(l=0,s=d):s+p>=1?(l=(e*a-1)*Math.pow(2,o),s=s+p):(l=e*Math.pow(2,p-1)*Math.pow(2,o),s=0));o>=8;)n[t+u]=l&255,u+=_,l/=256,o-=8;for(s=s<<o|l,c+=o;c>0;)n[t+u]=s&255,u+=_,s/=256,c-=8;n[t+u-_]|=h*128}var os={INSPECT_MAX_BYTES:50},ln=2147483647;m.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(m.prototype,"parent",{enumerable:!0,get:function(){if(m.isBuffer(this))return this.buffer}});Object.defineProperty(m.prototype,"offset",{enumerable:!0,get:function(){if(m.isBuffer(this))return this.byteOffset}});function ke(n){if(n>ln)throw new RangeError('The value "'+n+'" is invalid for option "size"');let e=new Uint8Array(n);return Object.setPrototypeOf(e,m.prototype),e}function m(n,e,t){if(typeof n=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return pn(n)}return qr(n,e,t)}m.poolSize=8192;function qr(n,e,t){if(typeof n=="string")return ss(n,e);if(ArrayBuffer.isView(n))return as(n);if(n==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof n);if(n instanceof ArrayBuffer||n&&n.buffer instanceof ArrayBuffer||n instanceof SharedArrayBuffer||n&&n.buffer instanceof SharedArrayBuffer)return dn(n,e,t);if(typeof n=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=n.valueOf&&n.valueOf();if(r!=null&&r!==n)return m.from(r,e,t);let o=ls(n);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof n[Symbol.toPrimitive]=="function")return m.from(n[Symbol.toPrimitive]("string"),e,t);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof n)}m.from=function(n,e,t){return qr(n,e,t)};Object.setPrototypeOf(m.prototype,Uint8Array.prototype);Object.setPrototypeOf(m,Uint8Array);function Wr(n){if(typeof n!="number")throw new TypeError('"size" argument must be of type number');if(n<0)throw new RangeError('The value "'+n+'" is invalid for option "size"')}function is(n,e,t){return Wr(n),n<=0?ke(n):e!==void 0?typeof t=="string"?ke(n).fill(e,t):ke(n).fill(e):ke(n)}m.alloc=function(n,e,t){return is(n,e,t)};function pn(n){return Wr(n),ke(n<0?0:fn(n)|0)}m.allocUnsafe=function(n){return pn(n)};m.allocUnsafeSlow=function(n){return pn(n)};function ss(n,e){if((typeof e!="string"||e==="")&&(e="utf8"),!m.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let t=Kr(n,e)|0,r=ke(t),o=r.write(n,e);return o!==t&&(r=r.slice(0,o)),r}function cn(n){let e=n.length<0?0:fn(n.length)|0,t=ke(e);for(let r=0;r<e;r+=1)t[r]=n[r]&255;return t}function as(n){if(n instanceof Uint8Array){let e=new Uint8Array(n);return dn(e.buffer,e.byteOffset,e.byteLength)}return cn(n)}function dn(n,e,t){if(e<0||n.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(n.byteLength<e+(t||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&t===void 0?r=new Uint8Array(n):t===void 0?r=new Uint8Array(n,e):r=new Uint8Array(n,e,t),Object.setPrototypeOf(r,m.prototype),r}function ls(n){if(m.isBuffer(n)){let e=fn(n.length)|0,t=ke(e);return t.length===0||n.copy(t,0,0,e),t}if(n.length!==void 0)return typeof n.length!="number"||Number.isNaN(n.length)?ke(0):cn(n);if(n.type==="Buffer"&&Array.isArray(n.data))return cn(n.data)}function fn(n){if(n>=ln)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+ln.toString(16)+" bytes");return n|0}m.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==m.prototype};m.compare=function(e,t){if(e instanceof Uint8Array&&(e=m.from(e,e.offset,e.byteLength)),t instanceof Uint8Array&&(t=m.from(t,t.offset,t.byteLength)),!m.isBuffer(e)||!m.isBuffer(t))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===t)return 0;let r=e.length,o=t.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==t[i]){r=e[i],o=t[i];break}return r<o?-1:o<r?1:0};m.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};m.concat=function(e,t){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return m.alloc(0);let r;if(t===void 0)for(t=0,r=0;r<e.length;++r)t+=e[r].length;let o=m.allocUnsafe(t),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(m.isBuffer(s)||(s=m.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(m.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Kr(n,e){if(m.isBuffer(n))return n.length;if(ArrayBuffer.isView(n)||n instanceof ArrayBuffer)return n.byteLength;if(typeof n!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof n);let t=n.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&t===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return t;case"utf8":case"utf-8":return un(n).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return t*2;case"hex":return t>>>1;case"base64":return io(n).length;default:if(o)return r?-1:un(n).length;e=(""+e).toLowerCase(),o=!0}}m.byteLength=Kr;function cs(n,e,t){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((t===void 0||t>this.length)&&(t=this.length),t<=0)||(t>>>=0,e>>>=0,t<=e))return"";for(n||(n="utf8");;)switch(n){case"hex":return bs(this,e,t);case"utf8":case"utf-8":return Qr(this,e,t);case"ascii":return gs(this,e,t);case"latin1":case"binary":return ys(this,e,t);case"base64":return _s(this,e,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Es(this,e,t);default:if(r)throw new TypeError("Unknown encoding: "+n);n=(n+"").toLowerCase(),r=!0}}m.prototype._isBuffer=!0;function Ve(n,e,t){let r=n[e];n[e]=n[t],n[t]=r}m.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let t=0;t<e;t+=2)Ve(this,t,t+1);return this};m.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let t=0;t<e;t+=4)Ve(this,t,t+3),Ve(this,t+1,t+2);return this};m.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let t=0;t<e;t+=8)Ve(this,t,t+7),Ve(this,t+1,t+6),Ve(this,t+2,t+5),Ve(this,t+3,t+4);return this};m.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?Qr(this,0,e):cs.apply(this,arguments)};m.prototype.toLocaleString=m.prototype.toString;m.prototype.equals=function(e){if(!m.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:m.compare(this,e)===0};m.prototype.inspect=function(){let e="",t=os.INSPECT_MAX_BYTES;return e=this.toString("hex",0,t).replace(/(.{2})/g,"$1 ").trim(),this.length>t&&(e+=" ... "),"<Buffer "+e+">"};m.prototype[Symbol.for("nodejs.util.inspect.custom")]=m.prototype.inspect;m.prototype.compare=function(e,t,r,o,i){if(e instanceof Uint8Array&&(e=m.from(e,e.offset,e.byteLength)),!m.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(t===void 0&&(t=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),t<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&t>=r)return 0;if(o>=i)return-1;if(t>=r)return 1;if(t>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,l=r-t,a=Math.min(s,l),c=this.slice(o,i),d=e.slice(t,r);for(let p=0;p<a;++p)if(c[p]!==d[p]){s=c[p],l=d[p];break}return s<l?-1:l<s?1:0};function Yr(n,e,t,r,o){if(n.length===0)return-1;if(typeof t=="string"?(r=t,t=0):t>2147483647?t=2147483647:t<-2147483648&&(t=-2147483648),t=+t,Number.isNaN(t)&&(t=o?0:n.length-1),t<0&&(t=n.length+t),t>=n.length){if(o)return-1;t=n.length-1}else if(t<0)if(o)t=0;else return-1;if(typeof e=="string"&&(e=m.from(e,r)),m.isBuffer(e))return e.length===0?-1:$r(n,e,t,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(n,e,t):Uint8Array.prototype.lastIndexOf.call(n,e,t):$r(n,[e],t,r,o);throw new TypeError("val must be string, number or Buffer")}function $r(n,e,t,r,o){let i=1,s=n.length,l=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(n.length<2||e.length<2)return-1;i=2,s/=2,l/=2,t/=2}function a(d,p){return i===1?d[p]:d.readUInt16BE(p*i)}let c;if(o){let d=-1;for(c=t;c<s;c++)if(a(n,c)===a(e,d===-1?0:c-d)){if(d===-1&&(d=c),c-d+1===l)return d*i}else d!==-1&&(c-=c-d),d=-1}else for(t+l>s&&(t=s-l),c=t;c>=0;c--){let d=!0;for(let p=0;p<l;p++)if(a(n,c+p)!==a(e,p)){d=!1;break}if(d)return c}return-1}m.prototype.includes=function(e,t,r){return this.indexOf(e,t,r)!==-1};m.prototype.indexOf=function(e,t,r){return Yr(this,e,t,r,!0)};m.prototype.lastIndexOf=function(e,t,r){return Yr(this,e,t,r,!1)};function ds(n,e,t,r){t=Number(t)||0;let o=n.length-t;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let l=parseInt(e.substr(s*2,2),16);if(Number.isNaN(l))return s;n[t+s]=l}return s}function us(n,e,t,r){return Lt(un(e,n.length-t),n,t,r)}function ps(n,e,t,r){return Lt(Is(e),n,t,r)}function fs(n,e,t,r){return Lt(io(e),n,t,r)}function hs(n,e,t,r){return Lt(As(e,n.length-t),n,t,r)}m.prototype.write=function(e,t,r,o){if(t===void 0)o="utf8",r=this.length,t=0;else if(r===void 0&&typeof t=="string")o=t,r=this.length,t=0;else if(isFinite(t))t=t>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-t;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||t<0)||t>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return ds(this,e,t,r);case"utf8":case"utf-8":return us(this,e,t,r);case"ascii":case"latin1":case"binary":return ps(this,e,t,r);case"base64":return fs(this,e,t,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return hs(this,e,t,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};m.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function _s(n,e,t){return e===0&&t===n.length?sn(n):sn(n.slice(e,t))}function Qr(n,e,t){t=Math.min(n.length,t);let r=[],o=e;for(;o<t;){let i=n[o],s=null,l=i>239?4:i>223?3:i>191?2:1;if(o+l<=t){let a,c,d,p;switch(l){case 1:i<128&&(s=i);break;case 2:a=n[o+1],(a&192)===128&&(p=(i&31)<<6|a&63,p>127&&(s=p));break;case 3:a=n[o+1],c=n[o+2],(a&192)===128&&(c&192)===128&&(p=(i&15)<<12|(a&63)<<6|c&63,p>2047&&(p<55296||p>57343)&&(s=p));break;case 4:a=n[o+1],c=n[o+2],d=n[o+3],(a&192)===128&&(c&192)===128&&(d&192)===128&&(p=(i&15)<<18|(a&63)<<12|(c&63)<<6|d&63,p>65535&&p<1114112&&(s=p))}}s===null?(s=65533,l=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=l}return ms(r)}var Hr=4096;function ms(n){let e=n.length;if(e<=Hr)return String.fromCharCode.apply(String,n);let t="",r=0;for(;r<e;)t+=String.fromCharCode.apply(String,n.slice(r,r+=Hr));return t}function gs(n,e,t){let r="";t=Math.min(n.length,t);for(let o=e;o<t;++o)r+=String.fromCharCode(n[o]&127);return r}function ys(n,e,t){let r="";t=Math.min(n.length,t);for(let o=e;o<t;++o)r+=String.fromCharCode(n[o]);return r}function bs(n,e,t){let r=n.length;(!e||e<0)&&(e=0),(!t||t<0||t>r)&&(t=r);let o="";for(let i=e;i<t;++i)o+=Ts[n[i]];return o}function Es(n,e,t){let r=n.slice(e,t),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}m.prototype.slice=function(e,t){let r=this.length;e=~~e,t=t===void 0?r:~~t,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),t<0?(t+=r,t<0&&(t=0)):t>r&&(t=r),t<e&&(t=e);let o=this.subarray(e,t);return Object.setPrototypeOf(o,m.prototype),o};function ae(n,e,t){if(n%1!==0||n<0)throw new RangeError("offset is not uint");if(n+e>t)throw new RangeError("Trying to access beyond buffer length")}m.prototype.readUintLE=m.prototype.readUIntLE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=this[e],i=1,s=0;for(;++s<t&&(i*=256);)o+=this[e+s]*i;return o};m.prototype.readUintBE=m.prototype.readUIntBE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=this[e+--t],i=1;for(;t>0&&(i*=256);)o+=this[e+--t]*i;return o};m.prototype.readUint8=m.prototype.readUInt8=function(e,t){return e=e>>>0,t||ae(e,1,this.length),this[e]};m.prototype.readUint16LE=m.prototype.readUInt16LE=function(e,t){return e=e>>>0,t||ae(e,2,this.length),this[e]|this[e+1]<<8};m.prototype.readUint16BE=m.prototype.readUInt16BE=function(e,t){return e=e>>>0,t||ae(e,2,this.length),this[e]<<8|this[e+1]};m.prototype.readUint32LE=m.prototype.readUInt32LE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};m.prototype.readUint32BE=m.prototype.readUInt32BE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};m.prototype.readBigUInt64LE=function(e){e=e>>>0,Ke(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&dt(e,this.length-8);let o=t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};m.prototype.readBigUInt64BE=function(e){e=e>>>0,Ke(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&dt(e,this.length-8);let o=t*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};m.prototype.readIntLE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=this[e],i=1,s=0;for(;++s<t&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*t)),o};m.prototype.readIntBE=function(e,t,r){e=e>>>0,t=t>>>0,r||ae(e,t,this.length);let o=t,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*t)),s};m.prototype.readInt8=function(e,t){return e=e>>>0,t||ae(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};m.prototype.readInt16LE=function(e,t){e=e>>>0,t||ae(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};m.prototype.readInt16BE=function(e,t){e=e>>>0,t||ae(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};m.prototype.readInt32LE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};m.prototype.readInt32BE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};m.prototype.readBigInt64LE=function(e){e=e>>>0,Ke(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&dt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};m.prototype.readBigInt64BE=function(e){e=e>>>0,Ke(e,"offset");let t=this[e],r=this[e+7];(t===void 0||r===void 0)&&dt(e,this.length-8);let o=(t<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};m.prototype.readFloatLE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),ct(this,e,!0,23,4)};m.prototype.readFloatBE=function(e,t){return e=e>>>0,t||ae(e,4,this.length),ct(this,e,!1,23,4)};m.prototype.readDoubleLE=function(e,t){return e=e>>>0,t||ae(e,8,this.length),ct(this,e,!0,52,8)};m.prototype.readDoubleBE=function(e,t){return e=e>>>0,t||ae(e,8,this.length),ct(this,e,!1,52,8)};function _e(n,e,t,r,o,i){if(!m.isBuffer(n))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(t+r>n.length)throw new RangeError("Index out of range")}m.prototype.writeUintLE=m.prototype.writeUIntLE=function(e,t,r,o){if(e=+e,t=t>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;_e(this,e,t,r,l,0)}let i=1,s=0;for(this[t]=e&255;++s<r&&(i*=256);)this[t+s]=e/i&255;return t+r};m.prototype.writeUintBE=m.prototype.writeUIntBE=function(e,t,r,o){if(e=+e,t=t>>>0,r=r>>>0,!o){let l=Math.pow(2,8*r)-1;_e(this,e,t,r,l,0)}let i=r-1,s=1;for(this[t+i]=e&255;--i>=0&&(s*=256);)this[t+i]=e/s&255;return t+r};m.prototype.writeUint8=m.prototype.writeUInt8=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,1,255,0),this[t]=e&255,t+1};m.prototype.writeUint16LE=m.prototype.writeUInt16LE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2};m.prototype.writeUint16BE=m.prototype.writeUInt16BE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2};m.prototype.writeUint32LE=m.prototype.writeUInt32LE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4};m.prototype.writeUint32BE=m.prototype.writeUInt32BE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function Xr(n,e,t,r,o){oo(e,r,o,n,t,7);let i=Number(e&BigInt(4294967295));n[t++]=i,i=i>>8,n[t++]=i,i=i>>8,n[t++]=i,i=i>>8,n[t++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return n[t++]=s,s=s>>8,n[t++]=s,s=s>>8,n[t++]=s,s=s>>8,n[t++]=s,t}function eo(n,e,t,r,o){oo(e,r,o,n,t,7);let i=Number(e&BigInt(4294967295));n[t+7]=i,i=i>>8,n[t+6]=i,i=i>>8,n[t+5]=i,i=i>>8,n[t+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return n[t+3]=s,s=s>>8,n[t+2]=s,s=s>>8,n[t+1]=s,s=s>>8,n[t]=s,t+8}m.prototype.writeBigUInt64LE=function(e,t=0){return Xr(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))};m.prototype.writeBigUInt64BE=function(e,t=0){return eo(this,e,t,BigInt(0),BigInt("0xffffffffffffffff"))};m.prototype.writeIntLE=function(e,t,r,o){if(e=+e,t=t>>>0,!o){let a=Math.pow(2,8*r-1);_e(this,e,t,r,a-1,-a)}let i=0,s=1,l=0;for(this[t]=e&255;++i<r&&(s*=256);)e<0&&l===0&&this[t+i-1]!==0&&(l=1),this[t+i]=(e/s>>0)-l&255;return t+r};m.prototype.writeIntBE=function(e,t,r,o){if(e=+e,t=t>>>0,!o){let a=Math.pow(2,8*r-1);_e(this,e,t,r,a-1,-a)}let i=r-1,s=1,l=0;for(this[t+i]=e&255;--i>=0&&(s*=256);)e<0&&l===0&&this[t+i+1]!==0&&(l=1),this[t+i]=(e/s>>0)-l&255;return t+r};m.prototype.writeInt8=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1};m.prototype.writeInt16LE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2};m.prototype.writeInt16BE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2};m.prototype.writeInt32LE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4};m.prototype.writeInt32BE=function(e,t,r){return e=+e,t=t>>>0,r||_e(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};m.prototype.writeBigInt64LE=function(e,t=0){return Xr(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};m.prototype.writeBigInt64BE=function(e,t=0){return eo(this,e,t,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function to(n,e,t,r,o,i){if(t+r>n.length)throw new RangeError("Index out of range");if(t<0)throw new RangeError("Index out of range")}function no(n,e,t,r,o){return e=+e,t=t>>>0,o||to(n,e,t,4,34028234663852886e22,-34028234663852886e22),an(n,e,t,r,23,4),t+4}m.prototype.writeFloatLE=function(e,t,r){return no(this,e,t,!0,r)};m.prototype.writeFloatBE=function(e,t,r){return no(this,e,t,!1,r)};function ro(n,e,t,r,o){return e=+e,t=t>>>0,o||to(n,e,t,8,17976931348623157e292,-17976931348623157e292),an(n,e,t,r,52,8),t+8}m.prototype.writeDoubleLE=function(e,t,r){return ro(this,e,t,!0,r)};m.prototype.writeDoubleBE=function(e,t,r){return ro(this,e,t,!1,r)};m.prototype.copy=function(e,t,r,o){if(!m.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),t>=e.length&&(t=e.length),t||(t=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(t<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-t<o-r&&(o=e.length-t+r);let i=o-r;return this===e?this.copyWithin(t,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),t),i};m.prototype.fill=function(e,t,r,o){if(typeof e=="string"){if(typeof t=="string"?(o=t,t=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!m.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(t<0||this.length<t||this.length<r)throw new RangeError("Out of range index");if(r<=t)return this;t=t>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=t;i<r;++i)this[i]=e;else{let s=m.isBuffer(e)?e:m.from(e,o),l=s.length;if(l===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-t;++i)this[i+t]=s[i%l]}return this};var We={};function hn(n,e,t){We[n]=class extends t{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${n}]`,this.stack,delete this.name}get code(){return n}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${n}]: ${this.message}`}}}hn("ERR_BUFFER_OUT_OF_BOUNDS",function(n){return n?`${n} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);hn("ERR_INVALID_ARG_TYPE",function(n,e){return`The "${n}" argument must be of type number. Received type ${typeof e}`},TypeError);hn("ERR_OUT_OF_RANGE",function(n,e,t){let r=`The value of "${n}" is out of range.`,o=t;return Number.isInteger(t)&&Math.abs(t)>2**32?o=Zr(String(t)):typeof t=="bigint"&&(o=String(t),(t>BigInt(2)**BigInt(32)||t<-(BigInt(2)**BigInt(32)))&&(o=Zr(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Zr(n){let e="",t=n.length,r=n[0]==="-"?1:0;for(;t>=r+4;t-=3)e=`_${n.slice(t-3,t)}${e}`;return`${n.slice(0,t)}${e}`}function vs(n,e,t){Ke(e,"offset"),(n[e]===void 0||n[e+t]===void 0)&&dt(e,n.length-(t+1))}function oo(n,e,t,r,o,i){if(n>t||n<e){let s=typeof e=="bigint"?"n":"",l;throw i>3?e===0||e===BigInt(0)?l=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:l=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:l=`>= ${e}${s} and <= ${t}${s}`,new We.ERR_OUT_OF_RANGE("value",l,n)}vs(r,o,i)}function Ke(n,e){if(typeof n!="number")throw new We.ERR_INVALID_ARG_TYPE(e,"number",n)}function dt(n,e,t){throw Math.floor(n)!==n?(Ke(n,t),new We.ERR_OUT_OF_RANGE(t||"offset","an integer",n)):e<0?new We.ERR_BUFFER_OUT_OF_BOUNDS:new We.ERR_OUT_OF_RANGE(t||"offset",`>= ${t?1:0} and <= ${e}`,n)}var Ss=/[^+/0-9A-Za-z-_]/g;function ws(n){if(n=n.split("=")[0],n=n.trim().replace(Ss,""),n.length<2)return"";for(;n.length%4!==0;)n=n+"=";return n}function un(n,e){e=e||1/0;let t,r=n.length,o=null,i=[];for(let s=0;s<r;++s){if(t=n.charCodeAt(s),t>55295&&t<57344){if(!o){if(t>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=t;continue}if(t<56320){(e-=3)>-1&&i.push(239,191,189),o=t;continue}t=(o-55296<<10|t-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,t<128){if((e-=1)<0)break;i.push(t)}else if(t<2048){if((e-=2)<0)break;i.push(t>>6|192,t&63|128)}else if(t<65536){if((e-=3)<0)break;i.push(t>>12|224,t>>6&63|128,t&63|128)}else if(t<1114112){if((e-=4)<0)break;i.push(t>>18|240,t>>12&63|128,t>>6&63|128,t&63|128)}else throw new Error("Invalid code point")}return i}function Is(n){let e=[];for(let t=0;t<n.length;++t)e.push(n.charCodeAt(t)&255);return e}function As(n,e){let t,r,o,i=[];for(let s=0;s<n.length&&!((e-=2)<0);++s)t=n.charCodeAt(s),r=t>>8,o=t%256,i.push(o),i.push(r);return i}function io(n){return Gr(ws(n))}function Lt(n,e,t,r){let o;for(o=0;o<r&&!(o+t>=e.length||o>=n.length);++o)e[o+t]=n[o];return o}var Ts=function(){let n="0123456789abcdef",e=new Array(256);for(let t=0;t<16;++t){let r=t*16;for(let o=0;o<16;++o)e[r+o]=n[t]+n[o]}return e}();var Zt={};Yi(Zt,{ArtMethod:()=>Ut,ArtStackVisitor:()=>Zn,DVM_JNI_ENV_OFFSET_SELF:()=>Lo,HandleVector:()=>gt,VariableSizedHandleScope:()=>yt,backtrace:()=>lr,deoptimizeBootImage:()=>fr,deoptimizeEverything:()=>pr,deoptimizeMethod:()=>ur,ensureClassInitialized:()=>Wl,getAndroidApiLevel:()=>ne,getAndroidVersion:()=>bt,getApi:()=>G,getArtApexVersion:()=>tr,getArtClassSpec:()=>rr,getArtFieldSpec:()=>$t,getArtMethodSpec:()=>ye,getArtThreadFromEnv:()=>Ht,getArtThreadSpec:()=>Xe,makeArtClassLoaderVisitor:()=>ar,makeArtClassVisitor:()=>sr,makeMethodMangler:()=>zc,makeObjectVisitorPredicate:()=>_r,revertGlobalPatches:()=>cr,translateMethod:()=>Jc,withAllArtThreadsSuspended:()=>ir,withRunnableArtThread:()=>Se});var{pageSize:_n,pointerSize:Cs}=Process,mn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=_n/e,this.pages=[],this.free=[]}allocateSlice(e,t){let r=e.near===void 0,o=t===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(t<_n){let{free:i}=this,s=i.length,l=o?null:ptr(t-1);for(let a=0;a!==s;a++){let c=i[a],d=r||this._isSliceNear(c,e),p=o||c.and(l).isNull();if(d&&p)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let t=Memory.alloc(_n,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=t.add(i*r);this.free.push(s)}return this.pages.push(t),t}_isSliceNear(e,t){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=t,s=so(o.sub(e)),l=so(o.sub(r));return s.compare(i)<=0&&l.compare(i)<=0}freeSlice(e){this.free.push(e)}};function so(n){let e=Cs===4?31:63,t=ptr(1).shl(e).not();return n.and(t)}function gn(n){return new mn(n)}function ue(n,e){if(e!==0)throw new Error(n+" failed: "+e)}var Nt={v1_0:805371904,v1_2:805372416},xt={canTagObjects:1},{pointerSize:Ls}=Process,Ns={exceptions:"propagate"};function Me(n,e){this.handle=n,this.vm=e,this.vtable=n.readPointer()}Me.prototype.deallocate=ut(47,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});Me.prototype.getLoadedClasses=ut(78,"int32",["pointer","pointer","pointer"],function(n,e,t){let r=n(this.handle,e,t);ue("EnvJvmti::getLoadedClasses",r)});Me.prototype.iterateOverInstancesOfClass=ut(112,"int32",["pointer","pointer","int","pointer","pointer"],function(n,e,t,r,o){let i=n(this.handle,e,t,r,o);ue("EnvJvmti::iterateOverInstancesOfClass",i)});Me.prototype.getObjectsWithTags=ut(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(n,e,t,r,o,i){let s=n(this.handle,e,t,r,o,i);ue("EnvJvmti::getObjectsWithTags",s)});Me.prototype.addCapabilities=ut(142,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});function ut(n,e,t,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((n-1)*Ls).readPointer(),e,t,Ns));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Re(n,e,{limit:t}){let r=n,o=null;for(let i=0;i!==t;i++){let s=Instruction.parse(r),l=e(s,o);if(l!==null)return l;r=s.next,o=s}return null}function de(n){let e=null,t=!1;return function(...r){return t||(e=n(...r),t=!0),e}}function b(n,e){this.handle=n,this.vm=e}var kt=Process.pointerSize,je=2,xs=28,ks=34,Ms=37,Rs=40,Os=43,Ps=46,js=49,Fs=52,Ds=55,Us=58,Vs=61,Bs=64,zs=67,Js=70,Gs=73,$s=76,Hs=79,Zs=82,qs=85,Ws=88,Ks=91,Ys=114,Qs=117,Xs=120,ea=123,ta=126,na=129,ra=132,oa=135,ia=138,sa=141,aa=95,la=96,ca=97,da=98,ua=99,pa=100,fa=101,ha=102,_a=103,ma=104,ga=105,ya=106,ba=107,Ea=108,va=109,Sa=110,wa=111,Ia=112,Aa=145,Ta=146,Ca=147,La=148,Na=149,xa=150,ka=151,Ma=152,Ra=153,Oa=154,Pa=155,ja=156,Fa=157,Da=158,Ua=159,Va=160,Ba=161,za=162,Ja={pointer:ks,uint8:Ms,int8:Rs,uint16:Os,int16:Ps,int32:js,int64:Fs,float:Ds,double:Us,void:Vs},Ga={pointer:Bs,uint8:zs,int8:Js,uint16:Gs,int16:$s,int32:Hs,int64:Zs,float:qs,double:Ws,void:Ks},$a={pointer:Ys,uint8:Qs,int8:Xs,uint16:ea,int16:ta,int32:na,int64:ra,float:oa,double:ia,void:sa},Ha={pointer:aa,uint8:la,int8:ca,uint16:da,int16:ua,int32:pa,int64:fa,float:ha,double:_a},Za={pointer:ma,uint8:ga,int8:ya,uint16:ba,int16:Ea,int32:va,int64:Sa,float:wa,double:Ia},qa={pointer:Aa,uint8:Ta,int8:Ca,uint16:La,int16:Na,int32:xa,int64:ka,float:Ma,double:Ra},Wa={pointer:Oa,uint8:Pa,int8:ja,uint16:Fa,int16:Da,int32:Ua,int64:Va,float:Ba,double:za},lo={exceptions:"propagate"},yn=null,Nn=[];b.dispose=function(n){Nn.forEach(n.deleteGlobalRef,n),Nn=[]};function Be(n){return Nn.push(n),n}function Mt(n){return yn===null&&(yn=n.handle.readPointer()),yn}function N(n,e,t,r){let o=null;return function(){o===null&&(o=new NativeFunction(Mt(this).add(n*kt).readPointer(),e,t,lo));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}b.prototype.getVersion=N(4,"int32",["pointer"],function(n){return n(this.handle)});b.prototype.findClass=N(6,"pointer",["pointer","pointer"],function(n,e){let t=n(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),t});b.prototype.throwIfExceptionPending=function(){let n=this.exceptionOccurred();if(n.isNull())return;this.exceptionClear();let e=this.newGlobalRef(n);this.deleteLocalRef(n);let t=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(t);this.deleteLocalRef(t);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,Ka(this.vm,e)),o};function Ka(n,e){return function(){n.perform(t=>{t.deleteGlobalRef(e)})}}b.prototype.fromReflectedMethod=N(7,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.fromReflectedField=N(8,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.toReflectedMethod=N(9,"pointer",["pointer","pointer","pointer","uint8"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.getSuperclass=N(10,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.isAssignableFrom=N(11,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});b.prototype.toReflectedField=N(12,"pointer",["pointer","pointer","pointer","uint8"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.throw=N(13,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.exceptionOccurred=N(15,"pointer",["pointer"],function(n){return n(this.handle)});b.prototype.exceptionDescribe=N(16,"void",["pointer"],function(n){n(this.handle)});b.prototype.exceptionClear=N(17,"void",["pointer"],function(n){n(this.handle)});b.prototype.pushLocalFrame=N(19,"int32",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.popLocalFrame=N(20,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.newGlobalRef=N(21,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.deleteGlobalRef=N(22,"void",["pointer","pointer"],function(n,e){n(this.handle,e)});b.prototype.deleteLocalRef=N(23,"void",["pointer","pointer"],function(n,e){n(this.handle,e)});b.prototype.isSameObject=N(24,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});b.prototype.newLocalRef=N(25,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.allocObject=N(27,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getObjectClass=N(31,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.isInstanceOf=N(32,"uint8",["pointer","pointer","pointer"],function(n,e,t){return!!n(this.handle,e,t)});b.prototype.getMethodId=N(33,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getFieldId=N(94,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getIntField=N(100,"int32",["pointer","pointer","pointer"],function(n,e,t){return n(this.handle,e,t)});b.prototype.getStaticMethodId=N(113,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getStaticFieldId=N(144,"pointer",["pointer","pointer","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,Memory.allocUtf8String(t),Memory.allocUtf8String(r))});b.prototype.getStaticIntField=N(150,"int32",["pointer","pointer","pointer"],function(n,e,t){return n(this.handle,e,t)});b.prototype.getStringLength=N(164,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getStringChars=N(165,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.releaseStringChars=N(166,"void",["pointer","pointer","pointer"],function(n,e,t){n(this.handle,e,t)});b.prototype.newStringUtf=N(167,"pointer",["pointer","pointer"],function(n,e){let t=Memory.allocUtf8String(e);return n(this.handle,t)});b.prototype.getStringUtfChars=N(169,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.releaseStringUtfChars=N(170,"void",["pointer","pointer","pointer"],function(n,e,t){n(this.handle,e,t)});b.prototype.getArrayLength=N(171,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.newObjectArray=N(172,"pointer",["pointer","int32","pointer","pointer"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.getObjectArrayElement=N(173,"pointer",["pointer","pointer","int32"],function(n,e,t){return n(this.handle,e,t)});b.prototype.setObjectArrayElement=N(174,"void",["pointer","pointer","int32","pointer"],function(n,e,t,r){n(this.handle,e,t,r)});b.prototype.newBooleanArray=N(175,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newByteArray=N(176,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newCharArray=N(177,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newShortArray=N(178,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newIntArray=N(179,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newLongArray=N(180,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newFloatArray=N(181,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.newDoubleArray=N(182,"pointer",["pointer","int32"],function(n,e){return n(this.handle,e)});b.prototype.getBooleanArrayElements=N(183,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getByteArrayElements=N(184,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getCharArrayElements=N(185,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getShortArrayElements=N(186,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getIntArrayElements=N(187,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getLongArrayElements=N(188,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getFloatArrayElements=N(189,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.getDoubleArrayElements=N(190,"pointer",["pointer","pointer","pointer"],function(n,e){return n(this.handle,e,NULL)});b.prototype.releaseBooleanArrayElements=N(191,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseByteArrayElements=N(192,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseCharArrayElements=N(193,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseShortArrayElements=N(194,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseIntArrayElements=N(195,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseLongArrayElements=N(196,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseFloatArrayElements=N(197,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.releaseDoubleArrayElements=N(198,"pointer",["pointer","pointer","pointer","int32"],function(n,e,t){n(this.handle,e,t,je)});b.prototype.getByteArrayRegion=N(200,"void",["pointer","pointer","int","int","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setBooleanArrayRegion=N(207,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setByteArrayRegion=N(208,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setCharArrayRegion=N(209,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setShortArrayRegion=N(210,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setIntArrayRegion=N(211,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setLongArrayRegion=N(212,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setFloatArrayRegion=N(213,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.setDoubleArrayRegion=N(214,"void",["pointer","pointer","int32","int32","pointer"],function(n,e,t,r,o){n(this.handle,e,t,r,o)});b.prototype.registerNatives=N(215,"int32",["pointer","pointer","pointer","int32"],function(n,e,t,r){return n(this.handle,e,t,r)});b.prototype.monitorEnter=N(217,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.monitorExit=N(218,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getDirectBufferAddress=N(230,"pointer",["pointer","pointer"],function(n,e){return n(this.handle,e)});b.prototype.getObjectRefType=N(232,"int32",["pointer","pointer"],function(n,e){return n(this.handle,e)});var ao=new Map;function Rt(n,e,t,r){return kn(this,"p",Qa,n,e,t,r)}function xn(n,e,t,r){return kn(this,"v",Xa,n,e,t,r)}function Ya(n,e,t,r){return kn(this,"n",el,n,e,t,r)}function kn(n,e,t,r,o,i,s){if(s!==void 0)return t(n,r,o,i,s);let l=[r,e,o].concat(i).join("|"),a=ao.get(l);return a===void 0&&(a=t(n,r,o,i,lo),ao.set(l,a)),a}function Qa(n,e,t,r,o){return new NativeFunction(Mt(n).add(e*kt).readPointer(),t,["pointer","pointer","pointer"].concat(r),o)}function Xa(n,e,t,r,o){return new NativeFunction(Mt(n).add(e*kt).readPointer(),t,["pointer","pointer","pointer","..."].concat(r),o)}function el(n,e,t,r,o){return new NativeFunction(Mt(n).add(e*kt).readPointer(),t,["pointer","pointer","pointer","pointer","..."].concat(r),o)}b.prototype.constructor=function(n,e){return xn.call(this,xs,"pointer",n,e)};b.prototype.vaMethod=function(n,e,t){let r=Ja[n];if(r===void 0)throw new Error("Unsupported type: "+n);return xn.call(this,r,n,e,t)};b.prototype.nonvirtualVaMethod=function(n,e,t){let r=Ga[n];if(r===void 0)throw new Error("Unsupported type: "+n);return Ya.call(this,r,n,e,t)};b.prototype.staticVaMethod=function(n,e,t){let r=$a[n];if(r===void 0)throw new Error("Unsupported type: "+n);return xn.call(this,r,n,e,t)};b.prototype.getField=function(n){let e=Ha[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Rt.call(this,e,n,[])};b.prototype.getStaticField=function(n){let e=qa[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Rt.call(this,e,n,[])};b.prototype.setField=function(n){let e=Za[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Rt.call(this,e,"void",[n])};b.prototype.setStaticField=function(n){let e=Wa[n];if(e===void 0)throw new Error("Unsupported type: "+n);return Rt.call(this,e,"void",[n])};var bn=null;b.prototype.javaLangClass=function(){if(bn===null){let n=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,n);bn={handle:Be(this.newGlobalRef(n)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(n)}}return bn};var En=null;b.prototype.javaLangObject=function(){if(En===null){let n=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,n);En={handle:Be(this.newGlobalRef(n)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(n)}}return En};var vn=null;b.prototype.javaLangReflectConstructor=function(){if(vn===null){let n=this.findClass("java/lang/reflect/Constructor");try{vn={getGenericParameterTypes:this.getMethodId(n,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return vn};var Sn=null;b.prototype.javaLangReflectMethod=function(){if(Sn===null){let n=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,n);Sn={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(n)}}return Sn};var wn=null;b.prototype.javaLangReflectField=function(){if(wn===null){let n=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,n);wn={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(n)}}return wn};var In=null;b.prototype.javaLangReflectTypeVariable=function(){if(In===null){let n=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,n);In={handle:Be(this.newGlobalRef(n)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(n)}}return In};var An=null;b.prototype.javaLangReflectWildcardType=function(){if(An===null){let n=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,n);An={handle:Be(this.newGlobalRef(n)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return An};var Tn=null;b.prototype.javaLangReflectGenericArrayType=function(){if(Tn===null){let n=this.findClass("java/lang/reflect/GenericArrayType");try{Tn={handle:Be(this.newGlobalRef(n)),getGenericComponentType:this.getMethodId(n,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return Tn};var Cn=null;b.prototype.javaLangReflectParameterizedType=function(){if(Cn===null){let n=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,n);Cn={handle:Be(this.newGlobalRef(n)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(n)}}return Cn};var Ln=null;b.prototype.javaLangString=function(){if(Ln===null){let n=this.findClass("java/lang/String");try{Ln={handle:Be(this.newGlobalRef(n))}}finally{this.deleteLocalRef(n)}}return Ln};b.prototype.getClassName=function(n){let e=this.vaMethod("pointer",[])(this.handle,n,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};b.prototype.getObjectClassName=function(n){let e=this.getObjectClass(n);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};b.prototype.getActualTypeArgument=function(n){let e=this.vaMethod("pointer",[])(this.handle,n,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};b.prototype.getTypeNameFromFirstTypeElement=function(n){if(this.getArrayLength(n)>0){let t=this.getObjectArrayElement(n,0);try{return this.getTypeName(t)}finally{this.deleteLocalRef(t)}}else return"java.lang.Object"};b.prototype.getTypeName=function(n,e){let t=this.vaMethod("pointer",[]);if(this.isInstanceOf(n,this.javaLangClass().handle))return this.getClassName(n);if(this.isInstanceOf(n,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(n);if(this.isInstanceOf(n,this.javaLangReflectParameterizedType().handle)){let r=t(this.handle,n,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(n)+">"),o}else return this.isInstanceOf(n,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(n,this.javaLangReflectWildcardType().handle),"java.lang.Object"};b.prototype.getArrayTypeName=function(n){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(n,this.javaLangClass().handle))return this.getClassName(n);if(this.isInstanceOf(n,this.javaLangReflectGenericArrayType().handle)){let t=e(this.handle,n,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(t)+";"}finally{this.deleteLocalRef(t)}}else return"[Ljava.lang.Object;"};b.prototype.stringFromJni=function(n){let e=this.getStringChars(n);if(e.isNull())throw new Error("Unable to access string");try{let t=this.getStringLength(n);return e.readUtf16String(t)}finally{this.releaseStringChars(n,e)}};var co=65542,Ye=Process.pointerSize,Mn=Process.getCurrentThreadId(),ze=new Map,pt=new Map;function Le(n){let e=n.vm,t=null,r=null,o=null;function i(){let l=e.readPointer(),a={exceptions:"propagate"};t=new NativeFunction(l.add(4*Ye).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(l.add(5*Ye).readPointer(),"int32",["pointer"],a),o=new NativeFunction(l.add(6*Ye).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(l){let a=Process.getCurrentThreadId(),c=s(a);if(c!==null)return l(c);let d=this._tryGetEnv(),p=d!==null;p||(d=this.attachCurrentThread(),ze.set(a,!0)),this.link(a,d);try{return l(d)}finally{let f=a===Mn;if(f||this.unlink(a),!p&&!f){let u=ze.get(a);ze.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let l=Memory.alloc(Ye);return ue("VM::AttachCurrentThread",t(e,l,NULL)),new b(l.readPointer(),this)},this.detachCurrentThread=function(){ue("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let l=Process.getCurrentThreadId();ze.has(l)&&ze.set(l,!1)},this.getEnv=function(){let l=s(Process.getCurrentThreadId());if(l!==null)return l;let a=Memory.alloc(Ye),c=o(e,a,co);if(c===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ue("VM::GetEnv",c),new b(a.readPointer(),this)},this.tryGetEnv=function(){let l=s(Process.getCurrentThreadId());return l!==null?l:this._tryGetEnv()},this._tryGetEnv=function(){let l=this.tryGetEnvHandle(co);return l===null?null:new b(l,this)},this.tryGetEnvHandle=function(l){let a=Memory.alloc(Ye);return o(e,a,l)!==0?null:a.readPointer()},this.makeHandleDestructor=function(l){return()=>{this.perform(a=>{a.deleteGlobalRef(l)})}},this.link=function(l,a){let c=pt.get(l);c===void 0?pt.set(l,[a,1]):c[1]++},this.unlink=function(l){let a=pt.get(l);a[1]===1?pt.delete(l):a[1]--};function s(l){let a=pt.get(l);return a===void 0?null:a[0]}i.call(this)}Le.dispose=function(n){ze.get(Mn)===!0&&(ze.delete(Mn),n.detachCurrentThread())};var tl=4,v=Process.pointerSize,{readU32:nl,readPointer:rl,writeU32:ol,writePointer:il}=NativePointer.prototype,sl=1,al=8,ll=16,Ft=256,cl=524288,dl=2097152,Co=1073741824,ul=524288,pl=134217728,uo=1048576,fl=2097152,hl=268435456,_l=268435456,ml=0,Jn=3,Gn=5,er=ptr(1).not(),gl=2147467263,yl=4294963200,Gt=17*v,bl=18*v,Lo=12,El=112,vl=116,Sl=0,On=56,po=4,wl=8,Il=10,Al=12,Tl=14,Cl=28,Ll=36,Nl=0,xl=1,kl=2,Ml=3,Rl=4,Ol=5,Pl=6,jl=7,fo=2147483648,Fl=28,mt=3*v,Dl=3*v,Ul=1,Vl=1,No=de(Yl),Bl=de(dc),ye=de(pc),Xe=de(fc),zl=de(hc),Jl=de(wc),bt=de(yc),xo=de(bc),ne=de(Ec),tr=de(vc),Gl=de(Cc),$l=Process.arch==="ia32"?fd:pd,K={exceptions:"propagate"},ft={},Pn=null,jn=null,ko=null,ie=null,nr=[],Dt=new Map,Mo=[],Fn=null,ho=0,_o=!1,mo=!1,ht=null,Hl=[],Dn=null,Ot=null;function G(){return Pn===null&&(Pn=Zl()),Pn}function Zl(){let n=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(n.length===0)return null;let e=n[0],t=e.name.indexOf("art")!==-1?"art":"dalvik",r=t==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:t,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],K)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],K)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;ne()>=26?_=$l(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],K),this["art::JavaVMExt::DecodeGlobal"]=function(h,g,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],K);this["art::ThreadList::SuspendAll"]=function(h,g,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],K);this["art::ClassLinker::VisitClasses"]=function(h,g){_(h,g,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],K);this["art::gc::Heap::GetInstances"]=function(h,g,y,E,A){_(h,g,y,0,E,A)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=jt(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Tc(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=jt(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=jt(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=jt(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],K)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],K);this["art::mirror::Object::Clone"]=function(h,g){let y=NULL;return _(h,g,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],K);this["art::mirror::Object::Clone"]=function(h,g){return _(h,g,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],K);this["art::Instrumentation::DeoptimizeEverything"]=function(h,g){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:l={},optionals:a=new Set}=i,c=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],K):a.has(u)||c.push(u)}for(let[u,_]of Object.entries(l)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||c.push(u)}if(c.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+c.join(", "));let d=Memory.alloc(v),p=Memory.alloc(tl);if(ue("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,p)),p.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=ne(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(v).readPointer();o.artRuntime=h;let g=No(o),y=g.offset,E=y.instrumentation;o.artInstrumentation=E!==null?h.add(E):null,tr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let C=h.add(y.classLinker).readPointer(),M=uc(h,g).offset,P=C.add(M.quickResolutionTrampoline).readPointer(),k=C.add(M.quickImtConflictTrampoline).readPointer(),x=C.add(M.quickGenericJniTrampoline).readPointer(),S=C.add(M.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:C,quickResolutionTrampoline:P,quickImtConflictTrampoline:k,quickGenericJniTrampoline:x,quickToInterpreterBridgeTrampoline:S};let L=new Le(o);o.artQuickGenericJniTrampoline=Un(x,L),o.artQuickToInterpreterBridge=Un(S,L),o.artQuickResolutionTrampoline=Un(P,L),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=sd(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=ad(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),ie=xc(o,L),ud(o);let R=null;Object.defineProperty(o,"jvmti",{get(){return R===null&&(R=[ql(L,this.artRuntime)]),R[0]}})}let f=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],K),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],K),ko=r?Kn:Yn,o}function ql(n,e){let t=null;return n.perform(()=>{let r=G().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(v);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let l=Nt.v1_2|1073741824,a=n.tryGetEnvHandle(l);if(a===null)return;t=new Me(a,n);let c=Memory.alloc(8);c.writeU64(xt.canTagObjects),t.addCapabilities(c)!==0&&(t=null)}),t}function Wl(n,e){G().flavor==="art"&&n.getClassName(e)}function Kl(n){return{offset:v===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Yl(n){let e=n.vm,t=n.artRuntime,r=v===4?200:384,o=r+100*v,i=ne(),s=xo(),{isApiLevel34OrApexEquivalent:l}=n,a=null;for(let d=r;d!==o;d+=v)if(t.add(d).readPointer().equals(e)){let f,u=null;i>=33||s==="Tiramisu"||l?(f=[d-4*v],u=d-v):i>=30||s==="R"?(f=[d-3*v,d-4*v],u=d-v):i>=29?f=[d-2*v]:i>=27?f=[d-mt-3*v]:f=[d-mt-2*v];for(let _ of f){let h=_-v,g=h-v,y;l?y=g-9*v:i>=24?y=g-8*v:i>=23?y=g-7*v:y=g-4*v;let E={offset:{heap:y,threadList:g,internTable:h,classLinker:_,jniIdManager:u}};if(Ro(t,E)!==null){a=E;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let c=tr()>=36e7;return a.offset.instrumentation=c?rc(n):Xl(n),a.offset.jniIdsIndirection=ac(n),a}var Ql={ia32:go,x64:go,arm:ec,arm64:tc};function Xl(n){let e=n["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Re(e,Ql[Process.arch],{limit:30})}function go(n){if(n.mnemonic!=="lea")return null;let e=n.operands[1].value.disp;return e<256||e>1024?null:e}function ec(n){if(n.mnemonic!=="add.w")return null;let e=n.operands;if(e.length!==3)return null;let t=e[2];return t.type!=="imm"?null:t.value}function tc(n){if(n.mnemonic!=="add")return null;let e=n.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let t=e[2];if(t.type!=="imm")return null;let r=t.value.valueOf();return r<256||r>1024?null:r}var nc={ia32:yo,x64:yo,arm:oc,arm64:ic};function rc(n){let e=n["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Re(e,nc[Process.arch],{limit:30})}function yo(n){if(n.mnemonic!=="mov")return null;let e=n.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function oc(n){return null}function ic(n){if(n.mnemonic!=="ldr")return null;let e=n.operands;if(e[0].value==="x0")return null;let t=e[1].value;if(t.base!=="x0")return null;let r=t.disp;return r<256||r>1024?null:r}var sc={ia32:bo,x64:bo,arm:lc,arm64:cc};function ac(n){let e=n.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let t=Re(e,sc[Process.arch],{limit:20});if(t===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return t}function bo(n){return n.mnemonic==="cmp"?n.operands[0].value.disp:null}function lc(n){return n.mnemonic==="ldr.w"?n.operands[1].value.disp:null}function cc(n,e){if(e===null)return null;let{mnemonic:t}=n,{mnemonic:r}=e;return t==="cmp"&&r==="ldr"||t==="bl"&&r==="str"?e.operands[1].value.disp:null}function dc(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${v}-${ne()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function uc(n,e){let t=Ro(n,e);if(t===null)throw new Error("Unable to determine ClassLinker field offsets");return t}function Ro(n,e){if(jn!==null)return jn;let{classLinker:t,internTable:r}=e.offset,o=n.add(t).readPointer(),i=n.add(r).readPointer(),s=v===4?100:200,l=s+100*v,a=ne(),c=null;for(let d=s;d!==l;d+=v)if(o.add(d).readPointer().equals(i)){let f;a>=30||xo()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let u=d+f*v,_;a>=23?_=u-2*v:_=u-3*v,c={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-v,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+v}};break}return c!==null&&(jn=c),c}function rr(n){let t=null;return n.perform(r=>{let o=$t(n),i=ye(n),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},l={artArrayLengthSize:v,artArrayEntrySize:i.size,artArrayMax:100},a=(f,u,_)=>{let h=f.add(u).readPointer();if(h.isNull())return null;let g=_===4?h.readU32():h.readU64().valueOf();return g<=0?null:{length:g,data:h.add(_)}},c=(f,u,_,h)=>{try{let g=a(f,u,h.artArrayLengthSize);if(g===null)return!1;let y=Math.min(g.length,h.artArrayMax);for(let E=0;E!==y;E++)if(g.data.add(E*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),p=r.newGlobalRef(d);try{let f;Se(n,r,x=>{f=G()["art::JavaVMExt::DecodeGlobal"](n,x,p)});let u=So(r.getFieldId(p,"name","Ljava/lang/String;")),_=So(r.getStaticFieldId(p,"MAX_PRIORITY","I")),h=-1,g=-1;for(let x=0;x!==256;x+=4)h===-1&&c(f,x,_,s)&&(h=x),g===-1&&c(f,x,u,s)&&(g=x);if(g===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=g!==h?h:0,E=g,A=-1,C=dr(r.getMethodId(p,"getName","()Ljava/lang/String;"));for(let x=0;x!==256;x+=4)A===-1&&c(f,x,C,l)&&(A=x);if(A===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let M=-1,k=a(f,A,l.artArrayLengthSize).length;for(let x=A;x!==256;x+=4)if(f.add(x).readU16()===k){M=x;break}if(M===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");t={offset:{ifields:E,methods:A,sfields:y,copiedMethodsOffset:M}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(p)}}),t}function pc(n){let e=G(),t;return n.perform(r=>{let o=r.findClass("android/os/Process"),i=dr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),l=s.base,a=l.add(s.size),c=ne(),d=c<=21?8:v,p=sl|al|ll|Ft,f=~(Co|hl|fl)>>>0,u=null,_=null,h=2;for(let E=0;E!==64&&h!==0;E+=4){let A=i.add(E);if(u===null){let C=A.readPointer();C.compare(l)>=0&&C.compare(a)<0&&(u=E,h--)}_===null&&(A.readU32()&f)===p&&(_=E,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let g=u+d;t={size:c<=21?g+32:g+v,offset:{jniCode:u,quickCode:g,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(t.offset.interpreterCode=u-d)}),t}function $t(n){let e=ne();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function fc(n){let e=ne(),t;return n.perform(r=>{let o=Ht(r),i=r.handle,s=null,l=null,a=null,c=null,d=null,p=null;for(let f=144;f!==256;f+=v)if(o.add(f).readPointer().equals(i)){l=f-6*v,d=f-4*v,p=f+2*v,e<=22&&(l-=v,s=l-v-9*8-3*4,a=f+6*v,d-=v,p-=v),c=f+9*v,e<=22&&(c+=2*v+4,v===8&&(c+=4)),e>=23&&(c+=v);break}if(c===null)throw new Error("Unable to determine ArtThread field offsets");t={offset:{isExceptionReportedToInstrumentation:s,exception:l,throwLocation:a,topHandleScope:c,managedStack:d,self:p}}}),t}function hc(){return ne()>=23?{offset:{topQuickFrame:0,link:v}}:{offset:{topQuickFrame:2*v,link:0}}}var _c={ia32:Eo,x64:Eo,arm:mc,arm64:gc};function Un(n,e){let t;return e.perform(r=>{let o=Ht(r),i=_c[Process.arch],s=Instruction.parse(n),l=i(s);l!==null?t=o.add(l).readPointer():t=n}),t}function Eo(n){return n.mnemonic==="jmp"?n.operands[0].value.disp:null}function mc(n){return n.mnemonic==="ldr.w"?n.operands[1].value.disp:null}function gc(n){return n.mnemonic==="ldr"?n.operands[1].value.disp:null}function Ht(n){return n.handle.add(v).readPointer()}function yc(){return or("ro.build.version.release")}function bc(){return or("ro.build.version.codename")}function Ec(){return parseInt(or("ro.build.version.sdk"),10)}function vc(){try{let n=File.readAllText("/proc/self/mountinfo"),e=null,t=new Map;for(let o of n.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let l=i[10];s.includes("@")?t.set(l,s.split("@")[1]):e=l}let r=t.get(e);return r!==void 0?parseInt(r):vo()}catch{return vo()}}function vo(){return ne()*1e7}var Vn=null,Sc=92;function or(n){Vn===null&&(Vn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],K));let e=Memory.alloc(Sc);return Vn(Memory.allocUtf8String(n),e),e.readUtf8String()}function Se(n,e,t){let r=Jl(n,e),o=Ht(e).toString();if(ft[o]=t,r(e.handle),ft[o]!==void 0)throw delete ft[o],new Error("Unable to perform state transition; please file a bug")}function wc(n,e){let t=new NativeCallback(Ic,"void",["pointer"]);return jo(n,e,t)}function Ic(n){let e=n.toString(),t=ft[e];delete ft[e],t(n)}function ir(n){let e=G(),t=e.artThreadList;e["art::ThreadList::SuspendAll"](t,Memory.allocUtf8String("frida"),!1?1:0);try{n()}finally{e["art::ThreadList::ResumeAll"](t)}}var $n=class{constructor(e){let t=Memory.alloc(4*v),r=t.add(v);t.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*v).writePointer(o),this.handle=t,this._onVisit=o}};function sr(n){return G()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new $n(n):new NativeCallback(t=>n(t)===!0?1:0,"bool",["pointer","pointer"])}var Hn=class{constructor(e){let t=Memory.alloc(4*v),r=t.add(v);t.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*v).writePointer(o),this.handle=t,this._onVisit=o}};function ar(n){return new Hn(n)}var Ac={"include-inlined-frames":0,"skip-inlined-frames":1},Zn=class{constructor(e,t,r,o=0,i=!0){let s=G(),l=512,a=3*v,c=Memory.alloc(l+a);s["art::StackVisitor::StackVisitor"](c,e,t,Ac[r],o,i?1:0);let d=c.add(l);c.writePointer(d);let p=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*v).writePointer(p),this.handle=c,this._onVisitFrame=p;let f=c.add(v===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(v),this._curQuickFramePc=f.add(2*v),this._curOatQuickMethodHeader=f.add(3*v),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){G()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new Ut(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new zt;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},Ut=class{constructor(e){this.handle=e}prettyMethod(e=!0){let t=new zt;return G()["art::ArtMethod::PrettyMethod"](t,this.handle,e?1:0),t.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Tc(n){return function(e){let t=Memory.alloc(12);return Gl(n)(t,e),{frameSizeInBytes:t.readU32(),coreSpillMask:t.add(4).readU32(),fpSpillMask:t.add(8).readU32()}}}function Cc(n){let e=NULL;switch(Process.arch){case"ia32":e=Qe(32,t=>{t.putMovRegRegOffsetPtr("ecx","esp",4),t.putMovRegRegOffsetPtr("edx","esp",8),t.putCallAddressWithArguments(n,["ecx","edx"]),t.putMovRegReg("esp","ebp"),t.putPopReg("ebp"),t.putRet()});break;case"x64":e=Qe(32,t=>{t.putPushReg("rdi"),t.putCallAddressWithArguments(n,["rsi"]),t.putPopReg("rdi"),t.putMovRegPtrReg("rdi","rax"),t.putMovRegOffsetPtrReg("rdi",8,"edx"),t.putRet()});break;case"arm":e=Qe(16,t=>{t.putCallAddressWithArguments(n,["r0","r1"]),t.putPopRegs(["r0","lr"]),t.putMovRegReg("pc","lr")});break;case"arm64":e=Qe(64,t=>{t.putPushRegReg("x0","lr"),t.putCallAddressWithArguments(n,["x1"]),t.putPopRegReg("x2","lr"),t.putStrRegRegOffset("x0","x2",0),t.putStrRegRegOffset("w1","x2",8),t.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],K)}var Lc={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},qn={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function Qe(n,e){Fn===null&&(Fn=Memory.alloc(Process.pageSize));let t=Fn.add(ho),r=Process.arch,o=qn[r];return Memory.patchCode(t,n,i=>{let s=new o(i,{pc:t});if(e(s),s.flush(),s.offset>n)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${n}`)}),ho+=n,r==="arm"?t.or(1):t}function Nc(n,e){kc(e),jc(e)}function xc(n,e){let t=Xe(e).offset,r=zl().offset,o=`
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
`,i=8,s=v,l=v,a=v,d=Memory.alloc(i+s+l+a),p=d.add(i),f=p.add(s),u=f.add(l),_=n.find(v===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:p,replacements:f,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),g={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],g),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],g),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],g),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],g),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],g),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],g),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function kc(n){mo||(mo=!0,Mc(n),Rc(),Oc(),Pc())}function Mc(n){let e=G();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new Bt(r);o.activate(n),Mo.push(o)})}function Rc(){let n=G(),e=ne(),{isApiLevel34OrApexEquivalent:t}=n,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!t)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(t)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=n.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,ie.hooks.Interpreter.doCall)}function Oc(){let n=G(),t=n.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(t===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=n,i=ye(n.vm).offset.quickCode;Interceptor.attach(t,{onLeave(){ie.replacedMethods.synchronize(i,r,o)}})}function Pc(){let n=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=G(),t=e.module;for(let[r,o]of n){let i=t.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:l,artQuickToInterpreterBridge:a}=e,c=ye(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){ie.replacedMethods.synchronize(c,l,a)});return}}function jc(n){if(_o)return;if(_o=!0,!Dc()){let{getOatQuickMethodHeaderImpl:i}=ie;if(i===null)return;try{Interceptor.replace(i,ie.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=ne(),t=null,r=G();e>28?t=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(t=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),t!==null&&Interceptor.attach(t,ie.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,ie.hooks.Gc.runFlip)}var Fc={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Bn},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Bn},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Bn}],instrument:Vc},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:zn},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:zn},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:zn}],instrument:Bc}};function Bn({address:n,size:e}){let t=Instruction.parse(n.or(1)),[r,o]=t.operands,i=o.value.base,s=r.value,l=Instruction.parse(t.next.add(2)),a=ptr(l.operands[0].value),c=l.address.add(l.size),d,p;return l.mnemonic==="beq"?(d=c,p=a):(d=a,p=c),Re(d.or(1),f,{limit:3});function f(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:g}=u.operands[1].value;return h===i&&g===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:p}}:null}}function zn({address:n,size:e}){let[t,r]=Instruction.parse(n).operands,o=r.value.base,i="x"+t.value.substring(1),s=Instruction.parse(n.add(8)),l=ptr(s.operands[0].value),a=n.add(12),c,d;return s.mnemonic==="b.eq"?(c=a,d=l):(c=l,d=a),Re(c,p,{limit:3});function p(f){if(f.mnemonic!=="ldr")return null;let{base:u,disp:_}=f.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:l,whenRegularMethod:c,whenRuntimeMethod:d}}:null}}function Dc(){if(ne()<31)return!1;let n=Fc[Process.arch];if(n===void 0)return!1;let e=n.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Uc})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),t=[];for(let{base:r,size:o}of G().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:l}of e){let a=Memory.scanSync(r,o,i).map(({address:c,size:d})=>({address:c.sub(s),size:d+s})).filter(c=>{let d=l(c);return d===null?!1:(c.validationResult=d,!0)});t.push(...a)}return t.length===0?!1:(t.forEach(n.instrument),!0)}function Uc(){return{}}var Vt=class{constructor(e,t,r){this.address=e,this.size=t,this.originalCode=e.readByteArray(t),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Vc({address:n,size:e,validationResult:t}){let{methodReg:r,target:o}=t,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,l=>{let a=new ThumbWriter(l,{pc:i}),c=new ThumbRelocator(n,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let p=["r0","r1","r2","r3"];a.putPushRegs(p),a.putCallAddressWithArguments(ie.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(p);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let u=c.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne();s<10;){let _=c.readOne();if(_===0){s=10;break}s=_}c.writeAll(),a.putBranchAddress(n.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),nr.push(new Vt(n,s,i)),Memory.patchCode(n,s,l=>{let a=new ThumbWriter(l,{pc:n});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Bc({address:n,size:e,validationResult:t}){let{methodReg:r,scratchReg:o,target:i}=t,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,l=>{let a=new Arm64Writer(l,{pc:s}),c=new Arm64Relocator(n,a);for(let _=0;_!==2;_++)c.readOne();c.writeAll(),c.readOne(),c.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],p=d.length;for(let _=0;_!==p;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(ie.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=p-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),c.readOne();let f=c.input,u=f.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),c.writeOne(),a.putBranchAddress(f.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),nr.push(new Vt(n,e,s)),Memory.patchCode(n,e,l=>{let a=new Arm64Writer(l,{pc:n});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function zc(n){return new ko(n)}function Jc(n){return ie.replacedMethods.translate(n)}function lr(n,e={}){let{limit:t=16}=e,r=n.getEnv();return ht===null&&(ht=Gc(n,r)),ht.backtrace(r,t)}function Gc(n,e){let t=G(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:t["art::Thread::GetLongJumpContext"]??t["art::Context::Create"],art_stack_visitor_init:t["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:t["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:t["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:t["art::StackVisitor::DescribeLocation"],translate_method:ie.replacedMethods.translate,translate_location:t["art::Monitor::TranslateLocation"],get_class_location:t["art::mirror::Class::GetLocation"],cxx_delete:t.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],K),s=new NativeFunction(o._destroy,"void",["pointer"],K),l={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],l),c=new NativeFunction(o._get_frames,"pointer",["pointer"],l),d=jo(n,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,u)=>{let _=i(f,u),h=new Wn(_);return Script.bindWeak(h,p.bind(null,_)),h};function p(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(c(f).readUtf8String()),o}var Wn=class{constructor(e){this.handle=e}get id(){return ht.getId(this.handle)}get frames(){return ht.getFrames(this.handle)}};function cr(){Dt.forEach(n=>{n.vtablePtr.writePointer(n.vtable),n.vtableCountPtr.writeS32(n.vtableCount)}),Dt.clear();for(let n of Mo.splice(0))n.deactivate();for(let n of nr.splice(0))n.revert()}function dr(n){return Oo(n,"art::jni::JniIdManager::DecodeMethodId")}function So(n){return Oo(n,"art::jni::JniIdManager::DecodeFieldId")}function Oo(n,e){let t=G(),r=No(t).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=t.artRuntime;if(s.add(i).readInt()!==ml){let a=s.add(o).readPointer();return t[e](a,n)}}return n}var $c={ia32:Hc,x64:Zc,arm:qc,arm64:Wc};function Hc(n,e,t,r,o){let i=Xe(o).offset,s=ye(o).offset,l;return Memory.patchCode(n,128,a=>{let c=new X86Writer(a,{pc:n}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("ebp","esp"),c.putAndRegU32("esp",4294967280),c.putSubRegImm("esp",512),c.putBytes(p),c.putMovRegFsU32Ptr("ebx",i.self),c.putCallAddressWithAlignedArguments(ie.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),c.putTestRegReg("eax","eax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("ebp",7*4,"eax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("esp","ebp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<t&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("eax",s.quickCode),c.flush()}),l}function Zc(n,e,t,r,o){let i=Xe(o).offset,s=ye(o).offset,l;return Memory.patchCode(n,256,a=>{let c=new X86Writer(a,{pc:n}),d=new X86Relocator(e,c),p=[15,174,4,36],f=[15,174,12,36];c.putPushax(),c.putMovRegReg("rbp","rsp"),c.putAndRegU32("rsp",4294967280),c.putSubRegImm("rsp",512),c.putBytes(p),c.putMovRegGsU32Ptr("rbx",i.self),c.putCallAddressWithAlignedArguments(ie.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),c.putTestRegReg("rax","rax"),c.putJccShortLabel("je","restore_registers","no-hint"),c.putMovRegOffsetPtrReg("rbp",8*8,"rax"),c.putLabel("restore_registers"),c.putBytes(f),c.putMovRegReg("rsp","rbp"),c.putPopax(),c.putJccShortLabel("jne","invoke_replacement","no-hint");do l=d.readOne();while(l<t&&!d.eoi);d.writeAll(),d.eoi||c.putJmpAddress(e.add(l)),c.putLabel("invoke_replacement"),c.putJmpRegOffsetPtr("rdi",s.quickCode),c.flush()}),l}function qc(n,e,t,r,o){let i=ye(o).offset,s=e.and(er),l;return Memory.patchCode(n,128,a=>{let c=new ThumbWriter(a,{pc:n}),d=new ThumbRelocator(s,c),p=[45,237,16,10],f=[189,236,16,10];c.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),c.putBytes(p),c.putSubRegRegImm("sp","sp",8),c.putStrRegRegOffset("r0","sp",0),c.putCallAddressWithArguments(ie.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),c.putCmpRegImm("r0",0),c.putBCondLabel("eq","restore_registers"),c.putStrRegRegOffset("r0","sp",0),c.putLabel("restore_registers"),c.putLdrRegRegOffset("r0","sp",0),c.putAddRegRegImm("sp","sp",8),c.putBytes(f),c.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),c.putBCondLabel("ne","invoke_replacement");do l=d.readOne();while(l<t&&!d.eoi);d.writeAll(),d.eoi||c.putLdrRegAddress("pc",e.add(l)),c.putLabel("invoke_replacement"),c.putLdrRegRegOffset("pc","r0",i.quickCode),c.flush()}),l}function Wc(n,e,t,{availableScratchRegs:r},o){let i=ye(o).offset,s;return Memory.patchCode(n,256,l=>{let a=new Arm64Writer(l,{pc:n}),c=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(ie.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=c.readOne();while(s<t&&!c.eoi);if(c.writeAll(),!c.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var Kc={ia32:wo,x64:wo,arm:Yc,arm64:Qc};function wo(n,e,t){Memory.patchCode(n,16,r=>{let o=new X86Writer(r,{pc:n});o.putJmpAddress(e),o.flush()})}function Yc(n,e,t){let r=n.and(er);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Qc(n,e,t){Memory.patchCode(n,16,r=>{let o=new Arm64Writer(r,{pc:n});t===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Xc={ia32:5,x64:16,arm:8,arm64:16},Bt=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(er):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,t){let r=qn[Process.arch],o=Lc[Process.arch],{quickCodeAddress:i}=this,s=new r(i),l=new o(i,s),a;if(Process.arch==="arm64"){let c=new Set(["x16","x17"]);do{let d=l.readOne(),p=new Set(c),{read:f,written:u}=l.input.regsAccessed;for(let _ of[f,u])for(let h of _){let g;h.startsWith("w")?g="x"+h.substring(1):g=h,p.delete(g)}if(p.size===0)break;a=d,c=p}while(a<e&&!l.eoi);t.availableScratchRegs=c}else do a=l.readOne();while(a<e&&!l.eoi);return a>=e}_allocateTrampoline(){Ot===null&&(Ot=gn(v===4?128:256));let e=Xc[Process.arch],t,r,o=1,i={};if(v===4||this._canRelocateCode(e,i))t=e,r={};else{let s;Process.arch==="x64"?(t=5,s=gl):Process.arch==="arm64"&&(t=8,s=yl,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=t,this.trampoline=Ot.allocateSlice(r,o),i}_destroyTrampoline(){Ot.freeSlice(this.trampoline)}activate(e){let t=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=$c[Process.arch],l=s(r,o,i,t,e);this.overwrittenPrologueLength=l,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,l);let a=Kc[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:t}=this,r=qn[Process.arch];Memory.patchCode(e,t,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(t)),i.flush()}),this._destroyTrampoline()}};function ed(n){let e=G(),{module:t,artClassLinker:r}=e;return n.equals(r.quickGenericJniTrampoline)||n.equals(r.quickToInterpreterBridgeTrampoline)||n.equals(r.quickResolutionTrampoline)||n.equals(r.quickImtConflictTrampoline)||n.compare(t.base)>=0&&n.compare(t.base.add(t.size))<0}var Kn=class{constructor(e){let t=dr(e);this.methodId=t,this.originalMethod=null,this.hookedMethodId=t,this.replacementMethodId=null,this.interceptor=null}replace(e,t,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:l}=i;this.originalMethod=Io(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&_l)!==0&&td()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*v).readPointer(),this.originalMethod=Io(this.hookedMethodId,o)}let{hookedMethodId:c}=this,d=rd(c,o);this.replacementMethodId=d,Pt(d,{jniCode:e,accessFlags:(a&~(dl|cl|uo)|Ft|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let p=Co|pl|uo;(a&Ft)===0&&(p|=ul),Pt(c,{accessFlags:(a&~p|s)>>>0},o);let f=this.originalMethod.quickCode;if(l!==null&&f.equals(l)&&Pt(c,{quickCode:i.artQuickToInterpreterBridge},o),!ed(f)){let u=new Bt(f);u.activate(o),this.interceptor=u}ie.replacedMethods.set(c,d),Nc(c,o)}revert(e){let{hookedMethodId:t,interceptor:r}=this;Pt(t,this.originalMethod,e),ie.replacedMethods.delete(t),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,t,r,o){return this.hookedMethodId}};function td(){return ne()<28}function Io(n,e){let r=ye(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let l=n.add(s),a=i==="accessFlags"?nl:rl;return o[i]=a.call(l),o},{})}function Pt(n,e,t){let o=ye(t).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let l=n.add(s);(i==="accessFlags"?ol:il).call(l,e[i])})}var Yn=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,t,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,On);let l=r.reduce((f,u)=>f+u.size,0);t&&l++;let a=(s.add(po).readU32()|Ft)>>>0,c=l,d=0,p=l;s.add(po).writeU32(a),s.add(Il).writeU16(c),s.add(Al).writeU16(d),s.add(Tl).writeU16(p),s.add(Ll).writeU32(nd(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,On)}resolveTarget(e,t,r,o){let i=r.handle.add(Lo).readPointer(),s;if(t)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let l;t?l=s.add(Sl).readPointer():l=s;let a=l.toString(16),c=Dt.get(a);if(c===void 0){let f=l.add(vl),u=l.add(El),_=f.readPointer(),h=u.readS32(),g=h*v,y=Memory.alloc(2*g);Memory.copy(y,_,g),f.writePointer(y),c={classObject:l,vtablePtr:f,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},Dt.set(a,c)}let d=this.methodId.toString(16),p=c.targetMethods.get(d);if(p===void 0){p=Memory.dup(this.originalMethod,On);let f=c.shadowVtableCount++;c.shadowVtable.add(f*v).writePointer(p),p.add(wl).writeU16(f),c.vtableCountPtr.writeS32(c.shadowVtableCount),c.targetMethods.set(d,p)}return p}};function nd(n){if(Process.arch!=="ia32")return fo;let e=n.add(Cl).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return fo;let t;switch(e[0]){case"V":t=Nl;break;case"F":t=xl;break;case"D":t=kl;break;case"J":t=Ml;break;case"Z":case"B":t=jl;break;case"C":t=Pl;break;case"S":t=Ol;break;default:t=Rl;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return t<<Fl|r}function rd(n,e){let t=G();if(ne()<23){let r=t["art::Thread::CurrentFromGdb"]();return t["art::mirror::Object::Clone"](n,r)}return Memory.dup(n,ye(e).size)}function ur(n,e,t){Po(n,e,Gn,t)}function pr(n,e){Po(n,e,Jn)}function fr(n,e){let t=G();if(ne()<26)throw new Error("This API is only available on Android >= 8.0");Se(n,e,r=>{t["art::Runtime::DeoptimizeBootImage"](t.artRuntime)})}function Po(n,e,t,r){let o=G();if(ne()<24)throw new Error("This API is only available on Android >= 7.0");Se(n,e,i=>{if(ne()<30){if(!o.isJdwpStarted()){let l=od(o);Hl.push(l)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+v);switch(s.writeU32(t),t){case Jn:break;case Gn:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let l=o["art::Instrumentation::EnableDeoptimization"];switch(l!==void 0&&(s.add(Bl().offset.deoptimizationEnabled).readU8()||l(s)),t){case Jn:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Gn:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Qn=class{constructor(){let e=Process.getModuleByName("libart.so"),t=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Ao(),i=Ao();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(t,function(l){let a=l[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(l){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),t=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await t.writeAll(r),await e.readAll(r.length)}catch{}}};function od(n){let e=new Qn;n["art::Dbg::SetJdwpAllowed"](1);let t=id();n["art::Dbg::ConfigureJdwp"](t);let r=n["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):n["art::Dbg::StartJdwp"](),e}function id(){let n=ne()<28?2:3,e=0,t=n,r=!0,o=!1,i=e,s=8+mt+2,l=Memory.alloc(s);return l.writeU32(t).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(mt).writeU16(i),l}function Ao(){Dn===null&&(Dn=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let n=Memory.alloc(8);if(Dn(Ul,Vl,0,n)===-1)throw new Error("Unable to create socketpair for JDWP");return[n.readS32(),n.add(4).readS32()]}function sd(n){let e=Kl().offset,t=n.vm.add(e.globalsLock),r=n.vm.add(e.globals),o=n["art::IndirectReferenceTable::Add"],i=n["art::ReaderWriterMutex::ExclusiveLock"],s=n["art::ReaderWriterMutex::ExclusiveUnlock"],l=0;return function(a,c,d){i(t,c);try{return o(r,l,d)}finally{s(t,c)}}}function ad(n){let e=n["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(t,r,o){return e(r,o)}}var ld={ia32:To,x64:To,arm:cd,arm64:dd};function jo(n,e,t){let r=G(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(Gt).readPointer();let l,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?l=a:l=o.add(bl).readPointer();let c=ld[Process.arch];if(c===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,p=Xe(n).offset,f=p.exception,u=new Set,_=p.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=p.throwLocation;h!==null&&(u.add(h),u.add(h+v),u.add(h+2*v));let g=65536,y=Memory.alloc(g);return Memory.patchCode(y,g,E=>{d=c(E,y,i,l,f,u,t)}),d._code=y,d._callback=t,d}function To(n,e,t,r,o,i,s){let l={},a=new Set,c=[t];for(;c.length>0;){let h=c.shift();if(Object.values(l).some(({begin:M,end:P})=>h.compare(M)>=0&&h.compare(P)<0))continue;let y=h.toString(),E={begin:h},A=null,C=!1;do{if(h.equals(r)){C=!0;break}let M=Instruction.parse(h);A=M;let P=l[M.address.toString()];if(P!==void 0){delete l[P.begin.toString()],l[y]=P,P.begin=E.begin,E=null;break}let k=null;switch(M.mnemonic){case"jmp":k=ptr(M.operands[0].value),C=!0;break;case"je":case"jg":case"jle":case"jne":case"js":k=ptr(M.operands[0].value);break;case"ret":C=!0;break}k!==null&&(a.add(k.toString()),c.push(k),c.sort((x,S)=>x.compare(S))),h=M.next}while(!C);E!==null&&(E.end=A.address.add(A.size),l[y]=E)}let d=Object.keys(l).map(h=>l[h]);d.sort((h,g)=>h.begin.compare(g.begin));let p=l[t.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new X86Writer(n,{pc:e}),u=!1,_=null;return d.forEach(h=>{let g=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,f),E;for(;(E=y.readOne())!==0;){let A=y.input,{mnemonic:C}=A,M=A.address.toString();a.has(M)&&f.putLabel(M);let P=!0;switch(C){case"jmp":f.putJmpNearLabel(me(A.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(C,me(A.operands[0]),"no-hint"),P=!1;break;case"mov":{let[k,x]=A.operands;if(k.type==="mem"&&x.type==="imm"){let S=k.value,L=S.disp;if(L===o&&x.value.valueOf()===0){if(_=S.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),v===4)f.putAndRegU32("esp",4294967280);else{let R=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(R,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",R)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),u=!0,P=!1}else i.has(L)&&S.base===_&&(P=!1)}break}case"call":{let k=A.operands[0];k.type==="mem"&&k.value.disp===Gt&&(v===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),u=!0,P=!1);break}}if(P?y.writeAll():y.skipOne(),E===g)break}y.dispose()}),f.dispose(),u||hr(),new NativeFunction(e,"void",["pointer"],K)}function cd(n,e,t,r,o,i,s){let l={},a=new Set,c=ptr(1).not(),d=[t];for(;d.length>0;){let y=d.shift();if(Object.values(l).some(({begin:L,end:R})=>y.compare(L)>=0&&y.compare(R)<0))continue;let A=y.and(c),C=A.toString(),M=y.and(1),P={begin:A},k=null,x=!1,S=0;do{if(y.equals(r)){x=!0;break}let L=Instruction.parse(y),{mnemonic:R}=L;k=L;let j=y.and(c).toString(),U=l[j];if(U!==void 0){delete l[U.begin.toString()],l[C]=U,U.begin=P.begin,P=null;break}let V=S===0,D=null;switch(R){case"b":D=ptr(L.operands[0].value),x=V;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":D=ptr(L.operands[0].value);break;case"cbz":case"cbnz":D=ptr(L.operands[1].value);break;case"pop.w":V&&(x=L.operands.filter(z=>z.value==="pc").length===1);break}switch(R){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}D!==null&&(a.add(D.toString()),d.push(D.or(M)),d.sort((z,ee)=>z.compare(ee))),y=L.next}while(!x);P!==null&&(P.end=k.address.add(k.size),l[C]=P)}let p=Object.keys(l).map(y=>l[y]);p.sort((y,E)=>y.begin.compare(E.begin));let f=l[t.and(c).toString()];p.splice(p.indexOf(f),1),p.unshift(f);let u=new ThumbWriter(n,{pc:e}),_=!1,h=null,g=null;return p.forEach(y=>{let E=new ThumbRelocator(y.begin,u),A=y.begin,C=y.end,M=0;do{if(E.readOne()===0)throw new Error("Unexpected end of block");let k=E.input;A=k.address,M=k.size;let{mnemonic:x}=k,S=A.toString();a.has(S)&&u.putLabel(S);let L=!0;switch(x){case"b":u.putBLabel(me(k.operands[0])),L=!1;break;case"beq.w":u.putBCondLabelWide("eq",me(k.operands[0])),L=!1;break;case"bne.w":u.putBCondLabelWide("ne",me(k.operands[0])),L=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(x.substr(1),me(k.operands[0])),L=!1;break;case"cbz":{let R=k.operands;u.putCbzRegLabel(R[0].value,me(R[1])),L=!1;break}case"cbnz":{let R=k.operands;u.putCbnzRegLabel(R[0].value,me(R[1])),L=!1;break}case"str":case"str.w":{let R=k.operands[1].value,w=R.disp;if(w===o){h=R.base;let j=h!=="r4"?"r4":"r5",U=["r0","r1","r2","r3",j,"r9","r12","lr"];u.putPushRegs(U),u.putMrsRegReg(j,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",j),u.putPopRegs(U),_=!0,L=!1}else i.has(w)&&R.base===h&&(L=!1);break}case"ldr":{let[R,w]=k.operands;if(w.type==="mem"){let j=w.value;j.base[0]==="r"&&j.disp===Gt&&(g=R.value)}break}case"blx":k.operands[0].value===g&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,g=null,L=!1);break}L?E.writeAll():E.skipOne()}while(!A.add(M).equals(C));E.dispose()}),u.dispose(),_||hr(),new NativeFunction(e.or(1),"void",["pointer"],K)}function dd(n,e,t,r,o,i,s){let l={},a=new Set,c=[t];for(;c.length>0;){let y=c.shift();if(Object.values(l).some(({begin:k,end:x})=>y.compare(k)>=0&&y.compare(x)<0))continue;let A=y.toString(),C={begin:y},M=null,P=!1;do{if(y.equals(r)){P=!0;break}let k;try{k=Instruction.parse(y)}catch(L){if(y.readU32()===0){P=!0;break}else throw L}M=k;let x=l[k.address.toString()];if(x!==void 0){delete l[x.begin.toString()],l[A]=x,x.begin=C.begin,C=null;break}let S=null;switch(k.mnemonic){case"b":S=ptr(k.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(k.operands[0].value);break;case"cbz":case"cbnz":S=ptr(k.operands[1].value);break;case"tbz":case"tbnz":S=ptr(k.operands[2].value);break;case"ret":P=!0;break}S!==null&&(a.add(S.toString()),c.push(S),c.sort((L,R)=>L.compare(R))),y=k.next}while(!P);C!==null&&(C.end=M.address.add(M.size),l[A]=C)}let d=Object.keys(l).map(y=>l[y]);d.sort((y,E)=>y.begin.compare(E.begin));let p=l[t.toString()];d.splice(d.indexOf(p),1),d.unshift(p);let f=new Arm64Writer(n,{pc:e});f.putBLabel("performTransition");let u=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,g=null;return d.forEach(y=>{let E=y.end.sub(y.begin).toInt32(),A=new Arm64Relocator(y.begin,f),C;for(;(C=A.readOne())!==0;){let M=A.input,{mnemonic:P}=M,k=M.address.toString();a.has(k)&&f.putLabel(k);let x=!0;switch(P){case"b":f.putBLabel(me(M.operands[0])),x=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(P.substr(2),me(M.operands[0])),x=!1;break;case"cbz":{let S=M.operands;f.putCbzRegLabel(S[0].value,me(S[1])),x=!1;break}case"cbnz":{let S=M.operands;f.putCbnzRegLabel(S[0].value,me(S[1])),x=!1;break}case"tbz":{let S=M.operands;f.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),me(S[2])),x=!1;break}case"tbnz":{let S=M.operands;f.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),me(S[2])),x=!1;break}case"str":{let S=M.operands,L=S[0].value,R=S[1].value,w=R.disp;L==="xzr"&&w===o?(h=R.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(u),f.putPopRegReg("x0","lr"),_=!0,x=!1):i.has(w)&&R.base===h&&(x=!1);break}case"ldr":{let S=M.operands,L=S[1].value;L.base[0]==="x"&&L.disp===Gt&&(g=S[0].value);break}case"blr":M.operands[0].value===g&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,g=null,x=!1);break}if(x?A.writeAll():A.skipOne(),C===E)break}A.dispose()}),f.dispose(),_||hr(),new NativeFunction(e,"void",["pointer"],K)}function hr(){throw new Error("Unable to parse ART internals; please file a bug")}function ud(n){let e=n["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,ie.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function me(n){return ptr(n.value).toString()}function pd(n,e){return new NativeFunction(n,"pointer",e,K)}function fd(n,e){let t=new NativeFunction(n,"void",["pointer"].concat(e),K);return function(){let r=Memory.alloc(v);return t(r,...arguments),r.readPointer()}}function jt(n,e){let{arch:t}=Process;switch(t){case"ia32":case"arm64":{let r;t==="ia32"?r=Qe(64,s=>{let l=1+e.length,a=l*4;s.putSubRegImm("esp",a);for(let c=0;c!==l;c++){let d=c*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(n),s.putAddRegImm("esp",a-4),s.putRet()}):r=Qe(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((l,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",n),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),K),i=function(...s){o(...s)};return i.handle=r,i.impl=n,i}default:{let r=new NativeFunction(n,"void",["pointer"].concat(e),K);return r.impl=n,r}}}var zt=class{constructor(){this.handle=Memory.alloc(mt)}dispose(){let[e,t]=this._getData();t||G().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,t=(e.readU8()&1)===0;return[t?e.add(1):e.add(2*v).readPointer(),t]}},Xn=class{$delete(){this.dispose(),G().$delete(this)}constructor(e,t){this.handle=e,this._begin=e,this._end=e.add(v),this._storage=e.add(2*v),this._elementSize=t}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){G().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},gt=class n extends Xn{static $new(){let e=new n(G().$new(Dl));return e.init(),e}constructor(e){super(e,v)}get handles(){let e=[],t=this.begin,r=this.end;for(;!t.equals(r);)e.push(t.readPointer()),t=t.add(v);return e}},hd=0,Fo=v,Do=Fo+4,_d=-1,Jt=class n{$delete(){this.dispose(),G().$delete(this)}constructor(e){this.handle=e,this._link=e.add(hd),this._numberOfReferences=e.add(Fo)}init(e,t){this.link=e,this.numberOfReferences=t}dispose(){}get link(){return new n(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Uo=bd(Do),Vo=Uo+v,md=Vo+v,yt=class n extends Jt{static $new(e,t){let r=new n(G().$new(md));return r.init(e,t),r}constructor(e){super(e),this._self=e.add(Uo),this._currentScope=e.add(Vo);let o=(64-v-4-4)/4;this._scopeLayout=_t.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,t){let r=e.add(Xe(t).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),_d),this.self=e,this.currentScope=_t.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let t=e.link;e.$delete(),this.currentScope=t}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new _t(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},_t=class n extends Jt{static $new(e){let t=new n(G().$new(e.size),e);return t.init(),t}constructor(e,t){super(e);let{offset:r}=t;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=t}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let t=this.pos,r=this._refsStorage.add(t*4);return r.writeS32(e.toInt32()),this.pos=t+1,r}static layoutForCapacity(e){let t=Do,r=t+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:t,pos:r}}}},gd={arm:function(n,e){let t=Process.pageSize,r=Memory.alloc(t);Memory.protect(r,t,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,l=s+4,a=l+4;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*2).writeU16(d)}),c.add(s).writeS32(n),c.add(l).writePointer(o)}),r.or(1)},arm64:function(n,e){let t=Process.pageSize,r=Memory.alloc(t);Memory.protect(r,t,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,l=s+4,a=l+8;return Memory.patchCode(r,a,function(c){i.forEach((d,p)=>{c.add(p*4).writeU32(d)}),c.add(s).writeS32(n),c.add(l).writePointer(o)}),r}};function _r(n,e){return(gd[Process.arch]||yd)(n,e)}function yd(n,e){return new NativeCallback(t=>{t.readS32()===n&&e(t)},"void",["pointer","pointer"])}function bd(n){let e=n%v;return e!==0?n+v-e:n}var Ed=4,{pointerSize:J}=Process,vd=256,Sd=65536,wd=131072,Id=33554432,Ad=67108864,Td=134217728,Je={exceptions:"propagate"},Go=de(Ud),Cd=de(Bd),Ld=de(jd),mr=null,gr=!1,qt=new Map,Et=new Map;function Ne(){return mr===null&&(mr=Nd()),mr}function Nd(){let n=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(n.length===0)return null;let e=n[0],t={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let c=new NativeFunction(a,"void",["pointer"],Je);this["Method::clear_code"]=function(d){c(d)}},_ZN6Method10clear_codeEb:function(a){let c=new NativeFunction(a,"void",["pointer","int"],Je),d=0;this["Method::clear_code"]=function(p){c(p,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer"],Je);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let c=new NativeFunction(a,"void",["pointer","pointer","pointer"],Je);this["ConstantPoolCache::adjust_method_entries"]=function(d,p,f){c(d,p,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],Je)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let c=a.module,d=a.functions||{},p=a.variables||{},f=new Set(a.optionals||[]),u=c.enumerateExports().reduce(function(h,g){return h[g.name]=g,h},{}),_=c.enumerateSymbols().reduce(function(h,g){return h[g.name]=g,h},u);Object.keys(d).forEach(function(h){let g=_[h];if(g!==void 0){let y=d[h];typeof y=="function"?y.call(t,g.address):t[y[0]]=new NativeFunction(g.address,y[1],y[2],Je)}else f.has(h)||o.push(h)}),Object.keys(p).forEach(function(h){let g=_[h];g!==void 0?p[h].call(t,g.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(J),s=Memory.alloc(Ed);if(ue("JNI_GetCreatedJavaVMs",t.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;t.vm=i.readPointer();let l=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[c,d,p]]of Object.entries(l)){let f=Module.findGlobalExportByName(c);if(f===null&&(f=DebugSymbol.fromName(c).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${c}'`);t[a]=new NativeFunction(f,d,p,Je)}return t.jvmti=xd(t),t["JavaThread::thread_from_jni_environment"]===void 0&&(t["JavaThread::thread_from_jni_environment"]=Md(t)),t}function xd(n){let e=new Le(n),t;return e.perform(()=>{let r=e.tryGetEnvHandle(Nt.v1_0);if(r===null)throw new Error("JVMTI not available");t=new Me(r,e);let o=Memory.alloc(8);o.writeU64(xt.canTagObjects);let i=t.addCapabilities(o);ue("getEnvJvmti::AddCapabilities",i)}),t}var kd={x64:Rd};function Md(n){let e=null,t=kd[Process.arch];if(t!==void 0){let o=new Le(n).perform(i=>i.handle.readPointer().add(6*J).readPointer());e=Re(o,t,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Rd(n){if(n.mnemonic!=="lea")return null;let{base:e,disp:t}=n.operands[1].value;return e==="rdi"&&t<0?t:null}function $o(n,e){}var yr=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,t,r,o,i){let{key:s}=this,l=Et.get(s);l!==void 0&&(Et.delete(s),this.method=l.method,this.originalMethod=l.originalMethod,this.newMethod=l.newMethod,this.resolved=l.resolved),this.impl=e,qt.set(s,this),Bo(o)}revert(e){let{key:t}=this;qt.delete(t),Et.set(t,this),Bo(e)}resolveTarget(e,t,r,o){let{resolved:i,originalMethod:s,methodId:l}=this;if(i!==null)return i;if(s===null)return l;s.oldMethod.vtableIndexPtr.writeS32(-2);let c=Memory.alloc(J);return c.writePointer(this.method),this.resolved=c,c}};function Bo(n){gr||(gr=!0,Script.nextTick(Od,n))}function Od(n){let e=new Map(qt),t=new Map(Et);qt.clear(),Et.clear(),gr=!1,n.perform(r=>{let o=Ne(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Ho(()=>{e.forEach(l=>{let{method:a,originalMethod:c,impl:d,methodId:p,newMethod:f}=l;c===null?(l.originalMethod=qo(a),l.newMethod=Fd(a,d,i),zo(l.newMethod,p,i)):o["Method::set_native_function"](f.method,d,0)}),t.forEach(l=>{let{originalMethod:a,methodId:c,newMethod:d}=l;if(a!==null){Dd(a);let p=a.oldMethod;p.oldMethod=d,zo(p,c,i),s=!0}})}),s&&Pd(r.handle)})}function Pd(n){let{fractions:e,shouldSweep:t,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:l}=Ne();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),c=a+2;for(;c>a;)e.writeS32(1),l(n,NULL,50),i()||Ho(()=>{Thread.sleep(.05)}),t.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Ho(n,e,t){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:l,epilogueOffset:a}=Ld(),c=Memory.dup(o,i),d=Memory.alloc(J*25);d.writePointer(c);let p=new NativeCallback(n,"void",["pointer"]);c.add(s).writePointer(p);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),c.add(l).writePointer(f));let u=null;t!==void 0&&(u=new NativeCallback(t,"void",["pointer"]),c.add(a).writePointer(u)),r(d)}function jd(){let{vtableRedefineClasses:n,redefineClassesDoIt:e,redefineClassesDoItPrologue:t,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:l,"VMThread::execute":a}=Ne(),c=n.add(2*J),d=15*J,p=Memory.dup(c,d),f=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let g=0;g!==d;g+=J){let y=p.add(g),E=y.readPointer();o!==void 0&&E.equals(o)||s!==void 0&&E.equals(s)||l!==void 0&&E.equals(l)?y.writePointer(f):E.equals(e)?u=g:E.equals(t)?(_=g,y.writePointer(i)):E.equals(r)&&(h=g,y.writePointer(f))}return{execute:a,emptyCallback:f,vtable:p,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function Zo(n){return new yr(n)}function zo(n,e,t){let{method:r,oldMethod:o}=n,i=Ne();n.methodsArray.add(n.methodIndex*J).writePointer(r),n.vtableIndex>=0&&n.vtable.add(n.vtableIndex*J).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|Sd|wd)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=n;_.isNull()||s(_)}let l=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];l!==void 0?(l(NULL,n.instanceKlass),a()):a(NULL,n.instanceKlass,t);let c=Memory.alloc(1);c.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](n.cache,n.instanceKlass,c);let d=Memory.alloc(3*J),p=Memory.alloc(J);p.writePointer(i.doKlass),d.writePointer(p),d.add(J).writePointer(t),d.add(2*J).writePointer(t),i.redefineClass!==void 0&&i.redefineClass.writePointer(n.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(c);else{let{memberNames:_}=n;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,n.instanceKlass,c)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function Fd(n,e,t){let r=Ne(),o=qo(n);o.constPtr.writePointer(o.const);let i=(o.accessFlags|vd|Id|Ad|Td)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,t),r.version>=17){let s=Memory.alloc(2*J);s.writePointer(o.method),s.add(J).writePointer(t),r["Method::link_method"](o.method,s,t)}return o}function qo(n){let e=Go(),t=n.add(e.method.constMethodOffset).readPointer(),r=t.add(e.constMethod.sizeOffset).readS32()*J,o=Memory.alloc(r+e.method.size);Memory.copy(o,t,r);let i=o.add(r);Memory.copy(i,n,e.method.size);let s=Jo(i,o,r),l=Jo(n,t,r);return s.oldMethod=l,s}function Jo(n,e,t){let r=Ne(),o=Go(),i=n.add(o.method.constMethodOffset),s=n.add(o.method.methodDataOffset),l=n.add(o.method.methodCountersOffset),a=n.add(o.method.accessFlagsOffset),c=a.readU32(),d=o.getAdapterPointer(n,e),p=n.add(o.method.i2iEntryOffset),f=n.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),g=u.add(o.constantPool.cacheOffset).readPointer(),y=Cd(),E=h.add(y.methodsOffset).readPointer(),A=E.readS32(),C=E.add(J),M=e.add(o.constMethod.methodIdnumOffset).readU16(),P=n.add(o.method.vtableIndexOffset),k=P.readS32(),x=h.add(y.vtableOffset),S=h.add(y.oopMapCacheOffset).readPointer(),L=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:n,methodSize:o.method.size,const:e,constSize:t,constPtr:i,dataPtr:s,countersPtr:l,stackmapPtr:_,instanceKlass:h,methodsArray:C,methodsCount:A,methodIndex:M,vtableIndex:k,vtableIndexPtr:P,vtable:x,accessFlags:c,accessFlagsPtr:a,adapter:d,i2iEntry:p,signatureHandler:f,memberNames:L,cache:g,oopMapCache:S}}function Dd(n){let{oldMethod:e}=n;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Ud(){let n=Ne(),{version:e}=n,t;e>=17?t="method:early":e>=9&&e<=16?t="const-method":t="method:late";let o=n["Method::size"](1)*J,i=J,s=2*J,l=3*J,a=4*J,c=t==="method:early"?J:0,d=a+c,p=d+4,f=p+4+8,u=f+J,_=c!==0?a:u,h=o-2*J,g=o-J,y=8,E=y+J,A=E+J,C=t==="const-method"?J:0,M=A+C,P=M+14,k=2*J,x=3*J;return{getAdapterPointer:C!==0?function(L,R){return R.add(A)}:function(L,R){return L.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:l,accessFlagsOffset:d,vtableIndexOffset:p,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:g},constMethod:{constantPoolOffset:y,stackmapDataOffset:E,sizeOffset:M,methodIdnumOffset:P},constantPool:{cacheOffset:k,instanceKlassOffset:x}}}var Vd={x64:zd};function Bd(){let{version:n,createNewDefaultVtableIndices:e}=Ne(),t=Vd[Process.arch];if(t===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Re(e,t,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=n>=10&&n<=11||n>=15?17:18,i=r-7*J,s=r-17*J,l=r-o*J;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:l}}function zd(n){if(n.mnemonic!=="mov")return null;let e=n.operands[0];if(e.type!=="mem")return null;let{value:t}=e;if(t.scale!==1)return null;let{disp:r}=t;return r<256?null:r+16}var Wo=G;try{bt()}catch{Wo=Ne}var vt=Wo;var Jd=`#include <json-glib/json-glib.h>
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
`,Gd=/(.+)!([^/]+)\/?([isu]+)?/,we=null,Yo=null,Ge=class n{static build(e,t){return Ko(t),Yo(e,t,r=>new n(we.new(e,r,t)))}static enumerateMethods(e,t,r){Ko(r);let o=e.match(Gd);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),l=!1,a=!1,c=!1,d=o[3];d!==void 0&&(l=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,c=d.indexOf("u")!==-1);let p;if(t.jvmti!==null){let f=we.enumerateMethodsJvm(i,s,et(l),et(a),et(c),r);try{p=JSON.parse(f.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{we.dealloc(f)}}else Se(r.vm,r,f=>{let u=we.enumerateMethodsArt(i,s,et(l),et(a),et(c));try{let _=t["art::JavaVMExt::AddGlobalRef"],{vm:h}=t;p=JSON.parse(u.readUtf8String()).map(g=>{let y=g.loader;return g.loader=y!==0?_(h,f,ptr(y)):null,g})}finally{we.dealloc(u)}});return p}constructor(e){this.handle=e}has(e){return we.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return we.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=we.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{we.dealloc(e)}}};function Ko(n){we===null&&(we=$d(n),Yo=Hd(we,n.vm))}function $d(n){let e=vt(),{jvmti:t=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,l=10*4+5*r,a=o+i+s+l,d=Memory.alloc(a),p=d.add(o),f=p.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=n.javaLangClass(),h=n.javaLangReflectMethod(),g=n.javaLangReflectField(),y=f;[t!==null?t:NULL,u,_,h.getName,h.getModifiers,g.getName,g.getModifiers].forEach(k=>{y=y.writePointer(k).add(r)});let E=f.add(s),{vm:A}=n;if(e.flavor==="art"){let k;if(t!==null)k=[0,0,0,0];else{let R=rr(A).offset;k=[R.ifields,R.methods,R.sfields,R.copiedMethodsOffset]}let x=ye(A),S=$t(A),L=E;[1,...k,x.size,x.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(R=>{L=L.writeUInt(R).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((R,w)=>{R===void 0&&(R=NULL),L=L.writePointer(R).add(r)})}let C=new CModule(Jd,{lock:d,models:p,java_api:f,art_api:E}),M={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:C,new:new NativeFunction(C.model_new,"pointer",["pointer","pointer","pointer"],M),has:new NativeFunction(C.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(C.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(C.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(C.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],M),enumerateMethodsJvm:new NativeFunction(C.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],M),dealloc:new NativeFunction(C.dealloc,"void",["pointer"],P)}}function Hd(n,e){let t=vt();if(t.flavor!=="art")return Zd;let r=t["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let l;return Se(e,i,a=>{let c=r(e,a,o);l=s(c)}),l}}function Zd(n,e,t){return t(NULL)}function et(n){return n?1:0}var St=class{constructor(e,t){this.items=new Map,this.capacity=e,this.destroy=t}dispose(e){let{items:t,destroy:r}=this;t.forEach(o=>{r(o,e)}),t.clear()}get(e){let{items:t}=this,r=t.get(e);return r!==void 0&&(t.delete(e),t.set(e,r)),r}set(e,t,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,l=o.get(s);o.delete(s),this.destroy(l,r)}o.set(e,t)}};var wt=1,vr=256,Qo=65536,qd=305419896,Xo=32,ei=12,ti=8,ni=8,ri=4,oi=4,ii=12,Wd=0,Kd=1,Yd=2,Qd=3,Xd=4,eu=5,tu=6,nu=4096,ru=4097,ou=4099,iu=8192,su=8193,au=8194,lu=8195,cu=8196,du=8198,uu=24,pu=28,fu=2,hu=24,si=m.from([3,0,7,14,0]),br="Ldalvik/annotation/Throws;",_u=m.from([0]);function mu(n){let e=new Sr,t=Object.assign({},n);return e.addClass(t),e.build()}var Sr=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=bu(this.classes),{classes:t,interfaces:r,fields:o,methods:i,protos:s,parameters:l,annotationDirectories:a,annotationSets:c,throwsAnnotations:d,types:p,strings:f}=e,u=0,_=0,h=8,g=12,y=20,E=112;u+=E;let A=u,C=f.length*oi;u+=C;let M=u,P=p.length*ri;u+=P;let k=u,x=s.length*ei;u+=x;let S=u,L=o.length*ti;u+=L;let R=u,w=i.length*ni;u+=w;let j=u,U=t.length*Xo;u+=U;let V=u,D=c.map(T=>{let F=u;return T.offset=F,u+=4+T.items.length*4,F}),z=t.reduce((T,F)=>(F.classData.constructorMethods.forEach(Z=>{let[,W,q]=Z;(W&vr)===0&&q>=0&&(Z.push(u),T.push({offset:u,superConstructor:q}),u+=hu)}),T),[]);a.forEach(T=>{T.offset=u,u+=16+T.methods.length*8});let ee=r.map(T=>{u=Er(u,4);let F=u;return T.offset=F,u+=4+2*T.types.length,F}),re=l.map(T=>{u=Er(u,4);let F=u;return T.offset=F,u+=4+2*T.types.length,F}),le=[],Q=f.map(T=>{let F=u,B=m.from(be(T.length)),Z=m.from(T,"utf8"),W=m.concat([B,Z,_u]);return le.push(W),u+=W.length,F}),se=z.map(T=>{let F=u;return u+=si.length,F}),X=d.map(T=>{let F=yu(T);return T.offset=u,u+=F.length,F}),oe=t.map((T,F)=>{T.classData.offset=u;let B=gu(T);return u+=B.length,B}),Te=0,at=0;u=Er(u,4);let H=u,ge=r.length+l.length,xe=4+(o.length>0?1:0)+2+c.length+z.length+a.length+(ge>0?1:0)+1+se.length+d.length+t.length+1,Ue=4+xe*ii;u+=Ue;let Pe=u-V,qe=u,I=m.alloc(qe);I.write(`dex
035`),I.writeUInt32LE(qe,32),I.writeUInt32LE(E,36),I.writeUInt32LE(qd,40),I.writeUInt32LE(Te,44),I.writeUInt32LE(at,48),I.writeUInt32LE(H,52),I.writeUInt32LE(f.length,56),I.writeUInt32LE(A,60),I.writeUInt32LE(p.length,64),I.writeUInt32LE(M,68),I.writeUInt32LE(s.length,72),I.writeUInt32LE(k,76),I.writeUInt32LE(o.length,80),I.writeUInt32LE(o.length>0?S:0,84),I.writeUInt32LE(i.length,88),I.writeUInt32LE(R,92),I.writeUInt32LE(t.length,96),I.writeUInt32LE(j,100),I.writeUInt32LE(Pe,104),I.writeUInt32LE(V,108),Q.forEach((T,F)=>{I.writeUInt32LE(T,A+F*oi)}),p.forEach((T,F)=>{I.writeUInt32LE(T,M+F*ri)}),s.forEach((T,F)=>{let[B,Z,W]=T,q=k+F*ei;I.writeUInt32LE(B,q),I.writeUInt32LE(Z,q+4),I.writeUInt32LE(W!==null?W.offset:0,q+8)}),o.forEach((T,F)=>{let[B,Z,W]=T,q=S+F*ti;I.writeUInt16LE(B,q),I.writeUInt16LE(Z,q+2),I.writeUInt32LE(W,q+4)}),i.forEach((T,F)=>{let[B,Z,W]=T,q=R+F*ni;I.writeUInt16LE(B,q),I.writeUInt16LE(Z,q+2),I.writeUInt32LE(W,q+4)}),t.forEach((T,F)=>{let{interfaces:B,annotationsDirectory:Z}=T,W=B!==null?B.offset:0,q=Z!==null?Z.offset:0,lt=0,Ee=j+F*Xo;I.writeUInt32LE(T.index,Ee),I.writeUInt32LE(T.accessFlags,Ee+4),I.writeUInt32LE(T.superClassIndex,Ee+8),I.writeUInt32LE(W,Ee+12),I.writeUInt32LE(T.sourceFileIndex,Ee+16),I.writeUInt32LE(q,Ee+20),I.writeUInt32LE(T.classData.offset,Ee+24),I.writeUInt32LE(lt,Ee+28)}),c.forEach((T,F)=>{let{items:B}=T,Z=D[F];I.writeUInt32LE(B.length,Z),B.forEach((W,q)=>{I.writeUInt32LE(W.offset,Z+4+q*4)})}),z.forEach((T,F)=>{let{offset:B,superConstructor:Z}=T,W=1,q=1,lt=1,Ee=0,Ct=4;I.writeUInt16LE(W,B),I.writeUInt16LE(q,B+2),I.writeUInt16LE(lt,B+4),I.writeUInt16LE(Ee,B+6),I.writeUInt32LE(se[F],B+8),I.writeUInt32LE(Ct,B+12),I.writeUInt16LE(4208,B+16),I.writeUInt16LE(Z,B+18),I.writeUInt16LE(0,B+20),I.writeUInt16LE(14,B+22)}),a.forEach(T=>{let F=T.offset,B=0,Z=0,W=T.methods.length,q=0;I.writeUInt32LE(B,F),I.writeUInt32LE(Z,F+4),I.writeUInt32LE(W,F+8),I.writeUInt32LE(q,F+12),T.methods.forEach((lt,Ee)=>{let Ct=F+16+Ee*8,[qi,Wi]=lt;I.writeUInt32LE(qi,Ct),I.writeUInt32LE(Wi.offset,Ct+4)})}),r.forEach((T,F)=>{let B=ee[F];I.writeUInt32LE(T.types.length,B),T.types.forEach((Z,W)=>{I.writeUInt16LE(Z,B+4+W*2)})}),l.forEach((T,F)=>{let B=re[F];I.writeUInt32LE(T.types.length,B),T.types.forEach((Z,W)=>{I.writeUInt16LE(Z,B+4+W*2)})}),le.forEach((T,F)=>{T.copy(I,Q[F])}),se.forEach(T=>{si.copy(I,T)}),X.forEach((T,F)=>{T.copy(I,d[F].offset)}),oe.forEach((T,F)=>{T.copy(I,t[F].classData.offset)}),I.writeUInt32LE(xe,H);let ce=[[Wd,1,_],[Kd,f.length,A],[Yd,p.length,M],[Qd,s.length,k]];o.length>0&&ce.push([Xd,o.length,S]),ce.push([eu,i.length,R]),ce.push([tu,t.length,j]),c.forEach((T,F)=>{ce.push([ou,T.items.length,D[F]])}),z.forEach(T=>{ce.push([su,1,T.offset])}),a.forEach(T=>{ce.push([du,1,T.offset])}),ge>0&&ce.push([ru,ge,ee.concat(re)[0]]),ce.push([au,f.length,Q[0]]),se.forEach(T=>{ce.push([lu,1,T])}),d.forEach(T=>{ce.push([cu,1,T.offset])}),t.forEach(T=>{ce.push([iu,1,T.classData.offset])}),ce.push([nu,1,H]),ce.forEach((T,F)=>{let[B,Z,W]=T,q=H+4+F*ii;I.writeUInt16LE(B,q),I.writeUInt32LE(Z,q+4),I.writeUInt32LE(W,q+8)});let Jr=new Checksum("sha1");return Jr.update(I.slice(g+y)),m.from(Jr.getDigest()).copy(I,g),I.writeUInt32LE(Au(I,g),h),I}};function gu(n){let{instanceFields:e,constructorMethods:t,virtualMethods:r}=n.classData;return m.from([0].concat(be(e.length)).concat(be(t.length)).concat(be(r.length)).concat(e.reduce((i,[s,l])=>i.concat(be(s)).concat(be(l)),[])).concat(t.reduce((i,[s,l,,a])=>i.concat(be(s)).concat(be(l)).concat(be(a||0)),[])).concat(r.reduce((i,[s,l])=>i.concat(be(s)).concat(be(l)).concat([0]),[])))}function yu(n){let{thrownTypes:e}=n;return m.from([fu].concat(be(n.type)).concat([1]).concat(be(n.value)).concat([pu,e.length]).concat(e.reduce((t,r)=>(t.push(uu,r),t),[])))}function bu(n){let e=new Set,t=new Set,r={},o=[],i=[],s={},l=new Set,a=new Set;n.forEach(w=>{let{name:j,superClass:U,sourceFileName:V}=w;e.add("this"),e.add(j),t.add(j),e.add(U),t.add(U),e.add(V),w.interfaces.forEach(D=>{e.add(D),t.add(D)}),w.fields.forEach(D=>{let[z,ee]=D;e.add(z),e.add(ee),t.add(ee),o.push([w.name,ee,z])}),w.methods.some(([D])=>D==="<init>")||(w.methods.unshift(["<init>","V",[]]),l.add(j)),w.methods.forEach(D=>{let[z,ee,re,le=[],Q]=D;e.add(z);let se=c(ee,re),X=null;if(le.length>0){let oe=le.slice();oe.sort(),X=oe.join("|");let Te=s[X];Te===void 0&&(Te={id:X,types:oe},s[X]=Te),e.add(br),t.add(br),le.forEach(at=>{e.add(at),t.add(at)}),e.add("value")}if(i.push([w.name,se,z,X,Q]),z==="<init>"){a.add(j+"|"+se);let oe=U+"|"+se;l.has(j)&&!a.has(oe)&&(i.push([U,se,z,null,0]),a.add(oe))}})});function c(w,j){let U=[w].concat(j),V=U.join("|");if(r[V]!==void 0)return V;e.add(w),t.add(w),j.forEach(z=>{e.add(z),t.add(z)});let D=U.map(Iu).join("");return e.add(D),r[V]=[V,D,w,j],V}let d=Array.from(e);d.sort();let p=d.reduce((w,j,U)=>(w[j]=U,w),{}),f=Array.from(t).map(w=>p[w]);f.sort(ai);let u=f.reduce((w,j,U)=>(w[d[j]]=U,w),{}),_=Object.keys(r).map(w=>r[w]);_.sort(vu);let h={},g=_.map(w=>{let[,j,U,V]=w,D;if(V.length>0){let z=V.join("|");D=h[z],D===void 0&&(D={types:V.map(ee=>u[ee]),offset:-1},h[z]=D)}else D=null;return[p[j],u[U],D]}),y=_.reduce((w,j,U)=>{let[V]=j;return w[V]=U,w},{}),E=Object.keys(h).map(w=>h[w]),A=o.map(w=>{let[j,U,V]=w;return[u[j],u[U],p[V]]});A.sort(Su);let C=i.map(w=>{let[j,U,V,D,z]=w;return[u[j],y[U],p[V],D,z]});C.sort(wu);let M=Object.keys(s).map(w=>s[w]).map(w=>({id:w.id,type:u[br],value:p.value,thrownTypes:w.types.map(j=>u[j]),offset:-1})),P=M.map(w=>({id:w.id,items:[w],offset:-1})),k=P.reduce((w,j,U)=>(w[j.id]=U,w),{}),x={},S=[],L=n.map(w=>{let j=u[w.name],U=wt,V=u[w.superClass],D,z=w.interfaces.map(H=>u[H]);if(z.length>0){z.sort(ai);let H=z.join("|");D=x[H],D===void 0&&(D={types:z,offset:-1},x[H]=D)}else D=null;let ee=p[w.sourceFileName],re=C.reduce((H,ge,xe)=>{let[Ue,Pe,qe,I,ce]=ge;return Ue===j&&H.push([xe,qe,I,Pe,ce]),H},[]),le=null,Q=re.filter(([,,H])=>H!==null).map(([H,,ge])=>[H,P[k[ge]]]);Q.length>0&&(le={methods:Q,offset:-1},S.push(le));let se=A.reduce((H,ge,xe)=>{let[Ue]=ge;return Ue===j&&H.push([xe>0?1:0,wt]),H},[]),X=p["<init>"],oe=re.filter(([,H])=>H===X).map(([H,,,ge])=>{if(l.has(w.name)){let xe=-1,Ue=C.length;for(let Pe=0;Pe!==Ue;Pe++){let[qe,I,ce]=C[Pe];if(qe===V&&ce===X&&I===ge){xe=Pe;break}}return[H,wt|Qo,xe]}else return[H,wt|Qo|vr,-1]}),Te=Eu(re.filter(([,H])=>H!==X).map(([H,,,,ge])=>[H,ge|wt|vr]));return{index:j,accessFlags:U,superClassIndex:V,interfaces:D,sourceFileIndex:ee,annotationsDirectory:le,classData:{instanceFields:se,constructorMethods:oe,virtualMethods:Te,offset:-1}}}),R=Object.keys(x).map(w=>x[w]);return{classes:L,interfaces:R,fields:A,methods:C,protos:g,parameters:E,annotationDirectories:S,annotationSets:P,throwsAnnotations:M,types:f,strings:d}}function Eu(n){let e=0;return n.map(([t,r],o)=>{let i;return o===0?i=[t,r]:i=[t-e,r],e=t,i})}function ai(n,e){return n-e}function vu(n,e){let[,,t,r]=n,[,,o,i]=e;if(t<o)return-1;if(t>o)return 1;let s=r.join("|"),l=i.join("|");return s<l?-1:s>l?1:0}function Su(n,e){let[t,r,o]=n,[i,s,l]=e;return t!==i?t-i:o!==l?o-l:r-s}function wu(n,e){let[t,r,o]=n,[i,s,l]=e;return t!==i?t-i:o!==l?o-l:r-s}function Iu(n){let e=n[0];return e==="L"||e==="["?"L":n}function be(n){if(n<=127)return[n];let e=[],t=!1;do{let r=n&127;n>>=7,t=n!==0,t&&(r|=128),e.push(r)}while(t);return e}function Er(n,e){let t=n%e;return t===0?n:n+e-t}function Au(n,e){let t=1,r=0,o=n.length;for(let i=e;i<o;i++)t=(t+n[i])%65521,r=(r+t)%65521;return(r<<16|t)>>>0}var li=mu;var Tu=1,wr=null,ci=null;function di(n){wr=n}function Ir(n,e,t){let r=tt(n);return r===null&&(n.indexOf("[")===0?r=Ar(n,e,t):(n[0]==="L"&&n[n.length-1]===";"&&(n=n.substring(1,n.length-1)),r=Lu(n,e,t))),Object.assign({className:n},r)}var ui={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(n){return typeof n=="boolean"},fromJni(n){return!!n},toJni(n){return n?1:0},read(n){return n.readU8()},write(n,e){n.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-128&&n<=127},fromJni:Ie,toJni:Ie,read(n){return n.readS8()},write(n,e){n.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(n){if(typeof n!="string"||n.length!==1)return!1;let e=n.charCodeAt(0);return e>=0&&e<=65535},fromJni(n){return String.fromCharCode(n)},toJni(n){return n.charCodeAt(0)},read(n){return n.readU16()},write(n,e){n.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-32768&&n<=32767},fromJni:Ie,toJni:Ie,read(n){return n.readS16()},write(n,e){n.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(n){return Number.isInteger(n)&&n>=-2147483648&&n<=2147483647},fromJni:Ie,toJni:Ie,read(n){return n.readS32()},write(n,e){n.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(n){return typeof n=="number"||n instanceof Int64},fromJni:Ie,toJni:Ie,read(n){return n.readS64()},write(n,e){n.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(n){return typeof n=="number"},fromJni:Ie,toJni:Ie,read(n){return n.readFloat()},write(n,e){n.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(n){return typeof n=="number"},fromJni:Ie,toJni:Ie,read(n){return n.readDouble()},write(n,e){n.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(n){return n===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Cu=new Set(Object.values(ui).map(n=>n.name));function tt(n){let e=ui[n];return e!==void 0?e:null}function Lu(n,e,t){let r=t._types[e?1:0],o=r[n];return o!==void 0||(n==="java.lang.Object"?o=Nu(t):o=xu(n,e,t),r[n]=o),o}function Nu(n){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,t,r){return e.isNull()?null:n.cast(e,n.use("java.lang.Object"),r)},toJni(e,t){return e===null?NULL:typeof e=="string"?t.newStringUtf(e):e.$h}}}function xu(n,e,t){let r=null,o=null,i=null;function s(){return r===null&&(r=t.use(n).class),r}function l(c){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,c)}function a(){if(i===null){let c=s();i=t.use("java.lang.String").class.isAssignableFrom(c)}return i}return{name:$e(n),type:"pointer",size:1,defaultValue:NULL,isCompatible(c){return c===null?!0:c===void 0?!1:c.$h instanceof NativePointer?l(c):typeof c=="string"&&a()},fromJni(c,d,p){return c.isNull()?null:a()&&e?d.stringFromJni(c):t.cast(c,t.use(n),p)},toJni(c,d){return c===null?NULL:typeof c=="string"?d.newStringUtf(c):c.$h},toString(){return this.name}}}var ku=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((n,[e,t])=>(n["["+e]=Mu("["+e,t),n),{});function Mu(n,e){let t=b.prototype,r=Fu(e),o={typeName:e,newArray:t["new"+r+"Array"],setRegion:t["set"+r+"ArrayRegion"],getElements:t["get"+r+"ArrayElements"],releaseElements:t["release"+r+"ArrayElements"]};return{name:n,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return ju(i,e)},fromJni(i,s,l){return Ou(i,o,s,l)},toJni(i,s){return Pu(i,o,s)}}}function Ar(n,e,t){let r=ku[n];if(r!==void 0)return r;if(n.indexOf("[")!==0)throw new Error("Unsupported type: "+n);let o=n.substring(1),i=Ir(o,e,t),s=0,l=o.length;for(;s!==l&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Cu.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let c="["+a;return o="[".repeat(s)+o,{name:n.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(p){return i.isCompatible(p)})},fromJni(d,p,f){if(d.isNull())return null;let u=[],_=p.getArrayLength(d);for(let h=0;h!==_;h++){let g=p.getObjectArrayElement(d,h);try{u.push(i.fromJni(g,p))}finally{p.deleteLocalRef(g)}}try{u.$w=t.cast(d,t.use(c),f)}catch{t.use("java.lang.reflect.Array").newInstance(t.use(o).class,0),u.$w=t.cast(d,t.use(c),f)}return u.$dispose=Ru,u},toJni(d,p){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let u=d.length,h=t.use(o).$borrowClassHandle(p);try{let g=p.newObjectArray(u,h.value,NULL);p.throwIfExceptionPending();for(let y=0;y!==u;y++){let E=i.toJni(d[y],p);try{p.setObjectArrayElement(g,y,E)}finally{i.type==="pointer"&&p.getObjectRefType(E)===Tu&&p.deleteLocalRef(E)}p.throwIfExceptionPending()}return g}finally{h.unref(p)}}}}function Ru(){let n=this.length;for(let e=0;e!==n;e++){let t=this[e];if(t===null)continue;let r=t.$dispose;if(r===void 0)break;r.call(t)}this.$w.$dispose()}function Ou(n,e,t,r){if(n.isNull())return null;let o=tt(e.typeName),i=t.getArrayLength(n);return new Wt(n,e,o,i,t,r)}function Pu(n,e,t){if(n===null)return NULL;let r=n.$h;if(r!==void 0)return r;let o=n.length,i=tt(e.typeName),s=e.newArray.call(t,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let l=i.byteSize,a=i.write,c=i.toJni,d=Memory.alloc(o*i.byteSize);for(let p=0;p!==o;p++)a(d.add(p*l),c(n[p]));e.setRegion.call(t,s,0,o,d),t.throwIfExceptionPending()}return s}function ju(n,e){if(n===null)return!0;if(n instanceof Wt)return n.$s.typeName===e;if(!(typeof n=="object"&&n.length!==void 0))return!1;let r=tt(e);return Array.prototype.every.call(n,o=>r.isCompatible(o))}function Wt(n,e,t,r,o,i=!0){if(i){let s=o.newGlobalRef(n);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=n,this.$r=null;return this.$s=e,this.$t=t,this.length=r,new Proxy(this,ci)}ci={has(n,e){return e in n?!0:n.tryParseIndex(e)!==null},get(n,e,t){let r=n.tryParseIndex(e);return r===null?n[e]:n.readElement(r)},set(n,e,t,r){let o=n.tryParseIndex(e);return o===null?(n[e]=t,!0):(n.writeElement(o,t),!0)},ownKeys(n){let e=[],{length:t}=n;for(let r=0;r!==t;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(n,e){return n.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(n,e)}};Object.defineProperties(Wt.prototype,{$dispose:{enumerable:!0,value(){let n=this.$r;n!==null&&(this.$r=null,Script.unbindWeak(n))}},$clone:{value(n){return new Wt(this.$h,this.$s,this.$t,this.length,n)}},tryParseIndex:{value(n){if(typeof n=="symbol")return null;let e=parseInt(n);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(n){return this.withElements(e=>{let t=this.$t;return t.fromJni(t.read(e.add(n*t.byteSize)))})}},writeElement:{value(n,e){let{$h:t,$s:r,$t:o}=this,i=wr.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,t,n,1,s)}},withElements:{value(n){let{$h:e,$s:t}=this,r=wr.getEnv(),o=t.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return n(o)}finally{t.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:n,$t:e}=this,{byteSize:t,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let l=0;l!==n;l++){let a=r(o(i.add(l*t)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function $e(n){return"L"+n.replace(/\./g,"/")+";"}function Fu(n){return n.charAt(0).toUpperCase()+n.slice(1)}function Ie(n){return n}var Du=4,{ensureClassInitialized:pi,makeMethodMangler:yi}=Zt,Uu=8,Lr=1,At=2,Oe=3,Tr=1,Nr=2,Kt=1,bi=2,fi=Symbol("PENDING_USE"),hi="/data/local/tmp",{getCurrentThreadId:Qt,pointerSize:It}=Process,pe={state:"empty",factories:[],loaders:null,Integer:null},$=null,Y=null,Ei=null,vi=null,Si=null,wi=null,Ii=null,_i=null,Cr=null,rt=new Map,Fe=class n{static _initialize(e,t){$=e,Y=t,Ei=t.flavor==="art",t.flavor==="jvm"&&(pi=$o,yi=Zo)}static _disposeAll(e){pe.factories.forEach(t=>{t._dispose(e)})}static get(e){let t=ip(),r=t.factories[0];if(e===null)return r;let o=t.loaders.get(e);if(o!==null){let s=r.cast(o,t.Integer);return t.factories[s.intValue()]}let i=new n;return i.loader=e,i.cacheDir=r.cacheDir,Mr(i,e),i}constructor(){this.cacheDir=hi,this.codeCacheDir=hi+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new St(10,Bu),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],pe.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(t=>{t.implementation=null}),this._patchedMethods.clear(),cr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let t=this._loader===null&&e!==null;this._loader=e,t&&pe.state==="ready"&&this===pe.factories[0]&&Mr(this,e)}use(e,t={}){let r=t.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=$.getEnv(),{_loader:s}=this,l=s!==null?Ju(e,s,i):zu(e);o=this._make(e,l,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let t;for(;(t=this._classes[e])===fi;)Thread.sleep(.05);return t===void 0&&(this._classes[e]=fi),t}_setUsedClass(e,t){t!==void 0?this._classes[e]=t:delete this._classes[e]}_make(e,t,r){let o=Vu(),i=Object.create(Or.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:t},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let l=s.$borrowClassHandle(r);try{let a=l.value;pi(r,a),i.$l=Ge.build(a,r)}finally{l.unref(r)}return s}retain(e){let t=$.getEnv();return e.$clone(t)}cast(e,t,r){let o=$.getEnv(),i=e.$h;i===void 0&&(i=e);let s=t.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${t.$n}' isn't possible`)}finally{s.unref(o)}let l=t.$C;return new l(i,Kt,o,r)}wrap(e,t,r){let o=t.$C,i=new o(e,Kt,r,!1);return i.$r=Script.bindWeak(i,$.makeHandleDestructor(e)),i}array(e,t){let r=$.getEnv(),o=tt(e);o!==null&&(e=o.name);let i=Ar("["+e,!1,this),s=i.toJni(t,r);return i.fromJni(s,r,!0)}registerClass(e){let t=$.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=t.javaLangReflectMethod(),s=t.vaMethod("pointer",[]),l=e.name,a=e.implements||[],c=e.superClass||this.use("java.lang.Object"),d=[],p=[],f={name:$e(l),sourceFileName:ap(l),superClass:$e(c.$n),interfaces:a.map(S=>$e(S.$n)),fields:d,methods:p},u=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(L=>{let R=this.cast(L,o).getCanonicalName();u.push(this.use(R))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(S=>{let L=this._getType(_[S]);d.push([S,L.name])});let h={},g={};u.forEach(S=>{let L=S.$borrowClassHandle(t);r.push(L);let R=L.value;S.$ownMembers.filter(w=>S[w].overloads!==void 0).forEach(w=>{let j=S[w],U=j.overloads,V=U.map(D=>mi(w,D.returnType,D.argumentTypes));h[w]=[j,V,R],U.forEach((D,z)=>{let ee=V[z];g[ee]=[D,R]})})});let y=e.methods||{},A=Object.keys(y).reduce((S,L)=>{let R=y[L],w=L==="$init"?"<init>":L;return R instanceof Array?S.push(...R.map(j=>[w,j])):S.push([w,R]),S},[]),C=[];A.forEach(([S,L])=>{let R=Oe,w,j,U=[],V;if(typeof L=="function"){let re=h[S];if(re!==void 0&&Array.isArray(re)){let[le,Q,se]=re;if(Q.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete g[Q[0]];let X=le.overloads[0];R=X.type,w=X.returnType,j=X.argumentTypes,V=L;let oe=t.toReflectedMethod(se,X.handle,0),Te=s(t.handle,oe,i.getGenericExceptionTypes);U=Rr(t,Te).map($e),t.deleteLocalRef(Te),t.deleteLocalRef(oe)}else w=this._getType("void"),j=[],V=L}else{if(L.isStatic&&(R=At),w=this._getType(L.returnType||"void"),j=(L.argumentTypes||[]).map(Q=>this._getType(Q)),V=L.implementation,typeof V!="function")throw new Error("Expected a function implementation for method: "+S);let re=mi(S,w,j),le=g[re];if(le!==void 0){let[Q,se]=le;delete g[re],R=Q.type,w=Q.returnType,j=Q.argumentTypes;let X=t.toReflectedMethod(se,Q.handle,0),oe=s(t.handle,X,i.getGenericExceptionTypes);U=Rr(t,oe).map($e),t.deleteLocalRef(oe),t.deleteLocalRef(X)}}let D=w.name,z=j.map(re=>re.name),ee="("+z.join("")+")"+D;p.push([S,D,z,U,R===At?Uu:0]),C.push([S,ee,R,w,j,V])});let M=Object.keys(g);if(M.length>0)throw new Error("Missing implementation for: "+M.join(", "));let P=Yt.fromBuffer(li(f),this);try{P.load()}finally{P.file.delete()}let k=this.use(e.name),x=A.length;if(x>0){let S=3*It,L=Memory.alloc(x*S),R=[],w=[];C.forEach(([V,D,z,ee,re,le],Q)=>{let se=Memory.allocUtf8String(V),X=Memory.allocUtf8String(D),oe=Ai(V,k,z,ee,re,le);L.add(Q*S).writePointer(se),L.add(Q*S+It).writePointer(X),L.add(Q*S+2*It).writePointer(oe),w.push(se,X),R.push(oe)});let j=k.$borrowClassHandle(t);r.push(j);let U=j.value;t.registerNatives(U,L,x),t.throwIfExceptionPending(),k.$nativeMethods=R}return k}finally{r.forEach(o=>{o.unref(t)})}}choose(e,t){let r=$.getEnv(),{flavor:o}=Y;if(o==="jvm")this._chooseObjectsJvm(e,r,t);else if(o==="art"){let i=Y["art::gc::Heap::VisitObjects"]===void 0;if(i&&Y["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,t);Se($,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,t):this._chooseObjectsArtLegacy(e,r,s,t)})}else this._chooseObjectsDalvik(e,r,t)}_chooseObjectsJvm(e,t,r){let o=this.use(e),{jvmti:i}=Y,s=1,l=3,a=o.$borrowClassHandle(t),c=int64(a.value.toString());try{let d=new NativeCallback((y,E,A,C)=>(A.writeS64(c),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,l,d,a.value);let p=Memory.alloc(8);p.writeS64(c);let f=Memory.alloc(Du),u=Memory.alloc(It);i.getObjectsWithTags(1,p,f,u,NULL);let _=f.readS32(),h=u.readPointer(),g=[];for(let y=0;y!==_;y++)g.push(h.add(y*It).readPointer());i.deallocate(h);try{for(let y of g){let E=this.cast(y,o);if(r.onMatch(E)==="stop")break}r.onComplete()}finally{g.forEach(y=>{t.deleteLocalRef(y)})}}finally{a.unref(t)}}_chooseObjectsArtPreA12(e,t,r,o){let i=this.use(e),s=yt.$new(r,$),l,a=i.$borrowClassHandle(t);try{let f=Y["art::JavaVMExt::DecodeGlobal"](Y.vm,r,a.value);l=s.newHandle(f)}finally{a.unref(t)}let c=0,d=gt.$new();Y["art::gc::Heap::GetInstances"](Y.artHeap,s,l,c,d);let p=d.handles.map(f=>t.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of p){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{p.forEach(f=>{t.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,t,r,o){let i=this.use(e),s=[],l=Y["art::JavaVMExt::AddGlobalRef"],a=Y.vm,c,d=i.$borrowClassHandle(t);try{c=Y["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(t)}let p=_r(c,f=>{s.push(l(a,r,f))});Y["art::gc::Heap::VisitObjects"](Y.artHeap,p,NULL);try{for(let f of s){let u=this.cast(f,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(f=>{t.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,t,r){let o=this.use(e);if(Y.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),l;switch(Process.arch){case"arm":l="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":l="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,l,{onMatch:(a,c)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let p=Memory.alloc(Process.pageSize);Memory.patchCode(p,16,f=>{let u=new X86Writer(f,{pc:p});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(p,"pointer",["pointer","pointer"]),d._thunk=p}return Y.addLocalReference=d,$.perform(p=>{i(this,p)}),"stop"},onError(a){},onComplete(){Y.addLocalReference===null&&r.onComplete()}})}else i(this,t);function i(s,l){let{DVM_JNI_ENV_OFFSET_SELF:a}=Zt,c=l.handle.add(a).readPointer(),d,p=o.$borrowClassHandle(l);try{d=Y.dvmDecodeIndirectRef(c,p.value)}finally{p.unref(l)}let f=d.toMatchPattern(),u=Y.dvmHeapSourceGetBase(),h=Y.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,f,{onMatch:(g,y)=>{Y.dvmIsValidObject(g)&&$.perform(E=>{let A=E.handle.add(a).readPointer(),C,M=Y.addLocalReference(A,g);try{C=s.cast(M,o)}finally{E.deleteLocalRef(M)}if(r.onMatch(C)==="stop")return"stop"})},onError(g){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Yt(e,null,this)}_getType(e,t=!0){return Ir(e,t,this)}};function Vu(){return function(n,e,t,r){return Or.call(this,n,e,t,r)}}function Or(n,e,t,r=!0){if(n!==null)if(r){let o=t.newGlobalRef(n);this.$h=o,this.$r=Script.bindWeak(this,$.makeHandleDestructor(o))}else this.$h=n,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,vi)}vi={has(n,e){return e in n?!0:n.$has(e)},get(n,e,t){if(typeof e!="string"||e.startsWith("$")||e==="class")return n[e];let r=n.$find(e);return r!==null?r(t):n[e]},set(n,e,t,r){return n[e]=t,!0},ownKeys(n){return n.$list()},getOwnPropertyDescriptor(n,e){return Object.prototype.hasOwnProperty.call(n,e)?Object.getOwnPropertyDescriptor(n,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(Or.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let n=$.getEnv(),e=this.$borrowClassHandle(n);try{let t=n.allocObject(e.value);return this.$f.cast(t,this)}finally{e.unref(n)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let n=this.$r;n!==null&&(this.$r=null,Script.unbindWeak(n)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(n){let e=this.$C;return new e(this.$h,this.$t,n)}},$clone:{value(n){return this[Symbol.for("clone")](n)}},[Symbol.for("class")]:{enumerable:!1,get(){let n=$.getEnv(),e=this.$borrowClassHandle(n);try{let t=this.$f;return t.cast(e.value,t.use("java.lang.Class"))}finally{e.unref(n)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let n=this.$h;return n===null?this.$n:$.getEnv().getObjectClassName(n)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let n=$.getEnv(),e=this.$s.$C;return new e(this.$h,bi,n)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let n=Object.getPrototypeOf(this),e=n.$_s;if(e===void 0){let t=$.getEnv(),r=this.$borrowClassHandle(t);try{let o=t.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=t.getClassName(o),s=n.$f;if(e=s._getUsedClass(i),e===void 0)try{let l=Gu(this);e=s._make(i,l,t)}finally{s._setUsedClass(i,e)}}finally{t.deleteLocalRef(o)}}finally{r.unref(t)}n.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(n){return $.getEnv().isSameObject(n.$h,this.$h)}},$isSameObject:{value(n){return this[Symbol.for("isSameObject")](n)}},[Symbol.for("getCtor")]:{enumerable:!1,value(n){let e=this.$c,t=e[0];if(t===null){let r=$.getEnv(),o=this.$borrowClassHandle(r);try{t=$u(o.value,this.$w,r),e[0]=t}finally{o.unref(r)}}return t[n]}},$getCtor:{value(n){return this[Symbol.for("getCtor")](n)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(n){let e=this.$n,t=this.$f._classHandles,r=t.get(e);return r===void 0&&(r=new Pr(this.$gch(n),n),t.set(e,r,n)),r.ref()}},$borrowClassHandle:{value(n){return this[Symbol.for("borrowClassHandle")](n)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(n){let e=this.$borrowClassHandle(n);try{return n.newLocalRef(e.value)}finally{e.unref(n)}}},$copyClassHandle:{value(n){return this[Symbol.for("copyClassHandle")](n)}},[Symbol.for("getHandle")]:{enumerable:!1,value(n){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(n){return this[Symbol.for("getHandle")](n)}},[Symbol.for("list")]:{enumerable:!1,value(){let n=this.$s,e=n!==null?n.$list():[],t=this.$l;return Array.from(new Set(e.concat(t.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(n){if(this.$m.has(n)||this.$l.has(n))return!0;let r=this.$s;return!!(r!==null&&r.$has(n))}},$has:{value(n){return this[Symbol.for("has")](n)}},[Symbol.for("find")]:{enumerable:!1,value(n){let e=this.$m,t=e.get(n);if(t!==void 0)return t;let o=this.$l.find(n);if(o!==null){let s=$.getEnv(),l=this.$borrowClassHandle(s);try{t=Hu(n,o,l.value,this.$w,s)}finally{l.unref(s)}return e.set(n,t),t}let i=this.$s;return i!==null?i.$find(n):null}},$find:{value(n){return this[Symbol.for("find")](n)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let n=this.$n;if(this.$h===null)return`<class: ${n}>`;let t=this.$className;return n===t?`<instance: ${n}>`:`<instance: ${n}, $className: ${t}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function Pr(n,e){this.value=e.newGlobalRef(n),e.deleteLocalRef(n),this.refs=1}Pr.prototype.ref=function(){return this.refs++,this};Pr.prototype.unref=function(n){--this.refs===0&&n.deleteGlobalRef(this.value)};function Bu(n,e){n.unref(e)}function zu(n){let e=n.replace(/\./g,"/");return function(t){let r=Qt();Ci(r);try{return t.findClass(e)}finally{Li(r)}}}function Ju(n,e,t){return Cr===null&&(_i=t.vaMethod("pointer",["pointer"]),Cr=e.loadClass.overload("java.lang.String").handle),t=null,function(r){let o=r.newStringUtf(n),i=Qt();Ci(i);try{let s=_i(r.handle,e.$h,Cr,o);return r.throwIfExceptionPending(),s}finally{Li(i),r.deleteLocalRef(o)}}}function Gu(n){return function(e){let t=n.$borrowClassHandle(e);try{return e.getSuperclass(t.value)}finally{t.unref(e)}}}function $u(n,e,t){let{$n:r,$f:o}=e,i=sp(r),s=t.javaLangClass(),l=t.javaLangReflectConstructor(),a=t.vaMethod("pointer",[]),c=t.vaMethod("uint8",[]),d=[],p=[],f=o._getType(r,!1),u=o._getType("void",!1),_=a(t.handle,n,s.getDeclaredConstructors);try{let h=t.getArrayLength(_);if(h!==0)for(let g=0;g!==h;g++){let y,E,A=t.getObjectArrayElement(_,g);try{y=t.fromReflectedMethod(A),E=a(t.handle,A,l.getGenericParameterTypes)}finally{t.deleteLocalRef(A)}let C;try{C=Rr(t,E).map(M=>o._getType(M))}finally{t.deleteLocalRef(E)}d.push(nt(i,e,Lr,y,f,C,t)),p.push(nt(i,e,Oe,y,u,C,t))}else{if(c(t.handle,n,s.isInterface))throw new Error("cannot instantiate an interface");let y=t.javaLangObject(),E=t.getMethodId(y,"<init>","()V");d.push(nt(i,e,Lr,E,f,[],t)),p.push(nt(i,e,Oe,E,u,[],t))}}finally{t.deleteLocalRef(_)}if(p.length===0)throw new Error("no supported overloads");return{allocAndInit:xr(d),initOnly:xr(p)}}function Hu(n,e,t,r,o){return e.startsWith("m")?Zu(n,e,t,r,o):np(n,e,t,r,o)}function Zu(n,e,t,r,o){let{$f:i}=r,s=e.split(":").slice(1),l=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),c=o.vaMethod("uint8",[]),d=s.map(f=>{let u=f[0]==="s"?At:Oe,_=ptr(f.substr(1)),h,g=[],y=o.toReflectedMethod(t,_,u===At?1:0);try{let E=!!c(o.handle,y,l.isVarArgs),A=a(o.handle,y,l.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(A))}finally{o.deleteLocalRef(A)}let C=a(o.handle,y,l.getParameterTypes);try{let M=o.getArrayLength(C);for(let P=0;P!==M;P++){let k=o.getObjectArrayElement(C,P),x;try{x=E&&P===M-1?o.getArrayTypeName(k):o.getTypeName(k)}finally{o.deleteLocalRef(k)}let S=i._getType(x);g.push(S)}}finally{o.deleteLocalRef(C)}}catch{return null}finally{o.deleteLocalRef(y)}return nt(n,r,u,_,h,g,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");n==="valueOf"&&Xu(d);let p=xr(d);return function(f){return p}}function xr(n){let e=qu();return Object.setPrototypeOf(e,Si),e._o=n,e}function qu(){let n=function(){return n.invoke(this,arguments)};return n}Si=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...n){let e=this._o,t=n.length,r=n.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==t)continue;if(s.map(a=>a.className).join(":")===r)return i}kr(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return He(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return He(this),this._o[0].implementation},set(n){He(this),this._o[0].implementation=n}},returnType:{enumerable:!0,get(){return He(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return He(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(n){return He(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(n){return He(this),this._o[0].clone(n)}},invoke:{value(n,e){let t=this._o,r=n.$h!==null;for(let o=0;o!==t.length;o++){let i=t[o];if(i.canInvokeWith(e)){if(i.type===Oe&&!r){let s=this.methodName;if(s==="toString")return`<class: ${n.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(n,e)}}if(this.methodName==="toString")return`<class: ${n.$n}>`;kr(this.methodName,this.overloads,"argument types do not match any of:")}}});function mi(n,e,t){return`${e.className} ${n}(${t.map(r=>r.className).join(", ")})`}function He(n){let e=n._o;e.length>1&&kr(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function kr(n,e,t){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(l=>l.className).join("', '")+"')":".overload()");throw new Error(`${n}(): ${t}
	${o.join(`
	`)}`)}function nt(n,e,t,r,o,i,s,l){let a=o.type,c=i.map(f=>f.type);s===null&&(s=$.getEnv());let d,p;return t===Oe?(d=s.vaMethod(a,c,l),p=s.nonvirtualVaMethod(a,c,l)):t===At?(d=s.staticVaMethod(a,c,l),p=d):(d=s.constructor(c,l),p=d),Wu([n,e,t,r,o,i,d,p])}function Wu(n){let e=Ku();return Object.setPrototypeOf(e,wi),e._p=n,e}function Ku(){let n=function(){return n.invoke(this,arguments)};return n}wi=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let n=this._r;return n!==void 0?n:null},set(n){let e=this._p,t=e[1];if(e[2]===Lr)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(t.$f._patchedMethods.delete(this),o._m.revert($),this._r=void 0),n!==null){let[i,s,l,a,c,d]=e,p=Ai(i,s,l,c,d,n,this),f=yi(a);p._m=f,this._r=p,f.replace(p,l===Oe,d,$,Y),t.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(n){let e=this._p[5];return n.length!==e.length?!1:e.every((t,r)=>t.isCompatible(n[r]))}},clone:{enumerable:!0,value(n){let e=this._p.slice(0,6);return nt(...e,null,n)}},invoke:{value(n,e){let t=$.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],l=this._r,a=o===Oe,c=e.length,d=2+c;t.pushLocalFrame(d);let p=null;try{let f;a?f=n.$getHandle():(p=n.$borrowClassHandle(t),f=p.value);let u,_=n.$t;l===void 0?u=r[3]:(u=l._m.resolveTarget(n,a,t,Y),Ei&&l._c.has(Qt())&&(_=bi));let h=[t.handle,f,u];for(let E=0;E!==c;E++)h.push(s[E].toJni(e[E],t));let g;_===Kt?g=r[6]:(g=r[7],a&&h.splice(2,0,n.$copyClassHandle(t)));let y=g.apply(null,h);return t.throwIfExceptionPending(),i.fromJni(y,t,!0)}finally{p!==null&&p.unref(t),t.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(n=>n.className).join(", ")}): ${this.returnType.className}`}}});function Ai(n,e,t,r,o,i,s=null){let l=new Set,a=Yu([n,e,t,r,o,i,s,l]),c=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return c._c=l,c}function Yu(n){return function(){return Qu(arguments,n)}}function Qu(n,e){let t=new b(n[0],$),[r,o,i,s,l,a,c,d]=e,p=[],f;if(i===Oe){let h=o.$C;f=new h(n[1],Kt,t,!1)}else f=o;let u=Qt();t.pushLocalFrame(3);let _=!0;$.link(u,t);try{d.add(u);let h;c===null||!rt.has(u)?h=a:h=c;let g=[],y=n.length-2;for(let C=0;C!==y;C++){let P=l[C].fromJni(n[2+C],t,!1);g.push(P),p.push(P)}let E=h.apply(f,g);if(!s.isCompatible(E))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let A=s.toJni(E,t);return s.type==="pointer"&&(A=t.popLocalFrame(A),_=!1,p.push(E)),A}catch(h){let g=h.$h;return g!==void 0?t.throw(g):Script.nextTick(()=>{throw h}),s.defaultValue}finally{$.unlink(u),_&&t.popLocalFrame(NULL),d.delete(u),p.forEach(h=>{if(h===null)return;let g=h.$dispose;g!==void 0&&g.call(h)})}}function Xu(n){let{holder:e,type:t}=n[0];n.some(o=>o.type===t&&o.argumentTypes.length===0)||n.push(ep([e,t]))}function ep(n){let e=tp();return Object.setPrototypeOf(e,Ii),e._p=n,e}function tp(){return function(){return this}}Ii=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(n){}},returnType:{enumerable:!0,get(){let n=this.holder;return n.$f.use(n.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(n){return n.length===0}},clone:{enumerable:!0,value(n){throw new Error("Invalid operation")}}});function np(n,e,t,r,o){let i=e[2]==="s"?Tr:Nr,s=ptr(e.substr(3)),{$f:l}=r,a,c=o.toReflectedField(t,s,i===Tr?1:0);try{a=o.vaMethod("pointer",[])(o.handle,c,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(c)}let d;try{d=l._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let p,f,u=d.type;return i===Tr?(p=o.getStaticField(u),f=o.setStaticField(u)):(p=o.getField(u),f=o.setField(u)),rp([i,d,s,p,f])}function rp(n){return function(e){return new Ti([e].concat(n))}}function Ti(n){this._p=n}Object.defineProperties(Ti.prototype,{value:{enumerable:!0,get(){let[n,e,t,r,o]=this._p,i=$.getEnv();i.pushLocalFrame(4);let s=null;try{let l;if(e===Nr){if(l=n.$getHandle(),l===null)throw new Error("Cannot access an instance field without an instance")}else s=n.$borrowClassHandle(i),l=s.value;let a=o(i.handle,l,r);return i.throwIfExceptionPending(),t.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(n){let[e,t,r,o,,i]=this._p,s=$.getEnv();s.pushLocalFrame(4);let l=null;try{let a;if(t===Nr){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else l=e.$borrowClassHandle(s),a=l.value;if(!r.isCompatible(n))throw new Error(`Expected value compatible with ${r.className}`);let c=r.toJni(n,s);i(s.handle,a,o,c),s.throwIfExceptionPending()}finally{l!==null&&l.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let n=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return n.length<200?n:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(t=>t.length>200?t.slice(0,t.indexOf(" ")+1)+"...,":t).join(`
`)}}});var Yt=class n{static fromBuffer(e,t){let r=gi(t),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),op(o,t),new n(o,r,t)}constructor(e,t,r){this.path=e,this.file=t,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:t}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(t).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),t,null,e.loader),$.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,t=e.use("dalvik.system.DexFile"),r=gi(e),o=t.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function gi(n){let{cacheDir:e,tempFileNaming:t}=n,r=n.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(t.prefix,t.suffix+".dex",o)}function op(n,e){e.use("java.io.File").$new(n).setWritable(!1,!1)}function ip(){switch(pe.state){case"empty":{pe.state="pending";let n=pe.factories[0],e=n.use("java.util.HashMap"),t=n.use("java.lang.Integer");pe.loaders=e.$new(),pe.Integer=t;let r=n.loader;return r!==null&&Mr(n,r),pe.state="ready",pe}case"pending":do Thread.sleep(.05);while(pe.state==="pending");return pe;case"ready":return pe}}function Mr(n,e){let{factories:t,loaders:r,Integer:o}=pe,i=o.$new(t.indexOf(n));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Ci(n){let e=rt.get(n);e===void 0&&(e=0),e++,rt.set(n,e)}function Li(n){let e=rt.get(n);if(e===void 0)throw new Error(`Thread ${n} is not ignored`);e--,e===0?rt.delete(n):rt.set(n,e)}function sp(n){return n.slice(n.lastIndexOf(".")+1)}function Rr(n,e){let t=[],r=n.getArrayLength(e);for(let o=0;o!==r;o++){let i=n.getObjectArrayElement(e,o);try{t.push(n.getTypeName(i))}finally{n.deleteLocalRef(i)}}return t}function ap(n){let e=n.split(".");return e[e.length-1]+".java"}var lp=4,Ni=Process.pointerSize,jr=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Fe,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=vt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let t=new Le(e);return this.vm=t,di(t),Fe._initialize(t,e),this.classFactory=new Fe,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(t=>{Fe._disposeAll(t),b.dispose(t)}),Script.nextTick(()=>{Le.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return bt()}synchronized(e,t){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ue("VM::MonitorEnter",o.monitorEnter(r));try{t()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:t}=this.api;t==="jvm"?this._enumerateLoadedClassesJvm(e):t==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(t){e.push(t)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:t}=this.api;if(t==="jvm")this._enumerateClassLoadersJvm(e);else if(t==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(t){e.push(t)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:t,vm:r}=this,{jvmti:o}=t,i=r.getEnv(),s=Memory.alloc(lp),l=Memory.alloc(Ni);o.getLoadedClasses(s,l);let a=s.readS32(),c=l.readPointer(),d=[];for(let p=0;p!==a;p++)d.push(c.add(p*Ni).readPointer());o.deallocate(c);try{for(let p of d){let f=i.getClassName(p);e.onMatch(f,p)}e.onComplete()}finally{d.forEach(p=>{i.deleteLocalRef(p)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:t,api:r}=this,o=t.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Se(t,o,l=>{let a=sr(c=>{let d=i(s,l,c);try{let p=o.getClassName(d);e.onMatch(p,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:t,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let l=t.use("java.lang.ClassLoader"),a=[],c=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Se(r,i,p=>{let f=ar(u=>(a.push(c(d,p,u)),!0));ir(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(p=>{let f=t.cast(p,l);e.onMatch(f)})}finally{a.forEach(p=>{i.deleteGlobalRef(p)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:t}=this,r=ptr("0xcbcacccd"),o=172,i=8,l=t.gDvm.add(o).readPointer(),a=l.readS32(),d=l.add(12).readPointer(),p=a*i;for(let f=0;f<p;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let g=_.add(24).readPointer().readUtf8String();if(g.startsWith("L")){let y=g.substring(1,g.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:t}=this,r=this.vm.getEnv(),o=t.use("java.lang.ClassLoader");return Ge.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?t.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:t}=this;if(t===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");t=o.$new(i.getMainLooper()),this._wakeupHandler=t}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),t.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:t}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=t.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(t){Script.nextTick(()=>{throw t})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:t}=this;if(this._isAppProcess()&&t.loader===null){let o=t.use("android.app.ActivityThread").currentApplication();o!==null&&xi(t,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,t=e.use("android.app.ActivityThread"),r=t.currentApplication();if(r!==null){xi(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",l=t.handleBindApplication;l.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(u,_){return i||(i=!0,ki(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}l.apply(this,arguments)};let c=t.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[p])=>p-d).map(([d,p])=>p)[0];c.implementation=function(...d){let p=c.call(this,...d);return!i&&s==="early"&&(i=!0,ki(e,p),o._performPendingVmOps()),p}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:t}=this,r;for(;(r=t.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,t){return this.classFactory.use(e,t)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,t){this.classFactory.choose(e,t)}retain(e){return this.classFactory.retain(e)}cast(e,t){return this.classFactory.cast(e,t)}array(e,t){return this.classFactory.array(e,t)}backtrace(e){return lr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),t=e.getMainLooper(),r=e.myLooper();return r===null?!1:t.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return pr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return fr(e,e.getEnv())}deoptimizeMethod(e){let{vm:t}=this;return ur(t,t.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let t=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=t(r,i,ptr(o)).toInt32();if(s!==-1){let l=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(l)}else e=!0;this._cachedIsAppProcess=e}return e}};function xi(n,e){let t=n.use("android.os.Process");n.loader=e.getClassLoader(),t.myUid()===t.SYSTEM_UID.value?(n.cacheDir="/data/system",n.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(n.cacheDir=e.getCacheDir().getCanonicalPath(),n.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(n.cacheDir=e.getFilesDir().getCanonicalPath(),n.codeCacheDir=e.getCacheDir().getCanonicalPath())}function ki(n,e){let t=n.use("java.io.File");n.loader=e.getClassLoader();let r=t.$new(e.getDataDir()).getCanonicalPath();n.cacheDir=r,n.codeCacheDir=r+"/cache"}var Fr=new jr;Script.bindWeak(Fr,()=>{Fr._dispose()});var O=Fr;var cp=["up","down","left","right"],Dr=[];for(let n=2;n<=5;n+=1)for(let e of cp)Dr.push(`${n}_${e}`);var Ur=/^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/,dp=new Set(["none","launch_app","back","home","force_stop_foreground","restart_foreground","media_play_pause","media_previous","media_next"]),Mi={high:80,standard:120,low:180};function Ae(n){try{return n==null?"":String(n)}catch{return""}}function fe(n,e=88){return Ae(n).replace(/[\r\n]+/g," ").slice(0,e)}function Tt(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)?Object.keys(n):[]}function Ri(n,e){let t=JSON.parse(n);if(Tt(t).length!==4||t.schemaVersion!==2)throw new Error("schema_invalid");let r=Ae(t.sensitivity);if(!Object.prototype.hasOwnProperty.call(Mi,r))throw new Error("sensitivity_invalid");let o=t.feedback;if(Tt(o).length!==2||typeof o.trailEnabled!="boolean"||typeof o.toastEnabled!="boolean")throw new Error("feedback_invalid");let i=t.gestures;if(Tt(i).length!==Dr.length)throw new Error("gestures_key_count_invalid");let s={},l=new Set,a=0;for(let d of Dr){let p=i[d],f=Ae(p?.type);if(!dp.has(f))throw new Error(`action_invalid:${d}`);let u;if(f==="launch_app"){let _=Ae(p.packageName).trim();if(Tt(p).length!==2||!Ur.test(_))throw new Error(`launch_app_invalid:${d}`);if(!l.has(_)){if(e.getPackageManager().getLaunchIntentForPackage(_)===null)throw new Error(`target_app_unavailable:${d}`);l.add(_)}u={type:f,packageName:_}}else{if(Tt(p).length!==1)throw new Error(`action_fields_invalid:${d}`);u={type:f}}f!=="none"&&(a+=1),s[d]=u}if(a===0)throw new Error("gestures_empty");let c={schemaVersion:2,sensitivity:r,feedback:{trailEnabled:o.trailEnabled,toastEnabled:o.toastEnabled},gestures:s};return{...c,enabledCount:a,triggerDistancePx:Mi[r],signature:JSON.stringify(c)}}function Oi(n){let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(16).padStart(8,"0")}function Pi(n,e){if(Number(n.getPointerCount())<e)return null;let t=0,r=0;for(let o=0;o<e;o+=1)t+=Number(n.getX(o)),r+=Number(n.getY(o));return{x:t/e,y:r/e}}function ji(n,e,t,r=1.2){let o=Math.abs(n),i=Math.abs(e);return o>=t&&o>i*r?n>0?"right":"left":i>=t&&i>o*r?e>0?"down":"up":null}var Xt=class{context;handler;ownPackage;stopMode;foregroundActionDelegate;restartRunnableClass=null;pendingRestartPackages=[];toastCount=0;constructor(e,t,r,o=null){this.context=O.retain(e),this.ownPackage=Ae(e.getPackageName()),this.stopMode=r,this.foregroundActionDelegate=o;let i=O.use("android.os.Handler"),s=O.use("android.os.Looper");this.handler=i.$new(s.getMainLooper()),this.restartRunnableClass=O.registerClass({name:`com.lingfans.fullscreengesture.RestartRunnable_${t}_${Process.id}`,implements:[O.use("java.lang.Runnable")],methods:{run:()=>{let l=this.pendingRestartPackages.shift()||"";try{let a=this.context.getPackageManager().getLaunchIntentForPackage(l);if(a===null)throw new Error("launch_intent_missing");let c=O.use("android.content.Intent");a.addFlags(c.FLAG_ACTIVITY_NEW_TASK.value|c.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED.value),O.use("android.content.Context").startActivity.overload("android.content.Intent").call(this.context,a)}catch(a){console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] restart_launch_failed package=${l} error=${fe(a,180)}`)}}}})}execute(e,t){let r;try{e.type==="launch_app"?r=this.launch(e.packageName||""):e.type==="back"?r=this.injectKey(4,"back","\u8FD4\u56DE"):e.type==="home"?r=this.injectKey(3,"home","\u56DE\u5230\u4E3B\u9875"):e.type==="media_play_pause"?r=this.dispatchMediaKey(85,"media_play_pause","\u64AD\u653E / \u6682\u505C"):e.type==="media_previous"?r=this.dispatchMediaKey(88,"media_previous","\u4E0A\u4E00\u66F2"):e.type==="media_next"?r=this.dispatchMediaKey(87,"media_next","\u4E0B\u4E00\u66F2"):e.type==="force_stop_foreground"?r=this.stopForeground(!1,t):e.type==="restart_foreground"?r=this.stopForeground(!0,t):r={event:"none",message:""}}catch(o){console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] failed type=${e.type} error=${fe(o,180)} stack=${fe(o?.stack,280)}`),r={event:`action_failed:${fe(o)}`,message:"\u64CD\u4F5C\u672A\u5B8C\u6210"}}return t&&r.message&&this.showToast(r.message),r}completeDelegatedAction(e,t){t&&e.message&&this.showToast(e.message)}launch(e){if(!Ur.test(e))return{event:"launch_rejected",message:"\u5E94\u7528\u4E0D\u53EF\u7528"};let t=this.context.getPackageManager().getLaunchIntentForPackage(e);if(t===null)return{event:"launch_unavailable",message:"\u5E94\u7528\u4E0D\u53EF\u7528"};let r=O.use("android.content.Intent");return t.addFlags(r.FLAG_ACTIVITY_NEW_TASK.value|r.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED.value),O.use("android.content.Context").startActivity.overload("android.content.Intent").call(this.context,t),{event:`launch_app:${e}`,message:`\u542F\u52A8\uFF1A${this.appLabel(e)}`}}injectKey(e,t,r){let o=O.use("android.hardware.input.InputManager"),i=O.use("android.view.KeyEvent"),s=O.use("android.os.SystemClock"),l=o.getInstance(),a=Number(s.uptimeMillis()),c=i.$new(a,a,i.ACTION_DOWN.value,e,0,0,-1,0,i.FLAG_FROM_SYSTEM.value,257),d=i.$new(a,Number(s.uptimeMillis()),i.ACTION_UP.value,e,0,0,-1,0,i.FLAG_FROM_SYSTEM.value,257),p=o.injectInputEvent.overload("android.view.InputEvent","int"),f=!!p.call(l,c,0),u=!!p.call(l,d,0);if(!f||!u)throw new Error("key_injection_rejected");return{event:t,message:r}}dispatchMediaKey(e,t,r){let o=O.use("android.content.Context"),i=O.use("android.view.KeyEvent"),s=this.context.getSystemService(o.AUDIO_SERVICE.value),a=O.use("android.media.AudioManager").dispatchMediaKeyEvent.overload("android.view.KeyEvent");return a.call(s,i.$new(i.ACTION_DOWN.value,e)),a.call(s,i.$new(i.ACTION_UP.value,e)),{event:t,message:r}}stopForeground(e,t=!1){if(this.stopMode==="delegate"){if(this.foregroundActionDelegate===null)throw new Error("foreground_action_delegate_missing");return this.foregroundActionDelegate(e,t)}let r=this.foregroundTarget(),o=e?"\u5F53\u524D\u5E94\u7528\u4E0D\u80FD\u91CD\u65B0\u542F\u52A8":"\u5F53\u524D\u5E94\u7528\u4E0D\u80FD\u7ED3\u675F";if(r===null||!this.canStop(r.packageName,e))return{event:"foreground_protected",message:o};let i=O.use("android.content.Context"),s=this.context.getSystemService(i.ACTIVITY_SERVICE.value);return O.use("android.app.ActivityManager").forceStopPackage.overload("java.lang.String").call(s,r.packageName),e?(this.pendingRestartPackages.push(r.packageName),this.handler.postDelayed(this.restartRunnableClass.$new(),280),{event:`restart:${r.packageName}`,message:`\u6B63\u5728\u91CD\u65B0\u542F\u52A8\uFF1A${r.label}`}):{event:`force_stop:${r.packageName}`,message:`\u5DF2\u7ED3\u675F\uFF1A${r.label}`}}foregroundTarget(){let e=O.use("android.content.Context"),t=this.context.getSystemService(e.ACTIVITY_SERVICE.value),o=O.use("android.app.ActivityManager").getRunningTasks.overload("int").call(t,1);if(o===null||o.size()!==1)return null;let i=O.use("android.app.ActivityManager$RunningTaskInfo"),l=O.cast(o.get(0),i).topActivity.value;if(l===null)return null;let a=Ae(l.getPackageName());return Ur.test(a)?{packageName:a,label:this.appLabel(a)}:null}canStop(e,t){if(e==="com.android.systemui"||e===this.ownPackage||e==="com.zzh.superlingfans")return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=protected_package package=${e} own=${this.ownPackage}`),!1;let r=O.use("android.content.Intent"),o=r.$new(r.ACTION_MAIN.value);o.addCategory(r.CATEGORY_HOME.value);let i=this.context.getPackageManager().resolveActivity(o,0);if(i!==null&&i.activityInfo.value!==null&&Ae(i.activityInfo.value.packageName.value)===e)return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=home package=${e}`),!1;try{let s=O.use("android.content.pm.ApplicationInfo"),l=this.context.getPackageManager().getApplicationInfo(e,0),a=s.FLAG_SYSTEM.value|s.FLAG_UPDATED_SYSTEM_APP.value;if((Number(l.flags.value)&a)!==0||Number(l.uid.value)<1e4)return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=system_app package=${e} flags=${Number(l.flags.value)} uid=${Number(l.uid.value)} systemFlags=${a}`),!1;let c=!t||this.context.getPackageManager().getLaunchIntentForPackage(e)!==null;return c||console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=no_launch_intent package=${e}`),c}catch(s){return console.log(`[LINGFANS_FULLSCREEN_GESTURE_ACTION] stop_rejected reason=package_lookup_failed package=${e} error=${fe(s,180)}`),!1}}appLabel(e){try{let t=this.context.getPackageManager(),r=t.getApplicationInfo(e,0);return Ae(t.getApplicationLabel(r)).trim()||e}catch{return e}}showToast(e){let t=O.use("android.widget.Toast");t.makeText(this.context,O.use("java.lang.String").$new(e),t.LENGTH_SHORT.value).show(),this.toastCount+=1;try{let r=O.use("android.os.SystemProperties");r.set("debug.lf.fullscreen_gesture_toast_count",String(this.toastCount)),r.set("debug.lf.fullscreen_gesture_toast_message",fe(e,60))}catch{}}},en=class{context;windowManager;view=null;bitmap=null;canvas=null;outerPaint=null;innerPaint=null;points=[];lastDrawAt=0;generation=0;watchdogDeadline=0;lifecycleActive=!1;finishRequested=!1;constructor(e,t){this.context=O.retain(e);let r=O.use("android.content.Context");this.windowManager=e.getSystemService(r.WINDOW_SERVICE.value)}markDiagnostic(e,t=""){try{let r=O.use("android.os.SystemProperties");r.set("debug.lf.fullscreen_gesture_trail_state",e),r.set("debug.lf.fullscreen_gesture_trail_generation",String(this.generation)),r.set("debug.lf.fullscreen_gesture_trail_points",String(this.points.length)),r.set("debug.lf.fullscreen_gesture_trail_error",fe(t,80))}catch{}}start(e){this.clearImmediate(),this.points=e.slice(-128),this.generation+=1,this.lifecycleActive=!0,this.finishRequested=!1;let t=this.generation;this.markDiagnostic("start_requested"),this.onMain(()=>{if(t!==this.generation)return;let r="layout_params";try{let o=O.use("android.view.WindowManager$LayoutParams"),i=O.use("android.graphics.PixelFormat"),s=O.use("android.view.Gravity"),l=Number(O.use("android.os.Build$VERSION").SDK_INT.value),a=l<=28?o.TYPE_VOLUME_OVERLAY.value:o.TYPE_APPLICATION_OVERLAY.value,c=o.FLAG_NOT_FOCUSABLE.value|o.FLAG_NOT_TOUCHABLE.value|o.FLAG_LAYOUT_IN_SCREEN.value|o.FLAG_LAYOUT_NO_LIMITS.value|(l<=28?o.FLAG_LAYOUT_INSET_DECOR.value:0),d=o.$new(-1,-1,a,c,i.TRANSLUCENT.value);d.gravity.value=s.TOP.value|s.LEFT.value;try{d.setFitInsetsTypes(0)}catch{}d.setTitle(O.use("java.lang.String").$new("LingFansGestureTrail")),r="bitmap";let p=this.context.getResources().getDisplayMetrics(),f=O.use("android.graphics.Bitmap"),u=O.use("android.graphics.Bitmap$Config");this.bitmap=f.createBitmap(Number(p.widthPixels.value),Number(p.heightPixels.value),u.ARGB_8888.value),this.canvas=O.use("android.graphics.Canvas").$new(this.bitmap),r="paint",this.createPaints(Number(p.density.value)),this.drawExistingPoints(),r="view";let _=O.use("android.view.View"),h=_.$new(this.context);l<=28&&h.setSystemUiVisibility(_.SYSTEM_UI_FLAG_LAYOUT_STABLE.value|_.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION.value|_.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN.value);let g=O.use("android.graphics.drawable.BitmapDrawable").$new(this.context.getResources(),this.bitmap);h.setBackground(g),this.view=O.retain(h),this.view.setAlpha(1),r="add_window",O.use("android.view.ViewManager").addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(this.windowManager,this.view,d),this.view.invalidate(),this.watchdogDeadline=Date.now()+1e3,this.markDiagnostic("window_added"),this.scheduleWatchdog(t)}catch(o){this.clearImmediate(),this.markDiagnostic("start_failed",o),console.log(`[LINGFANS_FULLSCREEN_GESTURE_TRAIL] start_failed stage=${r} error=${fe(o,160)}`)}})}append(e){let t=this.points[this.points.length-1];if(t&&Math.hypot(e.x-t.x,e.y-t.y)<3)return;this.points.push(e),this.points.length>128&&this.points.shift();let r=Date.now();if(r-this.lastDrawAt<16)return;this.lastDrawAt=r;let o=this.generation;this.onMain(()=>{o!==this.generation||this.view===null||this.canvas===null||(t&&this.drawSegment(t,e),this.view.invalidate(),this.watchdogDeadline=Date.now()+1e3)})}finish(){if(!this.lifecycleActive||this.finishRequested)return;this.finishRequested=!0;let e=this.generation;this.markDiagnostic("finish_requested"),this.onMain(()=>{if(!(e!==this.generation||this.view===null))try{this.view.animate().alpha(0).setDuration(220).start(),this.markDiagnostic("fading"),this.scheduleCleanup(240,e)}catch{this.clearImmediate()}})}clearImmediate(){this.generation+=1;let e=this.view,t=this.bitmap;this.view=null,this.bitmap=null,this.canvas=null,this.outerPaint=null,this.innerPaint=null,this.points=[],this.lastDrawAt=0,this.watchdogDeadline=0,this.lifecycleActive=!1,this.finishRequested=!1,this.markDiagnostic("cleared"),!(e===null&&t===null)&&this.onMain(()=>{if(e!==null)try{O.use("android.view.WindowManager").removeViewImmediate.overload("android.view.View").call(this.windowManager,e)}catch{}if(t!==null)try{t.recycle()}catch{}})}cleanupGeneration(e){e===this.generation&&this.clearImmediate()}scheduleCleanup(e,t=this.generation){setTimeout(()=>{this.onMain(()=>this.cleanupGeneration(t))},e)}scheduleWatchdog(e,t=1e3){setTimeout(()=>{this.onMain(()=>{if(e!==this.generation)return;let r=this.watchdogDeadline-Date.now();r>0?this.scheduleWatchdog(e,Math.max(1,r)):this.cleanupGeneration(e)})},t)}onMain(e){O.isMainThread()?e():O.scheduleOnMainThread(e)}createPaints(e){let t=O.use("android.graphics.Paint"),r=O.use("android.graphics.Paint$Style"),o=O.use("android.graphics.Paint$Cap"),i=O.use("android.graphics.Paint$Join"),s=O.use("android.graphics.Color");this.outerPaint=t.$new(t.ANTI_ALIAS_FLAG.value),this.outerPaint.setStyle(r.STROKE.value),this.outerPaint.setStrokeCap(o.ROUND.value),this.outerPaint.setStrokeJoin(i.ROUND.value),this.outerPaint.setColor(s.argb(150,12,18,24)),this.outerPaint.setStrokeWidth(12*e),this.innerPaint=t.$new(t.ANTI_ALIAS_FLAG.value),this.innerPaint.setStyle(r.STROKE.value),this.innerPaint.setStrokeCap(o.ROUND.value),this.innerPaint.setStrokeJoin(i.ROUND.value),this.innerPaint.setColor(s.argb(235,245,248,250)),this.innerPaint.setStrokeWidth(6*e)}drawExistingPoints(){for(let e=1;e<this.points.length;e+=1)this.drawSegment(this.points[e-1],this.points[e])}drawSegment(e,t){this.canvas.drawLine(e.x,e.y,t.x,t.y,this.outerPaint),this.canvas.drawLine(e.x,e.y,t.x,t.y,this.innerPaint)}};var Bi="[LINGFANS_FULLSCREEN_GESTURE_F520M0]",up="opensource-systemui_fullscreen_gesture_f520m0_hook@11ad93201f2f6211",rn=up,Br="F520M0",pp="/data/local/tmp/lf_superlingfans_fullscreen_gesture_config.json",fp="com.sgmw.gesture.AiwaysGestureManager",zi="debug.lf.fullscreen_gesture_state",Ji="debug.lf.fullscreen_gesture_pid",Gi="debug.lf.fullscreen_gesture_version",$i="debug.lf.fullscreen_gesture_profile",hp="debug.lf.fullscreen_gesture_active_version",Hi="debug.lf.fullscreen_gesture_enabled",_p="debug.lf.fullscreen_gesture_config_hash",mp="debug.lf.fullscreen_gesture_enabled_count",gp="debug.lf.fullscreen_gesture_sensitivity",yp="debug.lf.fullscreen_gesture_fingers",bp="debug.lf.fullscreen_gesture_direction",Fi="debug.lf.fullscreen_gesture_event",zr="debug.lf.fullscreen_gesture_error",De=null,Vr="",nn=null,it=null,tn=null,Zi=!1;function Ze(n){console.log(`${Bi} ${n}`)}function st(n){try{return Ae(O.use("android.os.SystemProperties").get(n))}catch{return""}}function he(n,e){try{O.use("android.os.SystemProperties").set(n,e)}catch(t){Ze(`property_failed name=${n} error=${fe(t)}`)}}function ot(n,e=""){he($i,Br),he(Ji,String(Process.id)),he(Gi,rn),he(zi,n),e&&he(zr,e)}function Ep(){let n=null,e=null;try{let t=O.use("java.io.FileInputStream"),r=O.use("java.io.ByteArrayOutputStream"),o=O.use("java.lang.String");n=t.$new(pp),e=r.$new();let i=O.array("byte",new Array(4096).fill(0));for(;;){let s=Number(n.read(i));if(s<0)break;e.write(i,0,s)}return Ae(o.$new(e.toByteArray(),"UTF-8")).trim()}catch{return""}finally{try{n!==null&&n.close()}catch{}try{e!==null&&e.close()}catch{}}}function Di(){return st(zi)==="installed"&&st(Ji)===String(Process.id)&&st(Gi)===rn&&st($i)===Br}function Ui(n){if(st(Hi)!=="1"){De=null,Vr="",ot("disabled");return}let e=Ep();if(!e){ot("waiting_config","config_file_missing");return}let t=Oi(e);if(De!==null&&t===Vr)return;let r;try{r=Ri(e,tn)}catch(o){ot("failed",fe(o));return}try{De=r,Vr=t,nn===null&&(nn=new Xt(tn,"F520M0_SYSTEMUI_V1","force_stop")),it===null&&(it=new en(tn,"F520M0_SYSTEMUI_V1")),he(hp,rn),he(_p,t),he(mp,String(r.enabledCount)),he(gp,r.sensitivity),he(zr,""),ot("installed"),Ze(`config_changed reason=${n} enabled=${r.enabledCount} sensitivity=${r.sensitivity} hash=${t}`)}catch(o){ot("failed",fe(o))}}function Vi(n,e){try{return Pi(n,e)}catch{return null}}function vp(n,e){if(De===null||st(Hi)!=="1")return!1;try{let t=Number(e.getPointerCount());if(t<2||t>3)return!1;let r=Vi(n,t),o=Vi(e,t);if(!r||!o)return!1;let i=o.x-r.x,s=o.y-r.y,l=Math.hypot(i,s);if(l<De.triggerDistancePx)return!1;let a=ji(i,s,l);if(!a)return!1;let c=`${t}_${a}`,d=De.gestures[c];if(!d||d.type==="none")return!1;De.feedback.trailEnabled&&it!==null&&(it.start([r]),it.append(o),it.finish());let p=nn===null?{event:"executor_unavailable",message:""}:nn.execute(d,De.feedback.toastEnabled);return he(yp,String(t)),he(bp,a),he(Fi,p.event),Ze(`gesture key=${c} distance=${Math.round(l)} event=${p.event}`),!0}catch(t){return he(Fi,"gesture_failed"),he(zr,fe(t)),Ze(`gesture_failed error=${fe(t)}`),!1}}function Sp(){let n=O.use(fp),e=n.notifyMutiFingerSlipAction;n.notifyMutiFingerSlipAction.implementation=function(t,r,o,i){let s=e.call(this,t,r,o,i);return vp(t,r)||s},Zi=!0,Ze(`hooks_installed version=${rn} profile=${Br}`)}O.available?O.perform(()=>{if(Ze(`java_available android=${O.androidVersion} pid=${Process.id}`),Ae(O.androidVersion)==="13"){if(tn=O.use("android.app.ActivityThread").currentApplication().getApplicationContext(),Di())Ze("already_installed");else try{Sp(),Ui("initial")}catch(n){ot("failed",fe(n))}(Zi||Di())&&setInterval(()=>Ui("poll"),1e3)}}):console.log(`${Bi} java_bridge_loaded_but_vm_unavailable`);})();
/* LINGFANS_SCRIPT_ID: systemui_fullscreen_gesture_f520m0_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_fullscreen_gesture_f520m0_hook@11ad93201f2f6211 */
/* LINGFANS_PLAN_BINDING: plan.fullscreen_gesture|runtime.fullscreen_gesture.eace1df82a3468a8 */
