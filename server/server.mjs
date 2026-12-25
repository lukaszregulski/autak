import{createRequire as _r}from'module';const require=_r(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key2) => {
            let value = params[key2];
            if (value.length > 1) {
              throw new Error(`Parameter "${key2}" must have only a single value`);
            }
            value = value[0];
            if (key2 === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key2}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key2}": ${value}`
                );
              }
            } else if (key2 === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key2}": ${value}`
                );
              }
              value = +value;
            } else if (key2 === "client_no_context_takeover" || key2 === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key2}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key2}"`);
            }
            params[key2] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key2 = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key2] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key2];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key2 = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key2] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key2];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes: randomBytes2, createHash } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket3 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket3, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket3.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket3, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket3.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket3, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket3.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket3, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket3.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket3.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket3.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket3.prototype.addEventListener = addEventListener;
    WebSocket3.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket3;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key2 = randomBytes2(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key2,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key3, value] of Object.entries(headers)) {
              options.headers[key3.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location2 = res.headers.location;
        const statusCode = res.statusCode;
        if (location2 && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location2, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location2}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket3.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key2 + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket3.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket3.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket3.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket3.CLOSED) return;
      if (websocket.readyState === WebSocket3.OPEN) {
        websocket._readyState = WebSocket3.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket3.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket3.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket3.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket3 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open2() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open2() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket3 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket3,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key2 = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key2 === void 0 || !keyRegex.test(key2)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key2,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key2, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key2, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key2 + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// server/main.mjs
import path from "path";
import fs2 from "fs";
import { fileURLToPath } from "url";

// server/relay.mjs
import http from "http";
import fs from "fs";
import os from "os";
import { randomBytes, randomInt } from "crypto";

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// src/util.js
var clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
var lerp = (a, b, t) => a + (b - a) * t;
var sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var angDiff = (a, b) => {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};
function rng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  f.r = (a2, b) => a2 + (b - a2) * f();
  f.pick = (a2) => a2[Math.floor(f() * a2.length)];
  return f;
}
var P = new Uint8Array(512);
{
  const r = rng(1337), p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
}
var G = [...Array(16)].map((_, i) => [Math.cos(i * Math.PI / 8), Math.sin(i * Math.PI / 8)]);
function noise(x, y, per = 0) {
  let X = Math.floor(x), Y = Math.floor(y);
  const fx = x - X, fy = y - Y, u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const h = (i, j) => {
    let a = X + i, b = Y + j;
    if (per) {
      a = (a % per + per) % per;
      b = (b % per + per) % per;
    }
    const g = G[P[P[a & 255] + b & 255] & 15];
    return g[0] * (fx - i) + g[1] * (fy - j);
  };
  return lerp(lerp(h(0, 0), h(1, 0), u), lerp(h(0, 1), h(1, 1), u), v) * 1.5;
}
function fbm(x, y, o = 4, per = 0, g = 0.5) {
  let s2 = 0, a = 1, n = 0;
  for (let i = 0; i < o; i++) {
    s2 += a * noise(x, y, per);
    n += a;
    a *= g;
    x *= 2;
    y *= 2;
    per *= 2;
  }
  return s2 / n;
}
function ridge(x, y, o = 4, per = 0) {
  let s2 = 0, a = 1, n = 0;
  for (let i = 0; i < o; i++) {
    const v = 1 - Math.abs(noise(x, y, per)) * 1.6;
    s2 += a * v * v;
    n += a;
    a *= 0.5;
    x *= 2;
    y *= 2;
    per *= 2;
  }
  return s2 / n;
}
function polySmooth(pts, step = 2, closed = true, sigma = 5) {
  const n = pts.length, raw = [];
  const arc = [];
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    if (!closed && (i == 0 || i == n - 1)) {
      arc.push(null);
      continue;
    }
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    let ux = a[0] - p[0], uz = a[1] - p[1], vx = b[0] - p[0], vz = b[1] - p[1];
    const lu = Math.hypot(ux, uz), lv = Math.hypot(vx, vz);
    ux /= lu;
    uz /= lu;
    vx /= lv;
    vz /= lv;
    const cos = clamp(ux * vx + uz * vz, -1, 1);
    if (cos < -0.99999) {
      arc.push(null);
      continue;
    }
    const half = Math.acos(cos) / 2;
    let t = (p[3] || 30) / Math.tan(half), r = p[3] || 30;
    const mx = Math.min(lu, lv) * 0.499;
    if (t > mx) {
      t = mx;
      r = t * Math.tan(half);
    }
    arc.push({ ux, uz, vx, vz, t, r, half });
  }
  const push = (x, z, y) => raw.push([x, z, y]);
  for (let i = 0; i < n; i++) {
    const p = pts[i], A = arc[i];
    if (!A) {
      push(p[0], p[1], p[2]);
      continue;
    }
    const bx = A.ux + A.vx, bz = A.uz + A.vz, bl = Math.hypot(bx, bz) || 1, d = A.r / Math.sin(A.half), cx = p[0] + bx / bl * d, cz = p[1] + bz / bl * d;
    const s2 = [p[0] + A.ux * A.t - cx, p[1] + A.uz * A.t - cz], e = [p[0] + A.vx * A.t - cx, p[1] + A.vz * A.t - cz];
    const a0 = Math.atan2(s2[1], s2[0]);
    const da = angDiff(Math.atan2(e[1], e[0]), a0), k = Math.max(2, Math.ceil(Math.abs(da) * A.r / 2));
    for (let j2 = 0; j2 <= k; j2++) {
      const a = a0 + da * j2 / k;
      push(cx + Math.cos(a) * A.r, cz + Math.sin(a) * A.r, p[2]);
    }
  }
  const L = [0];
  const m = raw.length;
  for (let i = 1; i <= (closed ? m : m - 1); i++) {
    const a = raw[i - 1], b = raw[i % m];
    L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const tot = L[L.length - 1], N2 = Math.round(tot / step), out = [];
  let j = 0;
  for (let i = 0; i < N2 + (closed ? 0 : 1); i++) {
    const s2 = tot * i / N2;
    while (j < L.length - 2 && L[j + 1] < s2) j++;
    const a = raw[j], b = raw[(j + 1) % m], t = (s2 - L[j]) / Math.max(1e-6, L[j + 1] - L[j]);
    out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]);
  }
  const sm = (k, sig) => {
    const w = [], R = Math.ceil(sig * 2.5 / step);
    for (let i = -R; i <= R; i++) w.push(Math.exp(-((i * step) ** 2) / (2 * sig * sig)));
    const c = out.map((o) => o[k]), M = out.length;
    for (let i = 0; i < M; i++) {
      let s2 = 0, ws = 0;
      for (let q = -R; q <= R; q++) {
        let u = i + q;
        if (closed) u = (u + M) % M;
        else if (u < 0 || u >= M) continue;
        s2 += c[u] * w[q + R];
        ws += w[q + R];
      }
      out[i][k] = s2 / ws;
    }
  };
  sm(0, sigma);
  sm(1, sigma);
  sm(2, 14);
  if (!closed) {
    out[0][0] = pts[0][0];
    out[0][1] = pts[0][1];
  }
  return out;
}

// src/maps.js
var N = (x, z, s2, o = 4) => fbm(x / s2 + 7.3, z / s2 - 3.1, o);
var domes = (x, y) => {
  let s2 = 0, a = 1, n = 0;
  for (let i = 0; i < 3; i++) {
    const v = 1.13 - Math.sqrt(noise(x, y) ** 2 + 0.06) * 1.6;
    s2 += a * v * v;
    n += a;
    a *= 0.42;
    x *= 2;
    y *= 2;
  }
  return s2 / n;
};
var HS = 0.58;
var hp = (x, y) => [(x - 905) * HS, (y - 640) * HS];
var H = (a) => a.map(([x, y, r]) => [...hp(x, y), 0.5, r]);
var MAPS = [
  {
    id: "coast",
    sqK: 0.017,
    sqAdd: [["pinch", 317, -8], ["pinch", -226, -10]],
    name: "Heronwick Coast",
    sub: "Beach, river bridges and flower meadows",
    weather: "sun",
    env: "summer",
    laps: 3,
    hedge: true,
    track: [[-320, 300, 10, 60], [232, 300, 8, 22], [226, 246, 8, 16], [122, 252, 10.5, 15], [112, 216, 12, 15], [196, 206, 11.5, 20], [222, 166, 10, 18], [140, 170, 13, 14], [120, 136, 14, 15], [196, 104, 11, 18], [268, 100, 5, 16], [258, 36, 5, 26], [318, -40, 5, 46], [292, -158, 5, 19], [212, -128, 8, 18], [190, -215, 12, 30], [95, -240, 17, 30], [34, -168, 20, 30], [34, -104, 20.5, 60], [40, -14, 18, 34], [142, -14, 15, 34], [142, -104, 13, 34], [34, -104, 12.5, 60], [-40, -120, 12.5, 40], [-72, -215, 12.5, 40], [-190, -250, 6.5, 45], [-238, -150, 3.6, 30], [-150, -88, 4.6, 26], [-165, -5, 8, 26], [-290, -20, 11, 45], [-375, 90, 12, 50], [-385, 230, 12, 50]],
    heroes: [["birch", 282, 113, 2.1], ["birch", 287, 94, 1.5], ["palm", 290, 84, 1.2], ["birch", 228, 114, 1.3]],
    jumps: [[60, 300, 2.3]],
    dirt: [[-190, -245, -165, -60]],
    flood: [[262, 98, 26]],
    river: [{ w: 27, pts: [[-184, -172, 0], [-178, -166, 0], [-172, -160, 0]].map((p) => [p[0], p[1], 0, 20]) }, { w: 13, pts: [[-260, -460, 3], [-125, -330], [-130, -170], [-60, -40], [-80, 80], [30, 175], [70, 240], [120, 420], [260, 470]].map((p) => [p[0], p[1], 0, 70]) }],
    h(x, z) {
      let h = 13 + N(x, z, 210) * 17 + N(x, z, 60, 3) * 3;
      const c = 265 + 30 * Math.sin(z / 130) + 18 * Math.sin(z / 47);
      const s2 = sstep(0, 150, x - c);
      h = lerp(h, 2.6 + N(x, z, 40, 2) * 1.2, sstep(c - 105, c - 38, x));
      h = lerp(h, -9, s2);
      const r = Math.hypot(x + 100, z);
      h += sstep(430, 900, r) * (1 - s2) * (50 + 70 * ridge(x / 400, z / 400, 3));
      return h;
    }
  },
  {
    id: "gorge",
    sqK: 0.013,
    name: "Thunder Gorge",
    sub: "Canyon river, waterfall and steaming geysers",
    weather: "rain",
    env: "gorge",
    laps: 3,
    track: [[-300, -290, 22, 50], [238, -300, 24, 19], [232, -258, 25, 17], [112, -262, 27, 15], [108, -226, 28, 15], [196, -214, 26.5, 16], [218, -176, 25, 16], [128, -172, 23, 14], [104, -132, 22, 16], [206, -116, 20.5, 17], [196, -72, 19, 17], [120, -60, 18, 20], [132, -6, 17, 20], [230, -20, 16, 26], [325, 45, 15, 40], [320, 190, 12, 45], [270, 238, 11.5, 34], [196, 238, 11, 60], [106, 238, 12, 32], [106, 126, 14, 32], [196, 126, 16.5, 32], [196, 238, 18.6, 60], [196, 304, 17, 34], [90, 306, 13.5, 60], [-30, 300, 11, 40], [-170, 300, 12, 40], [-225, 215, 15, 28], [-140, 150, 18, 24], [-168, 72, 18, 18], [-296, 66, 20, 15], [-304, 30, 20.5, 15], [-196, 24, 21.5, 15], [-188, -12, 28.5, 15], [-286, -18, 30.5, 15], [-296, -56, 32, 15], [-196, -62, 32.5, 18], [-196, -128, 30.5, 20], [-345, -160, 25, 38]],
    heroes: [["maple", 118, -313, 1.75], ["maple", 169, 284, 1.5], ["birch", 174, 269, 1.5], ["maple", 146, 274, 1.7], ["conifer", 139, 268, 1.5], ["maple", 158, 260, 1.3], ["maple", 171, 212, 1.5], ["birch", 162, 204, 1.7], ["maple", 156, 212, 1.4], ["conifer", 176, 202, 1.6], ["birch", 166, 215, 1.2], ["maple", 150, -315, 1.6], ["maple", 92, -282, 1.3], ["maple", 168, -281, 1.2], ["birch", 170, -242, 1.7], ["birch", 150, -241, 1.3], ["birch", 196, -193, 1.5]],
    redStart: 1,
    jumps: [[-60, 300, 2.4], [176, -259, 2.1]],
    via: [[-204, -13, -280, -18, 9]],
    dirt: [[-230, -134, -330, -200]],
    shift: 232,
    river: [{ w: 15, pts: [[-60, -215, 0], [-50, -160], [36, -118], [80, -44], [-6, 60], [10, 200], [130, 320], [110, 480]].map((p) => [p[0], p[1], 0, 70]) }, { w: 24, pts: [[250, 130, 0], [262, 128, 0]].map((p) => [p[0], p[1], 0, 20]) }],
    falls: { x: -60, z: -222, h: 34, w: 24, dir: [0.05, 1] },
    h(x, z) {
      let h = 22 + N(x, z, 170) * 22 + (ridge(x / 150, z / 150, 4) - 0.55) * 26;
      const r = Math.hypot(x, z);
      h += sstep(330, 640, r) * (60 + 90 * ridge(x / 330, z / 330, 4));
      const f = Math.hypot(x + 60, (z + 262) * 0.9);
      h += sstep(110, 20, f) * 18;
      return Math.max(h, 3);
    }
  },
  {
    id: "frost",
    sqK: 0.011,
    name: "Frostpeak Pass",
    sub: "Snow storms, a frozen lake and alpine cabins",
    weather: "snow",
    env: "winter",
    laps: 3,
    track: [[-250, 310, 12, 60], [150, 315, 12, 60], [300, 280, 14, 50], [330, 150, 20, 45], [318, 92, 23, 22], [205, 120, 22, 16], [196, 80, 21, 16], [262, 54, 23, 16], [254, 14, 24, 16], [168, 36, 21, 17], [152, 112, 18, 20], [92, 150, 16, 24], [90, 50, 18, 26], [140, -24, 23, 24], [200, -40, 26, 26], [325, -80, 33, 45], [300, -230, 38, 45], [170, -275, 38, 40], [110, -190, 34, 26], [150, -105, 30, 24], [96, -62, 27, 30], [34, -62, 25.5, 60], [-58, -62, 24.5, 34], [-58, 32, 26, 34], [34, 32, 29, 34], [34, -62, 33, 60], [30, -160, 34, 34], [-40, -262, 33, 38], [-180, -300, 30, 50], [-310, -230, 25, 45], [-300, -110, 20, 30], [-190, -120, 18, 28], [-150, -20, 14, 30], [-260, 30, 12, 35], [-350, 120, 11, 45], [-350, 260, 11, 45]],
    jumps: [[125, 315, 2.1]],
    river: [{ w: 62, pts: [[-120, 150, 0], [-90, 175, 0], [-60, 190, 0]].map((p) => [p[0], p[1], 0, 20]) }, { w: 9, pts: [[-60, 190, 0], [30, 235], [30, 350], [80, 480]].map((p) => [p[0], p[1], 0, 40]) }],
    h(x, z) {
      let h = 20 + N(x, z, 190) * 20 + (ridge(x / 170, z / 170, 4) - 0.55) * 20 + sstep(200, -330, z) * 12;
      const r = Math.hypot(x, z);
      h += sstep(330, 700, r) * (80 + 190 * ridge(x / 420, z / 420, 5));
      return Math.max(h, 3);
    }
  },
  {
    id: "arena",
    name: "Marigold Stadium",
    sub: "Through the tunnels and around the pitch",
    weather: "sun",
    env: "city",
    city: 1,
    laps: 3,
    allConcrete: true,
    runoff: 1.6,
    via: [[242, -236, -122, -233, 7]],
    // enters the bowl under the south stand, laps the pitch, leaves under the north stand
    track: [[-180, 300, 0.6, 55], [190, 300, 0.6, 55], [330, 270, 0.6, 45], [330, 120, 0.6, 40], [270, 60, 0.6, 30], [250, -10, 0.6, 26], [90, -12, 0.3, 24], [88, 56, 0.3, 24], [-94, 56, 0.3, 24], [-94, -56, 0.3, 24], [20, -56, 0.3, 22], [40, -150, 0.6, 22], [40, -246, 0.6, 60], [40, -352, 0.6, 40], [200, -358, 0.6, 60], [340, -352, 0.6, 42], [336, -236, 0.6, 42], [230, -236, 1.4, 60], [90, -246, 7.8, 60], [-10, -246, 7.8, 60], [-130, -232, 1.2, 40], [-230, -230, 0.6, 40], [-320, -150, 0.6, 45], [-250, -60, 0.6, 30], [-255, 40, 0.6, 30], [-330, 100, 0.6, 40], [-320, 290, 0.6, 55]],
    jumps: [[130, 300, 1.7]],
    river: [],
    h(x, z) {
      return 0.1 + sstep(420, 800, Math.hypot(x, z)) * 6;
    }
  },
  {
    id: "huta",
    name: "Steelworks",
    sub: "A central square, rose gardens and grand avenues",
    weather: "sun",
    env: "huta",
    city: 1,
    laps: 3,
    size: 1040,
    runoff: 2.4,
    posts: true,
    track: H([[150, 812, 30], [600, 890, 120], [985, 950, 60], [1150, 975, 34], [1185, 800, 34], [1420, 690, 120], [1690, 592, 30], [1610, 398, 40], [1400, 372, 100], [1185, 345, 28], [1112, 775, 24], [1e3, 772, 40], [760, 470, 140], [545, 235, 60], [440, 150, 40], [190, 290, 50]]),
    jumps: [],
    river: [],
    h(x, z) {
      return 0.1 + sstep(520, 900, Math.hypot(x, z)) * 8;
    }
  },
  {
    id: "egypt",
    name: "Pharaoh Sands",
    sub: "Pyramids, a temple, dunes and an oasis",
    weather: "sun",
    env: "desert",
    laps: 3,
    cam: { near: [46, 34, 24, 45], high: [60, 43, 33, 46], far: [84, 62, 42, 46] },
    // a flatter look than elsewhere, so the pyramids stand in the picture
    track: [[-300, 300, 8, 55], [190, 300, 8, 45], [298, 268, 8, 36], [318, 120, 8, 36], [258, 92, 8, 20], [178, 84, 8, 18], [172, 20, 8, 22], [236, -14, 9, 20], [332, -50, 10, 34], [332, -230, 11, 45], [220, -306, 13, 34], [96, -280, 14, 26], [84, -196, 13, 22], [118, -126, 11, 20], [84, -76, 10, 18], [-30, -74, 9, 20], [-46, -190, 12, 28], [-110, -286, 14, 34], [-300, -286, 13, 45], [-352, -190, 12, 40], [-318, -92, 11, 24], [-222, -74, 10, 20], [-214, -22, 9, 20], [-88, -24, 8, 20], [-46, 44, 8, 24], [-46, 150, 8, 60], [-46, 236, 8, 34], [46, 236, 9.5, 34], [46, 150, 13, 34], [-46, 150, 15.6, 60], [-138, 164, 12, 30], [-214, 128, 9, 20], [-300, 60, 9, 24], [-368, 112, 9, 34], [-372, 226, 8, 45]],
    jumps: [[40, 300, 2]],
    dirt: [[84, -76, -46, -150], [-300, 60, -214, 128]],
    river: [{ w: 21, pts: [[226, 180, 0], [236, 184, 0], [248, 182, 0]].map((p) => [p[0], p[1], 0, 20]) }],
    h(x, z) {
      const flat = (a, b, r0, r1) => sstep(r1, r0, Math.hypot(x - a, z - b));
      let p = Math.max(flat(85, 11, 74, 127), flat(-115, -92, 60, 102), flat(24, -221, 50, 85), flat(352, 26, 56, 95), flat(-114, 236, 43, 74), flat(-320, -370, 81, 138), flat(407, -225, 68, 117), flat(-263, -186, 26, 60), flat(-141, 86, 24, 60), flat(236, 182, 30, 70));
      const r = Math.hypot(x, z), far = sstep(330, 700, r), D = (s2, w, a) => {
        const u = (x * 0.82 + z * 0.57) / s2 + N(x, z, s2 * 2.1, 3) * 1.5 + a, f = u - Math.floor(u), cr = 0.35 + 0.65 * sstep(-0.25, 0.35, noise(x / (s2 * 1.3) + a * 7, z / (s2 * 1.3)));
        return (f < 0.74 ? (1 - Math.cos(f / 0.74 * Math.PI)) / 2 : 1 - sstep(0, 1, (f - 0.74) / 0.26)) * w * cr;
      };
      let h = 7 + N(x, z, 220) * 7 + (D(74, 8.5, 0) + D(31, 1.7, 0.4)) * (1 - p * 0.93);
      h += far * (8 + D(210, 46, 0.2) + N(x, z, 300) * 20);
      const c = Math.hypot((x - 236) * 0.86, z - 182);
      h = lerp(1.6 + c * 0.03, h, sstep(24, 62, c));
      for (const [a, b, w, r3] of [[85, 11, 120, 0], [-115, -92, 96, 0], [24, -221, 80, 0.3], [352, 26, 90, 0], [-114, 236, 70, 0.22], [-320, -370, 130, 0.2], [407, -225, 110, 0]]) {
        const C = Math.cos(r3), S = Math.sin(r3), u = (x - a) * C - (z - b) * S, v = (x - a) * S + (z - b) * C, d = Math.max(Math.abs(u), Math.abs(v)) - w / 2;
        if (d < 17 && d > -10) h += sstep(17, 1, d) * Math.max(0, noise(u / 29 + a, v / 29) + 0.3) * 3.4;
      }
      return Math.max(h, 0.8);
    }
  },
  {
    id: "paris",
    name: "Paris",
    sub: "Under the Eiffel Tower and over the Seine",
    weather: "rain",
    env: "paris",
    city: 1,
    laps: 3,
    size: 1040,
    runoff: 1.8,
    posts: true,
    // the tower stands at (0,-20); the track runs between its legs along x=0
    // north loop: over the avenue on a bridge, round, and down through the tunnel that opens onto the tower; south of the river a lap round the arch, leaving over its own entry
    track: [[-330, 300, 4.4, 50], [330, 300, 4.4, 60], [425, 232, 4.4, 40], [418, 60, 4.4, 40], [424, -60, 4.4, 40], [392, -196, 4.4, 40], [262, -262, 4.4, 24], [222, -164, 4.4, 20], [140, -172, 4.8, 26], [112, -244, 9, 30], [0, -244, 12, 60], [-90, -244, 11, 60], [-196, -250, 6, 40], [-190, -330, 4.4, 60], [-176, -436, 4.4, 42], [0, -436, 4.4, 46], [0, -190, 4.4, 60], [0, 120, 4.4, 60], [0, 150, 4.4, 30], [100, 146, 4.4, 60], [158, 146, 4.4, 26], [158, 176, 4.4, 60], [158, 252, 4.4, 38], [234, 252, 6, 38], [234, 176, 10, 38], [158, 176, 12, 60], [50, 198, 8.4, 60], [-60, 206, 4.4, 60], [-120, 210, 4.4, 60], [-330, 190, 4.4, 40], [-440, 206, 4.4, 34], [-425, 300, 4.4, 34]],
    via: [[140, -172, -196, -250, 7], [234, 250, -60, 206, 7]],
    tunnel: { from: [0, -374], to: [0, -306], lead: 34, b: 13, h: 4.8, view: { x: 0, y: 86, z: -20, len: 120, fov: 58 } },
    jumps: [],
    river: [{ w: 24, pts: [[-640, 140, 0], [-300, 118, 0], [0, 104, 0], [300, 86, 0], [640, 50, 0]].map((p) => [p[0], p[1], 0, 120]) }],
    h(x, z) {
      return 4 + sstep(560, 900, Math.hypot(x, z)) * 14;
    }
  },
  {
    id: "china",
    name: "Dragon Wall",
    sub: "The Great Wall, skyscrapers, a metro in the air and drones",
    weather: "sun",
    env: "china",
    laps: 3,
    size: 1e3,
    track: [[-300, 312, 8, 55], [262, 312, 8, 45], [352, 262, 8, 34], [340, 140, 8, 30], [252, 96, 8, 20], [214, 186, 8, 18], [122, 196, 8, 18], [92, 84, 9, 22], [166, 14, 12, 24], [300, -24, 20, 34], [352, -140, 29, 34], [246, -206, 36, 26], [150, -120, 39, 24], [52, -196, 42, 24], [-54, -112, 40.5, 60], [-124, -57, 39, 34], [-58, 6, 36, 34], [12, -54, 33.4, 34], [-54, -112, 33, 60], [-160, -206, 31, 28], [-304, -186, 26, 34], [-346, -72, 20, 28], [-226, -34, 15, 22], [-204, 52, 11, 22], [-330, 104, 8, 28], [-398, 214, 8, 40]],
    jumps: [[60, 312, 1.8]],
    river: [{ w: 15, pts: [[-520, 20, 0], [-420, 30], [-280, 24], [-110, 40], [10, 20], [30, 120], [-60, 180], [-90, 260], [-60, 420], [-40, 520]].map((p) => [p[0], p[1], 0, 60]) }],
    // city plain in the south, steep green ridges in the north; the wall follows one long crest near z=-326
    h(x, z) {
      const u = sstep(70, -230, z + N(x, z, 160) * 40), crest = -326 + 44 * Math.sin(x / 92) + 20 * Math.sin(x / 37 + 1), d = (z - crest) / (z > crest ? 108 : 90), e = Math.exp(-d * d), so = sstep(0, 220, z);
      let h = 7 + N(x, z, 150) * 3 * (1 - u) + u * (21 + N(x, z, 120) * 17 * (1 - 0.5 * e) + (ridge(x / 130, z / 130, 3) - 0.5) * 19 * (1 - e));
      h += u * 62 * e * (1 + 0.2 * Math.sin(x / 58 + 2) + 0.09 * Math.sin(x / 23));
      const r = Math.hypot(x, z);
      h += sstep(540, 900, r) * lerp(1, 0.04, so) * (70 + 130 * domes(x / 360, z / 360)) * (1 + 0.22 * N(x * 0.8 + z * 0.6, z * 0.8 - x * 0.6, 97, 2));
      return Math.max(h, 3);
    }
  },
  {
    id: "ny",
    name: "New York",
    sub: "Through Central Park and the street canyons",
    weather: "sun",
    env: "ny",
    city: 1,
    laps: 3,
    size: 1040,
    runoff: 1.8,
    posts: true,
    via: [[436, -160, 352, -370, 7]],
    // the park is the rectangle x -240..260, z -330..230
    track: [[-330, 322, 3.4, 55], [290, 322, 3.4, 45], [352, 270, 3.4, 34], [346, 50, 3.4, 34], [262, 8, 3.4, 28], [176, 78, 3.4, 24], [92, 34, 3.4, 26], [60, -60, 3.4, 24], [-30, -104, 3.4, 24], [24, -190, 3.4, 24], [124, -150, 3.4, 24], [196, -216, 3.4, 30], [338, -232, 3.4, 60], [436, -232, 3.4, 36], [436, -138, 4, 36], [338, -138, 7.5, 36], [338, -232, 10.9, 60], [352, -380, 3.6, 40], [110, -424, 3.4, 45], [-70, -392, 3.4, 34], [-104, -262, 3.4, 28], [-196, -206, 3.4, 28], [-160, -92, 3.4, 24], [-226, -10, 3.4, 28], [-352, -24, 3.4, 34], [-364, 236, 3.4, 44], [-404, 300, 3.4, 20]],
    jumps: [],
    river: [{ w: 34, pts: [[-60, 60, 0], [-30, 76, 0], [-6, 96, 0]].map((p) => [p[0], p[1], 0, 20]) }, { w: 12, pts: [[-6, 96, 0], [70, 100, 0], [110, 130, 0]].map((p) => [p[0], p[1], 0, 30]) }, { w: 36, pts: [[150, -60, 0], [168, -50, 0], [176, -40, 0]].map((p) => [p[0], p[1], 0, 20]) }, { w: 23, pts: [[-2, -30, 0], [14, -42, 0], [32, -32, 0]].map((p) => [p[0], p[1], 0, 20]) }, { w: 11, pts: [[7, -117, 0], [21, -127, 0], [34, -137, 0]].map((p) => [p[0], p[1], 0, 30]) }],
    h(x, z) {
      const pk = sstep(0, 26, Math.min(x + 240, 260 - x, z + 330, 230 - z));
      return 3 + pk * (1.2 + N(x, z, 60) * 4.4);
    }
  },
  {
    id: "xmas",
    name: "Christmas Poland",
    sub: "Palace of Culture, Wawel and the frozen pier in Sopot",
    weather: "snow",
    env: "winter",
    look: "xmas",
    laps: 3,
    size: 1040,
    frozenSea: 1,
    thin: 0.42,
    // Warsaw in the south-east, Krakow in the west, the frozen Baltic along the north edge
    track: [[-330, 332, 6, 55], [330, 332, 6, 55], [392, 262, 6, 45], [376, 84, 6, 34], [262, 34, 6, 28], [150, 62, 6, 26], [42, 34, 6, 26], [42, -56, 6, 60], [42, -140, 6.5, 32], [-38, -140, 8, 32], [-38, -56, 11, 32], [42, -56, 13.6, 60], [160, -78, 8, 40], [322, -84, 6, 34], [402, -176, 6, 40], [372, -296, 5, 34], [214, -322, 4.4, 40], [-10, -306, 4.4, 50], [-236, -322, 4.4, 40], [-372, -268, 5, 34], [-392, -160, 7, 30], [-290, -112, 9, 26], [-176, -150, 10, 26], [-92, -72, 10, 30], [-112, 36, 9, 30], [-104, 142, 8, 30], [-186, 222, 7, 30], [-318, 196, 6.5, 30], [-412, 240, 6, 30]],
    jumps: [[120, 332, 1.9]],
    river: [{ w: 19, pts: [[-520, -70, 0], [-452, -44], [-404, 10], [-398, 70], [-436, 122], [-520, 150]].map((p) => [p[0], p[1], 0, 60]) }],
    h(x, z) {
      let h = 6 + N(x, z, 150) * 4;
      const f = (a, b, r0, r1) => sstep(r1, r0, Math.hypot(x - a, z - b));
      h = lerp(h, 6, Math.max(f(208, 190, 88, 150), f(-10, -320, 40, 100) * 0.7));
      const w = sstep(1.28, 0.8, Math.hypot((x + 258) / 74, (z - 48) / 60));
      h = lerp(h, 24, w);
      const sea = sstep(-346, -378, z + N(x, z, 90) * 9);
      h = lerp(h, -7, sea);
      const r = Math.hypot(x, z);
      h += sstep(540, 900, r) * sstep(-330, -120, z) * (26 + 44 * ridge(x / 360, z / 360, 3));
      return sea > 0.02 ? h : Math.max(h, 3);
    }
  }
];

