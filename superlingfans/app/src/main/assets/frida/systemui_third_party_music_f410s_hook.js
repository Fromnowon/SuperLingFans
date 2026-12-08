"use strict";(()=>{var wa=Object.defineProperty;var Ta=(t,e)=>{for(var n in e)wa(t,n,{get:e[n],enumerable:!0})};var je=[],Le=[],Bn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Bn.length;t<e;++t)je[t]=Bn[t],Le[Bn.charCodeAt(t)]=t;Le[45]=62;Le[95]=63;function Ia(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function Ca(t,e,n){return(e+n)*3/4-n}function Zo(t){let e=Ia(t),n=e[0],r=e[1],o=new Uint8Array(Ca(t,n,r)),i=0,s=r>0?n-4:n,c;for(c=0;c<s;c+=4){let a=Le[t.charCodeAt(c)]<<18|Le[t.charCodeAt(c+1)]<<12|Le[t.charCodeAt(c+2)]<<6|Le[t.charCodeAt(c+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Le[t.charCodeAt(c)]<<2|Le[t.charCodeAt(c+1)]>>4;o[i++]=a&255}if(r===1){let a=Le[t.charCodeAt(c)]<<10|Le[t.charCodeAt(c+1)]<<4|Le[t.charCodeAt(c+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function xa(t){return je[t>>18&63]+je[t>>12&63]+je[t>>6&63]+je[t&63]}function ka(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(xa(i))}return r.join("")}function zn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(ka(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(je[i>>2]+je[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(je[i>>10]+je[i>>4&63]+je[i<<2&63]+"=")}return r.join("")}function Lt(t,e,n,r,o){let i,s,c=o*8-r-1,a=(1<<c)-1,l=a>>1,d=-7,f=n?o-1:0,p=n?-1:1,u=t[e+f];for(f+=p,i=u&(1<<-d)-1,u>>=-d,d+=c;d>0;)i=i*256+t[e+f],f+=p,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+f],f+=p,d-=8;if(i===0)i=1-l;else{if(i===a)return s?NaN:(u?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-l}return(u?-1:1)*s*Math.pow(2,i-r)}function Jn(t,e,n,r,o,i){let s,c,a,l=i*8-o-1,d=(1<<l)-1,f=d>>1,p=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,u=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(c=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+f>=1?e+=p/a:e+=p*Math.pow(2,1-f),e*a>=2&&(s++,a/=2),s+f>=d?(c=0,s=d):s+f>=1?(c=(e*a-1)*Math.pow(2,o),s=s+f):(c=e*Math.pow(2,f-1)*Math.pow(2,o),s=0));o>=8;)t[n+u]=c&255,u+=_,c/=256,o-=8;for(s=s<<o|c,l+=o;l>0;)t[n+u]=s&255,u+=_,s/=256,l-=8;t[n+u-_]|=h*128}var Ma={INSPECT_MAX_BYTES:50},Gn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Be(t){if(t>Gn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return qn(t)}return Qo(t,e,n)}g.poolSize=8192;function Qo(t,e,n){if(typeof t=="string")return Oa(t,e);if(ArrayBuffer.isView(t))return Pa(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return Zn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=Ra(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return Qo(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function Yo(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function Na(t,e,n){return Yo(t),t<=0?Be(t):e!==void 0?typeof n=="string"?Be(t).fill(e,n):Be(t).fill(e):Be(t)}g.alloc=function(t,e,n){return Na(t,e,n)};function qn(t){return Yo(t),Be(t<0?0:Kn(t)|0)}g.allocUnsafe=function(t){return qn(t)};g.allocUnsafeSlow=function(t){return qn(t)};function Oa(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=Xo(t,e)|0,r=Be(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Hn(t){let e=t.length<0?0:Kn(t.length)|0,n=Be(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function Pa(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return Zn(e.buffer,e.byteOffset,e.byteLength)}return Hn(t)}function Zn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function Ra(t){if(g.isBuffer(t)){let e=Kn(t.length)|0,n=Be(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Be(0):Hn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Hn(t.data)}function Kn(t){if(t>=Gn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Gn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function Xo(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Wn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return ci(t).length;default:if(o)return r?-1:Wn(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=Xo;function ja(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Ha(this,e,n);case"utf8":case"utf-8":return ti(this,e,n);case"ascii":return Ja(this,e,n);case"latin1":case"binary":return Ga(this,e,n);case"base64":return Ba(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Za(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function nt(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)nt(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)nt(this,n,n+3),nt(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)nt(this,n,n+7),nt(this,n+1,n+6),nt(this,n+2,n+5),nt(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?ti(this,0,e):ja.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=Ma.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,c=r-n,a=Math.min(s,c),l=this.slice(o,i),d=e.slice(n,r);for(let f=0;f<a;++f)if(l[f]!==d[f]){s=l[f],c=d[f];break}return s<c?-1:c<s?1:0};function ei(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:Wo(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):Wo(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function Wo(t,e,n,r,o){let i=1,s=t.length,c=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,c/=2,n/=2}function a(d,f){return i===1?d[f]:d.readUInt16BE(f*i)}let l;if(o){let d=-1;for(l=n;l<s;l++)if(a(t,l)===a(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===c)return d*i}else d!==-1&&(l-=l-d),d=-1}else for(n+c>s&&(n=s-c),l=n;l>=0;l--){let d=!0;for(let f=0;f<c;f++)if(a(t,l+f)!==a(e,f)){d=!1;break}if(d)return l}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return ei(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return ei(this,e,n,r,!1)};function Fa(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let c=parseInt(e.substr(s*2,2),16);if(Number.isNaN(c))return s;t[n+s]=c}return s}function Da(t,e,n,r){return en(Wn(e,t.length-n),t,n,r)}function Ua(t,e,n,r){return en(Qa(e),t,n,r)}function $a(t,e,n,r){return en(ci(e),t,n,r)}function Va(t,e,n,r){return en(Ya(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return Fa(this,e,n,r);case"utf8":case"utf-8":return Da(this,e,n,r);case"ascii":case"latin1":case"binary":return Ua(this,e,n,r);case"base64":return $a(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Va(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Ba(t,e,n){return e===0&&n===t.length?zn(t):zn(t.slice(e,n))}function ti(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,c=i>239?4:i>223?3:i>191?2:1;if(o+c<=n){let a,l,d,f;switch(c){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(f=(i&31)<<6|a&63,f>127&&(s=f));break;case 3:a=t[o+1],l=t[o+2],(a&192)===128&&(l&192)===128&&(f=(i&15)<<12|(a&63)<<6|l&63,f>2047&&(f<55296||f>57343)&&(s=f));break;case 4:a=t[o+1],l=t[o+2],d=t[o+3],(a&192)===128&&(l&192)===128&&(d&192)===128&&(f=(i&15)<<18|(a&63)<<12|(l&63)<<6|d&63,f>65535&&f<1114112&&(s=f))}}s===null?(s=65533,c=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=c}return za(r)}var qo=4096;function za(t){let e=t.length;if(e<=qo)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=qo));return n}function Ja(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Ga(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Ha(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Xa[t[i]];return o}function Za(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function fe(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||fe(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||fe(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||fe(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||fe(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&At(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),Lt(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||fe(e,4,this.length),Lt(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),Lt(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||fe(e,8,this.length),Lt(this,e,!1,52,8)};function ve(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;ve(this,e,n,r,c,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;ve(this,e,n,r,c,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function ni(t,e,n,r,o){ai(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function ri(t,e,n,r,o){ai(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return ni(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return ri(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ve(this,e,n,r,a-1,-a)}let i=0,s=1,c=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&c===0&&this[n+i-1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ve(this,e,n,r,a-1,-a)}let i=r-1,s=1,c=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&c===0&&this[n+i+1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ve(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return ni(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return ri(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function oi(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function ii(t,e,n,r,o){return e=+e,n=n>>>0,o||oi(t,e,n,4,34028234663852886e22,-34028234663852886e22),Jn(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return ii(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return ii(this,e,n,!1,r)};function si(t,e,n,r,o){return e=+e,n=n>>>0,o||oi(t,e,n,8,17976931348623157e292,-17976931348623157e292),Jn(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return si(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return si(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),c=s.length;if(c===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%c]}return this};var pt={};function Qn(t,e,n){pt[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}Qn("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);Qn("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);Qn("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=Ko(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=Ko(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function Ko(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Wa(t,e,n){ht(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&At(e,t.length-(n+1))}function ai(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",c;throw i>3?e===0||e===BigInt(0)?c=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:c=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:c=`>= ${e}${s} and <= ${n}${s}`,new pt.ERR_OUT_OF_RANGE("value",c,t)}Wa(r,o,i)}function ht(t,e){if(typeof t!="number")throw new pt.ERR_INVALID_ARG_TYPE(e,"number",t)}function At(t,e,n){throw Math.floor(t)!==t?(ht(t,n),new pt.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new pt.ERR_BUFFER_OUT_OF_BOUNDS:new pt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var qa=/[^+/0-9A-Za-z-_]/g;function Ka(t){if(t=t.split("=")[0],t=t.trim().replace(qa,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Wn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Qa(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function Ya(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function ci(t){return Zo(Ka(t))}function en(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Xa=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var En={};Ta(En,{ArtMethod:()=>fn,ArtStackVisitor:()=>Ar,DVM_JNI_ENV_OFFSET_SELF:()=>Ai,HandleVector:()=>Ft,VariableSizedHandleScope:()=>Dt,backtrace:()=>Gr,deoptimizeBootImage:()=>Kr,deoptimizeEverything:()=>qr,deoptimizeMethod:()=>Wr,ensureClassInitialized:()=>Sd,getAndroidApiLevel:()=>se,getAndroidVersion:()=>Ut,getApi:()=>Z,getArtApexVersion:()=>Dr,getArtClassSpec:()=>$r,getArtFieldSpec:()=>yn,getArtMethodSpec:()=>Te,getArtThreadFromEnv:()=>bn,getArtThreadSpec:()=>gt,makeArtClassLoaderVisitor:()=>Jr,makeArtClassVisitor:()=>zr,makeMethodMangler:()=>_u,makeObjectVisitorPredicate:()=>Yr,revertGlobalPatches:()=>Hr,translateMethod:()=>mu,withAllArtThreadsSuspended:()=>Br,withRunnableArtThread:()=>Ae});var{pageSize:Yn,pointerSize:ec}=Process,Xn=class{constructor(e){this.sliceSize=e,this.slicesPerPage=Yn/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<Yn){let{free:i}=this,s=i.length,c=o?null:ptr(n-1);for(let a=0;a!==s;a++){let l=i[a],d=r||this._isSliceNear(l,e),f=o||l.and(c).isNull();if(d&&f)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(Yn,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=li(o.sub(e)),c=li(o.sub(r));return s.compare(i)<=0&&c.compare(i)<=0}freeSlice(e){this.free.push(e)}};function li(t){let e=ec===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function er(t){return new Xn(t)}function ge(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var tn={v1_0:805371904,v1_2:805372416},nn={canTagObjects:1},{pointerSize:tc}=Process,nc={exceptions:"propagate"};function ze(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}ze.prototype.deallocate=Mt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});ze.prototype.getLoadedClasses=Mt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);ge("EnvJvmti::getLoadedClasses",r)});ze.prototype.iterateOverInstancesOfClass=Mt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);ge("EnvJvmti::iterateOverInstancesOfClass",i)});ze.prototype.getObjectsWithTags=Mt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);ge("EnvJvmti::getObjectsWithTags",s)});ze.prototype.addCapabilities=Mt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function Mt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*tc).readPointer(),e,n,nc));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function Je(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),c=e(s,o);if(c!==null)return c;r=s.next,o=s}return null}function _e(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function E(t,e){this.handle=t,this.vm=e}var rn=Process.pointerSize,Ke=2,rc=28,oc=34,ic=37,sc=40,ac=43,cc=46,lc=49,dc=52,uc=55,fc=58,pc=61,hc=64,_c=67,mc=70,gc=73,yc=76,bc=79,Ec=82,vc=85,Sc=88,wc=91,Tc=114,Ic=117,Cc=120,xc=123,kc=126,Lc=129,Ac=132,Mc=135,Nc=138,Oc=141,Pc=95,Rc=96,jc=97,Fc=98,Dc=99,Uc=100,$c=101,Vc=102,Bc=103,zc=104,Jc=105,Gc=106,Hc=107,Zc=108,Wc=109,qc=110,Kc=111,Qc=112,Yc=145,Xc=146,el=147,tl=148,nl=149,rl=150,ol=151,il=152,sl=153,al=154,cl=155,ll=156,dl=157,ul=158,fl=159,pl=160,hl=161,_l=162,ml={pointer:oc,uint8:ic,int8:sc,uint16:ac,int16:cc,int32:lc,int64:dc,float:uc,double:fc,void:pc},gl={pointer:hc,uint8:_c,int8:mc,uint16:gc,int16:yc,int32:bc,int64:Ec,float:vc,double:Sc,void:wc},yl={pointer:Tc,uint8:Ic,int8:Cc,uint16:xc,int16:kc,int32:Lc,int64:Ac,float:Mc,double:Nc,void:Oc},bl={pointer:Pc,uint8:Rc,int8:jc,uint16:Fc,int16:Dc,int32:Uc,int64:$c,float:Vc,double:Bc},El={pointer:zc,uint8:Jc,int8:Gc,uint16:Hc,int16:Zc,int32:Wc,int64:qc,float:Kc,double:Qc},vl={pointer:Yc,uint8:Xc,int8:el,uint16:tl,int16:nl,int32:rl,int64:ol,float:il,double:sl},Sl={pointer:al,uint8:cl,int8:ll,uint16:dl,int16:ul,int32:fl,int64:pl,float:hl,double:_l},ui={exceptions:"propagate"},tr=null,fr=[];E.dispose=function(t){fr.forEach(t.deleteGlobalRef,t),fr=[]};function rt(t){return fr.push(t),t}function on(t){return tr===null&&(tr=t.handle.readPointer()),tr}function N(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(on(this).add(t*rn).readPointer(),e,n,ui));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}E.prototype.getVersion=N(4,"int32",["pointer"],function(t){return t(this.handle)});E.prototype.findClass=N(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});E.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,wl(this.vm,e)),o};function wl(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}E.prototype.fromReflectedMethod=N(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.fromReflectedField=N(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.toReflectedMethod=N(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getSuperclass=N(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isAssignableFrom=N(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.toReflectedField=N(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.throw=N(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.exceptionOccurred=N(15,"pointer",["pointer"],function(t){return t(this.handle)});E.prototype.exceptionDescribe=N(16,"void",["pointer"],function(t){t(this.handle)});E.prototype.exceptionClear=N(17,"void",["pointer"],function(t){t(this.handle)});E.prototype.pushLocalFrame=N(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.popLocalFrame=N(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newGlobalRef=N(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.deleteGlobalRef=N(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.deleteLocalRef=N(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});E.prototype.isSameObject=N(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.newLocalRef=N(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.allocObject=N(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectClass=N(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.isInstanceOf=N(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});E.prototype.getMethodId=N(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getFieldId=N(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getIntField=N(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStaticMethodId=N(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticFieldId=N(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});E.prototype.getStaticIntField=N(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});E.prototype.getStringLength=N(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getStringChars=N(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringChars=N(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.newStringUtf=N(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});E.prototype.getStringUtfChars=N(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseStringUtfChars=N(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});E.prototype.getArrayLength=N(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.newObjectArray=N(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.getObjectArrayElement=N(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});E.prototype.setObjectArrayElement=N(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});E.prototype.newBooleanArray=N(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newByteArray=N(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newCharArray=N(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newShortArray=N(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newIntArray=N(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newLongArray=N(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newFloatArray=N(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.newDoubleArray=N(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});E.prototype.getBooleanArrayElements=N(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getByteArrayElements=N(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getCharArrayElements=N(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getShortArrayElements=N(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getIntArrayElements=N(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getLongArrayElements=N(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getFloatArrayElements=N(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.getDoubleArrayElements=N(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});E.prototype.releaseBooleanArrayElements=N(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseByteArrayElements=N(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseCharArrayElements=N(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseShortArrayElements=N(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseIntArrayElements=N(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseLongArrayElements=N(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseFloatArrayElements=N(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.releaseDoubleArrayElements=N(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ke)});E.prototype.getByteArrayRegion=N(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setBooleanArrayRegion=N(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setByteArrayRegion=N(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setCharArrayRegion=N(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setShortArrayRegion=N(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setIntArrayRegion=N(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setLongArrayRegion=N(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setFloatArrayRegion=N(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.setDoubleArrayRegion=N(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});E.prototype.registerNatives=N(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});E.prototype.monitorEnter=N(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.monitorExit=N(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getDirectBufferAddress=N(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});E.prototype.getObjectRefType=N(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var di=new Map;function sn(t,e,n,r){return hr(this,"p",Il,t,e,n,r)}function pr(t,e,n,r){return hr(this,"v",Cl,t,e,n,r)}function Tl(t,e,n,r){return hr(this,"n",xl,t,e,n,r)}function hr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let c=[r,e,o].concat(i).join("|"),a=di.get(c);return a===void 0&&(a=n(t,r,o,i,ui),di.set(c,a)),a}function Il(t,e,n,r,o){return new NativeFunction(on(t).add(e*rn).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function Cl(t,e,n,r,o){return new NativeFunction(on(t).add(e*rn).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function xl(t,e,n,r,o){return new NativeFunction(on(t).add(e*rn).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}E.prototype.constructor=function(t,e){return pr.call(this,rc,"pointer",t,e)};E.prototype.vaMethod=function(t,e,n){let r=ml[t];if(r===void 0)throw new Error("Unsupported type: "+t);return pr.call(this,r,t,e,n)};E.prototype.nonvirtualVaMethod=function(t,e,n){let r=gl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return Tl.call(this,r,t,e,n)};E.prototype.staticVaMethod=function(t,e,n){let r=yl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return pr.call(this,r,t,e,n)};E.prototype.getField=function(t){let e=bl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return sn.call(this,e,t,[])};E.prototype.getStaticField=function(t){let e=vl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return sn.call(this,e,t,[])};E.prototype.setField=function(t){let e=El[t];if(e===void 0)throw new Error("Unsupported type: "+t);return sn.call(this,e,"void",[t])};E.prototype.setStaticField=function(t){let e=Sl[t];if(e===void 0)throw new Error("Unsupported type: "+t);return sn.call(this,e,"void",[t])};var nr=null;E.prototype.javaLangClass=function(){if(nr===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);nr={handle:rt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return nr};var rr=null;E.prototype.javaLangObject=function(){if(rr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);rr={handle:rt(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return rr};var or=null;E.prototype.javaLangReflectConstructor=function(){if(or===null){let t=this.findClass("java/lang/reflect/Constructor");try{or={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return or};var ir=null;E.prototype.javaLangReflectMethod=function(){if(ir===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);ir={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return ir};var sr=null;E.prototype.javaLangReflectField=function(){if(sr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);sr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return sr};var ar=null;E.prototype.javaLangReflectTypeVariable=function(){if(ar===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);ar={handle:rt(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return ar};var cr=null;E.prototype.javaLangReflectWildcardType=function(){if(cr===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);cr={handle:rt(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return cr};var lr=null;E.prototype.javaLangReflectGenericArrayType=function(){if(lr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{lr={handle:rt(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return lr};var dr=null;E.prototype.javaLangReflectParameterizedType=function(){if(dr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);dr={handle:rt(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return dr};var ur=null;E.prototype.javaLangString=function(){if(ur===null){let t=this.findClass("java/lang/String");try{ur={handle:rt(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return ur};E.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};E.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};E.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};E.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};E.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};E.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};E.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var fi=65542,_t=Process.pointerSize,_r=Process.getCurrentThreadId(),ot=new Map,Nt=new Map;function Fe(t){let e=t.vm,n=null,r=null,o=null;function i(){let c=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(c.add(4*_t).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(c.add(5*_t).readPointer(),"int32",["pointer"],a),o=new NativeFunction(c.add(6*_t).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(c){let a=Process.getCurrentThreadId(),l=s(a);if(l!==null)return c(l);let d=this._tryGetEnv(),f=d!==null;f||(d=this.attachCurrentThread(),ot.set(a,!0)),this.link(a,d);try{return c(d)}finally{let p=a===_r;if(p||this.unlink(a),!f&&!p){let u=ot.get(a);ot.delete(a),u&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let c=Memory.alloc(_t);return ge("VM::AttachCurrentThread",n(e,c,NULL)),new E(c.readPointer(),this)},this.detachCurrentThread=function(){ge("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let c=Process.getCurrentThreadId();ot.has(c)&&ot.set(c,!1)},this.getEnv=function(){let c=s(Process.getCurrentThreadId());if(c!==null)return c;let a=Memory.alloc(_t),l=o(e,a,fi);if(l===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return ge("VM::GetEnv",l),new E(a.readPointer(),this)},this.tryGetEnv=function(){let c=s(Process.getCurrentThreadId());return c!==null?c:this._tryGetEnv()},this._tryGetEnv=function(){let c=this.tryGetEnvHandle(fi);return c===null?null:new E(c,this)},this.tryGetEnvHandle=function(c){let a=Memory.alloc(_t);return o(e,a,c)!==0?null:a.readPointer()},this.makeHandleDestructor=function(c){return()=>{this.perform(a=>{a.deleteGlobalRef(c)})}},this.link=function(c,a){let l=Nt.get(c);l===void 0?Nt.set(c,[a,1]):l[1]++},this.unlink=function(c){let a=Nt.get(c);a[1]===1?Nt.delete(c):a[1]--};function s(c){let a=Nt.get(c);return a===void 0?null:a[0]}i.call(this)}Fe.dispose=function(t){ot.get(_r)===!0&&(ot.delete(_r),t.detachCurrentThread())};var kl=4,T=Process.pointerSize,{readU32:Ll,readPointer:Al,writeU32:Ml,writePointer:Nl}=NativePointer.prototype,Ol=1,Pl=8,Rl=16,dn=256,jl=524288,Fl=2097152,Li=1073741824,Dl=524288,Ul=134217728,pi=1048576,$l=2097152,Vl=268435456,Bl=268435456,zl=0,Cr=3,xr=5,Fr=ptr(1).not(),Jl=2147467263,Gl=4294963200,gn=17*T,Hl=18*T,Ai=12,Zl=112,Wl=116,ql=0,gr=56,hi=4,Kl=8,Ql=10,Yl=12,Xl=14,ed=28,td=36,nd=0,rd=1,od=2,id=3,sd=4,ad=5,cd=6,ld=7,_i=2147483648,dd=28,jt=3*T,ud=3*T,fd=1,pd=1,Mi=_e(Td),hd=_e(Fd),Te=_e(Ud),gt=_e($d),_d=_e(Vd),md=_e(Kd),Ut=_e(Gd),Ni=_e(Hd),se=_e(Zd),Dr=_e(Wd),gd=_e(eu),yd=Process.arch==="ia32"?$u:Uu,X={exceptions:"propagate"},Ot={},yr=null,br=null,Oi=null,de=null,Ur=[],un=new Map,Pi=[],Er=null,mi=0,gi=!1,yi=!1,Pt=null,bd=[],vr=null,an=null;function Z(){return yr===null&&(yr=Ed()),yr}function Ed(){let t=Process.enumerateModules().filter(u=>/^lib(art|dvm).so$/.test(u.name)).filter(u=>!/\/system\/fake-libs/.test(u.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(u){let{module:_}=this,h=_.findExportByName(u);return h===null&&(h=_.findSymbolByName(u)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(u){this.artInterpreterToCompiledCodeBridge=u},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],X)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(u){this["art::IndirectReferenceTable::Add"]=new NativeFunction(u,"pointer",["pointer","uint","pointer"],X)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(u){let _;se()>=26?_=yd(u,["pointer","pointer"]):_=new NativeFunction(u,"pointer",["pointer","pointer"],X),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(u){let _=new NativeFunction(u,"void",["pointer"],X);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer"],X);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(u){let _=new NativeFunction(u,"void",["pointer","pointer","pointer","bool","int","pointer"],X);this["art::gc::Heap::GetInstances"]=function(h,m,y,v,x){_(h,m,y,0,v,x)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(u){this["art::StackVisitor::DescribeLocation"]=ln(u,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(u){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Xd(u)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(u){this["art::mirror::Class::GetDescriptor"]=u},_ZN3art6mirror5Class11GetLocationEv:function(u){this["art::mirror::Class::GetLocation"]=ln(u,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(u){this["art::ArtMethod::PrettyMethod"]=ln(u,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(u){this["art::ArtMethod::PrettyMethodNullSafe"]=ln(u,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(u){this["art::mirror::Object::Clone"]=new NativeFunction(u,"pointer",["pointer","pointer"],X)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","pointer"],X);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(u){let _=new NativeFunction(u,"pointer",["pointer","pointer","uint"],X);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(u){let _=new NativeFunction(u,"void",["pointer"],X);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(u){this.isJdwpStarted=()=>!u.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(u){this.isDebuggerActive=()=>!!u.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(u){this.gDvmJni=u},gDvm:function(u){this.gDvm=u}}},{functions:s={},variables:c={},optionals:a=new Set}=i,l=[];for(let[u,_]of Object.entries(s)){let h=o.find(u);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],X):a.has(u)||l.push(u)}for(let[u,_]of Object.entries(c)){let h=o.find(u);h!==null?_.call(o,h):a.has(u)||l.push(u)}if(l.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+l.join(", "));let d=Memory.alloc(T),f=Memory.alloc(kl);if(ge("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,f)),f.readInt()===0)return null;if(o.vm=d.readPointer(),r){let u=se(),_;u>=27?_=33554432:u>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(T).readPointer();o.artRuntime=h;let m=Mi(o),y=m.offset,v=y.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,Dr()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let A=h.add(y.classLinker).readPointer(),R=Dd(h,m).offset,F=A.add(R.quickResolutionTrampoline).readPointer(),P=A.add(R.quickImtConflictTrampoline).readPointer(),O=A.add(R.quickGenericJniTrampoline).readPointer(),I=A.add(R.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:A,quickResolutionTrampoline:F,quickImtConflictTrampoline:P,quickGenericJniTrampoline:O,quickToInterpreterBridgeTrampoline:I};let M=new Fe(o);o.artQuickGenericJniTrampoline=Sr(O,M),o.artQuickToInterpreterBridge=Sr(I,M),o.artQuickResolutionTrampoline=Sr(F,M),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=Ou(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=Pu(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),de=ru(o,M),Du(o);let j=null;Object.defineProperty(o,"jvmti",{get(){return j===null&&(j=[vd(M,this.artRuntime)]),j[0]}})}let p=e.enumerateImports().filter(u=>u.name.indexOf("_Z")===0).reduce((u,_)=>(u[_.name]=_.address,u),{});return o.$new=new NativeFunction(p._Znwm||p._Znwj,"pointer",["ulong"],X),o.$delete=new NativeFunction(p._ZdlPv,"void",["pointer"],X),Oi=r?Or:Pr,o}function vd(t,e){let n=null;return t.perform(()=>{let r=Z().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(T);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let c=tn.v1_2|1073741824,a=t.tryGetEnvHandle(c);if(a===null)return;n=new ze(a,t);let l=Memory.alloc(8);l.writeU64(nn.canTagObjects),n.addCapabilities(l)!==0&&(n=null)}),n}function Sd(t,e){Z().flavor==="art"&&t.getClassName(e)}function wd(t){return{offset:T===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function Td(t){let e=t.vm,n=t.artRuntime,r=T===4?200:384,o=r+100*T,i=se(),s=Ni(),{isApiLevel34OrApexEquivalent:c}=t,a=null;for(let d=r;d!==o;d+=T)if(n.add(d).readPointer().equals(e)){let p,u=null;i>=33||s==="Tiramisu"||c?(p=[d-4*T],u=d-T):i>=30||s==="R"?(p=[d-3*T,d-4*T],u=d-T):i>=29?p=[d-2*T]:i>=27?p=[d-jt-3*T]:p=[d-jt-2*T];for(let _ of p){let h=_-T,m=h-T,y;c?y=m-9*T:i>=24?y=m-8*T:i>=23?y=m-7*T:y=m-4*T;let v={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:u}};if(Ri(n,v)!==null){a=v;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let l=Dr()>=36e7;return a.offset.instrumentation=l?Ad(t):Cd(t),a.offset.jniIdsIndirection=Pd(t),a}var Id={ia32:bi,x64:bi,arm:xd,arm64:kd};function Cd(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Je(e,Id[Process.arch],{limit:30})}function bi(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function xd(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function kd(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var Ld={ia32:Ei,x64:Ei,arm:Md,arm64:Nd};function Ad(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:Je(e,Ld[Process.arch],{limit:30})}function Ei(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function Md(t){return null}function Nd(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var Od={ia32:vi,x64:vi,arm:Rd,arm64:jd};function Pd(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=Je(e,Od[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function vi(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function Rd(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function jd(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function Fd(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${T}-${se()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function Dd(t,e){let n=Ri(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Ri(t,e){if(br!==null)return br;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=T===4?100:200,c=s+100*T,a=se(),l=null;for(let d=s;d!==c;d+=T)if(o.add(d).readPointer().equals(i)){let p;a>=30||Ni()==="R"?p=6:a>=29?p=4:a>=23?p=3:p=5;let u=d+p*T,_;a>=23?_=u-2*T:_=u-3*T,l={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:u-T,quickGenericJniTrampoline:u,quickToInterpreterBridgeTrampoline:u+T}};break}return l!==null&&(br=l),l}function $r(t){let n=null;return t.perform(r=>{let o=yn(t),i=Te(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},c={artArrayLengthSize:T,artArrayEntrySize:i.size,artArrayMax:100},a=(p,u,_)=>{let h=p.add(u).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},l=(p,u,_,h)=>{try{let m=a(p,u,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let v=0;v!==y;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),f=r.newGlobalRef(d);try{let p;Ae(t,r,O=>{p=Z()["art::JavaVMExt::DecodeGlobal"](t,O,f)});let u=Ti(r.getFieldId(f,"name","Ljava/lang/String;")),_=Ti(r.getStaticFieldId(f,"MAX_PRIORITY","I")),h=-1,m=-1;for(let O=0;O!==256;O+=4)h===-1&&l(p,O,_,s)&&(h=O),m===-1&&l(p,O,u,s)&&(m=O);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,v=m,x=-1,A=Zr(r.getMethodId(f,"getName","()Ljava/lang/String;"));for(let O=0;O!==256;O+=4)x===-1&&l(p,O,A,c)&&(x=O);if(x===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let R=-1,P=a(p,x,c.artArrayLengthSize).length;for(let O=x;O!==256;O+=4)if(p.add(O).readU16()===P){R=O;break}if(R===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:x,sfields:y,copiedMethodsOffset:R}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(f)}}),n}function Ud(t){let e=Z(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=Zr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),c=s.base,a=c.add(s.size),l=se(),d=l<=21?8:T,f=Ol|Pl|Rl|dn,p=~(Li|Vl|$l)>>>0,u=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let x=i.add(v);if(u===null){let A=x.readPointer();A.compare(c)>=0&&A.compare(a)<0&&(u=v,h--)}_===null&&(x.readU32()&p)===f&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=u+d;n={size:l<=21?m+32:m+T,offset:{jniCode:u,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=u-d)}),n}function yn(t){let e=se();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function $d(t){let e=se(),n;return t.perform(r=>{let o=bn(r),i=r.handle,s=null,c=null,a=null,l=null,d=null,f=null;for(let p=144;p!==256;p+=T)if(o.add(p).readPointer().equals(i)){c=p-6*T,d=p-4*T,f=p+2*T,e<=22&&(c-=T,s=c-T-9*8-3*4,a=p+6*T,d-=T,f-=T),l=p+9*T,e<=22&&(l+=2*T+4,T===8&&(l+=4)),e>=23&&(l+=T);break}if(l===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:c,throwLocation:a,topHandleScope:l,managedStack:d,self:f}}}),n}function Vd(){return se()>=23?{offset:{topQuickFrame:0,link:T}}:{offset:{topQuickFrame:2*T,link:0}}}var Bd={ia32:Si,x64:Si,arm:zd,arm64:Jd};function Sr(t,e){let n;return e.perform(r=>{let o=bn(r),i=Bd[Process.arch],s=Instruction.parse(t),c=i(s);c!==null?n=o.add(c).readPointer():n=t}),n}function Si(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function zd(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Jd(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function bn(t){return t.handle.add(T).readPointer()}function Gd(){return Vr("ro.build.version.release")}function Hd(){return Vr("ro.build.version.codename")}function Zd(){return parseInt(Vr("ro.build.version.sdk"),10)}function Wd(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let c=i[10];s.includes("@")?n.set(c,s.split("@")[1]):e=c}let r=n.get(e);return r!==void 0?parseInt(r):wi()}catch{return wi()}}function wi(){return se()*1e7}var wr=null,qd=92;function Vr(t){wr===null&&(wr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],X));let e=Memory.alloc(qd);return wr(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ae(t,e,n){let r=md(t,e),o=bn(e).toString();if(Ot[o]=n,r(e.handle),Ot[o]!==void 0)throw delete Ot[o],new Error("Unable to perform state transition; please file a bug")}function Kd(t,e){let n=new NativeCallback(Qd,"void",["pointer"]);return Di(t,e,n)}function Qd(t){let e=t.toString(),n=Ot[e];delete Ot[e],n(t)}function Br(t){let e=Z(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var kr=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function zr(t){return Z()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new kr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var Lr=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function Jr(t){return new Lr(t)}var Yd={"include-inlined-frames":0,"skip-inlined-frames":1},Ar=class{constructor(e,n,r,o=0,i=!0){let s=Z(),c=512,a=3*T,l=Memory.alloc(c+a);s["art::StackVisitor::StackVisitor"](l,e,n,Yd[r],o,i?1:0);let d=l.add(c);l.writePointer(d);let f=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*T).writePointer(f),this.handle=l,this._onVisitFrame=f;let p=l.add(T===4?12:24);this._curShadowFrame=p,this._curQuickFrame=p.add(T),this._curQuickFramePc=p.add(2*T),this._curOatQuickMethodHeader=p.add(3*T),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){Z()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new fn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new _n;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},fn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new _n;return Z()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Xd(t){return function(e){let n=Memory.alloc(12);return gd(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function eu(t){let e=NULL;switch(Process.arch){case"ia32":e=mt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=mt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=mt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=mt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],X)}var tu={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Mr={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function mt(t,e){Er===null&&(Er=Memory.alloc(Process.pageSize));let n=Er.add(mi),r=Process.arch,o=Mr[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),mi+=t,r==="arm"?n.or(1):n}function nu(t,e){ou(e),lu(e)}function ru(t,e){let n=gt(e).offset,r=_d().offset,o=`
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
`,i=8,s=T,c=T,a=T,d=Memory.alloc(i+s+c+a),f=d.add(i),p=f.add(s),u=p.add(c),_=t.find(T===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:f,replacements:p,last_seen_art_method:u,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function ou(t){yi||(yi=!0,iu(t),su(),au(),cu())}function iu(t){let e=Z();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new hn(r);o.activate(t),Pi.push(o)})}function su(){let t=Z(),e=se(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,de.hooks.Interpreter.doCall)}function au(){let t=Z(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=Te(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){de.replacedMethods.synchronize(i,r,o)}})}function cu(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=Z(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:c,artQuickToInterpreterBridge:a}=e,l=Te(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){de.replacedMethods.synchronize(l,c,a)});return}}function lu(t){if(gi)return;if(gi=!0,!uu()){let{getOatQuickMethodHeaderImpl:i}=de;if(i===null)return;try{Interceptor.replace(i,de.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=se(),n=null,r=Z();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,de.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,de.hooks.Gc.runFlip)}var du={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Tr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Tr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Tr}],instrument:pu},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Ir},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Ir},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Ir}],instrument:hu}};function Tr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,c=Instruction.parse(n.next.add(2)),a=ptr(c.operands[0].value),l=c.address.add(c.size),d,f;return c.mnemonic==="beq"?(d=l,f=a):(d=a,f=l),Je(d.or(1),p,{limit:3});function p(u){let{mnemonic:_}=u;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=u.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:f}}:null}}function Ir({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),c=ptr(s.operands[0].value),a=t.add(12),l,d;return s.mnemonic==="b.eq"?(l=a,d=c):(l=c,d=a),Je(l,f,{limit:3});function f(p){if(p.mnemonic!=="ldr")return null;let{base:u,disp:_}=p.operands[1].value;return u===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:c,whenRegularMethod:l,whenRuntimeMethod:d}}:null}}function uu(){if(se()<31)return!1;let t=du[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=fu})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of Z().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:c}of e){let a=Memory.scanSync(r,o,i).map(({address:l,size:d})=>({address:l.sub(s),size:d+s})).filter(l=>{let d=c(l);return d===null?!1:(l.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function fu(){return{}}var pn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function pu({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,c=>{let a=new ThumbWriter(c,{pc:i}),l=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let f=["r0","r1","r2","r3"];a.putPushRegs(f),a.putCallAddressWithArguments(de.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(f);let p=[189,236,16,10];a.putBytes(p),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let u=l.input.address.equals(o.whenRegularMethod);for(a.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne();s<10;){let _=l.readOne();if(_===0){s=10;break}s=_}l.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Ur.push(new pn(t,s,i)),Memory.patchCode(t,s,c=>{let a=new ThumbWriter(c,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function hu({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,c=>{let a=new Arm64Writer(c,{pc:s}),l=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],f=d.length;for(let _=0;_!==f;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(de.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=f-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let p=l.input,u=p.address.equals(i.whenRegularMethod);a.putLabel(u?"regular_method":"runtime_or_replacement_method"),l.writeOne(),a.putBranchAddress(p.next),a.putLabel(u?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Ur.push(new pn(t,e,s)),Memory.patchCode(t,e,c=>{let a=new Arm64Writer(c,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function _u(t){return new Oi(t)}function mu(t){return de.replacedMethods.translate(t)}function Gr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Pt===null&&(Pt=gu(t,r)),Pt.backtrace(r,n)}function gu(t,e){let n=Z(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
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
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:de.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],X),s=new NativeFunction(o._destroy,"void",["pointer"],X),c={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],c),l=new NativeFunction(o._get_frames,"pointer",["pointer"],c),d=Di(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(p,u)=>{let _=i(p,u),h=new Nr(_);return Script.bindWeak(h,f.bind(null,_)),h};function f(p){s(p)}return o.getId=p=>a(p).readUtf8String(),o.getFrames=p=>JSON.parse(l(p).readUtf8String()),o}var Nr=class{constructor(e){this.handle=e}get id(){return Pt.getId(this.handle)}get frames(){return Pt.getFrames(this.handle)}};function Hr(){un.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),un.clear();for(let t of Pi.splice(0))t.deactivate();for(let t of Ur.splice(0))t.revert()}function Zr(t){return ji(t,"art::jni::JniIdManager::DecodeMethodId")}function Ti(t){return ji(t,"art::jni::JniIdManager::DecodeFieldId")}function ji(t,e){let n=Z(),r=Mi(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==zl){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var yu={ia32:bu,x64:Eu,arm:vu,arm64:Su};function bu(t,e,n,r,o){let i=gt(o).offset,s=Te(o).offset,c;return Memory.patchCode(t,128,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),f=[15,174,4,36],p=[15,174,12,36];l.putPushax(),l.putMovRegReg("ebp","esp"),l.putAndRegU32("esp",4294967280),l.putSubRegImm("esp",512),l.putBytes(f),l.putMovRegFsU32Ptr("ebx",i.self),l.putCallAddressWithAlignedArguments(de.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),l.putTestRegReg("eax","eax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("ebp",7*4,"eax"),l.putLabel("restore_registers"),l.putBytes(p),l.putMovRegReg("esp","ebp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("eax",s.quickCode),l.flush()}),c}function Eu(t,e,n,r,o){let i=gt(o).offset,s=Te(o).offset,c;return Memory.patchCode(t,256,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),f=[15,174,4,36],p=[15,174,12,36];l.putPushax(),l.putMovRegReg("rbp","rsp"),l.putAndRegU32("rsp",4294967280),l.putSubRegImm("rsp",512),l.putBytes(f),l.putMovRegGsU32Ptr("rbx",i.self),l.putCallAddressWithAlignedArguments(de.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),l.putTestRegReg("rax","rax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("rbp",8*8,"rax"),l.putLabel("restore_registers"),l.putBytes(p),l.putMovRegReg("rsp","rbp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("rdi",s.quickCode),l.flush()}),c}function vu(t,e,n,r,o){let i=Te(o).offset,s=e.and(Fr),c;return Memory.patchCode(t,128,a=>{let l=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,l),f=[45,237,16,10],p=[189,236,16,10];l.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),l.putBytes(f),l.putSubRegRegImm("sp","sp",8),l.putStrRegRegOffset("r0","sp",0),l.putCallAddressWithArguments(de.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),l.putCmpRegImm("r0",0),l.putBCondLabel("eq","restore_registers"),l.putStrRegRegOffset("r0","sp",0),l.putLabel("restore_registers"),l.putLdrRegRegOffset("r0","sp",0),l.putAddRegRegImm("sp","sp",8),l.putBytes(p),l.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),l.putBCondLabel("ne","invoke_replacement");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putLdrRegAddress("pc",e.add(c)),l.putLabel("invoke_replacement"),l.putLdrRegRegOffset("pc","r0",i.quickCode),l.flush()}),c}function Su(t,e,n,{availableScratchRegs:r},o){let i=Te(o).offset,s;return Memory.patchCode(t,256,c=>{let a=new Arm64Writer(c,{pc:t}),l=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(de.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=l.readOne();while(s<n&&!l.eoi);if(l.writeAll(),!l.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var wu={ia32:Ii,x64:Ii,arm:Tu,arm64:Iu};function Ii(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function Tu(t,e,n){let r=t.and(Fr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function Iu(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var Cu={ia32:5,x64:16,arm:8,arm64:16},hn=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Fr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Mr[Process.arch],o=tu[Process.arch],{quickCodeAddress:i}=this,s=new r(i),c=new o(i,s),a;if(Process.arch==="arm64"){let l=new Set(["x16","x17"]);do{let d=c.readOne(),f=new Set(l),{read:p,written:u}=c.input.regsAccessed;for(let _ of[p,u])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,f.delete(m)}if(f.size===0)break;a=d,l=f}while(a<e&&!c.eoi);n.availableScratchRegs=l}else do a=c.readOne();while(a<e&&!c.eoi);return a>=e}_allocateTrampoline(){an===null&&(an=er(T===4?128:256));let e=Cu[Process.arch],n,r,o=1,i={};if(T===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Jl):Process.arch==="arm64"&&(n=8,s=Gl,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=an.allocateSlice(r,o),i}_destroyTrampoline(){an.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=yu[Process.arch],c=s(r,o,i,n,e);this.overwrittenPrologueLength=c,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,c);let a=wu[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Mr[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function xu(t){let e=Z(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var Or=class{constructor(e){let n=Zr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:c}=i;this.originalMethod=Ci(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Bl)!==0&&ku()){let u=this.originalMethod.jniCode;this.hookedMethodId=u.add(2*T).readPointer(),this.originalMethod=Ci(this.hookedMethodId,o)}let{hookedMethodId:l}=this,d=Au(l,o);this.replacementMethodId=d,cn(d,{jniCode:e,accessFlags:(a&~(Fl|jl|pi)|dn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let f=Li|Ul|pi;(a&dn)===0&&(f|=Dl),cn(l,{accessFlags:(a&~f|s)>>>0},o);let p=this.originalMethod.quickCode;if(c!==null&&p.equals(c)&&cn(l,{quickCode:i.artQuickToInterpreterBridge},o),!xu(p)){let u=new hn(p);u.activate(o),this.interceptor=u}de.replacedMethods.set(l,d),nu(l,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;cn(n,this.originalMethod,e),de.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function ku(){return se()<28}function Ci(t,e){let r=Te(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let c=t.add(s),a=i==="accessFlags"?Ll:Al;return o[i]=a.call(c),o},{})}function cn(t,e,n){let o=Te(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let c=t.add(s);(i==="accessFlags"?Ml:Nl).call(c,e[i])})}var Pr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,gr);let c=r.reduce((p,u)=>p+u.size,0);n&&c++;let a=(s.add(hi).readU32()|dn)>>>0,l=c,d=0,f=c;s.add(hi).writeU32(a),s.add(Ql).writeU16(l),s.add(Yl).writeU16(d),s.add(Xl).writeU16(f),s.add(td).writeU32(Lu(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,gr)}resolveTarget(e,n,r,o){let i=r.handle.add(Ai).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let p=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,p.value),p.unref(r)}let c;n?c=s.add(ql).readPointer():c=s;let a=c.toString(16),l=un.get(a);if(l===void 0){let p=c.add(Wl),u=c.add(Zl),_=p.readPointer(),h=u.readS32(),m=h*T,y=Memory.alloc(2*m);Memory.copy(y,_,m),p.writePointer(y),l={classObject:c,vtablePtr:p,vtableCountPtr:u,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},un.set(a,l)}let d=this.methodId.toString(16),f=l.targetMethods.get(d);if(f===void 0){f=Memory.dup(this.originalMethod,gr);let p=l.shadowVtableCount++;l.shadowVtable.add(p*T).writePointer(f),f.add(Kl).writeU16(p),l.vtableCountPtr.writeS32(l.shadowVtableCount),l.targetMethods.set(d,f)}return f}};function Lu(t){if(Process.arch!=="ia32")return _i;let e=t.add(ed).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return _i;let n;switch(e[0]){case"V":n=nd;break;case"F":n=rd;break;case"D":n=od;break;case"J":n=id;break;case"Z":case"B":n=ld;break;case"C":n=cd;break;case"S":n=ad;break;default:n=sd;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<dd|r}function Au(t,e){let n=Z();if(se()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,Te(e).size)}function Wr(t,e,n){Fi(t,e,xr,n)}function qr(t,e){Fi(t,e,Cr)}function Kr(t,e){let n=Z();if(se()<26)throw new Error("This API is only available on Android >= 8.0");Ae(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function Fi(t,e,n,r){let o=Z();if(se()<24)throw new Error("This API is only available on Android >= 7.0");Ae(t,e,i=>{if(se()<30){if(!o.isJdwpStarted()){let c=Mu(o);bd.push(c)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+T);switch(s.writeU32(n),n){case Cr:break;case xr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let c=o["art::Instrumentation::EnableDeoptimization"];switch(c!==void 0&&(s.add(hd().offset.deoptimizationEnabled).readU8()||c(s)),n){case Cr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case xr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Rr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=xi(),i=xi();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(c){let a=c[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(c){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function Mu(t){let e=new Rr;t["art::Dbg::SetJdwpAllowed"](1);let n=Nu();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function Nu(){let t=se()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+jt+2,c=Memory.alloc(s);return c.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(jt).writeU16(i),c}function xi(){vr===null&&(vr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(vr(fd,pd,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function Ou(t){let e=wd().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],c=0;return function(a,l,d){i(n,l);try{return o(r,c,d)}finally{s(n,l)}}}function Pu(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var Ru={ia32:ki,x64:ki,arm:ju,arm64:Fu};function Di(t,e,n){let r=Z(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(gn).readPointer();let c,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?c=a:c=o.add(Hl).readPointer();let l=Ru[Process.arch];if(l===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,f=gt(t).offset,p=f.exception,u=new Set,_=f.isExceptionReportedToInstrumentation;_!==null&&u.add(_);let h=f.throwLocation;h!==null&&(u.add(h),u.add(h+T),u.add(h+2*T));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,v=>{d=l(v,y,i,c,p,u,n)}),d._code=y,d._callback=n,d}function ki(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let h=l.shift();if(Object.values(c).some(({begin:R,end:F})=>h.compare(R)>=0&&h.compare(F)<0))continue;let y=h.toString(),v={begin:h},x=null,A=!1;do{if(h.equals(r)){A=!0;break}let R=Instruction.parse(h);x=R;let F=c[R.address.toString()];if(F!==void 0){delete c[F.begin.toString()],c[y]=F,F.begin=v.begin,v=null;break}let P=null;switch(R.mnemonic){case"jmp":P=ptr(R.operands[0].value),A=!0;break;case"je":case"jg":case"jle":case"jne":case"js":P=ptr(R.operands[0].value);break;case"ret":A=!0;break}P!==null&&(a.add(P.toString()),l.push(P),l.sort((O,I)=>O.compare(I))),h=R.next}while(!A);v!==null&&(v.end=x.address.add(x.size),c[y]=v)}let d=Object.keys(c).map(h=>c[h]);d.sort((h,m)=>h.begin.compare(m.begin));let f=c[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new X86Writer(t,{pc:e}),u=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,p),v;for(;(v=y.readOne())!==0;){let x=y.input,{mnemonic:A}=x,R=x.address.toString();a.has(R)&&p.putLabel(R);let F=!0;switch(A){case"jmp":p.putJmpNearLabel(Se(x.operands[0])),F=!1;break;case"je":case"jg":case"jle":case"jne":case"js":p.putJccNearLabel(A,Se(x.operands[0]),"no-hint"),F=!1;break;case"mov":{let[P,O]=x.operands;if(P.type==="mem"&&O.type==="imm"){let I=P.value,M=I.disp;if(M===o&&O.value.valueOf()===0){if(_=I.base,p.putPushfx(),p.putPushax(),p.putMovRegReg("xbp","xsp"),T===4)p.putAndRegU32("esp",4294967280);else{let j=_!=="rdi"?"rdi":"rsi";p.putMovRegU64(j,uint64("0xfffffffffffffff0")),p.putAndRegReg("rsp",j)}p.putCallAddressWithAlignedArguments(s,[_]),p.putMovRegReg("xsp","xbp"),p.putPopax(),p.putPopfx(),u=!0,F=!1}else i.has(M)&&I.base===_&&(F=!1)}break}case"call":{let P=x.operands[0];P.type==="mem"&&P.value.disp===gn&&(T===4?(p.putPopReg("eax"),p.putMovRegRegOffsetPtr("eax","eax",4),p.putPushReg("eax")):p.putMovRegRegOffsetPtr("rdi","rdi",8),p.putCallAddressWithArguments(s,[]),u=!0,F=!1);break}}if(F?y.writeAll():y.skipOne(),v===m)break}y.dispose()}),p.dispose(),u||Qr(),new NativeFunction(e,"void",["pointer"],X)}function ju(t,e,n,r,o,i,s){let c={},a=new Set,l=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(c).some(({begin:M,end:j})=>y.compare(M)>=0&&y.compare(j)<0))continue;let x=y.and(l),A=x.toString(),R=y.and(1),F={begin:x},P=null,O=!1,I=0;do{if(y.equals(r)){O=!0;break}let M=Instruction.parse(y),{mnemonic:j}=M;P=M;let D=y.and(l).toString(),B=c[D];if(B!==void 0){delete c[B.begin.toString()],c[A]=B,B.begin=F.begin,F=null;break}let z=I===0,$=null;switch(j){case"b":$=ptr(M.operands[0].value),O=z;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":$=ptr(M.operands[0].value);break;case"cbz":case"cbnz":$=ptr(M.operands[1].value);break;case"pop.w":z&&(O=M.operands.filter(G=>G.value==="pc").length===1);break}switch(j){case"it":I=1;break;case"itt":I=2;break;case"ittt":I=3;break;case"itttt":I=4;break;default:I>0&&I--;break}$!==null&&(a.add($.toString()),d.push($.or(R)),d.sort((G,ie)=>G.compare(ie))),y=M.next}while(!O);F!==null&&(F.end=P.address.add(P.size),c[A]=F)}let f=Object.keys(c).map(y=>c[y]);f.sort((y,v)=>y.begin.compare(v.begin));let p=c[n.and(l).toString()];f.splice(f.indexOf(p),1),f.unshift(p);let u=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return f.forEach(y=>{let v=new ThumbRelocator(y.begin,u),x=y.begin,A=y.end,R=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let P=v.input;x=P.address,R=P.size;let{mnemonic:O}=P,I=x.toString();a.has(I)&&u.putLabel(I);let M=!0;switch(O){case"b":u.putBLabel(Se(P.operands[0])),M=!1;break;case"beq.w":u.putBCondLabelWide("eq",Se(P.operands[0])),M=!1;break;case"bne.w":u.putBCondLabelWide("ne",Se(P.operands[0])),M=!1;break;case"beq":case"bne":case"bgt":u.putBCondLabelWide(O.substr(1),Se(P.operands[0])),M=!1;break;case"cbz":{let j=P.operands;u.putCbzRegLabel(j[0].value,Se(j[1])),M=!1;break}case"cbnz":{let j=P.operands;u.putCbnzRegLabel(j[0].value,Se(j[1])),M=!1;break}case"str":case"str.w":{let j=P.operands[1].value,C=j.disp;if(C===o){h=j.base;let D=h!=="r4"?"r4":"r5",B=["r0","r1","r2","r3",D,"r9","r12","lr"];u.putPushRegs(B),u.putMrsRegReg(D,"apsr-nzcvq"),u.putCallAddressWithArguments(s,[h]),u.putMsrRegReg("apsr-nzcvq",D),u.putPopRegs(B),_=!0,M=!1}else i.has(C)&&j.base===h&&(M=!1);break}case"ldr":{let[j,C]=P.operands;if(C.type==="mem"){let D=C.value;D.base[0]==="r"&&D.disp===gn&&(m=j.value)}break}case"blx":P.operands[0].value===m&&(u.putLdrRegRegOffset("r0","r0",4),u.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,M=!1);break}M?v.writeAll():v.skipOne()}while(!x.add(R).equals(A));v.dispose()}),u.dispose(),_||Qr(),new NativeFunction(e.or(1),"void",["pointer"],X)}function Fu(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let y=l.shift();if(Object.values(c).some(({begin:P,end:O})=>y.compare(P)>=0&&y.compare(O)<0))continue;let x=y.toString(),A={begin:y},R=null,F=!1;do{if(y.equals(r)){F=!0;break}let P;try{P=Instruction.parse(y)}catch(M){if(y.readU32()===0){F=!0;break}else throw M}R=P;let O=c[P.address.toString()];if(O!==void 0){delete c[O.begin.toString()],c[x]=O,O.begin=A.begin,A=null;break}let I=null;switch(P.mnemonic){case"b":I=ptr(P.operands[0].value),F=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":I=ptr(P.operands[0].value);break;case"cbz":case"cbnz":I=ptr(P.operands[1].value);break;case"tbz":case"tbnz":I=ptr(P.operands[2].value);break;case"ret":F=!0;break}I!==null&&(a.add(I.toString()),l.push(I),l.sort((M,j)=>M.compare(j))),y=P.next}while(!F);A!==null&&(A.end=R.address.add(R.size),c[x]=A)}let d=Object.keys(c).map(y=>c[y]);d.sort((y,v)=>y.begin.compare(v.begin));let f=c[n.toString()];d.splice(d.indexOf(f),1),d.unshift(f);let p=new Arm64Writer(t,{pc:e});p.putBLabel("performTransition");let u=e.add(p.offset);p.putPushAllXRegisters(),p.putCallAddressWithArguments(s,["x0"]),p.putPopAllXRegisters(),p.putRet(),p.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let v=y.end.sub(y.begin).toInt32(),x=new Arm64Relocator(y.begin,p),A;for(;(A=x.readOne())!==0;){let R=x.input,{mnemonic:F}=R,P=R.address.toString();a.has(P)&&p.putLabel(P);let O=!0;switch(F){case"b":p.putBLabel(Se(R.operands[0])),O=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":p.putBCondLabel(F.substr(2),Se(R.operands[0])),O=!1;break;case"cbz":{let I=R.operands;p.putCbzRegLabel(I[0].value,Se(I[1])),O=!1;break}case"cbnz":{let I=R.operands;p.putCbnzRegLabel(I[0].value,Se(I[1])),O=!1;break}case"tbz":{let I=R.operands;p.putTbzRegImmLabel(I[0].value,I[1].value.valueOf(),Se(I[2])),O=!1;break}case"tbnz":{let I=R.operands;p.putTbnzRegImmLabel(I[0].value,I[1].value.valueOf(),Se(I[2])),O=!1;break}case"str":{let I=R.operands,M=I[0].value,j=I[1].value,C=j.disp;M==="xzr"&&C===o?(h=j.base,p.putPushRegReg("x0","lr"),p.putMovRegReg("x0",h),p.putBlImm(u),p.putPopRegReg("x0","lr"),_=!0,O=!1):i.has(C)&&j.base===h&&(O=!1);break}case"ldr":{let I=R.operands,M=I[1].value;M.base[0]==="x"&&M.disp===gn&&(m=I[0].value);break}case"blr":R.operands[0].value===m&&(p.putLdrRegRegOffset("x0","x0",8),p.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,O=!1);break}if(O?x.writeAll():x.skipOne(),A===v)break}x.dispose()}),p.dispose(),_||Qr(),new NativeFunction(e,"void",["pointer"],X)}function Qr(){throw new Error("Unable to parse ART internals; please file a bug")}function Du(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,de.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function Se(t){return ptr(t.value).toString()}function Uu(t,e){return new NativeFunction(t,"pointer",e,X)}function $u(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),X);return function(){let r=Memory.alloc(T);return n(r,...arguments),r.readPointer()}}function ln(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=mt(64,s=>{let c=1+e.length,a=c*4;s.putSubRegImm("esp",a);for(let l=0;l!==c;l++){let d=l*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=mt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((c,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),X),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),X);return r.impl=t,r}}}var _n=class{constructor(){this.handle=Memory.alloc(jt)}dispose(){let[e,n]=this._getData();n||Z().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*T).readPointer(),n]}},jr=class{$delete(){this.dispose(),Z().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(T),this._storage=e.add(2*T),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){Z().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},Ft=class t extends jr{static $new(){let e=new t(Z().$new(ud));return e.init(),e}constructor(e){super(e,T)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(T);return e}},Vu=0,Ui=T,$i=Ui+4,Bu=-1,mn=class t{$delete(){this.dispose(),Z().$delete(this)}constructor(e){this.handle=e,this._link=e.add(Vu),this._numberOfReferences=e.add(Ui)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},Vi=Hu($i),Bi=Vi+T,zu=Bi+T,Dt=class t extends mn{static $new(e,n){let r=new t(Z().$new(zu));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(Vi),this._currentScope=e.add(Bi);let o=(64-T-4-4)/4;this._scopeLayout=Rt.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(gt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Bu),this.self=e,this.currentScope=Rt.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Rt(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Rt=class t extends mn{static $new(e){let n=new t(Z().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=$i,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Ju={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,c=s+4,a=c+4;return Memory.patchCode(r,a,function(l){i.forEach((d,f)=>{l.add(f*2).writeU16(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,c=s+4,a=c+8;return Memory.patchCode(r,a,function(l){i.forEach((d,f)=>{l.add(f*4).writeU32(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r}};function Yr(t,e){return(Ju[Process.arch]||Gu)(t,e)}function Gu(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Hu(t){let e=t%T;return e!==0?t+T-e:t}var Zu=4,{pointerSize:H}=Process,Wu=256,qu=65536,Ku=131072,Qu=33554432,Yu=67108864,Xu=134217728,it={exceptions:"propagate"},Hi=_e(pf),ef=_e(_f),tf=_e(df),Xr=null,eo=!1,vn=new Map,$t=new Map;function De(){return Xr===null&&(Xr=nf()),Xr}function nf(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let l=new NativeFunction(a,"void",["pointer"],it);this["Method::clear_code"]=function(d){l(d)}},_ZN6Method10clear_codeEb:function(a){let l=new NativeFunction(a,"void",["pointer","int"],it),d=0;this["Method::clear_code"]=function(f){l(f,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer"],it);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){l(d,p)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer","pointer"],it);this["ConstantPoolCache::adjust_method_entries"]=function(d,f,p){l(d,f,p)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],it)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let l=a.module,d=a.functions||{},f=a.variables||{},p=new Set(a.optionals||[]),u=l.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=l.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},u);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],it)}else p.has(h)||o.push(h)}),Object.keys(f).forEach(function(h){let m=_[h];m!==void 0?f[h].call(n,m.address):p.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(H),s=Memory.alloc(Zu);if(ge("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let c=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[l,d,f]]of Object.entries(c)){let p=Module.findGlobalExportByName(l);if(p===null&&(p=DebugSymbol.fromName(l).address,p.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${l}'`);n[a]=new NativeFunction(p,d,f,it)}return n.jvmti=rf(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=sf(n)),n}function rf(t){let e=new Fe(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(tn.v1_0);if(r===null)throw new Error("JVMTI not available");n=new ze(r,e);let o=Memory.alloc(8);o.writeU64(nn.canTagObjects);let i=n.addCapabilities(o);ge("getEnvJvmti::AddCapabilities",i)}),n}var of={x64:af};function sf(t){let e=null,n=of[Process.arch];if(n!==void 0){let o=new Fe(t).perform(i=>i.handle.readPointer().add(6*H).readPointer());e=Je(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function af(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function Zi(t,e){}var to=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,c=$t.get(s);c!==void 0&&($t.delete(s),this.method=c.method,this.originalMethod=c.originalMethod,this.newMethod=c.newMethod,this.resolved=c.resolved),this.impl=e,vn.set(s,this),zi(o)}revert(e){let{key:n}=this;vn.delete(n),$t.set(n,this),zi(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:c}=this;if(i!==null)return i;if(s===null)return c;s.oldMethod.vtableIndexPtr.writeS32(-2);let l=Memory.alloc(H);return l.writePointer(this.method),this.resolved=l,l}};function zi(t){eo||(eo=!0,Script.nextTick(cf,t))}function cf(t){let e=new Map(vn),n=new Map($t);vn.clear(),$t.clear(),eo=!1,t.perform(r=>{let o=De(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;Wi(()=>{e.forEach(c=>{let{method:a,originalMethod:l,impl:d,methodId:f,newMethod:p}=c;l===null?(c.originalMethod=Ki(a),c.newMethod=uf(a,d,i),Ji(c.newMethod,f,i)):o["Method::set_native_function"](p.method,d,0)}),n.forEach(c=>{let{originalMethod:a,methodId:l,newMethod:d}=c;if(a!==null){ff(a);let f=a.oldMethod;f.oldMethod=d,Ji(f,l,i),s=!0}})}),s&&lf(r.handle)})}function lf(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:c}=De();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),l=a+2;for(;l>a;)e.writeS32(1),c(t,NULL,50),i()||Wi(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function Wi(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:c,epilogueOffset:a}=tf(),l=Memory.dup(o,i),d=Memory.alloc(H*25);d.writePointer(l);let f=new NativeCallback(t,"void",["pointer"]);l.add(s).writePointer(f);let p=null;e!==void 0&&(p=new NativeCallback(e,"int",["pointer"]),l.add(c).writePointer(p));let u=null;n!==void 0&&(u=new NativeCallback(n,"void",["pointer"]),l.add(a).writePointer(u)),r(d)}function df(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:c,"VMThread::execute":a}=De(),l=t.add(2*H),d=15*H,f=Memory.dup(l,d),p=new NativeCallback(()=>{},"void",["pointer"]),u,_,h;for(let m=0;m!==d;m+=H){let y=f.add(m),v=y.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||c!==void 0&&v.equals(c)?y.writePointer(p):v.equals(e)?u=m:v.equals(n)?(_=m,y.writePointer(i)):v.equals(r)&&(h=m,y.writePointer(p))}return{execute:a,emptyCallback:p,vtable:f,vtableSize:d,doItOffset:u,prologueOffset:_,epilogueOffset:h}}function qi(t){return new to(t)}function Ji(t,e,n){let{method:r,oldMethod:o}=t,i=De();t.methodsArray.add(t.methodIndex*H).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*H).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|qu|Ku)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let c=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];c!==void 0?(c(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let l=Memory.alloc(1);l.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,l);let d=Memory.alloc(3*H),f=Memory.alloc(H);f.writePointer(i.doKlass),d.writePointer(f),d.add(H).writePointer(n),d.add(2*H).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let p=i["ResolvedMethodTable::adjust_method_entries"];if(p!==void 0)p(l);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,l)}}let u=i["ClassLoaderDataGraph::clean_deallocate_lists"];u!==void 0&&u(0)}function uf(t,e,n){let r=De(),o=Ki(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Wu|Qu|Yu|Xu)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*H);s.writePointer(o.method),s.add(H).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function Ki(t){let e=Hi(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*H,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=Gi(i,o,r),c=Gi(t,n,r);return s.oldMethod=c,s}function Gi(t,e,n){let r=De(),o=Hi(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),c=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),l=a.readU32(),d=o.getAdapterPointer(t,e),f=t.add(o.method.i2iEntryOffset),p=t.add(o.method.signatureHandlerOffset),u=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=u.add(o.constantPool.instanceKlassOffset).readPointer(),m=u.add(o.constantPool.cacheOffset).readPointer(),y=ef(),v=h.add(y.methodsOffset).readPointer(),x=v.readS32(),A=v.add(H),R=e.add(o.constMethod.methodIdnumOffset).readU16(),F=t.add(o.method.vtableIndexOffset),P=F.readS32(),O=h.add(y.vtableOffset),I=h.add(y.oopMapCacheOffset).readPointer(),M=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:c,stackmapPtr:_,instanceKlass:h,methodsArray:A,methodsCount:x,methodIndex:R,vtableIndex:P,vtableIndexPtr:F,vtable:O,accessFlags:l,accessFlagsPtr:a,adapter:d,i2iEntry:f,signatureHandler:p,memberNames:M,cache:m,oopMapCache:I}}function ff(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function pf(){let t=De(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*H,i=H,s=2*H,c=3*H,a=4*H,l=n==="method:early"?H:0,d=a+l,f=d+4,p=f+4+8,u=p+H,_=l!==0?a:u,h=o-2*H,m=o-H,y=8,v=y+H,x=v+H,A=n==="const-method"?H:0,R=x+A,F=R+14,P=2*H,O=3*H;return{getAdapterPointer:A!==0?function(M,j){return j.add(x)}:function(M,j){return M.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:c,accessFlagsOffset:d,vtableIndexOffset:f,i2iEntryOffset:p,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:v,sizeOffset:R,methodIdnumOffset:F},constantPool:{cacheOffset:P,instanceKlassOffset:O}}}var hf={x64:mf};function _f(){let{version:t,createNewDefaultVtableIndices:e}=De(),n=hf[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=Je(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*H,s=r-17*H,c=r-o*H;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:c}}function mf(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var Qi=Z;try{Ut()}catch{Qi=De}var Vt=Qi;var gf=`#include <json-glib/json-glib.h>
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
`,yf=/(.+)!([^/]+)\/?([isu]+)?/,Me=null,Xi=null,st=class t{static build(e,n){return Yi(n),Xi(e,n,r=>new t(Me.new(e,r,n)))}static enumerateMethods(e,n,r){Yi(r);let o=e.match(yf);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),c=!1,a=!1,l=!1,d=o[3];d!==void 0&&(c=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,l=d.indexOf("u")!==-1);let f;if(n.jvmti!==null){let p=Me.enumerateMethodsJvm(i,s,yt(c),yt(a),yt(l),r);try{f=JSON.parse(p.readUtf8String()).map(u=>{let _=ptr(u.loader);return u.loader=_.isNull()?null:_,u})}finally{Me.dealloc(p)}}else Ae(r.vm,r,p=>{let u=Me.enumerateMethodsArt(i,s,yt(c),yt(a),yt(l));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;f=JSON.parse(u.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,p,ptr(y)):null,m})}finally{Me.dealloc(u)}});return f}constructor(e){this.handle=e}has(e){return Me.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Me.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Me.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Me.dealloc(e)}}};function Yi(t){Me===null&&(Me=bf(t),Xi=Ef(Me,t.vm))}function bf(t){let e=Vt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,c=10*4+5*r,a=o+i+s+c,d=Memory.alloc(a),f=d.add(o),p=f.add(i),{getDeclaredMethods:u,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=p;[n!==null?n:NULL,u,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(P=>{y=y.writePointer(P).add(r)});let v=p.add(s),{vm:x}=t;if(e.flavor==="art"){let P;if(n!==null)P=[0,0,0,0];else{let j=$r(x).offset;P=[j.ifields,j.methods,j.sfields,j.copiedMethodsOffset]}let O=Te(x),I=yn(x),M=v;[1,...P,O.size,O.offset.accessFlags,I.size,I.offset.accessFlags,4294967295].forEach(j=>{M=M.writeUInt(j).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((j,C)=>{j===void 0&&(j=NULL),M=M.writePointer(j).add(r)})}let A=new CModule(gf,{lock:d,models:f,java_api:p,art_api:v}),R={exceptions:"propagate"},F={exceptions:"propagate",scheduling:"exclusive"};return{handle:A,new:new NativeFunction(A.model_new,"pointer",["pointer","pointer","pointer"],R),has:new NativeFunction(A.model_has,"bool",["pointer","pointer"],F),find:new NativeFunction(A.model_find,"pointer",["pointer","pointer"],F),list:new NativeFunction(A.model_list,"pointer",["pointer"],F),enumerateMethodsArt:new NativeFunction(A.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],R),enumerateMethodsJvm:new NativeFunction(A.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],R),dealloc:new NativeFunction(A.dealloc,"void",["pointer"],F)}}function Ef(t,e){let n=Vt();if(n.flavor!=="art")return vf;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let c;return Ae(e,i,a=>{let l=r(e,a,o);c=s(l)}),c}}function vf(t,e,n){return n(NULL)}function yt(t){return t?1:0}var Bt=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,c=o.get(s);o.delete(s),this.destroy(c,r)}o.set(e,n)}};var zt=1,oo=256,es=65536,Sf=305419896,ts=32,ns=12,rs=8,os=8,is=4,ss=4,as=12,wf=0,Tf=1,If=2,Cf=3,xf=4,kf=5,Lf=6,Af=4096,Mf=4097,Nf=4099,Of=8192,Pf=8193,Rf=8194,jf=8195,Ff=8196,Df=8198,Uf=24,$f=28,Vf=2,Bf=24,cs=g.from([3,0,7,14,0]),no="Ldalvik/annotation/Throws;",zf=g.from([0]);function Jf(t){let e=new io,n=Object.assign({},t);return e.addClass(n),e.build()}var io=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Zf(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:c,annotationDirectories:a,annotationSets:l,throwsAnnotations:d,types:f,strings:p}=e,u=0,_=0,h=8,m=12,y=20,v=112;u+=v;let x=u,A=p.length*ss;u+=A;let R=u,F=f.length*is;u+=F;let P=u,O=s.length*ns;u+=O;let I=u,M=o.length*rs;u+=M;let j=u,C=i.length*os;u+=C;let D=u,B=n.length*ts;u+=B;let z=u,$=l.map(L=>{let U=u;return L.offset=U,u+=4+L.items.length*4,U}),G=n.reduce((L,U)=>(U.classData.constructorMethods.forEach(K=>{let[,Y,Q]=K;(Y&oo)===0&&Q>=0&&(K.push(u),L.push({offset:u,superConstructor:Q}),u+=Bf)}),L),[]);a.forEach(L=>{L.offset=u,u+=16+L.methods.length*8});let ie=r.map(L=>{u=ro(u,4);let U=u;return L.offset=U,u+=4+2*L.types.length,U}),ae=c.map(L=>{u=ro(u,4);let U=u;return L.offset=U,u+=4+2*L.types.length,U}),pe=[],ne=p.map(L=>{let U=u,J=g.from(Ie(L.length)),K=g.from(L,"utf8"),Y=g.concat([J,K,zf]);return pe.push(Y),u+=Y.length,U}),ue=G.map(L=>{let U=u;return u+=cs.length,U}),re=d.map(L=>{let U=Hf(L);return L.offset=u,u+=U.length,U}),ce=n.map((L,U)=>{L.classData.offset=u;let J=Gf(L);return u+=J.length,J}),Re=0,xt=0;u=ro(u,4);let q=u,we=r.length+c.length,Ve=4+(o.length>0?1:0)+2+l.length+G.length+a.length+(we>0?1:0)+1+ue.length+d.length+n.length+1,tt=4+Ve*as;u+=tt;let qe=u-z,ft=u,k=g.alloc(ft);k.write(`dex
035`),k.writeUInt32LE(ft,32),k.writeUInt32LE(v,36),k.writeUInt32LE(Sf,40),k.writeUInt32LE(Re,44),k.writeUInt32LE(xt,48),k.writeUInt32LE(q,52),k.writeUInt32LE(p.length,56),k.writeUInt32LE(x,60),k.writeUInt32LE(f.length,64),k.writeUInt32LE(R,68),k.writeUInt32LE(s.length,72),k.writeUInt32LE(P,76),k.writeUInt32LE(o.length,80),k.writeUInt32LE(o.length>0?I:0,84),k.writeUInt32LE(i.length,88),k.writeUInt32LE(j,92),k.writeUInt32LE(n.length,96),k.writeUInt32LE(D,100),k.writeUInt32LE(qe,104),k.writeUInt32LE(z,108),ne.forEach((L,U)=>{k.writeUInt32LE(L,x+U*ss)}),f.forEach((L,U)=>{k.writeUInt32LE(L,R+U*is)}),s.forEach((L,U)=>{let[J,K,Y]=L,Q=P+U*ns;k.writeUInt32LE(J,Q),k.writeUInt32LE(K,Q+4),k.writeUInt32LE(Y!==null?Y.offset:0,Q+8)}),o.forEach((L,U)=>{let[J,K,Y]=L,Q=I+U*rs;k.writeUInt16LE(J,Q),k.writeUInt16LE(K,Q+2),k.writeUInt32LE(Y,Q+4)}),i.forEach((L,U)=>{let[J,K,Y]=L,Q=j+U*os;k.writeUInt16LE(J,Q),k.writeUInt16LE(K,Q+2),k.writeUInt32LE(Y,Q+4)}),n.forEach((L,U)=>{let{interfaces:J,annotationsDirectory:K}=L,Y=J!==null?J.offset:0,Q=K!==null?K.offset:0,kt=0,ke=D+U*ts;k.writeUInt32LE(L.index,ke),k.writeUInt32LE(L.accessFlags,ke+4),k.writeUInt32LE(L.superClassIndex,ke+8),k.writeUInt32LE(Y,ke+12),k.writeUInt32LE(L.sourceFileIndex,ke+16),k.writeUInt32LE(Q,ke+20),k.writeUInt32LE(L.classData.offset,ke+24),k.writeUInt32LE(kt,ke+28)}),l.forEach((L,U)=>{let{items:J}=L,K=$[U];k.writeUInt32LE(J.length,K),J.forEach((Y,Q)=>{k.writeUInt32LE(Y.offset,K+4+Q*4)})}),G.forEach((L,U)=>{let{offset:J,superConstructor:K}=L,Y=1,Q=1,kt=1,ke=0,Xt=4;k.writeUInt16LE(Y,J),k.writeUInt16LE(Q,J+2),k.writeUInt16LE(kt,J+4),k.writeUInt16LE(ke,J+6),k.writeUInt32LE(ue[U],J+8),k.writeUInt32LE(Xt,J+12),k.writeUInt16LE(4208,J+16),k.writeUInt16LE(K,J+18),k.writeUInt16LE(0,J+20),k.writeUInt16LE(14,J+22)}),a.forEach(L=>{let U=L.offset,J=0,K=0,Y=L.methods.length,Q=0;k.writeUInt32LE(J,U),k.writeUInt32LE(K,U+4),k.writeUInt32LE(Y,U+8),k.writeUInt32LE(Q,U+12),L.methods.forEach((kt,ke)=>{let Xt=U+16+ke*8,[va,Sa]=kt;k.writeUInt32LE(va,Xt),k.writeUInt32LE(Sa.offset,Xt+4)})}),r.forEach((L,U)=>{let J=ie[U];k.writeUInt32LE(L.types.length,J),L.types.forEach((K,Y)=>{k.writeUInt16LE(K,J+4+Y*2)})}),c.forEach((L,U)=>{let J=ae[U];k.writeUInt32LE(L.types.length,J),L.types.forEach((K,Y)=>{k.writeUInt16LE(K,J+4+Y*2)})}),pe.forEach((L,U)=>{L.copy(k,ne[U])}),ue.forEach(L=>{cs.copy(k,L)}),re.forEach((L,U)=>{L.copy(k,d[U].offset)}),ce.forEach((L,U)=>{L.copy(k,n[U].classData.offset)}),k.writeUInt32LE(Ve,q);let he=[[wf,1,_],[Tf,p.length,x],[If,f.length,R],[Cf,s.length,P]];o.length>0&&he.push([xf,o.length,I]),he.push([kf,i.length,j]),he.push([Lf,n.length,D]),l.forEach((L,U)=>{he.push([Nf,L.items.length,$[U]])}),G.forEach(L=>{he.push([Pf,1,L.offset])}),a.forEach(L=>{he.push([Df,1,L.offset])}),we>0&&he.push([Mf,we,ie.concat(ae)[0]]),he.push([Rf,p.length,ne[0]]),ue.forEach(L=>{he.push([jf,1,L])}),d.forEach(L=>{he.push([Ff,1,L.offset])}),n.forEach(L=>{he.push([Of,1,L.classData.offset])}),he.push([Af,1,q]),he.forEach((L,U)=>{let[J,K,Y]=L,Q=q+4+U*as;k.writeUInt16LE(J,Q),k.writeUInt32LE(K,Q+4),k.writeUInt32LE(Y,Q+8)});let Ho=new Checksum("sha1");return Ho.update(k.slice(m+y)),g.from(Ho.getDigest()).copy(k,m),k.writeUInt32LE(Xf(k,m),h),k}};function Gf(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Ie(e.length)).concat(Ie(n.length)).concat(Ie(r.length)).concat(e.reduce((i,[s,c])=>i.concat(Ie(s)).concat(Ie(c)),[])).concat(n.reduce((i,[s,c,,a])=>i.concat(Ie(s)).concat(Ie(c)).concat(Ie(a||0)),[])).concat(r.reduce((i,[s,c])=>i.concat(Ie(s)).concat(Ie(c)).concat([0]),[])))}function Hf(t){let{thrownTypes:e}=t;return g.from([Vf].concat(Ie(t.type)).concat([1]).concat(Ie(t.value)).concat([$f,e.length]).concat(e.reduce((n,r)=>(n.push(Uf,r),n),[])))}function Zf(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},c=new Set,a=new Set;t.forEach(C=>{let{name:D,superClass:B,sourceFileName:z}=C;e.add("this"),e.add(D),n.add(D),e.add(B),n.add(B),e.add(z),C.interfaces.forEach($=>{e.add($),n.add($)}),C.fields.forEach($=>{let[G,ie]=$;e.add(G),e.add(ie),n.add(ie),o.push([C.name,ie,G])}),C.methods.some(([$])=>$==="<init>")||(C.methods.unshift(["<init>","V",[]]),c.add(D)),C.methods.forEach($=>{let[G,ie,ae,pe=[],ne]=$;e.add(G);let ue=l(ie,ae),re=null;if(pe.length>0){let ce=pe.slice();ce.sort(),re=ce.join("|");let Re=s[re];Re===void 0&&(Re={id:re,types:ce},s[re]=Re),e.add(no),n.add(no),pe.forEach(xt=>{e.add(xt),n.add(xt)}),e.add("value")}if(i.push([C.name,ue,G,re,ne]),G==="<init>"){a.add(D+"|"+ue);let ce=B+"|"+ue;c.has(D)&&!a.has(ce)&&(i.push([B,ue,G,null,0]),a.add(ce))}})});function l(C,D){let B=[C].concat(D),z=B.join("|");if(r[z]!==void 0)return z;e.add(C),n.add(C),D.forEach(G=>{e.add(G),n.add(G)});let $=B.map(Yf).join("");return e.add($),r[z]=[z,$,C,D],z}let d=Array.from(e);d.sort();let f=d.reduce((C,D,B)=>(C[D]=B,C),{}),p=Array.from(n).map(C=>f[C]);p.sort(ls);let u=p.reduce((C,D,B)=>(C[d[D]]=B,C),{}),_=Object.keys(r).map(C=>r[C]);_.sort(qf);let h={},m=_.map(C=>{let[,D,B,z]=C,$;if(z.length>0){let G=z.join("|");$=h[G],$===void 0&&($={types:z.map(ie=>u[ie]),offset:-1},h[G]=$)}else $=null;return[f[D],u[B],$]}),y=_.reduce((C,D,B)=>{let[z]=D;return C[z]=B,C},{}),v=Object.keys(h).map(C=>h[C]),x=o.map(C=>{let[D,B,z]=C;return[u[D],u[B],f[z]]});x.sort(Kf);let A=i.map(C=>{let[D,B,z,$,G]=C;return[u[D],y[B],f[z],$,G]});A.sort(Qf);let R=Object.keys(s).map(C=>s[C]).map(C=>({id:C.id,type:u[no],value:f.value,thrownTypes:C.types.map(D=>u[D]),offset:-1})),F=R.map(C=>({id:C.id,items:[C],offset:-1})),P=F.reduce((C,D,B)=>(C[D.id]=B,C),{}),O={},I=[],M=t.map(C=>{let D=u[C.name],B=zt,z=u[C.superClass],$,G=C.interfaces.map(q=>u[q]);if(G.length>0){G.sort(ls);let q=G.join("|");$=O[q],$===void 0&&($={types:G,offset:-1},O[q]=$)}else $=null;let ie=f[C.sourceFileName],ae=A.reduce((q,we,Ve)=>{let[tt,qe,ft,k,he]=we;return tt===D&&q.push([Ve,ft,k,qe,he]),q},[]),pe=null,ne=ae.filter(([,,q])=>q!==null).map(([q,,we])=>[q,F[P[we]]]);ne.length>0&&(pe={methods:ne,offset:-1},I.push(pe));let ue=x.reduce((q,we,Ve)=>{let[tt]=we;return tt===D&&q.push([Ve>0?1:0,zt]),q},[]),re=f["<init>"],ce=ae.filter(([,q])=>q===re).map(([q,,,we])=>{if(c.has(C.name)){let Ve=-1,tt=A.length;for(let qe=0;qe!==tt;qe++){let[ft,k,he]=A[qe];if(ft===z&&he===re&&k===we){Ve=qe;break}}return[q,zt|es,Ve]}else return[q,zt|es|oo,-1]}),Re=Wf(ae.filter(([,q])=>q!==re).map(([q,,,,we])=>[q,we|zt|oo]));return{index:D,accessFlags:B,superClassIndex:z,interfaces:$,sourceFileIndex:ie,annotationsDirectory:pe,classData:{instanceFields:ue,constructorMethods:ce,virtualMethods:Re,offset:-1}}}),j=Object.keys(O).map(C=>O[C]);return{classes:M,interfaces:j,fields:x,methods:A,protos:m,parameters:v,annotationDirectories:I,annotationSets:F,throwsAnnotations:R,types:p,strings:d}}function Wf(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function ls(t,e){return t-e}function qf(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),c=i.join("|");return s<c?-1:s>c?1:0}function Kf(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Qf(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Yf(t){let e=t[0];return e==="L"||e==="["?"L":t}function Ie(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function ro(t,e){let n=t%e;return n===0?t:t+e-n}function Xf(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var ds=Jf;var ep=1,so=null,us=null;function fs(t){so=t}function ao(t,e,n){let r=bt(t);return r===null&&(t.indexOf("[")===0?r=co(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=np(t,e,n))),Object.assign({className:t},r)}var ps={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ne,toJni:Ne,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ne,toJni:Ne,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ne,toJni:Ne,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ne,toJni:Ne,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ne,toJni:Ne,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},tp=new Set(Object.values(ps).map(t=>t.name));function bt(t){let e=ps[t];return e!==void 0?e:null}function np(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=rp(n):o=op(t,e,n),r[t]=o),o}function rp(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function op(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function c(l){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,l)}function a(){if(i===null){let l=s();i=n.use("java.lang.String").class.isAssignableFrom(l)}return i}return{name:at(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(l){return l===null?!0:l===void 0?!1:l.$h instanceof NativePointer?c(l):typeof l=="string"&&a()},fromJni(l,d,f){return l.isNull()?null:a()&&e?d.stringFromJni(l):n.cast(l,n.use(t),f)},toJni(l,d){return l===null?NULL:typeof l=="string"?d.newStringUtf(l):l.$h},toString(){return this.name}}}var ip=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=sp("["+e,n),t),{});function sp(t,e){let n=E.prototype,r=up(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return dp(i,e)},fromJni(i,s,c){return cp(i,o,s,c)},toJni(i,s){return lp(i,o,s)}}}function co(t,e,n){let r=ip[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=ao(o,e,n),s=0,c=o.length;for(;s!==c&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");tp.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let l="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(f){return i.isCompatible(f)})},fromJni(d,f,p){if(d.isNull())return null;let u=[],_=f.getArrayLength(d);for(let h=0;h!==_;h++){let m=f.getObjectArrayElement(d,h);try{u.push(i.fromJni(m,f))}finally{f.deleteLocalRef(m)}}try{u.$w=n.cast(d,n.use(l),p)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),u.$w=n.cast(d,n.use(l),p)}return u.$dispose=ap,u},toJni(d,f){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let p=d.$w;if(p!==void 0)return p.$h;let u=d.length,h=n.use(o).$borrowClassHandle(f);try{let m=f.newObjectArray(u,h.value,NULL);f.throwIfExceptionPending();for(let y=0;y!==u;y++){let v=i.toJni(d[y],f);try{f.setObjectArrayElement(m,y,v)}finally{i.type==="pointer"&&f.getObjectRefType(v)===ep&&f.deleteLocalRef(v)}f.throwIfExceptionPending()}return m}finally{h.unref(f)}}}}function ap(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function cp(t,e,n,r){if(t.isNull())return null;let o=bt(e.typeName),i=n.getArrayLength(t);return new Sn(t,e,o,i,n,r)}function lp(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=bt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let c=i.byteSize,a=i.write,l=i.toJni,d=Memory.alloc(o*i.byteSize);for(let f=0;f!==o;f++)a(d.add(f*c),l(t[f]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function dp(t,e){if(t===null)return!0;if(t instanceof Sn)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=bt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function Sn(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,us)}us={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(Sn.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new Sn(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=so.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=so.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let c=0;c!==t;c++){let a=r(o(i.add(c*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function at(t){return"L"+t.replace(/\./g,"/")+";"}function up(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ne(t){return t}var fp=4,{ensureClassInitialized:hs,makeMethodMangler:Es}=En,pp=8,fo=1,Gt=2,Ge=3,lo=1,po=2,wn=1,vs=2,_s=Symbol("PENDING_USE"),ms="/data/local/tmp",{getCurrentThreadId:In,pointerSize:Jt}=Process,ye={state:"empty",factories:[],loaders:null,Integer:null},W=null,ee=null,Ss=null,ws=null,Ts=null,Is=null,Cs=null,gs=null,uo=null,vt=new Map,Qe=class t{static _initialize(e,n){W=e,ee=n,Ss=n.flavor==="art",n.flavor==="jvm"&&(hs=Zi,Es=qi)}static _disposeAll(e){ye.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=Op(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,mo(i,e),i}constructor(){this.cacheDir=ms,this.codeCacheDir=ms+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new Bt(10,_p),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],ye.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Hr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&ye.state==="ready"&&this===ye.factories[0]&&mo(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=W.getEnv(),{_loader:s}=this,c=s!==null?gp(e,s,i):mp(e);o=this._make(e,c,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===_s;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=_s),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=hp(),i=Object.create(yo.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let c=s.$borrowClassHandle(r);try{let a=c.value;hs(r,a),i.$l=st.build(a,r)}finally{c.unref(r)}return s}retain(e){let n=W.getEnv();return e.$clone(n)}cast(e,n,r){let o=W.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let c=n.$C;return new c(i,wn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,wn,r,!1);return i.$r=Script.bindWeak(i,W.makeHandleDestructor(e)),i}array(e,n){let r=W.getEnv(),o=bt(e);o!==null&&(e=o.name);let i=co("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=W.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),c=e.name,a=e.implements||[],l=e.superClass||this.use("java.lang.Object"),d=[],f=[],p={name:at(c),sourceFileName:Rp(c),superClass:at(l.$n),interfaces:a.map(I=>at(I.$n)),fields:d,methods:f},u=a.slice();a.forEach(I=>{Array.prototype.slice.call(I.class.getInterfaces()).forEach(M=>{let j=this.cast(M,o).getCanonicalName();u.push(this.use(j))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(I=>{let M=this._getType(_[I]);d.push([I,M.name])});let h={},m={};u.forEach(I=>{let M=I.$borrowClassHandle(n);r.push(M);let j=M.value;I.$ownMembers.filter(C=>I[C].overloads!==void 0).forEach(C=>{let D=I[C],B=D.overloads,z=B.map($=>ys(C,$.returnType,$.argumentTypes));h[C]=[D,z,j],B.forEach(($,G)=>{let ie=z[G];m[ie]=[$,j]})})});let y=e.methods||{},x=Object.keys(y).reduce((I,M)=>{let j=y[M],C=M==="$init"?"<init>":M;return j instanceof Array?I.push(...j.map(D=>[C,D])):I.push([C,j]),I},[]),A=[];x.forEach(([I,M])=>{let j=Ge,C,D,B=[],z;if(typeof M=="function"){let ae=h[I];if(ae!==void 0&&Array.isArray(ae)){let[pe,ne,ue]=ae;if(ne.length>1)throw new Error(`More than one overload matching '${I}': signature must be specified`);delete m[ne[0]];let re=pe.overloads[0];j=re.type,C=re.returnType,D=re.argumentTypes,z=M;let ce=n.toReflectedMethod(ue,re.handle,0),Re=s(n.handle,ce,i.getGenericExceptionTypes);B=go(n,Re).map(at),n.deleteLocalRef(Re),n.deleteLocalRef(ce)}else C=this._getType("void"),D=[],z=M}else{if(M.isStatic&&(j=Gt),C=this._getType(M.returnType||"void"),D=(M.argumentTypes||[]).map(ne=>this._getType(ne)),z=M.implementation,typeof z!="function")throw new Error("Expected a function implementation for method: "+I);let ae=ys(I,C,D),pe=m[ae];if(pe!==void 0){let[ne,ue]=pe;delete m[ae],j=ne.type,C=ne.returnType,D=ne.argumentTypes;let re=n.toReflectedMethod(ue,ne.handle,0),ce=s(n.handle,re,i.getGenericExceptionTypes);B=go(n,ce).map(at),n.deleteLocalRef(ce),n.deleteLocalRef(re)}}let $=C.name,G=D.map(ae=>ae.name),ie="("+G.join("")+")"+$;f.push([I,$,G,B,j===Gt?pp:0]),A.push([I,ie,j,C,D,z])});let R=Object.keys(m);if(R.length>0)throw new Error("Missing implementation for: "+R.join(", "));let F=Tn.fromBuffer(ds(p),this);try{F.load()}finally{F.file.delete()}let P=this.use(e.name),O=x.length;if(O>0){let I=3*Jt,M=Memory.alloc(O*I),j=[],C=[];A.forEach(([z,$,G,ie,ae,pe],ne)=>{let ue=Memory.allocUtf8String(z),re=Memory.allocUtf8String($),ce=xs(z,P,G,ie,ae,pe);M.add(ne*I).writePointer(ue),M.add(ne*I+Jt).writePointer(re),M.add(ne*I+2*Jt).writePointer(ce),C.push(ue,re),j.push(ce)});let D=P.$borrowClassHandle(n);r.push(D);let B=D.value;n.registerNatives(B,M,O),n.throwIfExceptionPending(),P.$nativeMethods=j}return P}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=W.getEnv(),{flavor:o}=ee;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=ee["art::gc::Heap::VisitObjects"]===void 0;if(i&&ee["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ae(W,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=ee,s=1,c=3,a=o.$borrowClassHandle(n),l=int64(a.value.toString());try{let d=new NativeCallback((y,v,x,A)=>(x.writeS64(l),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,c,d,a.value);let f=Memory.alloc(8);f.writeS64(l);let p=Memory.alloc(fp),u=Memory.alloc(Jt);i.getObjectsWithTags(1,f,p,u,NULL);let _=p.readS32(),h=u.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*Jt).readPointer());i.deallocate(h);try{for(let y of m){let v=this.cast(y,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Dt.$new(r,W),c,a=i.$borrowClassHandle(n);try{let p=ee["art::JavaVMExt::DecodeGlobal"](ee.vm,r,a.value);c=s.newHandle(p)}finally{a.unref(n)}let l=0,d=Ft.$new();ee["art::gc::Heap::GetInstances"](ee.artHeap,s,c,l,d);let f=d.handles.map(p=>n.newGlobalRef(p));d.$delete(),s.$delete();try{for(let p of f){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}o.onComplete()}finally{f.forEach(p=>{n.deleteGlobalRef(p)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],c=ee["art::JavaVMExt::AddGlobalRef"],a=ee.vm,l,d=i.$borrowClassHandle(n);try{l=ee["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let f=Yr(l,p=>{s.push(c(a,r,p))});ee["art::gc::Heap::VisitObjects"](ee.artHeap,f,NULL);try{for(let p of s){let u=this.cast(p,i);if(o.onMatch(u)==="stop")break}}finally{s.forEach(p=>{n.deleteGlobalRef(p)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(ee.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),c;switch(Process.arch){case"arm":c="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":c="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,c,{onMatch:(a,l)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let f=Memory.alloc(Process.pageSize);Memory.patchCode(f,16,p=>{let u=new X86Writer(p,{pc:f});u.putMovRegRegOffsetPtr("eax","esp",4),u.putMovRegRegOffsetPtr("edx","esp",8),u.putJmpAddress(a),u.flush()}),d=new NativeFunction(f,"pointer",["pointer","pointer"]),d._thunk=f}return ee.addLocalReference=d,W.perform(f=>{i(this,f)}),"stop"},onError(a){},onComplete(){ee.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,c){let{DVM_JNI_ENV_OFFSET_SELF:a}=En,l=c.handle.add(a).readPointer(),d,f=o.$borrowClassHandle(c);try{d=ee.dvmDecodeIndirectRef(l,f.value)}finally{f.unref(c)}let p=d.toMatchPattern(),u=ee.dvmHeapSourceGetBase(),h=ee.dvmHeapSourceGetLimit().sub(u).toInt32();Memory.scan(u,h,p,{onMatch:(m,y)=>{ee.dvmIsValidObject(m)&&W.perform(v=>{let x=v.handle.add(a).readPointer(),A,R=ee.addLocalReference(x,m);try{A=s.cast(R,o)}finally{v.deleteLocalRef(R)}if(r.onMatch(A)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Tn(e,null,this)}_getType(e,n=!0){return ao(e,n,this)}};function hp(){return function(t,e,n,r){return yo.call(this,t,e,n,r)}}function yo(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,W.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,ws)}ws={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(yo.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=W.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=W.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:W.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=W.getEnv(),e=this.$s.$C;return new e(this.$h,vs,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=W.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let c=yp(this);e=s._make(i,c,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return W.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=W.getEnv(),o=this.$borrowClassHandle(r);try{n=bp(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new bo(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=W.getEnv(),c=this.$borrowClassHandle(s);try{n=Ep(t,o,c.value,this.$w,s)}finally{c.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function bo(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}bo.prototype.ref=function(){return this.refs++,this};bo.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function _p(t,e){t.unref(e)}function mp(t){let e=t.replace(/\./g,"/");return function(n){let r=In();Ls(r);try{return n.findClass(e)}finally{As(r)}}}function gp(t,e,n){return uo===null&&(gs=n.vaMethod("pointer",["pointer"]),uo=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=In();Ls(i);try{let s=gs(r.handle,e.$h,uo,o);return r.throwIfExceptionPending(),s}finally{As(i),r.deleteLocalRef(o)}}}function yp(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function bp(t,e,n){let{$n:r,$f:o}=e,i=Pp(r),s=n.javaLangClass(),c=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),l=n.vaMethod("uint8",[]),d=[],f=[],p=o._getType(r,!1),u=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,v,x=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(x),v=a(n.handle,x,c.getGenericParameterTypes)}finally{n.deleteLocalRef(x)}let A;try{A=go(n,v).map(R=>o._getType(R))}finally{n.deleteLocalRef(v)}d.push(Et(i,e,fo,y,p,A,n)),f.push(Et(i,e,Ge,y,u,A,n))}else{if(l(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),v=n.getMethodId(y,"<init>","()V");d.push(Et(i,e,fo,v,p,[],n)),f.push(Et(i,e,Ge,v,u,[],n))}}finally{n.deleteLocalRef(_)}if(f.length===0)throw new Error("no supported overloads");return{allocAndInit:ho(d),initOnly:ho(f)}}function Ep(t,e,n,r,o){return e.startsWith("m")?vp(t,e,n,r,o):Ap(t,e,n,r,o)}function vp(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),c=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),l=o.vaMethod("uint8",[]),d=s.map(p=>{let u=p[0]==="s"?Gt:Ge,_=ptr(p.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,u===Gt?1:0);try{let v=!!l(o.handle,y,c.isVarArgs),x=a(o.handle,y,c.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(x))}finally{o.deleteLocalRef(x)}let A=a(o.handle,y,c.getParameterTypes);try{let R=o.getArrayLength(A);for(let F=0;F!==R;F++){let P=o.getObjectArrayElement(A,F),O;try{O=v&&F===R-1?o.getArrayTypeName(P):o.getTypeName(P)}finally{o.deleteLocalRef(P)}let I=i._getType(O);m.push(I)}}finally{o.deleteLocalRef(A)}}catch{return null}finally{o.deleteLocalRef(y)}return Et(t,r,u,_,h,m,o)}).filter(p=>p!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&xp(d);let f=ho(d);return function(p){return f}}function ho(t){let e=Sp();return Object.setPrototypeOf(e,Ts),e._o=t,e}function Sp(){let t=function(){return t.invoke(this,arguments)};return t}Ts=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}_o(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return ct(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return ct(this),this._o[0].implementation},set(t){ct(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return ct(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return ct(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return ct(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return ct(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Ge&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;_o(this.methodName,this.overloads,"argument types do not match any of:")}}});function ys(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function ct(t){let e=t._o;e.length>1&&_o(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function _o(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(c=>c.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function Et(t,e,n,r,o,i,s,c){let a=o.type,l=i.map(p=>p.type);s===null&&(s=W.getEnv());let d,f;return n===Ge?(d=s.vaMethod(a,l,c),f=s.nonvirtualVaMethod(a,l,c)):n===Gt?(d=s.staticVaMethod(a,l,c),f=d):(d=s.constructor(l,c),f=d),wp([t,e,n,r,o,i,d,f])}function wp(t){let e=Tp();return Object.setPrototypeOf(e,Is),e._p=t,e}function Tp(){let t=function(){return t.invoke(this,arguments)};return t}Is=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===fo)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(W),this._r=void 0),t!==null){let[i,s,c,a,l,d]=e,f=xs(i,s,c,l,d,t,this),p=Es(a);f._m=p,this._r=f,p.replace(f,c===Ge,d,W,ee),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return Et(...e,null,t)}},invoke:{value(t,e){let n=W.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],c=this._r,a=o===Ge,l=e.length,d=2+l;n.pushLocalFrame(d);let f=null;try{let p;a?p=t.$getHandle():(f=t.$borrowClassHandle(n),p=f.value);let u,_=t.$t;c===void 0?u=r[3]:(u=c._m.resolveTarget(t,a,n,ee),Ss&&c._c.has(In())&&(_=vs));let h=[n.handle,p,u];for(let v=0;v!==l;v++)h.push(s[v].toJni(e[v],n));let m;_===wn?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{f!==null&&f.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function xs(t,e,n,r,o,i,s=null){let c=new Set,a=Ip([t,e,n,r,o,i,s,c]),l=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return l._c=c,l}function Ip(t){return function(){return Cp(arguments,t)}}function Cp(t,e){let n=new E(t[0],W),[r,o,i,s,c,a,l,d]=e,f=[],p;if(i===Ge){let h=o.$C;p=new h(t[1],wn,n,!1)}else p=o;let u=In();n.pushLocalFrame(3);let _=!0;W.link(u,n);try{d.add(u);let h;l===null||!vt.has(u)?h=a:h=l;let m=[],y=t.length-2;for(let A=0;A!==y;A++){let F=c[A].fromJni(t[2+A],n,!1);m.push(F),f.push(F)}let v=h.apply(p,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let x=s.toJni(v,n);return s.type==="pointer"&&(x=n.popLocalFrame(x),_=!1,f.push(v)),x}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{W.unlink(u),_&&n.popLocalFrame(NULL),d.delete(u),f.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function xp(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(kp([e,n]))}function kp(t){let e=Lp();return Object.setPrototypeOf(e,Cs),e._p=t,e}function Lp(){return function(){return this}}Cs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function Ap(t,e,n,r,o){let i=e[2]==="s"?lo:po,s=ptr(e.substr(3)),{$f:c}=r,a,l=o.toReflectedField(n,s,i===lo?1:0);try{a=o.vaMethod("pointer",[])(o.handle,l,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(l)}let d;try{d=c._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let f,p,u=d.type;return i===lo?(f=o.getStaticField(u),p=o.setStaticField(u)):(f=o.getField(u),p=o.setField(u)),Mp([i,d,s,f,p])}function Mp(t){return function(e){return new ks([e].concat(t))}}function ks(t){this._p=t}Object.defineProperties(ks.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=W.getEnv();i.pushLocalFrame(4);let s=null;try{let c;if(e===po){if(c=t.$getHandle(),c===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),c=s.value;let a=o(i.handle,c,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=W.getEnv();s.pushLocalFrame(4);let c=null;try{let a;if(n===po){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else c=e.$borrowClassHandle(s),a=c.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let l=r.toJni(t,s);i(s.handle,a,o,l),s.throwIfExceptionPending()}finally{c!==null&&c.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Tn=class t{static fromBuffer(e,n){let r=bs(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),Np(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),W.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=bs(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function bs(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function Np(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function Op(){switch(ye.state){case"empty":{ye.state="pending";let t=ye.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");ye.loaders=e.$new(),ye.Integer=n;let r=t.loader;return r!==null&&mo(t,r),ye.state="ready",ye}case"pending":do Thread.sleep(.05);while(ye.state==="pending");return ye;case"ready":return ye}}function mo(t,e){let{factories:n,loaders:r,Integer:o}=ye,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Ls(t){let e=vt.get(t);e===void 0&&(e=0),e++,vt.set(t,e)}function As(t){let e=vt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?vt.delete(t):vt.set(t,e)}function Pp(t){return t.slice(t.lastIndexOf(".")+1)}function go(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function Rp(t){let e=t.split(".");return e[e.length-1]+".java"}var jp=4,Ms=Process.pointerSize,Eo=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Qe,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Vt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Fe(e);return this.vm=n,fs(n),Qe._initialize(n,e),this.classFactory=new Qe,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Qe._disposeAll(n),E.dispose(n)}),Script.nextTick(()=>{Fe.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Ut()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();ge("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(jp),c=Memory.alloc(Ms);o.getLoadedClasses(s,c);let a=s.readS32(),l=c.readPointer(),d=[];for(let f=0;f!==a;f++)d.push(l.add(f*Ms).readPointer());o.deallocate(l);try{for(let f of d){let p=i.getClassName(f);e.onMatch(p,f)}e.onComplete()}finally{d.forEach(f=>{i.deleteLocalRef(f)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ae(n,o,c=>{let a=zr(l=>{let d=i(s,c,l);try{let f=o.getClassName(d);e.onMatch(f,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let c=n.use("java.lang.ClassLoader"),a=[],l=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ae(r,i,f=>{let p=Jr(u=>(a.push(l(d,f,u)),!0));Br(()=>{s(o.artClassLinker.address,p)})});try{a.forEach(f=>{let p=n.cast(f,c);e.onMatch(p)})}finally{a.forEach(f=>{i.deleteGlobalRef(f)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,c=n.gDvm.add(o).readPointer(),a=c.readS32(),d=c.add(12).readPointer(),f=a*i;for(let p=0;p<f;p+=i){let _=d.add(p).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return st.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&Ns(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){Ns(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",c=n.handleBindApplication;c.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let p=e.use("android.app.LoadedApk").makeApplication;p.implementation=function(u,_){return i||(i=!0,Os(e,this),o._performPendingVmOps()),p.apply(this,arguments)}}c.apply(this,arguments)};let l=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[f])=>f-d).map(([d,f])=>f)[0];l.implementation=function(...d){let f=l.call(this,...d);return!i&&s==="early"&&(i=!0,Os(e,f),o._performPendingVmOps()),f}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Gr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return qr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Kr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Wr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let c=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(c)}else e=!0;this._cachedIsAppProcess=e}return e}};function Ns(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Os(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var vo=new Eo;Script.bindWeak(vo,()=>{vo._dispose()});var w=vo;var Fp="[LINGFANS_SYSTEMUI_3P_MUSIC_F410S]",Mn="opensource-systemui_third_party_music_f410s_hook@9663ab5fb28378ab",Do="F410S",ta="debug.lf.systemui_3p_music_state",na="debug.lf.systemui_3p_music_pid",ra="debug.lf.systemui_3p_music_version",oa="debug.lf.systemui_3p_music_profile",ia="installed",Uo=`${Process.id}_${Date.now()}`,Ps=["com.sgmw.lingos.music","com.sgmw.local.media","com.android.car.media.localmediaplayer","com.android.server.telecom","com.android.systemui","com.android.systemui.plugin"];function $o(t){for(let e=0;e<Ps.length;e+=1)if(Ps[e]===t)return!0;return!1}var Ue=null,He=null,te=null,Qt=null,Cn=null,ko="",Nn="",Lo=-1,Ao="",xn=0,Rs=0,js=!1,Fs=!1,b={},Ye="",qt=null,On=null,Pn=null,Rn=null,Mo=null,No=null,Oo=null,Ce=null,Ds="",Us=!1,$s=!1,Vs=!1,Bs=!1,zs=!1,Ht=!1,It="",Ze=0,Oe=0,lt="",Yt="",Dp="",Up="",$p="",Po="",Js="",Gs=0,So=!1,Vo="",jn=-1,Zt=0,Tt=!1,Wt="",We=[],St="",An=0,wt=0,Fn="",Ro={},wo=[];function S(t){console.log(`${Fp} ${t}`)}function Hs(){try{let t=w.use("android.os.SystemProperties");t.set(ta,ia),t.set(na,String(Process.id)),t.set(ra,Mn),t.set(oa,Do)}catch(t){S(`mark_installed_failed error=${t}`)}}function Vp(t){try{return t.get(ta,"")===ia&&t.get(na,"")===String(Process.id)&&t.get(ra,"")===Mn&&t.get(oa,"")===Do}catch{return!1}}function V(t){if(t==null)return"";try{return String(t)}catch(e){return`string_error:${e}`}}function xe(){try{return Date.now()}catch{return 0}}function Ct(t){try{let e=Number(t.getId());return e>0?V(t.getResources().getResourceName(e)):""}catch{return""}}function Bp(t,e){e.endsWith("/iv_cover")?b.cover=t:e.endsWith("/iv_logo")?b.logo=t:e.endsWith("/tv_title")?b.title=t:e.endsWith("/tv_word")?b.word=t:e.endsWith("/sb_progress")?b.progress=t:e.endsWith("/btn_play_or_pause")?b.play=t:e.endsWith("/btn_previous")?b.previous=t:e.endsWith("/btn_next")?b.next=t:e.endsWith("/rl_play_or_pause")?b.playWrap=t:e.endsWith("/rl_previous")?b.previousWrap=t:e.endsWith("/rl_next")?b.nextWrap=t:e.endsWith("/media_main_view")?b.mediaMain=t:e.endsWith("/cl_home")?b.home=t:e.endsWith("/media_icon_cover")?b.cover=t:e.endsWith("/media_icon")?b.logo=t:e.endsWith("/media_icon_bg")?b.progress=t:e.endsWith("/media_song_name")?b.title=t:e.endsWith("/media_singer_name")?b.artist=t:e.endsWith("/media_previous_song")?b.previous=t:e.endsWith("/media_pause_song")?b.play=t:e.endsWith("/media_next_song")?b.next=t:e.endsWith("/media_error_text")?b.errorText=t:e.endsWith("/media_fun")?b.mediaFun=t:e.endsWith("/rr_media_status")&&(b.mediaMain=t)}function sa(){try{let d=function(p){let u=Ct(p);if(u.endsWith("/fl_media")){a=p;return}if(u.endsWith("/rr_media_status")){l=p;return}try{let _=w.cast(p,r),h=Number(_.getChildCount());for(let m=0;m<h;m+=1)d(_.getChildAt(m))}catch{}};var t=d;let n=w.use("android.view.WindowManagerGlobal"),r=w.use("android.view.ViewGroup"),o=n.getInstance(),i=o.getViewRootNames(),s={},c=b;b=s;let a=null,l=null;for(let p=0;p<Number(i.length);p+=1)try{d(o.getRootView(i[p]))}catch{}let f=a||l;if(Ye=a?"legacy_plugin":l?"a13_dockbar":"",f){let p=function(u){let _=Ct(u);_.length>0&&Bp(u,_);try{let h=V(u.getClass().getName());(h==="com.pateo.media.widget.SimpleMediaWidget"||h==="com.pateo.media.widget.SimpleMediaBJWidget")&&(b.nativeWidget=u)}catch{}try{let h=w.cast(u,r),m=Number(h.getChildCount());for(let y=0;y<m;y+=1)p(h.getChildAt(y))}catch{}};var e=p;p(f)}return!b.cover&&c.cover&&(b=c,Ye=V(c.viewTreeMode)),!Ye&&b.viewTreeMode&&(Ye=b.viewTreeMode),Ye&&(b.viewTreeMode=Ye),!!(b.cover&&b.logo&&b.title&&b.play)}catch(n){return S(`scan_views_failed error=${n}`),!1}}function et(t){try{let e=t.getPlaybackState();return e?Number(e.getState()):-1}catch{return-1}}function zp(t){try{let e=V(t.getPackageName()),n=t.getSessionToken();return`${e}|${n?V(n.hashCode()):"no_token"}`}catch{try{return`${V(t.getPackageName())}|unknown_token`}catch{return"unknown_controller"}}}function aa(t){let e=Oe,n=-1,r=0;try{let o=t.getPlaybackState();if(o){n=Number(o.getState()),r=Math.max(0,Number(o.getPosition()));try{let i=Number(o.getPlaybackSpeed()),s=Number(o.getLastPositionUpdateTime());if(n===3&&i>0&&s>0){let c=w.use("android.os.SystemClock");r+=Math.max(0,Number(c.elapsedRealtime())-s)*i}}catch{}}}catch{}try{let o=t.getMetadata(),i=Un(o,"android.media.metadata.DURATION");i>0&&(e=i)}catch{}return r=Math.min(Math.max(0,Math.floor(r)),Math.max(0,e||2147483647)),{position:r,duration:Math.max(0,Math.floor(e||0)),state:n}}function oe(t,e){try{return t?V(t.getString(e)):""}catch{return""}}function $e(t,e){try{let n=t?t.getDescription():null;return n?me(V(e==="title"?n.getTitle():e==="subtitle"?n.getSubtitle():n.getDescription())):""}catch{return""}}function Un(t,e){try{return t?Number(t.getLong(e)):0}catch{return 0}}function kn(t){return me(t).toLowerCase().replace(/[\s\-—_·.,，。!！?？:：;；'"“”‘’()（）\[\]【】]/g,"")}function ca(t){let e=[],n=V(t).split(/\r?\n/),r=/\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;for(let o=0;o<n.length;o+=1){let i=n[o],s=me(i.replace(r,""));if(!s)continue;r.lastIndex=0;let c;for(;(c=r.exec(i))!==null;){let a=Number(c[1]),l=Number(c[2]),d=c[3]||"0",f=d.length===1?Number(d)*100:d.length===2?Number(d)*10:Number(d.slice(0,3));e.push({timeMs:(a*60+l)*1e3+f,text:s})}}return e.sort((o,i)=>o.timeMs-i.timeMs),e}function Zs(t){let e=w.use("java.net.URL"),n=w.use("java.net.HttpURLConnection"),r=w.use("java.io.InputStreamReader"),o=w.use("java.io.BufferedReader"),i=null,s=null;try{i=w.cast(e.$new(t).openConnection(),n),i.setConnectTimeout(4e3),i.setReadTimeout(5e3),i.setRequestMethod("GET"),i.setRequestProperty("Referer","https://music.163.com/"),i.setRequestProperty("User-Agent","Mozilla/5.0");let c=Number(i.getResponseCode());if(c<200||c>=300)throw new Error(`http_${c}`);s=o.$new(r.$new(i.getInputStream(),"UTF-8"));let a="",l=null;for(;(l=s.readLine())!==null;)a+=V(l);return a}finally{try{s&&s.close()}catch{}try{i&&i.disconnect()}catch{}}}function Jp(t){if(!t)return"";let e=[];for(let n=0;n<Number(t.length());n+=1){let r=t.optJSONObject(n),o=r?me(V(r.optString("name",""))):"";o&&e.push(o)}return e.join(" ")}function Gp(t,e,n,r){let i=w.use("org.json.JSONObject").$new(t);if(Number(i.optInt("code",0))!==200)return"";let s=i.optJSONObject("result"),c=s?s.optJSONArray("songs"):null;if(!c||Number(c.length())===0)return"";let a=kn(e),l=kn(n),d="",f=-1e5,p=Math.min(10,Number(c.length()));for(let u=0;u<p;u+=1){let _=c.optJSONObject(u);if(!_)continue;let h=kn(V(_.optString("name",""))),m=kn(Jp(_.optJSONArray("artists"))),y=Number(_.optLong("duration",0)),v=u===0?5:0;if(h&&a&&(h===a?v+=120:(h.includes(a)||a.includes(h))&&(v+=70)),m&&l&&(m===l?v+=100:(m.includes(l)||l.includes(m))&&(v+=60)),r>0&&y>0){let x=Math.abs(r-y);x<=2e3?v+=90:x<=8e3?v+=45:x<=2e4?v+=15:v-=Math.min(40,Math.floor(x/1e4))}v>f&&(f=v,d=V(_.optLong("id",-1)))}return d==="-1"?"":d}function Hp(t,e,n){let r=w.use("java.net.URLEncoder"),o=w.use("org.json.JSONObject"),i=me(`${t} ${e}`),c=`https://music.163.com/api/search/get?s=${V(r.encode(i,"UTF-8"))}&type=1&offset=0&limit=10`,a=Gp(Zs(c),t,e,n);if(!a)return{songId:"",lines:[]};let l=`https://music.163.com/api/song/lyric?os=pc&id=${a}&lv=-1&tv=-1`,d=o.$new(Zs(l));if(Number(d.optInt("code",0))!==200)return{songId:a,lines:[]};let f=d.optJSONObject("lrc"),p=f?V(f.optString("lyric","")):"";return{songId:a,lines:ca(p)}}function Zp(t,e,n){let r=oe(e,"android.media.metadata.MEDIA_ID"),o=Go(e,t);return`${t}|${r}|${o.title}|${o.artist}|${n}`}function Ws(t,e){for(Ro[t]=e,wo.push(t);wo.length>20;){let n=wo.shift();n&&delete Ro[n]}}function Wp(t,e,n){if(Pe())return;let r=Zp(t,e,n);if(r!==Wt&&(Wt=r,We=Ro[r]||[],St="",An=0,wt=0,Fn="",Yt=""),We.length>0||St===r||wt>0&&xe()-wt<3e4)return;let o=Go(e,t);if(!o.title||o.title===t)return;let i=oe(e,"android.media.metadata.LYRIC"),s=ca(i);if(s.length>0){We=s,Ws(r,s),S(`lyric_embedded_loaded pkg=${t} lines=${s.length}`);return}St=r,An=xe(),setTimeout(()=>{w.perform(()=>{try{let c=Hp(o.title,o.artist,n);if(Wt!==r)return;if(St="",c.lines.length===0){wt=xe(),S(`lyric_fetch_empty pkg=${t} title="${o.title}" artist="${o.artist}" songId=${c.songId}`);return}We=c.lines,Ws(r,c.lines),S(`lyric_fetch_success pkg=${t} songId=${c.songId} lines=${c.lines.length} elapsedMs=${xe()-An}`),w.scheduleOnMainThread(()=>$n(Ze))}catch(c){Wt===r&&(St="",wt=xe()),S(`lyric_fetch_failed pkg=${t} title="${o.title}" artist="${o.artist}" error=${c}`)}})},0)}function qp(t){if(We.length===0)return"";let e="";for(let n=0;n<We.length&&!(We[n].timeMs>t+300);n+=1)e=We[n].text;return e}function $n(t){if(Pe()||!b.word)return;let e=qp(t),n=`${be(b.word)}|${e||"empty_gone"}`;n!==Yt&&(e?(Dn(b.word,e),Kt(b.word,!0),e!==Fn&&(Fn=e,S(`lyric_render position=${Math.floor(t)} text="${e}"`))):(Dn(b.word,""),Kt(b.word,!1)),Yt=n)}function la(t){if(!t)return null;let e=["android.media.metadata.ALBUM_ART","android.media.metadata.ART","android.media.metadata.DISPLAY_ICON"];for(let n of e)try{let r=t.getBitmap(n);if(r)return r}catch{}return null}function da(t){try{let e=t?t.getDescription():null;return e?e.getIconUri():null}catch{return null}}function ua(t){return t===1||t===2||t===3||t===6||t===8}function fa(t){try{let e=t.getPlaybackState();return e?V(e.getErrorMessage()):""}catch{return""}}function Kp(t){return(oe(t,"android.media.metadata.TITLE")||oe(t,"android.media.metadata.DISPLAY_TITLE")||$e(t,"title")).length>0}function Bo(t){try{let e=V(t.getPackageName());if(!e||$o(e))return!1;let n=et(t);if(!ua(n)||fa(t).length>0)return!1;let r=t.getMetadata();return Kp(r)}catch(e){return S(`supported_media_check_failed error=${e}`),!1}}function Vn(){try{let t=He.getActiveSessions(null),e=t?Number(t.size()):0,n=null,r=xe()-Rs>3e3;r&&(Rs=xe(),S(`active_session_count=${e}`));let o=w.use("android.media.session.MediaController");for(let i=0;i<e;i+=1){let s=null;try{s=w.cast(t.get(i),o)}catch(d){S(`session_get_failed[${i}] error=${d}`);continue}let c="",a=-1,l="";try{c=V(s.getPackageName())}catch(d){S(`session_pkg_failed[${i}] error=${d}`)}try{a=et(s)}catch(d){S(`session_state_failed[${i}] error=${d}`)}try{let d=s.getMetadata();l=oe(d,"android.media.metadata.TITLE")||oe(d,"android.media.metadata.DISPLAY_TITLE")||$e(d,"title")}catch(d){S(`session_metadata_failed[${i}] error=${d}`)}if(r&&S(`session_candidate[${i}] pkg=${c} state=${a} title="${l}" error="${fa(s)}" blocked=${$o(c)}`),!!Bo(s)){if(a===3)return s;n||(n=s)}}return n}catch(t){return S(`choose_controller_failed error=${t}`),null}}function Qp(){try{let t=He.getActiveSessions(null),e=t?Number(t.size()):0,n=w.use("android.media.session.MediaController");for(let r=0;r<e;r+=1){let o=w.cast(t.get(r),n);if($o(V(o.getPackageName()))&&ua(et(o)))return!0}}catch{}return!1}function me(t){return V(t).replace(/[\r\n\t]+/g," ").replace(/ {2,}/g," ").trim()}function Pe(){return Ye==="a13_dockbar"||b.viewTreeMode==="a13_dockbar"}function jo(t){try{let e=t.getClass().getClassLoader(),r=w.ClassFactory.get(e).use("com.pateo.media.widget.internal.view.MarqueeView");return V(w.cast(t,r).getTextChar())}catch{try{return V(t.getTextChar())}catch{}}try{let e=w.use("android.widget.TextView");return V(w.cast(t,e).getText())}catch{return""}}function pa(t,e){let n=me(e),r=w.use("java.lang.String"),o=!1;try{if(V(t.getText())===n)return}catch{}try{t.setText(r.$new(n)),o=!0}catch{}if(!o)try{t.setText(n),o=!0}catch{}if(!o)try{t.setTextChar(r.$new(n)),o=!0}catch{}if(!o)try{let i=["setText","setTextString","setTextStr","setContentText","setTextContent","setTitle","setName"],s=t.getClass();for(;s&&!o;){let c=s.getDeclaredMethods();for(let a=0;a<Number(c.length);a+=1){let l=c[a],d=V(l.getName());if(i.indexOf(d)<0)continue;let f=l.getParameterTypes();if(Number(f.length)!==1)continue;let p=V(f[0].getName());if(!(p!=="java.lang.String"&&p!=="java.lang.CharSequence")){l.setAccessible(!0),l.invoke(t,w.array("java.lang.Object",[r.$new(n)])),o=!0;break}}s=s.getSuperclass()}}catch{}if(!o)try{let i=w.use("android.widget.TextView"),s=w.cast(t,i);if(V(s.getText())===n)return;s.setText(n),o=!0}catch(i){S(`set_plain_text_failed error=${i}`)}if(o){try{t.showText()}catch{}try{t.requestLayout()}catch{}try{t.invalidate()}catch{}}}function Yp(t,e){try{let n=t.getClass();for(;n;){let r=n.getDeclaredMethods();for(let o=0;o<Number(r.length);o+=1){let i=r[o],s=V(i.getName());if(!(e.indexOf(s)<0)&&Number(i.getParameterTypes().length)===0)return i.setAccessible(!0),i.invoke(t,w.array("java.lang.Object",[])),!0}n=n.getSuperclass()}}catch{}return!1}function Xp(t){if(t){try{pa(t,"")}catch{}try{t.setText("")}catch{}try{let e=w.use("java.lang.String");t.setTextChar(e.$new(""))}catch{}Yp(t,["hideText","clearText","stopScroll","stopMarquee"]);try{t.clearAnimation()}catch{}try{t.setSelected(!1)}catch{}try{t.setAlpha(0)}catch{}try{t.setTranslationY(200)}catch{}try{t.setScaleY(0)}catch{}try{t.setVisibility(8)}catch{}try{t.requestLayout()}catch{}try{t.invalidate()}catch{}}}function Fo(t){try{let e=w.use("android.widget.TextView"),n=w.cast(t,e);try{n.setSingleLine(!0)}catch{}try{n.setMaxLines(1)}catch{}try{n.setHorizontallyScrolling(!0)}catch{}}catch{}}function be(t){if(!t)return"null";try{return V(t.hashCode())}catch{return"unknown"}}function eh(t,e){if(t)try{return`bitmap:${t.hashCode()}:${t.getWidth()}x${t.getHeight()}`}catch{return`bitmap:${V(t)}`}return e?`uri:${V(e)}`:"empty"}function zo(t,e){try{let n=me(e),r=Number(t.getMeasuredWidth());if(Vo=n,jn=r,!n||r<=0){Zt=0,Tt=!1;return}let o=w.use("android.widget.TextView"),i=w.cast(t,o);Zt=Number(i.getPaint().measureText(n)),Tt=Zt>r+1}catch(n){jn=-1,Zt=0,Tt=!1,S(`marquee_width_cache_failed error=${n}`)}}function th(t){try{Number(t.getMeasuredWidth())!==jn&&zo(t,Vo||It)}catch{Tt=!1}}function Dn(t,e){let n=me(e);Fo(t);try{if(jo(t)===n)return;let r=t.getClass().getClassLoader(),i=w.ClassFactory.get(r).use("com.pateo.media.widget.internal.view.MarqueeView"),s=w.cast(t,i),c=w.use("java.lang.String");Ht=!0;try{s.setTextChar.overload("java.lang.CharSequence").call(s,c.$new(n))}finally{Ht=!1}return}catch(r){S(`set_marquee_text_failed error=${r}`)}try{let r=w.use("java.lang.String");Ht=!0;try{t.setTextChar(r.$new(n))}finally{Ht=!1}return}catch(r){S(`set_direct_text_failed error=${r}`)}try{let r=w.use("android.widget.TextView");w.cast(t,r).setText(n)}catch(r){S(`set_textview_text_failed error=${r}`)}}function Jo(t,e){try{return!!(t&&e&&t.$isSameObject(e))}catch{return!1}}function qs(t){return Jo(t,b.progress)||Ct(t).endsWith("/sb_progress")}function Ks(t){return Jo(t,b.title)}function nh(t){return Jo(t,b.word)}function rh(){if(!Us&&!Pe())try{let t=w.use("android.widget.ProgressBar"),e=t.setProgress.overload("int"),n=t.setMax.overload("int");e.implementation=function(r){try{if(te&&qs(this))return e.call(this,Math.min(Math.max(0,Ze),Math.max(0,Oe||2147483647)))}catch(o){S(`progress_hook_set_failed error=${o}`)}return e.call(this,r)},n.implementation=function(r){try{if(te&&qs(this)&&Oe>0)return n.call(this,Math.min(Oe,2147483647))}catch(o){S(`progress_hook_max_failed error=${o}`)}return n.call(this,r)},Us=!0,S("progress_hook_installed target=sb_progress")}catch(t){S(`install_progress_hook_failed error=${t}`)}}function oh(){if(!Pe()&&b.title)try{let t=b.title.getClass().getClassLoader(),n=w.ClassFactory.get(t).use("com.pateo.media.widget.internal.view.MarqueeView"),r=w.use("java.lang.String");if(!$s){let o=n.setTextChar.overload("java.lang.CharSequence");o.implementation=function(i){try{if(!Ht&&te){if(Ks(this)){let s=me(It||V(i));return Fo(this),jo(this)===s?void 0:o.call(this,r.$new(s))}if(nh(this))return Fo(this),jo(this)===""?void 0:o.call(this,r.$new(""))}}catch(s){S(`marquee_hook_failed error=${s}`)}return o.call(this,i)},$s=!0,S("marquee_hook_installed target=tv_title,tv_word")}if(!Vs){let o=n.onDraw.overload("android.graphics.Canvas");o.implementation=function(i){let s=o.call(this,i);try{if(te&&Ks(this)){if(th(this),!Tt)return s;this.resumeMarquee()}}catch(c){S(`marquee_resume_failed error=${c}`)}return s},Vs=!0,S("marquee_draw_hook_installed target=tv_title continuous=true")}}catch(t){S(`install_marquee_hook_failed error=${t}`)}}function Kt(t,e){try{t.setVisibility(e?0:8)}catch{}}function Ee(t){if(t){try{t.setEnabled(!0)}catch{}try{t.setClickable(!0)}catch{}try{t.setFocusable(!1)}catch{}try{t.setAlpha(1)}catch{}}}function ih(){try{let t=w.use("android.view.ViewGroup"),e=[b.mediaFun,b.mediaMain];for(let n=0;n<e.length;n+=1){let r=e[n];if(r)try{return w.cast(r,t)}catch{}}}catch(t){S(`progress_overlay_parent_check_failed error=${t}`)}return null}function sh(t,e){if(b.progress){if(Ze=Math.min(Math.max(0,Math.floor(t)),Math.max(0,e||2147483647)),Oe=Math.max(0,Math.floor(e||0)),Pe())try{let n=w.use("java.lang.String"),r=It||Nn||"";try{b.progress.setTotalDuration(n.$new(r),Oe)}catch{}try{b.progress.setPlaybackDuration(Ze)}catch{}try{b.progress.setVisibility(0)}catch{}try{b.progress.invalidate()}catch{}ch(Ze,Oe);return}catch(n){S(`set_a13_progress_failed error=${n}`);return}try{let n=w.use("android.widget.ProgressBar"),r=w.cast(b.progress,n);Oe>0?(r.setMax(Math.min(Oe,2147483647)),r.setProgress(Math.min(Ze,Oe,2147483647)),r.setVisibility(0)):(r.setMax(100),r.setProgress(0))}catch(n){S(`set_progress_failed error=${n}`)}}}function ah(t){try{b.play&&b.play.setSelected(t===3)}catch{}try{b.playWrap&&b.playWrap.setSelected(t===3)}catch{}}function ch(t,e){if(b.progress)try{let n=ih();if(!n){S(`progress_overlay_parent_missing mediaFun=${Ct(b.mediaFun)} mediaMain=${Ct(b.mediaMain)}`);return}let r=be(n),o=w.use("android.widget.RelativeLayout$LayoutParams");if(!Ce||Ds!==r){let a=w.use("android.view.View"),l=w.use("android.graphics.Color");Ce=a.$new(Ue),Ds=r,Ce.setBackgroundColor(l.parseColor("#ff3b4f")),Ce.setClickable(!1),Ce.setFocusable(!1);let d=o.$new(1,5);d.leftMargin.value=3,d.topMargin.value=61,n.addView(Ce,d);try{Ce.bringToFront()}catch{}}let i=Math.max(1,Number(b.progress.getWidth())||200),s=e>0?Math.max(2,Math.min(i,Math.floor(i*Math.max(0,t)/e))):0,c=o.$new(Math.max(1,s),5);try{let a=w.array("int",[0,0]),l=w.array("int",[0,0]);b.progress.getLocationOnScreen(a),n.getLocationOnScreen(l),c.leftMargin.value=Math.max(0,Number(a[0])-Number(l[0])),c.topMargin.value=Math.max(0,Number(a[1])-Number(l[1]))}catch{c.leftMargin.value=3,c.topMargin.value=61}Ce.setLayoutParams(c),Ce.setVisibility(s>0?0:8);try{Ce.bringToFront()}catch{}try{Ce.invalidate()}catch{}}catch(n){S(`set_a13_progress_overlay_failed error=${n}`)}}function lh(t,e){let n=oe(t,"android.media.metadata.TITLE"),r=oe(t,"android.media.metadata.DISPLAY_TITLE")||$e(t,"title"),o=oe(t,"android.media.metadata.ARTIST")||oe(t,"android.media.metadata.ALBUM_ARTIST")||$e(t,"subtitle");return n||(n=r),me(o?`${n} - ${o}`:n)||e}function Go(t,e){let n=oe(t,"android.media.metadata.TITLE"),r=oe(t,"android.media.metadata.DISPLAY_TITLE")||$e(t,"title"),o=oe(t,"android.media.metadata.ARTIST")||oe(t,"android.media.metadata.ALBUM_ARTIST")||$e(t,"subtitle");return n||(n=r),{title:me(n)||e,artist:me(o)}}function dh(t,e){try{if(Pe()){let r=Go(e,t),o=me(r.title);if(It=me(r.artist?`${r.title} - ${r.artist}`:r.title)||o,b.title){let s=`${be(b.title)}|${o}`;if(s!==lt){try{b.title.setAlpha(1)}catch{}try{b.title.setTranslationY(0)}catch{}try{b.title.setScaleY(1)}catch{}pa(b.title,o),lt=s}Kt(b.title,!0)}b.artist&&(Xp(b.artist),Yt=`${be(b.artist)}|empty_hidden`),b.errorText&&Kt(b.errorText,!1),b.mediaFun&&Kt(b.mediaFun,!0),Ee(b.cover),Ee(b.mediaMain),Ee(b.mediaFun),Ee(b.previous),Ee(b.play),Ee(b.next);return}let n=lh(e,t);if(It=n,b.title){let r=`${be(b.title)}|${n}`;r!==lt&&(Dn(b.title,n),zo(b.title,n),lt=r)}$n(Ze)}catch(n){S(`sync_title_word_failed pkg=${t} error=${n}`)}}function uh(t,e){try{let n=w.use("android.widget.ImageView");if(b.cover){let r=w.cast(b.cover,n),o=la(e),i=da(e);if(o)try{r.setImageBitmap(o)}catch(s){S(`set_cover_bitmap_failed error=${s}`)}else if(i)try{r.setImageURI(i)}catch(s){S(`set_cover_uri_failed uri=${V(i)} error=${s}`)}}if(b.logo)try{let r=w.cast(b.logo,n),o=Ue.getPackageManager();r.setImageDrawable(o.getApplicationIcon(t))}catch(r){S(`set_logo_failed pkg=${t} error=${r}`)}}catch(n){S(`update_cover_logo_failed pkg=${t} error=${n}`)}}function ha(t){try{let e=V(t.getPackageName()),n=t.getMetadata(),r=Un(n,"android.media.metadata.DURATION"),o=et(t),i=aa(t);Wp(e,n,Math.max(0,r||i.duration)),dh(e,n),Ze=i.position,Oe=Math.max(0,r||i.duration),$n(i.position),ah(o),sh(i.position,Math.max(0,r||i.duration)),uh(e,n)}catch(e){S(`update_runtime_media_views_failed error=${e}`)}}function fh(){w.perform(()=>{try{if(!te||!b.cover)return;if(!Bo(te)){dt("progress_controller_inactive");return}w.scheduleOnMainThread(()=>ha(te))}catch(t){S(`progress_tick_failed error=${t}`)}})}function ph(){Bs||(setInterval(fh,1e3),Bs=!0,S("progress_ticker_installed interval_ms=1000 target=runtime_media_views_title_progress_cover"))}function Ln(t){let e=w.use("android.view.View$OnClickListener"),n=`${Process.id}_${xe()}_${t}`.replace(/[^A-Za-z0-9_]/g,"_");return w.registerClass({name:`com.lingfans.frida.SystemUiThirdPartyMusicClick_${n}`,implements:[e],methods:{onClick(o){t==="launch"?ba():ut(t,"on_click_listener")}}}).$new()}function To(t){let e=w.use("android.view.View$OnTouchListener"),n=`${Process.id}_${xe()}_${t}_touch`.replace(/[^A-Za-z0-9_]/g,"_");return w.registerClass({name:`com.lingfans.frida.SystemUiThirdPartyMusicTouch_${n}`,implements:[e],methods:{onTouch(o,i){try{let s=Number(i.getAction());if(s===0){try{o.playSoundEffect(0)}catch{}try{o.setPressed(!0)}catch{}return!0}if(s===1){try{o.setPressed(!1)}catch{}return ut(t,"direct_button_touch"),!0}if(s===3){try{o.setPressed(!1)}catch{}return!0}}catch(s){S(`direct_button_touch_failed action=${t} error=${s}`)}return!0}}}).$new()}function hh(){qt||(qt=Ln("launch")),On||(On=Ln("previous")),Pn||(Pn=Ln("play_pause")),Rn||(Rn=Ln("next")),Mo||(Mo=To("previous")),No||(No=To("play_pause")),Oo||(Oo=To("next"))}function _h(){try{if(Ee(b.cover),Ee(b.mediaMain),Ee(b.mediaFun),Ee(b.previous),Ee(b.previousWrap),Ee(b.play),Ee(b.playWrap),Ee(b.next),Ee(b.nextWrap),!Pe())return;hh(),b.cover&&b.cover.setOnClickListener(qt),b.mediaMain&&b.mediaMain.setOnClickListener(qt),b.mediaFun&&b.mediaFun.setOnClickListener(qt),b.previous&&b.previous.setOnClickListener(On),b.previousWrap&&b.previousWrap.setOnClickListener(On),b.play&&b.play.setOnClickListener(Pn),b.playWrap&&b.playWrap.setOnClickListener(Pn),b.next&&b.next.setOnClickListener(Rn),b.nextWrap&&b.nextWrap.setOnClickListener(Rn),b.previous&&b.previous.setOnTouchListener(Mo),b.play&&b.play.setOnTouchListener(No),b.next&&b.next.setOnTouchListener(Oo)}catch(t){S(`install_runtime_click_listeners_failed error=${t}`)}}function Qs(t,e){let n=!1;w.scheduleOnMainThread(()=>{try{e()}catch(r){S(`main_action_failed reason=${t} error=${r}`)}finally{n=!0}});try{let r=w.use("java.lang.Thread");for(let o=0;o<200&&!n;o+=1)r.sleep(20)}catch(r){S(`main_wait_failed reason=${t} error=${r}`)}n||S(`main_action_timeout reason=${t}`)}function Ys(t){if(!sa()){let h=xe();h-xn>5e3&&(xn=h,S("plugin_views_not_ready"));return}let e=V(t.getPackageName()),n=t.getMetadata(),r=oe(n,"android.media.metadata.TITLE"),o=oe(n,"android.media.metadata.DISPLAY_TITLE")||$e(n,"title"),i=oe(n,"android.media.metadata.ARTIST")||oe(n,"android.media.metadata.ALBUM_ARTIST")||$e(n,"subtitle");r||(r=o);let s=me(i?`${r} - ${i}`:r),c=Un(n,"android.media.metadata.DURATION"),a=et(t),l=aa(t),d=l.position;It=s||e,Ze=Math.min(Math.max(0,d),Math.max(0,c||2147483647)),Oe=Math.max(0,c||l.duration);let f=la(n),p=da(n),u=eh(f,p),_=`${e}|${a}|${r}|${i}|${c}|${u}`;try{if(rh(),oh(),!Pe()){let m=s||e,y=`${be(b.title)}|${m}`;y!==lt&&(Dn(b.title,m),zo(b.title,m),lt=y),$n(d)}ha(t);let h=[be(b.cover),be(b.mediaMain),be(b.mediaFun),be(b.previous),be(b.previousWrap),be(b.play),be(b.playWrap),be(b.next),be(b.nextWrap)].join("|");h!==Po&&(_h(),Po=h),(_!==Ao||xe()-xn>5e3)&&(Ao=_,xn=xe(),S(`render mode=${Ye||"unknown"} pkg=${e} state=${a} title="${r}" artist="${i}" duration=${c} position=${d} hasBitmap=${!!f} hasUri=${!!p} logoPkg=${e}`))}catch(h){S(`render_failed pkg=${e} error=${h}`)}}function mh(){if(te)try{Qt&&te.unregisterCallback(Qt)}catch(t){S(`unregister_controller_callback_failed error=${t}`)}}function _a(){Ao="",lt="",Yt="",Dp="",Up="",$p="",Po="",Vo="",jn=-1,Zt=0,Tt=!1}function gh(){Pe()||w.scheduleOnMainThread(()=>{if(!te)try{sa();let t=b.nativeWidget;if(!t){S("native_widget_restore_missing");return}let e=V(t.getClass().getName()),r=w.ClassFactory.get(t.getClass().getClassLoader()).use(e),o=w.cast(t,r);o.refreshMediaSource();try{o.invalidate()}catch{}S(`native_widget_restored class=${e}`)}catch(t){S(`native_widget_restore_failed error=${t}`)}})}function Xs(t=!1){if(te){mh();try{te.$dispose()}catch{}}te=null,ko="",Nn="",Lo=-1,Wt="",We=[],St="",An=0,wt=0,Fn="",_a();try{Pe()&&b.cover&&b.cover.setClickable(!1)}catch{}try{Ce&&Ce.setVisibility(8)}catch{}t&&gh()}function dt(t,e=0){So||(So=!0,setTimeout(()=>{So=!1,Eh(t)},e))}function yh(){if(Qt)return;let t=w.use("android.media.session.MediaController$Callback"),e=`${Uo}_controller`.replace(/[^A-Za-z0-9_]/g,"_");Qt=w.registerClass({name:`com.lingfans.frida.SystemUiThirdPartyMusicCallback_${e}`,superClass:t,methods:{onMetadataChanged(r){dt("metadata_changed")},onPlaybackStateChanged(r){dt("playback_state_changed")},onSessionDestroyed(){dt("session_destroyed")}}}).$new()}function bh(t){try{yh();let e=w.use("android.os.Handler"),n=w.use("android.os.Looper"),r=e.$new(n.getMainLooper());t.registerCallback(Qt,r),S(`controller_callback_registered pkg=${V(t.getPackageName())}`)}catch(e){S(`register_controller_callback_failed error=${e}`)}}function ma(t="manual"){try{let e=Vn();if(!e){te&&Qp()?(S(`third_party_inactive previous=${Nn}; restoring_native_widget`),Xs(!0)):te&&Qs("render_last_third_party",()=>Ys(te));return}let n=V(e.getPackageName()),r=zp(e),o=et(e);!te||r!==ko?(Xs(!1),te=w.retain(e),ko=r,Nn=n,Lo=o,bh(te),_a(),S(`third_party_active pkg=${n} state=${o} reason=${t}`)):Lo=o,Qs("render",()=>Ys(e))}catch(e){S(`refresh_failed error=${e}`)}}function Eh(t="timer"){w.perform(()=>ma(t))}function ga(t,e){try{let n=w.use("android.view.KeyEvent"),o=w.use("android.os.SystemClock").uptimeMillis(),i=n.$new(o,o,0,e,0),s=n.$new(o,o,1,e,0);t.dispatchMediaButtonEvent(i),t.dispatchMediaButtonEvent(s)}catch(n){S(`dispatch_controller_media_key_failed key=${e} error=${n}`)}}function vh(t){try{let e=w.use("android.view.KeyEvent"),r=w.use("android.os.SystemClock").uptimeMillis(),o=e.$new(r,r,0,t,0),i=e.$new(r,r,1,t,0);try{return He.dispatchMediaKeyEventAsSystemService(o),He.dispatchMediaKeyEventAsSystemService(i),!0}catch(a){try{return He.dispatchMediaKeyEvent(o,!1),He.dispatchMediaKeyEvent(i,!1),!0}catch(l){S(`dispatch_media_session_key_failed key=${t} asSystem=${a} direct=${l}`)}}let s=w.use("android.media.AudioManager"),c=w.cast(Ue.getSystemService("audio"),s);return c.dispatchMediaKeyEvent(o),c.dispatchMediaKeyEvent(i),!0}catch(e){return S(`dispatch_system_media_key_failed key=${t} error=${e}`),!1}}function Sh(t){try{let e=t.getPlaybackState();return e?V(e.getActions()):"no_state"}catch(e){return`actions_error:${e}`}}function ya(t){try{let e=t.getMetadata(),n=oe(e,"android.media.metadata.TITLE")||oe(e,"android.media.metadata.DISPLAY_TITLE")||$e(e,"title"),r=oe(e,"android.media.metadata.ARTIST")||oe(e,"android.media.metadata.ALBUM_ARTIST")||$e(e,"subtitle");return`${V(t.getPackageName())}|${n}|${r}|${Un(e,"android.media.metadata.DURATION")}`}catch{return"content_unknown"}}function Xe(t,e){vh(e),ga(t,e)}function Io(t,e,n,r){let o=null;try{o=w.retain(t)}catch{o=t}setTimeout(()=>{w.perform(()=>{try{let i=et(o),s=ya(o);e==="play_pause"?n===3&&i===3?(Xe(o,127),S(`control_fallback action=pause stateStill=${i}`)):n!==3&&i!==3&&(Xe(o,126),ga(o,85),S(`control_fallback action=play stateStill=${i}`)):e==="next"&&s===r?(Xe(o,87),S("control_fallback action=next contentUnchanged=true")):e==="previous"&&s===r&&(Xe(o,88),S("control_fallback action=previous contentUnchanged=true")),dt(`control_fallback_${e}`,250)}catch(i){S(`control_fallback_failed action=${e} error=${i}`)}finally{try{o&&o.$dispose&&o.$dispose()}catch{}}})},500)}function wh(t){w.perform(()=>{try{let e=te||Vn();if(!e)return;let n=V(e.getPackageName()),r=et(e),o=ya(e),i=e.getTransportControls();if(t==="previous"){try{i.skipToPrevious()}catch(s){S(`transport_previous_failed error=${s}`),Xe(e,88)}Io(e,t,r,o)}else if(t==="next"){try{i.skipToNext()}catch(s){S(`transport_next_failed error=${s}`),Xe(e,87)}Io(e,t,r,o)}else if(t==="play_pause"){if(r===3)try{i.pause()}catch(s){S(`transport_pause_failed error=${s}`),Xe(e,127)}else try{i.play()}catch(s){S(`transport_play_failed error=${s}`),Xe(e,126)}Io(e,t,r,o)}S(`control action=${t} pkg=${n} stateBefore=${r} actions=${Sh(e)} transportFirst=true`),dt(`control_${t}`,250)}catch(e){S(`control_failed action=${t} error=${e}`)}})}function ut(t,e){let n=xe();if(Js===t&&n-Gs<300){S(`control_duplicate_ignored action=${t} source=${e}`);return}Js=t,Gs=n,S(`control_dispatch action=${t} source=${e}`),wh(t)}function ba(){w.perform(()=>{try{let t=te||Vn();if(!t)return;let e=V(t.getPackageName());try{let o=t.getSessionActivity();if(o){o.send(),S(`launch_by_session_activity pkg=${e}`);return}}catch(o){S(`session_activity_send_failed pkg=${e} error=${o}`)}let r=Ue.getPackageManager().getLaunchIntentForPackage(e);r?(r.addFlags(268435456),Ue.startActivity(r),S(`launch_by_package_intent pkg=${e}`)):S(`launch_intent_missing pkg=${e}`)}catch(t){S(`launch_failed error=${t}`)}})}function Ea(t){let e=Ct(t);return e?e.endsWith("/btn_previous")||e.endsWith("/rl_previous")||e.endsWith("/media_previous_song")?"previous":e.endsWith("/btn_next")||e.endsWith("/rl_next")||e.endsWith("/media_next_song")?"next":e.endsWith("/btn_play_or_pause")||e.endsWith("/rl_play_or_pause")||e.endsWith("/media_pause_song")?"play_pause":e.endsWith("/iv_cover")||e.endsWith("/media_main_view")||e.endsWith("/media_icon_cover")||e.endsWith("/media_fun")||e.endsWith("/rr_media_status")?"launch":"":""}function Co(t,e,n){if(!t)return!1;try{if(Number(t.getVisibility())!==0||!t.isShown())return!1;let r=w.array("int",[0,0]);t.getLocationOnScreen(r);let o=Number(r[0]),i=Number(r[1]),s=o+Number(t.getWidth()),c=i+Number(t.getHeight());return e>=o&&e<=s&&n>=i&&n<=c}catch{return!1}}function ea(t){if(!Pe())return"";try{let e=Number(t.getRawX()),n=Number(t.getRawY());if(Co(b.previous,e,n))return"previous";if(Co(b.play,e,n))return"play_pause";if(Co(b.next,e,n))return"next"}catch(e){S(`dockbar_touch_hit_test_failed error=${e}`)}return""}function Th(){if(js)return;let e=w.use("android.view.View").performClick.overload();e.implementation=function(){try{if(te){let n=Ea(this);if(n==="previous"||n==="next"||n==="play_pause")return ut(n,"perform_click"),!0;if(n==="launch")return ba(),!0}}catch(n){S(`perform_click_hook_error error=${n}`)}return e.call(this)},js=!0,S("performClick_hook_installed controls=previous,next,play_pause cover_launch")}function Ih(){if(!Fs)try{let e=w.use("android.view.View").dispatchTouchEvent.overload("android.view.MotionEvent");e.implementation=function(n){let r=e.call(this,n);try{if(te&&Number(n.getAction())===1){let o=Ea(this),i="dispatch_touch_event";if(Pe()&&o!=="previous"&&o!=="next"&&o!=="play_pause"){let s=ea(n);s&&(o=s,i="dockbar_touch_hit_test")}else o||(o=ea(n),i="dockbar_touch_hit_test");if(o==="previous"||o==="next"||o==="play_pause")return ut(o,i),!0}}catch(o){S(`dispatch_touch_hook_error error=${o}`)}return r},Fs=!0,S("dispatchTouchEvent_hook_installed controls=previous,next,play_pause")}catch(t){S(`install_dispatch_touch_hook_failed error=${t}`)}}function xo(){try{let t=te||Vn();return!!(t&&Bo(t))}catch{return!1}}function Ch(){if(!zs)try{let t=w.use("com.sgmw.dockbar.island.IslandCardViewModel"),e=t.onPlayAndPause.overload("android.view.View"),n=t.onSkipToPrevious.overload("android.view.View"),r=t.onSkipToNext.overload("android.view.View");e.implementation=function(o){try{if(xo()){ut("play_pause","island_view_model");return}}catch(i){S(`island_play_pause_redirect_failed error=${i}`)}return e.call(this,o)},n.implementation=function(o){try{if(xo()){ut("previous","island_view_model");return}}catch(i){S(`island_previous_redirect_failed error=${i}`)}return n.call(this,o)},r.implementation=function(o){try{if(xo()){ut("next","island_view_model");return}}catch(i){S(`island_next_redirect_failed error=${i}`)}return r.call(this,o)},zs=!0,S("island_card_view_model_control_hook_installed controls=previous,next,play_pause")}catch(t){S(`install_island_card_view_model_control_hook_failed error=${t}`)}}function xh(){if(!Cn)try{let t=w.use("android.media.session.MediaSessionManager$OnActiveSessionsChangedListener"),e=`${Uo}_sessions`.replace(/[^A-Za-z0-9_]/g,"_");Cn=w.registerClass({name:`com.lingfans.frida.SystemUiThirdPartyMusicSessions_${e}`,implements:[t],methods:{onActiveSessionsChanged(s){try{let c=s?Number(s.size()):0;S(`active_sessions_changed count=${c}`)}catch{}dt("active_sessions_changed")}}}).$new();let r=w.use("android.os.Handler"),o=w.use("android.os.Looper"),i=r.$new(o.getMainLooper());try{He.addOnActiveSessionsChangedListener(Cn,null,i)}catch(s){try{He.addOnActiveSessionsChangedListener(Cn,null)}catch(c){throw new Error(`three_arg=${s}; two_arg=${c}`)}}S("active_sessions_listener_installed")}catch(t){S(`install_active_sessions_listener_failed error=${t}`)}}w.perform(()=>{try{let t=w.use("android.os.SystemProperties");if(S(`agent_start id=${Uo}`),S(`java_available android=${t.get("ro.build.version.release","")} sdk=${t.get("ro.build.version.sdk","")} pid=${Process.id}`),Vp(t)){Hs(),S(`already_installed version=${Mn} pid=${Process.id}`);return}let e=w.use("android.app.ActivityThread");try{let r=e.currentApplication();r&&(Ue=r.getApplicationContext())}catch{}Ue||(Ue=e.currentActivityThread().getSystemContext()),S(`context_package=${V(Ue.getPackageName())}`);let n=w.use("android.media.session.MediaSessionManager");He=w.cast(Ue.getSystemService("media_session"),n),Th(),Ih(),Ch(),xh(),ph(),ma("startup"),Hs(),S(`hooks_installed version=${Mn} profile=${Do} pid=${Process.id}`)}catch(t){S(`agent_start_failed error=${t}`)}});})();
/* LINGFANS_SCRIPT_ID: systemui_third_party_music_f410s_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_third_party_music_f410s_hook@9663ab5fb28378ab */
/* LINGFANS_PLAN_BINDING: plan.systemui_3p_music|runtime.systemui_3p_music.20af5d54ef6507c */