// src/track.js
var Track = class {
  constructor(def, river) {
    this.def = def;
    this.hw = def.hw || 8;
    const hw = this.hw, S0 = polySmooth(def.track, 2, true, def.sigma || 5), N2 = this.N = S0.length, sh = def.shift ?? 58, S = S0.map((_, i) => S0[(i + sh) % N2]);
    const F = (k) => this[k] = new Float32Array(N2);
    ["x", "y", "z", "tx", "tz", "rx", "rz", "k", "bank", "wL", "wR", "slope", "line", "vmax", "bridge", "curbL", "curbR", "surf"].forEach(F);
    this.wt = new Uint8Array(N2 * 2);
    for (let i = 0; i < N2; i++) {
      this.x[i] = S[i][0];
      this.z[i] = S[i][1];
      this.y[i] = S[i][2];
    }
    let len = 0;
    for (let i = 0; i < N2; i++) {
      const a = (i + N2 - 1) % N2, b = (i + 1) % N2;
      let dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a];
      const l = Math.hypot(dx, dz);
      len += l / 2;
      this.tx[i] = dx / l;
      this.tz[i] = dz / l;
      this.rx[i] = -dz / l;
      this.rz[i] = dx / l;
    }
    this.len = len;
    this.ds = len / N2;
    const ds = this.ds;
    for (let i = 0; i < N2; i++) {
      const a = (i + N2 - 1) % N2, b = (i + 1) % N2;
      this.k[i] = ((this.tx[b] - this.tx[a]) * this.rx[i] + (this.tz[b] - this.tz[a]) * this.rz[i]) / (2 * ds);
    }
    this.smooth("k", 4);
    for (const j of def.jumps || []) {
      const i0 = this.near(j[0], j[1]);
      const up = Math.round(26 / ds);
      for (let q = 0; q <= up; q++) {
        const i = (i0 - up + q + N2) % N2;
        this.y[i] += j[2] * (q / up) ** 1.35;
      }
      this.jump = this.jump || [];
      this.jump.push(i0);
    }
    for (let i = 0; i < N2; i++) {
      const b = (i + 1) % N2;
      this.slope[i] = (this.y[b] - this.y[i]) / ds;
      this.bank[i] = clamp(this.k[i] * 3.2, -0.11, 0.11);
    }
    this.smooth("bank", 8);
    for (let i = 0; i < N2; i++) {
      let km = 0;
      const Q = def.city ? 12 : 25;
      for (let q = -Q; q <= Q; q++) km = Math.max(km, Math.abs(this.k[(i + q + N2) % N2]));
      const c = sstep(6e-3, 0.014, km);
      const wide = def.runoff ?? 3.2;
      this.wL[i] = hw + 1.7 + (1 - c) * wide * (0.5 + 0.5 * Math.sin(i * 0.021));
      this.wR[i] = hw + 1.7 + (1 - c) * wide * (0.5 + 0.5 * Math.sin(i * 0.017 + 2));
      this.curbL[i] = this.curbR[i] = c;
    }
    if (river) for (let i = 0; i < N2; i++) {
      let d = 1e9;
      for (const r of river) for (const p of r.pts) d = Math.min(d, Math.hypot(p[0] - this.x[i], p[1] - this.z[i]) - (r.w || 10));
      if (d < 9) this.bridge[i] = 1;
    }
    for (const v of def.via || []) {
      let a = this.near(v[0], v[1]), b = this.near(v[2], v[3]);
      if ((b - a + N2) % N2 > N2 / 2) [a, b] = [b, a];
      this.via = this.via || new Float32Array(N2);
      for (let i = a; i != b; i = (i + 1) % N2) {
        this.bridge[i] = 1;
        this.via[i] = v[4];
      }
    }
    if (def.tunnel) {
      const q = def.tunnel;
      this.tunnels = [{ i0: this.near(...q.from), i1: this.near(...q.to), b: q.b, h: q.h, lead: q.lead, view: q.view }];
    }
    for (const d of def.dirt || []) {
      let a = this.near(d[0], d[1]), b = this.near(d[2], d[3]);
      if ((b - a + N2) % N2 > N2 / 2) [a, b] = [b, a];
      for (let i = a; i != b; i = (i + 1) % N2) this.surf[i] = 1;
    }
    for (let i = 0; i < N2; i++) if (this.surf[i] == 1) {
      this.wL[i] = Math.max(this.wL[i], hw + 4.8);
      this.wR[i] = Math.max(this.wR[i], hw + 4.8);
      this.curbL[i] = this.curbR[i] = 0;
    }
    if (def.redStart) for (let q = -70; q < 46; q++) {
      const i = (q + N2) % N2;
      this.curbL[i] = this.curbR[i] = 1;
    }
    if (def.env == "winter") this.surf.fill(2);
    for (let i = 0; i < N2; i++) for (let j = 0; j < N2; j++) {
      const g = Math.min((i - j + N2) % N2, (j - i + N2) % N2);
      if (g < 20) continue;
      if (this.y[i] - this.y[j] > 4.5 && Math.hypot(this.x[i] - this.x[j], this.z[i] - this.z[j]) < hw * 2 + 7) this.bridge[i] = 2;
    }
    {
      const b = this.bridge.slice();
      for (let i = 0; i < N2; i++) for (let q = -2; q <= 2; q++) if (b[(i + q + N2) % N2]) this.bridge[i] = Math.max(this.bridge[i], b[(i + q + N2) % N2]);
    }
    for (let i = 0; i < N2; i++) if (this.bridge[i]) {
      this.wL[i] = this.wR[i] = hw + 1.7;
    }
    for (const j of this.jump || []) for (let q = -16; q < 30; q++) {
      const i = (j + q + N2) % N2;
      this.wL[i] = this.wR[i] = hw + 1.7;
    }
    for (const q of this.tunnels || []) for (let i = q.i0 - 14; i <= q.i1 + 14; i++) {
      const a = (i + N2) % N2;
      this.wL[a] = this.wR[a] = hw + 1.7;
    }
    this.smooth("wL", 6);
    this.smooth("wR", 6);
    for (let i = 0; i < N2; i++) for (let s2 = 0; s2 < 2; s2++) {
      const c = this.curbL[i] > 0.35 || this.bridge[i];
      this.wt[i * 2 + s2] = this.bridge[i] ? 0 : this.surf[i] == 1 ? 1 : def.posts ? this.curbL[i] > 0.35 ? 0 : 4 : def.env == "winter" ? this.curbL[i] > 0.35 ? 3 : 1 : c || def.allConcrete ? 0 : (Math.floor(i / 46) + s2) % (def.hedge ? 3 : 2) ? def.hedge && (Math.floor(i / 46) + s2) % 3 == 2 ? 2 : 1 : 0;
    }
    for (let i = 0; i < N2; i++) for (let s2 = 0; s2 < 2; s2++) for (let q = -3; q <= 3; q++) if (this.bridge[(i + q + N2) % N2]) this.wt[i * 2 + s2] = 0;
    this.squeezes();
    this.raceLine();
  }
  // places that push the field together: 'pinch' both sides close in, 'chicane' left then right, 'island' splits the road in two lanes that merge again.
  // sL/sR: how far a car may go to either side (wL/wR stay the outer walls), ib/ic: half width and centre of an island. Set by def.squeeze, else on the straightest stretches
  squeezes() {
    const N2 = this.N, ds = this.ds, hw = this.hw, W = (i) => (i % N2 + N2) % N2, f = () => new Float32Array(N2);
    this.sL = this.wL.slice();
    this.sR = this.wR.slice();
    this.ib = f();
    this.ic = f();
    this.sq = [];
    this.tight = new Uint8Array(N2);
    const LEN = { pinch: 66, chicane: 122, island: 76 };
    if (this.def.squeeze === 0) return;
    const bad = new Uint8Array(N2), no = (i, a, b) => {
      for (let q = -Math.round(a / ds); q <= Math.round(b / ds); q++) bad[W(i + q)] = 1;
    };
    for (let i = 0; i < N2; i++) {
      if (Math.abs(this.k[i]) > (this.def.sqK || 62e-4)) no(i, 4, 14);
      if (this.bridge[i]) no(i, 14, 14);
      if (this.surf[i] == 1) no(i, 8, 8);
    }
    no(0, 130, 270);
    for (const j of this.jump || []) no(j, 60, 110);
    for (const q of this.tunnels || []) no(q.i0, 70, (q.i1 - q.i0) * ds + (q.view?.len || 0) + 20);
    for (let i = 0; i < N2; i += 2) if (this.bridge[i]) for (let j = 0; j < N2; j += 2) {
      const g = Math.min(W(i - j), W(j - i));
      if (g > 20 && Math.hypot(this.x[i] - this.x[j], this.z[i] - this.z[j]) < 11) no(j, 12, 16);
    }
    const runs = [];
    for (let i = 0; i < N2; i++) if (!bad[i] && bad[W(i - 1)]) {
      let n = 0;
      while (!bad[W(i + n)] && n < N2) n++;
      runs.push([i, n * ds]);
    }
    runs.sort((a, b) => b[1] - a[1]);
    const turn = [...this.def.id].reduce((a, c) => a + c.charCodeAt(0), 0), K = ["pinch", "island", "chicane"];
    const far = (i, m) => this.sq.every((q) => {
      const d = Math.abs(i - q.i0);
      return Math.min(d, N2 - d) * ds > m;
    });
    for (const [i, len] of runs) for (let at2 = len > 200 ? 40 : len > 130 ? 16 : 2; this.sq.length < 5; at2 += 250) {
      let kind = null;
      for (let q = 0; q < 3 && !kind; q++) {
        const c = K[(turn + this.sq.length + q) % 3];
        if (at2 + LEN[c] <= len) kind = c;
      }
      if (!kind) break;
      const i0 = W(i + Math.round(at2 / ds));
      if (far(i0, 230)) this.sq.push({ kind, i0, n: Math.round(LEN[kind] / ds) });
    }
    for (const [kind, x, z] of this.def.sqAdd || []) this.sq.push({ kind, i0: this.near(x, z), n: Math.round(LEN[kind] / ds) });
    for (const q of this.sq) {
      const bump = (A, a, up, hold, dn, to) => {
        for (let m = 0; m <= up + hold + dn; m += ds) {
          const i = W(q.i0 + Math.round((a + m) / ds)), w = m < up ? m / up : m < up + hold ? 1 : 1 - (m - up - hold) / dn;
          A[i] = Math.min(A[i], lerp(A[i], to, sstep(0, 1, w) * 0.35 + w * 0.65));
        }
      };
      const h = q.i0 % 2;
      if (q.kind == "pinch") {
        bump(this.sL, 0, 30, 14, 20, 3.9);
        bump(this.sR, 0, 30, 14, 20, 3.9);
      } else if (q.kind == "chicane") {
        bump(h ? this.sL : this.sR, 0, 28, 10, 18, 0.6);
        bump(h ? this.sR : this.sL, 64, 28, 10, 18, 0.6);
      } else for (let m = 0; m <= 76; m += ds) {
        const i = W(q.i0 + Math.round(m / ds)), w = Math.min(1, (m + 0.6) / 16, (76 - m + 0.6) / 12);
        this.ib[i] = 0.25 + 1.55 * w;
        this.ic[i] = 0;
      }
      for (let m = -12; m <= q.n + 4; m++) this.tight[W(q.i0 + m)] = 1;
    }
  }
  smooth(k, R) {
    const a = this[k], N2 = this.N, b = a.slice();
    for (let i = 0; i < N2; i++) {
      let s2 = 0, w = 0;
      for (let q = -R; q <= R; q++) {
        const g = R + 1 - Math.abs(q);
        s2 += b[(i + q + N2) % N2] * g;
        w += g;
      }
      a[i] = s2 / w;
    }
  }
  near(x, z) {
    let b = 0, d = 1e9;
    for (let i = 0; i < this.N; i++) {
      const e = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2;
      if (e < d) {
        d = e;
        b = i;
      }
    }
    return b;
  }
  raceLine() {
    const N2 = this.N, o = this.line, lim = this.hw - 1.9, lo = new Float32Array(N2), hi = new Float32Array(N2);
    for (let i = 0; i < N2; i++) {
      lo[i] = -Math.min(lim, this.sL[i] - 1.7);
      hi[i] = Math.min(lim, this.sR[i] - 1.7);
    }
    for (const q of this.sq) if (q.kind == "island") {
      const s2 = q.i0 % 2;
      for (let m = -14; m <= q.n + 4; m++) {
        const i = (q.i0 + m + N2) % N2;
        if (s2) lo[i] = 3.6;
        else hi[i] = -3.6;
      }
    }
    const px = (i) => this.x[i] + this.rx[i] * o[i], pz = (i) => this.z[i] + this.rz[i] * o[i];
    for (const st of [24, 16, 8, 4, 2, 1]) for (let it = 0; it < (st > 4 ? 60 : 40); it++) for (let i = 0; i < N2; i++) {
      const a = (i + N2 - st) % N2, b = (i + st) % N2;
      const mx = (px(a) + px(b)) / 2 - px(i), mz = (pz(a) + pz(b)) / 2 - pz(i);
      o[i] = clamp(o[i] + (mx * this.rx[i] + mz * this.rz[i]) * 0.6, lo[i], hi[i]);
    }
    this.smooth("line", 3);
    const g = 20, K = new Float32Array(N2);
    for (let i = 0; i < N2; i++) {
      const a = (i + N2 - 3) % N2, b = (i + 3) % N2;
      const x1 = px(i) - px(a), z1 = pz(i) - pz(a), x2 = px(b) - px(i), z2 = pz(b) - pz(i);
      const l1 = Math.hypot(x1, z1), l2 = Math.hypot(x2, z2);
      K[i] = Math.abs((x1 * z2 - z1 * x2) / (l1 * l2)) / ((l1 + l2) / 2);
    }
    this.lineK = K;
    for (let i = 0; i < N2; i++) this.vmax[i] = Math.min(95, Math.sqrt(g / Math.max(K[i], 8e-4)));
    for (let r = 0; r < 2; r++) for (let i = N2 - 1; i >= 0; i--) {
      const b = (i + 1) % N2;
      this.vmax[i] = Math.min(this.vmax[i], Math.sqrt(this.vmax[b] ** 2 + 2 * 17 * this.ds));
    }
  }
  // local projection starting from hint
  locate(x, z, h, out) {
    const N2 = this.N;
    let b = h, d = 1e9;
    for (let q = -6; q <= 9; q++) {
      const i = (h + q + N2) % N2, e = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2;
      if (e < d) {
        d = e;
        b = i;
      }
    }
    const dx = x - this.x[b], dz = z - this.z[b];
    let al = dx * this.tx[b] + dz * this.tz[b];
    out.i = b;
    out.lat = dx * this.rx[b] + dz * this.rz[b];
    let i0 = b, f = al / this.ds;
    if (f < 0) {
      i0 = (b + N2 - 1) % N2;
      f += 1;
    }
    f = clamp(f);
    const i1 = (i0 + 1) % N2;
    out.i0 = i0;
    out.sf = this.surf[b];
    out.f = f;
    out.s = i0 + f;
    const L = (k) => this[k][i0] + (this[k][i1] - this[k][i0]) * f;
    out.k = L("k");
    out.wL = L("sL");
    out.wR = L("sR");
    out.bank = L("bank");
    out.y0 = L("y");
    out.slope = L("slope");
    let tx = L("tx"), tz = L("tz");
    const l = Math.hypot(tx, tz);
    out.tx = tx / l;
    out.tz = tz / l;
    out.h = this.surfY(out.y0, out.bank, out.lat);
    return out;
  }
  surfY(y, bank, lat) {
    return y - bank * clamp(lat, -this.hw - 2, this.hw + 2);
  }
  // right turn(+) lowers right side
  pos(i, lat = 0) {
    i = (i % this.N + this.N) % this.N;
    const a = Math.floor(i), f = i - a, b = (a + 1) % this.N;
    const L = (k) => lerp(this[k][a], this[k][b], f);
    const rx = L("rx"), rz = L("rz");
    return { x: L("x") + rx * lat, z: L("z") + rz * lat, y: this.surfY(L("y"), L("bank"), lat), tx: L("tx"), tz: L("tz"), rx, rz, i: a };
  }
};

// src/smash.js
var THING = { crate: { r: 1, slow: 0.03 }, barrel: { r: 0.65, slow: 0.02 }, hay: { r: 1.1, slow: 0.035 }, snowman: { r: 0.95, slow: 0.03 }, pop: { r: 0.8, slow: 0, blast: 7, push: 6.5 } };
var BACK = 3;
var LOOK = { egypt: ["crate", "barrel"], frost: ["snowman", "crate"], xmas: ["snowman", "crate"], coast: ["hay", "crate"], gorge: ["hay", "barrel"], china: ["crate", "barrel"], arena: ["barrel", "crate"], huta: ["barrel", "crate"], paris: ["crate", "barrel"], ny: ["barrel", "crate"] };
var wrap = (d, N2) => d < -N2 / 2 ? d + N2 : d > N2 / 2 ? d - N2 : d;
var SHAPE = [[[0, -0.75], [0, -0.45], [0, -0.15], [2.9, -0.6], [2.9, -0.3]], [[0, 0.75], [0, 0.45], [0, 0.15], [2.9, 0.6], [2.9, 0.3]], [[0, -0.8], [1, -0.5], [9, 0.8], [10, 0.5]], [[0, -0.3], [0, 0], [0, 0.3], [2.9, -0.15], [2.9, 0.15]]];
function placeThings(t) {
  const N2 = t.N, ds = t.ds, W = (i) => (i % N2 + N2) % N2, L = [], kinds = LOOK[t.def.id] || LOOK.arena;
  if (t.def.things === 0) return L;
  const R = rng([...t.def.id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7));
  const bad = new Uint8Array(N2), no = (i, a, b) => {
    for (let q = -Math.round(a / ds); q <= Math.round(b / ds); q++) bad[W(i + q)] = 1;
  };
  no(0, 70, 230);
  for (const j of t.jump || []) no(j, 60, 130);
  for (const T of t.tunnels || []) for (let q = 0, n = W(T.i1 - T.i0); q <= n; q += 4) no(T.i0 + q, 30, 40);
  for (let i = 0; i < N2; i++) {
    if (t.tight[i]) no(i, 14, 20);
    if (t.bridge?.[i] || t.via?.[i]) no(i, 8, 8);
    if (Math.abs(t.k[i]) > 0.014) no(i, 4, 8);
  }
  const want = Math.max(5, Math.round(t.len / 260)), step = N2 / want;
  let g = 0, last = -1e9;
  for (let w = 0; w < want; w++) {
    let at2 = -1;
    for (let q = 0; q < step * 0.8; q++) {
      const i = W(Math.round(w * step + step * 0.1) + q);
      if (!bad[i] && (L.length == 0 || Math.abs(wrap(i - last, N2)) * ds > 90)) {
        at2 = i;
        break;
      }
    }
    if (at2 < 0) continue;
    last = at2;
    const sh = SHAPE[(g + (R() * 2 | 0)) % SHAPE.length], pop = g % 2 == 0 ? sh.length >> 1 : -1, kind = kinds[g % kinds.length];
    g++;
    sh.forEach(([d, l], j) => {
      const s2 = (at2 + d / ds) % N2, i = s2 | 0, half = Math.min(t.sL[i], t.sR[i]) - 1.4, lat = l * half, p = t.pos(s2, lat);
      L.push({ k: L.length, kind: j == pop ? "pop" : kind, s: s2, lat, x: p.x, y: p.y, z: p.z, a: Math.atan2(p.tx, p.tz) + R.r(-0.35, 0.35), up: true, t: 0 });
    });
  }
  return L;
}
function initThings(race, on = true) {
  race.things = on ? placeThings(race.t).sort((a, b) => a.s - b.s) : [];
  race.things.forEach((o, k) => o.k = k);
}
function thingsAhead(race, c, far, out) {
  const T = race.things, n = T.length, t = race.t;
  if (!n) return 0;
  const lo = c.s + 3 / t.ds;
  let a = 0, b = n, m = 0;
  while (a < b) {
    const q = a + b >> 1;
    if (T[q].s < lo) a = q + 1;
    else b = q;
  }
  for (let k = 0; k < n && m < 12; k++) {
    const o = T[(a + k) % n];
    let d = (o.s - c.s) * t.ds;
    if (d < 0) d += t.len;
    if (d > far) break;
    if (o.up) out[m++] = o.lat;
  }
  return m;
}
function stepThings(race, dt) {
  const T = race.things;
  if (!T.length) return;
  const t = race.t, N2 = t.N, ds = t.ds;
  for (const o of T) if (!o.up) o.t -= dt;
  if ((race.tick & 15) == 0) {
    for (const o of T) if (!o.up && o.t <= 0 && !race.cars.some((c) => {
      if (c.gone) return false;
      const d = wrap(o.s - c.s, N2) * ds;
      return d > -6 && d < 45;
    })) o.up = true;
  }
  if (race.state != "race" && race.state != "done") return;
  for (const c of race.cars) {
    if (c.gone || c.air && c.y - c.gh > 1.2 || Math.abs(c.speed) < 2) continue;
    let a = 0, b = T.length;
    const lo = c.s - 4 / ds;
    while (a < b) {
      const m = a + b >> 1;
      if (T[m].s < lo) a = m + 1;
      else b = m;
    }
    for (; a < T.length && T[a].s < c.s + 4 / ds; a++) {
      const o = T[a];
      if (!o.up || Math.abs(o.y - c.y) > 2) continue;
      const q = THING[o.kind], dx = o.x - c.x, dz = o.z - c.z, sh = Math.sin(c.h), ch = Math.cos(c.h), f = Math.abs(dx * sh + dz * ch) - c.hl, r = Math.abs(-dx * ch + dz * sh) - c.hw;
      if (Math.hypot(Math.max(0, f), Math.max(0, r)) > q.r) continue;
      o.up = false;
      o.t = BACK;
      race.stats.smashed = (race.stats.smashed || 0) + 1;
      race.events.push({ t: "smash", id: c.id, k: o.k, kind: o.kind, x: o.x, y: o.y, z: o.z, vx: c.vx, vz: c.vz });
      if (!c.net && q.slow) {
        c.vx *= 1 - q.slow;
        c.vz *= 1 - q.slow;
      }
      c.hit = Math.max(c.hit, 0.25);
      if (q.blast) for (const v of race.cars) {
        if (v === c || v.gone || v.net || v.air || Math.abs(v.y - o.y) > 2) continue;
        const x = v.x - o.x, z = v.z - o.z, d = Math.hypot(x, z);
        if (d < q.blast) race.shoveCar(v, x / (d || 1), z / (d || 1), q.push * (1 - 0.5 * d / q.blast));
      }
    }
  }
}

// src/abilities.js
var ABILITY = { bomb: { name: "Baubles", cd: 14, text: "Drops three baubles that burst into confetti and spin rivals round" }, glaze: { name: "Icing", cd: 14, text: "Leaves a strip of slippery icing behind the car" } };
var KIND = ["bomb", "glaze"];
var B = { n: 3, arm: 0.3, life: 11, touch: 0.45, blast: 3.8, spread: 3.1, r: 0.36 };
var Z = { step: 5, n: 10, life: 9, half: 1.45 };
var SPIN = 1.15;
var ICE = 1.85;
var IMMUNE = 4;
var FIRST = 5;
var PI2 = Math.PI * 2;
var wrap2 = (d, N2) => d < -N2 / 2 ? d + N2 : d > N2 / 2 ? d - N2 : d;
function initAbilities(race, o, R) {
  race.authority = o.authority !== false;
  race.items = [];
  race.itemN = 0;
  race.abR = R;
  race.cars.forEach((c, i) => {
    const a = o.cars?.[i]?.ability;
    c.ability = ABILITY[a] ? a : null;
    c.abCd = c.ability ? FIRST : 0;
    c.spinT = c.iceT = c.immT = 0;
    c.spinD = 1;
    c.abHeld = false;
  });
}
function bauble(race, it, n, out = {}) {
  const t = race.t, q = clamp(it.age / 0.5), e = 1 - (1 - q) ** 2, lim = t.hw - 0.7, lat = clamp(it.lat + (n - 1) * B.spread * e, -lim, lim), p = t.pos(it.s - (n == 1 ? 1 : 3.6) * e / t.ds, lat);
  out.x = p.x;
  out.z = p.z;
  out.y = p.y;
  out.hop = Math.abs(Math.cos(q * Math.PI * 1.5)) * (1 - q) * 0.9;
  return out;
}
function emit(race, e) {
  applyEffect(race, e);
  race.onEffect?.(e);
}
var r2 = (v) => Math.round(v * 100) / 100;
var at = (o, p) => {
  o.x = r2(p.x);
  o.y = r2(p.y);
  o.z = r2(p.z);
  return o;
};
var canUse = (race, c) => !!c && !!c.ability && race.state == "race" && !(c.abCd > 0) && !c.wrecked && !c.gone && !c.finished && !c.air && !(c.spinT > 0) && c.speed > 3;
function useAbility(race, id) {
  const c = race.cars[id];
  if (!race.authority || !canUse(race, c)) return false;
  const k = KIND.indexOf(c.ability), t = race.t, s2 = (c.s - (c.hl + 0.5) / t.ds + t.N) % t.N, lat = r2(c.loc.lat);
  const it = { id: ++race.itemN, kind: k, owner: id, s: r2(s2), lat, age: 0 };
  if (k == 0) it.mask = (1 << B.n) - 1;
  else it.lats = [lat];
  race.items.push(it);
  c.abCd = ABILITY[c.ability].cd;
  emit(race, at({ t: "ab_drop", id, item: it.id, kind: k }, c));
  return true;
}
function pressAbility(race, c) {
  if (!canUse(race, c)) return;
  if (race.onAbility) race.onAbility(c.id);
  else useAbility(race, c.id);
}
function applyEffect(race, e) {
  const c = race.cars[e?.id];
  if (!c) return;
  if (e.t == "ab_boom") {
    const it = race.items.find((i) => i.id === e.item);
    if (it && it.kind == 0) it.mask &= ~(1 << e.n);
  } else if (e.t == "ab_hit") {
    c.immT = IMMUNE;
    if (!c.net && !c.finished && !c.wrecked) {
      c.spinD = e.dir < 0 ? -1 : 1;
      if (e.kind == 0) c.spinT = SPIN;
      else c.iceT = ICE;
    }
  } else if (e.t != "ab_drop") return;
  race.events.push(e);
}
var open = (c) => !c.gone && !c.wrecked && !c.finished && !(c.immT > 0) && !(c.invT > 0) && !c.air;
function stepAbilities(race, dt, authority = race.authority) {
  const t = race.t, N2 = t.N, L = race.items;
  for (const c of race.cars) {
    if (c.abCd > 0) c.abCd = Math.max(0, c.abCd - dt);
    if (c.immT > 0) c.immT -= dt;
    if (c.spinT > 0) c.spinT -= dt;
    if (c.iceT > 0) c.iceT -= dt;
  }
  if (!L.length) return;
  const p = stepAbilities.p || (stepAbilities.p = {});
  for (let k = L.length - 1; k >= 0; k--) {
    const it = L[k];
    it.age += dt;
    if (it.age > (it.kind ? Z : B).life || it.kind == 0 && !it.mask) {
      L.splice(k, 1);
      continue;
    }
    if (!authority) continue;
    if (it.kind == 0) {
      if (it.age < B.arm) continue;
      for (let n = 0; n < B.n; n++) {
        if (!(it.mask & 1 << n)) continue;
        let ready = false;
        for (const c of race.cars) {
          if (c.id === it.owner || !open(c) || Math.abs(wrap2(c.s - it.s, N2)) * t.ds > 14) continue;
          if (!ready) {
            bauble(race, it, n, p);
            ready = true;
          }
          const dx = p.x - c.x, dz = p.z - c.z, sh = Math.sin(c.h), ch = Math.cos(c.h), f = Math.abs(dx * sh + dz * ch) - c.hl, r = Math.abs(-dx * ch + dz * sh) - c.hw;
          if (Math.hypot(Math.max(0, f), Math.max(0, r)) > B.touch) continue;
          emit(race, at({ t: "ab_boom", id: c.id, item: it.id, kind: 0, n }, p));
          for (const v of race.cars) if (v.id !== it.owner && open(v) && Math.abs(v.y - p.y) < 3 && Math.hypot(v.x - p.x, v.z - p.z) < B.blast) {
            const side = (p.x - v.x) * -Math.cos(v.h) + (p.z - v.z) * Math.sin(v.h);
            emit(race, at({ t: "ab_hit", id: v.id, by: it.owner, item: it.id, kind: 0, dir: side > 0 ? 1 : -1 }, v));
          }
          break;
        }
      }
    } else {
      const o = race.cars[it.owner], n = it.lats.length;
      if (!it.shut) {
        const d = wrap2(o.s - (o.hl + 0.5) / t.ds - it.s, N2) * t.ds;
        if (n >= Z.n || o.gone || o.wrecked || o.finished || o.spinT > 0 || it.age > 4) it.shut = true;
        else if (d >= n * Z.step) it.lats.push(r2(clamp(o.loc.lat, -t.hw + 0.6, t.hw - 0.6)));
      }
      for (const c of race.cars) {
        if (c.id === it.owner || !open(c)) continue;
        const j = wrap2(c.s - it.s, N2) * t.ds / Z.step;
        if (j < -0.2 || j > it.lats.length - 0.8) continue;
        const a = clamp(Math.floor(j), 0, it.lats.length - 1), b = Math.min(a + 1, it.lats.length - 1), lat = it.lats[a] + (it.lats[b] - it.lats[a]) * clamp(j - a);
        const off = c.loc.lat - lat;
        if (Math.abs(off) < Z.half + c.hw * 0.55) emit(race, at({ t: "ab_hit", id: c.id, by: it.owner, item: it.id, kind: 1, dir: off > 0 ? -1 : 1 }, c));
      }
    }
  }
}
var gripOf = (c) => c.spinT > 0 ? 0.42 : c.iceT > 0 ? 0.3 + 0.7 * clamp(1 - c.iceT / 0.45) : 1;
function twist(c, dt) {
  if (c.spinT > 0) {
    const q = clamp(1 - c.spinT / SPIN), w = Math.min(1, q / 0.18, (1 - q) / 0.18);
    c.yaw = c.spinD * PI2 / (SPIN * 0.82) * w;
  } else if (c.iceT > 0 && !c.air && Math.abs(c.speed) > 6) c.yaw += c.spinD * Math.cos((ICE - c.iceT) * 4.6) * 8.5 * dt * clamp(c.iceT / 0.4);
}
function aiAbility(race, c, dt) {
  if (!race.authority || race.time < 8 || !canUse(race, c)) return;
  const t = race.t, far = 28;
  let w = 0;
  for (const o of race.cars) {
    if (o === c || !open(o)) continue;
    const d = -wrap2(o.s - c.s, t.N) * t.ds;
    if (d < 5 || d > far) continue;
    if (Math.abs(o.loc.lat - c.loc.lat) < 3) w += o.speed >= c.speed - 3 ? 1 : 0.4;
  }
  if (w && race.abR() < Math.min(2, w) * [0.25, 0.45, 0.7][Math.round(race.diff)] * dt) useAbility(race, c.id);
}
function packAbilities(race) {
  return { n: race.itemN, i: race.items.map((it) => [it.id, it.kind, it.owner, Math.round(it.s * 10), Math.round(it.lat * 10), Math.round(it.age * 10), it.kind ? it.lats.slice(1).map((v) => Math.round(v * 10)) : it.mask]), c: race.cars.filter((c) => c.ability && c.abCd > 0).flatMap((c) => [c.id, Math.round(c.abCd * 10)]) };
}
function loadAbilities(race, d) {
  if (!d || !Array.isArray(d.i) || !Array.isArray(d.c)) return;
  const ok = (v, a, b) => Number.isFinite(v) && v >= a && v <= b, old = new Map(race.items.map((i) => [i.id, i])), t = race.t, W = t.hw * 10 + 20;
  race.items.length = 0;
  for (const e of d.i.slice(0, 40)) {
    if (!Array.isArray(e)) continue;
    const [id, kind, owner, s2, lat, age, x] = e;
    if (!ok(id, 0, 1e9) || kind !== 0 && kind !== 1 || !Number.isInteger(owner) || !race.cars[owner] || !ok(s2, 0, t.N * 10) || !ok(lat, -W, W) || !ok(age, 0, 200)) continue;
    const it = { id, kind, owner, s: s2 / 10, lat: lat / 10, age: age / 10 }, was = old.get(id);
    if (kind) {
      if (!Array.isArray(x) || x.length >= Z.n || !x.every((v) => ok(v, -W, W))) continue;
      it.lats = [it.lat, ...x.map((v) => v / 10)];
    } else {
      if (!Number.isInteger(x) || x < 0 || x >= 1 << B.n) continue;
      it.mask = x;
    }
    if (was && was.kind === kind && Math.abs(was.age - it.age) < 0.4) it.age = was.age;
    race.items.push(it);
  }
  if (ok(d.n, 0, 1e9)) race.itemN = Math.max(race.itemN, d.n);
  const cd = /* @__PURE__ */ new Map();
  for (let k = 0; k + 1 < d.c.length && k < 96; k += 2) if (ok(d.c[k + 1], 0, 1e3)) cd.set(d.c[k], d.c[k + 1] / 10);
  for (const c of race.cars) if (c.ability) {
    const v = cd.get(c.id) || 0;
    if (Math.abs(v - c.abCd) > 0.35) c.abCd = v;
  }
}

// src/sim.js
var LIMIT = 60;
var STUCK = 4;
var GUIDE = 2;
var SUB = 1 / 120;
var GRIP = 27;
var BRAKE = 19;
var GRAV = 16;
var KMAX = 0.16;
var PI22 = Math.PI * 2;
var DIFF = [
  // pace: corner speed factor of the best / worst rival; eng: engine; grip: tyres (a person has 1.12); turn: how sharply they can steer and brake; rb: rubber band; hurt: damage a rival takes from a knock
  { hi: 0.73, lo: 0.6, eng: 0.875, grip: 1, turn: 1, rbF: 0.11, rbB: 0.03, agg: 0.7, mis: 1.5, dmgK: 0.6, hurt: 1 },
  { hi: 0.87, lo: 0.72, eng: 0.935, grip: 1, turn: 1, rbF: 0.07, rbB: 0.045, agg: 1, mis: 0.75, dmgK: 0.75, hurt: 1 },
  { hi: 1.12, lo: 1.05, eng: 1.17, grip: 1.8, turn: 1.35, rbF: 0, rbB: 0.03, agg: 0.5, mis: 0.02, dmgK: 0.8, hurt: 0.3 }
];
var POSE = ["x", "y", "z", "h", "pitch", "roll", "spin", "steer", "speed", "gh"];
var NP = POSE.length;
var Car = class {
  constructor(id, sp, r) {
    this.id = id;
    this.name = sp.name || "Car " + (id + 1);
    this.mass = sp.mass || 1300;
    this.vtop = sp.vmax || 61;
    this.acc = sp.accel || 10.5;
    this.grip = sp.grip || 1;
    this.len = sp.len || 4.4;
    this.wid = sp.wid || 1.9;
    this.hl = this.len / 2;
    this.hw = this.wid / 2;
    this.rad = Math.hypot(this.hl, this.hw);
    this.im = 1 / this.mass;
    this.ii = 12 / (this.mass * (this.len ** 2 + this.wid ** 2) * 1.25);
    for (const k of ["x", "y", "z", "vx", "vy", "vz", "h", "yaw", "pitch", "roll", "steer", "speed", "lat", "spin", "slip", "brake", "throttle", "dmg", "i", "s", "lap", "prog", "place", "time", "best", "lastLap", "sf", "gh", "scrape", "rough", "draft", "hit"]) this[k] = 0;
    this.hb = this.boost = this.air = this.wrecked = this.finished = this.gone = this.isPlayer = this.human = this.net = this.auto = false;
    this.nitro = 0.35;
    this.mu = 1;
    this.loc = {};
    this.laps = 0;
    this.maxLaps = 0;
    this.lapT = 0;
    this.airT = 0;
    this.wreckT = 0;
    this.penalty = 0;
    this.invT = 0;
    this.evT = 0;
    this.st = 0;
    this.nitroOn = false;
    this.fz = 0;
    this.slope = 0;
    this.gvy = 0;
    this.finT = 0;
    this.recent = 0;
    this.bd = 0;
    this.bdS = 1;
    this.brkT = 0;
    this.shove = 0;
    this.kickT = 0;
    this.ai = { skill: 0, aggr: 0, fav: 0, off: 0, offS: 0, vlim: 99, react: 0.2, mis: 0, misT: 0, misK: 1, misO: 0, stuckT: 0, revT: 0, revN: 0, badT: 0, nitT: 0, rub: 1, bump: 0, next: 0 };
  }
};
var thrOf = (c) => c.throttle > 0.3;
var Race = class {
  constructor(track, o = {}) {
    const t = this.t = this.track = track, specs = o.cars || [], n = specs.length || 48;
    this.laps = o.laps || 3;
    this.diff = clamp(o.difficulty ?? 1, 0, 2);
    this.damage = o.damage !== false;
    this.nitro = o.nitro !== false;
    this.R = rng(o.seed ?? 1);
    this.env = { wet: 0, snow: 0 };
    const lo = Math.floor(this.diff), hi = Math.ceil(this.diff), f = this.diff - lo;
    this.D = {};
    for (const k in DIFF[0]) this.D[k] = lerp(DIFF[lo][k], DIFF[hi][k], f);
    this.assist = o.assist ?? 1;
    this.state = "grid";
    this.time = 0;
    this.countdown = 3;
    this.events = [];
    this.acc = 0;
    this.n = n;
    this.tick = 0;
    this.finCount = 0;
    this.limit = Infinity;
    this.left = o.limit === false ? Infinity : LIMIT;
    const pi = this.player = clamp(o.player ?? n - 1, 0, n - 1) | 0, R = this.R;
    this.cars = [];
    for (let i = 0; i < n; i++) this.cars.push(new Car(i, specs[i] || {}, R));
    this.me = this.cars[pi];
    this.me.isPlayer = !o.referee;
    this.hum = [.../* @__PURE__ */ new Set([...o.referee ? [] : [pi], ...o.humans || []])].map((i) => this.cars[i]);
    for (const c of this.hum) c.human = true;
    const sk = [];
    for (let i = 0; i < n; i++) sk.push(clamp(1 - i / Math.max(1, n - 1) * 0.75 - 0.12 + R.r(-0.24, 0.24)));
    for (const c of this.cars) {
      const a = c.ai;
      a.skill = sk[c.id];
      a.aggr = clamp(R() * 0.8 + 0.1) * this.D.agg;
      a.fav = R.r(-1.6, 1.6);
      a.react = R.r(0.05, 0.4);
      a.next = Math.floor(R() * 8);
      a.off = a.offS = 0;
      a.mis = R.r(12, 60) / this.D.mis;
      a.phase = R.r(0, 6);
    }
    const ds = t.ds;
    for (let i = 0; i < n; i++) {
      const c = this.cars[i], row = i >> 2, col = i & 3;
      const d = 6 + row * 7.5 + col * 1.7, lat = -5.1 + col * 3.4;
      const p = t.pos(t.N - d / ds, lat);
      c.x = p.x;
      c.z = p.z;
      c.h = Math.atan2(p.tx, p.tz);
      c.i = Math.floor(t.N - d / ds);
      c.laps = -1;
      t.locate(c.x, c.z, c.i, c.loc);
      c.i = c.loc.i;
      c.y = c.gh = c.loc.h;
      c.s = c.loc.s;
      c.prog = c.s * ds - t.len;
      c.ai.off = c.ai.offS = lat - t.line[c.i];
      this.ground(c, c.loc);
    }
    this.order = [...Array(n).keys()];
    this.cars.forEach((c, i) => c.place = i + 1);
    this.near = [...Array(n).keys()];
    this.slot = new Int32Array(n);
    this.pv = new Float64Array(n * NP);
    this.cu = new Float64Array(n * NP);
    for (const c of this.cars) this.snap(c);
    if (!this.nitro) for (const c of this.cars) c.nitro = 0;
    initAbilities(this, o, rng((o.seed ?? 1) ^ 24301));
    initThings(this, o.things !== false);
    this.profile();
    this.rank();
    this.stats = { passes: 0, maxPen: 0, maxWall: 0, wallHits: 0, carHits: 0, respawns: 0 };
  }
  // ---- interpolation store
  snap(c) {
    for (let k = 0, j = c.id * NP; k < NP; k++, j++) this.pv[j] = this.cu[j] = c[POSE[k]];
  }
  save(buf) {
    let j = 0;
    for (const c of this.cars) {
      buf[j++] = c.x;
      buf[j++] = c.y;
      buf[j++] = c.z;
      buf[j++] = c.h;
      buf[j++] = c.pitch;
      buf[j++] = c.roll;
      buf[j++] = c.spin;
      buf[j++] = c.steer;
      buf[j++] = c.speed;
      buf[j++] = c.gh;
    }
  }
  load(a) {
    const p = this.pv, q = this.cu;
    let j = 0;
    const L = () => {
      const v = p[j] + (q[j] - p[j]) * a;
      j++;
      return v;
    };
    for (const c of this.cars) {
      c.x = L();
      c.y = L();
      c.z = L();
      c.h = L();
      c.pitch = L();
      c.roll = L();
      c.spin = L();
      c.steer = L();
      c.speed = L();
      c.gh = L();
    }
  }
  lerpState(alpha = clamp(this.acc / SUB)) {
    this.load(alpha);
    return this.cars;
  }
  // place a car (respawn, tests)
  setPose(c, i, lat = 0, v = 0) {
    const t = this.t, p = t.pos(i, lat);
    c.x = p.x;
    c.z = p.z;
    c.h = Math.atan2(p.tx, p.tz);
    c.vx = p.tx * v;
    c.vz = p.tz * v;
    c.vy = c.yaw = c.lat = 0;
    c.speed = v;
    c.air = false;
    c.airT = 0;
    const N2 = t.N, old = c.s;
    c.i = (Math.floor(i) % N2 + N2) % N2;
    t.locate(c.x, c.z, c.i, c.loc);
    c.i = c.loc.i;
    c.s = c.loc.s;
    const d = c.s - old;
    if (d < -N2 / 2) c.laps++;
    else if (d > N2 / 2) c.laps--;
    c.prog = c.laps * t.len + c.s * t.ds;
    c.y = c.gh = c.loc.h;
    c.gvy = 0;
    c.st = c.steer = 0;
    c.slip = 0;
    c.ai.offS = c.ai.off = lat - t.line[c.i];
    this.ground(c, c.loc);
    this.snap(c);
  }
  // ---- main entry
  step(dt, input, env) {
    dt = Math.min(dt || 0, 0.1);
    if (env) {
      this.env.wet = clamp(env.wet || 0);
      this.env.snow = clamp(env.snow || 0);
    }
    if (this.state == "grid") {
      this.state = "count";
      this.countdown = 3;
      this.cn = 4;
    }
    if (this.pfT === void 0 || (this.pfT -= dt) <= 0) {
      this.pfT = 1;
      const e = this.env;
      if (Math.abs(e.wet - this.pw) + Math.abs(e.snow - this.ps) > 0.02) this.profile();
    }
    this.inp = input || this.inp || {};
    this.load(1);
    this.acc += dt;
    let moved = false;
    while (this.acc >= SUB) {
      this.acc -= SUB;
      this.pv.set(this.cu);
      this.sub(SUB);
      this.save(this.cu);
      for (const c of this.cars) if (c.tele) {
        c.tele = false;
        this.snap(c);
      }
      moved = true;
    }
    if (moved) {
      this.rank();
      if (this.events.length > 400) this.events.splice(0, this.events.length - 400);
    }
    this.load(this.acc / SUB);
  }
  sub(dt) {
    this.tick++;
    const cars = this.cars;
    if (this.state == "count") {
      const b = Math.ceil(this.countdown);
      if (b != this.cn && b > 0) {
        this.cn = b;
        this.events.push({ t: "count", n: b });
      }
      this.countdown -= dt;
      for (const c of cars) if (!c.net) this.controls(c, dt, true);
      if (this.countdown <= 0) {
        this.state = "race";
        this.countdown = 0;
        this.events.push({ t: "go" });
      }
      return;
    }
    this.time += dt;
    if ((this.tick & 7) == 0) this.sortNear();
    for (const c of cars) {
      if (c.gone) continue;
      if (c.net) this.ghost(c, dt);
      else {
        this.controls(c, dt, false);
        this.move(c, dt);
      }
    }
    stepAbilities(this, dt);
    stepThings(this, dt);
    this.collide(dt);
    for (const c of cars) if (!c.gone && !c.net) {
      this.walls(c, dt);
      this.progress(c, dt);
    }
    if (this.state == "race") {
      let run = 0;
      for (const c of cars) if (!c.finished && !(c.wrecked && !c.human)) run++;
      if (!run || this.time > this.limit) this.state = "done";
    }
  }
  // ---- surface
  muAt(sf, wet, snow, out) {
    let s2 = Math.max(snow, sf == 2 ? 1 : 0);
    return (sf == 1 ? Math.min(0.7, lerp(1, 0.62, s2)) : lerp(1, 0.62, s2)) * lerp(1, 0.78, wet * (1 - s2 * 0.8));
  }
  profile() {
    const t = this.t, N2 = t.N, { wet, snow } = this.env;
    this.pw = wet;
    this.ps = snow;
    const mk = () => new Float32Array(N2);
    this.vL = this.vL || mk();
    this.vC = this.vC || mk();
    this.muT = mk();
    const K = t.lineK.slice(), C = mk();
    for (let i = 0; i < N2; i++) {
      let a = 0, b = 0;
      for (let q = -3; q <= 3; q++) {
        a += t.lineK[(i + q + N2) % N2];
        b += t.k[(i + q + N2) % N2];
      }
      K[i] = a / 7;
      C[i] = Math.abs(b / 7);
      this.muT[i] = this.muAt(t.surf[i], wet, snow);
    }
    const air = new Uint8Array(N2);
    for (const j of t.jump || []) for (let q = -1; q < 34; q++) air[(j + q + N2) % N2] = q < 24 ? 1 : 2;
    this.airZ = air;
    const hop = new Uint8Array(N2);
    if (this.D.turn > 1) for (const j of t.jump || []) for (let q = 24; q < 85; q++) hop[(j + q) % N2] = 1;
    for (const [v, k] of [[this.vL, K], [this.vC, C]]) {
      for (let i = 0; i < N2; i++) {
        let m = 1;
        for (let q = -4; q <= 4; q++) m = Math.min(m, this.muT[(i + q + N2) % N2]);
        if (air[i]) m *= air[i] == 1 ? 0.42 : 0.75;
        v[i] = Math.min(95, Math.sqrt(GRIP * 0.97 * m / Math.max(k[i], 8e-4)));
        if (this.D.turn > 1) v[i] *= 1 - 0.08 * sstep(0.036, 0.058, k[i]);
      }
      for (let r = 0; r < 2; r++) for (let i = N2 - 1; i >= 0; i--) {
        const b = (i + 1) % N2, B2 = air[i] == 1 ? 1 : (air[i] ? 0.6 : hop[i] ? 0.3 : 1) * (15 * this.muT[i] + 9.8 * clamp(t.slope[i], -0.15, 0.15));
        v[i] = Math.min(v[i], Math.sqrt(v[b] ** 2 + 2 * B2 * t.ds));
      }
    }
  }
  // ---- driver input -> controls
  controls(c, dt, hold) {
    let st = 0, th = 0, br = 0, hb = false, ni = false;
    if (c.isPlayer && !c.finished && !c.auto) {
      const n = this.inp;
      st = clamp(+n.steer || 0, -1, 1);
      th = clamp(+n.throttle || 0);
      br = clamp(+n.brake || 0);
      hb = !!n.hb;
      ni = !!n.nitro;
      if (c.guide > 0 && !hold) {
        c.guide -= dt;
        const d = c.draft, ab = c.ability;
        c.ability = null;
        this.think(c, dt);
        c.ability = ab;
        c.draft = d;
        this.drive(c, dt);
        st = lerp(st, c.aiS, clamp(c.guide * 2));
      }
      if (n.reset && !c.rstHeld && !hold && !c.wrecked && this.time - (c.rstT || -9) > 2) {
        c.rstT = this.time;
        this.respawn(c, 6);
      }
      c.rstHeld = !!n.reset;
      if (n.ability && !c.abHeld && !hold) pressAbility(this, c);
      c.abHeld = !!n.ability;
    } else if (!hold) {
      if (!c.wrecked) {
        if ((this.tick + c.ai.next & 7) == 0) this.think(c, 8 * dt);
        if ((this.tick & 1) == (c.id & 1) || c.aiS === void 0) this.drive(c, 2 * dt);
        st = c.aiS;
        th = c.aiT;
        br = c.aiB;
        ni = c.aiN;
        hb = false;
        if (this.time < c.ai.react) th = 0;
      }
    } else th = 0.2 + 0.4 * Math.max(0, Math.sin(this.countdown * 7 + c.id));
    if (c.wrecked) {
      st = c.st * 0.5;
      th = 0;
      br = 0.12;
      hb = ni = false;
    }
    if (c.spinT > 0) {
      st = th = br = 0;
      hb = ni = false;
    }
    if (hold) {
      c.throttle = th;
      c.st = 0;
      c.steer += (st - c.steer) * Math.min(1, dt * 8);
      return;
    }
    const u = Math.abs(c.speed), dr = st - c.st, back = st * c.st < 0 || Math.abs(st) < Math.abs(c.st);
    const rate = (back ? lerp(13, 10, clamp(u / 60)) : lerp(9.5, 6, clamp(u / 55))) * (c.isPlayer && !c.auto ? 1 : 1.8);
    c.st += clamp(dr, -rate * dt, rate * dt);
    c.throttle = th;
    c.brake = br;
    c.hb = hb;
    c.nitroOn = ni;
    c.steer = c.st * lerp(1, 0.45, clamp(u / 55));
  }
  // ---- vehicle dynamics
  move(c, dt) {
    const L = c.loc, t = this.t;
    let sh = Math.sin(c.h), ch = Math.cos(c.h), u = c.vx * sh + c.vz * ch, v = -c.vx * ch + c.vz * sh;
    const au = Math.abs(u);
    const gap = c.y - c.gh, air = c.air;
    const latA = Math.abs(L.lat), verge = latA + c.hw > t.hw, curb = !verge && latA + c.hw > t.hw - 1.1 && (L.lat > 0 ? t.curbR[c.i] : t.curbL[c.i]) > 0.3;
    let mu = this.muAt(L.sf, this.env.wet, this.env.snow);
    if (verge) mu *= 0.84;
    mu *= gripOf(c) * (c.shove > 0 ? 0.35 : 1);
    c.mu += (mu - c.mu) * Math.min(1, dt * 10);
    mu = c.mu;
    c.rough = (verge ? 0.7 : curb ? 0.45 : L.sf == 1 ? 0.35 : 0) * clamp(au / 25);
    const dm = c.dmg, ai = c.ai, isAI = !c.isPlayer || c.auto || c.finished;
    let boost = false;
    if (!this.nitro) c.nitro = 0;
    else if (c.nitroOn && c.nitro > 0 && u > 4 && !air && (c.boost || c.nitro > 0.08)) {
      boost = true;
      c.nitro = Math.max(0, c.nitro - dt / 3.4);
    } else {
      c.nitro = Math.min(1, c.nitro + dt * (0.017 + (c.slip > 0.25 && u > 12 ? 0.17 * Math.min(1, c.slip * 1.6) : 0) + (u > 25 ? c.draft * 0.11 : 0)));
    }
    c.boost = boost;
    {
      const s2 = Math.sign(c.st), on = !isAI && !air && u > (c.bd > 0 ? 9 : 13) && !(c.spinT > 0);
      c.brkT = c.brake > 0.25 ? 0.3 : c.brkT - dt;
      if (on && c.brkT > 0 && Math.abs(c.st) > 0.4 && (c.bd <= 0 || s2 == c.bdS)) {
        c.bdS = s2;
        c.bd = Math.min(1, c.bd + dt * 5);
      } else c.bd = Math.max(0, c.bd - dt * (on && thrOf(c) && c.st * c.bdS > 0.3 ? lerp(2.6, 0.8, clamp((mu - 0.6) * 4)) : 4));
    }
    const bd = c.bd;
    if (!air) {
      const load = clamp(1 - gap * 3, 0.35, 1), G2 = GRIP * c.grip * mu * load * (1 - 0.06 * dm) * (isAI ? this.D.grip : 1.12);
      let vt = c.vtop * (1 - 0.1 * dm) * (boost ? 1.13 : 1) * (1 + 0.075 * c.draft), A = c.acc * 0.78 * (1 - 0.15 * dm) * (boost ? 1.55 : 1);
      if (isAI) {
        const e = this.D.eng * ai.rub;
        vt *= e;
        A *= lerp(1, e, 0.5);
      }
      if (verge) vt *= 0.8;
      else if (L.sf == 1) vt *= 0.93;
      let a = 0, wheelspin = 0, drv = 0;
      const thr = c.throttle;
      if (thr > 0) {
        if (u < -0.5) a += BRAKE * mu * thr;
        else {
          const q = Math.max(0, u / vt);
          let e = A * thr * (q < 1 ? 1 - Math.pow(q, 3.2) : -(q - 1) * 6);
          const lim = 13.5 * mu * load * c.grip * (boost ? 1.25 : 1);
          if (e > lim) {
            wheelspin = (e - lim) / lim;
            e = lim;
          }
          a += e;
          drv = e;
        }
      } else a -= clamp(u, -1, 1) * (1.6 + au * 0.045);
      if (c.brake > 0) {
        if (u > 0.8) a -= BRAKE * mu * c.brake * load * c.grip * (1 - 0.6 * bd) * (isAI ? this.D.turn : 1);
        else if (thr < 0.1) a -= u > -13 ? 7.5 * c.brake * mu : 0;
      }
      if (c.hb) a -= clamp(u, -1, 1) * (isAI ? 7 : 4.2) * mu;
      if (verge) a -= clamp(u * 0.2, -1, 1) * (1.5 + au * 0.05);
      a -= 9.8 * clamp(L.slope, -0.35, 0.35) * (sh * L.tx + ch * L.tz);
      const beta = au > 2 ? Math.atan2(v, au) : 0, ab = Math.abs(beta), into = !isAI && c.st * beta < -0.03 && thr > 0.3;
      const brk = c.brake * (u > 1 ? 1 : 0);
      let Gl = G2 * Math.sqrt(1 - 0.42 * brk * brk) * (c.hb ? 0.42 : 1) * (ab > 0.16 ? lerp(1, isAI ? 0.86 : 0.97, clamp((ab - 0.16) / 0.3)) : 1);
      if (wheelspin > 0 && u > 6) Gl *= 1 - 0.22 * clamp(wheelspin * 2) * Math.abs(c.st);
      if (!isAI && mu < 0.8 && u > 8) Gl *= 1 - 0.22 * thr * Math.abs(c.st);
      if (bd > 0) Gl = lerp(Gl, G2 * lerp(0.5, mu < 0.75 ? 1.12 : 1, Math.abs(c.st)), bd);
      const wall = 9.8 * clamp(L.bank, -0.12, 0.12) * (au > 4 ? 1 : 0), al = -clamp(v * 13, -Gl, Gl);
      {
        const q = clamp(Math.abs(al) / Math.max(G2, 1)), f = isAI ? 0.8 : 1;
        if (drv > 0) a -= drv * (1 - Math.sqrt(1 - (isAI ? 0.86 : 0.82) * q * q)) * f;
        if (u > 5) a -= (0.5 + (isAI ? 4.6 : 3.2) * Math.abs(c.st)) * q * q * sstep(8, 24, u) * f;
      }
      const kl = Math.min(KMAX, GRIP * c.grip * load * lerp(1, mu, isAI ? 0.72 : lerp(0.72, 0.35, thr)) * (c.hb ? 2.1 : isAI ? 1.1 * this.D.turn : 1.36 + 0.3 * brk) / Math.max(u * u, 1));
      let yt = -c.st * u * kl;
      const dz = c.hb ? 0.62 : into ? lerp(0.24, 0.4, clamp((mu - 0.45) * 2)) : mu < 0.75 ? 0.22 : 0.13;
      if (au > 4 && ab > dz && u > 0) yt -= (1 - bd) * Math.sign(beta) * (ab - dz) * (ab > 0.9 ? 5 : c.hb ? 1.6 : c.st * beta < -0.03 && thr > 0.5 ? 1.9 : 4.4);
      if (!isAI && this.assist && au > 12 && !c.hb && ab < 0.3) {
        const al2 = angDiff(Math.atan2(L.tx, L.tz), c.h), q = (1 - Math.min(1, Math.abs(c.st) * 1.6)) * sstep(12, 30, u) * this.assist;
        if (Math.abs(al2) < 0.6) yt += q * (al2 * 1.7 - L.k * u * 0.6);
      }
      if (bd > 0) yt = lerp(yt, clamp(-al / Math.max(u, 8) + (-c.st * (mu < 0.75 ? 0.42 : 0.5) * sstep(8, 15, u) - beta) * 4.5, -2.4, 2.4), bd);
      const wild = Math.abs(c.yaw) > 2.6 || ab > 0.95;
      c.yaw += (yt - c.yaw) * Math.min(1, dt * (wild ? 3.2 : lerp(6, 11, mu)));
      if (ab > 0.12 && (thr > 0.3 || bd > 0.5) && ab < 1.1) a += Math.abs(al) * Math.sin(ab) * (isAI ? 0.5 : 0.4 + 0.35 * bd);
      c.vx += (sh * a - ch * al) * dt;
      c.vz += (ch * a + sh * al) * dt;
      c.vx -= L.tz * wall * dt;
      c.vz += L.tx * wall * dt;
      if (au < 1.2 && thr < 0.05 && c.brake < 0.05) {
        c.vx *= 1 - 2 * dt;
        c.vz *= 1 - 2 * dt;
      }
      const sl = clamp(clamp((Math.abs(v) - 2.1) / 6.5) + clamp(wheelspin * 0.7) * (u < 16 ? 1 : 0) + (brk > 0.85 && mu < 0.8 ? 0.25 : 0));
      c.slip += (sl - c.slip) * Math.min(1, dt * 14);
      c.spin += (u + (wheelspin > 0 ? wheelspin * 9 * (1 - clamp(u / 25)) : 0)) * (c.hb ? 0.15 : 1) / 0.34 * dt;
    } else {
      c.yaw *= 1 - 1.5 * dt;
      c.yaw += (-c.st * 0.35 - c.yaw * 0.5) * dt;
      c.slip *= 1 - 6 * dt;
      c.spin += u / 0.34 * dt;
      const k = angDiff(Math.atan2(c.vx, c.vz), c.h);
      if (u > 8 && Math.abs(k) < 0.6) c.h += k * 1.6 * dt;
      const al = c.st * 9 * dt * clamp(u / 20);
      c.vx -= ch * al;
      c.vz += sh * al;
    }
    twist(c, dt);
    c.yaw = clamp(c.yaw, -7, 7);
    c.h += c.yaw * dt;
    c.x += c.vx * dt;
    c.z += c.vz * dt;
    t.locate(c.x, c.z, c.i, L);
    c.i = L.i;
    const g = L.h;
    const tv = c.vx * L.tx + c.vz * L.tz;
    let gv = clamp((g - c.gh) / dt, -9, 9);
    c.gh = g;
    c.vy -= GRAV * dt;
    const yb = c.y + c.vy * dt;
    if (yb <= g) {
      if (c.air) {
        const imp = gv - c.vy;
        if (c.airT > 0.18 && imp > 2) {
          this.events.push({ t: "land", id: c.id, v: imp });
          c.vx *= 0.985;
          c.vz *= 0.985;
        }
        c.air = false;
      }
      c.y = g;
      c.gvy += (gv - c.gvy) * Math.min(1, dt * 45);
      c.vy = c.gvy;
      c.airT = 0;
    } else {
      c.y = yb;
      if (yb - g > 0.14) {
        c.air = true;
        c.airT += dt;
      } else if (!c.air) c.airT = 0;
    }
    this.ground(c, L, dt);
    sh = Math.sin(c.h);
    ch = Math.cos(c.h);
    c.speed = c.vx * sh + c.vz * ch;
    c.lat = -c.vx * ch + c.vz * sh;
    c.sf = L.sf;
    c.lapT += dt;
  }
  ground(c, L, dt = 1) {
    const sh = Math.sin(c.h), ch = Math.cos(c.h), f = sh * L.tx + ch * L.tz, r = -sh * L.tz + ch * L.tx;
    const sl = clamp(L.slope, -0.3, 0.3), b = L.bank;
    let p, ro;
    if (c.air) {
      p = clamp(Math.atan2(c.vy, Math.max(12, Math.abs(c.speed))) * 0.55, -0.22, 0.25);
      ro = c.roll * 0.99;
    } else {
      p = Math.atan(sl * f - b * r);
      ro = Math.atan(b * f + sl * r);
    }
    const k = Math.min(1, dt * (c.air ? 2.5 : 16));
    c.pitch += (p - c.pitch) * k;
    c.roll += (ro - c.roll) * k;
  }
  progress(c, dt) {
    const N2 = this.t.N, o = c.s, s2 = c.loc.s;
    if (s2 - o < -N2 / 2) c.laps++;
    else if (s2 - o > N2 / 2) c.laps--;
    c.s = s2;
    c.prog = c.laps * this.t.len + s2 * this.t.ds;
    c.lap = clamp(c.laps + 1, 1, this.laps);
    c.scrape *= 1 - 8 * dt;
    c.evT -= dt;
    c.shove -= dt;
    c.kickT -= dt;
    c.hit *= 1 - 5 * dt;
    c.recent = Math.max(0, c.recent - dt * 0.05);
    if (!c.finished) c.time = this.time;
    if (c.laps > c.maxLaps) {
      c.maxLaps = c.laps;
      if (!c.finished) {
        c.lastLap = c.lapT;
        c.best = c.best ? Math.min(c.best, c.lapT) : c.lapT;
        c.lapT = 0;
        if (c.laps >= this.laps && this.time <= this.limit && !(c.wrecked && !c.human)) {
          c.finished = true;
          c.time = c.finT = this.time;
          this.limit = Math.min(this.limit, this.time + this.left);
          c.place = ++this.finCount;
          this.events.push({ t: "lap", id: c.id }, { t: "finish", id: c.id, place: c.place });
          if (c.human) {
            c.wrecked = false;
            c.dmg = Math.min(c.dmg, 0.6);
          }
        } else this.events.push({ t: "lap", id: c.id });
      }
    }
    if (c.dmg >= 1 && !c.wrecked) {
      if (c.finished) c.dmg = 0.99;
      else {
        c.wrecked = true;
        c.wreckT = 0;
        c.dmg = 1;
        c.wreckAt = this.time;
        this.events.push({ t: "wreck", id: c.id, player: c.isPlayer });
      }
    }
    if (c.wrecked) {
      c.wreckT += dt;
      if (c.human) {
        if (c.wreckT > 2.5) {
          c.wrecked = false;
          c.dmg = 0.4;
          this.respawn(c, 10);
        }
      } else if (c.wreckT > 6) {
        c.gone = true;
        c.y = c.gh = -500;
        c.vx = c.vz = c.vy = c.speed = 0;
        c.tele = true;
      }
    }
    if (c.dmg < 1 && (c.invT -= dt) > 0) c.dmg = Math.min(c.dmg, c.invD);
    if (c.isPlayer && !c.auto) this.unstick(c, dt);
    if (!(Math.abs(c.x) < 1e5) || !(Math.abs(c.vx) < 1e4) || Math.abs(c.loc.lat) > 30) {
      c.vx = c.vz = 0;
      c.yaw = 0;
      this.nan = (this.nan || 0) + 1;
      this.setPose(c, c.i || 0, 0, 5);
      c.tele = true;
    }
  }
  /** a person who holds a pedal but stays within 4 m of the same spot is stuck: back on the road without having to know the key for it */
  unstick(c, dt) {
    const k = c.stk || (c.stk = { x: c.x, z: c.z, t: 0 });
    if (c.finished || c.wrecked || Math.hypot(c.x - k.x, c.z - k.z) > 4) {
      k.x = c.x;
      k.z = c.z;
      if (c.finished || c.wrecked || Math.hypot(c.vx, c.vz) > 1) {
        k.t = 0;
        return;
      }
    }
    if (c.throttle > 0.3 || c.brake > 0.3) k.t += dt;
    if (k.t < STUCK) return;
    k.t = 0;
    c.rstT = this.time;
    c.guide = GUIDE;
    if (this.respawn(c, 6)) this.events.push({ t: "unstuck", id: c.id });
  }
  respawn(c, v = 12) {
    const t = this.t, N2 = t.N;
    let best = c.i, bs = -1e9;
    for (let q = 0; q <= 34; q += 2) {
      const i = (c.i - q + N2) % N2;
      for (const lat of [t.line[i], -4, 4, 0]) {
        let g = 99;
        for (const o of this.cars) {
          if (o === c || o.gone) continue;
          let d = (o.s - i) * t.ds;
          if (d > t.len / 2) d -= t.len;
          if (d < -t.len / 2) d += t.len;
          if (Math.abs(d) > 70) continue;
          const dl = Math.abs(o.loc.lat - lat);
          if (dl > 2.6) continue;
          const cl = d < 0 ? Math.max(0, o.speed - v) * 1.1 : Math.max(0, v - o.speed) * 0.6;
          g = Math.min(g, Math.abs(d) - 6 - cl);
        }
        const sc = Math.min(g, 12) * 3 - q * 0.5 - (lat == t.line[i] ? 0 : 1) - (this.airZ[i] || t.tight[i] ? 20 : 0);
        if (sc > bs) {
          bs = sc;
          best = i;
          c._l = lat;
        }
      }
      if (bs > 30) break;
    }
    if (bs < 3 && !c.human) {
      c.ai.badT = 1.5;
      c.ai.stuckT = 1;
      return false;
    }
    this.setPose(c, best, clamp(c._l, -t.hw + 1.5, t.hw - 1.5), v);
    c.tele = true;
    c.invT = 1.5;
    c.invD = c.dmg;
    c.ai.stuckT = c.ai.badT = c.ai.revT = c.ai.revN = 0;
    this.stats.respawns++;
    this.events.push({ t: "respawn", id: c.id });
    return true;
  }
  // ---- online play. c.net = this car is driven on another machine: it follows the received states instead of the tyre model.
  /** p: one car from unpackCars, t: race time it was sent at */
  receive(c, p, t) {
    if (c.nt && t < c.nt && t > c.nt - 2) return;
    const N2 = this.t.N, late = clamp(this.time - t, -0.3, 1.2), age = Math.min(late, 0.25), h = p.h + p.yaw * age, a = p.yaw * age, m = a * 0.5, rot = (q, x2, z2) => [x2 * Math.cos(q) + z2 * Math.sin(q), z2 * Math.cos(q) - x2 * Math.sin(q)];
    if (!(p.i < N2) || p.id !== c.id) return;
    const was = c.wrecked;
    if (p.wrecked && !was) {
      c.wrecked = true;
      c.wreckAt = this.time;
      c.wreckT = 0;
      this.events.push({ t: "wreck", id: c.id });
    } else if (!p.wrecked && was) {
      c.wrecked = false;
      this.events.push({ t: "respawn", id: c.id });
    }
    if (p.gone) {
      if (!c.gone) {
        c.gone = true;
        c.y = c.gh = -500;
        c.vx = c.vz = c.vy = c.speed = 0;
        c.tele = true;
      }
      return;
    }
    const v = rot(m, p.vx, p.vz), e = rot(a, p.vx, p.vz), g = this.gh || (this.gh = { loc: {} });
    g.x = p.x + v[0] * age;
    g.z = p.z + v[1] * age;
    g.h = h;
    g.vx = e[0];
    g.vz = e[1];
    g.i = p.i;
    if (late > age) {
      this.t.locate(g.x, g.z, g.i, g.loc);
      g.i = g.loc.i;
      for (let r = late - age; r > 1e-3; r -= 0.07) {
        const q = Math.min(r, 0.07);
        this.coast(g, q);
        g.x += g.vx * q;
        g.z += g.vz * q;
        this.t.locate(g.x, g.z, g.i, g.loc);
        g.i = g.loc.i;
      }
    }
    const x = g.x, z = g.z, far = !c.nt || Math.hypot(c.x - x, c.z - z) > 45 || c.gone;
    c.gone = false;
    c.nt = t;
    c.ntL = this.time;
    c.vx = g.vx;
    c.vz = g.vz;
    c.yaw = late > age ? 0 : p.yaw;
    c.st = p.st;
    c.steer = p.st * lerp(1, 0.45, clamp(Math.hypot(p.vx, p.vz) / 55));
    c.dmg = p.dmg;
    c.boost = p.boost && this.nitro;
    c.brake = +p.brake;
    c.hb = p.hb;
    c.throttle = +p.throttle;
    c.air = p.air;
    if (p.air) c.vy = p.vy - GRAV * age;
    if (far) {
      c.x = x;
      c.z = z;
      c.h = g.h;
      c.i = g.i;
      c.ex = c.ez = c.eh = 0;
      this.t.locate(x, z, c.i, c.loc);
      c.i = c.loc.i;
      c.s = c.loc.s;
      c.gh = c.loc.h;
      c.y = p.air ? Math.max(p.y, c.gh) : c.gh;
      c.laps = p.laps;
      c.tele = true;
    } else {
      c.ex = c.x - x;
      c.ez = c.z - z;
      c.eh = angDiff(c.h, g.h);
    }
    c.laps += Math.round((p.laps * N2 + p.i - (c.laps * N2 + c.s)) / N2);
    this.lapsOf(c);
  }
  /** a whole packet; keep(c) says which of its cars to take */
  receiveAll(pk, keep) {
    this.load(1);
    for (const p of pk.cars) {
      const c = this.cars[p.id];
      if (c && c.net && keep(c)) {
        this.receive(c, p, pk.time);
        if (c.tele) {
          c.tele = false;
          this.snap(c);
        }
      }
    }
    this.save(this.cu);
    this.load(clamp(this.acc / SUB));
  }
  /** no fresh news of a car: it is most likely still following the road, so it does that here too, slowing for corners */
  coast(c, dt) {
    const L = c.loc, v = c.vx * L.tx + c.vz * L.tz;
    if (v < 4) {
      const q = 1 - Math.min(1, dt * 1.2);
      c.vx *= q;
      c.vz *= q;
      return;
    }
    const top = this.vL[(c.i + Math.round(v * 0.3 / this.t.ds)) % this.t.N] * 0.85, w = v > top ? Math.max(top, v - 14 * dt) : v, lim = this.t.hw - 1.3, u = Math.abs(L.lat) > lim ? -Math.sign(L.lat) : (c.vz * L.tx - c.vx * L.tz) * (1 - Math.min(1, dt * 5));
    c.vx = L.tx * w - L.tz * u;
    c.vz = L.tz * w + L.tx * u;
    c.h += angDiff(Math.atan2(L.tx, L.tz), c.h) * Math.min(1, dt * 6);
  }
  ghost(c, dt) {
    const L = c.loc, age = this.time - (c.ntL || 0), off = Math.hypot(c.ex || 0, c.ez || 0), sp = Math.hypot(c.vx, c.vz);
    let k = Math.min(1, dt * 9);
    if (age > 0.25 && !c.air) {
      c.yaw = 0;
      this.coast(c, dt);
      if (age > 5) {
        const q = 1 - Math.min(1, dt * 1.2);
        c.vx *= q;
        c.vz *= q;
      }
    }
    if (off > 0.01) k = Math.min(k, (4 + sp * 0.2 + off * 1.2) * dt / off);
    c.soft = age > 0.6 || off > 3;
    const a = c.yaw * dt, s2 = Math.sin(a), o = Math.cos(a), vx = c.vx * o + c.vz * s2;
    c.vz = c.vz * o - c.vx * s2;
    c.vx = vx;
    c.x += c.vx * dt - (c.ex || 0) * k;
    c.z += c.vz * dt - (c.ez || 0) * k;
    c.h += a - (c.eh || 0) * k;
    c.ex *= 1 - k;
    c.ez *= 1 - k;
    c.eh *= 1 - k;
    this.t.locate(c.x, c.z, c.i, L);
    c.i = L.i;
    c.gh = L.h;
    if (c.air) {
      c.vy -= GRAV * dt;
      c.y += c.vy * dt;
      c.airT += dt;
      if (c.y <= c.gh) {
        c.y = c.gh;
        c.air = false;
        c.airT = 0;
      }
    } else {
      c.y = c.gh;
      c.airT = 0;
    }
    this.ground(c, L, dt);
    const sh = Math.sin(c.h), ch = Math.cos(c.h), was = c.s;
    c.speed = c.vx * sh + c.vz * ch;
    c.lat = -c.vx * ch + c.vz * sh;
    c.sf = L.sf;
    c.mu = this.muAt(L.sf, this.env.wet, this.env.snow);
    c.spin += c.speed * (c.hb ? 0.15 : 1) / 0.34 * dt;
    c.slip += (clamp((Math.abs(c.lat) - 2.1) / 6.5) - c.slip) * Math.min(1, dt * 14);
    c.s = L.s;
    if (c.s - was < -this.t.N / 2) c.laps++;
    else if (c.s - was > this.t.N / 2) c.laps--;
    this.lapsOf(c);
    c.evT -= dt;
    c.hit *= 1 - 5 * dt;
    c.scrape *= 1 - 8 * dt;
    c.lapT += dt;
    if (!c.finished) c.time = this.time;
  }
  lapsOf(c) {
    c.prog = c.laps * this.t.len + c.s * this.t.ds;
    c.lap = clamp(c.laps + 1, 1, this.laps);
    c.maxLaps = Math.max(c.maxLaps, c.laps);
  }
  /** hand a car over to this machine (its driver left, or the host changed) or back to the network */
  own(c, on) {
    if (c.net === !on) return;
    c.net = !on;
    c.ex = c.ez = c.eh = 0;
    if (on) {
      c.ai.off = c.ai.offS = clamp(c.loc.lat || 0, -6.5, 6.5) - this.t.line[c.i];
      c.ai.stuckT = c.ai.badT = c.ai.slowT = c.ai.revT = 0;
      c.gvy = 0;
      c.invT = 1;
      c.invD = c.dmg;
      c.wreckT = 0;
      c.wreckAt ??= this.time;
    } else c.nt = 0;
  }
  /** result of a car whose own machine says it has finished */
  finishNet(c, time, best) {
    if (c.finished || !(time > 0)) return;
    c.finished = true;
    c.time = c.finT = time;
    this.limit = Math.min(this.limit, time + this.left);
    c.best = best || 0;
    c.wrecked = false;
    c.gone = false;
    this.finCount++;
    this.rank();
    this.events.push({ t: "lap", id: c.id }, { t: "finish", id: c.id, place: c.place });
  }
  // ---- contacts
  collide(dt) {
    const cs = this.cars, n = this.n, pr = this.pairs || (this.pairs = []);
    let m = 0;
    for (let a = 0; a < n; a++) {
      const A = cs[a];
      if (A.gone) continue;
      const ax = A.x, az = A.z;
      for (let b = a + 1; b < n; b++) {
        const B2 = cs[b];
        if (A.net && (B2.net || A.soft) || B2.net && B2.soft) continue;
        const dx = B2.x - ax, dz = B2.z - az;
        if (dx > 6 || dx < -6 || dz > 6 || dz < -6 || B2.gone) continue;
        const r = A.rad + B2.rad;
        if (dx * dx + dz * dz < r * r && Math.abs(A.y - B2.y) < 2) {
          pr[m++] = A;
          pr[m++] = B2;
        }
      }
    }
    for (let it = 0; it < 3; it++) for (let k = 0; k < m; k += 2) this.pair(pr[k], pr[k + 1], it);
  }
  pair(A, B2, it) {
    const as = Math.sin(A.h), ac = Math.cos(A.h), bs = Math.sin(B2.h), bc = Math.cos(B2.h), dx = B2.x - A.x, dz = B2.z - A.z;
    const ff = Math.abs(as * bs + ac * bc), fr = Math.abs(-as * bc + ac * bs);
    let pen = 1e9, nx = 0, nz = 0;
    let d = dx * as + dz * ac, o = A.hl + B2.hl * ff + B2.hw * fr - Math.abs(d);
    if (o <= 0) return;
    if (o < pen) {
      pen = o;
      const s2 = d < 0 ? -1 : 1;
      nx = as * s2;
      nz = ac * s2;
    }
    d = -dx * ac + dz * as;
    o = A.hw + B2.hl * fr + B2.hw * ff - Math.abs(d);
    if (o <= 0) return;
    if (o < pen) {
      pen = o;
      const s2 = d < 0 ? -1 : 1;
      nx = -ac * s2;
      nz = as * s2;
    }
    d = dx * bs + dz * bc;
    o = B2.hl + A.hl * ff + A.hw * fr - Math.abs(d);
    if (o <= 0) return;
    if (o < pen) {
      pen = o;
      const s2 = d < 0 ? -1 : 1;
      nx = bs * s2;
      nz = bc * s2;
    }
    d = -dx * bc + dz * bs;
    o = B2.hw + A.hl * fr + A.hw * ff - Math.abs(d);
    if (o <= 0) return;
    if (o < pen) {
      pen = o;
      const s2 = d < 0 ? -1 : 1;
      nx = -bc * s2;
      nz = bs * s2;
    }
    if (it == 0 && pen > this.stats.maxPen) this.stats.maxPen = pen;
    let px = 0, pz = 0, w = 0;
    for (let k = 0; k < 8; k++) {
      const P2 = k < 4 ? A : B2, Q = k < 4 ? B2 : A, ps = k < 4 ? as : bs, pc = k < 4 ? ac : bc, qs = k < 4 ? bs : as, qc = k < 4 ? bc : ac;
      const l = (k & 1 ? 1 : -1) * P2.hl, e2 = (k & 2 ? 1 : -1) * P2.hw, x = P2.x + ps * l - pc * e2, z = P2.z + pc * l + ps * e2, ex = x - Q.x, ez = z - Q.z;
      if (Math.abs(ex * qs + ez * qc) <= Q.hl + 0.03 && Math.abs(-ex * qc + ez * qs) <= Q.hw + 0.03) {
        px += x;
        pz += z;
        w++;
      }
    }
    if (w) {
      px /= w;
      pz /= w;
    } else {
      px = (A.x + B2.x) / 2;
      pz = (A.z + B2.z) / 2;
    }
    const rax = px - A.x, raz = pz - A.z, rbx = px - B2.x, rbz = pz - B2.z;
    const vx = B2.vx + B2.yaw * rbz - A.vx - A.yaw * raz, vz = B2.vz - B2.yaw * rbx - A.vz + A.yaw * rax, vn = vx * nx + vz * nz;
    if (it == 0 && vn < 0) this.sideHit(A, B2, nx, nz, -vn);
    const wt = A.im + B2.im, cor = Math.max(0, pen - 0.015) * (it == 0 ? 0.55 : 0.35) / wt;
    A.x -= nx * cor * A.im;
    A.z -= nz * cor * A.im;
    B2.x += nx * cor * B2.im;
    B2.z += nz * cor * B2.im;
    if (vn >= 0) return;
    const S = 0.55;
    const ca = raz * nx - rax * nz, cb = rbz * nx - rbx * nz, e = vn < -1.2 ? 0.25 : 0;
    const j = -(1 + e) * vn / (wt + ca * ca * A.ii * S + cb * cb * B2.ii * S);
    const tx = -nz, tz = nx, vt = vx * tx + vz * tz, ta = raz * tx - rax * tz, tb = rbz * tx - rbx * tz;
    const jt = clamp(-vt / (wt + ta * ta * A.ii * S + tb * tb * B2.ii * S), -0.22 * j, 0.22 * j);
    const ix = nx * j + tx * jt, iz = nz * j + tz * jt;
    A.vx -= ix * A.im;
    A.vz -= iz * A.im;
    B2.vx += ix * B2.im;
    B2.vz += iz * B2.im;
    A.yaw -= (raz * ix - rax * iz) * A.ii * S;
    B2.yaw += (rbz * ix - rbx * iz) * B2.ii * S;
    const imp = -vn;
    if (it == 0) A.scrape = B2.scrape = Math.min(1, Math.max(A.scrape, Math.abs(vt) * 0.05));
    if (imp > 1.6 && it == 0) {
      const ra = j * A.im, rb = j * B2.im;
      this.hurt(A, ra, 0.75);
      this.hurt(B2, rb, 0.75);
      if (A.evT <= 0 || B2.evT <= 0 || imp > 6) {
        A.evT = B2.evT = 0.12;
        this.stats.carHits++;
        this.events.push({ t: "hit", a: A.id, b: B2.id, x: px, y: (A.y + B2.y) / 2 + 0.5, z: pz, nx, nz, imp });
      }
    }
  }
  /** a push that the tyres cannot stop at once: direction (nx,nz), speed in m/s */
  shoveCar(c, nx, nz, v) {
    if (c.net || c.finished || c.wrecked) return;
    const L = c.loc, side = nx * -L.tz + nz * L.tx;
    c.vx += -L.tz * side * v;
    c.vz += L.tx * side * v;
    c.shove = Math.max(c.shove, 0.28);
  }
  // across the road only: nobody is pushed ahead
  /** a car leaning on or swinging into another one's side sends it across the road */
  sideHit(A, B2, nx, nz, imp) {
    const a = A.vx * nx + A.vz * nz, b = -(B2.vx * nx + B2.vz * nz), L = A.loc, w = Math.abs(nx * -L.tz + nz * L.tx);
    if (imp < 0.9 || w < 0.75) return;
    const P2 = a >= b ? A : B2, V = P2 === A ? B2 : A, s2 = P2 === A ? 1 : -1;
    if (V.kickT > 0 || P2.kickT > 0 || V.speed < 8) return;
    V.kickT = 0.7;
    P2.kickT = 0.35;
    const k = (P2.human ? 1 : V.human ? 0.55 : 0.6) * clamp(P2.mass / V.mass, 0.8, 1.35);
    this.shoveCar(V, nx * s2, nz * s2, Math.min(6.5, (2.2 + imp * 1.1) * k));
    this.stats.sideHits = (this.stats.sideHits || 0) + 1;
    this.events.push({ t: "side", id: P2.id, to: V.id, imp });
  }
  hurt(c, dv, k) {
    c.hit = Math.max(c.hit, clamp(dv / 10));
    if (c.net || !this.damage) return;
    const d = Math.max(0, dv * 1.6 - 2.4) * 0.15 * k * (c.human ? 0.2 * (c.auto ? 1 : this.D.dmgK) : this.D.hurt) / (1 + c.recent * 7);
    if (d > 0 && !c.finished) {
      c.recent += d;
      c.dmg = Math.min(1, c.dmg + d);
    }
  }
  walls(c, dt) {
    const L = c.loc, q = c.rad + 0.1;
    if (this.t.ib[L.i]) {
      const t = this.t, b = t.ib[L.i], o = t.ic[L.i], s2 = L.lat >= o ? 1 : -1, pen = b + c.hw - Math.abs(L.lat - o);
      if (s2 > 0) L.wL = -(o + b);
      else L.wR = o - b;
      if (pen > 0.3) {
        const u = Math.hypot(c.vx, c.vz), k = 1 - Math.min(0.5, 3 * dt);
        c.vx *= k;
        c.vz *= k;
        if (c.evT <= 0 && u > 5) {
          c.evT = 0.35;
          this.stats.wallHits++;
          this.hurt(c, u * 0.12, 0.8);
          this.events.push({ t: "hit", a: c.id, b: -1, x: c.x + L.tx * c.hl, y: c.y + 0.5, z: c.z + L.tz * c.hl, nx: -L.tx, nz: -L.tz, imp: Math.min(9, u * 0.2) });
        }
        const m = Math.min(pen, 16 * dt) * s2;
        c.x += -L.tz * m;
        c.z += L.tx * m;
        L.lat += m;
        return;
      }
    }
    if (L.lat + q < L.wR && L.lat - q > -L.wL) return;
    const rx = -L.tz, rz = L.tx;
    for (let it = 0; it < 2; it++) {
      const s2 = Math.sin(c.h), h = Math.cos(c.h), fr = s2 * rx + h * rz, rr = -h * rx + s2 * rz, ft = s2 * L.tx + h * L.tz, rt = -h * L.tx + s2 * L.tz;
      const lat = (c.x - this.wx(L)) * rx + (c.z - this.wz(L)) * rz;
      let pen = 0, side = 0, bl = 0, be = 0;
      for (let k = 0; k < 4; k++) {
        const l = (k & 1 ? 1 : -1) * c.hl, e2 = (k & 2 ? 1 : -1) * c.hw, a = l * ft + e2 * rt, q2 = lat + l * fr + e2 * rr - L.k * a * a * 0.5;
        const pr = q2 - L.wR, pl = -L.wL - q2;
        if (pr > pen) {
          pen = pr;
          side = 1;
          bl = l;
          be = e2;
        }
        if (pl > pen) {
          pen = pl;
          side = -1;
          bl = l;
          be = e2;
        }
      }
      if (!side) return;
      const nx = -rx * side, nz = -rz * side;
      c.x += nx * pen;
      c.z += nz * pen;
      L.lat -= side * pen;
      if (it == 0 && pen > this.stats.maxWall) this.stats.maxWall = pen;
      const px = s2 * bl - h * be, pz = h * bl + s2 * be, vx = c.vx + c.yaw * pz, vz = c.vz - c.yaw * px, vn = vx * nx + vz * nz;
      if (vn >= 0) continue;
      const S = 0.5, cn = pz * nx - px * nz, e = vn < -1.5 ? 0.28 : 0, j = -(1 + e) * vn / (c.im + cn * cn * c.ii * S);
      const tx = -nz, tz = nx, vt = vx * tx + vz * tz, ct = pz * tx - px * tz, jt = clamp(-vt / (c.im + ct * ct * c.ii * S), -0.16 * j, 0.16 * j);
      const ix = nx * j + tx * jt, iz = nz * j + tz * jt;
      c.vx += ix * c.im;
      c.vz += iz * c.im;
      c.yaw += (pz * ix - px * iz) * c.ii * S;
      c.scrape = Math.min(1, Math.max(c.scrape, Math.abs(vt) * 0.03));
      const al = c.speed > 0 ? angDiff(Math.atan2(L.tx, L.tz), c.h) : 0;
      if (c.speed > 6 && Math.abs(al) < 0.7) c.yaw += al * 4 * dt;
      if (vn < -1.6 && it == 0) {
        this.hurt(c, -vn, 0.8);
        if (c.evT <= 0 || vn < -6) {
          c.evT = 0.12;
          this.stats.wallHits++;
          this.events.push({ t: "hit", a: c.id, b: -1, x: c.x + px, y: c.y + 0.5, z: c.z + pz, nx, nz, imp: -vn });
        }
      }
    }
  }
  wx(L) {
    const t = this.t;
    return t.x[L.i0] + (t.x[(L.i0 + 1) % t.N] - t.x[L.i0]) * L.f;
  }
  wz(L) {
    const t = this.t;
    return t.z[L.i0] + (t.z[(L.i0 + 1) % t.N] - t.z[L.i0]) * L.f;
  }
  // ---- AI
  sortNear() {
    const a = this.near, cs = this.cars;
    for (let i = 1; i < a.length; i++) {
      const v = a[i], s2 = cs[v].s;
      let j = i - 1;
      while (j >= 0 && cs[a[j]].s > s2) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = v;
    }
    for (let i = 0; i < a.length; i++) this.slot[a[i]] = i;
  }
  think(c, dt) {
    if (c.ability) aiAbility(this, c, dt);
    const t = this.t, N2 = t.N, ds = t.ds, a = c.ai, n = this.n, u = Math.max(0, c.speed), lim = t.hw - c.hw - 0.25, R = this.R;
    const iL = Math.round(c.s + (6 + u * 0.45) / ds) % N2;
    const line = t.line[iL];
    let P2 = this.me;
    if (this.hum.length > 1 || this.hum.length && this.hum[0] !== P2) {
      let b = 1e9;
      for (const o of this.hum) {
        const d = o.finished ? 1e8 : Math.abs(o.prog - c.prog);
        if (o !== c && d < b) {
          b = d;
          P2 = o;
        }
      }
    }
    if (c !== P2 && !P2.finished) {
      const g = c.prog - P2.prog;
      a.rub = g > 0 ? 1 - this.D.rbF * clamp((g - 60) / 500) : 1 + this.D.rbB * clamp((-g - 60) / 400);
    } else a.rub = 1;
    if (c.finished) a.rub = 0.93;
    a.mis -= dt;
    if (a.misT > 0) a.misT -= dt;
    else if (a.mis < 0) {
      a.mis = R.r(18, 75) * lerp(0.6, 1.5, a.skill) / this.D.mis;
      a.misT = R.r(0.5, 1.5);
      a.misK = R() < 0.55 ? R.r(1.06, 1.16) : R.r(0.8, 0.92);
      a.misO = R.r(-2.6, 2.6);
    }
    if (a.bump > 0) a.bump -= dt;
    else if (R() < 0.012 * a.aggr * dt * 8) a.bump = R.r(0.6, 1.8);
    let pl = line + a.fav * sstep(0.02, 4e-3, Math.abs(t.k[iL])) + (a.misT > 0 ? a.misO : 0) + Math.sin(this.time * 0.23 + a.phase) * 0.5;
    if (this.time < 5 && c.prog < 60) pl = lerp(c.loc.lat, pl, clamp((this.time - 2) / 4));
    pl = clamp(pl, -lim, lim);
    let fight = 0;
    let lo = -lim, hi = lim, isl = 0;
    {
      const far2 = Math.round((14 + u * 1.05) / ds), e = c.hw + 0.3;
      for (let q = -2; q <= far2; q += 2) {
        const i = (c.i + q + N2) % N2;
        if (!t.tight[i]) continue;
        fight = 1;
        lo = Math.max(lo, e - t.sL[i]);
        hi = Math.min(hi, t.sR[i] - e);
        if (t.ib[i]) isl = Math.max(isl, t.ib[i] + e);
      }
      if (isl) {
        const s2 = Math.abs(c.loc.lat) > 1.2 && c.loc.lat * (a.side || (a.side = c.id & 1 ? 1 : -1)) < 0 && t.ib[(c.i + Math.round(u * 0.5 / ds)) % N2] ? Math.sign(c.loc.lat) : a.side;
        pl = s2 * Math.max(isl + 0.4, Math.abs(pl));
        pl = clamp(pl, lo, hi);
      } else a.side = 0;
      if (lo > hi) lo = hi = (lo + hi) / 2;
      pl = clamp(pl, lo, hi);
    }
    const NB = this.nb || (this.nb = []);
    let m = 0;
    c.draft = 0;
    for (let q = 1; q <= 22 && q < n; q++) {
      const o = this.cars[this.near[(this.slot[c.id] + q) % n]];
      let d = (o.s - c.s) * ds;
      if (d < 0) d += t.len;
      if (d > 70 || d < 0) break;
      if (o.gone) continue;
      o._d = d;
      NB[m++] = o;
      if (d > 4.6 && d < 34 && u > 24 && o.speed > 18 && Math.abs(o.loc.lat - c.loc.lat) < 1.5 && Math.abs(o.y - c.y) < 3) c.draft = Math.max(c.draft, 1 - (d - 4.6) / 30);
    }
    for (let q = 1; q <= 6 && q < n; q++) {
      const o = this.cars[this.near[(this.slot[c.id] - q + n) % n]];
      let d = (o.s - c.s) * ds;
      if (d > 0) d -= t.len;
      if (d < -18) break;
      if (o.gone) continue;
      o._d = d;
      NB[m++] = o;
    }
    a.ramC = (a.ramC ?? 3 + c.id % 7) - dt;
    if (a.ram > 0) {
      a.ram -= dt;
      const o = a.ramO;
      let d = (o.s - c.s) * ds;
      if (d > t.len / 2) d -= t.len;
      if (d < -t.len / 2) d += t.len;
      if (o.gone || Math.abs(d) > 6 || Math.abs(o.y - c.y) > 2 || Math.abs(t.k[iL]) > 0.02) a.ram = 0;
      else pl = clamp(o.loc.lat, lo, hi);
    } else if (a.ramC <= 0 && u > 16 && this.time > 7 && Math.abs(t.k[iL]) < 0.012 && !c.finished) for (let q = 0; q < m; q++) {
      const o = NB[q];
      if (Math.abs(o._d) > 4.2 || Math.abs(o.loc.lat - c.loc.lat) > 5 || o.wrecked || o.finished || R() > (o.human ? 0.5 : 0.22) * (this.damage ? 0.4 : 1)) continue;
      a.ram = R.r(0.7, 1.3);
      a.ramO = o;
      a.ramC = R.r(5, 11) * (1.5 - a.aggr);
      break;
    }
    const th = c.id % 3 ? thingsAhead(this, c, 8 + u * 1.1, this.thA || (this.thA = [])) : 0;
    const base = c.loc.lat, cur = clamp(a.off + line, -lim, lim);
    let bc = 1e9, bl = pl;
    const tight = sstep(8e-3, 0.03, Math.abs(t.k[iL]));
    for (let k = -1; k < 9; k++) {
      const x = k < 0 ? pl : lo + (hi - lo) * k / 8;
      let w = (isl && Math.abs(x) < isl ? 30 : 0) + (isl && x * c.loc.lat < 0 && Math.abs(c.loc.lat) > isl * 0.6 ? 12 : 0) + Math.abs(x - pl) * lerp(0.32, 0.6, tight) + Math.abs(x - base) * 0.12 + Math.abs(x - cur) * 0.28;
      for (let q = 0; q < th; q++) w += 1.6 * sstep(1.9, 1.1, Math.abs(x - this.thA[q]));
      for (let q = 0; q < m; q++) {
        const o = NB[q], d = o._d, ol = o.loc.lat + clamp((o.vx * -o.loc.tz + o.vz * o.loc.tx) * 0.35, -2, 2), sep = (c.wid + o.wid) / 2, ov = sstep(sep + 1, sep + 0.05, Math.abs(x - ol)), cs = u - o.speed;
        const L = (c.len + o.len) / 2;
        if (d > L + 0.6) {
          if (ov > 0) {
            const T = clamp(1 - (d - L) / (9 + Math.max(0, cs) * 2.4));
            w += ov * T * (1.3 + clamp(cs, 0, 14) * 0.75 + (o.wrecked || o.speed < 6 ? 8 : 0));
          }
        } else if (a.ram > 0 && o === a.ramO) continue;
        else if (d > -L - 0.8) {
          w += ov * (fight ? 2.2 : 7);
          if (!fight && ((ol - base) * (x - ol) > 0 || x > ol != base > ol)) w += 6;
        } else if (ov > 0 && cs < -0.5 && d > -16) w += ov * (1.6 - a.aggr * 1.9) * clamp(-cs / 5);
      }
      if (w < bc) {
        bc = w;
        bl = x;
      }
    }
    a.off = bl - line;
    const lat = base;
    let vl = 99;
    for (let q = 0; q < m; q++) {
      const o = NB[q];
      if (o._d <= 0) continue;
      const L = (c.len + o.len) / 2, gp = o._d - L, sep = (c.wid + o.wid) / 2 + 0.15;
      const ol = o.loc.lat;
      const dl = Math.abs(ol - lat), dt2 = Math.abs(ol - (lat + clamp(bl - lat, -1.6, 1.6)));
      if (gp < -1.2 || Math.min(dl, dt2) > sep) continue;
      const mg = (this.time < 25 ? 0.8 : 0) - (fight && this.time > 12 ? 0.9 : 0) + (0.5 + 1.6 * (1 - clamp(a.aggr))) * (a.bump > 0 ? -1.5 : 1), g = gp - mg - Math.max(0, u - o.speed) * 0.12;
      const os2 = Math.max(0, o.speed);
      let v = g > 0 ? Math.sqrt(os2 * os2 + 2 * 9 * this.muT[c.i] * g) + 0.4 : os2 + g * 1.2 - 0.3;
      if (a.bump > 0) v += 2;
      if (v < vl) vl = v;
    }
    a.vlim = vl;
    const far = this.vL[(c.i + Math.round(u * 1.6 / ds)) % N2];
    if (a.nitT > 0) a.nitT -= dt;
    else if (c.nitro > 0.45 && far > c.vtop * 0.97 && u > 15 && !this.airZ[iL] && R() < 0.05 + 0.12 * a.aggr) a.nitT = R.r(0.8, 2.2);
    if (far < c.vtop * 0.85 || vl < u + 2) a.nitT = 0;
  }
  pace(c, lat) {
    const i = c.i, a = c.ai, D = this.D, t = this.t, w = sstep(1.2, 6, Math.abs(lat - t.line[i]));
    const p = lerp(D.lo, D.hi, a.skill) * Math.pow(c.grip, 0.3) * (1 + (a.rub - 1) * 0.6) * (1 - 0.04 * c.dmg) * (c.isPlayer ? 1 : 1 - 0.07 * sstep(34, 22, this.time)) * (a.misT > 0 ? a.misK : 1);
    const j = (i + Math.round(c.speed * 0.05 / t.ds)) % t.N;
    return Math.min(lerp(this.vL[j], Math.min(this.vC[j], this.vL[j] * 1.1), w) * p);
  }
  drive(c, dt) {
    const t = this.t, N2 = t.N, ds = t.ds, a = c.ai, L = c.loc, u = c.speed, lim = t.hw - c.hw - 0.1;
    c.aiN = false;
    const al = angDiff(Math.atan2(L.tx, L.tz), c.h);
    if (this.state != "race" && this.state != "done") return;
    const slow = Math.abs(u) < 2.2 && this.time > 3;
    if (Math.abs(al) > 1.75 || Math.abs(L.lat) > t.hw + 4) a.badT += dt;
    else a.badT = Math.max(0, a.badT - dt * 2);
    a.stuckT = slow ? a.stuckT + dt : Math.max(0, a.stuckT - dt * 1.5);
    a.slowT = u < 4 ? (a.slowT || 0) + dt : Math.max(0, (a.slowT || 0) - dt * 0.7);
    if ((a.badT > 3.2 || a.slowT > 5.5 || a.revN > 2) && this.time > 6) {
      a.slowT = 2;
      if (this.respawn(c, 14)) return;
    }
    if (a.revT > 0) {
      a.revT -= dt;
      c.aiT = 0;
      c.aiB = 1;
      c.aiS = clamp(al * 2, -1, 1);
      if (a.revT <= 0) a.stuckT = 0;
      return;
    }
    if (a.stuckT > 1.3) {
      let blocked = false;
      for (const o of this.cars) if (o !== c && !o.gone) {
        const dx = o.x - c.x, dz = o.z - c.z, f2 = dx * Math.sin(c.h) + dz * Math.cos(c.h);
        if (f2 > 0 && f2 < 6 && Math.abs(-dx * Math.cos(c.h) + dz * Math.sin(c.h)) < 1.8 && Math.abs(o.speed) > 1) blocked = true;
      }
      if (!blocked) {
        a.revT = R1(this.R);
        a.revN++;
        a.stuckT = 0;
      } else a.stuckT = 0.6;
    }
    if (u > 9) a.revN = 0;
    const mr = lerp(2.6, 5.2, clamp(u / 45));
    a.offS += clamp(a.off - a.offS, -mr * dt, mr * dt);
    const dT = 5.5 + Math.max(0, u) * 0.34, ii = (c.s + dT / ds) % N2, i0 = Math.floor(ii), f = ii - i0, i1 = (i0 + 1) % N2;
    const tl = clamp(lerp(t.line[i0], t.line[i1], f) + a.offS, Math.max(-lim, c.hw + 0.1 - t.sL[i0]), Math.min(lim, t.sR[i0] - c.hw - 0.1));
    const X = lerp(t.x[i0], t.x[i1], f) + lerp(t.rx[i0], t.rx[i1], f) * tl - c.x, Z2 = lerp(t.z[i0], t.z[i1], f) + lerp(t.rz[i0], t.rz[i1], f) * tl - c.z;
    const dir2 = u > 5 ? lerp(c.h, c.h + angDiff(Math.atan2(c.vx, c.vz), c.h), 0.35) : c.h;
    const e = angDiff(Math.atan2(X, Z2), dir2);
    const G2 = GRIP * c.grip * c.mu, kl = Math.min(KMAX, G2 * 1.1 * (c.isPlayer && !c.auto && !c.finished ? 1 : this.D.turn) / Math.max(u * u, 1));
    let k = 2 * Math.sin(clamp(e, -1.5, 1.5)) / Math.hypot(X, Z2);
    c.aiS = clamp(-k / kl, -1, 1);
    if (Math.abs(e) > 1.5) c.aiS = e > 0 ? -1 : 1;
    let vt = Math.min(this.pace(c, L.lat), a.vlim);
    if (Math.abs(e) > 0.6) vt = Math.min(vt, 9);
    if (this.airZ[i0] && c.air) vt = 99;
    const dv = vt - u;
    c.aiT = dv > 0 ? clamp(0.35 + dv * 0.6) : dv > -0.8 ? 0.18 : 0;
    c.aiB = dv < -0.8 ? clamp((-dv - 0.8) * 0.22) : 0;
    if (u < -1) c.aiT = 1;
    c.aiN = a.nitT > 0 && dv > 1 && Math.abs(c.aiS) < 0.4;
    if (Math.abs(c.lat) > 4) c.aiT *= 0.6;
  }
  // ---- classification: finished by time, running by distance, wrecked last (latest wreck first)
  rank() {
    const cs = this.cars, o = this.order, ky = (c) => c.finished ? 1e9 - c.finT * 1e3 : c.wrecked && !c.human ? -1e9 + c.wreckAt * 1e3 : c.prog;
    for (const c of cs) c._k = ky(c);
    let sw = 0;
    for (let i = 1; i < o.length; i++) {
      const v = o[i], k = cs[v]._k;
      let j = i - 1;
      while (j >= 0 && cs[o[j]]._k < k) {
        o[j + 1] = o[j];
        j--;
        sw++;
      }
      o[j + 1] = v;
    }
    if (this.stats) this.stats.passes += sw;
    for (let i = 0; i < o.length; i++) cs[o[i]].place = i + 1;
  }
  finalResults() {
    const len = this.t.len * this.laps, now2 = this.time;
    const r = this.order.map((id) => {
      const c = this.cars[id], dnf = c.wrecked && !c.human;
      let time = c.time, est = false;
      if (!c.finished && !dnf) {
        est = true;
        const left = Math.max(0, len - c.prog), avg = clamp(Math.max(0, c.prog + 45) / Math.max(8, now2), 18, 60);
        time = now2 + left / avg;
      }
      return { id, name: c.name, place: 0, time: dnf ? null : time, est, dnf, late: est && now2 > this.limit, best: c.best || null, lap: c.lap, player: c.isPlayer };
    });
    r.sort((a, b) => a.dnf - b.dnf || (a.dnf ? 0 : a.time - b.time));
    r.forEach((e, i) => e.place = i + 1);
    return r;
  }
};
var R1 = (R) => R.r(0.7, 1.4);
var REC = 21;
var EPOS = 32;
function packCars(time, cars) {
  const b = new Uint8Array(4 + cars.length * REC), d = new DataView(b.buffer);
  d.setFloat32(0, time);
  let o = 4;
  const i16 = (v, k) => clamp(Math.round(v * k), -32767, 32767);
  for (const c of cars) {
    d.setUint8(o, c.id);
    d.setUint8(o + 1, (c.air ? 1 : 0) | (c.boost ? 2 : 0) | (c.brake > 0.05 ? 4 : 0) | (c.hb ? 8 : 0) | (c.wrecked ? 16 : 0) | (c.gone ? 32 : 0) | (c.throttle > 0.05 ? 64 : 0));
    const u = c.gone ? 0 : 1;
    d.setInt16(o + 2, i16(c.x, EPOS));
    d.setInt16(o + 4, i16(c.z, EPOS));
    d.setInt16(o + 6, i16(c.y, 60));
    d.setUint16(o + 8, Math.round((c.h / PI22 % 1 + 1) % 1 * 65535));
    d.setInt16(o + 10, i16(c.vx * u, 256));
    d.setInt16(o + 12, i16(c.vz * u, 256));
    d.setInt8(o + 14, clamp(Math.round(c.vy * 4), -127, 127));
    d.setInt8(o + 15, clamp(Math.round(c.yaw * 16), -127, 127));
    d.setInt8(o + 16, Math.round(clamp(c.st, -1, 1) * 127));
    d.setUint8(o + 17, Math.round(clamp(c.dmg) * 255));
    d.setUint16(o + 18, Math.floor(c.s) % 65536);
    d.setInt8(o + 20, clamp(c.laps, -1, 99));
    o += REC;
  }
  let s2 = "";
  for (const v of b) s2 += String.fromCharCode(v);
  return btoa(s2);
}
function unpackCars(t) {
  try {
    const s2 = atob(t), n = (s2.length - 4) / REC;
    if (n < 0 || n % 1 || n > 48) return null;
    const b = Uint8Array.from(s2, (c) => c.charCodeAt(0)), d = new DataView(b.buffer), cars = [];
    for (let k = 0, o = 4; k < n; k++, o += REC) {
      const f = d.getUint8(o + 1);
      cars.push({ id: d.getUint8(o), air: !!(f & 1), boost: !!(f & 2), brake: !!(f & 4), hb: !!(f & 8), wrecked: !!(f & 16), gone: !!(f & 32), throttle: !!(f & 64), x: d.getInt16(o + 2) / EPOS, z: d.getInt16(o + 4) / EPOS, y: d.getInt16(o + 6) / 60, h: d.getUint16(o + 8) / 65535 * PI22, vx: d.getInt16(o + 10) / 256, vz: d.getInt16(o + 12) / 256, vy: d.getInt8(o + 14) / 4, yaw: d.getInt8(o + 15) / 16, st: d.getInt8(o + 16) / 127, dmg: d.getUint8(o + 17) / 255, i: d.getUint16(o + 18), laps: d.getInt8(o + 20) });
    }
    const time = d.getFloat32(0);
    return Number.isFinite(time) ? { time, cars } : null;
  } catch {
    return null;
  }
}

// src/cars_meta.js
var META = [
  { "name": "Redcurrant", "cls": "super", "c1": "#a8123c", "c2": "#111216", "rim": 0, "rimc": "#4a4d55", "L": 4.5, "W": 2, "H": 1.14, "R": 0.345, "zf": 1.27, "zr": -1.38, "sill": 0.13, "xf": 0.994, "xr": 1.035 },
  { "name": "Waspish", "cls": "super", "c1": "#d9c24a", "c2": "#123a3a", "rim": 3, "rimc": "#c9ccd2", "L": 4.55, "W": 2, "H": 1.14, "R": 0.345, "zf": 1.295, "zr": -1.355, "sill": 0.13, "xf": 0.994, "xr": 1.035 },
  { "name": "Bluebottle", "cls": "super", "c1": "#0a74d6", "c2": "#e9edf2", "rim": 5, "rimc": "#c9ccd2", "L": 4.5, "W": 2, "H": 1.18, "R": 0.345, "zf": 1.27, "zr": -1.38, "sill": 0.13, "xf": 0.994, "xr": 1.035 },
  { "name": "Pistachio", "cls": "super", "c1": "#8fd6a0", "c2": "#101114", "rim": 1, "rimc": "#3c3f46", "L": 4.5, "W": 2.05, "H": 1.14, "R": 0.345, "zf": 1.27, "zr": -1.38, "sill": 0.13, "xf": 1.018, "xr": 1.059 },
  { "name": "Palewing", "cls": "super", "c1": "#eef0f2", "c2": "#1f8a7a", "rim": 0, "rimc": "#c9ccd2", "L": 4.4, "W": 2, "H": 1.14, "R": 0.345, "zf": 1.22, "zr": -1.43, "sill": 0.13, "xf": 0.993, "xr": 1.032 },
  { "name": "Inkstone", "cls": "hyper", "c1": "#15171b", "c2": "#2fb3a8", "rim": 4, "rimc": "#2fb3a8", "L": 4.65, "W": 2.04, "H": 1.09, "R": 0.355, "zf": 1.345, "zr": -1.375, "sill": 0.13, "xf": 1.009, "xr": 1.07 },
  { "name": "Duskglow", "cls": "hyper", "c1": "#6a1fd0", "c2": "#15161a", "rim": 5, "rimc": "#54575f", "L": 4.75, "W": 2.04, "H": 1.09, "R": 0.355, "zf": 1.395, "zr": -1.325, "sill": 0.13, "xf": 1.008, "xr": 1.07 },
  { "name": "Quickspoon", "cls": "hyper", "c1": "#aeb6bf", "c2": "#5b2a86", "rim": 4, "rimc": "#c9ccd2", "L": 4.65, "W": 2.04, "H": 1.09, "R": 0.355, "zf": 1.345, "zr": -1.375, "sill": 0.13, "xf": 1.009, "xr": 1.07 },
  { "name": "Emberjack", "cls": "hyper", "c1": "#d98c3a", "c2": "#141519", "rim": 1, "rimc": "#45484f", "L": 4.65, "W": 2.08, "H": 1.09, "R": 0.355, "zf": 1.345, "zr": -1.375, "sill": 0.13, "xf": 1.028, "xr": 1.089 },
  { "name": "Drumroll", "cls": "muscle", "c1": "#7b1f1a", "c2": "#e0b98a", "rim": 2, "rimc": "#c9ccd2", "L": 4.8, "W": 1.93, "H": 1.36, "R": 0.36, "zf": 1.45, "zr": -1.3, "sill": 0.2, "xf": 0.988, "xr": 0.996 },
  { "name": "Mustard Pot", "cls": "muscle", "c1": "#c9a227", "c2": "#5a2a12", "rim": 2, "rimc": "#5a5d64", "L": 4.9, "W": 1.93, "H": 1.36, "R": 0.36, "zf": 1.5, "zr": -1.25, "sill": 0.2, "xf": 0.988, "xr": 0.995 },
  { "name": "Anvilhead", "cls": "muscle", "c1": "#3f4a52", "c2": "#e07a2a", "rim": 3, "rimc": "#c9ccd2", "L": 4.7, "W": 1.93, "H": 1.36, "R": 0.36, "zf": 1.4, "zr": -1.35, "sill": 0.2, "xf": 0.988, "xr": 0.997 },
  { "name": "Grumbler", "cls": "muscle", "c1": "#17181b", "c2": "#8a5cf0", "rim": 2, "rimc": "#6a6d74", "L": 4.8, "W": 1.93, "H": 1.32, "R": 0.36, "zf": 1.45, "zr": -1.3, "sill": 0.2, "xf": 0.988, "xr": 0.996 },
  { "name": "Mossback", "cls": "muscle", "c1": "#1c6b3a", "c2": "#e9e4d4", "rim": 7, "rimc": "#d8dade", "L": 5, "W": 1.93, "H": 1.36, "R": 0.36, "zf": 1.55, "zr": -1.2, "sill": 0.2, "xf": 0.988, "xr": 0.993 },
  { "name": "Pennywhistle", "cls": "gt60", "c1": "#b0623c", "c2": "#7c1016", "rim": 7, "rimc": "#e2e4e8", "L": 4.35, "W": 1.72, "H": 1.2, "R": 0.335, "zf": 1.255, "zr": -1.165, "sill": 0.2, "xf": 0.861, "xr": 0.883 },
  { "name": "Beetroot", "cls": "gt60", "c1": "#7d0f14", "c2": "#ece6d6", "rim": 7, "rimc": "#e2e4e8", "L": 4.45, "W": 1.72, "H": 1.17, "R": 0.335, "zf": 1.305, "zr": -1.115, "sill": 0.2, "xf": 0.861, "xr": 0.881 },
  { "name": "Brackenby", "cls": "gt60", "c1": "#4d7a4a", "c2": "#e9dcc0", "rim": 7, "rimc": "#dfe2e6", "L": 4.35, "W": 1.72, "H": 1.2, "R": 0.335, "zf": 1.255, "zr": -1.165, "sill": 0.2, "xf": 0.861, "xr": 0.883 },
  { "name": "Jaywalker", "cls": "gt60", "c1": "#c9a58f", "c2": "#2f62c9", "rim": 3, "rimc": "#dfe2e6", "L": 4.35, "W": 1.8, "H": 1.2, "R": 0.335, "zf": 1.255, "zr": -1.165, "sill": 0.2, "xf": 0.93, "xr": 0.952 },
  { "name": "Nettlesome", "cls": "hatch", "c1": "#4a8f2a", "c2": "#15161a", "rim": 5, "rimc": "#f0f1f3", "L": 4.1, "W": 1.8, "H": 1.45, "R": 0.325, "zf": 1.23, "zr": -1.35, "sill": 0.19, "xf": 0.906, "xr": 0.944 },
  { "name": "Chillipop", "cls": "hatch", "c1": "#d7190f", "c2": "#121317", "rim": 1, "rimc": "#45484f", "L": 4.1, "W": 1.8, "H": 1.48, "R": 0.325, "zf": 1.23, "zr": -1.35, "sill": 0.19, "xf": 0.906, "xr": 0.944 },
  { "name": "Snowpuff", "cls": "hatch", "c1": "#edf0f3", "c2": "#7a4fd0", "rim": 5, "rimc": "#7a4fd0", "L": 4.1, "W": 1.8, "H": 1.45, "R": 0.325, "zf": 1.23, "zr": -1.35, "sill": 0.19, "xf": 0.926, "xr": 0.964 },
  { "name": "Sourdrop", "cls": "hatch", "c1": "#b6d516", "c2": "#141518", "rim": 6, "rimc": "#c9ccd2", "L": 3.95, "W": 1.8, "H": 1.45, "R": 0.325, "zf": 1.155, "zr": -1.425, "sill": 0.19, "xf": 0.906, "xr": 0.936 },
  { "name": "Fizzwick", "cls": "hatch", "c1": "#1fc1b6", "c2": "#f2f4f5", "rim": 4, "rimc": "#f2f4f5", "L": 4.2, "W": 1.8, "H": 1.45, "R": 0.325, "zf": 1.28, "zr": -1.3, "sill": 0.19, "xf": 0.906, "xr": 0.946 },
  { "name": "Gloomfield", "cls": "sedan", "c1": "#22262c", "c2": "#0c0d10", "rim": 0, "rimc": "#8d9198", "L": 4.75, "W": 1.86, "H": 1.42, "R": 0.34, "zf": 1.495, "zr": -1.325, "sill": 0.18, "xf": 0.928, "xr": 0.959 },
  { "name": "Breezeby", "cls": "sedan", "c1": "#1b4f8f", "c2": "#e8ebef", "rim": 1, "rimc": "#c9ccd2", "L": 4.75, "W": 1.86, "H": 1.42, "R": 0.34, "zf": 1.495, "zr": -1.325, "sill": 0.18, "xf": 0.928, "xr": 0.959 },
  { "name": "Plumbuckle", "cls": "sedan", "c1": "#7a1430", "c2": "#111216", "rim": 0, "rimc": "#c9ccd2", "L": 4.9, "W": 1.86, "H": 1.42, "R": 0.34, "zf": 1.57, "zr": -1.25, "sill": 0.18, "xf": 0.927, "xr": 0.959 },
  { "name": "Frostnip", "cls": "sedan", "c1": "#eef0f2", "c2": "#1c9aa8", "rim": 5, "rimc": "#1c9aa8", "L": 4.75, "W": 1.86, "H": 1.42, "R": 0.34, "zf": 1.495, "zr": -1.325, "sill": 0.18, "xf": 0.957, "xr": 0.989 },
  { "name": "Galehopper", "cls": "rally", "c1": "#5c6f7a", "c2": "#e8eef2", "rim": 6, "rimc": "#e8eef2", "L": 4.4, "W": 1.84, "H": 1.42, "R": 0.33, "zf": 1.35, "zr": -1.2, "sill": 0.22, "xf": 0.953, "xr": 0.997 },
  { "name": "Gravelgrin", "cls": "rally", "c1": "#f0f2f4", "c2": "#e0550f", "rim": 6, "rimc": "#f0f2f4", "L": 4.4, "W": 1.84, "H": 1.42, "R": 0.33, "zf": 1.35, "zr": -1.2, "sill": 0.22, "xf": 0.953, "xr": 0.997 },
  { "name": "Shaggyhorn", "cls": "rally", "c1": "#5a3420", "c2": "#14151a", "rim": 5, "rimc": "#d9c39a", "L": 4.4, "W": 1.84, "H": 1.42, "R": 0.33, "zf": 1.35, "zr": -1.2, "sill": 0.22, "xf": 0.953, "xr": 0.997 },
  { "name": "Nightcap", "cls": "rally", "c1": "#16181d", "c2": "#f2c230", "rim": 6, "rimc": "#f2c230", "L": 4.4, "W": 1.84, "H": 1.42, "R": 0.33, "zf": 1.35, "zr": -1.2, "sill": 0.22, "xf": 0.953, "xr": 0.997 },
  { "name": "Crumpet", "cls": "box80", "c1": "#a85a1a", "c2": "#f0e2c0", "rim": 6, "rimc": "#d9dce0", "L": 4.3, "W": 1.7, "H": 1.35, "R": 0.31, "zf": 1.3, "zr": -1.15, "sill": 0.22, "xf": 0.883, "xr": 0.909 },
  { "name": "Girder", "cls": "box80", "c1": "#6f7d86", "c2": "#ece9df", "rim": 7, "rimc": "#d9dce0", "L": 4.3, "W": 1.7, "H": 1.35, "R": 0.31, "zf": 1.3, "zr": -1.15, "sill": 0.22, "xf": 0.854, "xr": 0.879 },
  { "name": "Greywhisker", "cls": "box80", "c1": "#9aa3a8", "c2": "#2c3e66", "rim": 3, "rimc": "#e8eaec", "L": 4.3, "W": 1.7, "H": 1.35, "R": 0.31, "zf": 1.3, "zr": -1.15, "sill": 0.22, "xf": 0.923, "xr": 0.949 },
  { "name": "Cragjumper", "cls": "box80", "c1": "#2f6f73", "c2": "#f3ead8", "rim": 6, "rimc": "#f2f3f5", "L": 3.95, "W": 1.7, "H": 1.38, "R": 0.31, "zf": 1.125, "zr": -1.325, "sill": 0.22, "xf": 0.925, "xr": 0.946 },
  { "name": "Haywagon", "cls": "box80", "c1": "#2d6e8e", "c2": "#e8ebee", "rim": 7, "rimc": "#c9ccd2", "L": 4.6, "W": 1.7, "H": 1.42, "R": 0.31, "zf": 1.45, "zr": -1, "sill": 0.22, "xf": 0.852, "xr": 0.881 },
  { "name": "Gingersnap", "cls": "jdm", "c1": "#a84a24", "c2": "#141519", "rim": 1, "rimc": "#e8eaec", "L": 4.42, "W": 1.8, "H": 1.25, "R": 0.335, "zf": 1.26, "zr": -1.29, "sill": 0.15, "xf": 0.905, "xr": 0.945 },
  { "name": "Twelve Bells", "cls": "jdm", "c1": "#23304f", "c2": "#c6ccd4", "rim": 5, "rimc": "#c6ccd4", "L": 4.42, "W": 1.8, "H": 1.3, "R": 0.335, "zf": 1.26, "zr": -1.29, "sill": 0.15, "xf": 0.905, "xr": 0.945 },
  { "name": "Cherrypip", "cls": "jdm", "c1": "#8e1b3a", "c2": "#f1c6d2", "rim": 4, "rimc": "#f4f5f7", "L": 4.42, "W": 1.8, "H": 1.25, "R": 0.335, "zf": 1.26, "zr": -1.29, "sill": 0.15, "xf": 0.905, "xr": 0.945 },
  { "name": "Pearlbutton", "cls": "jdm", "c1": "#f3f4f2", "c2": "#d11a1a", "rim": 1, "rimc": "#f0f1f2", "L": 4.42, "W": 1.8, "H": 1.25, "R": 0.335, "zf": 1.26, "zr": -1.29, "sill": 0.15, "xf": 0.905, "xr": 0.945 },
  { "name": "Scruffpup", "cls": "jdm", "c1": "#543c2c", "c2": "#e8d9bf", "rim": 3, "rimc": "#54575e", "L": 4.2, "W": 1.68, "H": 1.32, "R": 0.31, "zf": 1.15, "zr": -1.4, "sill": 0.15, "xf": 0.861, "xr": 0.899 },
  { "name": "Puffball", "cls": "suv", "c1": "#8b1a12", "c2": "#121317", "rim": 0, "rimc": "#5a5e66", "L": 4.75, "W": 1.98, "H": 1.7, "R": 0.4, "zf": 1.495, "zr": -1.355, "sill": 0.3, "xf": 1.029, "xr": 1.046 },
  { "name": "Slateback", "cls": "suv", "c1": "#4a5058", "c2": "#d6700e", "rim": 1, "rimc": "#c9ccd2", "L": 4.75, "W": 1.98, "H": 1.7, "R": 0.4, "zf": 1.495, "zr": -1.355, "sill": 0.3, "xf": 1.029, "xr": 1.046 },
  { "name": "Mudlark", "cls": "box4", "c1": "#7a5a3a", "c2": "#ece9df", "rim": 6, "rimc": "#4c5058", "L": 4.4, "W": 1.92, "H": 1.88, "R": 0.42, "zf": 1.4, "zr": -1.3, "sill": 0.42, "xf": 0.989, "xr": 1.004 },
  { "name": "Dunebadger", "cls": "box4", "c1": "#a9523c", "c2": "#17181b", "rim": 6, "rimc": "#474a51", "L": 4.4, "W": 1.92, "H": 1.88, "R": 0.42, "zf": 1.4, "zr": -1.3, "sill": 0.42, "xf": 0.989, "xr": 1.004 },
  { "name": "Woolly Tusk", "cls": "pickup", "c1": "#5a4a70", "c2": "#d8cfe0", "rim": 6, "rimc": "#d8cfe0", "L": 5.2, "W": 1.96, "H": 1.74, "R": 0.4, "zf": 1.68, "zr": -1.52, "sill": 0.34, "xf": 1.025, "xr": 1.024 },
  { "name": "Rustbucket", "cls": "pickup", "c1": "#c4580c", "c2": "#15161a", "rim": 6, "rimc": "#474a51", "L": 5, "W": 1.96, "H": 1.74, "R": 0.4, "zf": 1.58, "zr": -1.62, "sill": 0.34, "xf": 1.026, "xr": 1.024 },
  { "name": "Clockchaser", "cls": "gtr", "c1": "#f4f5f6", "c2": "#2c7a4a", "rim": 3, "rimc": "#e9ebee", "L": 4.6, "W": 2, "H": 1.24, "R": 0.35, "zf": 1.32, "zr": -1.36, "sill": 0.1, "xf": 1.06, "xr": 1.075 },
  { "name": "Honeydrone", "cls": "gtr", "c1": "#2a2320", "c2": "#f0a81c", "rim": 3, "rimc": "#4a4d55", "L": 4.6, "W": 2, "H": 1.24, "R": 0.35, "zf": 1.32, "zr": -1.36, "sill": 0.1, "xf": 1.06, "xr": 1.075 },
  { "name": "Moonzip", "cls": "lmp", "c1": "#3b2a5e", "c2": "#9fe0d0", "rim": 4, "rimc": "#9fe0d0", "L": 4.75, "W": 2, "H": 1.04, "R": 0.35, "zf": 1.425, "zr": -1.525, "sill": 0.08, "xf": 1.062, "xr": 1.065 },
  { "name": "Little Bubble", "cls": "mini", "c1": "#cf1d17", "c2": "#f1efe6", "rim": 2, "rimc": "#d6d8dc", "L": 3.06, "W": 1.4, "H": 1.335, "R": 0.262, "zf": 0.93, "zr": -0.91, "sill": 0.19, "xf": 0.692, "xr": 0.689 },
  { "name": "Canary Club", "cls": "box80", "c1": "#d9a11c", "c2": "#17181b", "rim": 2, "rimc": "#c9ccd2", "L": 4.27, "W": 1.68, "H": 1.38, "R": 0.295, "zf": 1.335, "zr": -1.175, "sill": 0.21, "xf": 0.862, "xr": 0.864 }
];

// src/cars_xmas.js
var XMAS = [
  { "name": "Spruce Thunder", "cls": "spruce", "c1": "#0d5a38", "c2": "#f1e6cd", "rim": 6, "rimc": "#c8962e", "L": 4.36, "W": 1.98, "H": 3.52, "R": 0.46, "zf": 1.38, "zr": -1.28, "sill": 0.5, "xf": 1.04, "xr": 1.057 },
  { "name": "Gingerbread Express", "cls": "ginger", "c1": "#8a4a1c", "c2": "#fbf4e6", "rim": 8, "rimc": "#fbf4e6", "L": 4.2, "W": 1.88, "H": 2.48, "R": 0.36, "zf": 1.26, "zr": -1.26, "sill": 0.25, "xf": 0.967, "xr": 0.982 }
];

// src/cars_list.js
var BASE = META.length;
var META2 = [...META, ...XMAS];

// src/specs.js
var CLS = { super: ["Supercar", 1420, 86, 15.5, 1.06], hyper: ["Hypercar", 1380, 90, 16.5, 1.08], muscle: ["Muscle", 1720, 82, 14.6, 0.95], gt60: ["Classic GT", 1080, 78, 13.6, 0.98], hatch: ["Hot hatch", 1280, 76, 13.4, 1.02], sedan: ["Sports sedan", 1650, 81, 13.8, 1], rally: ["Rally", 1290, 77, 15, 1.07], box80: ["Retro", 1060, 74, 12.9, 0.99], jdm: ["Tuner", 1360, 81, 14.2, 1.03], suv: ["SUV", 2150, 77, 13, 0.95], box4: ["4x4", 2250, 71, 12.4, 0.93], pickup: ["Pickup", 2350, 75, 12.8, 0.93], gtr: ["GT racer", 1270, 86, 15.4, 1.09], lmp: ["Prototype", 980, 90, 16.4, 1.12], roadster: ["Roadster", 980, 77, 13.6, 1], mini: ["City", 820, 70, 12.6, 1.04], wagon: ["Estate", 1700, 79, 13.5, 0.99], spruce: ["Festive", 1500, 78, 14, 1.02], ginger: ["Festive", 1500, 78, 14, 1.02] };
var ABIL = { spruce: "bomb", ginger: "glaze" };
var CARS = META2.map((m, i) => {
  const [label, mass, v, a, g] = CLS[m.cls], ability = ABIL[m.cls];
  if (ability) i = 0;
  const j = i * 7919 % 13 / 13 - 0.5;
  const vmax = v + j * 3, accel = a + (i * 31 % 7 / 7 - 0.5) * 0.8, grip = g + (i * 17 % 5 / 5 - 0.4) * 0.03;
  return { ...m, id: META2.indexOf(m), ability, label, mass: Math.round(mass * (1 + j * 0.06)), vmax, accel, grip, len: m.L, wid: m.W, stats: { speed: clamp((vmax - 66) / 27), accel: clamp((accel - 11) / 6.2), grip: clamp((grip - 0.86) / 0.29), mass: clamp((mass - 700) / 1800) } };
});
var raceSpec = (i) => {
  const c = CARS[i], s2 = c.stats;
  return { name: c.name, ability: c.ability, mass: c.mass, len: c.len, wid: c.wid, vmax: 56 + s2.speed * 10, accel: 9.2 + s2.accel * 3.6, grip: 0.95 + s2.grip * 0.11 };
};

// src/net.js
var MAXP = 8;
var key = () => {
  try {
    const a = crypto.getRandomValues(new Uint8Array(12));
    return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return Math.random().toString(36).slice(2) + Date.now();
  }
};
var seats = { get() {
  try {
    const s2 = JSON.parse(localStorage.getItem("autak.seat"));
    return s2 && Date.now() - s2.t < 72e5 ? s2 : null;
  } catch {
    return null;
  }
}, set(s2) {
  try {
    s2 ? localStorage.setItem("autak.seat", JSON.stringify(s2)) : localStorage.removeItem("autak.seat");
  } catch {
  }
} };
var Link = class {
  constructor(on) {
    this.on = on;
    this.peers = /* @__PURE__ */ new Map();
    this.me = null;
    this.code = "";
    this.closed = false;
  }
  get mine() {
    return this.peers.get(this.me)?.s || {};
  }
  /** everyone in join order; the first one is the host */
  list() {
    return [...this.peers.values()].sort((a, b) => a.o - b.o || (a.id < b.id ? -1 : 1));
  }
  apply(id, patch) {
    const p = this.peers.get(id);
    if (p) for (const k of Object.keys(patch)) if (patch[k] === null) delete p.s[k];
    else p.s[k] = patch[k];
  }
};
var WsLink = class _WsLink extends Link {
  /** url ws(s)://host/ws, code '' = open a new room, wake: keep trying this many ms (a free host puts an idle server to sleep) */
  static open(url, code, on, wake = 0) {
    const l = new _WsLink(on), s2 = seats.get();
    l.url = url;
    l.wake = wake && Date.now() + wake;
    l.key = code && s2?.code === code.toUpperCase() && s2.url === url ? s2.key : key();
    return new Promise((ok, no) => l.dial(code, ok, no)).then(() => {
      seats.set({ url, code: l.code, key: l.key, t: Date.now() });
      return l;
    });
  }
  dial(code, ok, no) {
    let ws;
    try {
      ws = new WebSocket(this.url);
    } catch {
      return no?.(Error("address"));
    }
    this.ws = ws;
    let seen = false;
    const to = setTimeout(() => ws.close(), this.wake && !this.me ? 3e4 : 8e3);
    ws.onopen = () => ws.send(JSON.stringify({ j: code, k: this.key, v: 2, ...this.me ? { r: 1 } : {} }));
    ws.onmessage = (e) => {
      this.heard = Date.now();
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (this.closed) return;
      if (m.e) {
        clearTimeout(to);
        this.closed = true;
        ws.close();
        if (no && !this.me) no(Error(m.e));
        else this.on("dead", m.e);
        return;
      }
      if (m.w) {
        clearTimeout(to);
        seen = true;
        const again = !!this.me, old = this.peers;
        if (again && m.w.id !== this.me) {
          this.closed = true;
          ws.close();
          return this.on("dead", "lost");
        }
        this.me = m.w.id;
        this.code = m.w.code;
        this.key = m.w.key || this.key;
        const mine = old.get(this.me);
        this.peers = new Map(m.w.peers.map((p) => [p.id, { id: p.id, o: p.o, s: p.s || {} }]));
        this.t0 = 0;
        this.watch ??= setInterval(() => {
          if (this.closed) return clearInterval(this.watch);
          const w = this.ws;
          if (w.readyState == 1 && Date.now() - this.heard > 4500) {
            const f = w.onclose;
            w.onclose = w.onmessage = null;
            try {
              w.close();
            } catch {
            }
            f();
          }
        }, 1e3);
        if (again) {
          this.peers.get(this.me).s = mine.s;
          this.raw({ s: mine.s });
          for (const id of old.keys()) if (!this.peers.has(id)) this.on("leave", id);
          this.on("up");
          for (const p of this.peers.values()) if (p.id !== this.me) this.on(old.has(p.id) ? "state" : "join", p.id, p.s);
        } else ok(this);
        return;
      }
      if (m.b) {
        for (const [id, x] of m.b) if (id !== this.me && this.peers.has(id)) {
          this.apply(id, { x });
          this.on("state", id, { x });
        }
        return;
      }
      if (m.l) {
        this.peers.delete(m.l);
        return this.on("leave", m.l);
      }
      if (m.p) {
        const is = !this.peers.has(m.p);
        if (is) this.peers.set(m.p, { id: m.p, o: m.o || 1e9, s: {} });
        this.apply(m.p, m.s || {});
        this.on(is ? "join" : "state", m.p, m.s || {});
      }
    };
    ws.onclose = () => {
      clearTimeout(to);
      if (this.closed) return;
      if (!this.me) {
        if (Date.now() < this.wake) return void setTimeout(() => this.dial(code, ok, no), 2e3);
        return no?.(Error("connect"));
      }
      const now2 = Date.now();
      if (seen || !this.t0) {
        this.t0 = this.t0 || now2;
        if (seen) this.on("down");
      }
      if (now2 - this.t0 > 45e3) {
        this.closed = true;
        return this.on("dead", "lost");
      }
      setTimeout(() => this.closed || this.dial(this.code), 700);
    };
  }
  raw(o) {
    if (this.ws.readyState == 1) this.ws.send(JSON.stringify(o));
  }
  set(patch) {
    this.apply(this.me, patch);
    if (this.ws.bufferedAmount > 4e4 && Object.keys(patch).length == 1 && "x" in patch) return;
    this.raw({ s: patch });
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    this.raw({ b: 1 });
    this.ws.close();
    seats.set(null);
  }
};
var RoomLink = class _RoomLink extends Link {
  static async open(room, code, on) {
    const l = new _RoomLink(on), make = !code;
    l.code = code || Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b & 31]).join("");
    const r = l.r = await room.join("autak-" + l.code.toLowerCase());
    let me = null;
    const jt = (p) => typeof p.presence?.jt == "number" ? p.presence.jt : null;
    for (let i = 0; i < (make ? 12 : 35); i++) {
      me = r.peers().find((p) => p.sameTab);
      if (me && (make || r.peers().some((p) => !p.sameTab && jt(p) != null))) break;
      await new Promise((f) => setTimeout(f, 100));
    }
    const others = r.peers().filter((p) => !p.sameTab && jt(p) != null);
    if (!me || !make && !others.length) {
      r.leave().catch(() => {
      });
      throw Error(me ? "none" : "connect");
    }
    if (others.length >= MAXP) {
      r.leave().catch(() => {
      });
      throw Error("full");
    }
    l.me = me.peer;
    const o = Math.max(Date.now(), ...others.map((p) => jt(p) + 1));
    l.peers.set(l.me, { id: l.me, o, s: {} });
    for (const p of others) l.peers.set(p.peer, { id: p.peer, o: jt(p), s: { ...p.presence } });
    r.presence({ jt: o }).catch(() => {
    });
    r.onPeers((c) => {
      if (l.closed) return;
      for (const p of c.left) if (p.peer !== l.me && l.peers.delete(p.peer)) l.on("leave", p.peer);
      for (const p of [...c.joined, ...c.updated]) {
        if (p.sameTab || jt(p) == null) continue;
        const old = l.peers.get(p.peer), n = p.presence, patch = {};
        for (const k in n) if (!old || JSON.stringify(old.s[k]) !== JSON.stringify(n[k])) patch[k] = n[k];
        if (old) {
          for (const k in old.s) if (!(k in n)) patch[k] = null;
        }
        if (!old) l.peers.set(p.peer, { id: p.peer, o: jt(p), s: {} });
        l.apply(p.peer, patch);
        l.on(old ? "state" : "join", p.peer, patch);
      }
      const i = l.list().findIndex((p) => p.id == l.me);
      if (i >= MAXP) {
        l.close();
        l.on("dead", "full");
      }
    }, () => {
      if (!l.closed) {
        l.closed = true;
        l.on("dead", "lost");
      }
    });
    let was = true;
    r.onConnection((c) => {
      if (c !== was && !l.closed) {
        was = c;
        l.on(c ? "up" : "down");
      }
    });
    return l;
  }
  set(patch) {
    this.apply(this.me, patch);
    this.r.presence(patch).catch((e) => {
      if (e?.code == "invalid_argument") console.error("net", e.message);
    });
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    this.r.leave().catch(() => {
    });
  }
};
var found = null;
var ways = () => found || (found = (async () => {
  if (globalThis.claude?.use) {
    try {
      const room = await globalThis.claude.use("room");
      if (room) return { kind: "claude", room };
    } catch {
    }
    found = null;
    return { kind: "none" };
  }
  const built = typeof AUTAK_SERVER == "string" ? AUTAK_SERVER : "";
  if (built) return { kind: "server", url: built, wake: 8e4 };
  if (globalThis.autakHost) return { kind: "app", host: globalThis.autakHost };
  if (/^https?:$/.test(location.protocol)) {
    try {
      const r = await fetch("/autak", { cache: "no-store" });
      if (r.ok && (await r.json()).autak) return { kind: "server", url: location.origin.replace(/^http/, "ws") + "/ws" };
    } catch {
    }
  }
  found = null;
  return { kind: "none" };
})());

// src/tournament.js
var TKEY = "autak.tour";
var pointsFor = (place, cars) => Math.max(0, cars + 1 - place);
var Tournament = class _Tournament {
  /** cfg: {maps:[id..],car,rivals:[car..],laps,weather,difficulty,grid,count,damage,seed} */
  constructor(cfg, results = []) {
    this.cfg = { ...cfg, maps: [...cfg.maps], rivals: [...cfg.rivals] };
    this.results = results;
  }
  get index() {
    return this.results.length;
  }
  // races completed = index of the next one
  get of() {
    return this.cfg.maps.length;
  }
  get done() {
    return this.index >= this.of;
  }
  get next() {
    return this.done ? null : this.cfg.maps[this.index];
  }
  get drivers() {
    return [this.cfg.car, ...this.cfg.rivals];
  }
  get raceSeed() {
    return this.cfg.seed + this.index * 7919 | 0;
  }
  /** store race number i (0 based): rows [{car,place,out}]; a race is counted once */
  record(i, rows) {
    if (i !== this.index || this.done) return false;
    this.results.push(rows.map((r) => ({ car: r.car, place: r.place, out: !!r.out })));
    return true;
  }
  /** table after n races: [{car,pos,total,gain,wins,change}]; change>0 = moved up, null before the second race */
  standings(n = this.index) {
    const t = this.rank(n), old = n > 1 ? new Map(this.rank(n - 1).map((e) => [e.car, e.pos])) : null;
    return t.map(({ places, ...e }) => ({ ...e, change: old ? old.get(e.car) - e.pos : null }));
  }
  // order: points, wins, better last race (then the races before it)
  rank(n) {
    const m = new Map(this.drivers.map((car, i) => [car, { car, seq: i, total: 0, gain: 0, wins: 0, places: [] }]));
    for (let i = 0; i < n; i++) for (const r of this.results[i]) {
      const e = m.get(r.car);
      if (!e) continue;
      const p = pointsFor(r.place, this.results[i].length);
      e.total += p;
      if (i == n - 1) e.gain = p;
      if (r.place == 1 && !r.out) e.wins++;
      e.places[i] = r.place;
    }
    const back = (a, b) => {
      for (let i = n - 1; i >= 0; i--) {
        const d = (a.places[i] ?? 1e3) - (b.places[i] ?? 1e3);
        if (d) return d;
      }
      return 0;
    };
    return [...m.values()].sort((a, b) => b.total - a.total || b.wins - a.wins || back(a, b) || a.seq - b.seq).map(({ seq, ...e }, i) => ({ ...e, pos: i + 1 }));
  }
  toJSON() {
    return { v: 1, cfg: this.cfg, results: this.results };
  }
  save(storage) {
    try {
      storage.setItem(TKEY, JSON.stringify(this));
    } catch {
    }
  }
  static clear(storage) {
    try {
      storage.removeItem(TKEY);
    } catch {
    }
  }
  /** saved tournament, or null if there is none or it no longer fits the game (map removed, cars changed) */
  static load(storage, mapIds, nCars) {
    try {
      const d = JSON.parse(storage.getItem(TKEY)), c = d?.cfg, car = (i) => Number.isInteger(i) && i >= 0 && i < nCars;
      if (d?.v !== 1 || !Array.isArray(c.maps) || c.maps.length < 2 || !c.maps.every((id) => mapIds.includes(id)) || !car(c.car) || !Array.isArray(c.rivals) || !c.rivals.every(car) || !Array.isArray(d.results) || d.results.length > c.maps.length || !d.results.every(Array.isArray)) return null;
      return new _Tournament(c, d.results);
    } catch {
      return null;
    }
  }
};

// src/online.js
var PCOL = ["#ff2a36", "#2f9bff", "#ffd21f", "#3fe07a", "#ff7ad9", "#ff8a1f", "#9a7bff", "#38e0dc"];
var now = () => performance.now() / 1e3;
var HZ = 20;
var int = (v, a, b, d) => Number.isInteger(v) && v >= a && v <= b ? v : d;
var b36 = (v) => Math.round(v * 1e3).toString(36);
var u36 = (s2) => {
  const v = parseInt(s2, 36);
  return v >= 0 ? v / 1e3 : 0;
};
var cleanName = (s2) => String(s2 ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f<>]/g, "").trim().slice(0, 14);
var Online = class {
  /** api: {maps:[id],nCars, change() lobby data changed, race(go) load and show this race, lobby() back to the lobby, final(rows,tour) , left(reason), toast(text,kind,sub), standings()} */
  constructor(api) {
    this.api = api;
    this.link = null;
    this.reset();
  }
  reset() {
    this.n = 0;
    this.race = null;
    this.go = null;
    this.off = 0;
    this.pings = [];
    this.T = null;
    this.asked = {};
    this.askN = 0;
    this.resN = 0;
    this.saw = {};
    this.drv = {};
    this.gapAt = {};
    this.wait = 0;
    this.lastX = 0;
    this.firstFin = 0;
    this.started = 0;
    this.hosted = false;
    this.field = null;
    this.told = false;
    clearTimeout(this.rematch);
    this.rematch = 0;
  }
  get on() {
    return !!this.link && !this.link.closed;
  }
  get racing() {
    return this.on && !!this.race;
  }
  get host() {
    return this.link?.list()[0];
  }
  get isHost() {
    return this.on && this.host?.id === this.link.me;
  }
  get served() {
    return this.host?.id === "srv";
  }
  people() {
    return this.link.list().filter((p) => p.id !== "srv").slice(0, MAXP);
  }
  get leader() {
    return this.link ? this.people()[0] : null;
  }
  get isLeader() {
    return this.on && this.leader?.id === this.link.me;
  }
  get opt() {
    return this.fix(this.host?.s.opt);
  }
  /** options as they may come from anyone, made safe */
  fix(o) {
    o = o && typeof o == "object" ? o : {};
    const maps = Array.isArray(o.maps) ? [...new Set(o.maps)].filter((m) => this.api.maps.includes(m)) : [];
    return { mode: o.mode == "tour" ? "tour" : "single", maps: maps.length ? maps : [this.api.maps[0]], laps: int(o.laps, 1, 20, 3), weather: ["auto", "sun", "rain", "snow", "fog"].includes(o.weather) ? o.weather : "auto", difficulty: int(o.difficulty, 0, 2, 1), bots: int(o.bots, 0, 40, 8), grid: ["front", "middle", "back"].includes(o.grid) ? o.grid : "front", damage: o.damage === true, nitro: o.nitro === true };
  }
  players() {
    return this.link ? this.people().map((p, i) => ({ id: p.id, name: this.nameOf(p, i), car: int(p.s.car, 0, this.api.nCars - 1, 0), me: p.id === this.link.me, host: i == 0, color: this.colorOf(p), busy: p.s.at == "garage", line: Array.isArray(p.s.li) ? [int(p.s.li[0], 1, 3, 1), int(p.s.li[1], 0, 9999, 0)] : null, ld: p.s.ld | 0 })) : [];
  }
  nameOf(p, i) {
    return cleanName(p.s.nm) || "Player " + ((i ?? 0) + 1);
  }
  // a colour stays with its player: free colours are given out in join order
  colorOf(p) {
    const used = this.cols || (this.cols = /* @__PURE__ */ new Map());
    for (const id of used.keys()) if (!this.link.peers.has(id) && !this.go?.own.some((o) => o[0] == id)) used.delete(id);
    if (!used.has(p.id)) {
      let k = 0;
      while ([...used.values()].includes(k) && k < MAXP - 1) k++;
      used.set(p.id, k);
    }
    return PCOL[used.get(p.id) % MAXP];
  }
  // ---- joining and leaving
  /** code '' = new room; where: address typed by the player */
  async enter({ code = "", address = null, url = null, name, car, opt }) {
    this.leave(true);
    const w = await ways(), on = (k, id, p) => this.event(k, id, p);
    let link;
    if (address || url) link = await WsLink.open(url || address.url, code || address?.code || "", on);
    else if (w.kind == "claude") link = await RoomLink.open(w.room, code, on);
    else if (w.kind == "server") link = await WsLink.open(w.url, code, on, w.wake);
    else if (w.kind == "app" && !code) {
      this.lan = await w.host.start();
      if (this.lan.error) throw Error("port");
      link = await WsLink.open(`ws://127.0.0.1:${this.lan.port}/ws`, "", on);
    } else throw Error(w.kind == "app" ? "address" : "none");
    this.start0(link);
    link.set({ nm: cleanName(name), car, ld: 0, ...this.isHost ? { opt: this.fix(opt), ph: "lobby" } : {} });
    this.hosted = this.isHost;
    const h = this.host.s, g = h.go;
    if (!code && this.served) this.change(this.fix(opt));
    const back = g && !this.isHost && Array.isArray(g.own) && g.own.some((o) => o?.[0] === link.me);
    if (g && !this.isHost && !(back && h.ph == "race")) this.n = g.n | 0;
    this.timer = setInterval(() => this.beat(), 1e3);
    this.beat();
    this.api.change();
    if (back && h.ph == "race") setTimeout(() => this.link === link && this.follow(this.host.s), 0);
  }
  start0(link) {
    this.reset();
    this.cols = null;
    this.link = link;
  }
  leave(quiet) {
    if (!this.link) return;
    clearInterval(this.timer);
    this.link.close();
    this.link = null;
    this.race = null;
    this.go = null;
    if (this.lan) {
      globalThis.autakHost?.stop?.();
      this.lan = null;
    }
    if (!quiet) this.api.left("");
  }
  // ---- options and garage
  setMe(p) {
    this.on && this.link.set(p);
  }
  change(patch) {
    if (!this.on) return;
    if (this.isHost) {
      this.link.set({ opt: this.fix({ ...this.opt, ...patch }) });
      this.api.change();
    } else this.wish(patch);
  }
  wish(w) {
    this.link.set({ ask: [this.askN = Math.max(this.askN + 1, Date.now() % 1e9 | 0), w] });
  }
  // ---- things that arrive
  event(k, id, p) {
    if (k != "dead" && !this.link) return;
    if (k == "dead") {
      clearInterval(this.timer);
      this.link = null;
      this.race = null;
      this.go = null;
      if (this.lan) {
        globalThis.autakHost?.stop?.();
        this.lan = null;
      }
      return this.api.left(id || "lost");
    }
    if (k == "down" || k == "up") return this.api.toast(k == "down" ? "Connection lost" : "Back online", k == "down" ? "red" : "good");
    if (k == "leave") {
      const g = this.go;
      delete this.asked[id];
      this.promote();
      if (g && this.race) {
        const o = g.own.find((o2) => o2[0] == id);
        if (o) this.api.toast(o[2] + " left", "");
      }
      this.assign();
      return this.api.change();
    }
    const peer = this.link.peers.get(id);
    if (!peer) return;
    if (this.isHost) {
      if ("ask" in p && Array.isArray(p.ask) && p.ask[0] !== this.asked[id]) {
        this.asked[id] = p.ask[0];
        const w = p.ask[1] && typeof p.ask[1] == "object" ? p.ask[1] : {}, ph = this.host.s.ph;
        if (w.do) {
          if (id === this.leader?.id) {
            if (w.do == "start" && ph == "lobby") this.start();
            else if (w.do == "next" && ph == "res") this.next();
            else if (w.do == "again") this.again();
            else if (w.do == "lobby" && ph == "res") this.toLobby();
          }
        } else if (ph != "race") this.change(w);
      }
      if ("q" in p && typeof p.q == "number") {
        const a = {};
        for (const o of this.link.list()) if (o.id !== this.link.me && typeof o.s.q == "number") a[o.id] = o.id === id ? [o.s.q, +now().toFixed(4)] : this.host.s.pg?.[o.id] || [o.s.q, 0];
        this.link.set({ pg: a });
      }
      if ("ab" in p) this.pressed(id, p.ab);
      if ("ld" in p) this.tryStart();
    } else if (id === this.host?.id && ("fx" in p || "as" in p)) this.effects(p);
    if (id === this.host?.id) {
      const s2 = peer.s, a = p.pg?.[this.link.me];
      if (Array.isArray(a) && a[0] === this.pingV && a[1]) {
        const t = now(), rtt = t - this.pingT;
        this.pings.push([rtt, a[1] + rtt / 2 - t]);
        if (this.pings.length > 9) this.pings.shift();
        this.pingV = null;
        this.off = this.pings.reduce((m, q) => q[0] < m[0] ? q : m)[1];
        this.rtt = rtt;
        this.offOf = id;
        this.rate();
      }
      if ("t0" in p) this.lastT0 = s2.t0 || this.lastT0;
      if ("go" in p || "ph" in p || "res" in p || k == "join") this.follow(s2);
    }
    if ("x" in p && typeof p.x == "string" && this.race) this.packet(id, p.x);
    if ("f" in p && this.race) this.finishes(id, p.f);
    if (!("x" in p) && !("q" in p && Object.keys(p).length == 1)) this.api.change();
  }
  // the host's phase decides what everybody sees
  follow(s2) {
    const g = s2.go;
    if (s2.ph == "race" && g && g.n > this.n) {
      const go = this.checkGo(g);
      if (!go) return;
      this.n = go.n;
      this.go = go;
      if (this.link.me === "srv" || go.own.some((o) => o[0] === this.link.me)) {
        this.begin(go);
      } else this.race = null;
    } else if (s2.ph == "res" && s2.res && s2.res.n > this.resN && this.go?.n === s2.res.n) this.settle(s2.res);
    else if (s2.ph == "lobby" && this.go) {
      this.go = null;
      this.race = null;
      this.T = null;
      this.api.lobby();
      if (this.rematch == "room") {
        this.rematch = 0;
        this.start();
      }
    }
  }
  checkGo(g) {
    const n = this.api.nCars;
    if (!Array.isArray(g.ids) || !g.ids.length || g.ids.length > 48 || !g.ids.every((i) => int(i, 0, n - 1, -1) >= 0) || !this.api.maps.includes(g.map) || !Array.isArray(g.own)) return null;
    const own = g.own.filter((o) => Array.isArray(o) && int(o[1], 0, g.ids.length - 1, -1) >= 0).slice(0, MAXP).map((o) => [String(o[0]), o[1], cleanName(o[2]) || "Player"]);
    return { n: g.n | 0, map: g.map, ids: g.ids, own, laps: int(g.laps, 1, 20, 3), weather: this.fix(g).weather, difficulty: int(g.difficulty, 0, 2, 1), damage: g.damage === true, nitro: g.nitro === true, seed: g.seed | 0, race: int(g.race, 1, 20, 1), of: int(g.of, 1, 20, 1) };
  }
  // ---- host: start a race
  start() {
    if (!this.on) return;
    if (!this.isHost) return void (this.isLeader && this.wish({ do: "start" }));
    const o = this.opt;
    if (o.mode == "tour" && o.maps.length < 2) return;
    const maps = o.mode == "tour" ? o.maps : o.maps.slice(0, 1);
    this.field = null;
    this.seed = Math.random() * 1e9 | 0;
    this.plan = { maps, laps: o.laps, weather: o.weather, difficulty: o.difficulty, grid: o.grid, bots: o.bots, damage: o.damage, nitro: o.nitro };
    this.run(0);
  }
  next() {
    if (!this.on) return;
    if (!this.isHost) return void (this.isLeader && this.wish({ do: "next" }));
    const g = this.go;
    if (this.isHost && g && g.race < g.of) this.run(g.race);
  }
  /** rematch: what was just driven once more, straight from the results, so nobody has to build the track again. Everybody who is in the room now takes part */
  again() {
    const g = this.go, s2 = this.host?.s;
    if (!this.on || !g || s2.ph != "res" || g.race < g.of) return;
    if (!this.isHost) {
      if (!this.isLeader || this.rematch) return;
      this.wish({ do: "again" });
      this.rematch = setTimeout(() => {
        if (this.on && this.isLeader && this.go === g && this.host.s.ph == "res") {
          this.rematch = "room";
          this.toLobby();
        } else this.rematch = 0;
      }, 2500);
      return;
    }
    if (!this.plan) {
      const tr = g.of > 1 ? this.trOpt() : { ...this.opt, maps: [g.map], laps: g.laps, weather: g.weather, difficulty: g.difficulty, damage: g.damage, nitro: g.nitro };
      if (!tr) return this.toLobby();
      this.plan = tr;
    }
    const pl = this.players();
    this.field = g.ids.filter((c, k) => !g.own.some((o) => o[1] == k) && !pl.some((p) => p.car == c));
    this.run(0);
  }
  run(i) {
    const g = this.go;
    if (!this.plan && g) {
      const tr = this.trOpt();
      if (!tr) return this.toLobby();
      this.plan = tr;
    }
    const P2 = this.plan, R = rng(Math.random() * 1e9 | 0), pl = this.players(), mix = (l) => {
      for (let k = l.length - 1; k > 0; k--) {
        const j = R() * (k + 1) | 0;
        [l[k], l[j]] = [l[j], l[k]];
      }
      return l;
    };
    if (!this.field) this.field = g && i > 0 ? g.ids.filter((_, k) => !g.own.some((o) => o[1] == k)) : mix([...Array(this.api.nCars).keys()].filter((c) => !pl.some((p) => p.car == c))).slice(0, P2.bots);
    const bots = mix(this.field.slice()), at2 = P2.grid == "front" ? 0 : P2.grid == "middle" ? bots.length >> 1 : bots.length, ids = bots.map((c) => c), hum = mix(pl.slice());
    ids.splice(at2, 0, ...hum.map((p) => p.car));
    const go = { n: Math.max(this.n, g?.n | 0, this.host.s.go?.n | 0) + 1, map: P2.maps[i], laps: P2.laps, weather: P2.weather, difficulty: P2.difficulty, damage: P2.damage === true, nitro: P2.nitro === true, seed: Math.random() * 1e9 | 0, ids, own: hum.map((p, k) => [p.id, at2 + k, p.name]), race: i + 1, of: P2.maps.length };
    this.link.set({ go, ph: "race", t0: null, res: null, tb: i ? this.host.s.tb || null : null, tr: P2.maps.length > 1 ? P2 : null, x: null, f: null });
    this.follow(this.host.s);
    this.api.change();
  }
  trOpt() {
    const t = this.link.list().map((p) => p.s.tr).find(Boolean) || this.lastTr;
    if (!t || !Array.isArray(t.maps)) return null;
    const o = this.fix(t);
    return { ...o, maps: t.maps.filter((m) => this.api.maps.includes(m)) };
  }
  toLobby() {
    if (!this.on) return;
    if (!this.isHost) return void (this.isLeader && this.wish({ do: "lobby" }));
    this.plan = null;
    this.field = null;
    this.link.set({ ph: "lobby", go: null, t0: null, res: null, tb: null, tr: null, x: null, f: null });
    this.go = null;
    this.race = null;
    this.T = null;
    this.api.lobby();
  }
  // ---- everyone: load, wait for the others, race
  begin(go) {
    clearTimeout(this.rematch);
    this.rematch = 0;
    this.race = null;
    this.warm = null;
    this.pings = [];
    this.fin = {};
    this.firstFin = 0;
    this.adopt = false;
    this.adoptAt = null;
    this.drv = {};
    this.gapAt = {};
    this.abN = 0;
    this.abGot = {};
    this.fxN = 0;
    this.fx = [];
    this.asT = 0;
    this.asOn = false;
    this.fxTop = -1;
    this.saw = {};
    this.wait = now();
    this.lastTr = this.host.s.tr || this.lastTr;
    this.link.set({ ld: 0, x: null, f: null, ab: null, ...this.isHost ? { fx: null, as: null } : {} });
    if (go.race == 1 || !this.T) this.T = go.of > 1 ? new Tournament({ maps: Array(go.of).fill(0).map((_, i) => i), car: this.key(go, 0), rivals: go.ids.map((c, k) => this.key(go, k)).slice(1), seed: 0 }) : null;
    this.api.race(go);
  }
  /** a driver's name in the points table: the player's id, or b + car for a computer driver */
  key(go, k) {
    return go.own.find((o) => o[1] === k)?.[0] || "b" + go.ids[k];
  }
  /** the race is built on this machine */
  loaded(race) {
    const go = this.go;
    if (!this.on || !go) return false;
    this.race = race;
    this.stepAt = 0;
    this.inbox = [];
    race.state = "grid";
    race.authority = this.isHost;
    race.onAbility = () => {
      if (this.isHost) useAbility(race, race.player);
      else this.link.set({ ab: [go.n, ++this.abN] });
    };
    race.onEffect = (e) => {
      if (this.isHost) this.fx.push([++this.fxN, now(), e]);
    };
    const s2 = this.host.s, late = Array.isArray(s2.t0) && s2.t0[0] === go.n;
    this.warm = this.link.me === "srv" || late ? null : { at: now(), last: 0, gaps: [] };
    if (!this.warm) this.link.set({ ld: go.n });
    this.assign();
    if (Array.isArray(s2.t0) && s2.t0[0] === go.n && !this.isHost) this.adopt = true;
    for (const p of this.link.peers.values()) if (p.id !== this.link.me) {
      if (p.s.f) this.finishes(p.id, p.s.f);
      if (p.s.x) this.packet(p.id, p.s.x);
    }
    this.effects(s2, true);
    this.tryStart();
    return true;
  }
  tryStart() {
    const go = this.go;
    if (!this.isHost || !go || !this.race || this.host.s.t0?.[0] === go.n) return;
    const late = now() - this.wait > 120, all = go.own.every((o) => {
      const p = this.link.peers.get(o[0]);
      return !p || p.s.ld === go.n;
    });
    if (all || late) this.link.set({ t0: [go.n, +(now() + 3.6).toFixed(3)] });
  }
  get waiting() {
    const go = this.go, t = this.host?.s.t0;
    return this.racing && !(Array.isArray(t) && t[0] === go.n);
  }
  /** race time everybody agrees on; negative = countdown */
  clock() {
    const t = this.host?.s.t0, r = this.race;
    if (!this.isHost && this.offOf !== this.host?.id) return r && (r.state == "race" || r.state == "done") ? r.time : null;
    if (!Array.isArray(t) || t[0] !== this.go?.n) return null;
    return now() + (this.isHost ? 0 : this.off) - t[1];
  }
  /** who drives car k: this machine (true) or another one (false) */
  mineCar(k) {
    const go = this.go, o = go.own.find((o2) => o2[1] === k), me = this.link.me;
    if (o) {
      if (o[0] === me) return !this.adopt;
      const p = this.link.peers.get(o[0]);
      if (p && now() - (this.saw[o[0]] ?? this.wait) < 4 && (p.s.ld === go.n || this.waiting)) return false;
    }
    return this.isHost;
  }
  assign() {
    const r = this.race;
    if (!r || !this.go) return;
    r.authority = this.isHost;
    for (const c of r.cars) {
      const m = this.mineCar(c.id);
      if (m === !!c.net) r.own(c, m);
    }
  }
  promote() {
    if (!this.isHost || this.hosted) return;
    this.hosted = true;
    const s2 = this.link.mine, g = this.go;
    this.pings = [];
    const patch = { opt: this.fix(this.lastOpt), ph: g ? this.resN === g.n ? "res" : "race" : "lobby", go: g ? { ...g } : null, tr: this.lastTr && g?.of > 1 ? this.lastTr : null };
    if (g && this.race && this.lastT0?.[0] === g.n) patch.t0 = [g.n, +(this.lastT0[1] - this.off).toFixed(3)];
    this.off = 0;
    this.plan = null;
    this.field = null;
    if (this.lastRes && this.lastRes.n === g?.n) patch.res = this.lastRes;
    this.link.set(patch);
    if (g && !this.race && !g.own.some((o) => o[0] === this.link.me)) this.toLobby();
    else this.api.toast("You are the host now", "");
    this.wait = now();
    this.firstFin = this.firstFin && now();
    this.publishFin();
    this.tryStart();
  }
  packet(id, x) {
    const r = this.race, go = this.go, p = this.link.peers.get(id);
    if (p.s.ld !== go.n) return;
    const pk = unpackCars(x);
    if (!pk) return;
    const o = go.own.find((o2) => o2[0] === id)?.[1], host = id === this.host?.id, mine = go.own.find((o2) => o2[0] === this.link.me)?.[1];
    if (this.link.me === "srv") pk.cars = pk.cars.filter((q) => this.fair(q));
    if (pk.cars.some((c) => c.id === o)) {
      const quiet = now() - (this.saw[id] ?? now());
      if (quiet > 1) this.gapAt[o] = [now(), quiet];
      this.saw[id] = now();
      if (r.cars[o] && !r.cars[o].net && !this.mineCar(o)) r.own(r.cars[o], false);
    }
    if (host && this.served) for (const q of pk.cars) this.drv[q.id] = now();
    const ref = !host && this.served && now() - (this.drv[o] ?? -9) < 0.5;
    let back = false;
    if (this.adopt && host && pk.cars.some((c) => c.id === mine)) {
      const t = this.clock();
      this.adoptAt ??= now();
      back = t != null && pk.time > t - 0.4 || now() - this.adoptAt > 4;
      if (back) r.cars[mine].nt = 0;
    }
    const keep = (c) => c.id === o && !ref || host && (!go.own.some((w) => w[1] === c.id) || c.id === mine || now() - (this.saw[go.own.find((w) => w[1] === c.id)[0]] || 0) > 1);
    if (this.stepAt && this.link.me !== "srv" && !pk.cars.some((c) => c.id === mine) && this.inbox.length < 200) this.inbox.push([r, pk, keep]);
    else r.receiveAll(pk, keep);
    if (host && mine != null && !this.adopt && !r.me.finished) {
      if (pk.cars.some((c) => c.id === mine)) {
        this.taken ??= now();
        if (now() - this.taken > 2) {
          this.taken = null;
          this.adopt = true;
          r.own(r.cars[mine], false);
        }
      } else this.taken = null;
    }
    if (back) {
      this.adopt = false;
      this.adoptAt = null;
      r.own(r.cars[mine], true);
    }
  }
  /** server: no car may jump ahead further than it could have driven */
  fair(q) {
    const r = this.race, c = r.cars[q.id];
    if (!c || !(q.i < r.t.N)) return false;
    const ahead = (q.laps * r.t.N + q.i) * r.t.ds - c.prog;
    return ahead < 60 + 90 * clamp(r.time - (c.ntL ?? r.time), 0, 8);
  }
  // ---- car abilities: a player's button is a request, the host decides and tells everyone what happened
  pressed(id, a) {
    const r = this.race, go = this.go;
    if (!r || !Array.isArray(a) || a[0] !== go.n || !(a[1] > (this.abGot[id] || 0))) return;
    this.abGot[id] = a[1];
    const o = go.own.find((o2) => o2[0] === id);
    if (o && r.cars[o[1]].net) useAbility(r, o[1]);
  }
  effects(p, late) {
    const r = this.race, go = this.go;
    if (!r || this.isHost) return;
    if (Array.isArray(p.as) && p.as[0] === go.n) loadAbilities(r, p.as[1]);
    if (!Array.isArray(p.fx) || p.fx[0] !== go.n) return;
    const n = (v) => Number.isFinite(v) ? v : 0;
    for (const e of p.fx.slice(1, 20)) {
      if (!Array.isArray(e) || !(e[0] > this.fxN)) continue;
      this.fxN = e[0];
      if (late) continue;
      const [, t, id, by, item, kind, k, x, y, z] = e;
      applyEffect(r, { t: ["ab_drop", "ab_boom", "ab_hit"][t], id, by, item, kind: kind ? 1 : 0, n: n(k), dir: n(k), x: n(x), y: n(y), z: n(z) });
    }
  }
  sendEffects(t) {
    const r = this.race, go = this.go, p = {};
    if (!r.cars.some((c) => c.ability)) return;
    const was = this.fx.length;
    this.fx = this.fx.filter((e) => t - e[1] < 1.5).slice(-14);
    const l = [go.n, ...this.fx.map(([n, , e]) => [n, ["ab_drop", "ab_boom", "ab_hit"].indexOf(e.t), e.id, e.by ?? e.id, e.item, e.kind, e.n ?? e.dir ?? 0, e.x, e.y, e.z])], top = this.fx.at(-1)?.[0] || 0, fresh = top !== this.fxTop;
    if (fresh || was !== this.fx.length) {
      this.fxTop = top;
      p.fx = l;
    }
    if (fresh || t - this.asT > 0.3 && (r.items.length || this.asOn)) {
      this.asT = t;
      this.asOn = r.items.length > 0;
      p.as = [go.n, packAbilities(r)];
    }
    if (p.fx || p.as) this.link.set(p);
  }
  // ---- finishing
  finishes(id, f) {
    if (typeof f != "string" || !this.race) return;
    const [n, ...l] = f.split(";"), go = this.go;
    if (+n !== go.n) return;
    const host = id === this.host?.id;
    if (this.served && !host && this.link.me !== "srv") return;
    for (const e of l) {
      const [k, t, b] = e.split("."), c = this.race.cars[parseInt(k, 36)];
      if (c && c.net && (host || go.own.some((o) => o[0] === id && o[1] === c.id))) {
        let tm = u36(t), be = u36(b);
        if (this.link.me === "srv" && !c.finished) {
          const R = this.race, len = R.t.len;
          if (c.prog < len * R.laps - 70 || tm < len * R.laps / 95 || tm > R.time + 1 || tm > R.limit) continue;
          tm = Math.max(tm, R.time - 3 - (now() - (this.gapAt[c.id]?.[0] ?? -9) < 6 ? this.gapAt[c.id][1] : 0));
          if (be < len / 95 || be > tm) be = 0;
        }
        this.race.finishNet(c, tm, be);
      }
    }
  }
  /** server: look again at claims that came a moment too early; a car that crossed the line and says nothing gets the time the server saw */
  claims() {
    const r = this.race;
    for (const o of this.go.own) {
      const c = r.cars[o[1]];
      if (c.finished || !c.net) continue;
      const f = this.link.peers.get(o[0])?.s.f;
      if (f) this.finishes(o[0], f);
      if (!c.finished && c.laps >= r.laps && (c.seen ?? r.time) <= r.limit) {
        c.seen ??= r.time;
        if (r.time - c.seen > 2) r.finishNet(c, c.seen, 0);
      }
    }
  }
  publishFin() {
    const r = this.race;
    if (!r) return;
    const l = r.cars.filter((c) => c.finished && (!c.net || this.isHost)).map((c) => [c.id.toString(36), b36(c.finT), b36(c.best || 0)].join(".")), f = [this.go.n, ...l].join(";");
    if (l.length && f !== this.link.mine.f) this.link.set({ f });
  }
  /** host: is the race over for everybody? then the final list goes out */
  judge() {
    const r = this.race, go = this.go;
    if (!this.isHost || !r || this.host.s.ph != "race" || r.state == "grid" || r.state == "count") return;
    const hum = go.own.filter((o) => this.link.peers.has(o[0])).map((o) => r.cars[o[1]]), done = hum.filter((c) => c.finished).length;
    if (hum.length && done === hum.length && now() - (this.lastFin || (this.lastFin = now())) > 2.5 || r.time > r.limit + 2.5) {
      this.lastFin = 0;
      this.link.set({ res: { n: go.n, r: r.finalResults().map((e) => [e.id.toString(36), b36(e.dnf || e.late ? 0 : e.time), b36(e.best || 0), e.dnf ? 1 : e.late ? 2 : 0].join(".")).join(";") }, ph: "res", x: null });
      this.follow(this.host.s);
    } else if (done < hum.length) this.lastFin = 0;
  }
  settle(res) {
    const go = this.go;
    this.resN = res.n;
    this.lastRes = res;
    const seen = /* @__PURE__ */ new Set(), rows = String(res.r).split(";").map((e) => {
      const [k, t, b, d] = e.split(".");
      return { id: parseInt(k, 36), time: u36(t), best: u36(b), dnf: d == "1", late: d == "2" };
    }).filter((e) => e.id >= 0 && e.id < go.ids.length && !seen.has(e.id) && seen.add(e.id));
    rows.forEach((e, i) => e.place = i + 1);
    if (this.T) {
      this.T.record(go.race - 1, rows.map((e) => ({ car: this.key(go, e.id), place: e.place, out: e.dnf })));
      if (this.isHost && this.served) this.link.set({ tb: this.T.standings().map((e) => [e.car, e.total, e.gain, e.change]) });
    }
    this.api.final(rows, go);
  }
  /** points table after this race: from the server, else from the races seen here; null when there is none */
  table() {
    const t = this.served && this.host.s.tb, go = this.go;
    if (go?.of > 1 && Array.isArray(t)) return t.filter(Array.isArray).slice(0, 48).map((e, i) => ({ pos: i + 1, car: String(e[0]), total: +e[1] || 0, gain: +e[2] || 0, change: e[3] == null ? null : +e[3] || 0 }));
    return this.T && this.T.index === go?.race ? this.T.standings() : null;
  }
  /** people who are still driving, for the results screen */
  driving() {
    const r = this.race;
    return r ? this.go.own.filter((o) => this.link.peers.has(o[0]) && !r.cars[o[1]].finished).map((o) => o[2]) : [];
  }
  // ---- every frame of the race: returns the simulation time step to use
  /** moves the race on to the time everybody shares. A slow machine that draws 5 pictures a second gets several simulation steps for each, so its cars
   *  drive as fast as everyone else's; only after standing still for more than a second and a half does it lose the rest */
  advance(dt, input, env) {
    const r = this.race, t = now(), real = this.stepAt ? t - this.stepAt : dt;
    this.stepAt = t;
    if (!r) return 0;
    let s2 = this.frame(Math.max(dt, Math.min(real, 1.5)));
    const all = s2;
    for (; s2 > 1e-4 && this.race === r; s2 -= 0.1) r.step(Math.min(s2, 0.1), input, env);
    for (const [q, pk, keep] of this.inbox.splice(0)) if (q === this.race) q.receiveAll(pk, keep);
    return all;
  }
  frame(dt) {
    const r = this.race;
    if (!this.racing) return dt;
    if (this.warm) this.warmUp();
    const t = this.clock();
    this.assign();
    if (t == null) return 0;
    if (t < 0) {
      this.stepAt = 0;
      if (r.state == "grid") r.step(0, {}, null);
      if (r.state == "count") r.countdown = Math.min(3.0001, -t);
      return t < -3 ? 0 : dt;
    }
    if (r.state == "grid") r.step(0, {}, null);
    if (r.state == "count") {
      r.countdown = 0;
      r.step(1 / 110, {}, null);
    }
    const d = t - (r.time + dt);
    if (Math.abs(d) > 0.6) {
      if (d > 3 && !this.isHost && this.link.peers.size > 1) {
        this.adopt = true;
        this.assign();
      }
      r.time = Math.max(0, t - dt);
      return dt;
    }
    return dt + clamp(d, -dt * 0.12, dt * 0.12);
  }
  after() {
    const r = this.race;
    if (!this.racing || r.state == "grid" || r.state == "count") return;
    const t = now();
    if (t - this.lastX < 1 / HZ - 4e-3) return;
    this.lastX = t;
    const l = r.cars.filter((c) => !c.net && (!c.gone || (t * 2 | 0) % 4 == 0));
    if (l.length) this.link.set({ x: packCars(r.time, l) });
    if (this.air && t - (this.airT || 0) > 2) {
      this.airT = t;
      this.link.set({ we: [+this.air.wet.toFixed(2), +this.air.snow.toFixed(2)] });
    }
    if (this.isHost) this.sendEffects(t);
    if (this.link.me === "srv") this.claims();
    this.publishFin();
    this.judge();
  }
  /** the race waits until this machine draws evenly (the first pictures of a map are slow) and knows the common clock */
  warmUp() {
    const w = this.warm, t = now();
    if (w.last) w.gaps.push(t - w.last);
    w.last = t;
    if (w.gaps.length > 12) w.gaps.shift();
    const l = [...w.gaps].sort((a, b) => a - b), even = l.length == 12 && l[11] < Math.max(0.07, l[6] * 2.2), timed = this.isHost || this.pings.length > 2;
    if (!this.isHost && (this.pingV == null || t - this.pingT > 1.5)) this.ping();
    if (t - w.at > 1 && even && timed || t - w.at > 15) {
      this.warm = null;
      this.link.set({ ld: this.go.n });
      this.tryStart();
    }
  }
  /** who the start is waiting for */
  waitText() {
    const go = this.go;
    if (this.warm) return "Getting ready";
    const l = go.own.filter((o) => {
      const p = this.link.peers.get(o[0]);
      return p && p.id !== this.link.me && p.s.ld !== go.n;
    }).map((o) => o[2]);
    return l.length ? "Waiting for " + l.slice(0, 3).join(", ") + (l.length > 3 ? ` and ${l.length - 3} more` : "") : "Get ready";
  }
  /** how good my connection is, from the last answers. Only in the lobby: while a race loads, a busy page answers late on the best of lines */
  rate() {
    const l = this.pings.map((p) => p[0] * 1e3).sort((a, b) => a - b);
    if (this.go || l.length < 4 || globalThis.document?.hidden) return;
    const ms = Math.round(l[1] / 5) * 5, mid = l[l.length >> 1], lv = ms < 180 && mid < 300 ? 3 : ms < 320 && mid < 550 ? 2 : 1, was = this.link.mine.li;
    if (lv == 1 && l.length > 8 && !this.told) {
      this.told = true;
      this.api.toast("Weak connection", "red", "Others may see your car jump. Try to get closer to your Wi-Fi.");
    }
    if (was && was[0] === lv && Math.abs(was[1] - ms) < Math.max(20, was[1] * 0.3)) return;
    this.link.set({ li: [lv, ms] });
    this.api.change();
  }
  ping() {
    this.pingT = now();
    this.pingV = +(this.pingT % 1e5).toFixed(3);
    this.link.set({ q: this.pingV });
  }
  // once a second: measure the clock, watch for silent players
  beat() {
    if (!this.on) return;
    const s2 = this.host.s;
    if (!this.isHost) {
      this.lastOpt = s2.opt || this.lastOpt;
      if (s2.t0) this.lastT0 = s2.t0;
      if (s2.tr) this.lastTr = s2.tr;
      if (!this.warm) this.ping();
      if (!this.hostWas || this.hostWas !== this.host.id) {
        this.hostWas = this.host.id;
        this.pings = [];
      }
    } else {
      this.hostWas = this.link.me;
      this.tryStart();
      if (this.racing) this.judge();
    }
    this.assign();
  }
};

// server/referee.mjs
var tracks = /* @__PURE__ */ new Map();
var trackOf = (id) => {
  if (!tracks.has(id)) {
    const d = MAPS.find((m) => m.id == id);
    tracks.set(id, new Track(d, (d.river || []).map((r) => ({ w: r.w, pts: polySmooth(r.pts, 3, false) }))));
  }
  return tracks.get(id);
};
var TICK = 50;
function warmUp() {
  let k = 0, race = null, stop = false;
  const go = () => {
    if (stop) return;
    if (k < MAPS.length) trackOf(MAPS[k++].id);
    else {
      race ??= new Race(trackOf(MAPS[0].id), { laps: 9, cars: Array.from({ length: 24 }, (_, i) => raceSpec(i)), player: 0, referee: true, humans: [], seed: 1 });
      for (let i = 0; i < 4; i++) race.step(0.05, {}, null);
      packCars(race.time, race.cars);
      race.events.length = 0;
      if (race.time > 25) return;
    }
    setTimeout(go, 40).unref?.();
  };
  setTimeout(go, 300).unref?.();
  return () => {
    stop = true;
  };
}
function referee(room, cast) {
  const me = room.peers.get("srv");
  let n = null, race = null, last = 0, sim = null;
  const link = { me: "srv", code: room.code, closed: false, peers: room.peers, get mine() {
    return me.s;
  }, list() {
    return [...room.peers.values()].sort((a, b) => a.o - b.o);
  }, set(p) {
    for (const k in p) if (p[k] === null) delete me.s[k];
    else me.s[k] = p[k];
    cast(p);
  }, close() {
    this.closed = true;
  } };
  const stop = () => {
    clearInterval(sim);
    sim = null;
    race = null;
  };
  const tick = () => {
    try {
      const t = performance.now(), dt = Math.min(0.1, (t - last) / 1e3);
      last = t;
      if (!n.race) return;
      const w = [...room.peers.values()].find((p) => p.id != "srv" && Array.isArray(p.s.we))?.s.we, env = { wet: clamp(+w?.[0] || 0), snow: clamp(+w?.[1] || 0) };
      n.advance(dt, {}, env);
      race.events.length = 0;
      n.after();
    } catch (e) {
      console.error("referee", room.code, e);
      stop();
    }
  };
  n = new Online({
    maps: MAPS.map((m) => m.id),
    nCars: CARS.length,
    change() {
    },
    toast() {
    },
    left() {
    },
    lobby: stop,
    final() {
    },
    race(go) {
      stop();
      race = new Race(trackOf(go.map), { laps: go.laps, cars: go.ids.map(raceSpec), player: 0, referee: true, humans: go.own.map((o) => o[1]), difficulty: go.difficulty, damage: go.damage, nitro: go.nitro, seed: go.seed });
      last = performance.now();
      sim = setInterval(tick, TICK);
      n.loaded(race);
    }
  });
  n.start0(link);
  link.set({ nm: "Server", opt: n.fix({}), ph: "lobby" });
  n.hosted = true;
  n.timer = setInterval(() => n.beat(), 1e3);
  return { event(k, id, p) {
    try {
      n.event(k, id, p);
    } catch (e) {
      console.error("referee", room.code, e);
    }
  }, get busy() {
    return me.s.ph != "lobby";
  }, close() {
    stop();
    clearInterval(n.timer);
    link.closed = true;
  } };
}

// server/relay.mjs
var MAX = 8;
var PORT = 47800;
var ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var GRACE = 15e3;
var EMPTY = [6e4, 6e5];
var ROOMS = 500;
var LIMIT2 = 16384;
var lanAddresses = () => {
  const l = [];
  for (const [name, a] of Object.entries(os.networkInterfaces())) for (const i of a || []) if (i.family == "IPv4" && !i.internal && !i.address.startsWith("169.254")) l.push({ a: i.address, v: /virtual|vmware|vethernet|vbox|docker|wsl|hyper|tailscale|loopback/i.test(name) || /^172\.(1[6-9]|2\d|3[01])/.test(i.address) ? 1 : 0 });
  return l.sort((x, y) => x.v - y.v || y.a.startsWith("192.168.") - x.a.startsWith("192.168.")).map((x) => x.a);
};
function startRelay({ port = PORT, page: page2 = null, tries = 10 } = {}) {
  const rooms = /* @__PURE__ */ new Map(), send = (w, o) => {
    if (w && w.readyState == 1) w.send(typeof o == "string" ? o : JSON.stringify(o));
  };
  const cast = (r, o, not) => {
    const m = JSON.stringify(o);
    for (const p of r.peers.values()) if (p !== not) send(p.ws, m);
  };
  const flush = (r) => {
    clearTimeout(r.bt);
    r.bt = null;
    if (!r.box.size) return;
    const m = JSON.stringify({ b: [...r.box] });
    r.box.clear();
    for (const p of r.peers.values()) if (p.v2 && p.ws && p.ws.bufferedAmount <= 4e4) send(p.ws, m);
  };
  const shut = (r) => {
    clearTimeout(r.t);
    clearTimeout(r.bt);
    r.ref.close();
    rooms.delete(r.code);
  }, count = (r) => r.peers.size - 1;
  const drop = (r, p, bye) => {
    clearTimeout(p.t);
    if (r.peers.get(p.id) !== p) return;
    r.peers.delete(p.id);
    if (bye) r.seats.delete(p.key);
    cast(r, { l: p.id });
    r.ref.event("leave", p.id);
    if (!count(r)) {
      if (![...r.seats.keys()].length) shut(r);
      else r.t = setTimeout(shut, EMPTY[+r.ref.busy], r);
    }
  };
  const open2 = () => {
    let c;
    do {
      c = Array.from({ length: 4 }, () => ABC[randomInt(ABC.length)]).join("");
    } while (rooms.has(c));
    const r = { code: c, peers: /* @__PURE__ */ new Map([["srv", { id: "srv", o: 0, s: {}, ws: null }]]), seats: /* @__PURE__ */ new Map(), o: 0, box: /* @__PURE__ */ new Map(), bt: null };
    rooms.set(c, r);
    r.ref = referee(r, (s2) => {
      const only = "x" in s2 && Object.keys(s2).length == 1, m = JSON.stringify({ p: "srv", s: s2 });
      if (!only) r.box.delete("srv");
      for (const p of r.peers.values()) if (p.ws && !(only && (p.v2 || p.ws.bufferedAmount > 4e4))) send(p.ws, m);
      if (only) {
        r.box.set("srv", s2.x);
        flush(r);
      }
    });
    return r;
  };
  const srv = http.createServer((q, s2) => {
    const u = (q.url || "/").split(/[?#]/)[0];
    if (u == "/autak") {
      s2.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      return s2.end('{"autak":1}');
    }
    if ((u == "/" || u == "/index.html") && page2) {
      s2.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" });
      if (q.method == "HEAD") return s2.end();
      const f = fs.createReadStream(page2);
      f.on("error", () => s2.destroy());
      return void f.pipe(s2);
    }
    s2.writeHead(404);
    s2.end();
  });
  const wss = new import_websocket_server.default({ noServer: true, maxPayload: LIMIT2, perMessageDeflate: false });
  srv.on("upgrade", (q, so, h) => {
    if ((q.url || "").split("?")[0] != "/ws") return so.destroy();
    wss.handleUpgrade(q, so, h, (w) => wss.emit("connection", w));
  });
  wss.on("connection", (ws) => {
    let room = null, me = null, n = 0, t = Date.now();
    ws.alive = true;
    ws.on("pong", () => ws.alive = true);
    ws.on("error", () => {
    });
    const late = setTimeout(() => me || ws.close(), 1e4);
    ws.on("message", (d) => {
      const now2 = Date.now();
      if (now2 - t > 1e3) {
        t = now2;
        n = 0;
      }
      if (++n > 150) return;
      let m;
      try {
        m = JSON.parse(d);
      } catch {
        return;
      }
      if (!m || typeof m != "object") return;
      if (!me) {
        if (typeof m.j != "string") return;
        let key2 = String(m.k || "").slice(0, 40), r;
        if (!m.j) {
          if (rooms.size >= ROOMS) return send(ws, { e: "busy" });
          r = open2();
        } else if (!(r = rooms.get(m.j.toUpperCase()))) return send(ws, { e: "none" });
        me = key2 && [...r.peers.values()].find((p) => p.key === key2 && p.ws !== null);
        if (me && !m.r && me.ws?.readyState == 1) {
          me = null;
          key2 = randomBytes(12).toString("hex");
        }
        if (me) {
          clearTimeout(me.t);
          const old = me.ws;
          me.ws = ws;
          if (old && old !== ws) old.terminate();
        } else {
          if (count(r) >= MAX) return send(ws, { e: "full" });
          clearTimeout(r.t);
          const seat = key2 && r.seats.get(key2);
          me = { id: seat?.id || randomBytes(5).toString("hex"), key: key2, o: seat?.o || ++r.o, s: {}, ws };
          if (key2) {
            if (r.seats.size > 200) r.seats.clear();
            r.seats.set(key2, { id: me.id, o: me.o });
          }
          r.peers.set(me.id, me);
          cast(r, { p: me.id, o: me.o, s: {} }, me);
          r.ref.event("join", me.id, {});
        }
        me.v2 = m.v >= 2;
        room = r;
        clearTimeout(late);
        return send(ws, { w: { id: me.id, key: key2, code: r.code, peers: [...r.peers.values()].map((p) => ({ id: p.id, o: p.o, s: p.s })) } });
      }
      if (me.ws !== ws) return;
      if (m.b) {
        drop(room, me, true);
        return ws.close();
      }
      const s2 = m.s;
      if (!s2 || typeof s2 != "object" || Array.isArray(s2)) return;
      const next = Object.assign(/* @__PURE__ */ Object.create(null), me.s);
      for (const k of Object.keys(s2)) if (s2[k] === null) delete next[k];
      else next[k] = s2[k];
      if (JSON.stringify(next).length > LIMIT2) return;
      me.s = next;
      const only = Object.keys(s2).length == 1 && "x" in s2;
      let out = s2;
      if (!only && room.box.has(me.id)) {
        if (!("x" in s2)) out = { x: room.box.get(me.id), ...s2 };
        room.box.delete(me.id);
      }
      const msg = JSON.stringify({ p: me.id, s: out });
      for (const p of room.peers.values()) if (p !== me && p.ws && !(only && (p.v2 || p.ws.bufferedAmount > 4e4))) send(p.ws, msg);
      if (only) {
        room.box.set(me.id, s2.x);
        room.bt ??= setTimeout(flush, 55, room);
      }
      room.ref.event("state", me.id, s2);
    });
    ws.on("close", () => {
      clearTimeout(late);
      if (me && me.ws === ws) {
        const r = room, p = me;
        p.t = setTimeout(() => drop(r, p), GRACE);
      }
    });
  });
  const cold = warmUp(), beat = setInterval(() => {
    for (const w of wss.clients) {
      if (!w.alive) {
        w.terminate();
        continue;
      }
      w.alive = false;
      w.ping();
    }
  }, 5e3);
  return new Promise((ok, no) => {
    let p = port, k = 0;
    const go = () => srv.listen(p);
    srv.on("listening", () => ok({ port: srv.address().port, rooms, clients: wss.clients, close() {
      cold();
      clearInterval(beat);
      for (const r of [...rooms.values()]) {
        for (const q of r.peers.values()) clearTimeout(q.t);
        shut(r);
      }
      for (const w of wss.clients) w.terminate();
      srv.close();
    } }));
    srv.on("error", (e) => {
      if (e.code == "EADDRINUSE" && ++k < tries) {
        p++;
        go();
      } else {
        clearInterval(beat);
        no(e);
      }
    });
    go();
  });
}

// server/main.mjs
var dir = path.dirname(fileURLToPath(import.meta.url));
var page = [process.argv[2], dir + "/index.html", dir + "/../dist/index.html"].find((p) => p && fs2.existsSync(p));
var s = await startRelay({ port: +process.env.PORT || PORT, page, tries: process.env.PORT ? 1 : 10 });
console.log("AUTAK server on port", s.port);
for (const a of lanAddresses()) console.log(`  http://${a}:${s.port}`);
