var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err2) => function __init() {
  if (err2) throw err2[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err2 = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../master-yousef-wolf-panel/node_modules/qrcode-generator/dist/qrcode.mjs
var qrcode2, QRMode, QRErrorCorrectionLevel, QRMaskPattern, QRUtil, QRMath, qrPolynomial, QRRSBlock, qrBitBuffer, qrNumber, qrAlphaNum, qr8BitByte, qrKanji, byteArrayOutputStream, base64EncodeOutputStream, base64DecodeInputStream, gifImage, createDataURL, qrcode_default, stringToBytes;
var init_qrcode = __esm({
  "../master-yousef-wolf-panel/node_modules/qrcode-generator/dist/qrcode.mjs"() {
    qrcode2 = /* @__PURE__ */ __name(function(typeNumber, errorCorrectionLevel) {
      const PAD0 = 236;
      const PAD1 = 17;
      let _typeNumber = typeNumber;
      const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
      let _modules = null;
      let _moduleCount = 0;
      let _dataCache = null;
      const _dataList = [];
      const _this = {};
      const makeImpl = /* @__PURE__ */ __name(function(test, maskPattern) {
        _moduleCount = _typeNumber * 4 + 17;
        _modules = (function(moduleCount) {
          const modules = new Array(moduleCount);
          for (let row = 0; row < moduleCount; row += 1) {
            modules[row] = new Array(moduleCount);
            for (let col = 0; col < moduleCount; col += 1) {
              modules[row][col] = null;
            }
          }
          return modules;
        })(_moduleCount);
        setupPositionProbePattern(0, 0);
        setupPositionProbePattern(_moduleCount - 7, 0);
        setupPositionProbePattern(0, _moduleCount - 7);
        setupPositionAdjustPattern();
        setupTimingPattern();
        setupTypeInfo(test, maskPattern);
        if (_typeNumber >= 7) {
          setupTypeNumber(test);
        }
        if (_dataCache == null) {
          _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
        }
        mapData(_dataCache, maskPattern);
      }, "makeImpl");
      const setupPositionProbePattern = /* @__PURE__ */ __name(function(row, col) {
        for (let r = -1; r <= 7; r += 1) {
          if (row + r <= -1 || _moduleCount <= row + r) continue;
          for (let c = -1; c <= 7; c += 1) {
            if (col + c <= -1 || _moduleCount <= col + c) continue;
            if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
              _modules[row + r][col + c] = true;
            } else {
              _modules[row + r][col + c] = false;
            }
          }
        }
      }, "setupPositionProbePattern");
      const getBestMaskPattern = /* @__PURE__ */ __name(function() {
        let minLostPoint = 0;
        let pattern = 0;
        for (let i = 0; i < 8; i += 1) {
          makeImpl(true, i);
          const lostPoint = QRUtil.getLostPoint(_this);
          if (i == 0 || minLostPoint > lostPoint) {
            minLostPoint = lostPoint;
            pattern = i;
          }
        }
        return pattern;
      }, "getBestMaskPattern");
      const setupTimingPattern = /* @__PURE__ */ __name(function() {
        for (let r = 8; r < _moduleCount - 8; r += 1) {
          if (_modules[r][6] != null) {
            continue;
          }
          _modules[r][6] = r % 2 == 0;
        }
        for (let c = 8; c < _moduleCount - 8; c += 1) {
          if (_modules[6][c] != null) {
            continue;
          }
          _modules[6][c] = c % 2 == 0;
        }
      }, "setupTimingPattern");
      const setupPositionAdjustPattern = /* @__PURE__ */ __name(function() {
        const pos = QRUtil.getPatternPosition(_typeNumber);
        for (let i = 0; i < pos.length; i += 1) {
          for (let j = 0; j < pos.length; j += 1) {
            const row = pos[i];
            const col = pos[j];
            if (_modules[row][col] != null) {
              continue;
            }
            for (let r = -2; r <= 2; r += 1) {
              for (let c = -2; c <= 2; c += 1) {
                if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                  _modules[row + r][col + c] = true;
                } else {
                  _modules[row + r][col + c] = false;
                }
              }
            }
          }
        }
      }, "setupPositionAdjustPattern");
      const setupTypeNumber = /* @__PURE__ */ __name(function(test) {
        const bits = QRUtil.getBCHTypeNumber(_typeNumber);
        for (let i = 0; i < 18; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
        }
        for (let i = 0; i < 18; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
        }
      }, "setupTypeNumber");
      const setupTypeInfo = /* @__PURE__ */ __name(function(test, maskPattern) {
        const data = _errorCorrectionLevel << 3 | maskPattern;
        const bits = QRUtil.getBCHTypeInfo(data);
        for (let i = 0; i < 15; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          if (i < 6) {
            _modules[i][8] = mod;
          } else if (i < 8) {
            _modules[i + 1][8] = mod;
          } else {
            _modules[_moduleCount - 15 + i][8] = mod;
          }
        }
        for (let i = 0; i < 15; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          if (i < 8) {
            _modules[8][_moduleCount - i - 1] = mod;
          } else if (i < 9) {
            _modules[8][15 - i - 1 + 1] = mod;
          } else {
            _modules[8][15 - i - 1] = mod;
          }
        }
        _modules[_moduleCount - 8][8] = !test;
      }, "setupTypeInfo");
      const mapData = /* @__PURE__ */ __name(function(data, maskPattern) {
        let inc = -1;
        let row = _moduleCount - 1;
        let bitIndex = 7;
        let byteIndex = 0;
        const maskFunc = QRUtil.getMaskFunction(maskPattern);
        for (let col = _moduleCount - 1; col > 0; col -= 2) {
          if (col == 6) col -= 1;
          while (true) {
            for (let c = 0; c < 2; c += 1) {
              if (_modules[row][col - c] == null) {
                let dark = false;
                if (byteIndex < data.length) {
                  dark = (data[byteIndex] >>> bitIndex & 1) == 1;
                }
                const mask = maskFunc(row, col - c);
                if (mask) {
                  dark = !dark;
                }
                _modules[row][col - c] = dark;
                bitIndex -= 1;
                if (bitIndex == -1) {
                  byteIndex += 1;
                  bitIndex = 7;
                }
              }
            }
            row += inc;
            if (row < 0 || _moduleCount <= row) {
              row -= inc;
              inc = -inc;
              break;
            }
          }
        }
      }, "mapData");
      const createBytes = /* @__PURE__ */ __name(function(buffer, rsBlocks) {
        let offset = 0;
        let maxDcCount = 0;
        let maxEcCount = 0;
        const dcdata = new Array(rsBlocks.length);
        const ecdata = new Array(rsBlocks.length);
        for (let r = 0; r < rsBlocks.length; r += 1) {
          const dcCount = rsBlocks[r].dataCount;
          const ecCount = rsBlocks[r].totalCount - dcCount;
          maxDcCount = Math.max(maxDcCount, dcCount);
          maxEcCount = Math.max(maxEcCount, ecCount);
          dcdata[r] = new Array(dcCount);
          for (let i = 0; i < dcdata[r].length; i += 1) {
            dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
          }
          offset += dcCount;
          const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
          const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
          const modPoly = rawPoly.mod(rsPoly);
          ecdata[r] = new Array(rsPoly.getLength() - 1);
          for (let i = 0; i < ecdata[r].length; i += 1) {
            const modIndex = i + modPoly.getLength() - ecdata[r].length;
            ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
          }
        }
        let totalCodeCount = 0;
        for (let i = 0; i < rsBlocks.length; i += 1) {
          totalCodeCount += rsBlocks[i].totalCount;
        }
        const data = new Array(totalCodeCount);
        let index = 0;
        for (let i = 0; i < maxDcCount; i += 1) {
          for (let r = 0; r < rsBlocks.length; r += 1) {
            if (i < dcdata[r].length) {
              data[index] = dcdata[r][i];
              index += 1;
            }
          }
        }
        for (let i = 0; i < maxEcCount; i += 1) {
          for (let r = 0; r < rsBlocks.length; r += 1) {
            if (i < ecdata[r].length) {
              data[index] = ecdata[r][i];
              index += 1;
            }
          }
        }
        return data;
      }, "createBytes");
      const createData = /* @__PURE__ */ __name(function(typeNumber2, errorCorrectionLevel2, dataList) {
        const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
        const buffer = qrBitBuffer();
        for (let i = 0; i < dataList.length; i += 1) {
          const data = dataList[i];
          buffer.put(data.getMode(), 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
          data.write(buffer);
        }
        let totalDataCount = 0;
        for (let i = 0; i < rsBlocks.length; i += 1) {
          totalDataCount += rsBlocks[i].dataCount;
        }
        if (buffer.getLengthInBits() > totalDataCount * 8) {
          throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
        }
        if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
          buffer.put(0, 4);
        }
        while (buffer.getLengthInBits() % 8 != 0) {
          buffer.putBit(false);
        }
        while (true) {
          if (buffer.getLengthInBits() >= totalDataCount * 8) {
            break;
          }
          buffer.put(PAD0, 8);
          if (buffer.getLengthInBits() >= totalDataCount * 8) {
            break;
          }
          buffer.put(PAD1, 8);
        }
        return createBytes(buffer, rsBlocks);
      }, "createData");
      _this.addData = function(data, mode) {
        mode = mode || "Byte";
        let newData = null;
        switch (mode) {
          case "Numeric":
            newData = qrNumber(data);
            break;
          case "Alphanumeric":
            newData = qrAlphaNum(data);
            break;
          case "Byte":
            newData = qr8BitByte(data);
            break;
          case "Kanji":
            newData = qrKanji(data);
            break;
          default:
            throw "mode:" + mode;
        }
        _dataList.push(newData);
        _dataCache = null;
      };
      _this.isDark = function(row, col) {
        if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
          throw row + "," + col;
        }
        return _modules[row][col];
      };
      _this.getModuleCount = function() {
        return _moduleCount;
      };
      _this.make = function() {
        if (_typeNumber < 1) {
          let typeNumber2 = 1;
          for (; typeNumber2 < 40; typeNumber2++) {
            const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
            const buffer = qrBitBuffer();
            for (let i = 0; i < _dataList.length; i++) {
              const data = _dataList[i];
              buffer.put(data.getMode(), 4);
              buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
              data.write(buffer);
            }
            let totalDataCount = 0;
            for (let i = 0; i < rsBlocks.length; i++) {
              totalDataCount += rsBlocks[i].dataCount;
            }
            if (buffer.getLengthInBits() <= totalDataCount * 8) {
              break;
            }
          }
          _typeNumber = typeNumber2;
        }
        makeImpl(false, getBestMaskPattern());
      };
      _this.createTableTag = function(cellSize, margin) {
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        let qrHtml = "";
        qrHtml += '<table style="';
        qrHtml += " border-width: 0px; border-style: none;";
        qrHtml += " border-collapse: collapse;";
        qrHtml += " padding: 0px; margin: " + margin + "px;";
        qrHtml += '">';
        qrHtml += "<tbody>";
        for (let r = 0; r < _this.getModuleCount(); r += 1) {
          qrHtml += "<tr>";
          for (let c = 0; c < _this.getModuleCount(); c += 1) {
            qrHtml += '<td style="';
            qrHtml += " border-width: 0px; border-style: none;";
            qrHtml += " border-collapse: collapse;";
            qrHtml += " padding: 0px; margin: 0px;";
            qrHtml += " width: " + cellSize + "px;";
            qrHtml += " height: " + cellSize + "px;";
            qrHtml += " background-color: ";
            qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
            qrHtml += ";";
            qrHtml += '"/>';
          }
          qrHtml += "</tr>";
        }
        qrHtml += "</tbody>";
        qrHtml += "</table>";
        return qrHtml;
      };
      _this.createSvgTag = function(cellSize, margin, alt, title) {
        let opts = {};
        if (typeof arguments[0] == "object") {
          opts = arguments[0];
          cellSize = opts.cellSize;
          margin = opts.margin;
          alt = opts.alt;
          title = opts.title;
        }
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        alt = typeof alt === "string" ? { text: alt } : alt || {};
        alt.text = alt.text || null;
        alt.id = alt.text ? alt.id || "qrcode-description" : null;
        title = typeof title === "string" ? { text: title } : title || {};
        title.text = title.text || null;
        title.id = title.text ? title.id || "qrcode-title" : null;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        let c, mc, r, mr2, qrSvg = "", rect;
        rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
        qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
        qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
        qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
        qrSvg += ' preserveAspectRatio="xMinYMin meet"';
        qrSvg += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
        qrSvg += ">";
        qrSvg += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
        qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
        qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
        qrSvg += '<path d="';
        for (r = 0; r < _this.getModuleCount(); r += 1) {
          mr2 = r * cellSize + margin;
          for (c = 0; c < _this.getModuleCount(); c += 1) {
            if (_this.isDark(r, c)) {
              mc = c * cellSize + margin;
              qrSvg += "M" + mc + "," + mr2 + rect;
            }
          }
        }
        qrSvg += '" stroke="transparent" fill="black"/>';
        qrSvg += "</svg>";
        return qrSvg;
      };
      _this.createDataURL = function(cellSize, margin) {
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        const min = margin;
        const max = size - margin;
        return createDataURL(size, size, function(x, y) {
          if (min <= x && x < max && min <= y && y < max) {
            const c = Math.floor((x - min) / cellSize);
            const r = Math.floor((y - min) / cellSize);
            return _this.isDark(r, c) ? 0 : 1;
          } else {
            return 1;
          }
        });
      };
      _this.createImgTag = function(cellSize, margin, alt) {
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        let img = "";
        img += "<img";
        img += ' src="';
        img += _this.createDataURL(cellSize, margin);
        img += '"';
        img += ' width="';
        img += size;
        img += '"';
        img += ' height="';
        img += size;
        img += '"';
        if (alt) {
          img += ' alt="';
          img += escapeXml(alt);
          img += '"';
        }
        img += "/>";
        return img;
      };
      const escapeXml = /* @__PURE__ */ __name(function(s) {
        let escaped = "";
        for (let i = 0; i < s.length; i += 1) {
          const c = s.charAt(i);
          switch (c) {
            case "<":
              escaped += "&lt;";
              break;
            case ">":
              escaped += "&gt;";
              break;
            case "&":
              escaped += "&amp;";
              break;
            case '"':
              escaped += "&quot;";
              break;
            default:
              escaped += c;
              break;
          }
        }
        return escaped;
      }, "escapeXml");
      const _createHalfASCII = /* @__PURE__ */ __name(function(margin) {
        const cellSize = 1;
        margin = typeof margin == "undefined" ? cellSize * 2 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        const min = margin;
        const max = size - margin;
        let y, x, r1, r2, p;
        const blocks = {
          "\u2588\u2588": "\u2588",
          "\u2588 ": "\u2580",
          " \u2588": "\u2584",
          "  ": " "
        };
        const blocksLastLineNoMargin = {
          "\u2588\u2588": "\u2580",
          "\u2588 ": "\u2580",
          " \u2588": " ",
          "  ": " "
        };
        let ascii = "";
        for (y = 0; y < size; y += 2) {
          r1 = Math.floor((y - min) / cellSize);
          r2 = Math.floor((y + 1 - min) / cellSize);
          for (x = 0; x < size; x += 1) {
            p = "\u2588";
            if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
              p = " ";
            }
            if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
              p += " ";
            } else {
              p += "\u2588";
            }
            ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
          }
          ascii += "\n";
        }
        if (size % 2 && margin > 0) {
          return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
        }
        return ascii.substring(0, ascii.length - 1);
      }, "_createHalfASCII");
      _this.createASCII = function(cellSize, margin) {
        cellSize = cellSize || 1;
        if (cellSize < 2) {
          return _createHalfASCII(margin);
        }
        cellSize -= 1;
        margin = typeof margin == "undefined" ? cellSize * 2 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        const min = margin;
        const max = size - margin;
        let y, x, r, p;
        const white = Array(cellSize + 1).join("\u2588\u2588");
        const black = Array(cellSize + 1).join("  ");
        let ascii = "";
        let line = "";
        for (y = 0; y < size; y += 1) {
          r = Math.floor((y - min) / cellSize);
          line = "";
          for (x = 0; x < size; x += 1) {
            p = 1;
            if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
              p = 0;
            }
            line += p ? white : black;
          }
          for (r = 0; r < cellSize; r += 1) {
            ascii += line + "\n";
          }
        }
        return ascii.substring(0, ascii.length - 1);
      };
      _this.renderTo2dContext = function(context, cellSize) {
        cellSize = cellSize || 2;
        const length = _this.getModuleCount();
        for (let row = 0; row < length; row++) {
          for (let col = 0; col < length; col++) {
            context.fillStyle = _this.isDark(row, col) ? "black" : "white";
            context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
          }
        }
      };
      return _this;
    }, "qrcode");
    qrcode2.stringToBytes = function(s) {
      const bytes = [];
      for (let i = 0; i < s.length; i += 1) {
        const c = s.charCodeAt(i);
        bytes.push(c & 255);
      }
      return bytes;
    };
    qrcode2.createStringToBytes = function(unicodeData, numChars) {
      const unicodeMap = (function() {
        const bin = base64DecodeInputStream(unicodeData);
        const read = /* @__PURE__ */ __name(function() {
          const b = bin.read();
          if (b == -1) throw "eof";
          return b;
        }, "read");
        let count = 0;
        const unicodeMap2 = {};
        while (true) {
          const b0 = bin.read();
          if (b0 == -1) break;
          const b1 = read();
          const b2 = read();
          const b3 = read();
          const k = String.fromCharCode(b0 << 8 | b1);
          const v2 = b2 << 8 | b3;
          unicodeMap2[k] = v2;
          count += 1;
        }
        if (count != numChars) {
          throw count + " != " + numChars;
        }
        return unicodeMap2;
      })();
      const unknownChar = "?".charCodeAt(0);
      return function(s) {
        const bytes = [];
        for (let i = 0; i < s.length; i += 1) {
          const c = s.charCodeAt(i);
          if (c < 128) {
            bytes.push(c);
          } else {
            const b = unicodeMap[s.charAt(i)];
            if (typeof b == "number") {
              if ((b & 255) == b) {
                bytes.push(b);
              } else {
                bytes.push(b >>> 8);
                bytes.push(b & 255);
              }
            } else {
              bytes.push(unknownChar);
            }
          }
        }
        return bytes;
      };
    };
    QRMode = {
      MODE_NUMBER: 1 << 0,
      MODE_ALPHA_NUM: 1 << 1,
      MODE_8BIT_BYTE: 1 << 2,
      MODE_KANJI: 1 << 3
    };
    QRErrorCorrectionLevel = {
      L: 1,
      M: 0,
      Q: 3,
      H: 2
    };
    QRMaskPattern = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    QRUtil = (function() {
      const PATTERN_POSITION_TABLE = [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
      ];
      const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
      const _this = {};
      const getBCHDigit = /* @__PURE__ */ __name(function(data) {
        let digit = 0;
        while (data != 0) {
          digit += 1;
          data >>>= 1;
        }
        return digit;
      }, "getBCHDigit");
      _this.getBCHTypeInfo = function(data) {
        let d = data << 10;
        while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
          d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
        }
        return (data << 10 | d) ^ G15_MASK;
      };
      _this.getBCHTypeNumber = function(data) {
        let d = data << 12;
        while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
          d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
        }
        return data << 12 | d;
      };
      _this.getPatternPosition = function(typeNumber) {
        return PATTERN_POSITION_TABLE[typeNumber - 1];
      };
      _this.getMaskFunction = function(maskPattern) {
        switch (maskPattern) {
          case QRMaskPattern.PATTERN000:
            return function(i, j) {
              return (i + j) % 2 == 0;
            };
          case QRMaskPattern.PATTERN001:
            return function(i, j) {
              return i % 2 == 0;
            };
          case QRMaskPattern.PATTERN010:
            return function(i, j) {
              return j % 3 == 0;
            };
          case QRMaskPattern.PATTERN011:
            return function(i, j) {
              return (i + j) % 3 == 0;
            };
          case QRMaskPattern.PATTERN100:
            return function(i, j) {
              return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
            };
          case QRMaskPattern.PATTERN101:
            return function(i, j) {
              return i * j % 2 + i * j % 3 == 0;
            };
          case QRMaskPattern.PATTERN110:
            return function(i, j) {
              return (i * j % 2 + i * j % 3) % 2 == 0;
            };
          case QRMaskPattern.PATTERN111:
            return function(i, j) {
              return (i * j % 3 + (i + j) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + maskPattern;
        }
      };
      _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
        let a = qrPolynomial([1], 0);
        for (let i = 0; i < errorCorrectLength; i += 1) {
          a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
        }
        return a;
      };
      _this.getLengthInBits = function(mode, type) {
        if (1 <= type && type < 10) {
          switch (mode) {
            case QRMode.MODE_NUMBER:
              return 10;
            case QRMode.MODE_ALPHA_NUM:
              return 9;
            case QRMode.MODE_8BIT_BYTE:
              return 8;
            case QRMode.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + mode;
          }
        } else if (type < 27) {
          switch (mode) {
            case QRMode.MODE_NUMBER:
              return 12;
            case QRMode.MODE_ALPHA_NUM:
              return 11;
            case QRMode.MODE_8BIT_BYTE:
              return 16;
            case QRMode.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + mode;
          }
        } else if (type < 41) {
          switch (mode) {
            case QRMode.MODE_NUMBER:
              return 14;
            case QRMode.MODE_ALPHA_NUM:
              return 13;
            case QRMode.MODE_8BIT_BYTE:
              return 16;
            case QRMode.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + mode;
          }
        } else {
          throw "type:" + type;
        }
      };
      _this.getLostPoint = function(qrcode3) {
        const moduleCount = qrcode3.getModuleCount();
        let lostPoint = 0;
        for (let row = 0; row < moduleCount; row += 1) {
          for (let col = 0; col < moduleCount; col += 1) {
            let sameCount = 0;
            const dark = qrcode3.isDark(row, col);
            for (let r = -1; r <= 1; r += 1) {
              if (row + r < 0 || moduleCount <= row + r) {
                continue;
              }
              for (let c = -1; c <= 1; c += 1) {
                if (col + c < 0 || moduleCount <= col + c) {
                  continue;
                }
                if (r == 0 && c == 0) {
                  continue;
                }
                if (dark == qrcode3.isDark(row + r, col + c)) {
                  sameCount += 1;
                }
              }
            }
            if (sameCount > 5) {
              lostPoint += 3 + sameCount - 5;
            }
          }
        }
        ;
        for (let row = 0; row < moduleCount - 1; row += 1) {
          for (let col = 0; col < moduleCount - 1; col += 1) {
            let count = 0;
            if (qrcode3.isDark(row, col)) count += 1;
            if (qrcode3.isDark(row + 1, col)) count += 1;
            if (qrcode3.isDark(row, col + 1)) count += 1;
            if (qrcode3.isDark(row + 1, col + 1)) count += 1;
            if (count == 0 || count == 4) {
              lostPoint += 3;
            }
          }
        }
        for (let row = 0; row < moduleCount; row += 1) {
          for (let col = 0; col < moduleCount - 6; col += 1) {
            if (qrcode3.isDark(row, col) && !qrcode3.isDark(row, col + 1) && qrcode3.isDark(row, col + 2) && qrcode3.isDark(row, col + 3) && qrcode3.isDark(row, col + 4) && !qrcode3.isDark(row, col + 5) && qrcode3.isDark(row, col + 6)) {
              lostPoint += 40;
            }
          }
        }
        for (let col = 0; col < moduleCount; col += 1) {
          for (let row = 0; row < moduleCount - 6; row += 1) {
            if (qrcode3.isDark(row, col) && !qrcode3.isDark(row + 1, col) && qrcode3.isDark(row + 2, col) && qrcode3.isDark(row + 3, col) && qrcode3.isDark(row + 4, col) && !qrcode3.isDark(row + 5, col) && qrcode3.isDark(row + 6, col)) {
              lostPoint += 40;
            }
          }
        }
        let darkCount = 0;
        for (let col = 0; col < moduleCount; col += 1) {
          for (let row = 0; row < moduleCount; row += 1) {
            if (qrcode3.isDark(row, col)) {
              darkCount += 1;
            }
          }
        }
        const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;
        return lostPoint;
      };
      return _this;
    })();
    QRMath = (function() {
      const EXP_TABLE = new Array(256);
      const LOG_TABLE = new Array(256);
      for (let i = 0; i < 8; i += 1) {
        EXP_TABLE[i] = 1 << i;
      }
      for (let i = 8; i < 256; i += 1) {
        EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
      }
      for (let i = 0; i < 255; i += 1) {
        LOG_TABLE[EXP_TABLE[i]] = i;
      }
      const _this = {};
      _this.glog = function(n) {
        if (n < 1) {
          throw "glog(" + n + ")";
        }
        return LOG_TABLE[n];
      };
      _this.gexp = function(n) {
        while (n < 0) {
          n += 255;
        }
        while (n >= 256) {
          n -= 255;
        }
        return EXP_TABLE[n];
      };
      return _this;
    })();
    qrPolynomial = /* @__PURE__ */ __name(function(num2, shift) {
      if (typeof num2.length == "undefined") {
        throw num2.length + "/" + shift;
      }
      const _num = (function() {
        let offset = 0;
        while (offset < num2.length && num2[offset] == 0) {
          offset += 1;
        }
        const _num2 = new Array(num2.length - offset + shift);
        for (let i = 0; i < num2.length - offset; i += 1) {
          _num2[i] = num2[i + offset];
        }
        return _num2;
      })();
      const _this = {};
      _this.getAt = function(index) {
        return _num[index];
      };
      _this.getLength = function() {
        return _num.length;
      };
      _this.multiply = function(e) {
        const num3 = new Array(_this.getLength() + e.getLength() - 1);
        for (let i = 0; i < _this.getLength(); i += 1) {
          for (let j = 0; j < e.getLength(); j += 1) {
            num3[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
          }
        }
        return qrPolynomial(num3, 0);
      };
      _this.mod = function(e) {
        if (_this.getLength() - e.getLength() < 0) {
          return _this;
        }
        const ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
        const num3 = new Array(_this.getLength());
        for (let i = 0; i < _this.getLength(); i += 1) {
          num3[i] = _this.getAt(i);
        }
        for (let i = 0; i < e.getLength(); i += 1) {
          num3[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
        }
        return qrPolynomial(num3, 0).mod(e);
      };
      return _this;
    }, "qrPolynomial");
    QRRSBlock = (function() {
      const RS_BLOCK_TABLE = [
        // L
        // M
        // Q
        // H
        // 1
        [1, 26, 19],
        [1, 26, 16],
        [1, 26, 13],
        [1, 26, 9],
        // 2
        [1, 44, 34],
        [1, 44, 28],
        [1, 44, 22],
        [1, 44, 16],
        // 3
        [1, 70, 55],
        [1, 70, 44],
        [2, 35, 17],
        [2, 35, 13],
        // 4
        [1, 100, 80],
        [2, 50, 32],
        [2, 50, 24],
        [4, 25, 9],
        // 5
        [1, 134, 108],
        [2, 67, 43],
        [2, 33, 15, 2, 34, 16],
        [2, 33, 11, 2, 34, 12],
        // 6
        [2, 86, 68],
        [4, 43, 27],
        [4, 43, 19],
        [4, 43, 15],
        // 7
        [2, 98, 78],
        [4, 49, 31],
        [2, 32, 14, 4, 33, 15],
        [4, 39, 13, 1, 40, 14],
        // 8
        [2, 121, 97],
        [2, 60, 38, 2, 61, 39],
        [4, 40, 18, 2, 41, 19],
        [4, 40, 14, 2, 41, 15],
        // 9
        [2, 146, 116],
        [3, 58, 36, 2, 59, 37],
        [4, 36, 16, 4, 37, 17],
        [4, 36, 12, 4, 37, 13],
        // 10
        [2, 86, 68, 2, 87, 69],
        [4, 69, 43, 1, 70, 44],
        [6, 43, 19, 2, 44, 20],
        [6, 43, 15, 2, 44, 16],
        // 11
        [4, 101, 81],
        [1, 80, 50, 4, 81, 51],
        [4, 50, 22, 4, 51, 23],
        [3, 36, 12, 8, 37, 13],
        // 12
        [2, 116, 92, 2, 117, 93],
        [6, 58, 36, 2, 59, 37],
        [4, 46, 20, 6, 47, 21],
        [7, 42, 14, 4, 43, 15],
        // 13
        [4, 133, 107],
        [8, 59, 37, 1, 60, 38],
        [8, 44, 20, 4, 45, 21],
        [12, 33, 11, 4, 34, 12],
        // 14
        [3, 145, 115, 1, 146, 116],
        [4, 64, 40, 5, 65, 41],
        [11, 36, 16, 5, 37, 17],
        [11, 36, 12, 5, 37, 13],
        // 15
        [5, 109, 87, 1, 110, 88],
        [5, 65, 41, 5, 66, 42],
        [5, 54, 24, 7, 55, 25],
        [11, 36, 12, 7, 37, 13],
        // 16
        [5, 122, 98, 1, 123, 99],
        [7, 73, 45, 3, 74, 46],
        [15, 43, 19, 2, 44, 20],
        [3, 45, 15, 13, 46, 16],
        // 17
        [1, 135, 107, 5, 136, 108],
        [10, 74, 46, 1, 75, 47],
        [1, 50, 22, 15, 51, 23],
        [2, 42, 14, 17, 43, 15],
        // 18
        [5, 150, 120, 1, 151, 121],
        [9, 69, 43, 4, 70, 44],
        [17, 50, 22, 1, 51, 23],
        [2, 42, 14, 19, 43, 15],
        // 19
        [3, 141, 113, 4, 142, 114],
        [3, 70, 44, 11, 71, 45],
        [17, 47, 21, 4, 48, 22],
        [9, 39, 13, 16, 40, 14],
        // 20
        [3, 135, 107, 5, 136, 108],
        [3, 67, 41, 13, 68, 42],
        [15, 54, 24, 5, 55, 25],
        [15, 43, 15, 10, 44, 16],
        // 21
        [4, 144, 116, 4, 145, 117],
        [17, 68, 42],
        [17, 50, 22, 6, 51, 23],
        [19, 46, 16, 6, 47, 17],
        // 22
        [2, 139, 111, 7, 140, 112],
        [17, 74, 46],
        [7, 54, 24, 16, 55, 25],
        [34, 37, 13],
        // 23
        [4, 151, 121, 5, 152, 122],
        [4, 75, 47, 14, 76, 48],
        [11, 54, 24, 14, 55, 25],
        [16, 45, 15, 14, 46, 16],
        // 24
        [6, 147, 117, 4, 148, 118],
        [6, 73, 45, 14, 74, 46],
        [11, 54, 24, 16, 55, 25],
        [30, 46, 16, 2, 47, 17],
        // 25
        [8, 132, 106, 4, 133, 107],
        [8, 75, 47, 13, 76, 48],
        [7, 54, 24, 22, 55, 25],
        [22, 45, 15, 13, 46, 16],
        // 26
        [10, 142, 114, 2, 143, 115],
        [19, 74, 46, 4, 75, 47],
        [28, 50, 22, 6, 51, 23],
        [33, 46, 16, 4, 47, 17],
        // 27
        [8, 152, 122, 4, 153, 123],
        [22, 73, 45, 3, 74, 46],
        [8, 53, 23, 26, 54, 24],
        [12, 45, 15, 28, 46, 16],
        // 28
        [3, 147, 117, 10, 148, 118],
        [3, 73, 45, 23, 74, 46],
        [4, 54, 24, 31, 55, 25],
        [11, 45, 15, 31, 46, 16],
        // 29
        [7, 146, 116, 7, 147, 117],
        [21, 73, 45, 7, 74, 46],
        [1, 53, 23, 37, 54, 24],
        [19, 45, 15, 26, 46, 16],
        // 30
        [5, 145, 115, 10, 146, 116],
        [19, 75, 47, 10, 76, 48],
        [15, 54, 24, 25, 55, 25],
        [23, 45, 15, 25, 46, 16],
        // 31
        [13, 145, 115, 3, 146, 116],
        [2, 74, 46, 29, 75, 47],
        [42, 54, 24, 1, 55, 25],
        [23, 45, 15, 28, 46, 16],
        // 32
        [17, 145, 115],
        [10, 74, 46, 23, 75, 47],
        [10, 54, 24, 35, 55, 25],
        [19, 45, 15, 35, 46, 16],
        // 33
        [17, 145, 115, 1, 146, 116],
        [14, 74, 46, 21, 75, 47],
        [29, 54, 24, 19, 55, 25],
        [11, 45, 15, 46, 46, 16],
        // 34
        [13, 145, 115, 6, 146, 116],
        [14, 74, 46, 23, 75, 47],
        [44, 54, 24, 7, 55, 25],
        [59, 46, 16, 1, 47, 17],
        // 35
        [12, 151, 121, 7, 152, 122],
        [12, 75, 47, 26, 76, 48],
        [39, 54, 24, 14, 55, 25],
        [22, 45, 15, 41, 46, 16],
        // 36
        [6, 151, 121, 14, 152, 122],
        [6, 75, 47, 34, 76, 48],
        [46, 54, 24, 10, 55, 25],
        [2, 45, 15, 64, 46, 16],
        // 37
        [17, 152, 122, 4, 153, 123],
        [29, 74, 46, 14, 75, 47],
        [49, 54, 24, 10, 55, 25],
        [24, 45, 15, 46, 46, 16],
        // 38
        [4, 152, 122, 18, 153, 123],
        [13, 74, 46, 32, 75, 47],
        [48, 54, 24, 14, 55, 25],
        [42, 45, 15, 32, 46, 16],
        // 39
        [20, 147, 117, 4, 148, 118],
        [40, 75, 47, 7, 76, 48],
        [43, 54, 24, 22, 55, 25],
        [10, 45, 15, 67, 46, 16],
        // 40
        [19, 148, 118, 6, 149, 119],
        [18, 75, 47, 31, 76, 48],
        [34, 54, 24, 34, 55, 25],
        [20, 45, 15, 61, 46, 16]
      ];
      const qrRSBlock = /* @__PURE__ */ __name(function(totalCount, dataCount) {
        const _this2 = {};
        _this2.totalCount = totalCount;
        _this2.dataCount = dataCount;
        return _this2;
      }, "qrRSBlock");
      const _this = {};
      const getRsBlockTable = /* @__PURE__ */ __name(function(typeNumber, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case QRErrorCorrectionLevel.L:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
          case QRErrorCorrectionLevel.M:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
          case QRErrorCorrectionLevel.Q:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
          case QRErrorCorrectionLevel.H:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
          default:
            return void 0;
        }
      }, "getRsBlockTable");
      _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
        const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
        if (typeof rsBlock == "undefined") {
          throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
        }
        const length = rsBlock.length / 3;
        const list = [];
        for (let i = 0; i < length; i += 1) {
          const count = rsBlock[i * 3 + 0];
          const totalCount = rsBlock[i * 3 + 1];
          const dataCount = rsBlock[i * 3 + 2];
          for (let j = 0; j < count; j += 1) {
            list.push(qrRSBlock(totalCount, dataCount));
          }
        }
        return list;
      };
      return _this;
    })();
    qrBitBuffer = /* @__PURE__ */ __name(function() {
      const _buffer = [];
      let _length = 0;
      const _this = {};
      _this.getBuffer = function() {
        return _buffer;
      };
      _this.getAt = function(index) {
        const bufIndex = Math.floor(index / 8);
        return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
      };
      _this.put = function(num2, length) {
        for (let i = 0; i < length; i += 1) {
          _this.putBit((num2 >>> length - i - 1 & 1) == 1);
        }
      };
      _this.getLengthInBits = function() {
        return _length;
      };
      _this.putBit = function(bit) {
        const bufIndex = Math.floor(_length / 8);
        if (_buffer.length <= bufIndex) {
          _buffer.push(0);
        }
        if (bit) {
          _buffer[bufIndex] |= 128 >>> _length % 8;
        }
        _length += 1;
      };
      return _this;
    }, "qrBitBuffer");
    qrNumber = /* @__PURE__ */ __name(function(data) {
      const _mode = QRMode.MODE_NUMBER;
      const _data = data;
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return _data.length;
      };
      _this.write = function(buffer) {
        const data2 = _data;
        let i = 0;
        while (i + 2 < data2.length) {
          buffer.put(strToNum(data2.substring(i, i + 3)), 10);
          i += 3;
        }
        if (i < data2.length) {
          if (data2.length - i == 1) {
            buffer.put(strToNum(data2.substring(i, i + 1)), 4);
          } else if (data2.length - i == 2) {
            buffer.put(strToNum(data2.substring(i, i + 2)), 7);
          }
        }
      };
      const strToNum = /* @__PURE__ */ __name(function(s) {
        let num2 = 0;
        for (let i = 0; i < s.length; i += 1) {
          num2 = num2 * 10 + chatToNum(s.charAt(i));
        }
        return num2;
      }, "strToNum");
      const chatToNum = /* @__PURE__ */ __name(function(c) {
        if ("0" <= c && c <= "9") {
          return c.charCodeAt(0) - "0".charCodeAt(0);
        }
        throw "illegal char :" + c;
      }, "chatToNum");
      return _this;
    }, "qrNumber");
    qrAlphaNum = /* @__PURE__ */ __name(function(data) {
      const _mode = QRMode.MODE_ALPHA_NUM;
      const _data = data;
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return _data.length;
      };
      _this.write = function(buffer) {
        const s = _data;
        let i = 0;
        while (i + 1 < s.length) {
          buffer.put(
            getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
            11
          );
          i += 2;
        }
        if (i < s.length) {
          buffer.put(getCode(s.charAt(i)), 6);
        }
      };
      const getCode = /* @__PURE__ */ __name(function(c) {
        if ("0" <= c && c <= "9") {
          return c.charCodeAt(0) - "0".charCodeAt(0);
        } else if ("A" <= c && c <= "Z") {
          return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
        } else {
          switch (c) {
            case " ":
              return 36;
            case "$":
              return 37;
            case "%":
              return 38;
            case "*":
              return 39;
            case "+":
              return 40;
            case "-":
              return 41;
            case ".":
              return 42;
            case "/":
              return 43;
            case ":":
              return 44;
            default:
              throw "illegal char :" + c;
          }
        }
      }, "getCode");
      return _this;
    }, "qrAlphaNum");
    qr8BitByte = /* @__PURE__ */ __name(function(data) {
      const _mode = QRMode.MODE_8BIT_BYTE;
      const _data = data;
      const _bytes = qrcode2.stringToBytes(data);
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return _bytes.length;
      };
      _this.write = function(buffer) {
        for (let i = 0; i < _bytes.length; i += 1) {
          buffer.put(_bytes[i], 8);
        }
      };
      return _this;
    }, "qr8BitByte");
    qrKanji = /* @__PURE__ */ __name(function(data) {
      const _mode = QRMode.MODE_KANJI;
      const _data = data;
      const stringToBytes2 = qrcode2.stringToBytes;
      !(function(c, code) {
        const test = stringToBytes2(c);
        if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
          throw "sjis not supported.";
        }
      })("\u53CB", 38726);
      const _bytes = stringToBytes2(data);
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return ~~(_bytes.length / 2);
      };
      _this.write = function(buffer) {
        const data2 = _bytes;
        let i = 0;
        while (i + 1 < data2.length) {
          let c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
          if (33088 <= c && c <= 40956) {
            c -= 33088;
          } else if (57408 <= c && c <= 60351) {
            c -= 49472;
          } else {
            throw "illegal char at " + (i + 1) + "/" + c;
          }
          c = (c >>> 8 & 255) * 192 + (c & 255);
          buffer.put(c, 13);
          i += 2;
        }
        if (i < data2.length) {
          throw "illegal char at " + (i + 1);
        }
      };
      return _this;
    }, "qrKanji");
    byteArrayOutputStream = /* @__PURE__ */ __name(function() {
      const _bytes = [];
      const _this = {};
      _this.writeByte = function(b) {
        _bytes.push(b & 255);
      };
      _this.writeShort = function(i) {
        _this.writeByte(i);
        _this.writeByte(i >>> 8);
      };
      _this.writeBytes = function(b, off, len) {
        off = off || 0;
        len = len || b.length;
        for (let i = 0; i < len; i += 1) {
          _this.writeByte(b[i + off]);
        }
      };
      _this.writeString = function(s) {
        for (let i = 0; i < s.length; i += 1) {
          _this.writeByte(s.charCodeAt(i));
        }
      };
      _this.toByteArray = function() {
        return _bytes;
      };
      _this.toString = function() {
        let s = "";
        s += "[";
        for (let i = 0; i < _bytes.length; i += 1) {
          if (i > 0) {
            s += ",";
          }
          s += _bytes[i];
        }
        s += "]";
        return s;
      };
      return _this;
    }, "byteArrayOutputStream");
    base64EncodeOutputStream = /* @__PURE__ */ __name(function() {
      let _buffer = 0;
      let _buflen = 0;
      let _length = 0;
      let _base64 = "";
      const _this = {};
      const writeEncoded = /* @__PURE__ */ __name(function(b) {
        _base64 += String.fromCharCode(encode(b & 63));
      }, "writeEncoded");
      const encode = /* @__PURE__ */ __name(function(n) {
        if (n < 0) {
          throw "n:" + n;
        } else if (n < 26) {
          return 65 + n;
        } else if (n < 52) {
          return 97 + (n - 26);
        } else if (n < 62) {
          return 48 + (n - 52);
        } else if (n == 62) {
          return 43;
        } else if (n == 63) {
          return 47;
        } else {
          throw "n:" + n;
        }
      }, "encode");
      _this.writeByte = function(n) {
        _buffer = _buffer << 8 | n & 255;
        _buflen += 8;
        _length += 1;
        while (_buflen >= 6) {
          writeEncoded(_buffer >>> _buflen - 6);
          _buflen -= 6;
        }
      };
      _this.flush = function() {
        if (_buflen > 0) {
          writeEncoded(_buffer << 6 - _buflen);
          _buffer = 0;
          _buflen = 0;
        }
        if (_length % 3 != 0) {
          const padlen = 3 - _length % 3;
          for (let i = 0; i < padlen; i += 1) {
            _base64 += "=";
          }
        }
      };
      _this.toString = function() {
        return _base64;
      };
      return _this;
    }, "base64EncodeOutputStream");
    base64DecodeInputStream = /* @__PURE__ */ __name(function(str) {
      const _str = str;
      let _pos = 0;
      let _buffer = 0;
      let _buflen = 0;
      const _this = {};
      _this.read = function() {
        while (_buflen < 8) {
          if (_pos >= _str.length) {
            if (_buflen == 0) {
              return -1;
            }
            throw "unexpected end of file./" + _buflen;
          }
          const c = _str.charAt(_pos);
          _pos += 1;
          if (c == "=") {
            _buflen = 0;
            return -1;
          } else if (c.match(/^\s$/)) {
            continue;
          }
          _buffer = _buffer << 6 | decode(c.charCodeAt(0));
          _buflen += 6;
        }
        const n = _buffer >>> _buflen - 8 & 255;
        _buflen -= 8;
        return n;
      };
      const decode = /* @__PURE__ */ __name(function(c) {
        if (65 <= c && c <= 90) {
          return c - 65;
        } else if (97 <= c && c <= 122) {
          return c - 97 + 26;
        } else if (48 <= c && c <= 57) {
          return c - 48 + 52;
        } else if (c == 43) {
          return 62;
        } else if (c == 47) {
          return 63;
        } else {
          throw "c:" + c;
        }
      }, "decode");
      return _this;
    }, "base64DecodeInputStream");
    gifImage = /* @__PURE__ */ __name(function(width, height) {
      const _width = width;
      const _height = height;
      const _data = new Array(width * height);
      const _this = {};
      _this.setPixel = function(x, y, pixel) {
        _data[y * _width + x] = pixel;
      };
      _this.write = function(out) {
        out.writeString("GIF87a");
        out.writeShort(_width);
        out.writeShort(_height);
        out.writeByte(128);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(255);
        out.writeByte(255);
        out.writeByte(255);
        out.writeString(",");
        out.writeShort(0);
        out.writeShort(0);
        out.writeShort(_width);
        out.writeShort(_height);
        out.writeByte(0);
        const lzwMinCodeSize = 2;
        const raster = getLZWRaster(lzwMinCodeSize);
        out.writeByte(lzwMinCodeSize);
        let offset = 0;
        while (raster.length - offset > 255) {
          out.writeByte(255);
          out.writeBytes(raster, offset, 255);
          offset += 255;
        }
        out.writeByte(raster.length - offset);
        out.writeBytes(raster, offset, raster.length - offset);
        out.writeByte(0);
        out.writeString(";");
      };
      const bitOutputStream = /* @__PURE__ */ __name(function(out) {
        const _out = out;
        let _bitLength = 0;
        let _bitBuffer = 0;
        const _this2 = {};
        _this2.write = function(data, length) {
          if (data >>> length != 0) {
            throw "length over";
          }
          while (_bitLength + length >= 8) {
            _out.writeByte(255 & (data << _bitLength | _bitBuffer));
            length -= 8 - _bitLength;
            data >>>= 8 - _bitLength;
            _bitBuffer = 0;
            _bitLength = 0;
          }
          _bitBuffer = data << _bitLength | _bitBuffer;
          _bitLength = _bitLength + length;
        };
        _this2.flush = function() {
          if (_bitLength > 0) {
            _out.writeByte(_bitBuffer);
          }
        };
        return _this2;
      }, "bitOutputStream");
      const getLZWRaster = /* @__PURE__ */ __name(function(lzwMinCodeSize) {
        const clearCode = 1 << lzwMinCodeSize;
        const endCode = (1 << lzwMinCodeSize) + 1;
        let bitLength = lzwMinCodeSize + 1;
        const table = lzwTable();
        for (let i = 0; i < clearCode; i += 1) {
          table.add(String.fromCharCode(i));
        }
        table.add(String.fromCharCode(clearCode));
        table.add(String.fromCharCode(endCode));
        const byteOut = byteArrayOutputStream();
        const bitOut = bitOutputStream(byteOut);
        bitOut.write(clearCode, bitLength);
        let dataIndex = 0;
        let s = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;
        while (dataIndex < _data.length) {
          const c = String.fromCharCode(_data[dataIndex]);
          dataIndex += 1;
          if (table.contains(s + c)) {
            s = s + c;
          } else {
            bitOut.write(table.indexOf(s), bitLength);
            if (table.size() < 4095) {
              if (table.size() == 1 << bitLength) {
                bitLength += 1;
              }
              table.add(s + c);
            }
            s = c;
          }
        }
        bitOut.write(table.indexOf(s), bitLength);
        bitOut.write(endCode, bitLength);
        bitOut.flush();
        return byteOut.toByteArray();
      }, "getLZWRaster");
      const lzwTable = /* @__PURE__ */ __name(function() {
        const _map = {};
        let _size = 0;
        const _this2 = {};
        _this2.add = function(key) {
          if (_this2.contains(key)) {
            throw "dup key:" + key;
          }
          _map[key] = _size;
          _size += 1;
        };
        _this2.size = function() {
          return _size;
        };
        _this2.indexOf = function(key) {
          return _map[key];
        };
        _this2.contains = function(key) {
          return typeof _map[key] != "undefined";
        };
        return _this2;
      }, "lzwTable");
      return _this;
    }, "gifImage");
    createDataURL = /* @__PURE__ */ __name(function(width, height, getPixel) {
      const gif = gifImage(width, height);
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          gif.setPixel(x, y, getPixel(x, y));
        }
      }
      const b = byteArrayOutputStream();
      gif.write(b);
      const base64 = base64EncodeOutputStream();
      const bytes = b.toByteArray();
      for (let i = 0; i < bytes.length; i += 1) {
        base64.writeByte(bytes[i]);
      }
      base64.flush();
      return "data:image/gif;base64," + base64;
    }, "createDataURL");
    qrcode_default = qrcode2;
    stringToBytes = qrcode2.stringToBytes;
  }
});

// logo.js
var LOGO_SVG;
var init_logo = __esm({
  "logo.js"() {
    LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 210" role="img" aria-label="MASTER YOUSEF">
<defs>
<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".45" stop-color="#d4af37"/><stop offset="1" stop-color="#8a6a12"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1114"/><stop offset="1" stop-color="#0b0506"/></linearGradient>
<linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0314b"/><stop offset="1" stop-color="#6e0f1f"/></linearGradient>
</defs>
<path d="M100 204 L76 190 L54 156 L40 108 L30 40 L74 86 L88 82 L100 84 L112 82 L126 86 L170 40 L160 108 L146 156 L124 190 Z" fill="url(#g2)" stroke="url(#g1)" stroke-width="4" stroke-linejoin="round"/>
<path d="M40 62 L68 92 L62 112 L44 98 Z M160 62 L132 92 L138 112 L156 98 Z" fill="#8c1527" opacity=".9"/>
<path d="M56 112 L92 126 L86 138 L52 124 Z M144 112 L108 126 L114 138 L148 124 Z" fill="url(#g1)"/>
<path d="M60 108 L84 112 M140 108 L116 112" stroke="#d4af37" stroke-width="2.5" stroke-linecap="round"/>
<path d="M78 146 L100 132 L122 146 L116 184 L100 196 L84 184 Z" fill="#1a0a0c" stroke="url(#g1)" stroke-width="3" stroke-linejoin="round"/>
<path d="M90 142 L110 142 L100 154 Z" fill="url(#g1)"/>
<path d="M100 154 V170" stroke="#d4af37" stroke-width="2.5"/>
<path d="M88 172 L92 188 L97 174 Z M103 174 L108 188 L112 172 Z" fill="#fff1b0"/>
<path d="M84 176 Q100 170 116 176" stroke="#d4af37" stroke-width="2" fill="none"/>
<path d="M58 62 L62 26 L82 44 L100 14 L118 44 L138 26 L142 62 Z" fill="url(#g1)" stroke="#5c430a" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M60 58 H140 V68 H60 Z" fill="url(#g3)" stroke="#5c430a" stroke-width="2"/>
<circle cx="100" cy="30" r="4.5" fill="#e0314b"/><circle cx="64" cy="31" r="3.2" fill="#e0314b"/><circle cx="136" cy="31" r="3.2" fill="#e0314b"/>
</svg>`;
  }
});

// pages.js
function loginPageHTML(nonce) {
  return head(nonce, "\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628 | MASTER YOUSEF WOLF PANEL") + `<div class="wrap">${brand}
<section id="vLogin" class="glass login hide"><h2>\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC</h2><p class="sub">\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631\u06CC \u06A9\u0647 \u0645\u062F\u06CC\u0631 \u0628\u0647 \u0634\u0645\u0627 \u062F\u0627\u062F\u0647 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.</p>
<form id="fLogin" autocomplete="on"><label for="un">\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC</label><input id="un" type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required>
<label for="pw">\u0631\u0645\u0632 \u0639\u0628\u0648\u0631</label><div class="inp"><input id="pw" type="password" name="password" autocomplete="current-password" required><button type="button" class="eye" id="eye" aria-label="\u0646\u0645\u0627\u06CC\u0634 \u0631\u0645\u0632">\u{1F441}</button></div>
<div class="msg" id="lmsg" role="alert"></div><button class="btn block" id="lbtn" type="submit">\u0648\u0631\u0648\u062F</button></form></section>
<section id="vDash" class="hide">
<div class="glass top"><div>\u0633\u0644\u0627\u0645\u060C <b id="dUser"></b></div><button class="btn ghost sm" id="logout">\u062E\u0631\u0648\u062C \u0627\u0632 \u062D\u0633\u0627\u0628</button></div>
<div class="grid" id="info"></div>
<div class="glass sec"><h3>\u062D\u062C\u0645 \u0633\u0631\u0648\u06CC\u0633</h3><div class="two"><div><div class="k">\u0645\u0635\u0631\u0641\u200C\u0634\u062F\u0647 \u0627\u0632 \u06A9\u0644</div><div class="v num" id="usedTxt"></div></div><div><div class="k">\u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647</div><div class="v num" id="remTxt"></div></div></div><div class="bar"><i id="bar" style="width:0"></i></div></div>
<div class="two"><div class="glass sec"><h3>\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 (Subscription)</h3><div class="sub-row"><input id="subUrl" type="text" readonly class="ltr"><button class="btn sm" id="copy">\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9</button></div><div class="msg ok" id="cmsg"></div><img id="qr" class="qr hide" alt="QR Code \u0627\u0634\u062A\u0631\u0627\u06A9" width="210" height="210"></div>
<div class="glass sec"><h3>\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631</h3><form id="fPw" autocomplete="off"><label for="cp">\u0631\u0645\u0632 \u0641\u0639\u0644\u06CC</label><input id="cp" type="password" autocomplete="current-password" required><label for="np">\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F (\u062D\u062F\u0627\u0642\u0644 \u06F1\u06F0 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631\u060C \u0634\u0627\u0645\u0644 \u062D\u0631\u0641 \u0648 \u0639\u062F\u062F)</label><input id="np" type="password" autocomplete="new-password" required><label for="np2">\u062A\u06A9\u0631\u0627\u0631 \u0631\u0645\u0632 \u062C\u062F\u06CC\u062F</label><input id="np2" type="password" autocomplete="new-password" required><div class="msg" id="pmsg" role="alert"></div><button class="btn block" id="pbtn" type="submit">\u0630\u062E\u06CC\u0631\u0647 \u0631\u0645\u0632 \u062C\u062F\u06CC\u062F</button></form></div></div>
</section></div>${FOOTER}
<script nonce="${nonce}">${SHARED_JS}
var csrf='';
function show(v){$('vLogin').classList.toggle('hide',v!=='login');$('vDash').classList.toggle('hide',v!=='dash')}
$('eye').onclick=function(){var p=$('pw');p.type=p.type==='password'?'text':'password'};
function row(k,v,cls){var c=el('div','glass card');c.appendChild(el('div','k',k));var d=el('div','v'+(cls?' '+cls:''),v);c.appendChild(d);return c}
function loadProfile(){api('GET','/_my/api/account/profile',null,'',function(j,s){
 if(s===401){show('login');return}if(!j.username){show('login');return}
 show('dash');$('dUser').textContent=j.username;var g=$('info');g.textContent='';
 g.appendChild(row('\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC',j.username,'ltr'));g.appendChild(row('\u0634\u0646\u0627\u0633\u0647 \u062D\u0633\u0627\u0628',j.accountId,'ltr'));
 g.appendChild(row('\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u062C\u0627\u062F \u062D\u0633\u0627\u0628',fmtDate(j.createdAt)));
 var v=j.vpn;
 if(!v){var c=row('\u0648\u0636\u0639\u06CC\u062A \u0627\u0634\u062A\u0631\u0627\u06A9','\u0633\u0631\u0648\u06CC\u0633 VPN \u0645\u0631\u062A\u0628\u0637 \u0628\u0627 \u0627\u06CC\u0646 \u062D\u0633\u0627\u0628 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F\u061B \u0628\u0627 \u0645\u062F\u06CC\u0631 \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F');g.appendChild(c);return}
 var st=el('div','glass card');st.appendChild(el('div','k','\u0648\u0636\u0639\u06CC\u062A \u0627\u0634\u062A\u0631\u0627\u06A9'));var pl=el('span','pill '+v.status.code,v.status.label);var w=el('div','v');w.appendChild(pl);st.appendChild(w);g.appendChild(st);
 g.appendChild(row('\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627',v.expiry?fmtDate(v.expiry):'\u0646\u0627\u0645\u062D\u062F\u0648\u062F'));
 var qc=row('\u062D\u062C\u0645 \u06A9\u0644',v.quota?fmtBytes(v.quota):'\u0646\u0627\u0645\u062D\u062F\u0648\u062F');if(v.quota)qc.lastChild.className+=' num';g.appendChild(qc);
 $('usedTxt').textContent=fmtBytes(v.used);$('remTxt').textContent=v.remaining===null?'\u0646\u0627\u0645\u062D\u062F\u0648\u062F':fmtBytes(v.remaining);
 var pct=v.quota?Math.min(100,v.used*100/v.quota):0;var b=$('bar');b.style.width=pct+'%';b.className=pct>=85?'hot':'';
 $('subUrl').value=v.subUrl;var q=$('qr');q.src='/_my/api/account/qr?t='+Date.now();q.classList.remove('hide');
})}
function boot(){api('GET','/_my/api/account/session',null,'',function(j){if(j.authed){csrf=j.csrf;loadProfile()}else show('login')})}
$('fLogin').onsubmit=function(e){e.preventDefault();var b=$('lbtn');b.disabled=true;$('lmsg').textContent='';
 api('POST','/_my/api/account/login',{username:$('un').value,password:$('pw').value},'',function(j,s){b.disabled=false;
  if(s===200&&j.ok){csrf=j.csrf;$('pw').value='';loadProfile()}else $('lmsg').textContent=j.error||'\u0648\u0631\u0648\u062F \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F'})};
$('logout').onclick=function(){api('POST','/_my/api/account/logout',{},csrf,function(){csrf='';show('login')})};
$('copy').onclick=function(){copyText($('subUrl').value,function(){$('cmsg').textContent='\u0644\u06CC\u0646\u06A9 \u06A9\u067E\u06CC \u0634\u062F \u2713';setTimeout(function(){$('cmsg').textContent=''},2000)})};
$('fPw').onsubmit=function(e){e.preventDefault();var m=$('pmsg');m.className='msg';m.textContent='';
 if($('np').value!==$('np2').value){m.textContent='\u062A\u06A9\u0631\u0627\u0631 \u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0645\u0637\u0627\u0628\u0642\u062A \u0646\u062F\u0627\u0631\u062F';return}
 var b=$('pbtn');b.disabled=true;
 api('POST','/_my/api/account/change-password',{currentPassword:$('cp').value,newPassword:$('np').value},csrf,function(j,s){b.disabled=false;
  if(s===200&&j.ok){csrf=j.csrf;m.className='msg ok';m.textContent='\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F';$('cp').value=$('np').value=$('np2').value=''}else m.textContent=j.error||'\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F'})};
boot();
<\/script></body></html>`;
}
function adminPageHTML(nonce) {
  return head(nonce, "\u0645\u062F\u06CC\u0631\u06CC\u062A \u062D\u0633\u0627\u0628\u200C\u0647\u0627 | MASTER YOUSEF WOLF PANEL") + `<div class="wrap">${brand}
<div id="vDeny" class="glass sec hide"><h3>\u062F\u0633\u062A\u0631\u0633\u06CC \u0645\u062D\u062F\u0648\u062F</h3><p>\u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631 \u0627\u0633\u062A. \u0627\u0628\u062A\u062F\u0627 \u0648\u0627\u0631\u062F <a href="/" style="color:var(--gold2)">\u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A</a> \u0634\u0648\u06CC\u062F \u0648 \u0633\u067E\u0633 \u0628\u0647 \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0628\u0631\u06AF\u0631\u062F\u06CC\u062F.</p></div>
<div id="vAdm" class="hide">
<div class="glass top"><div><b>\u0645\u062F\u06CC\u0631\u06CC\u062A \u062D\u0633\u0627\u0628\u200C\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</b> <span class="k" id="cnt"></span></div><div class="acts" style="flex:1;justify-content:flex-end"><input id="q" class="search" type="text" placeholder="\u062C\u0633\u062A\u062C\u0648\u06CC \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC / \u06A9\u0627\u0631\u0628\u0631 VPN" style="direction:rtl;text-align:right"><a class="btn ghost sm" href="/" style="text-decoration:none">\u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u067E\u0646\u0644</a></div></div>
<div class="glass sec"><h3>\u0633\u0627\u062E\u062A \u062D\u0633\u0627\u0628 \u0628\u0631\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631 VPN</h3><div class="acts"><select id="sel" class="search"></select><button class="btn sm" id="mk">\u0633\u0627\u062E\u062A \u062D\u0633\u0627\u0628 \u0648 \u062A\u0648\u0644\u06CC\u062F \u0631\u0645\u0632</button></div><div class="msg" id="gmsg"></div><p class="k">\u0628\u0631\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u062C\u062F\u06CC\u062F \u06A9\u0647 \u0627\u0632 \xAB\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631\xBB \u067E\u0646\u0644 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u060C \u062D\u0633\u0627\u0628 \u0628\u0647\u200C\u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0631\u0648\u062F \u062F\u0631 \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</p></div>
<div class="glass sec tbl"><table><thead><tr><th>\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC</th><th>\u06A9\u0627\u0631\u0628\u0631 VPN</th><th>\u0648\u0636\u0639\u06CC\u062A \u0633\u0631\u0648\u06CC\u0633</th><th>\u0633\u0627\u062E\u062A</th><th>\u062D\u0633\u0627\u0628</th><th>\u0639\u0645\u0644\u06CC\u0627\u062A</th></tr></thead><tbody id="rows"></tbody></table></div>
</div></div>${FOOTER}
<script nonce="${nonce}">${SHARED_JS}
var timer;
function modal(build){var m=el('div','modal');var g=el('div','glass');build(g,function(){document.body.removeChild(m)});m.appendChild(g);document.body.appendChild(m);return m}
function credModal(c,title){modal(function(g,close){g.appendChild(el('h3',null,title));
 var d=el('div','cred');d.appendChild(el('div',null,'\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC: '+c.username));d.appendChild(el('div',null,'\u0631\u0645\u0632 \u0639\u0628\u0648\u0631: '+c.password));d.appendChild(el('div',null,'\u0644\u06CC\u0646\u06A9 \u0648\u0631\u0648\u062F: '+c.loginUrl));g.appendChild(d);
 g.appendChild(el('p','warn','\u26A0 \u0627\u06CC\u0646 \u0631\u0645\u0632 \u0641\u0642\u0637 \u0647\u0645\u06CC\u0646 \u06CC\u06A9\u200C\u0628\u0627\u0631 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u062F\u0631 \u0633\u0631\u0648\u0631 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0645\u062A\u0646 \u0633\u0627\u062F\u0647 \u0630\u062E\u06CC\u0631\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F. \u0647\u0645\u06CC\u0646 \u062D\u0627\u0644\u0627 \u0622\u0646 \u0631\u0627 \u0628\u0631\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631 \u06A9\u067E\u06CC \u06A9\u0646\u06CC\u062F.'));
 var a=el('div','acts');var cp=el('button','btn sm','\u06A9\u067E\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0631\u0648\u062F');cp.onclick=function(){copyText('\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC: '+c.username+'\\n\u0631\u0645\u0632 \u0639\u0628\u0648\u0631: '+c.password+'\\n\u0644\u06CC\u0646\u06A9 \u0648\u0631\u0648\u062F: '+c.loginUrl,function(){cp.textContent='\u06A9\u067E\u06CC \u0634\u062F \u2713'})};
 var x=el('button','btn ghost sm','\u0628\u0633\u062A\u0646');x.onclick=close;a.appendChild(cp);a.appendChild(x);g.appendChild(a)})}
function confirmDelete(a){modal(function(g,close){g.appendChild(el('h3',null,'\u062D\u0630\u0641 \u062D\u0633\u0627\u0628 \xAB'+a.username+'\xBB'));
 g.appendChild(el('p',null,'\u0641\u0642\u0637 \u062D\u0633\u0627\u0628 \u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0633\u0631\u0648\u06CC\u0633 VPN \u0648 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 \u062F\u0633\u062A\u200C\u0646\u062E\u0648\u0631\u062F\u0647 \u0645\u06CC\u200C\u0645\u0627\u0646\u062F.'));
 g.appendChild(el('p','k','\u0628\u0631\u0627\u06CC \u062A\u0623\u06CC\u06CC\u062F\u060C \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0631\u0627 \u062F\u0642\u06CC\u0642\u0627\u064B \u062A\u0627\u06CC\u067E \u06A9\u0646\u06CC\u062F:'));var i=el('input');i.type='text';g.appendChild(i);var m=el('div','msg');g.appendChild(m);
 var r=el('div','acts');var ok=el('button','btn danger sm','\u062D\u0630\u0641 \u0646\u0647\u0627\u06CC\u06CC');var no=el('button','btn ghost sm','\u0627\u0646\u0635\u0631\u0627\u0641');no.onclick=close;
 ok.onclick=function(){api('POST','/_my/api/accounts/delete',{id:a.id,confirmUsername:i.value.trim()},'',function(j,s){if(s===200&&j.ok){close();load()}else m.textContent=j.error||'\u0646\u0627\u0645\u0648\u0641\u0642'})};
 r.appendChild(ok);r.appendChild(no);g.appendChild(r)})}
function act(path,body,cb){api('POST',path,body,'',function(j,s){if(s===200&&j.ok)cb(j);else alert(j.error||'\u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F')})}
function load(){var q=encodeURIComponent($('q').value||'');api('GET','/_my/api/accounts?q='+q,null,'',function(j,s){
 if(s===401){$('vAdm').classList.add('hide');$('vDeny').classList.remove('hide');return}
 $('vDeny').classList.add('hide');$('vAdm').classList.remove('hide');$('cnt').textContent='(' +(j.total||0)+ ' \u062D\u0633\u0627\u0628)';
 var sel=$('sel');sel.textContent='';(j.unlinked||[]).forEach(function(u){var o=el('option',null,u.name);o.value=u.uuid;sel.appendChild(o)});
 if(!(j.unlinked||[]).length){var o=el('option',null,'\u0647\u0645\u0647\u200C\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 VPN \u062D\u0633\u0627\u0628 \u062F\u0627\u0631\u0646\u062F');o.value='';sel.appendChild(o)}
 var tb=$('rows');tb.textContent='';
 (j.accounts||[]).forEach(function(a){var tr=el('tr');
  tr.appendChild(el('td','ltr',a.username));tr.appendChild(el('td',null,a.vpnName+(a.vpnMissing?' (\u062D\u0630\u0641\u200C\u0634\u062F\u0647)':'')));
  var td=el('td');if(a.vpn){td.appendChild(el('span','pill '+a.vpn.status.code,a.vpn.status.label));td.appendChild(el('div','k num',fmtBytes(a.vpn.used)+(a.vpn.quota?' / '+fmtBytes(a.vpn.quota):' / \u221E')))}else td.textContent='\u2014';tr.appendChild(td);
  tr.appendChild(el('td',null,fmtDate(a.createdAt)));
  var s2=el('td');s2.appendChild(el('span','pill '+(a.enabled?'active':'disabled'),a.enabled?'\u0641\u0639\u0627\u0644':'\u063A\u06CC\u0631\u0641\u0639\u0627\u0644'));tr.appendChild(s2);
  var ac=el('td');var w=el('div','acts');
  var b1=el('button','btn ghost sm',a.enabled?'\u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC':'\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC');b1.onclick=function(){act('/_my/api/accounts/'+(a.enabled?'disable':'enable'),{id:a.id},load)};
  var b2=el('button','btn ghost sm','\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0631\u0645\u0632');b2.onclick=function(){if(confirm('\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0633\u0627\u062E\u062A\u0647 \u0634\u0648\u062F\u061F \u0631\u0645\u0632 \u0642\u0628\u0644\u06CC \u0627\u0632 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u0627\u0641\u062A\u062F \u0648 \u0646\u0634\u0633\u062A\u200C\u0647\u0627\u06CC \u0628\u0627\u0632 \u0628\u0633\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.'))act('/_my/api/account/reset-password',{id:a.id},function(r){credModal(r.credentials,'\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0628\u0631\u0627\u06CC '+a.username)})};
  var b3=el('button','btn danger sm','\u062D\u0630\u0641');b3.onclick=function(){confirmDelete(a)};
  w.appendChild(b1);w.appendChild(b2);w.appendChild(b3);ac.appendChild(w);tr.appendChild(ac);['\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC','\u06A9\u0627\u0631\u0628\u0631 VPN','\u0648\u0636\u0639\u06CC\u062A \u0633\u0631\u0648\u06CC\u0633','\u0633\u0627\u062E\u062A','\u062D\u0633\u0627\u0628','\u0639\u0645\u0644\u06CC\u0627\u062A'].forEach(function(l,i){tr.children[i].setAttribute('data-l',l)});tb.appendChild(tr)});
 if(!(j.accounts||[]).length){var tr=el('tr');var t=el('td',null,'\u062D\u0633\u0627\u0628\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F');t.colSpan=6;tr.appendChild(t);tb.appendChild(tr)}
})}
$('mk').onclick=function(){var u=$('sel').value;if(!u){$('gmsg').textContent='\u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0631\u0627\u06CC \u0633\u0627\u062E\u062A \u062D\u0633\u0627\u0628 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0634\u062F\u0647';return}$('gmsg').textContent='';
 act('/_my/api/accounts/create',{vpnUuid:u},function(r){credModal(r.credentials,'\u062D\u0633\u0627\u0628 \u062C\u062F\u06CC\u062F \u0633\u0627\u062E\u062A\u0647 \u0634\u062F');load()})};
$('q').oninput=function(){clearTimeout(timer);timer=setTimeout(load,300)};
load();
<\/script></body></html>`;
}
var FOOTER, CSS, head, brand, SHARED_JS;
var init_pages = __esm({
  "pages.js"() {
    init_logo();
    FOOTER = '<footer class="foot">\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u062A\u0648\u0633\u0637 MASTER YOUSEF</footer>';
    CSS = `
:root{--bg:#070505;--bg2:#120808;--card:rgba(30,14,14,.62);--line:rgba(212,175,55,.22);--gold:#d4af37;--gold2:#f0d060;--gold3:#8a6a12;--crim:#b11226;--crim2:#6e0f1f;--txt:#f5ecd6;--mut:#b8a47a;--ok:#3ecf8e;--bad:#ff5a6e;--warn:#f0b429}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;min-height:100%}
body{font-family:Vazirmatn,Tahoma,"Segoe UI",sans-serif;color:var(--txt);background:radial-gradient(1200px 600px at 80% -10%,rgba(177,18,38,.28),transparent 60%),radial-gradient(900px 500px at 0% 110%,rgba(212,175,55,.12),transparent 60%),var(--bg);min-height:100vh;display:flex;flex-direction:column;line-height:1.7}
.wrap{width:100%;max-width:980px;margin:0 auto;padding:22px 16px 10px;flex:1}
.brand{display:flex;align-items:center;gap:12px;justify-content:center;margin:10px 0 22px}
.brand .lg{width:64px;height:67px;filter:drop-shadow(0 6px 18px rgba(212,175,55,.35));animation:float 5s ease-in-out infinite}
.brand .lg svg{width:100%;height:100%}
.brand h1{margin:0;font-size:20px;letter-spacing:.14em;font-weight:800;background:linear-gradient(180deg,var(--gold2),var(--gold),var(--gold3));-webkit-background-clip:text;background-clip:text;color:transparent;font-family:"Segoe UI",Tahoma,sans-serif}
.brand small{display:block;color:var(--mut);letter-spacing:.2em;font-size:10px;font-family:"Segoe UI",sans-serif}
@keyframes float{50%{transform:translateY(-5px)}}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.glass{background:var(--card);border:1px solid var(--line);border-radius:20px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,236,170,.08);animation:rise .55s ease both}
.login{max-width:420px;margin:0 auto;padding:26px 22px;perspective:900px}
.login h2{margin:0 0 4px;font-size:18px;color:var(--gold2)}
.login p.sub{margin:0 0 18px;color:var(--mut);font-size:13px}
label{display:block;font-size:12.5px;color:var(--mut);margin:12px 0 6px}
.inp{position:relative}
input[type=text],input[type=password]{width:100%;padding:13px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.45);color:var(--txt);font:inherit;font-size:15px;outline:none;direction:ltr;text-align:left;transition:border-color .2s,box-shadow .2s}
input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,175,55,.18)}
.eye{position:absolute;inset-inline-end:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--mut);cursor:pointer;padding:8px;font-size:15px}
.btn{appearance:none;border:0;cursor:pointer;font:inherit;font-weight:700;border-radius:12px;padding:12px 18px;color:#1a1204;background:linear-gradient(180deg,var(--gold2),var(--gold) 55%,var(--gold3));box-shadow:0 8px 22px rgba(212,175,55,.25);transition:transform .15s,filter .15s}
.btn:hover{transform:translateY(-1px);filter:brightness(1.07)}.btn:active{transform:none}.btn[disabled]{opacity:.55;cursor:wait}
.btn.block{width:100%;margin-top:18px;padding:14px}
.btn.ghost{background:rgba(255,255,255,.04);color:var(--txt);border:1px solid var(--line);box-shadow:none}
.btn.danger{background:linear-gradient(180deg,#e0314b,var(--crim) 60%,var(--crim2));color:#fff;box-shadow:0 8px 22px rgba(177,18,38,.3)}
.btn.sm{padding:7px 12px;font-size:12.5px;border-radius:9px}
.msg{min-height:22px;margin-top:12px;font-size:13px;color:var(--bad)}.msg.ok{color:var(--ok)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:14px}
.card{padding:16px 18px;transform-style:preserve-3d;transition:transform .25s,box-shadow .25s}
.card:hover{transform:perspective(800px) rotateX(2deg) rotateY(-2deg) translateY(-3px);box-shadow:0 24px 60px rgba(0,0,0,.6),0 0 0 1px rgba(212,175,55,.35)}
.k{font-size:12px;color:var(--mut)}.v{font-size:18px;font-weight:700;margin-top:2px;word-break:break-word}
.ltr{direction:ltr;text-align:left;font-family:ui-monospace,Menlo,Consolas,monospace}
.pill{display:inline-block;padding:3px 12px;border-radius:99px;font-size:12.5px;font-weight:700;border:1px solid}
.pill.active{color:var(--ok);border-color:rgba(62,207,142,.4);background:rgba(62,207,142,.1)}
.pill.expired,.pill.disabled,.pill.quota{color:var(--bad);border-color:rgba(255,90,110,.4);background:rgba(255,90,110,.1)}
.bar{height:10px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden;margin-top:10px;border:1px solid var(--line)}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gold3),var(--gold2));transition:width .8s}
.bar i.hot{background:linear-gradient(90deg,var(--crim2),#e0314b)}
.top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:14px 18px;margin-bottom:6px}
.top b{color:var(--gold2)}
.sub-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:stretch}
.sub-row input{flex:1;min-width:0;font-size:12px}
.qr{background:#fff;border-radius:14px;padding:8px;width:210px;height:210px;margin:12px auto 0;display:block}
.sec{padding:18px;margin-top:14px}.sec h3{margin:0 0 6px;font-size:15px;color:var(--gold2)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:640px){table,tbody,tr,td{display:block;width:100%}thead{display:none}tr{border:1px solid var(--line);border-radius:14px;padding:6px 10px;margin-bottom:12px;background:rgba(0,0,0,.25)}td{display:flex;justify-content:space-between;align-items:center;gap:10px;border:0;padding:7px 2px}td::before{content:attr(data-l);color:var(--mut);font-size:12px;flex:none}.two{grid-template-columns:1fr}.brand h1{font-size:17px}.wrap{padding:14px 12px 6px}}
.hide{display:none!important}
.foot{text-align:center;color:var(--mut);font-size:12.5px;padding:18px 10px 22px;letter-spacing:.04em}
table{width:100%;border-collapse:collapse;font-size:13.5px}th,td{padding:10px 8px;text-align:right;border-bottom:1px solid rgba(212,175,55,.12);vertical-align:middle}th{color:var(--mut);font-weight:600;font-size:12px}
.tbl{overflow-x:auto}.acts{display:flex;gap:6px;flex-wrap:wrap}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.modal .glass{max-width:460px;width:100%;padding:22px}
.cred{background:rgba(0,0,0,.5);border:1px dashed var(--gold);border-radius:12px;padding:12px;margin:10px 0;font-size:14px;direction:ltr;text-align:left;word-break:break-all}
.warn{color:var(--warn);font-size:12.5px}
.search{width:100%;max-width:300px}
select.search{padding:10px;border-radius:10px;background:#120808;color:var(--txt);border:1px solid var(--line);color-scheme:dark;font:inherit}
.num{direction:ltr;unicode-bidi:isolate;display:inline-block}
`;
    head = /* @__PURE__ */ __name((nonce, title) => `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#070505"><meta name="robots" content="noindex,nofollow"><title>${title}</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"><style nonce="${nonce}">${CSS}</style></head><body>`, "head");
    brand = '<div class="brand"><div class="lg">' + LOGO_SVG + "</div><div><h1>MASTER YOUSEF</h1><small>WOLF PANEL</small></div></div>";
    SHARED_JS = `
var $=function(i){return document.getElementById(i)};
function api(method,path,body,csrf,cb){var o={method:method,credentials:'same-origin',headers:{}};if(body!==null){o.headers['content-type']='application/json';o.body=JSON.stringify(body)}if(csrf)o.headers['x-csrf-token']=csrf;
fetch(path,o).then(function(r){return r.json().catch(function(){return{error:'\u067E\u0627\u0633\u062E \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0632 \u0633\u0631\u0648\u0631'}}).then(function(j){cb(j,r.status)})}).catch(function(){cb({error:'\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F'},0)})}
function fmtBytes(n){if(!n)return '\u06F0';var u=['B','KB','MB','GB','TB'],i=0;while(n>=1024&&i<4){n/=1024;i++}return n.toFixed(i>1?2:0)+' '+u[i]}
function fmtDate(ms){if(!ms)return '\u0646\u0627\u0645\u062D\u062F\u0648\u062F';try{return new Date(ms).toLocaleDateString('fa-IR',{year:'numeric',month:'long',day:'numeric'})}catch(e){return new Date(ms).toISOString().slice(0,10)}}
function copyText(t,done){function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(a);done()}
if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,fb)}else fb()}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
`;
    __name(loginPageHTML, "loginPageHTML");
    __name(adminPageHTML, "adminPageHTML");
  }
});

// accounts.js
function rndBytes(n) {
  const u = new Uint8Array(n);
  crypto.getRandomValues(u);
  return u;
}
function rndInt(max) {
  const lim = Math.floor(4294967296 / max) * max;
  const b = new Uint32Array(1);
  do {
    crypto.getRandomValues(b);
  } while (b[0] >= lim);
  return b[0] % max;
}
async function sha256hex(s) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s))));
}
function safeEq(a, b) {
  a = String(a);
  b = String(b);
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
function json(obj, status = 200, extra) {
  return new Response(JSON.stringify(obj), { status, headers: { ...JSON_H, ...extra || {} } });
}
async function body(req) {
  try {
    const t = await req.text();
    if (t.length > 8192) return {};
    return JSON.parse(t) || {};
  } catch (e) {
    return {};
  }
}
async function kget(env, k) {
  try {
    const v2 = await env.KV.get(k);
    return v2 == null ? null : JSON.parse(v2);
  } catch (e) {
    return null;
  }
}
async function kput(env, k, v2, ttl) {
  await env.KV.put(k, JSON.stringify(v2), ttl ? { expirationTtl: Math.max(60, ttl) } : void 0);
}
async function getIndex(env) {
  const i = await kget(env, INDEX_KEY);
  return i && Array.isArray(i.items) ? i : { v: 1, items: [] };
}
async function vpnUsers(env) {
  const u = await kget(env, "panel_users");
  return u && Array.isArray(u.users) ? u.users : [];
}
async function vpnUsage(env, uuid) {
  const u = await kget(env, "usage_" + uuid);
  return { up: u && u.up || 0, down: u && u.down || 0 };
}
async function pbkdf2(pw, salt, iter) {
  const k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, k, 256));
}
async function hashPassword(pw, env) {
  const iter = cfg(env).iter;
  const salt = rndBytes(16);
  return { alg: "PBKDF2-SHA256", iter, salt: b64(salt), hash: b64(await pbkdf2(pw, salt, iter)) };
}
async function verifyPassword(pw, rec) {
  if (!rec || !rec.salt) return false;
  const h = await pbkdf2(pw, unb64(rec.salt), rec.iter);
  return safeEq(b64(h), rec.hash);
}
function genPassword(len = 16) {
  const all = LOWER + UPPER + DIGIT + SYM;
  const out = [LOWER, UPPER, DIGIT, SYM].map((s) => s[rndInt(s.length)]);
  while (out.length < len) out.push(all[rndInt(all.length)]);
  for (let i = out.length - 1; i > 0; i--) {
    const j = rndInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.join("");
}
function checkNewPassword(p) {
  if (typeof p !== "string" || p.length < 10) return "\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F1\u06F0 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F";
  if (p.length > 128) return "\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0628\u06CC\u0634 \u0627\u0632 \u062D\u062F \u0637\u0648\u0644\u0627\u0646\u06CC \u0627\u0633\u062A";
  if (!/[A-Za-z]/.test(p) || !/[0-9]/.test(p)) return "\u0631\u0645\u0632 \u0628\u0627\u06CC\u062F \u0634\u0627\u0645\u0644 \u062D\u0631\u0641 \u0648 \u0639\u062F\u062F \u0628\u0627\u0634\u062F";
  return "";
}
function genUsername(taken) {
  for (let t = 0; t < 50; t++) {
    let s = "wolf-";
    for (let i = 0; i < 6; i++) s += UN_CH[rndInt(UN_CH.length)];
    if (!taken.has(s)) return s;
  }
  throw new Error("username_exhausted");
}
function genId() {
  let s = "WLF-";
  for (let i = 0; i < 10; i++) s += "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[rndInt(31)];
  return s;
}
function loginUrl(env, reqUrl) {
  const u = new URL(reqUrl);
  return "https://" + (env.PUBLIC_URL || u.host).replace(/^https?:\/\//, "").replace(/\/+$/, "") + "/account";
}
async function createAccount(env, vpnUser, reqUrl) {
  if (!env.KV) throw new Error("KV_NOT_BOUND");
  const idx = await getIndex(env);
  if (idx.items.some((a) => a.vpnUuid === vpnUser.uuid)) {
    const e = new Error("\u0627\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 VPN \u0642\u0628\u0644\u0627\u064B \u062D\u0633\u0627\u0628 \u062F\u0627\u0631\u062F");
    e.code = "dup";
    throw e;
  }
  const username = genUsername(new Set(idx.items.map((a) => a.username)));
  const password = genPassword(16);
  const id = genId();
  const now = Date.now();
  const rec = { id, username, vpnUuid: vpnUser.uuid, enabled: true, pw: await hashPassword(password, env), pwChangedAt: now };
  await kput(env, "acct:" + id, rec);
  idx.items.push({ id, username, vpnUuid: vpnUser.uuid, vpnName: vpnUser.name, createdAt: now, enabled: true });
  await putIndex(env, idx);
  return { account: { id, username, createdAt: now, enabled: true, vpnName: vpnUser.name }, credentials: { username, password, loginUrl: loginUrl(env, reqUrl) } };
}
function cookieStr(token, ttl, secure) {
  return COOKIE + "=" + token + "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" + ttl + (secure ? "; Secure" : "");
}
function getCookie(req, name) {
  const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([A-Za-z0-9_-]+)"));
  return m ? m[1] : "";
}
async function startSession(env, aid) {
  const token = b64(rndBytes(32)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const csrf = hex(rndBytes(16));
  const c = cfg(env);
  const now = Date.now();
  await kput(env, "sess:" + await sha256hex(token), { aid, csrf, iat: now, exp: now + c.sessionTtl * 1e3 }, c.sessionTtl);
  return { token, csrf, ttl: c.sessionTtl };
}
async function loadSession(req, env) {
  const t = getCookie(req, COOKIE);
  if (!t || !env.KV) return null;
  const key = "sess:" + await sha256hex(t);
  const s = await kget(env, key);
  if (!s || s.exp < Date.now()) return null;
  const rec = await kget(env, "acct:" + s.aid);
  if (!rec || !rec.enabled || s.iat < (rec.pwChangedAt || 0)) return null;
  return { sess: s, rec, key };
}
function sameOrigin(req) {
  const o = req.headers.get("origin");
  if (!o) return (req.headers.get("sec-fetch-site") || "same-origin") !== "cross-site";
  try {
    return new URL(o).host === new URL(req.url).host;
  } catch (e) {
    return false;
  }
}
async function throttleState(env, keys) {
  for (const k of keys) {
    const r = await kget(env, k.key);
    if (r && r.until > Date.now() && r.n >= k.max) return Math.ceil((r.until - Date.now()) / 1e3);
  }
  return 0;
}
async function bumpFail(env, keys, lockSec) {
  for (const k of keys) {
    const r = await kget(env, k.key) || { n: 0, until: 0 };
    r.n = (r.until > Date.now() ? r.n : 0) + 1;
    r.until = Date.now() + lockSec * 1e3;
    await kput(env, k.key, r, lockSec);
  }
}
function vpnStatus(u, used) {
  const now = Date.now();
  if (u.enabled === false) return { code: "disabled", label: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644" };
  if (u.expiry && now >= u.expiry) return { code: "expired", label: "\u0645\u0646\u0642\u0636\u06CC\u200C\u0634\u062F\u0647" };
  if (u.quota > 0 && used >= u.quota) return { code: "quota", label: "\u062D\u062C\u0645 \u062A\u0645\u0627\u0645 \u0634\u062F\u0647" };
  return { code: "active", label: "\u0641\u0639\u0627\u0644" };
}
async function vpnView(env, reqUrl, uuid) {
  const u = (await vpnUsers(env)).find((x) => x.uuid === uuid);
  if (!u) return null;
  const us = await vpnUsage(env, uuid);
  const used = us.up + us.down;
  const st2 = vpnStatus(u, used);
  return {
    name: u.name,
    quota: u.quota || 0,
    used,
    remaining: u.quota > 0 ? Math.max(0, u.quota - used) : null,
    expiry: u.expiry || 0,
    status: st2,
    subToken: u.subToken,
    subUrl: "https://" + (env.PUBLIC_URL || new URL(reqUrl).host).replace(/^https?:\/\//, "").replace(/\/+$/, "") + "/sub?token=" + u.subToken
  };
}
async function handleAccountRoute(req, env, ctx, ctx2) {
  const url = new URL(req.url);
  const p = url.pathname;
  const m = req.method;
  const secure = isHttps(req.url);
  const isAcct = p.startsWith("/_my/api/account/"), isAccts = p === "/_my/api/accounts" || p.startsWith("/_my/api/accounts/");
  if (p === "/account" || p === "/account/") return m === "GET" ? page(loginPageHTML) : err("method", 405);
  if (p === "/_my/accounts") return m === "GET" ? page(adminPageHTML) : err("method", 405);
  if (!isAcct && !isAccts) return null;
  if (!env.KV) return err("KV \u0628\u0647 \u0648\u0631\u06A9\u0631 \u0645\u062A\u0635\u0644 \u0646\u06CC\u0633\u062A", 503);
  if (p === "/_my/api/account/login" && m === "POST") {
    if (!isJson(req) || !sameOrigin(req)) return err("\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0627\u0645\u0639\u062A\u0628\u0631", 403);
    const b = await body(req);
    const un = String(b.username || "").trim().toLowerCase().slice(0, 64);
    const pw = String(b.password || "").slice(0, 256);
    if (!un || !pw) return err("\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F", 400);
    const c = cfg(env);
    const ip = req.headers.get("cf-connecting-ip") || "local";
    const keys = [{ key: "rl:u:" + await sha256hex(un + "|" + ip), max: c.maxFails }, { key: "rl:ip:" + await sha256hex(ip), max: c.maxFails * 4 }];
    const wait = await throttleState(env, keys);
    if (wait) return err("\u062A\u0644\u0627\u0634 \u0646\u0627\u0645\u0648\u0641\u0642 \u0632\u06CC\u0627\u062F\u061B " + Math.ceil(wait / 60) + " \u062F\u0642\u06CC\u0642\u0647 \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u06CC\u062F", 429, { "retry-after": String(wait) });
    const idx = await getIndex(env);
    const item = idx.items.find((a) => a.username === un);
    const rec = item ? await kget(env, "acct:" + item.id) : null;
    const ok = await verifyPassword(pw, rec ? rec.pw : DUMMY);
    if (!rec || !ok) {
      await bumpFail(env, keys, c.lockSec);
      return err("\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u06CC\u0627 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A", 401);
    }
    if (!rec.enabled) return err("\u0627\u06CC\u0646 \u062D\u0633\u0627\u0628 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0634\u062F\u0647 \u0627\u0633\u062A\u061B \u0628\u0627 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F", 403);
    await env.KV.delete(keys[0].key);
    const s = await startSession(env, rec.id);
    return json({ ok: true, csrf: s.csrf }, 200, { "set-cookie": cookieStr(s.token, s.ttl, secure) });
  }
  if (p === "/_my/api/account/session" && m === "GET") {
    const s = await loadSession(req, env);
    return s ? json({ authed: true, username: s.rec.username, csrf: s.sess.csrf }) : json({ authed: false });
  }
  if (p === "/_my/api/account/logout" && m === "POST") {
    const s = await loadSession(req, env);
    if (s) {
      if (!sameOrigin(req) || !safeEq(req.headers.get("x-csrf-token") || "", s.sess.csrf)) return err("\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0627\u0645\u0639\u062A\u0628\u0631", 403);
      await env.KV.delete(s.key);
    }
    return json({ ok: true }, 200, { "set-cookie": clearCookie(secure) });
  }
  if (p === "/_my/api/account/profile" && m === "GET") {
    const s = await loadSession(req, env);
    if (!s) return err("\u0646\u0634\u0633\u062A \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A\u061B \u062F\u0648\u0628\u0627\u0631\u0647 \u0648\u0627\u0631\u062F \u0634\u0648\u06CC\u062F", 401);
    const vpn = await vpnView(env, req.url, s.rec.vpnUuid);
    const idx = await getIndex(env);
    const it2 = idx.items.find((a) => a.id === s.rec.id) || {};
    return json({ username: s.rec.username, accountId: s.rec.id, enabled: s.rec.enabled, createdAt: it2.createdAt || 0, vpn, vpnMissing: !vpn });
  }
  if (p === "/_my/api/account/qr" && m === "GET") {
    const s = await loadSession(req, env);
    if (!s) return err("unauthorized", 401);
    const v2 = await vpnView(env, req.url, s.rec.vpnUuid);
    if (!v2) return err("\u0633\u0631\u0648\u06CC\u0633 VPN \u06CC\u0627\u0641\u062A \u0646\u0634\u062F", 404);
    const q = qrcode_default(0, "M");
    q.addData(v2.subUrl);
    q.make();
    return new Response(q.createSvgTag({ cellSize: 6, margin: 3, scalable: true }), { headers: { "content-type": "image/svg+xml", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  }
  if (p === "/_my/api/account/change-password" && m === "POST") {
    const s = await loadSession(req, env);
    if (!s) return err("\u0646\u0634\u0633\u062A \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A\u061B \u062F\u0648\u0628\u0627\u0631\u0647 \u0648\u0627\u0631\u062F \u0634\u0648\u06CC\u062F", 401);
    if (!isJson(req) || !sameOrigin(req) || !safeEq(req.headers.get("x-csrf-token") || "", s.sess.csrf)) return err("\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0627\u0645\u0639\u062A\u0628\u0631", 403);
    const b = await body(req);
    const cur = String(b.currentPassword || ""), nw = String(b.newPassword || "");
    if (!await verifyPassword(cur, s.rec.pw)) return err("\u0631\u0645\u0632 \u0641\u0639\u0644\u06CC \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A", 403);
    const bad = checkNewPassword(nw);
    if (bad) return err(bad, 400);
    if (nw === cur) return err("\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0628\u0627\u06CC\u062F \u0628\u0627 \u0631\u0645\u0632 \u0641\u0639\u0644\u06CC \u0645\u062A\u0641\u0627\u0648\u062A \u0628\u0627\u0634\u062F", 400);
    s.rec.pw = await hashPassword(nw, env);
    s.rec.pwChangedAt = Date.now() + 1;
    await kput(env, "acct:" + s.rec.id, s.rec);
    await env.KV.delete(s.key);
    await new Promise((r) => setTimeout(r, 2));
    const ns = await startSession(env, s.rec.id);
    return json({ ok: true, csrf: ns.csrf }, 200, { "set-cookie": cookieStr(ns.token, ns.ttl, secure) });
  }
  if (!await ctx2.isAdmin()) return err("unauthorized", 401);
  if (m === "POST" && (!isJson(req) || !sameOrigin(req))) return err("\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0627\u0645\u0639\u062A\u0628\u0631", 403);
  if (p === "/_my/api/accounts" && m === "GET") {
    const q = (url.searchParams.get("q") || "").toLowerCase().trim();
    const idx = await getIndex(env);
    const users = await vpnUsers(env);
    const now = Date.now();
    const linked = new Set(idx.items.map((a) => a.vpnUuid));
    const items = [];
    for (const a of idx.items) {
      const u = users.find((x) => x.uuid === a.vpnUuid);
      if (q && !(a.username.includes(q) || (a.vpnName || "").toLowerCase().includes(q) || a.id.toLowerCase().includes(q))) continue;
      let vpn = null;
      if (u) {
        const us = await vpnUsage(env, u.uuid);
        const used = us.up + us.down;
        vpn = { name: u.name, quota: u.quota || 0, used, expiry: u.expiry || 0, status: vpnStatus(u, used) };
      }
      items.push({ id: a.id, username: a.username, createdAt: a.createdAt, enabled: a.enabled, vpnName: a.vpnName, vpnMissing: !u, vpn });
    }
    const unlinked = users.filter((u) => !linked.has(u.uuid)).map((u) => ({ uuid: u.uuid, name: u.name }));
    return json({ accounts: items.sort((x, y) => y.createdAt - x.createdAt), unlinked, total: idx.items.length, serverTime: now });
  }
  if (p === "/_my/api/accounts/create" && m === "POST") {
    const b = await body(req);
    const users = await vpnUsers(env);
    const u = users.find((x) => x.uuid === b.vpnUuid);
    if (!u) return err("\u06A9\u0627\u0631\u0628\u0631 VPN \u06CC\u0627\u0641\u062A \u0646\u0634\u062F", 404);
    try {
      return json({ ok: true, ...await createAccount(env, u, req.url) });
    } catch (e) {
      return err(e.code === "dup" ? e.message : "\u0633\u0627\u062E\u062A \u062D\u0633\u0627\u0628 \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F", e.code === "dup" ? 409 : 500);
    }
  }
  const mut = p.match(/^\/_my\/api\/accounts\/(enable|disable|delete)$/);
  if (mut && m === "POST") {
    const b = await body(req);
    const idx = await getIndex(env);
    const i = idx.items.findIndex((a) => a.id === b.id);
    if (i < 0) return err("\u062D\u0633\u0627\u0628 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F", 404);
    const it2 = idx.items[i];
    if (mut[1] === "delete") {
      if (String(b.confirmUsername || "") !== it2.username) return err("\u0628\u0631\u0627\u06CC \u062D\u0630\u0641\u060C \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062D\u0633\u0627\u0628 \u0631\u0627 \u062F\u0642\u06CC\u0642\u0627\u064B \u062A\u0623\u06CC\u06CC\u062F \u06A9\u0646\u06CC\u062F", 400);
      await env.KV.delete("acct:" + it2.id);
      idx.items.splice(i, 1);
      await putIndex(env, idx);
      return json({ ok: true, deleted: it2.id, vpnUserKept: true });
    }
    const rec = await kget(env, "acct:" + it2.id);
    if (!rec) return err("\u0631\u06A9\u0648\u0631\u062F \u062D\u0633\u0627\u0628 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F", 404);
    rec.enabled = mut[1] === "enable";
    it2.enabled = rec.enabled;
    await kput(env, "acct:" + it2.id, rec);
    await putIndex(env, idx);
    return json({ ok: true, id: it2.id, enabled: rec.enabled });
  }
  if (p === "/_my/api/account/reset-password" && m === "POST") {
    const b = await body(req);
    const idx = await getIndex(env);
    const it2 = idx.items.find((a) => a.id === b.id);
    if (!it2) return err("\u062D\u0633\u0627\u0628 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F", 404);
    const rec = await kget(env, "acct:" + it2.id);
    if (!rec) return err("\u0631\u06A9\u0648\u0631\u062F \u062D\u0633\u0627\u0628 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F", 404);
    const password = genPassword(16);
    rec.pw = await hashPassword(password, env);
    rec.pwChangedAt = Date.now();
    await kput(env, "acct:" + it2.id, rec);
    return json({ ok: true, credentials: { username: it2.username, password, loginUrl: loginUrl(env, req.url) } });
  }
  return err("not found", 404);
}
function page(fn) {
  const nonce = b64(rndBytes(16));
  const csp = "default-src 'none'; img-src 'self' data:; style-src 'nonce-" + nonce + "' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; script-src 'nonce-" + nonce + "'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
  return new Response(fn(nonce), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-security-policy": csp, "x-content-type-options": "nosniff", "x-frame-options": "DENY", "referrer-policy": "no-referrer" } });
}
var enc, JSON_H, INDEX_KEY, COOKIE, b64, unb64, hex, num, cfg, err, isHttps, putIndex, DUMMY, LOWER, UPPER, DIGIT, SYM, UN_CH, clearCookie, isJson;
var init_accounts = __esm({
  "accounts.js"() {
    init_qrcode();
    init_pages();
    enc = new TextEncoder();
    JSON_H = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" };
    INDEX_KEY = "accounts_index";
    COOKIE = "my_sess";
    b64 = /* @__PURE__ */ __name((u8) => {
      let s = "";
      for (const c of u8) s += String.fromCharCode(c);
      return btoa(s);
    }, "b64");
    unb64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "unb64");
    hex = /* @__PURE__ */ __name((u8) => [...u8].map((x) => x.toString(16).padStart(2, "0")).join(""), "hex");
    __name(rndBytes, "rndBytes");
    __name(rndInt, "rndInt");
    __name(sha256hex, "sha256hex");
    __name(safeEq, "safeEq");
    num = /* @__PURE__ */ __name((v2, d, lo, hi) => {
      const n = parseInt(v2, 10);
      return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d;
    }, "num");
    cfg = /* @__PURE__ */ __name((env) => ({
      iter: num(env.PBKDF2_ITER, 1e5, 1e3, 1e5),
      // Workers Web Crypto caps PBKDF2 at 100000
      sessionTtl: num(env.SESSION_TTL_SECONDS, 86400, 5, 2592e3),
      maxFails: num(env.LOGIN_MAX_FAILS, 5, 1, 50),
      lockSec: num(env.LOGIN_LOCK_SECONDS, 900, 5, 86400)
    }), "cfg");
    __name(json, "json");
    err = /* @__PURE__ */ __name((m, s = 400, extra) => json({ error: m }, s, extra), "err");
    __name(body, "body");
    isHttps = /* @__PURE__ */ __name((url) => new URL(url).protocol === "https:", "isHttps");
    __name(kget, "kget");
    __name(kput, "kput");
    __name(getIndex, "getIndex");
    putIndex = /* @__PURE__ */ __name((env, i) => kput(env, INDEX_KEY, i), "putIndex");
    __name(vpnUsers, "vpnUsers");
    __name(vpnUsage, "vpnUsage");
    __name(pbkdf2, "pbkdf2");
    __name(hashPassword, "hashPassword");
    __name(verifyPassword, "verifyPassword");
    DUMMY = { alg: "PBKDF2-SHA256", iter: 1e5, salt: b64(new Uint8Array(16)), hash: "x" };
    LOWER = "abcdefghjkmnpqrstuvwxyz";
    UPPER = "ABCDEFGHJKMNPQRSTUVWXYZ";
    DIGIT = "23456789";
    SYM = "@#%*+=?-_";
    __name(genPassword, "genPassword");
    __name(checkNewPassword, "checkNewPassword");
    UN_CH = "abcdefghjkmnpqrstuvwxyz23456789";
    __name(genUsername, "genUsername");
    __name(genId, "genId");
    __name(loginUrl, "loginUrl");
    __name(createAccount, "createAccount");
    __name(cookieStr, "cookieStr");
    clearCookie = /* @__PURE__ */ __name((secure) => COOKIE + "=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0" + (secure ? "; Secure" : ""), "clearCookie");
    __name(getCookie, "getCookie");
    __name(startSession, "startSession");
    __name(loadSession, "loadSession");
    __name(sameOrigin, "sameOrigin");
    isJson = /* @__PURE__ */ __name((req) => (req.headers.get("content-type") || "").toLowerCase().includes("application/json"), "isJson");
    __name(throttleState, "throttleState");
    __name(bumpFail, "bumpFail");
    __name(vpnStatus, "vpnStatus");
    __name(vpnView, "vpnView");
    __name(handleAccountRoute, "handleAccountRoute");
    __name(page, "page");
  }
});

// core.js
import { connect as Wa } from "cloudflare:sockets";
function Yt(_0x539c7a) {
  let _0xb67bc7 = String(_0x539c7a || "").trim().toLowerCase();
  if (fr[_0xb67bc7]) {
    return _0xb67bc7;
  } else {
    return "";
  }
}
function Jt(_0x567e50) {
  let _0x107a03 = String(_0x567e50 || "").trim().toLowerCase();
  if (Zt[_0x107a03]) {
    return _0x107a03;
  } else {
    return "";
  }
}
function dt(_0x29a305) {
  let _0xa97eae = String(_0x29a305 || "").trim().toLowerCase();
  if (te[_0xa97eae]) {
    return _0xa97eae;
  } else {
    return "chrome";
  }
}
function _t(_0x1c371c) {
  let _0xd45317 = "";
  for (let _0x5888d9 = 0; _0x5888d9 < _0x1c371c.length; _0x5888d9++) {
    _0xd45317 += _0x1c371c[_0x5888d9].toString(16).padStart(2, "0");
  }
  return _0xd45317;
}
function br(_0x47998d) {
  let _0x2a537a = _t(_0x47998d);
  return _0x2a537a.slice(0, 8) + "-" + _0x2a537a.slice(8, 12) + "-" + _0x2a537a.slice(12, 16) + "-" + _0x2a537a.slice(16, 20) + "-" + _0x2a537a.slice(20, 32);
}
function vr(_0x1fc247, _0x65ca18) {
  let _0x338e6a = new Uint8Array(_0x1fc247.length + _0x65ca18.length);
  _0x338e6a.set(_0x1fc247, 0);
  _0x338e6a.set(_0x65ca18, _0x1fc247.length);
  return _0x338e6a;
}
function pt(_0x497186) {
  let _0x8416d2 = new Uint8Array(_0x497186 || 16);
  crypto.getRandomValues(_0x8416d2);
  return _t(_0x8416d2);
}
function g(_0x38e9fd, _0x42ed53, _0x1a2064) {
  let _0x37aa66 = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  if (_0x1a2064) {
    Object.assign(_0x37aa66, _0x1a2064);
  }
  return new Response(JSON.stringify(_0x38e9fd), {
    status: _0x42ed53 || 200,
    headers: _0x37aa66
  });
}
function ve(_0x32789e) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(_0x32789e);
}
function mr(_0x38c21f) {
  for (_0x38c21f = _0x38c21f.replace(/-/g, "+").replace(/_/g, "/"); _0x38c21f.length % 4; ) {
    _0x38c21f += "=";
  }
  let _0x43e360 = atob(_0x38c21f);
  let _0x23c1a7 = new Uint8Array(_0x43e360.length);
  for (let _0x15ba0c = 0; _0x15ba0c < _0x43e360.length; _0x15ba0c++) {
    _0x23c1a7[_0x15ba0c] = _0x43e360.charCodeAt(_0x15ba0c);
  }
  return _0x23c1a7;
}
function xr(_0x424264) {
  let _0x29ea26 = {};
  (_0x424264 || "").split(";").forEach(function(_0xbc8245) {
    let _0x736008 = _0xbc8245.indexOf("=");
    if (_0x736008 > -1) {
      _0x29ea26[_0xbc8245.slice(0, _0x736008).trim()] = _0xbc8245.slice(_0x736008 + 1).trim();
    }
  });
  return _0x29ea26;
}
function me(_0x59ffa4) {
  if (!_0x59ffa4) {
    return {
      h: "",
      p: null
    };
  }
  if (_0x59ffa4.indexOf("::") > -1) {
    return {
      h: _0x59ffa4,
      p: null
    };
  }
  let _0x581198 = _0x59ffa4.lastIndexOf(":");
  if (_0x581198 > -1 && /^\d+$/.test(_0x59ffa4.slice(_0x581198 + 1))) {
    return {
      h: _0x59ffa4.slice(0, _0x581198),
      p: +_0x59ffa4.slice(_0x581198 + 1)
    };
  } else {
    return {
      h: _0x59ffa4,
      p: null
    };
  }
}
function Y(_0x34b34d) {
  return (_0x34b34d || "").trim().replace(/^https?:\/\//i, "").replace(/\/+.*$/, "");
}
async function F(_0x92d6d0) {
  try {
    return await _0x92d6d0.json();
  } catch {
    return {};
  }
}
function Nt(_0x495108) {
  return new Promise(function(_0x39a793) {
    setTimeout(_0x39a793, _0x495108);
  });
}
function xe(_0x351676) {
  _0x351676 = +_0x351676 || 0;
  let _0x3355df = ["B", "KB", "MB", "GB", "TB", "PB"];
  let _0x16df0d = 0;
  while (Math.abs(_0x351676) >= 1024 && _0x16df0d < _0x3355df.length - 1) {
    _0x351676 /= 1024;
    _0x16df0d++;
  }
  return (_0x16df0d === 0 ? _0x351676 : _0x351676.toFixed(2)) + " " + _0x3355df[_0x16df0d];
}
function Ot(_0x5e9d2b) {
  let _0x49d6c7 = (_0x5e9d2b || "").split(".");
  if (_0x49d6c7.length !== 4) {
    return null;
  }
  let _0x4f580b = 0;
  for (let _0x2b09f3 = 0; _0x2b09f3 < 4; _0x2b09f3++) {
    let _0x433921 = +_0x49d6c7[_0x2b09f3];
    if (!(_0x433921 >= 0) || !(_0x433921 <= 255)) {
      return null;
    }
    _0x4f580b = _0x4f580b * 256 + _0x433921;
  }
  return _0x4f580b >>> 0;
}
function ee(_0x49819d) {
  _0x49819d = (_0x49819d || "").toLowerCase();
  if (_0x49819d.includes("%")) {
    _0x49819d = _0x49819d.split("%")[0];
  }
  if (!_0x49819d.includes(":")) {
    return null;
  }
  let _0x5a69c1 = _0x49819d.includes("::");
  let _0x56e8cd = [];
  let _0xf5c37 = [];
  if (_0x5a69c1) {
    let _0x49a73f = _0x49819d.split("::");
    if (_0x49a73f.length > 2) {
      return null;
    }
    _0x56e8cd = _0x49a73f[0] ? _0x49a73f[0].split(":") : [];
    _0xf5c37 = _0x49a73f[1] ? _0x49a73f[1].split(":") : [];
  } else {
    _0x56e8cd = _0x49819d.split(":");
  }
  let _0x549bf4 = /* @__PURE__ */ __name(function(_0x4169a7) {
    if (_0x4169a7.length && _0x4169a7[_0x4169a7.length - 1].includes(".")) {
      let _0x28fa8e = Ot(_0x4169a7[_0x4169a7.length - 1]);
      if (_0x28fa8e === null) {
        return null;
      }
      _0x4169a7 = _0x4169a7.slice(0, -1);
      _0x4169a7.push((_0x28fa8e >>> 16 & 65535).toString(16), (_0x28fa8e & 65535).toString(16));
    }
    return _0x4169a7;
  }, "_0x549bf4");
  _0x56e8cd = _0x549bf4(_0x56e8cd);
  _0xf5c37 = _0x549bf4(_0xf5c37);
  if (_0x56e8cd === null || _0xf5c37 === null) {
    return null;
  }
  let _0x1a18f2;
  if (_0x5a69c1) {
    let _0x57cc71 = 8 - _0x56e8cd.length - _0xf5c37.length;
    if (_0x57cc71 < 1) {
      return null;
    }
    _0x1a18f2 = _0x56e8cd.concat(Array(_0x57cc71).fill("0"), _0xf5c37);
  } else {
    if (_0x56e8cd.length !== 8) {
      return null;
    }
    _0x1a18f2 = _0x56e8cd;
  }
  let _0x2e95df = 0x0n;
  for (let _0x585699 = 0; _0x585699 < _0x1a18f2.length; _0x585699++) {
    let _0x33dc93 = _0x1a18f2[_0x585699];
    if (!/^[0-9a-f]{1,4}$/.test(_0x33dc93)) {
      return null;
    }
    _0x2e95df = _0x2e95df << 0x10n | BigInt(parseInt(_0x33dc93, 16));
  }
  return _0x2e95df;
}
function re(_0x5b203d) {
  return yr.some(function(_0x1a8b3b) {
    return _0x5b203d >>> _0x1a8b3b[1] === _0x1a8b3b[0] >>> _0x1a8b3b[1];
  });
}
function ye(_0x5920a7) {
  if (_0x5920a7 >> 0x20n === 0xffffn) {
    return re(Number(_0x5920a7 & 0xffffffffn));
  } else {
    return wr.some(function(_0x11f01f) {
      return _0x5920a7 >> _0x11f01f[1] === _0x11f01f[0];
    });
  }
}
async function kr(_0xf46ba8) {
  let _0x553aef = Date.now();
  let _0x957e2 = Bt.get(_0xf46ba8);
  if (_0x957e2 && _0x957e2.exp > _0x553aef) {
    return _0x957e2.v;
  }
  let _0x29327d = false;
  try {
    for (let _0x264443 of ["A", "AAAA"]) {
      let _0x3ace2b = await fetch("https://1.1.1.1/dns-query?name=" + encodeURIComponent(_0xf46ba8) + "&type=" + _0x264443, {
        headers: {
          accept: "application/dns-json"
        },
        signal: AbortSignal.timeout(4e3)
      });
      if (!_0x3ace2b.ok) {
        continue;
      }
      let _0x1e6879 = ((await _0x3ace2b.json()).Answer || []).filter(function(_0x2198ba) {
        if (_0x264443 === "A") {
          return _0x2198ba.type === 1;
        } else {
          return _0x2198ba.type === 28;
        }
      }).map(function(_0xd91a80) {
        return _0xd91a80.data;
      });
      for (let _0xfd9bc4 of _0x1e6879) {
        if (_0x264443 === "A") {
          let _0x4de676 = Ot(_0xfd9bc4);
          if (_0x4de676 !== null && re(_0x4de676)) {
            _0x29327d = true;
            break;
          }
        } else {
          let _0x594ad2 = ee(_0xfd9bc4);
          if (_0x594ad2 !== null && ye(_0x594ad2)) {
            _0x29327d = true;
            break;
          }
        }
      }
      if (_0x29327d || _0x1e6879.length) {
        break;
      }
    }
  } catch {
    _0x29327d = false;
  }
  if (Bt.size > 500) {
    Bt.clear();
  }
  Bt.set(_0xf46ba8, {
    v: _0x29327d,
    exp: _0x553aef + 6e5
  });
  return _0x29327d;
}
function _r(_0x5a1853) {
  if (_0x5a1853.length < 24) {
    return {
      need: 24
    };
  }
  let _0x106e69 = 18 + _0x5a1853[17];
  if (_0x5a1853.length < _0x106e69 + 3) {
    return {
      need: _0x106e69 + 3
    };
  }
  let _0x5667da = _0x5a1853[_0x106e69];
  let _0x3fd0ed = _0x5a1853[_0x106e69 + 1] << 8 | _0x5a1853[_0x106e69 + 2];
  let _0x5f5d2b = _0x106e69 + 3;
  let _0x17c874 = _0x5a1853[_0x5f5d2b];
  let _0xb1314d;
  let _0x49f8a5;
  if (_0x17c874 === 1) {
    _0xb1314d = 4;
  } else if (_0x17c874 === 2) {
    if (_0x5a1853.length < _0x5f5d2b + 2) {
      return {
        need: _0x5f5d2b + 2
      };
    }
    _0xb1314d = _0x5a1853[_0x5f5d2b + 1];
  } else if (_0x17c874 === 3) {
    _0xb1314d = 16;
  } else {
    throw new Error("bad atyp");
  }
  let _0x11a929 = _0x5f5d2b + 1 + (_0x17c874 === 2 ? 1 : 0);
  let _0x4441b8 = _0x11a929 + _0xb1314d;
  if (_0x5a1853.length < _0x4441b8) {
    return {
      need: _0x4441b8
    };
  }
  if (_0x17c874 === 1) {
    _0x49f8a5 = Array.from(_0x5a1853.slice(_0x11a929, _0x11a929 + 4)).join(".");
  } else if (_0x17c874 === 2) {
    _0x49f8a5 = hr.decode(_0x5a1853.slice(_0x11a929, _0x11a929 + _0xb1314d));
  } else {
    let _0x439064 = [];
    for (let _0x533eb2 = 0; _0x533eb2 < 8; _0x533eb2++) {
      _0x439064.push((_0x5a1853[_0x11a929 + _0x533eb2 * 2] << 8 | _0x5a1853[_0x11a929 + _0x533eb2 * 2 + 1]).toString(16));
    }
    _0x49f8a5 = _0x439064.join(":");
  }
  return {
    uuid: br(_0x5a1853.slice(1, 17)),
    cmd: _0x5667da,
    port: _0x3fd0ed,
    address: _0x49f8a5,
    headerLen: _0x4441b8
  };
}
function Cr(_0x4e7975, _0x462c3f) {
  return new ReadableStream({
    start(_0x3989a7) {
      if (_0x462c3f && _0x462c3f.length) {
        _0x3989a7.enqueue(_0x462c3f);
      }
      _0x4e7975.addEventListener("message", function(_0x3802ba) {
        let _0x209a95 = _0x3802ba.data;
        try {
          _0x3989a7.enqueue(typeof _0x209a95 == "string" ? ft.encode(_0x209a95) : new Uint8Array(_0x209a95));
        } catch {
        }
      });
      _0x4e7975.addEventListener("close", function() {
        try {
          _0x3989a7.close();
        } catch {
        }
      });
      _0x4e7975.addEventListener("error", function() {
        try {
          _0x3989a7.error(new Error("ws error"));
        } catch {
        }
      });
    },
    cancel() {
      try {
        _0x4e7975.close();
      } catch {
      }
    }
  });
}
function we(_0x741e3e, _0x1a6eb5) {
  const _0x48eec0 = {
    hostname: _0x741e3e.h,
    port: _0x741e3e.p || _0x1a6eb5
  };
  let _0x3bd122 = Wa(_0x48eec0);
  return _0x3bd122.opened.then(function() {
    return _0x3bd122;
  }).catch(function(_0x317634) {
    try {
      _0x3bd122.close();
    } catch {
    }
    throw _0x317634;
  });
}
function ke(_0x2a9b9e, _0x406770) {
  return new Promise(function(_0x271d76, _0x288b65) {
    let _0xf44dde = _0x2a9b9e.length;
    let _0x51f03e = false;
    let _0x2dbf30 = [];
    if (!_0xf44dde) {
      _0x288b65(new Error("no candidates"));
      return;
    }
    _0x2a9b9e.forEach(function(_0x504dc1) {
      we(_0x504dc1, _0x406770).then(function(_0x2142b3) {
        if (_0x51f03e) {
          try {
            _0x2142b3.close();
          } catch {
          }
          return;
        }
        _0x51f03e = true;
        _0x271d76(_0x2142b3);
      }).catch(function(_0x36aa3a) {
        _0x2dbf30.push(_0x504dc1.h + "(" + (_0x36aa3a && _0x36aa3a.message || _0x36aa3a) + ")");
        if (--_0xf44dde === 0 && !_0x51f03e) {
          _0x51f03e = true;
          _0x288b65(new Error("connect failed: " + _0x2dbf30.join(" | ")));
        }
      });
    });
  });
}
async function Sr(_0x34cb43, _0x5680f7, _0x524c85, _0x15e5ae) {
  let _0x22718e = false;
  let _0xeb02ec = Ot(_0x34cb43);
  if (_0xeb02ec !== null) {
    _0x22718e = re(_0xeb02ec);
  } else if (_0x34cb43.indexOf(":") > -1) {
    let _0x39ebb2 = ee(_0x34cb43);
    _0x22718e = _0x39ebb2 !== null && ye(_0x39ebb2);
  } else {
    _0x22718e = await kr(_0x34cb43);
  }
  let _0x114b6b = [];
  for (let _0x231027 of _0x524c85.proxyips) {
    let _0xc434bb = me(_0x231027);
    if (_0xc434bb.h) {
      _0x114b6b.push(_0xc434bb);
    }
  }
  const _0x5d29b4 = {
    h: _0x34cb43,
    p: null
  };
  let _0x222d6e = _0x5d29b4;
  try {
    if (_0x22718e) {
      let _0x43ec6b = _0x114b6b.concat([_0x222d6e]);
      let _0x5da2fa = await ke(_0x43ec6b, _0x5680f7);
      _0x15e5ae("connect " + _0x34cb43 + ":" + _0x5680f7 + " via raced candidates (" + _0x43ec6b.length + ")");
      return _0x5da2fa;
    }
    try {
      return await we(_0x222d6e, _0x5680f7);
    } catch (_0x2cdb1b) {
      if (!_0x114b6b.length) {
        throw _0x2cdb1b;
      }
      let _0x3dc8c9 = await ke(_0x114b6b, _0x5680f7);
      _0x15e5ae("connect " + _0x34cb43 + ":" + _0x5680f7 + " via proxyIP race (" + _0x114b6b.length + ") after direct fail");
      return _0x3dc8c9;
    }
  } catch (_0x2d4680) {
    throw new Error("connect to " + _0x34cb43 + ":" + _0x5680f7 + " \u2014 " + (_0x2d4680 && _0x2d4680.message || _0x2d4680));
  }
}
function Mr(_0x1c479c) {
  let _0x574451 = "";
  for (let _0x187c10 = 0; _0x187c10 < _0x1c479c.length; _0x187c10++) {
    _0x574451 += String.fromCharCode(_0x1c479c[_0x187c10]);
  }
  return btoa(_0x574451).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function Tr(_0x2a668d, _0x454c2a, _0x69df65, _0x3cbc51) {
  _0x2a668d.send(new Uint8Array([0, 0]));
  if (_0x3cbc51) {
    _0x3cbc51(0, 2);
  }
  let _0x21abce = _0x69df65 && _0x69df65.length ? _0x69df65 : null;
  try {
    while (true) {
      let _0x516e1c = _0x21abce;
      _0x21abce = null;
      if (!_0x516e1c) {
        let _0x1393f5 = await _0x454c2a.read();
        if (_0x1393f5.done) {
          break;
        }
        _0x516e1c = _0x1393f5.value;
      }
      if (!_0x516e1c || !_0x516e1c.length) {
        continue;
      }
      if (_0x3cbc51) {
        _0x3cbc51(_0x516e1c.length, 0);
      }
      let _0x41c3a1 = null;
      try {
        let _0x160bad = await fetch("https://1.1.1.1/dns-query", {
          method: "POST",
          headers: {
            "content-type": "application/dns-message",
            accept: "application/dns-message"
          },
          body: _0x516e1c,
          signal: AbortSignal.timeout(8e3)
        });
        if (_0x160bad.ok) {
          _0x41c3a1 = new Uint8Array(await _0x160bad.arrayBuffer());
        }
      } catch {
      }
      if (!_0x41c3a1 || !_0x41c3a1.length) {
        try {
          let _0x247125 = await fetch("https://8.8.8.8/resolve?dns=" + Mr(_0x516e1c), {
            headers: {
              accept: "application/dns-message"
            },
            signal: AbortSignal.timeout(8e3)
          });
          if (_0x247125.ok) {
            _0x41c3a1 = new Uint8Array(await _0x247125.arrayBuffer());
          }
        } catch {
        }
      }
      if (!_0x41c3a1 || !_0x41c3a1.length) {
        console.log("[master-yousef] dns resolve failed (both resolvers)");
        break;
      }
      _0x2a668d.send(new Uint8Array([_0x41c3a1.length >> 8 & 255, _0x41c3a1.length & 255]));
      _0x2a668d.send(_0x41c3a1);
      if (_0x3cbc51) {
        _0x3cbc51(0, _0x41c3a1.length + 2);
      }
    }
  } catch (_0x449244) {
    console.log("[master-yousef] dns err " + (_0x449244 && _0x449244.message || _0x449244));
  }
  try {
    _0x2a668d.close();
  } catch {
  }
}
function Br(_0x353027, _0x508a38) {
  if (!_0x508a38 || _0x508a38 <= 0) {
    return async function() {
    };
  }
  let _0x3f1006 = _0x508a38 * 125e3;
  if (Lt.size > 2e3) {
    Lt.clear();
  }
  let _0x4c62a5 = Lt.get(_0x353027);
  if (!_0x4c62a5) {
    _0x4c62a5 = {
      next: Date.now() - Vt
    };
    Lt.set(_0x353027, _0x4c62a5);
  }
  return async function(_0x3ad0fa) {
    if (!_0x3ad0fa) {
      return;
    }
    let _0x597a48 = Date.now();
    if (_0x4c62a5.next < _0x597a48 - Vt) {
      _0x4c62a5.next = _0x597a48 - Vt;
    }
    _0x4c62a5.next += _0x3ad0fa / _0x3f1006 * 1e3;
    let _0x2f8b10 = _0x4c62a5.next - Date.now();
    if (_0x2f8b10 > 0) {
      await Nt(_0x2f8b10);
    }
  };
}
function qt(_0x44179b, _0x1be89d, _0x22df8f) {
  let _0x499b85 = Q.get(_0x44179b);
  if (!_0x499b85) {
    _0x499b85 = {
      up: 0,
      down: 0
    };
    Q.set(_0x44179b, _0x499b85);
  }
  _0x499b85.up += _0x1be89d;
  _0x499b85.down += _0x22df8f;
}
function Ut(_0x561013) {
  return "usage_" + _0x561013;
}
function jr(_0x1c5d6a) {
  let _0x2f2031 = Q.get(_0x1c5d6a);
  const _0x4061c6 = {
    up: _0x2f2031 && _0x2f2031.up || 0,
    down: _0x2f2031 && _0x2f2031.down || 0
  };
  return _0x4061c6;
}
function Ce(_0x3aca51) {
  Q.set(_0x3aca51, {
    up: 0,
    down: 0
  });
  Ct.delete(_0x3aca51);
  jt.delete(_0x3aca51);
}
async function nt(_0x30582b, _0x39d326, _0x4aa326) {
  let _0x194917 = jr(_0x39d326);
  const _0x20931e = {
    up: _0x194917.up,
    down: _0x194917.down
  };
  if (!_0x30582b.KV) {
    return _0x20931e;
  }
  let _0x20ce95 = Date.now();
  let _0x1833b2 = Ct.get(_0x39d326);
  if (!_0x4aa326 && _0x1833b2 && _0x20ce95 - _0x1833b2.t < zr) {
    return {
      up: _0x1833b2.v.up + _0x194917.up,
      down: _0x1833b2.v.down + _0x194917.down,
      f: _0x1833b2.v.f || 0
    };
  }
  try {
    E("r");
    let _0xe7374b = await _0x30582b.KV.get(Ut(_0x39d326), "json");
    let _0x37098d = {
      up: _0xe7374b && _0xe7374b.up || 0,
      down: _0xe7374b && _0xe7374b.down || 0,
      f: _0xe7374b && _0xe7374b.f || 0
    };
    const _0xf1e33d = {
      v: _0x37098d,
      t: _0x20ce95
    };
    Ct.set(_0x39d326, _0xf1e33d);
    return {
      up: _0x37098d.up + _0x194917.up,
      down: _0x37098d.down + _0x194917.down,
      f: _0x37098d.f
    };
  } catch {
    if (_0x1833b2) {
      return {
        up: _0x1833b2.v.up + _0x194917.up,
        down: _0x1833b2.v.down + _0x194917.down
      };
    } else {
      return {
        up: _0x194917.up,
        down: _0x194917.down
      };
    }
  }
}
function At(_0x231ee0, _0x369c7d, _0x20b1fe) {
  let _0x19ba4f = Q.get(_0x369c7d);
  if (!_0x19ba4f || !_0x19ba4f.up && !_0x19ba4f.down) {
    return Promise.resolve();
  }
  let _0xae013d = Date.now();
  let _0x5da606 = _0x19ba4f.up + _0x19ba4f.down > qr;
  let _0x5164f0 = _0x20b1fe ? Er : _0x5da606 ? Ar : Lr;
  if (_0xae013d - (jt.get(_0x369c7d) || 0) < _0x5164f0) {
    return Promise.resolve();
  }
  jt.set(_0x369c7d, _0xae013d);
  Q.set(_0x369c7d, {
    up: 0,
    down: 0
  });
  let _0x1ac31c = _0x19ba4f.up;
  let _0x26af70 = _0x19ba4f.down;
  if (!_0x231ee0.KV) {
    return Promise.resolve();
  }
  let _0x40b42a = (_e.get(_0x369c7d) || Promise.resolve()).then(async function() {
    for (let _0x877e75 = 0; _0x877e75 < 3; _0x877e75++) {
      try {
        let _0xfe4b61 = await nt(_0x231ee0, _0x369c7d, true);
        if (_0xfe4b61.f && Date.now() - _0xfe4b61.f < Pr) {
          let _0x384a90 = Q.get(_0x369c7d) || {
            up: 0,
            down: 0
          };
          _0x384a90.up += _0x1ac31c;
          _0x384a90.down += _0x26af70;
          Q.set(_0x369c7d, _0x384a90);
          Ct.set(_0x369c7d, {
            v: {
              up: _0xfe4b61.up,
              down: _0xfe4b61.down,
              f: _0xfe4b61.f
            },
            t: Date.now()
          });
          return;
        }
        let _0x326d1f = {
          up: _0xfe4b61.up + _0x1ac31c,
          down: _0xfe4b61.down + _0x26af70,
          f: Date.now()
        };
        await ie(_0x231ee0, Ut(_0x369c7d), JSON.stringify(_0x326d1f), 2);
        Ct.set(_0x369c7d, {
          v: {
            up: _0x326d1f.up,
            down: _0x326d1f.down,
            f: _0x326d1f.f
          },
          t: Date.now()
        });
        return;
      } catch (_0x5b6cae) {
        if (_0x877e75 === 2) {
          let _0x490e92 = Q.get(_0x369c7d) || {
            up: 0,
            down: 0
          };
          _0x490e92.up += _0x1ac31c;
          _0x490e92.down += _0x26af70;
          Q.set(_0x369c7d, _0x490e92);
          jt.set(_0x369c7d, 0);
          console.log("[master-yousef] usage flush err " + (_0x5b6cae && _0x5b6cae.message || _0x5b6cae));
        } else {
          await Nt((_0x877e75 + 1) * 400);
        }
      }
    }
  });
  _e.set(_0x369c7d, _0x40b42a);
  return _0x40b42a;
}
function ne(_0x1390da) {
  let _0x5d11d4 = String(_0x1390da && _0x1390da.message || _0x1390da || "");
  return _0x5d11d4.indexOf("10048") >= 0 || /usage limit/i.test(_0x5d11d4) || /limit exceeded/i.test(_0x5d11d4);
}
function R(_0x1578dd) {
  if (ne(_0x1578dd)) {
    ae = Date.now();
    it = Math.max(it, Date.now() + 12e4);
  }
}
async function st(_0x4e45d3, _0x2affdd, _0x41e1ec) {
  if (Date.now() < it) {
    return {
      ok: false,
      err: "10048 KV daily usage limit exceeded (cached)"
    };
  }
  E("r");
  let _0x65a48b = _0x41e1ec || 2;
  for (let _0x24c4b4 = 0; _0x24c4b4 < _0x65a48b; _0x24c4b4++) {
    try {
      return {
        ok: true,
        v: await _0x4e45d3.KV.get(_0x2affdd, "json")
      };
    } catch (_0x233ca7) {
      if (ne(_0x233ca7)) {
        it = Date.now() + 12e4;
        return {
          ok: false,
          err: _0x233ca7 && _0x233ca7.message || String(_0x233ca7)
        };
      }
      if (_0x24c4b4 === _0x65a48b - 1) {
        return {
          ok: false,
          err: _0x233ca7 && _0x233ca7.message || String(_0x233ca7)
        };
      }
      await Nt(300);
    }
  }
}
async function ie(_0x4095ed, _0x25fd2b, _0x4858da, _0x3ae851) {
  if (Date.now() < it) {
    throw new Error("10048 KV daily usage limit exceeded (cached)");
  }
  E("w");
  let _0x4d5c7d = _0x3ae851 || 4;
  let _0x437a9e;
  for (let _0x2289af = 0; _0x2289af < _0x4d5c7d; _0x2289af++) {
    try {
      await _0x4095ed.KV.put(_0x25fd2b, _0x4858da);
      it = 0;
      ae = 0;
      return true;
    } catch (_0x585d50) {
      _0x437a9e = _0x585d50;
      if (ne(_0x585d50)) {
        ae = Date.now();
        it = Date.now() + 12e4;
        throw _0x437a9e;
      }
      if (_0x2289af < _0x4d5c7d - 1) {
        await Nt((_0x2289af + 1) * 350);
      }
    }
  }
  throw _0x437a9e;
}
function J(_0x428057) {
  let _0x1bb21a = String(_0x428057 && _0x428057.message || _0x428057 || "");
  if (_0x1bb21a.indexOf("10048") >= 0 || /usage limit/i.test(_0x1bb21a) || /limit exceeded/i.test(_0x1bb21a)) {
    return "\u0633\u0647\u0645\u06CC\u0647 \u0646\u0648\u0634\u062A\u0646 KV \u0627\u0645\u0631\u0648\u0632 \u0648\u0627\u0642\u0639\u0627\u064B \u062A\u0645\u0627\u0645 \u0634\u062F\u0647 (\u06F1\u066C\u06F0\u06F0\u06F0 \u0646\u0648\u0634\u062A\u0646/\u0631\u0648\u0632 \u2014 \u067E\u0644\u0646 \u0631\u0627\u06CC\u06AF\u0627\u0646\u061B \u0634\u0645\u0627\u0631\u0634 \u062F\u0642\u06CC\u0642 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631). \u0628\u0639\u062F \u0627\u0632 \u0631\u06CC\u0633\u062A \u06F0\u06F0:\u06F0\u06F0 UTC (\u06F0\u06F3:\u06F3\u06F0 \u0628\u0627\u0645\u062F\u0627\u062F \u0628\u0647 \u0648\u0642\u062A \u062A\u0647\u0631\u0627\u0646) \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u06CC\u062F \u2014 \u062A\u0627 \u0622\u0646 \u0645\u0648\u0642\u0639 \u062E\u0648\u0627\u0646\u062F\u0646\u060C \u0627\u0634\u062A\u0631\u0627\u06A9 \u0648 \u062A\u0627\u0646\u0644 \u0633\u0627\u0644\u0645 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F";
  } else if (_0x1bb21a.indexOf("KV_NOT_BOUND") >= 0) {
    return "\u0641\u0636\u0627\u06CC KV \u0645\u062A\u0635\u0644 \u0646\u06CC\u0633\u062A";
  } else {
    return "\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u0646\u0627\u0645\u0648\u0641\u0642: " + _0x1bb21a.slice(0, 90);
  }
}
function Rr(_0x35ad92, _0x2f9dff, _0xa2438a) {
  let _0x2ea6da = "https://api.cloudflare.com/client/v4/accounts/" + _0x35ad92 + "/storage/kv/namespaces/" + _0xa2438a;
  let _0x4be7b1 = {
    authorization: "Bearer " + _0x2f9dff
  };
  function _0x489e82(_0x2f9053, _0x1f635a) {
    let _0x37a30f = new Error("kvrest " + _0x1f635a + " " + _0x2f9053);
    _0x37a30f.status = _0x2f9053;
    throw _0x37a30f;
  }
  __name(_0x489e82, "_0x489e82");
  return {
    async get(_0x4be195, _0x47cf03) {
      const _0xf3a8fb = {
        headers: _0x4be7b1
      };
      let _0x4f4272 = await fetch(_0x2ea6da + "/values/" + encodeURIComponent(_0x4be195), _0xf3a8fb);
      if (_0x4f4272.status === 404) {
        return null;
      }
      if (!_0x4f4272.ok) {
        _0x489e82(_0x4f4272.status, "get");
      }
      let _0xbb422c = await _0x4f4272.text();
      if (_0x47cf03 === "json") {
        try {
          return JSON.parse(_0xbb422c);
        } catch {
          return null;
        }
      }
      return _0xbb422c;
    },
    async put(_0x362849, _0x4c9c0b) {
      let _0x4683cb = await fetch(_0x2ea6da + "/values/" + encodeURIComponent(_0x362849), {
        method: "PUT",
        headers: Object.assign({
          "content-type": "text/plain"
        }, _0x4be7b1),
        body: String(_0x4c9c0b)
      });
      if (!_0x4683cb.ok) {
        _0x489e82(_0x4683cb.status, "put");
      }
    },
    async delete(_0x2905bf) {
      let _0x2ac5ed = await fetch(_0x2ea6da + "/values/" + encodeURIComponent(_0x2905bf), {
        method: "DELETE",
        headers: _0x4be7b1
      });
      if (!_0x2ac5ed.ok && _0x2ac5ed.status !== 404) {
        _0x489e82(_0x2ac5ed.status, "delete");
      }
    },
    async list(_0x18f198) {
      let _0x41d62a = [];
      let _0x372d60 = _0x18f198 || {};
      if (_0x372d60.limit) {
        _0x41d62a.push("limit=" + _0x372d60.limit);
      }
      if (_0x372d60.cursor) {
        _0x41d62a.push("cursor=" + encodeURIComponent(_0x372d60.cursor));
      }
      if (_0x372d60.prefix) {
        _0x41d62a.push("prefix=" + encodeURIComponent(_0x372d60.prefix));
      }
      const _0x306a19 = {
        headers: _0x4be7b1
      };
      let _0xadb056 = await fetch(_0x2ea6da + "/keys" + (_0x41d62a.length ? "?" + _0x41d62a.join("&") : ""), _0x306a19);
      if (!_0xadb056.ok) {
        _0x489e82(_0xadb056.status, "list");
      }
      let _0x57ddd4 = await _0xadb056.json();
      let _0x580676 = _0x57ddd4 && _0x57ddd4.result_info || {};
      return {
        keys: (_0x57ddd4 && _0x57ddd4.result || []).map(function(_0x4bec46) {
          const _0xed44d8 = {
            name: _0x4bec46.name
          };
          return _0xed44d8;
        }),
        list_complete: !!_0x580676.list_complete,
        cursor: _0x580676.cursor || ""
      };
    }
  };
}
function Dr(_0x453fb9) {
  if (_0x453fb9.KV) {
    return _0x453fb9;
  }
  let _0x504790 = _0x453fb9.REST_KV_TOKEN;
  let _0xecba0 = _0x453fb9.REST_KV_ACC;
  let _0x1bbd3a = _0x453fb9.REST_KV_NS;
  if (_0x504790 && _0xecba0 && _0x1bbd3a) {
    try {
      _0x453fb9.KV = Rr(_0xecba0, _0x504790, _0x1bbd3a);
    } catch {
    }
  }
  return _0x453fb9;
}
function Hr() {
  L.req++;
}
function E(_0x4b1740) {
  if (_0x4b1740 === "r") {
    L.reads++;
  } else if (_0x4b1740 === "w") {
    L.writes++;
  } else {
    L.dels++;
  }
}
function St(_0x282615) {
  return new Date(_0x282615 || Date.now()).toISOString().slice(0, 10);
}
function Gr(_0x1cc695) {
  let _0x4a7bf9 = _0x1cc695 || Date.now();
  return Math.max(0, Date.parse(St(_0x4a7bf9) + "T00:00:00.000Z") + 864e5 - _0x4a7bf9);
}
async function Vr(_0x48f662) {
  let _0xd80288 = _0x48f662.CF_STATS_TOKEN;
  let _0xbf4aa7 = _0x48f662.CF_ACCOUNT_ID;
  let _0x495e29 = Date.now();
  if (!_0xd80288 || !_0xbf4aa7) {
    return null;
  }
  if (Et && _0x495e29 - Ja < 9e4) {
    return Et;
  }
  if (_0x495e29 - tn < 6e4) {
    return null;
  }
  let _0x59e48a = St(_0x495e29) + "T00:00:00Z";
  let _0x19dff7 = St(_0x495e29 - 5184e5) + "T00:00:00Z";
  let _0x344579 = 'query { viewer { accounts(filter: {accountTag: "' + _0xbf4aa7 + '"}) { req: workersInvocationsAdaptive(limit: 48, filter: {datetime_geq: "' + _0x59e48a + '"}) { sum { requests } dimensions { datetimeHour } } kv: kvOperationsAdaptiveGroups(limit: 10, filter: {datetime_geq: "' + _0x59e48a + '"}) { sum { requests } dimensions { actionType } } hist: workersInvocationsAdaptive(limit: 200, filter: {datetime_geq: "' + _0x19dff7 + '"}) { sum { requests } dimensions { datetimeHour } } } } }';
  let _0x10a97e = new AbortController();
  let _0x254f7a = setTimeout(function() {
    try {
      _0x10a97e.abort();
    } catch {
    }
  }, 8e3);
  try {
    const _0x1813fa = {
      query: _0x344579
    };
    let _0x5ce995 = await fetch("https://api.cloudflare.com/client/v4/graphql", {
      method: "POST",
      headers: {
        authorization: "Bearer " + _0xd80288,
        "content-type": "application/json"
      },
      body: JSON.stringify(_0x1813fa),
      signal: _0x10a97e.signal
    });
    let _0x127093 = await _0x5ce995.json();
    if (!_0x5ce995.ok || !_0x127093 || !_0x127093.data || _0x127093.errors) {
      throw new Error("graphql bad response");
    }
    let _0x282425 = _0x127093.data.viewer.accounts && _0x127093.data.viewer.accounts[0];
    if (!_0x282425) {
      throw new Error("graphql empty account");
    }
    let _0x3c23d6 = 0;
    let _0x245b5d = 0;
    let _0x8c7927 = 0;
    let _0x2b45ea = 0;
    for (let _0x4096e9 of _0x282425.req || []) {
      _0x3c23d6 += _0x4096e9.sum && _0x4096e9.sum.requests || 0;
    }
    for (let _0x25f2b6 of _0x282425.kv || []) {
      let _0x30f48d = _0x25f2b6.sum && _0x25f2b6.sum.requests || 0;
      let _0x3919ce = _0x25f2b6.dimensions && _0x25f2b6.dimensions.actionType;
      if (_0x3919ce === "write") {
        _0x8c7927 += _0x30f48d;
      } else if (_0x3919ce === "read") {
        _0x245b5d += _0x30f48d;
      } else {
        _0x2b45ea += _0x30f48d;
      }
    }
    let _0x46d50e = {};
    for (let _0x561a45 of _0x282425.hist || []) {
      let _0x44b85d = _0x561a45.dimensions && _0x561a45.dimensions.datetimeHour;
      if (!_0x44b85d) {
        continue;
      }
      let _0xcb74b2 = String(_0x44b85d).slice(0, 10);
      _0x46d50e[_0xcb74b2] = (_0x46d50e[_0xcb74b2] || 0) + (_0x561a45.sum && _0x561a45.sum.requests || 0);
    }
    let _0x33aac8 = Object.keys(_0x46d50e).sort().slice(-7).map(function(_0x230625) {
      const _0x1055fb = {
        d: _0x230625,
        req: _0x46d50e[_0x230625]
      };
      return _0x1055fb;
    });
    const _0x3c93d2 = {
      req: _0x3c23d6,
      reads: _0x245b5d,
      writes: _0x8c7927,
      dels: _0x2b45ea,
      hist: _0x33aac8
    };
    Et = _0x3c93d2;
    Ja = _0x495e29;
    return Et;
  } catch {
    tn = _0x495e29;
    return null;
  } finally {
    clearTimeout(_0x254f7a);
  }
}
async function Kr(_0x190172) {
  let _0x2d42a3 = 0;
  let _0x31f643 = 0;
  let _0x5e9bb2 = 0;
  try {
    let _0xf38cd0;
    for (let _0x379e4e = 0; _0x379e4e < 5; _0x379e4e++) {
      const _0x48bb42 = {
        cursor: _0xf38cd0,
        limit: 500
      };
      let _0x2ae588 = await _0x190172.KV.list(_0x48bb42);
      _0x5e9bb2++;
      _0x31f643 += (_0x2ae588.keys || []).length;
      for (let _0x28c8a6 of _0x2ae588.keys || []) {
        try {
          let _0x5381ee = await _0x190172.KV.get(_0x28c8a6.name);
          _0x5e9bb2++;
          if (_0x5381ee) {
            _0x2d42a3 += _0x5381ee.length;
          }
        } catch {
        }
      }
      if (_0x2ae588.list_complete || !_0x2ae588.cursor) {
        break;
      }
      _0xf38cd0 = _0x2ae588.cursor;
    }
  } catch {
    Te(_0x5e9bb2);
    return null;
  }
  Te(_0x5e9bb2);
  return {
    bytes: _0x2d42a3,
    keys: _0x31f643,
    at: Date.now()
  };
}
function Te(_0x1f193c) {
  L.reads += _0x1f193c;
}
async function Fr(_0x4cc493) {
  if (!_0x4cc493.KV) {
    L.req = 0;
    L.reads = 0;
    L.writes = 0;
    L.dels = 0;
    return;
  }
  let _0x2950bf = St();
  E("r");
  let _0x3b0eec = null;
  try {
    _0x3b0eec = await _0x4cc493.KV.get(wt, "json");
  } catch {
  }
  const _0x9c5119 = {
    v: 1,
    d: _0x2950bf,
    req: 0,
    reads: 0,
    writes: 0,
    dels: 0,
    hist: []
  };
  if (!_0x3b0eec || typeof _0x3b0eec != "object" || Array.isArray(_0x3b0eec)) {
    _0x3b0eec = _0x9c5119;
  }
  if (_0x3b0eec.d !== _0x2950bf) {
    let _0x5e85b3 = Array.isArray(_0x3b0eec.hist) ? _0x3b0eec.hist.slice() : [];
    for ((_0x3b0eec.req || 0) > 0 && _0x5e85b3.push({
      d: _0x3b0eec.d,
      req: _0x3b0eec.req || 0
    }); _0x5e85b3.length > 7; ) {
      _0x5e85b3.shift();
    }
    _0x3b0eec.d = _0x2950bf;
    _0x3b0eec.req = 0;
    _0x3b0eec.reads = 0;
    _0x3b0eec.writes = 0;
    _0x3b0eec.dels = 0;
    _0x3b0eec.hist = _0x5e85b3;
  }
  _0x3b0eec.req = (_0x3b0eec.req || 0) + L.req;
  _0x3b0eec.reads = (_0x3b0eec.reads || 0) + L.reads;
  _0x3b0eec.writes = (_0x3b0eec.writes || 0) + L.writes;
  _0x3b0eec.dels = (_0x3b0eec.dels || 0) + L.dels;
  L.req = 0;
  L.reads = 0;
  L.writes = 0;
  L.dels = 0;
  Me = Date.now();
  if (!((_0x3b0eec.writes || 0) >= 850)) {
    try {
      await _0x4cc493.KV.put(wt, JSON.stringify(_0x3b0eec));
      E("w");
    } catch (_0x100a87) {
      R(_0x100a87);
    }
  }
}
function Be(_0x4edc68, _0x1ac374, _0x4b1e55) {
  if (_0x4edc68.CF_STATS_TOKEN && _0x4edc68.CF_ACCOUNT_ID) {
    return;
  }
  let _0x52425e = L.req + L.reads + L.writes + L.dels;
  if (!_0x52425e || ue || !_0x4edc68.KV) {
    return;
  }
  let _0x37c750 = Date.now();
  if (_0x52425e < 50 && _0x37c750 - Me < (_0x4b1e55 || 48e4)) {
    return;
  }
  ue = true;
  let _0x4c11a3 = Fr(_0x4edc68).catch(function() {
  }).then(function() {
    ue = false;
  });
  try {
    _0x1ac374.waitUntil(_0x4c11a3);
  } catch {
    ue = false;
  }
}
async function $r(_0x563bc7) {
  let _0x5aed57 = Date.now();
  if (dr && _0x5aed57 - Za < 15e3) {
    return dr;
  }
  let _0xad1bf0 = St();
  let _0xa2da7 = null;
  if (_0x563bc7.KV) {
    E("r");
    try {
      _0xa2da7 = await _0x563bc7.KV.get(wt, "json");
    } catch {
    }
  }
  const _0xa83b3d = {
    v: 1,
    d: _0xad1bf0,
    req: 0,
    reads: 0,
    writes: 0,
    dels: 0,
    hist: []
  };
  if (!_0xa2da7 || typeof _0xa2da7 != "object" || Array.isArray(_0xa2da7)) {
    _0xa2da7 = _0xa83b3d;
  }
  let _0x5c87a3 = false;
  if (_0xa2da7.d !== _0xad1bf0) {
    _0x5c87a3 = true;
    _0xa2da7 = {
      v: 1,
      d: _0xad1bf0,
      req: 0,
      reads: 0,
      writes: 0,
      dels: 0,
      hist: Array.isArray(_0xa2da7.hist) ? _0xa2da7.hist : []
    };
  }
  const _0xec65ba = {
    bytes: _0xa2da7.kvBytes || 0,
    keys: _0xa2da7.kvKeys || 0,
    at: _0xa2da7.kvScanAt || 0
  };
  let _0x405965 = _0xec65ba;
  if (_0x563bc7.KV && (!_0x563bc7.CF_STATS_TOKEN || !_0x563bc7.CF_ACCOUNT_ID) && _0x5aed57 - (_0xa2da7.kvScanAt || 0) > 6e5 && !pr) {
    pr = true;
    let _0x346677 = await Kr(_0x563bc7);
    pr = false;
    if (_0x346677) {
      _0x405965.bytes = _0x346677.bytes;
      _0x405965.keys = _0x346677.keys;
      _0x405965.at = _0x346677.at;
      try {
        E("r");
        let _0x4f7e89 = await _0x563bc7.KV.get(wt, "json");
        let _0xbc0217 = _0x4f7e89 && typeof _0x4f7e89 == "object" && !Array.isArray(_0x4f7e89) ? _0x4f7e89 : Object.assign({}, _0xa2da7);
        _0xbc0217.kvBytes = _0x346677.bytes;
        _0xbc0217.kvKeys = _0x346677.keys;
        _0xbc0217.kvScanAt = _0x346677.at;
        if (Date.now() - ae > 6e5) {
          await _0x563bc7.KV.put(wt, JSON.stringify(_0xbc0217));
          E("w");
        }
      } catch (_0x21ba81) {
        R(_0x21ba81);
      }
    }
  }
  const _0x5709f3 = {
    bytes: _0x405965.bytes,
    keys: _0x405965.keys,
    limit: Nr,
    scanAt: _0x405965.at
  };
  let _0x222f47 = {
    date: _0xad1bf0,
    requests: {
      used: (_0xa2da7.req || 0) + L.req,
      limit: Ir
    },
    kv: _0x5709f3,
    ops: {
      reads: (_0xa2da7.reads || 0) + L.reads,
      writes: (_0xa2da7.writes || 0) + L.writes,
      dels: (_0xa2da7.dels || 0) + L.dels,
      readLimit: Or,
      writeLimit: Se,
      delLimit: Ur
    },
    resetInMs: Gr(_0x5aed57),
    history: Array.isArray(_0xa2da7.hist) ? _0xa2da7.hist.slice(-7) : [],
    rollover: _0x5c87a3,
    version: N,
    live: !!_0x563bc7.KV
  };
  let _0x199d4d = await Vr(_0x563bc7);
  if (_0x199d4d) {
    _0x222f47.requests.used = _0x199d4d.req;
    _0x222f47.ops.reads = _0x199d4d.reads;
    _0x222f47.ops.writes = _0x199d4d.writes;
    _0x222f47.ops.dels = _0x199d4d.dels;
    if (_0x199d4d.hist && _0x199d4d.hist.length) {
      _0x222f47.history = _0x199d4d.hist;
    }
    _0x222f47.source = "cloudflare";
    _0x222f47.kvWriteDead = _0x199d4d.writes >= Se;
  } else {
    _0x222f47.source = "panel";
    _0x222f47.kvWriteDead = _0x5aed57 - ae < 18e5;
  }
  dr = _0x222f47;
  Za = _0x5aed57;
  return _0x222f47;
}
function Qr(_0x569c82) {
  let _0x425eee = xt.get(_0x569c82);
  return !!_0x425eee && !!(Date.now() - _0x425eee < Le);
}
function Xr(_0x549f52) {
  xt.set(_0x549f52, Date.now());
  if (xt.size > 400) {
    let _0x7ee9ce = Date.now() - Le;
    for (let [_0x1cf7de, _0x3d1ba2] of xt) {
      if (_0x3d1ba2 < _0x7ee9ce) {
        xt.delete(_0x1cf7de);
      }
    }
  }
}
function Wr(_0x1a8284) {
  ot.set(_0x1a8284, (ot.get(_0x1a8284) || 0) + 1);
}
function Yr(_0xeed4ee) {
  let _0x7e2c7d = (ot.get(_0xeed4ee) || 0) - 1;
  if (_0x7e2c7d <= 0) {
    ot.delete(_0xeed4ee);
  } else {
    ot.set(_0xeed4ee, _0x7e2c7d);
  }
}
function Zr(_0x997277) {
  return ot.get(_0x997277) || 0;
}
function Jr() {
  let _0x4926d9 = {};
  ot.forEach(function(_0x136931, _0x56adc4) {
    _0x4926d9[_0x56adc4] = _0x136931;
  });
  return _0x4926d9;
}
function oe(_0x933f87) {
  if (!_0x933f87) {
    return "";
  }
  let _0x5c0d4f = String(_0x933f87).slice(0, 45);
  if (_0x5c0d4f.indexOf(":") < 0) {
    return _0x5c0d4f;
  }
  let _0xfc052c = _0x5c0d4f.split("::");
  let _0x2413d8 = _0xfc052c[0] ? _0xfc052c[0].split(":") : [];
  let _0x1b900a = _0xfc052c.length > 1 && _0xfc052c[1] ? _0xfc052c[1].split(":") : [];
  let _0x389be8 = 8 - _0x2413d8.length - _0x1b900a.length;
  let _0x3eb8ef = _0x2413d8.concat(new Array(Math.max(0, _0x389be8)).fill("0"), _0x1b900a);
  if (_0x3eb8ef.length === 8) {
    let _0x356c27 = _0x3eb8ef.slice(0, 4).join(":");
    if (_0x356c27) {
      return "v6:" + _0x356c27;
    }
  }
  return "v6:" + _0x5c0d4f;
}
function Ae(_0x459295, _0x178b10) {
  let _0x3ee574 = oe(_0x178b10);
  if (!_0x3ee574) {
    return;
  }
  let _0x1de89c = gt.get(_0x459295);
  if (!_0x1de89c) {
    _0x1de89c = /* @__PURE__ */ new Map();
    gt.set(_0x459295, _0x1de89c);
  }
  if (!_0x1de89c.has(_0x3ee574) && _0x1de89c.size >= 64) {
    let _0x21856f = null;
    let _0x26fe4f = Infinity;
    for (let [_0x3871fe, _0x1922da] of _0x1de89c) {
      if (_0x1922da < _0x26fe4f) {
        _0x26fe4f = _0x1922da;
        _0x21856f = _0x3871fe;
      }
    }
    if (_0x21856f) {
      _0x1de89c.delete(_0x21856f);
    }
  }
  _0x1de89c.set(_0x3ee574, Date.now());
}
function ta(_0x91864a) {
  let _0x390b16 = gt.get(_0x91864a);
  if (!_0x390b16) {
    return 0;
  }
  let _0x5e2aad = Date.now();
  let _0x255bad = 0;
  for (let _0x367f8e of _0x390b16.values()) {
    if (_0x5e2aad - _0x367f8e <= qe) {
      _0x255bad++;
    }
  }
  return _0x255bad;
}
function ea(_0x219d64, _0x34f210) {
  let _0x5b549c = oe(_0x34f210);
  let _0x6ce235 = _0x5b549c && gt.get(_0x219d64);
  return !!_0x6ce235 && !!_0x6ce235.has(_0x5b549c);
}
function ht(_0x1c4fb5) {
  try {
    if (_0x1c4fb5 && _0x1c4fb5.LIVECTR) {
      Kt ||= _0x1c4fb5.LIVECTR.idFromName("g");
      return _0x1c4fb5.LIVECTR.get(Kt);
    }
  } catch {
  }
  return null;
}
async function ra(_0x3089bf, _0x2481cc, _0x25084f, _0x3083a0, _0x46d605) {
  let _0x28527c = ht(_0x3089bf);
  if (_0x28527c) {
    try {
      let _0x42161f = await (await _0x28527c.fetch("https://do/acquire?uuid=" + encodeURIComponent(_0x2481cc) + "&max=" + _0x25084f + (_0x3083a0 ? "&ip=" + encodeURIComponent(_0x3083a0) : "") + "&tmax=" + (+_0x46d605 || 40))).json();
      if (_0x42161f && typeof _0x42161f.ok == "boolean") {
        return _0x42161f.ok && _0x42161f.token || null;
      }
    } catch {
    }
  }
  let _0x2de97e = Math.max(30, Math.min(200, +_0x46d605 || 40));
  if (Zr(_0x2481cc) >= _0x2de97e || _0x3083a0 && !ea(_0x2481cc, _0x3083a0) && ta(_0x2481cc) >= _0x25084f) {
    return null;
  } else {
    Wr(_0x2481cc);
    if (_0x3083a0) {
      Ae(_0x2481cc, _0x3083a0);
    }
    return {
      local: true,
      uuid: _0x2481cc
    };
  }
}
async function aa(_0x4cfb7e, _0x22bc2f, _0x55c7a0) {
  if (!_0x22bc2f) {
    return;
  }
  if (_0x22bc2f.local) {
    if (_0x55c7a0) {
      Ae(_0x22bc2f.uuid, _0x55c7a0);
    }
    return;
  }
  let _0x3a868e = ht(_0x4cfb7e);
  if (_0x3a868e) {
    try {
      await _0x3a868e.fetch("https://do/touch?token=" + encodeURIComponent(_0x22bc2f) + (_0x55c7a0 ? "&ip=" + encodeURIComponent(_0x55c7a0) : ""));
    } catch {
    }
  }
}
async function na(_0x88d349, _0x5f14f2) {
  if (!_0x5f14f2) {
    return;
  }
  if (_0x5f14f2.local) {
    Yr(_0x5f14f2.uuid);
    return;
  }
  let _0x4fbc7f = ht(_0x88d349);
  if (_0x4fbc7f) {
    try {
      await _0x4fbc7f.fetch("https://do/release?token=" + encodeURIComponent(_0x5f14f2));
      return;
    } catch {
    }
  }
}
async function Mt(_0x5204e1) {
  let _0x19953f = ht(_0x5204e1);
  if (_0x19953f) {
    let _0x285f25 = Date.now();
    if (fe && _0x285f25 - Ft < 2e3) {
      return fe;
    }
    try {
      let _0xca6034 = await (await _0x19953f.fetch("https://do/snapshot")).json();
      if (_0xca6034 && typeof _0xca6034 == "object" && _0xca6034.c && _0xca6034.p) {
        fe = _0xca6034;
        Ft = _0x285f25;
        return _0xca6034;
      }
      if (_0xca6034 && typeof _0xca6034 == "object") {
        let _0x11f144 = {};
        for (let _0x3dd755 in _0xca6034) {
          if (typeof _0xca6034[_0x3dd755] == "number") {
            _0x11f144[_0x3dd755] = _0xca6034[_0x3dd755];
          }
        }
        let _0x1a676f = {
          c: _0x11f144,
          p: Object.assign({}, _0x11f144)
        };
        fe = _0x1a676f;
        Ft = _0x285f25;
        return _0x1a676f;
      }
    } catch {
    }
  }
  let _0x1e4da0 = Date.now();
  let _0x415a8d = Jr();
  let _0x516fb4 = {};
  for (let [_0x5933c7, _0x509da5] of gt) {
    let _0x4a1d7d = 0;
    for (let _0x7708a9 of _0x509da5.values()) {
      if (_0x1e4da0 - _0x7708a9 <= qe) {
        _0x4a1d7d++;
      }
    }
    if (_0x4a1d7d) {
      _0x516fb4[_0x5933c7] = _0x4a1d7d;
    } else {
      gt.delete(_0x5933c7);
    }
  }
  const _0x5f5a5b = {
    c: _0x415a8d,
    p: _0x516fb4
  };
  return _0x5f5a5b;
}
function oa(_0x1f0472, _0x577145) {
  let _0x4bf8b2 = _0x1f0472.match(/server=([^&\s]+)&port=(\d+)&secret=([A-Za-z0-9_\-]+)/);
  if (_0x4bf8b2 && +_0x4bf8b2[2] > 0 && _0x4bf8b2[3].length >= 16) {
    _0x577145.push({
      s: _0x4bf8b2[1].replace(/\.$/, ""),
      p: +_0x4bf8b2[2],
      k: _0x4bf8b2[3]
    });
  }
}
async function sa() {
  let _0x1a46ef = Date.now();
  if ($t && _0x1a46ef - en < 6e5) {
    return $t;
  }
  let _0x25468a = [];
  try {
    let _0xd844dd = await fetch(ia, {
      headers: {
        "user-agent": "master-yousef-panel"
      }
    });
    if (_0xd844dd.ok) {
      (await _0xd844dd.text()).split("\n").forEach(function(_0x42d079) {
        oa(_0x42d079, _0x25468a);
      });
    }
  } catch {
  }
  if (_0x25468a.length >= 8) {
    let _0x2db14d = {};
    _0x25468a.forEach(function(_0x1ae8a6) {
      _0x2db14d[_0x1ae8a6.s + ":" + _0x1ae8a6.p] = 1;
    });
    Ee.forEach(function(_0x51204e) {
      if (!_0x2db14d[_0x51204e.s + ":" + _0x51204e.p]) {
        _0x25468a.push(_0x51204e);
      }
    });
  } else {
    _0x25468a = Ee.slice();
  }
  $t = _0x25468a;
  en = _0x1a46ef;
  return _0x25468a;
}
function Pe(_0x31fbe3, _0x3b68f3, _0xf414ce) {
  let _0x15a708 = "server=" + encodeURIComponent(_0x31fbe3) + "&port=" + encodeURIComponent(_0x3b68f3) + "&secret=" + encodeURIComponent(_0xf414ce);
  return {
    tg: "tg://proxy?" + _0x15a708,
    web: "https://t.me/proxy?" + _0x15a708
  };
}
function ca(_0x45cf63) {
  let _0x4de26e = ft.encode(_0x45cf63);
  let _0x12270b = 3 + _0x4de26e.length;
  let _0x2d42bf = [];
  let _0x1bf9ff = /* @__PURE__ */ __name(function(_0x3f1ff8) {
    for (let _0x29c90b = 0; _0x29c90b < _0x3f1ff8.length; _0x29c90b++) {
      _0x2d42bf.push(_0x3f1ff8[_0x29c90b]);
    }
  }, "_0x1bf9ff");
  _0x1bf9ff([0, 0, 5 + _0x4de26e.length >> 8, 5 + _0x4de26e.length & 255, _0x12270b >> 8, _0x12270b & 255, 0, _0x4de26e.length >> 8, _0x4de26e.length & 255]);
  for (let _0x776883 = 0; _0x776883 < _0x4de26e.length; _0x776883++) {
    _0x2d42bf.push(_0x4de26e[_0x776883]);
  }
  _0x1bf9ff([0, 10, 0, 6, 0, 4, 0, 29, 0, 23]);
  _0x1bf9ff([0, 11, 0, 2, 1, 0]);
  _0x1bf9ff([0, 35, 0, 0]);
  _0x1bf9ff([0, 23, 0, 0]);
  let _0x142b2b = new Uint8Array(32);
  crypto.getRandomValues(_0x142b2b);
  let _0x2e07d9 = new Uint8Array(20);
  crypto.getRandomValues(_0x2e07d9);
  let _0x158f25 = [];
  let _0x512ed2 = /* @__PURE__ */ __name(function(_0x3ab613) {
    for (let _0x1037b5 = 0; _0x1037b5 < _0x3ab613.length; _0x1037b5++) {
      _0x158f25.push(_0x3ab613[_0x1037b5]);
    }
  }, "_0x512ed2");
  _0x158f25.push(3, 3);
  for (let _0x38b037 = 0; _0x38b037 < 32; _0x38b037++) {
    _0x158f25.push(_0x142b2b[_0x38b037]);
  }
  _0x158f25.push(20);
  for (let _0x343082 = 0; _0x343082 < 20; _0x343082++) {
    _0x158f25.push(_0x2e07d9[_0x343082]);
  }
  _0x158f25.push(0, 8, 192, 47, 192, 44, 192, 48, 192, 40);
  _0x158f25.push(1, 0);
  _0x158f25.push(_0x2d42bf.length >> 8, _0x2d42bf.length & 255);
  for (let _0x11012f = 0; _0x11012f < _0x2d42bf.length; _0x11012f++) {
    _0x158f25.push(_0x2d42bf[_0x11012f]);
  }
  let _0x1f4bd5 = _0x158f25.length;
  let _0x596f12 = [22, 3, 1, _0x1f4bd5 + 4 >> 8, _0x1f4bd5 + 4 & 255, 1, _0x1f4bd5 >> 16 & 255, _0x1f4bd5 >> 8 & 255, _0x1f4bd5 & 255];
  for (let _0x44d65f = 0; _0x44d65f < _0x158f25.length; _0x44d65f++) {
    _0x596f12.push(_0x158f25[_0x44d65f]);
  }
  return new Uint8Array(_0x596f12);
}
function la(_0x166c3d) {
  let _0x2917e0 = String(_0x166c3d || "");
  if (_0x2917e0.slice(0, 2) === "dd") {
    let _0x1dfcb0 = "www.cloudflare.com";
    let _0x30abc1 = _0x2917e0.slice(2);
    if (_0x30abc1.length > 32 && _0x30abc1.length % 2 === 0) {
      try {
        let _0x275ccb = "";
        for (let _0x2ff4f3 = 32; _0x2ff4f3 < _0x30abc1.length; _0x2ff4f3 += 2) {
          _0x275ccb += String.fromCharCode(parseInt(_0x30abc1.substr(_0x2ff4f3, 2), 16));
        }
        if (_0x275ccb && /^[a-z0-9.-]+$/i.test(_0x275ccb)) {
          _0x1dfcb0 = _0x275ccb;
        }
      } catch {
      }
    }
    return ca(_0x1dfcb0);
  }
  let _0xe99967 = new Uint8Array(64);
  crypto.getRandomValues(_0xe99967);
  _0xe99967[56] = 239;
  _0xe99967[57] = 239;
  _0xe99967[58] = 239;
  _0xe99967[59] = 239;
  _0xe99967[60] = 2;
  _0xe99967[61] = 0;
  _0xe99967[62] = 3;
  _0xe99967[63] = 4;
  return _0xe99967;
}
async function da(_0x146014, _0x242dc2, _0xa394c) {
  let _0x392bcc = Date.now();
  let _0x2fcf8d = null;
  try {
    const _0x40ee51 = {
      hostname: _0x146014,
      port: _0x242dc2
    };
    _0x2fcf8d = Wa(_0x40ee51);
    await Promise.race([_0x2fcf8d.opened, new Promise(function(_0x8a487c, _0x55f37b) {
      setTimeout(function() {
        _0x55f37b(new Error("connect timeout"));
      }, 2600);
    })]);
    let _0x14e983 = Date.now() - _0x392bcc;
    let _0x250a6a = false;
    try {
      let _0xe3029c = _0x2fcf8d.writable.getWriter();
      await _0xe3029c.write(la(_0xa394c));
      _0xe3029c.releaseLock();
      let _0x2f5007 = _0x2fcf8d.readable.getReader();
      let _0x30f17d = await Promise.race([_0x2f5007.read(), new Promise(function(_0x3dfffc, _0x343127) {
        setTimeout(function() {
          _0x343127(new Error("resp timeout"));
        }, 1300);
      })]);
      if (_0x30f17d && _0x30f17d.value && _0x30f17d.value.length) {
        _0x250a6a = true;
      }
      try {
        _0x2f5007.cancel();
      } catch {
      }
    } catch {
    }
    try {
      _0x2fcf8d.close();
    } catch {
    }
    const _0x26be60 = {
      ok: true,
      ms: _0x14e983,
      confirmed: _0x250a6a
    };
    return _0x26be60;
  } catch {
    try {
      if (_0x2fcf8d) {
        _0x2fcf8d.close();
      }
    } catch {
    }
    const _0x306ba0 = {
      ok: false,
      ms: -1,
      confirmed: false
    };
    return _0x306ba0;
  }
}
async function je(_0x5ab991, _0x48ce1a) {
  let _0x42f531 = await sa();
  let _0x4fce54 = String(_0x48ce1a || "").split(",").map(function(_0x55c92f) {
    return _0x55c92f.trim();
  }).filter(Boolean);
  let _0x185314 = [];
  let _0x5f0a43 = {};
  let _0xa69075 = _0x42f531.slice();
  for (let _0x29763f = _0xa69075.length - 1; _0x29763f > 0; _0x29763f--) {
    let _0x49f538 = Math.floor(Math.random() * (_0x29763f + 1));
    let _0x478782 = _0xa69075[_0x29763f];
    _0xa69075[_0x29763f] = _0xa69075[_0x49f538];
    _0xa69075[_0x49f538] = _0x478782;
  }
  _0xa69075.forEach(function(_0x2aa1d9) {
    if (!(_0x185314.length >= (_0x5ab991 || 6)) && !_0x5f0a43[_0x2aa1d9.k] && !(_0x4fce54.indexOf(_0x2aa1d9.s + ":" + _0x2aa1d9.p) >= 0) && (_0x2aa1d9.k !== ze || !(_0x185314.length < 3))) {
      _0x5f0a43[_0x2aa1d9.k] = 1;
      _0x185314.push(_0x2aa1d9);
    }
  });
  let _0x5b445a = await Promise.all(_0x185314.map(async function(_0x52cb5a) {
    let _0x4f60ce = await da(_0x52cb5a.s, _0x52cb5a.p, _0x52cb5a.k);
    const _0x5eea0a = {
      server: _0x52cb5a.s,
      port: _0x52cb5a.p,
      secret: _0x52cb5a.k,
      ms: _0x4f60ce.ms,
      ok: _0x4f60ce.ok,
      confirmed: _0x4f60ce.confirmed
    };
    return _0x5eea0a;
  }));
  _0x5b445a.sort(function(_0xa4f6d2, _0xac887c) {
    return _0xac887c.confirmed - _0xa4f6d2.confirmed || _0xa4f6d2.ms - _0xac887c.ms;
  });
  let _0x401d3d = _0x5b445a.filter(function(_0x4dd436) {
    return _0x4dd436.ok;
  })[0] || _0x5b445a[0] || null;
  if (_0x401d3d) {
    ze = _0x401d3d.secret;
  }
  return {
    best: _0x401d3d,
    tested: _0x5b445a
  };
}
function pa(_0x2743c2) {
  let _0x49e572 = String(_0x2743c2 ?? "");
  _0x49e572 = _0x49e572.replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\u00AD]/g, "");
  _0x49e572 = _0x49e572.replace(/[\u06F0-\u06F9]/g, function(_0xdd6eeb) {
    return String.fromCharCode(_0xdd6eeb.charCodeAt(0) - 1776 + 48);
  });
  _0x49e572 = _0x49e572.replace(/[\u0660-\u0669]/g, function(_0x57c865) {
    return String.fromCharCode(_0x57c865.charCodeAt(0) - 1632 + 48);
  });
  _0x49e572 = _0x49e572.replace(/\uFF1A/g, ":");
  _0x49e572 = _0x49e572.replace(/[\s\u00A0\u2007\u202F]/g, "");
  return _0x49e572;
}
async function rt(_0x1e7b7b, _0x5c1f64, _0x8d1a0e) {
  try {
    let _0x1cb1f9 = await fetch("https://api.telegram.org/bot" + _0x1e7b7b + "/" + _0x5c1f64, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(_0x8d1a0e || {})
    });
    let _0x5904ad = await _0x1cb1f9.json().catch(function() {
      return {};
    });
    return {
      ok: _0x1cb1f9.ok && _0x5904ad.ok === true,
      result: _0x5904ad.result,
      error: _0x5904ad.description || "HTTP " + _0x1cb1f9.status
    };
  } catch (_0x367460) {
    const _0x4207ea = {
      ok: false,
      error: _0x367460 && _0x367460.message || "network"
    };
    return _0x4207ea;
  }
}
function Z(_0x4281fe) {
  return String(_0x4281fe ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Re(_0x24e8f4, _0x1147d8) {
  if (_0x24e8f4) {
    if (_0x24e8f4.enabled === false) {
      return "user disabled";
    } else if (_0x24e8f4.expiry && Date.now() >= _0x24e8f4.expiry) {
      return "user expired";
    } else if (Array.isArray(_0x24e8f4.ports) && _0x24e8f4.ports.length && _0x1147d8 !== void 0 && _0x24e8f4.ports.indexOf(_0x1147d8) < 0) {
      return "port " + _0x1147d8 + " not allowed";
    } else {
      return null;
    }
  } else {
    return "auth";
  }
}
async function ua(_0x26a11a, _0x53be8a, _0x3df49e, _0x15efe1) {
  let _0x215557;
  let _0xe2e36d;
  try {
    _0x215557 = await ce(_0x15efe1);
    _0xe2e36d = await I(_0x15efe1);
  } catch {
    try {
      _0x53be8a.close(1011);
    } catch {
    }
    return;
  }
  try {
    _0x53be8a.accept();
  } catch {
  }
  let _0x7c81ce = /* @__PURE__ */ __name(function(_0x1cb135) {
    console.log("[master-yousef] " + _0x1cb135);
  }, "_0x7c81ce");
  let _0xcaf624 = /* @__PURE__ */ __name(function(_0x523022, _0x14dbfa) {
    _0x7c81ce("denied: " + _0x14dbfa);
    try {
      _0x53be8a.close(_0x523022, _0x14dbfa);
    } catch {
    }
  }, "_0xcaf624");
  let _0x108afd = Cr(_0x53be8a, _0x3df49e).getReader();
  let _0x50a1f3 = new Uint8Array(0);
  try {
    let _0x44bd3f = null;
    let _0x3ba325 = true;
    while (true) {
      if (!_0x3ba325) {
        let _0x4e76c8 = await _0x108afd.read();
        if (_0x4e76c8.done) {
          try {
            _0x53be8a.close(1e3);
          } catch {
          }
          return;
        }
        _0x50a1f3 = vr(_0x50a1f3, _0x4e76c8.value);
      }
      _0x3ba325 = false;
      try {
        _0x44bd3f = _r(_0x50a1f3);
      } catch (_0x357ad9) {
        _0x7c81ce("bad header: " + _0x357ad9.message);
        try {
          _0x53be8a.close(1007, "bad header");
        } catch {
        }
        return;
      }
      if (!_0x44bd3f.need) {
        break;
      }
      if (_0x50a1f3.length > 8192) {
        _0xcaf624(1007, "header too big");
        return;
      }
    }
    if (!_0x44bd3f || !_0x44bd3f.uuid) {
      _0xcaf624(1007, "no uuid");
      return;
    }
    let _0x50a66c;
    try {
      _0x50a66c = new URL(_0x26a11a.url);
    } catch {
      _0x50a66c = null;
    }
    let _0x2f5cae = _0x50a66c ? +_0x50a66c.port || (_0x50a66c.protocol === "https:" ? 443 : 80) : 443;
    let _0x525063 = _0x215557;
    if (_0x50a66c) {
      let _0x4e15f8 = Y(_0x50a66c.searchParams.get("proxyip") || "").slice(0, 100);
      if (_0x4e15f8) {
        _0x525063 = Object.assign({}, _0x215557, {
          proxyips: [_0x4e15f8].concat(_0x215557.proxyips)
        });
      }
    }
    let _0x164a73 = _0xe2e36d.users.find(function(_0x3097c0) {
      return _0x3097c0.uuid === _0x44bd3f.uuid;
    });
    let _0x1afd55 = Re(_0x164a73, _0x2f5cae);
    if (!_0x1afd55 || !Qr(_0x44bd3f.uuid)) {
      if (_0x1afd55) {
        let _0x500fc6 = (await I(_0x15efe1, true)).users.find(function(_0x1d3db8) {
          return _0x1d3db8.uuid === _0x44bd3f.uuid;
        });
        if (Re(_0x500fc6, _0x2f5cae)) {
          Xr(_0x44bd3f.uuid);
        } else {
          _0x164a73 = _0x500fc6;
          _0x1afd55 = null;
        }
      }
    }
    if (_0x1afd55) {
      _0x7c81ce("denied: " + _0x1afd55 + (_0x1afd55 === "auth" ? " " + _0x44bd3f.uuid : " (" + (_0x164a73 && _0x164a73.name) + ")"));
      try {
        _0x53be8a.close(1008, "denied");
      } catch {
      }
      return;
    }
    let _0x51bbd3 = _0x164a73.quota || 0;
    if (_0x51bbd3 > 0) {
      let _0x375be9 = await nt(_0x15efe1, _0x164a73.uuid);
      if (_0x375be9.up + _0x375be9.down >= _0x51bbd3) {
        let _0x3284d1 = (await I(_0x15efe1, true)).users.find(function(_0x481a99) {
          return _0x481a99.uuid === _0x164a73.uuid;
        });
        let _0x13ae21 = _0x3284d1 && _0x3284d1.quota || 0;
        if (!_0x3284d1 || _0x13ae21 > 0 && (_0x375be9 = await nt(_0x15efe1, _0x164a73.uuid)).up + _0x375be9.down >= _0x13ae21) {
          _0xcaf624(1008, "quota exhausted for " + _0x164a73.name);
          return;
        }
        _0x164a73.quota = _0x13ae21;
      }
    }
    let _0x40906a = _0x50a1f3.slice(_0x44bd3f.headerLen);
    if (_0x44bd3f.cmd === 3) {
      _0xcaf624(1008, "mux unsupported");
      return;
    }
    if (_0x44bd3f.cmd === 2 && _0x44bd3f.port !== 53) {
      _0xcaf624(1008, "udp: dns only");
      return;
    }
    let _0x30440c = _0x164a73.maxConn || 10;
    let _0x4b65c5 = (_0x26a11a.headers.get("cf-connecting-ip") || _0x26a11a.headers.get("x-real-ip") || "").slice(0, 45);
    let _0x3c0eee = oe(_0x4b65c5);
    let _0x235c3b = await ra(_0x15efe1, _0x44bd3f.uuid, _0x30440c, _0x3c0eee, Math.max(30, Math.min(200, _0x30440c * 5)));
    if (!_0x235c3b) {
      _0xcaf624(1008, "max persons (" + _0x30440c + ") for " + _0x164a73.name);
      return;
    }
    try {
      const _0xe8312f = {
        n: _0x40906a.length
      };
      let _0x3bce99 = Br(_0x164a73.uuid, _0x164a73.speed);
      let _0x4847e1 = _0xe8312f;
      let _0x11b56a = {
        n: 0
      };
      qt(_0x164a73.uuid, _0x40906a.length, 0);
      let _0x31905f = Date.now();
      let _0x3c4279 = /* @__PURE__ */ __name(async function() {
        if (Date.now() - _0x31905f < 3e4) {
          return true;
        }
        _0x31905f = Date.now();
        aa(_0x15efe1, _0x235c3b, _0x3c0eee);
        if (_0x51bbd3 > 0) {
          let _0x5c7ace = await nt(_0x15efe1, _0x164a73.uuid);
          let _0x47929a = _0x5c7ace.up + _0x5c7ace.down;
          await At(_0x15efe1, _0x164a73.uuid, _0x47929a >= _0x51bbd3);
          if (_0x47929a >= _0x51bbd3) {
            return false;
          }
        } else {
          await At(_0x15efe1, _0x164a73.uuid);
        }
        return !_0x164a73.expiry || !(Date.now() >= _0x164a73.expiry);
      }, "_0x3c4279");
      if (_0x44bd3f.cmd === 2) {
        await Tr(_0x53be8a, _0x108afd, _0x40906a, function(_0x3aa74c, _0x92f2c6) {
          if (_0x3aa74c || _0x92f2c6) {
            qt(_0x164a73.uuid, _0x3aa74c, _0x92f2c6);
          }
        });
        await At(_0x15efe1, _0x164a73.uuid);
        return;
      }
      let _0x51c075;
      try {
        _0x51c075 = await Sr(_0x44bd3f.address, _0x44bd3f.port, _0x525063, _0x7c81ce);
      } catch (_0x482c41) {
        _0x7c81ce(_0x482c41.message || String(_0x482c41));
        try {
          _0x53be8a.close(1011, "connect failed");
        } catch {
        }
        return;
      }
      _0x53be8a.send(new Uint8Array([0, 0]));
      let _0x46bc2c = _0x51c075.writable.getWriter();
      let _0x3698b8 = (async function() {
        try {
          if (_0x40906a.length) {
            await _0x46bc2c.write(_0x40906a);
          }
        } catch {
        }
        try {
          while (true) {
            let _0x2c6e1f = await _0x108afd.read();
            if (_0x2c6e1f.done) {
              break;
            }
            if (_0x2c6e1f.value && _0x2c6e1f.value.length) {
              qt(_0x164a73.uuid, _0x2c6e1f.value.length, 0);
              _0x4847e1.n += _0x2c6e1f.value.length;
              await _0x3bce99(_0x2c6e1f.value.length);
              await _0x46bc2c.write(_0x2c6e1f.value);
            }
          }
        } catch {
        }
        try {
          await _0x46bc2c.close();
        } catch {
        }
      })();
      let _0x43150f = (async function() {
        let _0x43a53f = _0x51c075.readable.getReader();
        try {
          while (true) {
            let _0x38b075 = await _0x43a53f.read();
            if (_0x38b075.done) {
              break;
            }
            if (_0x38b075.value && _0x38b075.value.length) {
              qt(_0x164a73.uuid, 0, _0x38b075.value.length);
              _0x11b56a.n += _0x38b075.value.length;
              await _0x3bce99(_0x38b075.value.length);
              _0x53be8a.send(_0x38b075.value);
            }
            if (!await _0x3c4279()) {
              _0x7c81ce("limit hit mid-conn (" + _0x164a73.name + ")");
              break;
            }
          }
        } catch {
        }
        try {
          _0x53be8a.close();
        } catch {
        }
        try {
          _0x51c075.close();
        } catch {
        }
      })();
      await Promise.allSettled([_0x3698b8, _0x43150f]);
      await At(_0x15efe1, _0x164a73.uuid);
      _0x7c81ce("session " + _0x164a73.name + " up=" + xe(_0x4847e1.n) + " down=" + xe(_0x11b56a.n));
    } finally {
      try {
        await na(_0x15efe1, _0x235c3b);
      } catch {
      }
    }
  } catch (_0x2469bb) {
    _0x7c81ce("vless err " + (_0x2469bb && _0x2469bb.message || _0x2469bb));
    try {
      _0x53be8a.close(1011);
    } catch {
    }
  }
}
function De(_0x470b9a, _0x20a057, _0x1c85b2) {
  let _0x232bc1 = _0x470b9a.headers.get("sec-websocket-protocol") || "";
  let _0xacf3bd = new Uint8Array(0);
  if (_0x232bc1) {
    try {
      let _0x5d4fae = _0x232bc1.split(",")[0].trim();
      if (_0x5d4fae) {
        _0xacf3bd = mr(_0x5d4fae);
      }
    } catch {
    }
  }
  let _0x40ee0e = new WebSocketPair();
  _0x1c85b2.waitUntil(ua(_0x470b9a, _0x40ee0e[1], _0xacf3bd, _0x20a057).catch(function() {
  }));
  return new Response(null, {
    status: 101,
    webSocket: _0x40ee0e[0]
  });
}
function Ht(_0x533d78, _0x33640e) {
  if (!Array.isArray(_0x533d78)) {
    return _0x33640e.slice();
  }
  let _0xc7267a = [];
  for (let _0x35ce8e of _0x533d78) {
    let _0x284856 = +_0x35ce8e;
    if (_0x284856 >= 1 && _0x284856 <= 65535 && _0xc7267a.indexOf(_0x284856) < 0) {
      _0xc7267a.push(_0x284856);
    }
  }
  if (_0xc7267a.length) {
    return _0xc7267a;
  } else {
    return _0x33640e.slice();
  }
}
function se(_0x2adf4a, _0xeb9e94) {
  let _0x429cdb = [];
  (Array.isArray(_0x2adf4a) ? _0x2adf4a : []).forEach(function(_0x2b0a67) {
    _0x2b0a67 = Y(_0x2b0a67);
    if (_0x2b0a67 && _0x429cdb.indexOf(_0x2b0a67) < 0 && _0x429cdb.length < (_0xeb9e94 || 30)) {
      _0x429cdb.push(_0x2b0a67);
    }
  });
  return _0x429cdb;
}
function bt(_0x486da7, _0x2e17bd, _0x1d0bbb) {
  return Object.assign({
    name: _0x486da7,
    uuid: _0x2e17bd || crypto.randomUUID(),
    subToken: pt(10),
    quota: 0,
    expiry: 0,
    speed: 0,
    ports: [],
    operator: "",
    fp: "chrome",
    maxConn: 10,
    enabled: true,
    note: "",
    createdAt: Date.now()
  }, _0x1d0bbb || {});
}
async function I(_0x5e47ee, _0x4bb33d) {
  let _0x49127d = Date.now();
  if (!_0x4bb33d && et && _0x49127d - Rt < an) {
    return et;
  }
  let _0x3a2f5f = null;
  let _0x4c835e = false;
  if (_0x5e47ee.KV) {
    let _0x1163bb = await st(_0x5e47ee, kt, 2);
    if (_0x1163bb.ok) {
      _0x3a2f5f = _0x1163bb.v;
    } else {
      _0x4c835e = true;
    }
  }
  if (_0x4c835e && et) {
    Rt = _0x49127d;
    return et;
  }
  let _0x34a4e8;
  if (_0x3a2f5f && Array.isArray(_0x3a2f5f.users)) {
    _0x34a4e8 = _0x3a2f5f;
  } else {
    let _0x1fb14c = (_0x5e47ee.UUID || "").split(",").map(function(_0x217f2b) {
      return _0x217f2b.trim().toLowerCase();
    }).filter(ve);
    let _0x257c6d = ["main", "user2", "user3", "user4", "user5"];
    _0x34a4e8 = {
      users: _0x1fb14c.slice(0, 5).map(function(_0x53dce2, _0x3b1f55) {
        return bt(_0x257c6d[_0x3b1f55] || "user" + (_0x3b1f55 + 1), _0x53dce2);
      })
    };
    if (_0x5e47ee.KV && !_0x4c835e && _0x34a4e8.users.length) {
      try {
        E("w");
        await _0x5e47ee.KV.put(kt, JSON.stringify(_0x34a4e8));
      } catch (_0x176c92) {
        R(_0x176c92);
      }
    }
  }
  et = _0x34a4e8;
  Rt = _0x49127d;
  return _0x34a4e8;
}
async function lt(_0x569520, _0x38c331) {
  if (!_0x569520.KV) {
    throw new Error("KV_NOT_BOUND");
  }
  await ie(_0x569520, kt, JSON.stringify({
    users: _0x38c331.users,
    updatedAt: Date.now()
  }), 4);
  et = {
    users: _0x38c331.users
  };
  Rt = Date.now();
}
async function ce(_0x44fb11, _0x1b6ab6) {
  let _0x529514 = Date.now();
  if (!_0x1b6ab6 && yt && _0x529514 - ge < ga) {
    return yt;
  }
  let _0x5abe0f = null;
  let _0x107c18 = false;
  if (_0x44fb11.KV) {
    let _0x1aee8a = await st(_0x44fb11, mt, 2);
    if (_0x1aee8a.ok) {
      _0x5abe0f = _0x1aee8a.v;
    } else {
      _0x107c18 = true;
    }
  }
  let _0x35f8e7 = (_0x44fb11.PROXYIP || _0x44fb11.PROXY_IP || "").split(",").map(Y).filter(Boolean);
  if (_0x5abe0f && !_0x5abe0f.v) {
    let _0x1c0764 = {
      v: 2,
      panelPass: _0x5abe0f.panelPass || _0x44fb11.PANEL_PASS || "SUKOT",
      subToken: _0x5abe0f.subToken || _0x44fb11.SUB_TOKEN || pt(12),
      proxyips: Array.isArray(_0x5abe0f.proxyips) && _0x5abe0f.proxyips.length ? _0x5abe0f.proxyips.map(Y).filter(Boolean) : _0x35f8e7.length ? _0x35f8e7.slice() : he.slice(),
      addresses: Array.isArray(_0x5abe0f.addresses) ? _0x5abe0f.addresses.map(Y).filter(Boolean) : [],
      tlsPorts: Ne.slice(),
      plainPorts: Oe.slice(),
      telegram: _0x5abe0f.telegram || z,
      theme: Yt(_0x5abe0f.theme),
      tgBot: "",
      tgBotSecret: "",
      tgBotHookToken: "",
      tgBotUser: null,
      tgBotUrl: "",
      tgBotAdmin: 0,
      updatedAt: Date.now()
    };
    let _0x48482d = await I(_0x44fb11);
    if (!_0x48482d.users.length) {
      let _0x1c74a4 = (Array.isArray(_0x5abe0f.uuids) ? _0x5abe0f.uuids : []).map(function(_0x2c4ae2) {
        return String(_0x2c4ae2).toLowerCase();
      }).filter(ve);
      if (!_0x1c74a4.length) {
        _0x1c74a4.push(crypto.randomUUID());
      }
      _0x48482d.users = _0x1c74a4.map(function(_0x29b051, _0x5083a3) {
        return bt(_0x5083a3 === 0 ? "main" : "user" + (_0x5083a3 + 1), _0x29b051);
      });
      if (_0x44fb11.KV) {
        try {
          E("w");
          await _0x44fb11.KV.put(kt, JSON.stringify({
            users: _0x48482d.users,
            updatedAt: Date.now()
          }));
        } catch (_0x5c3127) {
          R(_0x5c3127);
        }
      }
      et = _0x48482d;
      Rt = Date.now();
    }
    if (_0x44fb11.KV) {
      try {
        E("w");
        await _0x44fb11.KV.put(mt, JSON.stringify(_0x1c0764));
      } catch (_0x54bf03) {
        R(_0x54bf03);
      }
    }
    yt = _0x1c0764;
    ge = _0x529514;
    return _0x1c0764;
  }
  let _0x80c9b7 = _0x5abe0f && _0x5abe0f.v ? _0x5abe0f : {};
  let _0x5212cd = {
    v: 2,
    panelPass: _0x80c9b7.panelPass || _0x44fb11.PANEL_PASS || "SUKOT",
    subToken: _0x80c9b7.subToken || _0x44fb11.SUB_TOKEN || pt(12),
    proxyips: Array.isArray(_0x80c9b7.proxyips) && _0x80c9b7.proxyips.length ? _0x80c9b7.proxyips.map(Y).filter(Boolean) : _0x35f8e7.length ? _0x35f8e7.slice() : he.slice(),
    addresses: Array.isArray(_0x80c9b7.addresses) ? _0x80c9b7.addresses.map(Y).filter(Boolean) : [],
    tlsPorts: Ht(_0x80c9b7.tlsPorts, Ne),
    plainPorts: Ht(_0x80c9b7.plainPorts, Oe),
    telegram: _0x80c9b7.telegram || z,
    theme: Yt(_0x80c9b7.theme),
    pxSeed2: _0x80c9b7.pxSeed2 || 0,
    tgBot: String(_0x80c9b7.tgBot || ""),
    tgBotSecret: String(_0x80c9b7.tgBotSecret || ""),
    tgBotHookToken: String(_0x80c9b7.tgBotHookToken || ""),
    tgBotUser: _0x80c9b7.tgBotUser || null,
    tgBotUrl: String(_0x80c9b7.tgBotUrl || ""),
    tgBotAdmin: +_0x80c9b7.tgBotAdmin || 0,
    updatedAt: _0x80c9b7.updatedAt || Date.now()
  };
  if (_0x44fb11.KV && _0x5abe0f && _0x5abe0f.v && !_0x5212cd.pxSeed2) {
    _0x5212cd.pxSeed2 = 1;
    let _0x3995c5 = _0x5212cd.proxyips.length;
    _0x5212cd.proxyips = se(gr.concat(_0x5212cd.proxyips), 30);
    if (_0x5212cd.proxyips.length !== _0x3995c5) {
      try {
        E("w");
        await _0x44fb11.KV.put(mt, JSON.stringify(Object.assign({}, _0x5212cd, {
          updatedAt: Date.now()
        })));
      } catch (_0x5f2393) {
        R(_0x5f2393);
      }
    }
  }
  if (_0x44fb11.KV && !_0x5abe0f && !_0x107c18) {
    let _0x931572 = await I(_0x44fb11);
    if (!_0x931572.users.length) {
      _0x931572.users = [bt("main")];
      try {
        E("w");
        await _0x44fb11.KV.put(kt, JSON.stringify({
          users: _0x931572.users,
          updatedAt: Date.now()
        }));
      } catch (_0x22d8e8) {
        R(_0x22d8e8);
      }
      et = _0x931572;
      Rt = Date.now();
    }
    try {
      E("w");
      await _0x44fb11.KV.put(mt, JSON.stringify(_0x5212cd));
    } catch (_0xae1182) {
      R(_0xae1182);
    }
  }
  _0x5212cd.setupMode = !_0x5212cd.panelPass;
  yt = _0x5212cd;
  ge = _0x529514;
  return _0x5212cd;
}
async function W(_0x589021, _0x5ed8c4) {
  if (!_0x589021.KV) {
    throw new Error("KV_NOT_BOUND");
  }
  let _0x50c866 = {
    v: 2,
    panelPass: _0x5ed8c4.panelPass,
    subToken: _0x5ed8c4.subToken,
    proxyips: _0x5ed8c4.proxyips,
    addresses: _0x5ed8c4.addresses,
    tlsPorts: _0x5ed8c4.tlsPorts,
    plainPorts: _0x5ed8c4.plainPorts,
    telegram: _0x5ed8c4.telegram,
    theme: _0x5ed8c4.theme || "",
    pxSeed2: 1,
    tgBot: _0x5ed8c4.tgBot || "",
    tgBotSecret: _0x5ed8c4.tgBotSecret || "",
    tgBotHookToken: _0x5ed8c4.tgBotHookToken || "",
    tgBotUser: _0x5ed8c4.tgBotUser || null,
    tgBotUrl: _0x5ed8c4.tgBotUrl || "",
    tgBotAdmin: +_0x5ed8c4.tgBotAdmin || 0,
    updatedAt: Date.now()
  };
  await ie(_0x589021, mt, JSON.stringify(_0x50c866), 4);
  _0x50c866.setupMode = false;
  yt = _0x50c866;
  ge = Date.now();
}
async function Ue(_0x5a2ecc, _0x314429) {
  let _0x240130 = await crypto.subtle.importKey("raw", ft.encode(String(_0x5a2ecc)), {
    name: "HMAC",
    hash: "SHA-256"
  }, false, ["sign"]);
  let _0x16da44 = await crypto.subtle.sign("HMAC", _0x240130, ft.encode(String(_0x314429)));
  return _t(new Uint8Array(_0x16da44)).slice(0, 32);
}
async function He(_0x22904c) {
  let _0x37765f = Date.now() + 6048e5;
  let _0x53c340 = await Ue(_0x22904c, _0x37765f);
  return "pauth=" + _0x37765f + "." + _0x53c340 + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800";
}
async function Ge(_0x2f064c, _0x5236e6) {
  if (!_0x5236e6.panelPass) {
    return false;
  }
  let _0x55f30c = xr(_0x2f064c.headers.get("cookie")).pauth;
  if (!_0x55f30c) {
    return false;
  }
  let _0x3e3f48 = _0x55f30c.indexOf(".");
  if (_0x3e3f48 < 1) {
    return false;
  }
  let _0x48810e = +_0x55f30c.slice(0, _0x3e3f48);
  if (!_0x48810e || _0x48810e < Date.now()) {
    return false;
  }
  let _0x2e22cc = await Ue(_0x5236e6.panelPass, _0x48810e);
  let _0x4ba0af = _0x55f30c.slice(_0x3e3f48 + 1);
  if (_0x2e22cc.length !== _0x4ba0af.length) {
    return false;
  }
  let _0x366812 = 0;
  for (let _0x23ceaa = 0; _0x23ceaa < _0x2e22cc.length; _0x23ceaa++) {
    _0x366812 |= _0x2e22cc.charCodeAt(_0x23ceaa) ^ _0x4ba0af.charCodeAt(_0x23ceaa);
  }
  return _0x366812 === 0;
}
function ha(_0x5bf880) {
  let _0x34f205 = Gt.get(_0x5bf880);
  if (_0x34f205) {
    if (Date.now() - _0x34f205.t > 6e4) {
      Gt.delete(_0x5bf880);
      return false;
    } else {
      return _0x34f205.n >= 8;
    }
  } else {
    return false;
  }
}
function ba(_0x20c1bc) {
  let _0xc82f1b = Gt.get(_0x20c1bc) || {
    n: 0,
    t: Date.now()
  };
  _0xc82f1b.n++;
  _0xc82f1b.t = Date.now();
  Gt.set(_0x20c1bc, _0xc82f1b);
}
function Qt(_0x4d8334, _0xeec2c0, _0x26f8e0, _0x190384, _0x34388e, _0x555373, _0x1228d6, _0xe7387b) {
  let _0x45bedc = new URLSearchParams();
  _0x45bedc.set("encryption", "none");
  _0x45bedc.set("security", _0x190384 ? "tls" : "none");
  if (_0x190384) {
    _0x45bedc.set("sni", _0x34388e);
    _0x45bedc.set("alpn", "http/1.1");
  }
  _0x45bedc.set("fp", dt(_0xe7387b));
  _0x45bedc.set("type", "ws");
  _0x45bedc.set("host", _0x34388e);
  _0x45bedc.set("path", "/?ed=2048" + (_0x1228d6 ? "&" + _0x1228d6 : ""));
  let _0x3dd8c0 = _0x555373 || "MASTER-YOUSEF-" + (_0x190384 ? "TLS" : "P") + "-" + _0x26f8e0 + (_0xeec2c0 === _0x34388e ? "" : "-" + _0xeec2c0.replace(/[^A-Za-z0-9.-]/g, ""));
  return "vless://" + _0x4d8334 + "@" + _0xeec2c0 + ":" + _0x26f8e0 + "?" + _0x45bedc.toString() + "#" + encodeURIComponent(_0x3dd8c0);
}
function ma(_0xa210d6) {
  let _0x254487 = String(_0xa210d6 || "").toLowerCase();
  if (/^\d+\.\d+\.\d+\.\d+$/.test(_0x254487)) {
    return va[_0x254487] || "ip-" + _0x254487.split(".").slice(2).join("-");
  }
  let _0x39956f = _0x254487.match(/public-vpn-(\d+)/);
  if (_0x39956f) {
    return "vpn" + _0x39956f[1];
  }
  let _0xa755ad = _0x254487.replace(/[^a-z0-9.]/g, "").split(".");
  if (_0xa755ad.length > 2 && _0xa755ad[1].length <= 3) {
    return (_0xa755ad[0] + "-" + _0xa755ad[1]).slice(0, 14);
  } else {
    return (_0xa755ad[0] || "px").slice(0, 12);
  }
}
function ya(_0x3a1719) {
  if (!_0x3a1719 || _0x3a1719.length !== 2 || !/^[A-Za-z]{2}$/.test(_0x3a1719)) {
    return "";
  } else {
    return String.fromCodePoint(_0x3a1719.toUpperCase().charCodeAt(0) + 127397, _0x3a1719.toUpperCase().charCodeAt(1) + 127397);
  }
}
async function wa(_0x156013) {
  try {
    let _0x2163a0 = ((await (await fetch("https://1.1.1.1/dns-query?name=" + encodeURIComponent(_0x156013) + "&type=A", {
      headers: {
        accept: "application/dns-json"
      },
      signal: AbortSignal.timeout(4e3)
    })).json()).Answer || []).filter(function(_0x195036) {
      return _0x195036.type === 1;
    }).map(function(_0x54d3d7) {
      return _0x54d3d7.data;
    });
    if (_0x2163a0.length) {
      return _0x2163a0[0];
    } else {
      return "";
    }
  } catch {
    return "";
  }
}
async function Ke(_0x16a05c) {
  let _0x542e11 = await (await fetch("http://ip-api.com/json/" + _0x16a05c + "?fields=status,countryCode,country", {
    signal: AbortSignal.timeout(6e3)
  })).json();
  const _0x256b9c = {
    cc: "",
    fa: "",
    flag: "",
    ip: _0x16a05c
  };
  if (!_0x542e11 || _0x542e11.status !== "success") {
    return _0x256b9c;
  }
  let _0x23eb35 = String(_0x542e11.countryCode || "").toUpperCase();
  return {
    cc: _0x23eb35,
    fa: xa[_0x23eb35] || _0x542e11.country || "",
    flag: ya(_0x23eb35),
    ip: _0x16a05c
  };
}
async function ka(_0xdab0d7) {
  let _0x131fc3 = String(_0xdab0d7 || "").toLowerCase().trim();
  if (!_0x131fc3) {
    return {
      cc: "",
      fa: "",
      flag: ""
    };
  }
  let _0x1e43f8 = Ve.get(_0x131fc3);
  if (_0x1e43f8 && Date.now() - _0x1e43f8.t < 216e5) {
    return _0x1e43f8.v;
  }
  let _0x3be566;
  try {
    if (/^\d+\.\d+\.\d+\.\d+$/.test(_0x131fc3)) {
      _0x3be566 = await Ke(_0x131fc3);
    } else {
      let _0x56760c = await wa(_0x131fc3);
      _0x3be566 = _0x56760c ? await Ke(_0x56760c) : {
        cc: "",
        fa: "",
        flag: ""
      };
    }
  } catch {
    _0x3be566 = {
      cc: "",
      fa: "",
      flag: ""
    };
  }
  Ve.set(_0x131fc3, {
    t: Date.now(),
    v: _0x3be566
  });
  return _0x3be566;
}
function _a(_0x2d40ce, _0x37fc72) {
  let _0x3c892c = [];
  (_0x37fc72.tlsPorts || []).forEach(function(_0x2982cb) {
    const _0x4a5e5b = {
      port: _0x2982cb,
      tls: true
    };
    _0x3c892c.push(_0x4a5e5b);
  });
  (_0x37fc72.plainPorts || []).forEach(function(_0x5be14f) {
    const _0x2cd0d0 = {
      port: _0x5be14f,
      tls: false
    };
    _0x3c892c.push(_0x2cd0d0);
  });
  if (Array.isArray(_0x2d40ce.ports) && _0x2d40ce.ports.length) {
    return _0x3c892c.filter(function(_0x12016d) {
      return _0x2d40ce.ports.indexOf(_0x12016d.port) > -1;
    });
  } else {
    return _0x3c892c;
  }
}
function Fe(_0x6e1a63, _0x17a2f9, _0x493ef6) {
  let _0x13d17d = Jt(_0x6e1a63.operator);
  let _0x366716 = _0x13d17d ? "-" + _0x13d17d.toUpperCase() : "";
  let _0x36a861 = [_0x493ef6];
  for (let _0x11e095 of _0x17a2f9.addresses) {
    if (_0x11e095 && _0x36a861.indexOf(_0x11e095) < 0) {
      _0x36a861.push(_0x11e095);
    }
  }
  let _0x2fcc98 = _a(_0x6e1a63, _0x17a2f9);
  let _0xa3b5eb = [];
  let _0xa19ac = dt(_0x6e1a63.fp);
  for (let _0x2fee8e of _0x36a861) {
    for (let _0x49e874 of _0x2fcc98) {
      let _0x244b17 = "MASTER-YOUSEF" + _0x366716 + "-" + _0x6e1a63.name + "-" + (_0x49e874.tls ? "TLS" : "P") + "-" + _0x49e874.port + (_0x2fee8e === _0x493ef6 ? "" : "-" + _0x2fee8e.replace(/[^A-Za-z0-9.-]/g, ""));
      _0xa3b5eb.push(Qt(_0x6e1a63.uuid, _0x2fee8e, _0x49e874.port, _0x49e874.tls, _0x493ef6, _0x244b17, null, _0xa19ac));
    }
  }
  let _0x2f12b3 = (_0x2fcc98.find(function(_0xdcd07) {
    return _0xdcd07.tls;
  }) || {}).port || 0;
  if (_0x2f12b3) {
    for (let _0x29ca2d of be) {
      let _0xe03ce5 = "MASTER-YOUSEF" + _0x366716 + "-" + _0x6e1a63.name + "-IP-" + _0x29ca2d;
      _0xa3b5eb.push(Qt(_0x6e1a63.uuid, _0x29ca2d, _0x2f12b3, true, _0x493ef6, _0xe03ce5, null, _0xa19ac));
    }
    let _0x4e2d6d = (_0x17a2f9.proxyips || []).slice(0, 4);
    for (let _0x25fa5a of _0x4e2d6d) {
      let _0x410aad = "MASTER-YOUSEF" + _0x366716 + "-" + _0x6e1a63.name + "-EX-" + ma(_0x25fa5a);
      _0xa3b5eb.push(Qt(_0x6e1a63.uuid, _0x493ef6, _0x2f12b3, true, _0x493ef6, _0x410aad, "proxyip=" + encodeURIComponent(_0x25fa5a), _0xa19ac));
    }
  }
  return _0xa3b5eb;
}
function Ca(_0x4f1141) {
  let _0x420fb7 = JSON.stringify(_0x4f1141).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return fa.split("__SUBDATA__").join(_0x420fb7);
}
async function $e(_0x109624, _0x4deea5, _0x97a367, _0x4e57bb, _0x14fd9a) {
  let _0x7d33b7 = _0x4deea5.searchParams.get("token") || _0x4deea5.searchParams.get("key") || _0x4deea5.searchParams.get("t") || "";
  if (!_0x7d33b7 && _0x4deea5.pathname.indexOf("/sub/") === 0) {
    _0x7d33b7 = _0x4deea5.pathname.slice(5);
  }
  if (!_0x7d33b7) {
    return new Response("not found", {
      status: 404
    });
  }
  let _0x12d190 = false;
  let _0x45d526 = null;
  if (_0x7d33b7 === _0x4e57bb.subToken) {
    _0x12d190 = true;
  } else {
    _0x45d526 = _0x14fd9a.users.find(function(_0x43ece6) {
      return _0x43ece6.subToken === _0x7d33b7;
    });
  }
  if (!_0x12d190 && !_0x45d526) {
    _0x14fd9a = await I(_0x97a367, true);
    _0x45d526 = _0x14fd9a.users.find(function(_0x117239) {
      return _0x117239.subToken === _0x7d33b7;
    });
  }
  if (!_0x12d190 && !_0x45d526) {
    return new Response("not found", {
      status: 404
    });
  }
  let _0x57101a = _0x4deea5.hostname;
  if (_0x4deea5.searchParams.get("live") === "1") {
    let _0x314a85 = await Mt(_0x97a367);
    let _0x608edf = _0x314a85.c || {};
    let _0x309115 = _0x314a85.p || {};
    let _0x863f2a = {};
    (_0x12d190 ? _0x14fd9a.users.filter(function(_0x3ecc66) {
      return _0x3ecc66.enabled !== false;
    }) : [_0x45d526]).forEach(function(_0x5e9dfa) {
      _0x863f2a[_0x5e9dfa.name] = {
        conns: _0x309115[_0x5e9dfa.uuid] || 0,
        tunnels: _0x608edf[_0x5e9dfa.uuid] || 0,
        maxConn: _0x5e9dfa.maxConn || 10
      };
    });
    return g({
      ok: true,
      live: _0x863f2a,
      t: Date.now()
    });
  }
  if (_0x4deea5.searchParams.get("tgproxy") === "1") {
    let _0x702a22 = await je(6, "");
    if (!_0x702a22.best) {
      return g({
        error: "\u0647\u06CC\u0686 \u0633\u0631\u0648\u0631\u06CC \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u0628\u0648\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F"
      }, 503);
    }
    let _0x39157e = Pe(_0x702a22.best.server, _0x702a22.best.port, _0x702a22.best.secret);
    return g({
      ok: true,
      proxy: _0x702a22.best,
      links: _0x39157e,
      channel: _0x4e57bb.telegram || z,
      count: (_0x702a22.tested || []).filter(function(_0x549d7c) {
        return _0x549d7c.ok;
      }).length
    });
  }
  let _0x576b3e = _0x12d190 ? _0x14fd9a.users.filter(function(_0x2fa63d) {
    return _0x2fa63d.enabled !== false;
  }) : [_0x45d526];
  if (!_0x576b3e.length) {
    return new Response("no users", {
      status: 404
    });
  }
  let _0x9a2a27 = [];
  let _0x5471b3 = await Mt(_0x97a367);
  for (let _0x50d164 of _0x576b3e) {
    let _0x59191d = await nt(_0x97a367, _0x50d164.uuid);
    _0x9a2a27.push({
      name: _0x50d164.name,
      quota: _0x50d164.quota || 0,
      expiry: _0x50d164.expiry || 0,
      speed: _0x50d164.speed || 0,
      operator: _0x50d164.operator || "",
      fp: dt(_0x50d164.fp),
      maxConn: _0x50d164.maxConn || 10,
      conns: _0x5471b3.p && _0x5471b3.p[_0x50d164.uuid] || 0,
      tunnels: _0x5471b3.c && _0x5471b3.c[_0x50d164.uuid] || 0,
      up: _0x59191d.up,
      down: _0x59191d.down,
      links: Fe(_0x50d164, _0x4e57bb, _0x57101a).map(function(_0x1b8182) {
        let _0xeccc09 = _0x1b8182.indexOf("#");
        return {
          tag: _0xeccc09 > 0 ? decodeURIComponent(_0x1b8182.slice(_0xeccc09 + 1)) : "config",
          uri: _0x1b8182
        };
      })
    });
  }
  let _0x2db749 = {
    app: It,
    version: N,
    telegram: _0x4e57bb.telegram || z,
    host: _0x57101a,
    generatedAt: Math.floor(Date.now() / 3e4) * 3e4,
    operators: Zt,
    fingerprints: te,
    users: _0x9a2a27,
    theme: _0x4e57bb.theme || "",
    tlsCount: (_0x4e57bb.tlsPorts || []).length,
    plainCount: (_0x4e57bb.plainPorts || []).length,
    updatedAt: _0x4e57bb.updatedAt || 0
  };
  let _0x4b4c3f = _0x4deea5.searchParams.get("raw") === "1";
  let _0x4a6be0 = (_0x109624.headers.get("accept") || "").toLowerCase();
  if (_0x4deea5.searchParams.get("web") === "1" || !_0x4b4c3f && _0x4a6be0.slice(0, 9) === "text/html") {
    let _0x29d4a7 = Ca(_0x2db749);
    let _0x519d77 = await crypto.subtle.digest("SHA-256", ft.encode(_0x29d4a7));
    let _0x780111 = '"' + _t(new Uint8Array(_0x519d77)).slice(0, 32) + '"';
    let _0x1327a5 = "private, max-age=15, must-revalidate";
    let _0x145d81 = _0x109624.headers.get("if-none-match");
    if (_0x145d81 && _0x145d81 === _0x780111) {
      return new Response(null, {
        status: 304,
        headers: {
          etag: _0x780111,
          "cache-control": _0x1327a5
        }
      });
    } else {
      return new Response(_0x29d4a7, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": _0x1327a5,
          etag: _0x780111
        }
      });
    }
  }
  let _0x40134c = [];
  for (let _0x3558a0 of _0x9a2a27) {
    for (let _0x44f1cd of _0x3558a0.links) {
      _0x40134c.push(_0x44f1cd.uri);
    }
  }
  if (_0x4b4c3f) {
    return new Response(_0x40134c.join("\n"), {
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  } else {
    return new Response(btoa(_0x40134c.join("\n")), {
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  }
}
async function Qe(_0x363f75, _0x41b814, _0x54a0b5, _0x296f25, _0x5d412b, _0xc352f7) {
  let _0x30ab63 = _0x363f75.headers.get("cf-connecting-ip") || "0";
  let _0x4b18e0 = _0x41b814.pathname;
  if (_0x4b18e0 === "/api/session" && _0x363f75.method === "GET") {
    let _0x306b01 = _0x363f75.cf && _0x363f75.cf.colo || "";
    if (await Ge(_0x363f75, _0x296f25)) {
      return g({
        authed: true,
        host: _0x41b814.origin,
        kvBound: !!_0x54a0b5.KV,
        version: N,
        app: It,
        colo: _0x306b01,
        entryIps: be.length,
        settings: {
          proxyips: _0x296f25.proxyips,
          addresses: _0x296f25.addresses,
          tlsPorts: _0x296f25.tlsPorts,
          plainPorts: _0x296f25.plainPorts,
          subToken: _0x296f25.subToken,
          telegram: _0x296f25.telegram,
          theme: _0x296f25.theme || ""
        }
      });
    } else {
      return g({
        authed: false,
        setup: !!_0x296f25.setupMode,
        kvBound: !!_0x54a0b5.KV,
        version: N,
        app: It,
        telegram: _0x296f25.telegram || z,
        colo: _0x306b01
      });
    }
  }
  if (_0x4b18e0 === "/api/login" && _0x363f75.method === "POST") {
    if (ha(_0x30ab63)) {
      return g({
        error: "\u062A\u0644\u0627\u0634 \u0632\u06CC\u0627\u062F \u2014 \u06CC\u06A9 \u062F\u0642\u06CC\u0642\u0647 \u0635\u0628\u0631 \u06A9\u0646\u06CC\u062F"
      }, 429);
    }
    if (!_0x296f25.panelPass) {
      return g({
        error: "\u067E\u0646\u0644 \u0647\u0646\u0648\u0632 \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A"
      }, 400);
    }
    let _0x16c8b4 = await F(_0x363f75);
    const _0x1c92b1 = {
      ok: true
    };
    if (_0x16c8b4 && _0x16c8b4.pass === _0x296f25.panelPass) {
      return g(_0x1c92b1, 200, {
        "set-cookie": await He(_0x296f25.panelPass)
      });
    } else {
      ba(_0x30ab63);
      return g({
        error: "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A"
      }, 401);
    }
  }
  if (_0x4b18e0 === "/api/setup" && _0x363f75.method === "POST") {
    if (!_0x296f25.setupMode) {
      return g({
        error: "\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0642\u0628\u0644\u0627\u064B \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647 \u0627\u0633\u062A"
      }, 400);
    }
    if (!_0x54a0b5.KV) {
      return g({
        error: "\u0628\u0631\u0627\u06CC \u0630\u062E\u06CC\u0631\u0647 \u0631\u0645\u0632 \u0628\u0627\u06CC\u062F \u0641\u0636\u0627\u06CC KV \u0628\u0627 \u0646\u0627\u0645 KV \u0628\u0647 \u0648\u0631\u06A9\u0631 \u0645\u062A\u0635\u0644 \u0628\u0627\u0634\u062F\u061B \u06CC\u0627 \u0645\u062A\u063A\u06CC\u0631 PANEL_PASS \u0631\u0627 \u062A\u0639\u06CC\u06CC\u0646 \u06A9\u0646\u06CC\u062F"
      }, 400);
    }
    let _0x645812 = await F(_0x363f75);
    let _0x2f90a9 = String(_0x645812 && _0x645812.pass || "").trim();
    if (_0x2f90a9.length < 5 || _0x2f90a9.length > 64) {
      return g({
        error: "\u0631\u0645\u0632 \u0628\u0627\u06CC\u062F \u06F5 \u062A\u0627 \u06F6\u06F4 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"
      }, 400);
    }
    _0x296f25.panelPass = _0x2f90a9;
    await W(_0x54a0b5, _0x296f25);
    let _0x58f098 = await I(_0x54a0b5);
    if (!_0x58f098.users.length) {
      _0x58f098.users = [bt("main")];
      await lt(_0x54a0b5, _0x58f098);
    }
    return g({
      ok: true
    }, 200, {
      "set-cookie": await He(_0x2f90a9)
    });
  }
  const _0x390d95 = {
    ok: true
  };
  if (_0x4b18e0 === "/api/logout" && _0x363f75.method === "POST") {
    return g(_0x390d95, 200, {
      "set-cookie": "pauth=; Path=/; Max-Age=0"
    });
  }
  if (!await Ge(_0x363f75, _0x296f25)) {
    return g({
      error: "unauthorized"
    }, 401);
  }
  if (_0x4b18e0 === "/api/stats" && _0x363f75.method === "GET") {
    let _0x3937a1 = await $r(_0x54a0b5);
    Be(_0x54a0b5, _0xc352f7, 48e4);
    return g(_0x3937a1);
  }
  if (_0x4b18e0 === "/api/users" && _0x363f75.method === "GET") {
    let _0x134dcf = [];
    let _0x1ef50c = await Mt(_0x54a0b5);
    let _0x2cc56d = 0;
    let _0x53aa57 = 0;
    let _0x452c94 = 0;
    let _0x219a44 = 0;
    let _0x2434b8 = 0;
    let _0x362097 = 0;
    let _0xb346f4 = Date.now();
    for (let _0x43fbcc of _0x5d412b.users) {
      let _0x46fc85 = await nt(_0x54a0b5, _0x43fbcc.uuid);
      let _0x552674 = _0x46fc85.up + _0x46fc85.down;
      _0x2cc56d += _0x46fc85.up;
      _0x53aa57 += _0x46fc85.down;
      if (_0x43fbcc.quota > 0) {
        _0x362097 += _0x43fbcc.quota;
      }
      if (_0x43fbcc.enabled === false) {
        _0x2434b8++;
      } else if (_0x43fbcc.expiry && _0xb346f4 >= _0x43fbcc.expiry) {
        _0x219a44++;
      }
      let _0x28ae3c = _0x43fbcc.enabled !== false && (!_0x43fbcc.expiry || !(_0xb346f4 >= _0x43fbcc.expiry)) && (!(_0x43fbcc.quota > 0) || !(_0x552674 >= _0x43fbcc.quota));
      if (_0x28ae3c) {
        _0x452c94++;
      }
      _0x134dcf.push({
        name: _0x43fbcc.name,
        uuid: _0x43fbcc.uuid,
        subToken: _0x43fbcc.subToken,
        quota: _0x43fbcc.quota || 0,
        expiry: _0x43fbcc.expiry || 0,
        speed: _0x43fbcc.speed || 0,
        ports: _0x43fbcc.ports || [],
        operator: _0x43fbcc.operator || "",
        fp: dt(_0x43fbcc.fp),
        enabled: _0x43fbcc.enabled !== false,
        note: _0x43fbcc.note || "",
        createdAt: _0x43fbcc.createdAt || 0,
        up: _0x46fc85.up,
        down: _0x46fc85.down,
        total: _0x552674,
        pct: _0x43fbcc.quota > 0 ? Math.min(100, Math.round(_0x552674 * 100 / _0x43fbcc.quota)) : 0,
        live: _0x28ae3c,
        conns: _0x1ef50c.p && _0x1ef50c.p[_0x43fbcc.uuid] || 0,
        tunnels: _0x1ef50c.c && _0x1ef50c.c[_0x43fbcc.uuid] || 0,
        maxConn: _0x43fbcc.maxConn || 10
      });
    }
    const _0x2c6c10 = {
      users: _0x134dcf,
      totals: {},
      serverTime: _0xb346f4,
      tlsPorts: _0x296f25.tlsPorts,
      plainPorts: _0x296f25.plainPorts,
      operators: Zt,
      fingerprints: te,
      host: _0x41b814.hostname
    };
    _0x2c6c10.totals.count = _0x134dcf.length;
    _0x2c6c10.totals.active = _0x452c94;
    _0x2c6c10.totals.expired = _0x219a44;
    _0x2c6c10.totals.disabled = _0x2434b8;
    _0x2c6c10.totals.quotaSum = _0x362097;
    _0x2c6c10.totals.up = _0x2cc56d;
    _0x2c6c10.totals.down = _0x53aa57;
    return g(_0x2c6c10);
  }
  if (_0x4b18e0 === "/api/users" && _0x363f75.method === "POST") {
    if (!_0x54a0b5.KV) {
      return g({
        error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
      }, 400);
    }
    _0x5d412b = await I(_0x54a0b5, true);
    let _0x516d7b = await F(_0x363f75);
    let _0x5be7b5 = String(_0x516d7b && _0x516d7b.name || "").trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(_0x5be7b5)) {
      return g({
        error: "\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC: \u06F2 \u062A\u0627 \u06F2\u06F4 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0644\u0627\u062A\u06CC\u0646/\u0639\u062F\u062F/\u062E\u0637 \u062A\u06CC\u0631\u0647"
      }, 400);
    }
    if (_0x5d412b.users.some(function(_0xee783d) {
      return _0xee783d.name === _0x5be7b5;
    })) {
      return g({
        error: "\u0627\u06CC\u0646 \u0646\u0627\u0645 \u0642\u0628\u0644\u0627\u064B \u062B\u0628\u062A \u0634\u062F\u0647 \u0627\u0633\u062A"
      }, 400);
    }
    if (_0x5d412b.users.length >= 200) {
      return g({
        error: "\u062D\u062F\u0627\u06A9\u062B\u0631 \u06F2\u06F0\u06F0 \u06A9\u0627\u0631\u0628\u0631"
      }, 400);
    }
    let _0x403c27 = Math.max(0, Math.min(1e15, +_0x516d7b.quota || 0));
    let _0x21b1d2 = Math.max(0, Math.min(41024448e5, +_0x516d7b.expiry || 0));
    let _0x3779aa = Math.max(0, Math.min(1e4, +_0x516d7b.speed || 0));
    let _0x4f8863 = Math.max(1, Math.min(50, Math.round(+_0x516d7b.maxConn || 10)));
    let _0x2bf63a = Ht(_0x516d7b.ports, []);
    let _0x478ecf = String(_0x516d7b.note || "").slice(0, 200);
    let _0x5313f5 = Jt(_0x516d7b.operator);
    let _0x3a063a = dt(_0x516d7b.fp);
    let _0x5720bb = bt(_0x5be7b5, null, {
      quota: _0x403c27,
      expiry: _0x21b1d2,
      speed: _0x3779aa,
      maxConn: _0x4f8863,
      ports: _0x2bf63a,
      note: _0x478ecf,
      operator: _0x5313f5,
      fp: _0x3a063a
    });
    _0x5d412b.users.push(_0x5720bb);
    try {
      await lt(_0x54a0b5, _0x5d412b);
    } catch (_0x8a42f9) {
      _0x5d412b.users.pop();
      return g({
        error: J(_0x8a42f9)
      }, 500);
    }
    const _0x4fe191 = {
      ok: true,
      user: _0x5720bb
    };
    return g(_0x4fe191);
  }
  let _0x40c183 = _0x4b18e0.match(/^\/api\/users\/([a-zA-Z0-9_-]{2,24})$/);
  if (_0x40c183) {
    let _0x137542 = _0x40c183[1];
    _0x5d412b = await I(_0x54a0b5, true);
    let _0x2996d7 = _0x5d412b.users.findIndex(function(_0x12ff31) {
      return _0x12ff31.name === _0x137542;
    });
    if (_0x2996d7 < 0) {
      return g({
        error: "\u06A9\u0627\u0631\u0628\u0631 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F"
      }, 404);
    }
    let _0x1461a9 = _0x5d412b.users[_0x2996d7];
    if (_0x363f75.method === "PUT") {
      if (!_0x54a0b5.KV) {
        return g({
          error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
        }, 400);
      }
      let _0x557699 = await F(_0x363f75);
      let _0x2b54a4 = Object.assign({}, _0x1461a9);
      if ("quota" in _0x557699) {
        _0x1461a9.quota = Math.max(0, Math.min(1e15, +_0x557699.quota || 0));
      }
      if ("expiry" in _0x557699) {
        _0x1461a9.expiry = Math.max(0, Math.min(41024448e5, +_0x557699.expiry || 0));
      }
      if ("speed" in _0x557699) {
        _0x1461a9.speed = Math.max(0, Math.min(1e4, +_0x557699.speed || 0));
      }
      if ("maxConn" in _0x557699) {
        _0x1461a9.maxConn = Math.max(1, Math.min(50, Math.round(+_0x557699.maxConn || 10)));
      }
      if ("ports" in _0x557699) {
        _0x1461a9.ports = Ht(_0x557699.ports, []);
      }
      if ("note" in _0x557699) {
        _0x1461a9.note = String(_0x557699.note || "").slice(0, 200);
      }
      if ("operator" in _0x557699) {
        _0x1461a9.operator = Jt(_0x557699.operator);
      }
      if ("fp" in _0x557699) {
        _0x1461a9.fp = dt(_0x557699.fp);
      }
      if ("enabled" in _0x557699) {
        _0x1461a9.enabled = !!_0x557699.enabled;
      }
      try {
        await lt(_0x54a0b5, _0x5d412b);
      } catch (_0x14256f) {
        _0x5d412b.users[_0x2996d7] = _0x2b54a4;
        return g({
          error: J(_0x14256f)
        }, 500);
      }
      const _0x31bee3 = {
        ok: true,
        user: _0x1461a9
      };
      return g(_0x31bee3);
    }
    if (_0x363f75.method === "DELETE") {
      if (!_0x54a0b5.KV) {
        return g({
          error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
        }, 400);
      }
      _0x5d412b.users.splice(_0x2996d7, 1);
      try {
        await lt(_0x54a0b5, _0x5d412b);
      } catch (_0x10852a) {
        return g({
          error: J(_0x10852a)
        }, 500);
      }
      try {
        if (_0x54a0b5.KV) {
          E("d");
          await _0x54a0b5.KV.delete(Ut(_0x1461a9.uuid));
        }
      } catch (_0x780699) {
        R(_0x780699);
      }
      Ce(_0x1461a9.uuid);
      return g({
        ok: true
      });
    }
    if (_0x363f75.method === "POST") {
      if (!_0x54a0b5.KV) {
        return g({
          error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
        }, 400);
      }
      let _0x1b0262 = await F(_0x363f75);
      let _0x4213f5 = _0x1b0262 && _0x1b0262.action || "";
      if (_0x4213f5 === "toggle") {
        _0x1461a9.enabled = _0x1461a9.enabled === false;
      } else if (_0x4213f5 === "reset") {
        Ce(_0x1461a9.uuid);
        try {
          E("w");
          await _0x54a0b5.KV.put(Ut(_0x1461a9.uuid), JSON.stringify({
            up: 0,
            down: 0
          }));
        } catch (_0x540c88) {
          R(_0x540c88);
        }
      } else if (_0x4213f5 === "regen-uuid") {
        _0x1461a9.uuid = crypto.randomUUID();
      } else if (_0x4213f5 === "regen-sub") {
        _0x1461a9.subToken = pt(10);
      } else {
        return g({
          error: "\u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u0627\u0645\u0634\u062E\u0635"
        }, 400);
      }
      try {
        await lt(_0x54a0b5, _0x5d412b);
      } catch (_0x333b27) {
        return g({
          error: J(_0x333b27)
        }, 500);
      }
      const _0x188e82 = {
        ok: true,
        user: _0x1461a9
      };
      return g(_0x188e82);
    }
  }
  if (_0x4b18e0 === "/api/userlinks" && _0x363f75.method === "GET") {
    let _0xe94812 = _0x41b814.searchParams.get("name") || "";
    let _0x5dc66f = _0x5d412b.users.find(function(_0x1ba77b) {
      return _0x1ba77b.name === _0xe94812;
    });
    if (!_0x5dc66f) {
      _0x5d412b = await I(_0x54a0b5, true);
      _0x5dc66f = _0x5d412b.users.find(function(_0x2d8afe) {
        return _0x2d8afe.name === _0xe94812;
      });
    }
    if (!_0x5dc66f) {
      return g({
        error: "\u06A9\u0627\u0631\u0628\u0631 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F"
      }, 404);
    }
    let _0x38c52a = Fe(_0x5dc66f, _0x296f25, _0x41b814.hostname).map(function(_0x1bac97) {
      let _0xac3ab4 = _0x1bac97.indexOf("#");
      return {
        name: _0xac3ab4 > 0 ? decodeURIComponent(_0x1bac97.slice(_0xac3ab4 + 1)) : "config",
        uri: _0x1bac97
      };
    });
    return g({
      name: _0x5dc66f.name,
      uuid: _0x5dc66f.uuid,
      links: _0x38c52a,
      subUrl: _0x41b814.origin + "/sub?token=" + _0x5dc66f.subToken,
      webUrl: _0x41b814.origin + "/sub?token=" + _0x5dc66f.subToken + "&web=1"
    });
  }
  if (_0x4b18e0 === "/api/settings" && _0x363f75.method === "POST") {
    let _0x42b368 = await F(_0x363f75) || {};
    if (["tlsPorts", "plainPorts", "telegram", "subToken"].some(function(_0x1fcc8a) {
      return _0x1fcc8a in _0x42b368;
    })) {
      return g({
        error: "\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u060C \u062A\u0644\u06AF\u0631\u0627\u0645 \u0648 \u062A\u0648\u06A9\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0642\u0641\u0644 \u0647\u0633\u062A\u0646\u062F \u2014 \u0641\u0642\u0637 \u0631\u0645\u0632\u060C \u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627 \u0648 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627 \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631\u0646\u062F"
      }, 403);
    }
    if ("pass" in _0x42b368) {
      if (!_0x54a0b5.KV) {
        return g({
          error: "\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
        }, 400);
      }
      let _0x471e36 = String(_0x42b368.pass || "").trim();
      if (_0x471e36.length < 5 || _0x471e36.length > 64) {
        return g({
          error: "\u0631\u0645\u0632 \u0628\u0627\u06CC\u062F \u06F5 \u062A\u0627 \u06F6\u06F4 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"
        }, 400);
      }
      try {
        const _0x2aa8f6 = {
          panelPass: _0x471e36
        };
        await W(_0x54a0b5, Object.assign({}, _0x296f25, _0x2aa8f6));
      } catch (_0x1b9826) {
        return g({
          error: J(_0x1b9826)
        }, 500);
      }
      const _0x1f3958 = {
        ok: true
      };
      return g(_0x1f3958);
    }
    if (Array.isArray(_0x42b368.proxyips) || Array.isArray(_0x42b368.addresses)) {
      if (!_0x54a0b5.KV) {
        return g({
          error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
        }, 400);
      }
      let _0x1eba4f = Object.assign({}, _0x296f25);
      if (Array.isArray(_0x42b368.proxyips)) {
        _0x1eba4f.proxyips = se(_0x42b368.proxyips, 30);
      }
      if (Array.isArray(_0x42b368.addresses)) {
        _0x1eba4f.addresses = se(_0x42b368.addresses, 30);
      }
      try {
        await W(_0x54a0b5, _0x1eba4f);
      } catch (_0x38f34b) {
        return g({
          error: J(_0x38f34b)
        }, 500);
      }
      const _0x130fb9 = {
        ok: true,
        proxyips: _0x1eba4f.proxyips,
        addresses: _0x1eba4f.addresses
      };
      return g(_0x130fb9);
    }
    if ("theme" in _0x42b368) {
      let _0x18fa8d = Yt(_0x42b368.theme);
      if (!_0x18fa8d) {
        return g({
          error: "\u062A\u0645 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A"
        }, 400);
      }
      _0x296f25.theme = _0x18fa8d;
      if (_0x54a0b5.KV) {
        try {
          await W(_0x54a0b5, _0x296f25);
        } catch (_0x34c24c) {
          return g({
            error: J(_0x34c24c)
          }, 500);
        }
      }
      const _0x2f5e27 = {
        ok: true,
        theme: _0x18fa8d
      };
      return g(_0x2f5e27);
    }
    return g({
      error: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A"
    }, 400);
  }
  if (_0x4b18e0 === "/api/secret" && _0x363f75.method === "POST") {
    if (!_0x54a0b5.KV) {
      return g({
        error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F KV \u0627\u0633\u062A"
      }, 400);
    }
    let _0x1d2556 = await F(_0x363f75);
    if (_0x1d2556.action === "pass") {
      let _0x2b333 = String(_0x1d2556.value || "").trim();
      if (_0x2b333.length < 5 || _0x2b333.length > 64) {
        return g({
          error: "\u0631\u0645\u0632 \u0628\u0627\u06CC\u062F \u06F5 \u062A\u0627 \u06F6\u06F4 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F"
        }, 400);
      }
      try {
        const _0x32a143 = {
          panelPass: _0x2b333
        };
        await W(_0x54a0b5, Object.assign({}, _0x296f25, _0x32a143));
      } catch (_0x597189) {
        return g({
          error: J(_0x597189)
        }, 500);
      }
      const _0x57ca06 = {
        ok: true
      };
      return g(_0x57ca06);
    }
    if (_0x1d2556.action === "subtoken") {
      return g({
        error: "\u062A\u063A\u06CC\u06CC\u0631 \u062A\u0648\u06A9\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u062F\u06CC\u0631 \u0642\u0641\u0644 \u0634\u062F\u0647 \u0627\u0633\u062A"
      }, 403);
    } else {
      return g({
        error: "unknown action"
      }, 400);
    }
  }
  if (_0x4b18e0 === "/api/geoip" && _0x363f75.method === "POST") {
    let _0x57201e = await F(_0x363f75);
    let _0x11a1fd = Array.isArray(_0x57201e.hosts) ? _0x57201e.hosts.map(Y).filter(Boolean).slice(0, 40) : [];
    let _0x24248f = {};
    await Promise.all(_0x11a1fd.map(async function(_0x24f808) {
      _0x24248f[_0x24f808] = await ka(_0x24f808);
    }));
    return g({
      ok: true,
      geo: _0x24248f
    });
  }
  if (_0x4b18e0 === "/api/proxytest" && _0x363f75.method === "POST") {
    let _0x3feb9a = await F(_0x363f75);
    let _0x10f4e2 = me(Y(_0x3feb9a.proxyip));
    if (!_0x10f4e2.h) {
      return g({
        error: "empty"
      }, 400);
    }
    let _0x4d2703 = Date.now();
    try {
      const _0x93f06 = {
        hostname: _0x10f4e2.h,
        port: _0x10f4e2.p || 443
      };
      let _0x102db7 = Wa(_0x93f06);
      await _0x102db7.opened;
      try {
        _0x102db7.close();
      } catch {
      }
      return g({
        ok: true,
        ms: Date.now() - _0x4d2703
      });
    } catch (_0x22a1c4) {
      return g({
        ok: false,
        err: String(_0x22a1c4 && _0x22a1c4.message || _0x22a1c4)
      });
    }
  }
  if (_0x4b18e0 === "/api/mtproto" && _0x363f75.method === "POST") {
    let _0x1622c6 = await F(_0x363f75) || {};
    let _0x43f6ee = Math.max(1, Math.min(10, +_0x1622c6.count || 6));
    let _0x2e48fa = await je(_0x43f6ee, _0x1622c6.avoid || "");
    if (!_0x2e48fa.best) {
      return g({
        error: "\u0633\u0631\u0648\u0631\u06CC \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u0628\u0648\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F"
      }, 503);
    }
    let _0x52d9e0 = Pe(_0x2e48fa.best.server, _0x2e48fa.best.port, _0x2e48fa.best.secret);
    const _0xb58964 = {
      ok: true,
      best: _0x2e48fa.best,
      links: _0x52d9e0,
      tested: _0x2e48fa.tested,
      channel: _0x296f25.telegram || z
    };
    return g(_0xb58964);
  }
  const _0x37b060 = {
    connected: !!_0x296f25.tgBot,
    bot: _0x296f25.tgBotUser || null,
    admin: _0x296f25.tgBotAdmin || 0,
    webhook: _0x296f25.tgBotUrl || "",
    channel: _0x296f25.telegram || z
  };
  if (_0x4b18e0 === "/api/tgbot" && _0x363f75.method === "GET") {
    return g(_0x37b060);
  }
  if (_0x4b18e0 === "/api/tgbot" && _0x363f75.method === "POST") {
    if (!_0x54a0b5.KV) {
      return g({
        error: "\u0627\u06CC\u0646 \u0639\u0645\u0644\u06CC\u0627\u062A \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u062A\u0635\u0627\u0644 KV \u0627\u0633\u062A"
      }, 400);
    }
    let _0x26fc2d = await F(_0x363f75) || {};
    const _0x412f13 = {
      drop_pending_updates: false
    };
    if (_0x26fc2d.action === "disconnect") {
      if (_0x296f25.tgBot) {
        await rt(_0x296f25.tgBot, "deleteWebhook", _0x412f13);
      }
      _0x296f25.tgBot = "";
      _0x296f25.tgBotSecret = "";
      _0x296f25.tgBotHookToken = "";
      _0x296f25.tgBotUser = null;
      _0x296f25.tgBotUrl = "";
      _0x296f25.tgBotAdmin = 0;
      await W(_0x54a0b5, _0x296f25);
      return g({
        ok: true,
        connected: false
      });
    }
    if (_0x26fc2d.action === "reset-admin") {
      _0x296f25.tgBotAdmin = 0;
      await W(_0x54a0b5, _0x296f25);
      return g({
        ok: true,
        admin: 0
      });
    }
    let _0x499914 = pa(_0x26fc2d.token);
    if (!/^\d{2,}:[0-9A-Za-z_\-]{20,}$/.test(_0x499914)) {
      return g({
        error: "\u0641\u0631\u0645\u062A \u062A\u0648\u06A9\u0646 \u062F\u0631\u0633\u062A \u0646\u06CC\u0633\u062A \u2014 \u062A\u0648\u06A9\u0646 \u0648\u0627\u0642\u0639\u06CC \u0634\u06A9\u0644 123456789:AAHxxx \u0627\u0633\u062A \u0648 \u062F\u0648\u0646\u0642\u0637\u0647 \u062F\u0627\u0631\u062F\u061B \u0622\u0646 \u0631\u0627 \u06A9\u0627\u0645\u0644 \u0648 \u0628\u062F\u0648\u0646 \u062A\u063A\u06CC\u06CC\u0631 \u0627\u0632 @BotFather \u06A9\u067E\u06CC \u06A9\u0646\u06CC\u062F"
      }, 400);
    }
    let _0x158e27 = await rt(_0x499914, "getMe", {});
    if (!_0x158e27.ok || !_0x158e27.result) {
      return g({
        error: "\u062A\u0644\u06AF\u0631\u0627\u0645 \u0627\u06CC\u0646 \u062A\u0648\u06A9\u0646 \u0631\u0627 \u0642\u0628\u0648\u0644 \u0646\u06A9\u0631\u062F: " + (_0x158e27.error || "\u0646\u0627\u0645\u0634\u062E\u0635")
      }, 400);
    }
    let _0x29218e = pt(16);
    let _0x5e60ed = pt(24);
    let _0x504f72 = _0x41b814.origin + "/tgbot/" + _0x29218e;
    let _0x2623b0 = await rt(_0x499914, "setWebhook", {
      url: _0x504f72,
      secret_token: _0x5e60ed,
      allowed_updates: ["message", "callback_query"],
      drop_pending_updates: true
    });
    const _0x279156 = {
      id: _0x158e27.result.id,
      username: _0x158e27.result.username || "",
      first_name: _0x158e27.result.first_name || ""
    };
    if (_0x2623b0.ok) {
      _0x296f25.tgBot = _0x499914;
      _0x296f25.tgBotSecret = _0x29218e;
      _0x296f25.tgBotHookToken = _0x5e60ed;
      _0x296f25.tgBotUser = _0x279156;
      _0x296f25.tgBotUrl = _0x504f72;
      _0x296f25.tgBotAdmin ||= 0;
      await W(_0x54a0b5, _0x296f25);
      if (_0x296f25.tgBotAdmin) {
        _0xc352f7.waitUntil(rt(_0x499914, "sendMessage", {
          chat_id: _0x296f25.tgBotAdmin,
          text: "\u2705 \u0631\u0628\u0627\u062A \u067E\u0646\u0644 MASTER YOUSEF \u0645\u062C\u062F\u062F\u0627\u064B \u0648\u0635\u0644 \u0634\u062F.\n\u0628\u0631\u0627\u06CC \u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644 /status \u0628\u0632\u0646\u06CC\u062F."
        }));
      }
      return g({
        ok: true,
        connected: true,
        bot: _0x296f25.tgBotUser,
        webhook: _0x504f72,
        admin: _0x296f25.tgBotAdmin || 0
      });
    } else {
      return g({
        error: "\u062B\u0628\u062A webhook \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F: " + (_0x2623b0.error || "\u0646\u0627\u0645\u0634\u062E\u0635")
      }, 400);
    }
  }
  return g({
    error: "not found"
  }, 404);
}
async function Ba(_0x587aeb) {
  let _0x59bc41 = null;
  try {
    _0x59bc41 = JSON.parse(await _0x587aeb.KV.get(Ma) || "null");
  } catch {
    _0x59bc41 = null;
  }
  let _0x530465 = _0x59bc41 && _0x59bc41.version || N;
  let _0x1abb73 = _0x59bc41 && _0x59bc41.workerSize ? (_0x59bc41.workerSize / 1048576).toFixed(2) + " MB" : "\u2014";
  let _0x3f6274 = _0x59bc41 && _0x59bc41.builtAt || "\u2014";
  let _0x4d8405 = Ta.replace(/@@VER@@/g, _0x530465).replace(/@@SIZE@@/g, _0x1abb73).replace(/@@BUILT@@/g, _0x3f6274).replace(/@@TG@@/g, z || "https://t.me/vpnstan1");
  return new Response(_0x4d8405, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=120"
    }
  });
}
async function La(_0x1594ec, _0x383ad1) {
  let _0x55622a = Sa[(_0x383ad1 || "").toLowerCase()];
  if (!_0x55622a) {
    return new Response("Not Found", {
      status: 404
    });
  }
  let _0x2a596d = null;
  try {
    _0x2a596d = await _0x1594ec.KV.get(_0x55622a);
  } catch {
    _0x2a596d = null;
  }
  if (_0x2a596d == null) {
    return new Response("\u0641\u0627\u06CC\u0644 \u0647\u0646\u0648\u0632 \u062F\u0631 \u0645\u062E\u0632\u0646 \u062F\u0627\u0646\u0644\u0648\u062F \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A \u2014 \u06A9\u0645\u06CC \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.", {
      status: 503,
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  }
  let _0x4a2acb = _0x55622a === "asset:worker.js";
  const _0x342cba = {
    "content-type": _0x4a2acb ? "application/javascript; charset=utf-8" : "text/markdown; charset=utf-8",
    "content-disposition": _0x4a2acb ? 'attachment; filename="master-yousef-worker.js"' : 'inline; filename="README.md"',
    "cache-control": "public, max-age=300"
  };
  const _0x1d8aae = {
    headers: _0x342cba
  };
  return new Response(_0x2a596d, _0x1d8aae);
}
async function qa(_0x54bd81, _0x61eff, _0x26ed55) {
  let _0x32aa00 = await ce(_0x26ed55);
  let _0x530025 = _0x61eff.pathname.slice(7);
  if (!_0x32aa00.tgBotSecret || _0x530025 !== _0x32aa00.tgBotSecret) {
    return new Response("not found", {
      status: 404
    });
  }
  let _0x307aaa = _0x54bd81.headers.get("x-telegram-bot-api-secret-token") || "";
  if (_0x32aa00.tgBotHookToken && _0x307aaa !== _0x32aa00.tgBotHookToken) {
    return new Response("forbidden", {
      status: 403
    });
  }
  if (_0x54bd81.method !== "POST") {
    return new Response("ok", {
      status: 200
    });
  }
  let _0x31ca71 = null;
  try {
    _0x31ca71 = await _0x54bd81.json();
  } catch {
    const _0x243cfc = {
      ok: true
    };
    return g(_0x243cfc);
  }
  try {
    await Ka(_0x26ed55, _0x32aa00, _0x31ca71);
  } catch (_0x47ae48) {
    console.log("[master-yousef] tgbot err " + (_0x47ae48 && _0x47ae48.message || _0x47ae48));
  }
  const _0xa7a705 = {
    ok: true
  };
  return g(_0xa7a705);
}
function v(_0x4a85fa) {
  return String(_0x4a85fa).replace(/[0-9]/g, function(_0x57d31a) {
    return "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9"[+_0x57d31a];
  });
}
function Aa(_0xa03ea9) {
  _0xa03ea9 = +_0xa03ea9 || 0;
  if (_0xa03ea9 >= 1073741824) {
    return v((_0xa03ea9 / 1073741824).toFixed(2)) + " \u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A";
  } else if (_0xa03ea9 >= 1048576) {
    return v((_0xa03ea9 / 1048576).toFixed(1)) + " \u0645\u06AF\u0627\u0628\u0627\u06CC\u062A";
  } else if (_0xa03ea9 >= 1024) {
    return v((_0xa03ea9 / 1024).toFixed(1)) + " \u06A9\u06CC\u0644\u0648\u0628\u0627\u06CC\u062A";
  } else {
    return v(_0xa03ea9) + " \u0628\u0627\u06CC\u062A";
  }
}
function Ea(_0x147286) {
  try {
    return v(new Date(_0x147286 + 126e5).toISOString().slice(0, 10).replace(/-/g, "/"));
  } catch {
    return "\u2014";
  }
}
function We(_0xe08fa8) {
  return "tg_mem_" + _0xe08fa8;
}
function le(_0x2144b4) {
  return "tg_claim_" + _0x2144b4;
}
function Pt(_0x3cf3f0) {
  return "tg_game_" + _0x3cf3f0;
}
function de(_0x56a620) {
  return "tg_pts_" + _0x56a620;
}
function Pa(_0x5a165d) {
  return !!_0x5a165d && _0x5a165d.ok === 1 && _0x5a165d.ver === Xe;
}
function vt(_0x24a35e, _0x434407) {
  let _0x8d3d4b = Math.max(0, Math.min(10, Math.floor(_0x24a35e / _0x434407 * 10)));
  let _0xeb13c7 = "";
  for (let _0x4f0f2a = 0; _0x4f0f2a < 10; _0x4f0f2a++) {
    _0xeb13c7 += _0x4f0f2a < _0x8d3d4b ? "\u25B0" : "\u25B1";
  }
  return _0xeb13c7;
}
function at(_0x1a4a3e) {
  if (_0x1a4a3e >= 0) {
    return _0x1a4a3e;
  } else {
    return 0;
  }
}
async function H(_0x4a994f, _0x5121bc) {
  let _0x16fa67 = await st(_0x4a994f, de(_0x5121bc), 1);
  if (_0x16fa67.ok) {
    if (_0x16fa67.v && typeof _0x16fa67.v.p == "number") {
      return _0x16fa67.v.p;
    } else {
      return 0;
    }
  } else {
    return -1;
  }
}
async function za(_0x266abd, _0x3e4d06, _0x1b96da) {
  let _0x17764c = await st(_0x266abd, de(_0x3e4d06), 1);
  let _0x56813a = _0x17764c.ok && _0x17764c.v && typeof _0x17764c.v.p == "number" ? _0x17764c.v.p : 0;
  let _0x2d7bc2 = _0x56813a + _0x1b96da;
  if (_0x266abd.KV) {
    try {
      E("w");
      await _0x266abd.KV.put(de(_0x3e4d06), JSON.stringify({
        p: _0x2d7bc2,
        at: Date.now()
      }));
    } catch (_0x226445) {
      R(_0x226445);
      return {
        ok: false,
        total: _0x56813a,
        add: 0
      };
    }
  } else {
    return {
      ok: false,
      total: _0x56813a,
      add: 0
    };
  }
  const _0x2885b0 = {
    ok: true,
    total: _0x2d7bc2,
    add: _0x1b96da
  };
  return _0x2885b0;
}
async function Dt(_0x43ed5e, _0x5d7142) {
  let _0xfb85cc = 1 + Math.floor(Math.random() * 3);
  let _0x56fc6c = await za(_0x43ed5e, _0x5d7142, _0xfb85cc);
  if (_0x56fc6c.ok) {
    return {
      add: _0xfb85cc,
      total: _0x56fc6c.total,
      saved: true
    };
  } else {
    return {
      add: 0,
      total: _0x56fc6c.total,
      saved: false
    };
  }
}
function pe(_0x38db10) {
  if (!_0x38db10.saved) {
    return "\n\n\u{1F3C6} \u0628\u0631\u062F\u06CC! (\u0630\u062E\u06CC\u0631\u0647\u200C\u06CC \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0648\u0642\u062A\u0627\u064B \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F \u2014 \u0686\u0646\u062F \u0644\u062D\u0638\u0647 \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632\u06CC \u06A9\u0646)";
  }
  let _0x121e43 = "\n\n\u{1F3C6} <b>\u0628\u0631\u062F\u06CC! +" + v(_0x38db10.add) + " \u0627\u0645\u062A\u06CC\u0627\u0632</b> \u2014 \u0645\u062C\u0645\u0648\u0639: " + v(_0x38db10.total) + " \u0627\u0632 " + v(A) + "\n" + vt(_0x38db10.total, A);
  if (_0x38db10.total >= A) {
    _0x121e43 += "\n\u{1F389} \u0627\u0645\u062A\u06CC\u0627\u0632\u062A \u06A9\u0627\u0645\u0644 \u0634\u062F! \u062D\u0627\u0644\u0627 \u0627\u0632 \u0645\u0646\u0648 \xAB\u{1F381} \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646\xBB \u0631\u0627 \u0628\u0632\u0646.";
  }
  return _0x121e43;
}
function Ye(_0x3b4622) {
  let _0x2b57a5 = String(_0x3b4622 && _0x3b4622.message || _0x3b4622 || "");
  if (_0x2b57a5.indexOf("10048") > -1 || _0x2b57a5.indexOf("limit") > -1 || _0x2b57a5.indexOf("KV") > -1) {
    return "\u0633\u0647\u0645\u06CC\u0647\u200C\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u0627\u0645\u0631\u0648\u0632 \u067E\u0631 \u0634\u062F\u0647 \u0627\u0633\u062A \u2014 \u0641\u0631\u062F\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646.";
  } else {
    return "\u0633\u0627\u062E\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F \u2014 \u0686\u0646\u062F \u0644\u062D\u0638\u0647 \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646.";
  }
}
function ja() {
  let _0x7be121 = [];
  for (let _0x86ec0 = 0; _0x86ec0 < O.length; _0x86ec0 += 2) {
    _0x7be121.push(O.slice(_0x86ec0, _0x86ec0 + 2).map(function(_0x146b43) {
      return {
        text: "\u{1F4E2} " + _0x146b43.t,
        url: "https://t.me/" + _0x146b43.u
      };
    }));
  }
  _0x7be121.push([{
    text: "\u2705 \u0639\u0636\u0648 \u0634\u062F\u0645",
    callback_data: "joined"
  }, {
    text: "\u{1F504} \u0628\u0631\u0631\u0633\u06CC \u0645\u062C\u062F\u062F",
    callback_data: "joined"
  }]);
  return {
    inline_keyboard: _0x7be121
  };
}
function Ra(_0x2bcb05) {
  let _0x41bbc3 = "\u{1F510} <b>\u0633\u0644\u0627\u0645 " + Z(_0x2bcb05) + " \u0639\u0632\u06CC\u0632!</b>\n\n";
  _0x41bbc3 += "\u0628\u0631\u0627\u06CC \u0648\u0631\u0648\u062F \u0628\u0647 \u0631\u0628\u0627\u062A <b>MASTER YOUSEF</b> \u0628\u0627\u06CC\u062F \u0648\u0627\u0642\u0639\u0627\u064B \u062F\u0631 \u06A9\u0627\u0646\u0627\u0644 \u0632\u06CC\u0631 \u0639\u0636\u0648 \u0634\u0648\u06CC:\n\n";
  O.forEach(function(_0x132622, _0x4b3027) {
    _0x41bbc3 += v(_0x4b3027 + 1) + "\uFE0F\u20E3 " + _0x132622.t + " \u2014 @" + _0x132622.u + "\n";
  });
  _0x41bbc3 += "\n\u26A0\uFE0F \u0639\u0636\u0648\u06CC\u062A \u0634\u0645\u0627 \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u0628\u062F\u0648\u0646 \u0639\u0636\u0648\u06CC\u062A \u0648\u0627\u0642\u0639\u06CC \u062F\u0631 \u06A9\u0627\u0646\u0627\u0644\u060C \u062F\u06A9\u0645\u0647\u200C\u06CC \xAB\u0639\u0636\u0648 \u0634\u062F\u0645\xBB \u0639\u0628\u0648\u0631 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F.\n";
  _0x41bbc3 += "\n\u0628\u0639\u062F \u0627\u0632 \u0639\u0636\u0648\u06CC\u062A\u060C \u062F\u06A9\u0645\u0647\u200C\u06CC <b>\xAB\u2705 \u0639\u0636\u0648 \u0634\u062F\u0645\xBB</b> \u0631\u0627 \u0628\u0632\u0646.";
  return _0x41bbc3;
}
function Ze(_0x5b066c, _0x37670e) {
  let _0x465721 = [[{
    text: "\u{1F381} \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646",
    callback_data: "freecfg"
  }], [{
    text: "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646",
    callback_data: "score"
  }, {
    text: "\u{1F4CB} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0646",
    callback_data: "mycfg"
  }], [{
    text: "\u{1F3AE} \u0633\u0631\u06AF\u0631\u0645\u06CC \u0648 \u0628\u0627\u0632\u06CC",
    callback_data: "games"
  }], [{
    text: "\u{1F198} \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC",
    callback_data: "support"
  }, {
    text: "\u{1F465} \u0633\u0627\u0632\u0646\u062F\u06AF\u0627\u0646",
    callback_data: "builders"
  }]];
  if (_0x37670e) {
    _0x465721.push([{
      text: "\u{1F4CA} \u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644",
      callback_data: "status"
    }, {
      text: "\u{1F194} \u0634\u0646\u0627\u0633\u0647 \u0645\u0646",
      callback_data: "myid"
    }]);
  }
  _0x465721.push([{
    text: "\u{1F4E2} \u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC MASTER YOUSEF",
    url: _0x5b066c.telegram || z
  }]);
  return {
    inline_keyboard: _0x465721
  };
}
function zt(_0x3ceae7, _0x4bea3e, _0x32f259) {
  let _0x5cf1fd = at(_0x32f259);
  let _0x397b1b = "\u2728 <b>\u0633\u0644\u0627\u0645 " + Z(_0x3ceae7) + (_0x4bea3e ? " (\u0645\u062F\u06CC\u0631)" : "") + " \u0639\u0632\u06CC\u0632!</b>\n\n";
  _0x397b1b += "\u0628\u0647 \u0631\u0628\u0627\u062A \u0631\u0633\u0645\u06CC <b>\u067E\u0646\u0644 MASTER YOUSEF</b> \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC \u{1F6E1}\uFE0F\n\n";
  _0x397b1b += "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u062A\u0648: <b>" + v(_0x5cf1fd) + "</b> \u0627\u0632 " + v(A) + "  " + vt(_0x5cf1fd, A) + "\n";
  _0x397b1b += "\u{1F381} \u0628\u0627 " + v(A) + " \u0627\u0645\u062A\u06CC\u0627\u0632\u060C \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 <b>" + V.label + " \u0648 " + V.daysLabel + "</b> \u0645\u06CC\u200C\u06AF\u06CC\u0631\u06CC\n";
  _0x397b1b += "\u{1F3AE} \u0647\u0631 \u0628\u0631\u062F \u062F\u0631 \u0628\u0627\u0632\u06CC\u200C\u0647\u0627 = \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0627\u0646\u0633\u06CC\n";
  _0x397b1b += "\u{1F198} \u0647\u0631 \u0633\u0648\u0627\u0644\u06CC \u062F\u0627\u0634\u062A\u06CC\u060C \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u067E\u0627\u0633\u062E\u06AF\u0648 \u0627\u0633\u062A\n\n";
  _0x397b1b += "\u0627\u0632 \u0645\u0646\u0648\u06CC \u0632\u06CC\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u{1F447}";
  return _0x397b1b;
}
function Da(_0x22a753) {
  let _0x5845c5 = at(_0x22a753);
  return "\u{1F3AE} <b>\u0633\u0631\u06AF\u0631\u0645\u06CC \u0648 \u0628\u0627\u0632\u06CC</b>\n\n\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u062A\u0648: <b>" + v(_0x5845c5) + "</b> \u0627\u0632 " + v(A) + "  " + vt(_0x5845c5, A) + "\n\n\u{1F4A1} \u0647\u0631 \u0628\u0631\u062F = \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0627\u0646\u0633\u06CC \u2014 \u0628\u0627 " + v(A) + " \u0627\u0645\u062A\u06CC\u0627\u0632 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u06AF\u06CC\u0631!\n\n\u06CC\u06A9\u06CC \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u{1F447}";
}
function Je(_0x4f419e) {
  let _0x3c28a0 = Math.max(0, _0x4f419e);
  let _0x23f3f5 = Math.max(0, A - _0x3c28a0);
  let _0x29e10e = "\u{1F3C6} <b>\u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646</b>\n\n";
  _0x29e10e += vt(_0x3c28a0, A) + "\n";
  _0x29e10e += "\u2B50 \u0627\u0645\u062A\u06CC\u0627\u0632 \u062A\u0648: <b>" + v(_0x3c28a0) + "</b> \u0627\u0632 " + v(A) + "\n\n";
  if (_0x3c28a0 >= A) {
    _0x29e10e += "\u{1F389} \u062A\u0628\u0631\u06CC\u06A9! \u0627\u0645\u062A\u06CC\u0627\u0632 \u06A9\u0627\u0641\u06CC \u062F\u0627\u0631\u06CC \u2014 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 " + V.label + " \u0648 " + V.daysLabel + " \u0628\u0627\u0632 \u0634\u062F\u0647 \u0627\u0633\u062A!\n";
  } else {
    _0x29e10e += "\u{1F512} \u0628\u0631\u0627\u06CC \u0628\u0627\u0632 \u0634\u062F\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646\u060C <b>" + v(_0x23f3f5) + " \u0627\u0645\u062A\u06CC\u0627\u0632</b> \u062F\u06CC\u06AF\u0631 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC.\n";
  }
  _0x29e10e += "\n\u{1F4A1} \u0647\u0631 \u0628\u0631\u062F \u062F\u0631 \u0628\u0627\u0632\u06CC\u200C\u0647\u0627 = \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0627\u0646\u0633\u06CC\n\u{1F4A1} \u06A9\u0648\u0626\u06CC\u0632 \u062F\u0627\u0646\u0634 \u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u06CC\u0646 \u0631\u0627\u0647 \u0627\u0645\u062A\u06CC\u0627\u0632 \u06AF\u0631\u0641\u062A\u0646 \u0627\u0633\u062A (\u0647\u0631 \u062C\u0648\u0627\u0628 \u062F\u0631\u0633\u062A \u0627\u0645\u062A\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F!)";
  return _0x29e10e;
}
function tr() {
  return {
    inline_keyboard: [[{
      text: "\u{1F3AE} \u0628\u0627\u0632\u06CC \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632 \u06AF\u0631\u0641\u062A\u0646",
      callback_data: "games"
    }], [{
      text: "\u{1F381} \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF",
      callback_data: "freecfg"
    }, {
      text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
      callback_data: "menu"
    }]]
  };
}
function Ia(_0x3dbb16) {
  let _0x2719be = Math.max(0, _0x3dbb16);
  let _0x2efaad = Math.max(0, A - _0x2719be);
  let _0x50697a = "\u{1F512} <b>\u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0627 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0627\u0632 \u0645\u06CC\u200C\u0634\u0648\u062F!</b>\n\n";
  _0x50697a += vt(_0x2719be, A) + "\n";
  _0x50697a += "\u2B50 \u0627\u0645\u062A\u06CC\u0627\u0632 \u062A\u0648: <b>" + v(_0x2719be) + "</b> \u0627\u0632 " + v(A) + "\n\n";
  if (_0x2719be <= 0) {
    _0x50697a += "\u274C \u0627\u0645\u062A\u06CC\u0627\u0632 \u062A\u0648 \u0647\u0646\u0648\u0632 \u0635\u0641\u0631 \u0627\u0633\u062A \u2014 \u0628\u0627 \u0628\u0627\u0632\u06CC\u200C\u0647\u0627\u06CC \u0631\u0628\u0627\u062A \u0627\u0645\u062A\u06CC\u0627\u0632 \u062C\u0645\u0639 \u06A9\u0646!\n";
  } else {
    _0x50697a += "\u{1F3AF} \u062A\u0627 \u0628\u0627\u0632 \u0634\u062F\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u060C <b>" + v(_0x2efaad) + " \u0627\u0645\u062A\u06CC\u0627\u0632</b> \u062F\u06CC\u06AF\u0631 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC.\n";
  }
  _0x50697a += "\n\u{1F4A1} \u0647\u0631 \u0628\u0631\u062F = \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0627\u0646\u0633\u06CC. \u0628\u0631\u0648 \u0633\u0631\u0627\u063A \u0628\u0627\u0632\u06CC\u200C\u0647\u0627 \u{1F447}";
  return _0x50697a;
}
function Na() {
  return {
    inline_keyboard: [[{
      text: "\u{1F3AE} \u0628\u0627\u0632\u06CC \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632 \u06AF\u0631\u0641\u062A\u0646",
      callback_data: "games"
    }], [{
      text: "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646",
      callback_data: "score"
    }, {
      text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
      callback_data: "menu"
    }]]
  };
}
function tt() {
  return {
    inline_keyboard: [[{
      text: "\u{1F3B2} \u062A\u0627\u0633",
      callback_data: "g_dice"
    }, {
      text: "\u{1FA99} \u0634\u06CC\u0631 \u06CC\u0627 \u062E\u0637",
      callback_data: "g_coin"
    }], [{
      text: "\u{1F3C0} \u0628\u0633\u06A9\u062A\u0628\u0627\u0644",
      callback_data: "g_bball"
    }, {
      text: "\u{1F3AF} \u062F\u0627\u0631\u062A",
      callback_data: "g_dart"
    }], [{
      text: "\u{1F3B3} \u0628\u0648\u0644\u06CC\u0646\u06AF",
      callback_data: "g_bowl"
    }, {
      text: "\u{1F3B0} \u0627\u0633\u0644\u0627\u062A",
      callback_data: "g_slot"
    }], [{
      text: "\u270A \u0633\u0646\u06AF \u06A9\u0627\u063A\u0630 \u0642\u06CC\u0686\u06CC",
      callback_data: "g_rps"
    }, {
      text: "\u{1F522} \u062D\u062F\u0633 \u0639\u062F\u062F",
      callback_data: "g_num"
    }], [{
      text: "\u{1F9E0} \u06A9\u0648\u0626\u06CC\u0632 \u062F\u0627\u0646\u0634",
      callback_data: "g_quiz"
    }], [{
      text: "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646",
      callback_data: "score"
    }, {
      text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
      callback_data: "menu"
    }]]
  };
}
function er(_0x3154d4, _0xca6431) {
  return {
    inline_keyboard: [[{
      text: "\u{1F4C4} \u0635\u0641\u062D\u0647\u200C\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9",
      url: _0x3154d4 + "/sub?token=" + _0xca6431 + "&web=1"
    }], [{
      text: "\u{1F4D6} \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0627\u062A\u0635\u0627\u0644",
      callback_data: "guide"
    }, {
      text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
      callback_data: "menu"
    }]]
  };
}
function rr(_0xeb3a02, _0x5200d8) {
  let _0x5096f6 = ut[_0xeb3a02];
  return "\u{1F9E0} <b>\u0633\u0624\u0627\u0644 " + v(_0xeb3a02 + 1) + " \u0627\u0632 " + v(ut.length) + "</b> (\u06A9\u0648\u0626\u06CC\u0632: " + v(_0x5200d8) + ")\n\n" + Z(_0x5096f6.q);
}
function ar(_0x9775fc, _0x2a2b04) {
  let _0x377e87 = ut[_0x9775fc].a.map(function(_0x12b4f0, _0x58ae49) {
    return [{
      text: _0x12b4f0,
      callback_data: "qza:" + _0x9775fc + ":" + _0x2a2b04 + ":" + _0x58ae49
    }];
  });
  _0x377e87.push([{
    text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
    callback_data: "menu"
  }]);
  return {
    inline_keyboard: _0x377e87
  };
}
function nr(_0x21c5a1) {
  let _0x4eaef1 = String(_0x21c5a1 || "");
  return _0x4eaef1.indexOf("member list is inaccessible") > -1 || _0x4eaef1.indexOf("not a member") > -1 || _0x4eaef1.indexOf("chat not found") > -1;
}
async function Oa(_0x3aec14, _0x372675) {
  let _0x282aaa = [];
  let _0xd00bb2 = [];
  let _0x5e9870 = await Promise.all(O.map(function(_0x4bd8cd) {
    return rt(_0x3aec14, "getChatMember", {
      chat_id: "@" + _0x4bd8cd.u,
      user_id: _0x372675
    }).catch(function() {
      const _0x31bf20 = {
        ok: false,
        error: "network"
      };
      return _0x31bf20;
    });
  }));
  for (let _0x57d5ba = 0; _0x57d5ba < O.length; _0x57d5ba++) {
    let _0x2b2b0d = _0x5e9870[_0x57d5ba];
    if (_0x2b2b0d.ok && _0x2b2b0d.result && _0x2b2b0d.result.status) {
      let _0xaa4384 = _0x2b2b0d.result.status;
      if (_0xaa4384 !== "member" && _0xaa4384 !== "administrator" && _0xaa4384 !== "creator") {
        _0x282aaa.push(O[_0x57d5ba]);
      }
    } else {
      _0xd00bb2.push({
        u: O[_0x57d5ba].u,
        t: O[_0x57d5ba].t,
        err: _0x2b2b0d.error || "",
        nc: nr(_0x2b2b0d.error)
      });
    }
  }
  const _0xdeb3a0 = {
    missing: _0x282aaa,
    failed: _0xd00bb2
  };
  return _0xdeb3a0;
}
async function Ua(_0xd36d86, _0xffa2dd) {
  let _0x36413b = await Promise.all(O.map(function(_0x4d4d8a) {
    return rt(_0xd36d86, "getChatMember", {
      chat_id: "@" + _0x4d4d8a.u,
      user_id: _0xffa2dd
    }).catch(function() {
      const _0x4096c0 = {
        ok: false,
        error: "network"
      };
      return _0x4096c0;
    });
  }));
  return O.map(function(_0x18440b, _0x4289cf) {
    let _0x4a81c5 = _0x36413b[_0x4289cf];
    if (_0x4a81c5.ok && _0x4a81c5.result && _0x4a81c5.result.status) {
      let _0x421c63 = _0x4a81c5.result.status;
      let _0x267a3a = _0x421c63 === "member" || _0x421c63 === "administrator" || _0x421c63 === "creator";
      const _0x79f043 = {
        u: _0x18440b.u,
        ok: true,
        gate: true,
        member: _0x267a3a,
        status: _0x421c63
      };
      return _0x79f043;
    }
    return {
      u: _0x18440b.u,
      ok: false,
      gate: false,
      nc: nr(_0x4a81c5.error),
      err: _0x4a81c5.error || ""
    };
  });
}
function Ha(_0x578bfc) {
  let _0x54d9f5 = "\u{1F6E0} <b>\u0648\u0636\u0639\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u0631\u0628\u0627\u062A \u0628\u0647 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627</b>\n\n";
  _0x54d9f5 += "\u062A\u0627 \u0648\u0642\u062A\u06CC \u0631\u0628\u0627\u062A \u062F\u0627\u062E\u0644 \u0647\u0631 \u06F4 \u06A9\u0627\u0646\u0627\u0644 \u0627\u0636\u0627\u0641\u0647 \u0646\u0634\u0648\u062F\u060C \u062A\u0644\u06AF\u0631\u0627\u0645 \u0627\u062C\u0627\u0632\u0647\u200C\u06CC \u0628\u0631\u0631\u0633\u06CC \u0639\u0636\u0648\u06CC\u062A \u0646\u0645\u06CC\u200C\u062F\u0647\u062F \u0648 \u06AF\u06CC\u062A \u0647\u0645\u0647 \u0631\u0627 \u0628\u0644\u0627\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F.\n\n";
  _0x54d9f5 += "<b>\u0631\u0627\u0647 \u0627\u062A\u0635\u0627\u0644 (\u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0646\u0627\u0644 \u274C):</b>\n";
  _0x54d9f5 += "1\uFE0F\u20E3 \u06A9\u0627\u0646\u0627\u0644 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646 \u2192 \u0631\u0648\u06CC \u0646\u0627\u0645 \u06A9\u0627\u0646\u0627\u0644 \u0628\u0632\u0646\n";
  _0x54d9f5 += "2\uFE0F\u20E3 \xAB\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0646\u0627\u0644\xBB \u2192 Administrators\n";
  _0x54d9f5 += "3\uFE0F\u20E3 \xAB\u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u062F\u06CC\u0631\xBB \u2192 \u062C\u0633\u062A\u062C\u0648: @" + _0x578bfc + "\n";
  _0x54d9f5 += "4\uFE0F\u20E3 \u062F\u0633\u062A\u0631\u0633\u06CC\u200C\u0647\u0627 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0628\u0645\u0627\u0646\u062F \u2192 \u0630\u062E\u06CC\u0631\u0647\n\n";
  _0x54d9f5 += "\u0628\u0639\u062F \u0627\u0632 \u0647\u0631 \u06A9\u0627\u0646\u0627\u0644\u060C \u062F\u0648\u0628\u0627\u0631\u0647 <code>/gate</code> \u0631\u0627 \u0628\u0632\u0646 \u062A\u0627 \u2705 \u0634\u0648\u062F.";
  return _0x54d9f5;
}
async function Ga(_0x5482af, _0x5391f0) {
  let _0x565160 = await st(_0x5482af, le(_0x5391f0), 1);
  if (!_0x565160.ok || !_0x565160.v || !_0x565160.v.name) {
    return null;
  }
  let _0x18097e = (await I(_0x5482af)).users.find(function(_0x47c166) {
    return _0x47c166.name === _0x565160.v.name;
  });
  if (!_0x18097e || _0x18097e.subToken !== _0x565160.v.subToken) {
    try {
      if (_0x5482af.KV) {
        E("d");
        await _0x5482af.KV.delete(le(_0x5391f0));
      }
    } catch (_0x41d2b2) {
      R(_0x41d2b2);
    }
    return null;
  }
  return _0x565160.v;
}
async function Va(_0x1fa685, _0x572b1c, _0x57339, _0x3390cf) {
  if (!_0x1fa685.KV) {
    return {
      err: "\u067E\u0646\u0644 \u0628\u0647 \u0641\u0636\u0627\u06CC KV \u0648\u0635\u0644 \u0646\u06CC\u0633\u062A \u2014 \u0627\u0632 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u0646\u0644 \u0627\u062A\u0635\u0627\u0644 KV \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F."
    };
  }
  let _0x4adb90 = await I(_0x1fa685, true);
  if (_0x4adb90.users.length >= 200) {
    return {
      err: "\u0638\u0631\u0641\u06CC\u062A \u067E\u0646\u0644 \u067E\u0631 \u0627\u0633\u062A (\u062D\u062F\u0627\u06A9\u062B\u0631 \u06F2\u06F0\u06F0 \u06A9\u0627\u0631\u0628\u0631)."
    };
  }
  let _0x23dc2e = -1;
  let _0x2c3647 = false;
  _0x4adb90.users.forEach(function(_0xb1cbf0) {
    let _0x1d71f2 = /^tst(\d*)$/i.exec(_0xb1cbf0.name);
    if (_0x1d71f2) {
      if (_0x1d71f2[1] === "") {
        _0x2c3647 = true;
      } else {
        let _0x37388e = parseInt(_0x1d71f2[1], 10);
        if (_0x37388e > _0x23dc2e) {
          _0x23dc2e = _0x37388e;
        }
      }
    }
  });
  let _0x188554 = _0x23dc2e >= 0 ? "tst" + (_0x23dc2e + 1) : _0x2c3647 ? "tst1" : "tst";
  for (let _0x205f12 = 0; _0x205f12 < 6; _0x205f12++) {
    if (_0x4adb90.users.some(function(_0x4b58c1) {
      return _0x4b58c1.name.toLowerCase() === _0x188554.toLowerCase();
    })) {
      let _0x4950c9 = /^tst(\d+)$/i.exec(_0x188554);
      _0x188554 = "tst" + ((_0x4950c9 ? parseInt(_0x4950c9[1], 10) : 0) + 1);
      continue;
    }
    let _0x39fb9f = bt(_0x188554, null, {
      quota: V.quota,
      expiry: Date.now() + V.days * 864e5,
      note: "\u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645: " + _0x57339,
      maxConn: 10
    });
    _0x4adb90.users.push(_0x39fb9f);
    try {
      await lt(_0x1fa685, _0x4adb90);
    } catch (_0x5be8dc) {
      _0x4adb90.users.pop();
      return {
        err: Ye(_0x5be8dc)
      };
    }
    if (!(await I(_0x1fa685, true)).users.some(function(_0x3d3e72) {
      return _0x3d3e72.name === _0x39fb9f.name;
    })) {
      continue;
    }
    let _0x251215 = {
      name: _0x39fb9f.name,
      uuid: _0x39fb9f.uuid,
      subToken: _0x39fb9f.subToken,
      subUrl: _0x3390cf + "/sub?token=" + _0x39fb9f.subToken,
      exp: _0x39fb9f.expiry,
      at: Date.now()
    };
    try {
      if (_0x1fa685.KV) {
        E("w");
        await _0x1fa685.KV.put(le(_0x57339), JSON.stringify(_0x251215));
      }
    } catch (_0x5e3cdb) {
      R(_0x5e3cdb);
    }
    const _0x49ce2f = {
      ok: true,
      rec: _0x251215
    };
    return _0x49ce2f;
  }
  return {
    err: "\u0633\u0627\u062E\u062A \u0646\u0627\u0645 \u06CC\u06A9\u062A\u0627 \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F \u2014 \u0686\u0646\u062F \u0644\u062D\u0638\u0647 \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646."
  };
}
async function ir(_0x52d8fb, _0x29dc1e, _0x453ea2) {
  let _0x323e2b = _0x29dc1e.exp ? Math.max(0, Math.ceil((_0x29dc1e.exp - Date.now()) / 864e5)) : 0;
  let _0x1cdbcb = 0;
  try {
    let _0x452b06 = await nt(_0x52d8fb, _0x29dc1e.uuid);
    _0x1cdbcb = _0x452b06.up + _0x452b06.down;
  } catch {
  }
  let _0x4c8ccf = _0x453ea2 ? "\u{1F381} <b>\u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0634\u0645\u0627 \u0622\u0645\u0627\u062F\u0647 \u0634\u062F!</b> \u{1F389}\n" : "\u{1F4CB} <b>\u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0634\u0645\u0627</b>\n";
  _0x4c8ccf += "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n";
  _0x4c8ccf += "\u{1F4DB} \u0646\u0627\u0645: <code>" + Z(_0x29dc1e.name) + "</code>\n";
  _0x4c8ccf += "\u{1F4CA} \u062D\u062C\u0645: " + V.label + " \u2014 \u0645\u0635\u0631\u0641\u200C\u0634\u062F\u0647: " + Aa(_0x1cdbcb) + "\n";
  _0x4c8ccf += "\u{1F4C5} \u0627\u0639\u062A\u0628\u0627\u0631: " + V.daysLabel + " \u2014 \u0627\u0646\u0642\u0636\u0627: " + Ea(_0x29dc1e.exp) + " (" + v(_0x323e2b) + " \u0631\u0648\u0632 \u0645\u0627\u0646\u062F\u0647)\n";
  _0x4c8ccf += "\u{1F517} \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9:\n<code>" + Z(_0x29dc1e.subUrl) + "</code>\n\n";
  _0x4c8ccf += _0x453ea2 ? "\u{1F4A1} \u0644\u06CC\u0646\u06A9 \u0631\u0627 \u06A9\u067E\u06CC \u06A9\u0646 \u0648 \u0628\u0627 \xAB\u{1F4D6} \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0627\u062A\u0635\u0627\u0644\xBB \u0648\u0635\u0644 \u0634\u0648." : "\u{1F4A1} \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0641\u0642\u0637 \u06CC\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u062F\u0627\u0631\u062F.";
  return _0x4c8ccf;
}
async function ct(_0x5d0379, _0x1e66b2, _0x549746, _0x43a185, _0x41675b, _0x18a5d9) {
  const _0x3768e2 = {
    chat_id: _0x1e66b2,
    emoji: _0x43a185
  };
  let _0x37ef32 = await _0x549746("sendDice", _0x3768e2);
  if (!_0x37ef32.ok || !_0x37ef32.result || !_0x37ef32.result.dice) {
    return _0x549746("sendMessage", {
      chat_id: _0x1e66b2,
      text: "\u274C \u0627\u0631\u0633\u0627\u0644 \u0628\u0627\u0632\u06CC \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646.",
      reply_markup: _0x18a5d9
    });
  }
  let _0x36b99d = _0x37ef32.result.dice.value || 0;
  let _0x3ce848 = false;
  let _0x5de2e4;
  if (_0x41675b === "dice") {
    _0x3ce848 = _0x36b99d >= 5;
    _0x5de2e4 = _0x36b99d === 6 ? "\u{1F3B2} \u0634\u0634 \u0622\u0648\u0631\u062F\u06CC! \u0686\u0647 \u0634\u0627\u0646\u0633\u06CC \u{1F525}" : _0x3ce848 ? "\u{1F3B2} \u062A\u0627\u0633 \u062A\u0648: " + v(_0x36b99d) + " \u2014 \u0628\u0631\u062F! \u{1F44F}" : "\u{1F3B2} \u062A\u0627\u0633 \u062A\u0648: " + v(_0x36b99d) + " \u2014 \u0628\u062F\u0634\u0627\u0646\u0633\u06CC \u{1F605}";
  } else if (_0x41675b === "coin") {
    _0x3ce848 = _0x36b99d === 1;
    _0x5de2e4 = _0x3ce848 ? "\u{1FA99} \u0634\u06CC\u0631 (\u0631\u0648)! \u0628\u0631\u062F\u06CC \u{1F389}" : "\u{1FA99} \u062E\u0637 (\u067E\u0634\u062A)! \u0627\u06CC\u0646 \u062F\u0633\u062A \u0646\u0647 \u{1F605}";
  } else if (_0x41675b === "bball") {
    _0x3ce848 = _0x36b99d === 4 || _0x36b99d === 5;
    _0x5de2e4 = _0x3ce848 ? "\u{1F3C0} \u06AF\u0648\u0648\u0648\u0648\u0644! \u067E\u0631\u062A\u0627\u0628 \u0639\u0627\u0644\u06CC \u{1F525}" : "\u{1F3C0} \u0646\u0634\u062F \u06A9\u0647 \u0646\u0634\u062F \u{1F605} \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u067E\u0631\u062A\u0627\u0628 \u06A9\u0646";
  } else if (_0x41675b === "dart") {
    _0x3ce848 = _0x36b99d >= 4;
    _0x5de2e4 = _0x36b99d === 6 ? "\u{1F3AF} \u062E\u0627\u0644\u200C\u062E\u0627\u0644\u06CC! \u062A\u06CC\u0631\u0627\u0646\u062F\u0627\u0632 \u062D\u0631\u0641\u0647\u200C\u0627\u06CC \u{1F525}" : _0x3ce848 ? "\u{1F3AF} \u0627\u0645\u062A\u06CC\u0627\u0632 \u062F\u0627\u0631\u062A: " + v(_0x36b99d) + " \u2014 \u062A\u06CC\u0631\u062A \u0646\u0634\u0633\u062A \u{1F44F}" : "\u{1F3AF} \u0627\u0645\u062A\u06CC\u0627\u0632 \u062F\u0627\u0631\u062A: " + v(_0x36b99d) + " \u2014 \u062F\u0648\u0631 \u0627\u0632 \u0645\u0631\u06A9\u0632 \u{1F605}";
  } else if (_0x41675b === "bowl") {
    _0x3ce848 = _0x36b99d >= 4;
    _0x5de2e4 = _0x36b99d === 6 ? "\u{1F3B3} \u0627\u0633\u062A\u0631\u0627\u06CC\u06A9! \u0647\u0645\u0647\u200C\u06CC \u067E\u06CC\u0646\u200C\u0647\u0627 \u0627\u0641\u062A\u0627\u062F\u0646\u062F \u{1F525}" : _0x3ce848 ? "\u{1F3B3} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0648\u0644\u06CC\u0646\u06AF: " + v(_0x36b99d) + " \u2014 \u067E\u0631\u062A\u0627\u0628 \u062E\u0648\u0628 \u{1F44F}" : "\u{1F3B3} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0648\u0644\u06CC\u0646\u06AF: " + v(_0x36b99d) + " \u2014 \u067E\u06CC\u0646\u200C\u0647\u0627 \u0627\u06CC\u0633\u062A\u0627\u062F\u0646\u062F \u{1F605}";
  } else {
    _0x3ce848 = _0x36b99d === 64;
    _0x5de2e4 = _0x36b99d === 64 ? "\u{1F3B0} \u062C\u06A9\u067E\u0640\u0648\u0648\u0648\u0648\u062A! \u0633\u0647\u200C\u062A\u0627\u06CC \u06CC\u06A9\u0633\u0627\u0646 \u{1F911}\u{1F389}" : "\u{1F3B0} \u0627\u0633\u0644\u0627\u062A: " + v(_0x36b99d) + " \u2014 \u062C\u06A9\u067E\u0627\u062A = \u06F6\u06F4";
  }
  if (_0x3ce848) {
    let _0x57b3e4 = await Dt(_0x5d0379, _0x1e66b2);
    _0x5de2e4 += pe(_0x57b3e4);
  } else {
    let _0x1d3dfc = await H(_0x5d0379, _0x1e66b2);
    _0x5de2e4 += "\n\n\u{1F4A1} \u0627\u06CC\u0646 \u062F\u0633\u062A \u0628\u0631\u062F \u0646\u0628\u0648\u062F \u2014 \u0627\u0645\u062A\u06CC\u0627\u0632\u062A: " + v(at(_0x1d3dfc)) + " \u0627\u0632 " + v(A);
  }
  const _0x222b9e = {
    chat_id: _0x1e66b2,
    text: _0x5de2e4,
    reply_markup: _0x18a5d9
  };
  return _0x549746("sendMessage", _0x222b9e);
}
async function Ka(_0x56cba2, _0x54ab14, _0xbe0eb5) {
  let _0x1594a5 = _0x54ab14.tgBot;
  if (!_0x1594a5) {
    return;
  }
  let _0x445cd1 = _0xbe0eb5.message || _0xbe0eb5.edited_message;
  let _0x2e5d4e = _0xbe0eb5.callback_query;
  let _0x4a98fe = 0;
  let _0x23e886 = "";
  let _0x424495 = null;
  let _0x23ca6d = 0;
  if (_0x445cd1 && _0x445cd1.chat && _0x445cd1.chat.id > 0) {
    _0x4a98fe = _0x445cd1.chat.id;
    _0x23e886 = String(_0x445cd1.text || "").trim();
    _0x424495 = _0x445cd1.from || null;
    _0x23ca6d = _0x445cd1.message_id || 0;
  } else if (_0x2e5d4e && _0x2e5d4e.message && _0x2e5d4e.message.chat && _0x2e5d4e.message.chat.id > 0) {
    _0x4a98fe = _0x2e5d4e.message.chat.id;
    _0x23e886 = String(_0x2e5d4e.data || "");
    _0x424495 = _0x2e5d4e.from || null;
    _0x23ca6d = _0x2e5d4e.message && _0x2e5d4e.message.message_id || 0;
  }
  if (!_0x4a98fe) {
    return;
  }
  let _0x6d86e5 = _0x424495 && (_0x424495.first_name || _0x424495.username) ? _0x424495.first_name || "@" + _0x424495.username : "\u062F\u0648\u0633\u062A \u0645\u0646";
  let _0x2c40b1 = _0x54ab14.tgBotAdmin && _0x4a98fe === _0x54ab14.tgBotAdmin;
  let _0x987ea0 = __BASE || "https://localhost";
  try {
    let _0x37e12c = new URL(_0x54ab14.tgBotUrl || "");
    if (_0x37e12c.hostname) {
      _0x987ea0 = "https://" + _0x37e12c.hostname;
    }
  } catch {
  }
  let _0x4ff770 = /* @__PURE__ */ __name(function(_0x3e9e43, _0x2e6972) {
    return rt(_0x1594a5, _0x3e9e43, _0x2e6972 || {});
  }, "_0x4ff770");
  let _0x4a7d5c = /* @__PURE__ */ __name(function(_0x36185d, _0x1e6b5d) {
    const _0x2e9072 = {
      is_disabled: true
    };
    return _0x4ff770("sendMessage", Object.assign({
      chat_id: _0x4a98fe,
      text: _0x36185d,
      parse_mode: "HTML",
      link_preview_options: _0x2e9072
    }, _0x1e6b5d ? {
      reply_markup: _0x1e6b5d
    } : {}));
  }, "_0x4a7d5c");
  let _0x180c8d = /* @__PURE__ */ __name(async function(_0x474f41, _0x1ce214) {
    if (!_0x23ca6d) {
      return _0x4a7d5c(_0x474f41, _0x1ce214);
    }
    const _0x3e8e91 = {
      is_disabled: true
    };
    let _0x2bcaac = await _0x4ff770("editMessageText", {
      chat_id: _0x4a98fe,
      message_id: _0x23ca6d,
      text: _0x474f41,
      parse_mode: "HTML",
      link_preview_options: _0x3e8e91,
      reply_markup: _0x1ce214 || void 0
    });
    if (_0x2bcaac.ok) {
      return _0x2bcaac;
    } else {
      return _0x4a7d5c(_0x474f41, _0x1ce214);
    }
  }, "_0x180c8d");
  let _0x518fb4 = /* @__PURE__ */ __name(function(_0x2e28e2, _0x162267) {
    if (_0x2e5d4e && _0x23ca6d) {
      return _0x180c8d(_0x2e28e2, _0x162267);
    } else {
      return _0x4a7d5c(_0x2e28e2, _0x162267);
    }
  }, "_0x518fb4");
  let _0x14e67d = /* @__PURE__ */ __name(function(_0x4f66a4, _0x4a09a7) {
    if (_0x2e5d4e) {
      return _0x4ff770("answerCallbackQuery", {
        callback_query_id: _0x2e5d4e.id,
        text: _0x4f66a4 || "",
        show_alert: !!_0x4a09a7
      });
    } else {
      return null;
    }
  }, "_0x14e67d");
  let _0x352bcf = Ze(_0x54ab14, _0x2c40b1);
  let _0x13d8d2 = Ra(_0x6d86e5);
  let _0x71e508 = ja();
  if (!_0x54ab14.tgBotAdmin) {
    if (_0x2e5d4e) {
      return _0x14e67d("\u0627\u0648\u0644 \u06CC\u06A9 \u067E\u06CC\u0627\u0645 \u0628\u0647 \u0631\u0628\u0627\u062A \u0628\u0641\u0631\u0633\u062A");
    } else {
      _0x54ab14.tgBotAdmin = _0x4a98fe;
      await W(_0x56cba2, _0x54ab14);
      return _0x4a7d5c("\u{1F389} \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC \u0627\u062F\u0645\u06CC\u0646!\n\u0627\u06CC\u0646 \u0631\u0628\u0627\u062A \u0628\u0647 \u067E\u0646\u0644 <b>MASTER YOUSEF</b> \u0648\u0635\u0644 \u0634\u062F.\n\n\u0645\u0646\u0648\u06CC \u06A9\u0627\u0645\u0644 \u0648 \u062F\u0633\u062A\u0648\u0631\u0647\u0627:", Ze(_0x54ab14, true));
    }
  }
  let _0x194ea0 = true;
  if (!_0x2c40b1) {
    let _0x3c2734 = await st(_0x56cba2, We(_0x4a98fe), 1);
    _0x194ea0 = _0x3c2734.ok && Pa(_0x3c2734.v);
  }
  if (_0x2e5d4e) {
    if (!_0x194ea0) {
      if (_0x23e886 === "joined") {
        let _0x37ca4c = await Oa(_0x1594a5, _0x424495 ? _0x424495.id : _0x4a98fe);
        if (_0x37ca4c.missing.length || _0x37ca4c.failed.length) {
          let _0x239a08 = "";
          if (_0x37ca4c.missing.length) {
            _0x239a08 += "\u26D4 \u0647\u0646\u0648\u0632 \u0639\u0636\u0648 \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627 \u0646\u0634\u062F\u06CC:\n";
            _0x37ca4c.missing.forEach(function(_0xb8a692) {
              _0x239a08 += "\u{1F538} @" + _0xb8a692.u + "\n";
            });
          }
          let _0x22c64a = _0x37ca4c.failed.filter(function(_0x1ba03e) {
            return _0x1ba03e.nc;
          });
          let _0x21c8d9 = _0x37ca4c.failed.filter(function(_0x3ce9a6) {
            return !_0x3ce9a6.nc;
          });
          if (_0x22c64a.length) {
            if (_0x239a08) {
              _0x239a08 += "\n";
            }
            _0x239a08 += "\u{1F6E0} \u0627\u062A\u0635\u0627\u0644 \u0631\u0628\u0627\u062A \u0628\u0647 \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627 \u0647\u0646\u0648\u0632 \u062A\u0648\u0633\u0637 \u0645\u062F\u06CC\u0631 \u06A9\u0627\u0645\u0644 \u0646\u0634\u062F\u0647 \u2014 \u0628\u0647\u200C\u0632\u0648\u062F\u06CC \u0641\u0639\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F:\n";
            _0x22c64a.forEach(function(_0x27da32) {
              _0x239a08 += "\u{1F538} @" + _0x27da32.u + "\n";
            });
          }
          if (_0x21c8d9.length) {
            if (_0x239a08) {
              _0x239a08 += "\n";
            }
            _0x239a08 += "\u23F3 \u0628\u0631\u0631\u0633\u06CC \u0639\u0636\u0648\u06CC\u062A \u062F\u0631 \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627 \u0645\u0648\u0642\u062A\u0627\u064B \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F:\n";
            _0x21c8d9.forEach(function(_0x1b9856) {
              _0x239a08 += "\u{1F538} @" + _0x1b9856.u + "\n";
            });
          }
          _0x239a08 += "\n\u0644\u0637\u0641\u0627\u064B \u0628\u0639\u062F\u0627\u064B \u062F\u0648\u0628\u0627\u0631\u0647 \xAB\u2705 \u0639\u0636\u0648 \u0634\u062F\u0645\xBB \u0631\u0627 \u0628\u0632\u0646.";
          await _0x14e67d("\u26D4 \u062A\u0623\u06CC\u06CC\u062F \u0646\u0634\u062F");
          return _0x4a7d5c(_0x239a08, _0x71e508);
        }
        await _0x14e67d("\u0639\u0636\u0648\u06CC\u062A \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F \u2705");
        try {
          if (_0x56cba2.KV) {
            E("w");
            await _0x56cba2.KV.put(We(_0x4a98fe), JSON.stringify({
              ok: 1,
              ver: Xe,
              at: Date.now()
            }));
          }
        } catch (_0x34bf1a) {
          R(_0x34bf1a);
        }
        let _0x199337 = await H(_0x56cba2, _0x4a98fe);
        return _0x180c8d(zt(_0x6d86e5, _0x2c40b1, _0x199337), _0x352bcf);
      }
      return _0x14e67d("\u26D4 \u0627\u0648\u0644 \u0628\u0627\u06CC\u062F \u0639\u0636\u0648 \u0647\u0631 \u06F4 \u06A9\u0627\u0646\u0627\u0644 \u0634\u0648\u06CC!");
    }
    if (_0x23e886 === "joined") {
      await _0x14e67d("\u0642\u0628\u0644\u0627\u064B \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F\u0647 \u2705");
      let _0x2eb051 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(zt(_0x6d86e5, _0x2c40b1, _0x2eb051), _0x352bcf);
    }
    if (_0x23e886 === "menu") {
      await _0x14e67d("");
      let _0x576546 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(zt(_0x6d86e5, _0x2c40b1, _0x576546), _0x352bcf);
    }
    if (_0x23e886 === "score") {
      await _0x14e67d("");
      let _0x3debc9 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(Je(_0x3debc9), tr());
    }
    if (_0x23e886 === "status") {
      if (!_0x2c40b1) {
        return _0x14e67d("\u26D4 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631 \u067E\u0646\u0644");
      }
      await _0x14e67d("\u062F\u0631 \u062D\u0627\u0644 \u0645\u062D\u0627\u0633\u0628\u0647\u2026");
      let _0x3097d8 = await I(_0x56cba2, true);
      let _0x59e61b = await Mt(_0x56cba2);
      let _0x30968c = 0;
      Object.keys(_0x59e61b.p || {}).forEach(function(_0x1fe74d) {
        _0x30968c += _0x59e61b.p[_0x1fe74d];
      });
      let _0xea5512 = 0;
      let _0x56bccd = 0;
      _0x3097d8.users.forEach(function(_0x399b11) {
        if (_0x399b11.enabled === false || _0x399b11.expiry && Date.now() >= _0x399b11.expiry) {
          _0x56bccd++;
        } else {
          _0xea5512++;
        }
      });
      return _0x4a7d5c("\u{1F4CA} <b>\u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644 MASTER YOUSEF</b>\n\u{1F465} \u06A9\u0627\u0631\u0628\u0631\u0627\u0646: " + v(_0x3097d8.users.length) + " \u0646\u0641\u0631 (\u0641\u0639\u0627\u0644: " + v(_0xea5512) + " \u2014 \u0645\u0646\u0642\u0636\u06CC/\u062E\u0627\u0645\u0648\u0634: " + v(_0x56bccd) + ")\n\u{1F7E2} \u0645\u062A\u0635\u0644 \u0627\u0644\u0627\u0646: " + v(_0x30968c) + " \u0646\u0641\u0631\n\u2699\uFE0F \u0646\u0633\u062E\u0647: " + v(N) + "\n\u2601\uFE0F \u0645\u0648\u062A\u0648\u0631: Cloudflare Workers", _0x352bcf);
    }
    if (_0x23e886 === "myid") {
      return _0x4ff770("answerCallbackQuery", {
        callback_query_id: _0x2e5d4e.id,
        text: "\u0634\u0646\u0627\u0633\u0647 \u0634\u0645\u0627: " + _0x4a98fe,
        show_alert: true
      });
    }
    if (_0x23e886 === "support") {
      await _0x14e67d("");
      return _0x518fb4("\u{1F198} <b>\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0631\u0628\u0627\u062A MASTER YOUSEF</b>\n\n\u0628\u0631\u0627\u06CC \u06AF\u0632\u0627\u0631\u0634 \u0645\u0634\u06A9\u0644 \u06CC\u0627 \u0647\u0631 \u0633\u0648\u0627\u0644\u06CC\u060C \u0641\u0642\u0637 \u0627\u0632 \u0637\u0631\u06CC\u0642 \u0622\u06CC\u062F\u06CC \u0632\u06CC\u0631 \u0628\u0627 \u0645\u0627 \u062F\u0631 \u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627\u0634:\n\n\u{1F464} <code>@" + Xt + "</code>\n\n\u23F0 \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u062E\u06CC\u0644\u06CC \u0633\u0631\u06CC\u0639 \u067E\u0627\u0633\u062E \u0645\u06CC\u200C\u062F\u0647\u06CC\u0645.", {
        inline_keyboard: [[{
          text: "\u2709\uFE0F \u067E\u06CC\u0627\u0645 \u0628\u0647 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC",
          url: "https://t.me/" + Xt
        }], [{
          text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "builders") {
      await _0x14e67d("");
      let _0x1b9c81 = "\u{1F465} <b>\u0633\u0627\u0632\u0646\u062F\u06AF\u0627\u0646 \u0631\u0628\u0627\u062A \u0648 \u067E\u0646\u0644 MASTER YOUSEF</b>\n\n";
      X.forEach(function(_0x4633da) {
        _0x1b9c81 += _0x4633da.e + " " + _0x4633da.role + ": @" + _0x4633da.id + "\n";
      });
      _0x1b9c81 += "\n\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0628\u0627 \u2764\uFE0F \u2014 \u0627\u062C\u0631\u0627 \u0631\u0648\u06CC Cloudflare Workers";
      return _0x518fb4(_0x1b9c81, {
        inline_keyboard: [[{
          text: "\u{1F3C5} @" + X[0].id,
          url: "https://t.me/" + X[0].id
        }], [{
          text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "guide") {
      await _0x14e67d("");
      return _0x518fb4("\u{1F4D6} <b>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0633\u0631\u06CC\u0639 \u0627\u062A\u0635\u0627\u0644</b>\n\n1\uFE0F\u20E3 \u06CC\u06A9\u06CC \u0627\u0632 \u0628\u0631\u0646\u0627\u0645\u0647\u200C\u0647\u0627 \u0631\u0627 \u0646\u0635\u0628 \u06A9\u0646:\n\u{1F916} \u0627\u0646\u062F\u0631\u0648\u06CC\u062F: V2Box / Hiddify / v2rayNG\n\u{1F34E} \u0622\u06CC\u0641\u0648\u0646: V2Box / Streisand\n\u{1F4BB} \u0648\u06CC\u0646\u062F\u0648\u0632: V2rayN / Hiddify\n\n2\uFE0F\u20E3 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 \u0627\u0632 \xAB\u{1F4CB} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0646\xBB \u06A9\u067E\u06CC \u06A9\u0646\n3\uFE0F\u20E3 \u062F\u0631 \u0628\u0631\u0646\u0627\u0645\u0647: + \u2192 \xABImport from clipboard\xBB\n4\uFE0F\u20E3 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u0648 \u0648\u0635\u0644 \u0634\u0648 \u{1F680}", {
        inline_keyboard: [[{
          text: "\u{1F4CB} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0646",
          callback_data: "mycfg"
        }, {
          text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "freecfg" || _0x23e886 === "mycfg") {
      await _0x14e67d("\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC\u2026");
      let _0x455f5b = await Ga(_0x56cba2, _0x4a98fe);
      if (_0x455f5b) {
        return _0x518fb4(await ir(_0x56cba2, _0x455f5b, false), er(_0x987ea0, _0x455f5b.subToken));
      }
      if (_0x23e886 === "mycfg") {
        return _0x518fb4("\u{1F4CB} \u0647\u0646\u0648\u0632 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0646\u06AF\u0631\u0641\u062A\u06CC!\n\u0628\u0627 \u062C\u0645\u0639 \u06A9\u0631\u062F\u0646 " + v(A) + " \u0627\u0645\u062A\u06CC\u0627\u0632 \u0627\u0632 \u0628\u0627\u0632\u06CC\u200C\u0647\u0627\u060C \u06CC\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF <b>" + V.label + " " + V.daysLabel + "</b> \u0628\u06AF\u06CC\u0631 \u{1F447}", {
          inline_keyboard: [[{
            text: "\u{1F381} \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646",
            callback_data: "freecfg"
          }], [{
            text: "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646",
            callback_data: "score"
          }, {
            text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
            callback_data: "menu"
          }]]
        });
      }
      if (!_0x2c40b1) {
        let _0x1b2126 = await H(_0x56cba2, _0x4a98fe);
        if (_0x1b2126 < 0) {
          return _0x4a7d5c("\u26A0\uFE0F " + Ye(new Error("10048 KV")), _0x352bcf);
        }
        if (_0x1b2126 < A) {
          return _0x518fb4(Ia(_0x1b2126), Na());
        }
      }
      let _0x448c1e = await Va(_0x56cba2, _0x54ab14, _0x4a98fe, _0x987ea0);
      if (_0x448c1e.ok) {
        return _0x518fb4(await ir(_0x56cba2, _0x448c1e.rec, true), er(_0x987ea0, _0x448c1e.rec.subToken));
      } else {
        return _0x4a7d5c("\u26A0\uFE0F " + _0x448c1e.err, _0x352bcf);
      }
    }
    if (_0x23e886 === "games") {
      await _0x14e67d("");
      let _0xe32c1 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(Da(_0xe32c1), tt());
    }
    if (_0x23e886 === "g_dice") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "\u{1F3B2}", "dice", tt());
    }
    if (_0x23e886 === "g_coin") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "\u{1FA99}", "coin", tt());
    }
    if (_0x23e886 === "g_bball") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "\u{1F3C0}", "bball", tt());
    }
    if (_0x23e886 === "g_dart") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "\u{1F3AF}", "dart", tt());
    }
    if (_0x23e886 === "g_bowl") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "\u{1F3B3}", "bowl", tt());
    }
    if (_0x23e886 === "g_slot") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "\u{1F3B0}", "slot", tt());
    }
    if (_0x23e886 === "g_rps") {
      await _0x14e67d("");
      return _0x518fb4("\u270A <b>\u0633\u0646\u06AF\u060C \u06A9\u0627\u063A\u0630\u060C \u0642\u06CC\u0686\u06CC!</b>\n\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u2014 \u0645\u0646 \u0647\u0645\u0632\u0645\u0627\u0646 \u0627\u0646\u062A\u062E\u0627\u0628\u0645 \u0631\u0627 \u0645\u06CC\u200C\u06A9\u0646\u0645 \u{1F60F}\n\n\u0628\u0631\u062F = \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632!", {
        inline_keyboard: [[{
          text: "\u270A \u0633\u0646\u06AF",
          callback_data: "rps:u:r"
        }, {
          text: "\u270B \u06A9\u0627\u063A\u0630",
          callback_data: "rps:u:p"
        }, {
          text: "\u270C\uFE0F \u0642\u06CC\u0686\u06CC",
          callback_data: "rps:u:s"
        }], [{
          text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886.indexOf("rps:u:") === 0 && _0x23e886.length >= 7) {
      let _0x4082e3 = _0x23e886.charAt(6);
      let _0x148018 = "rps".charAt(Math.floor(Math.random() * 3));
      let _0x31ec85 = {
        r: "\u0633\u0646\u06AF \u270A",
        p: "\u06A9\u0627\u063A\u0630 \u270B",
        s: "\u0642\u06CC\u0686\u06CC \u270C\uFE0F"
      };
      let _0x8c574b = _0x4082e3 === "r" && _0x148018 === "s" || _0x4082e3 === "p" && _0x148018 === "r" || _0x4082e3 === "s" && _0x148018 === "p";
      let _0x152008;
      if (_0x4082e3 === _0x148018) {
        _0x152008 = "\u0645\u0633\u0627\u0648\u06CC \u0634\u062F! \u{1F91D}";
      } else if (_0x8c574b) {
        _0x152008 = "\u062A\u0648 \u0628\u0631\u062F\u06CC! \u{1F389}";
      } else {
        _0x152008 = "\u0645\u0646 \u0628\u0631\u062F\u0645! \u{1F916}\u{1F61C}";
      }
      await _0x14e67d(_0x152008);
      let _0x40dcce = "\u0627\u0646\u062A\u062E\u0627\u0628 \u062A\u0648: " + _0x31ec85[_0x4082e3] + "\n\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0646: " + _0x31ec85[_0x148018] + "\n\n<b>" + _0x152008 + "</b>";
      if (_0x8c574b) {
        let _0x36b9a7 = await Dt(_0x56cba2, _0x4a98fe);
        _0x40dcce += pe(_0x36b9a7);
      } else {
        let _0xe333b0 = await H(_0x56cba2, _0x4a98fe);
        _0x40dcce += "\n\n\u{1F4A1} \u0627\u0645\u062A\u06CC\u0627\u0632\u062A: " + v(at(_0xe333b0)) + " \u0627\u0632 " + v(A);
      }
      return _0x518fb4(_0x40dcce, {
        inline_keyboard: [[{
          text: "\u{1F504} \u06CC\u06A9 \u062F\u0633\u062A \u062F\u06CC\u06AF\u0631",
          callback_data: "g_rps"
        }, {
          text: "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646",
          callback_data: "score"
        }], [{
          text: "\u{1F3E0} \u0645\u0646\u0648",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "g_num") {
      await _0x14e67d("");
      let _0x31c939 = 1 + Math.floor(Math.random() * 50);
      try {
        if (_0x56cba2.KV) {
          E("w");
          await _0x56cba2.KV.put(Pt(_0x4a98fe), JSON.stringify({
            t: "num",
            n: _0x31c939,
            tries: 0,
            at: Date.now()
          }));
        }
      } catch (_0x2d3b43) {
        R(_0x2d3b43);
      }
      return _0x518fb4("\u{1F522} <b>\u0628\u0627\u0632\u06CC \u062D\u062F\u0633 \u0639\u062F\u062F</b>\n\n\u0645\u0646 \u0639\u062F\u062F\u06CC \u0628\u06CC\u0646 <b>\u06F1 \u062A\u0627 \u06F5\u06F0</b> \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0631\u062F\u0645.\n\u0639\u062F\u062F\u062A \u0631\u0627 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u067E\u06CC\u0627\u0645 \u0628\u0641\u0631\u0633\u062A \u062A\u0627 \u0628\u0627 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC\u06CC \xAB\u0628\u0632\u0631\u06AF\u200C\u062A\u0631/\u06A9\u0648\u0686\u06A9\u200C\u062A\u0631\xBB \u067E\u06CC\u062F\u0627\u06CC\u0634 \u06A9\u0646\u06CC! \u{1F575}\uFE0F\n\n\u{1F3C6} \u067E\u06CC\u062F\u0627\u06CC\u0634 \u06A9\u0646\u06CC \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u06CC!\n\u23F1 \u0645\u0647\u0644\u062A: \u06F1\u06F0 \u062F\u0642\u06CC\u0642\u0647", {
        inline_keyboard: [[{
          text: "\u{1F3E0} \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "g_quiz") {
      await _0x14e67d("");
      let _0x400b05 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(rr(0, 0) + "\n\n\u{1F3C6} \u0645\u062C\u0645\u0648\u0639 \u0627\u0645\u062A\u06CC\u0627\u0632\u062A: " + v(at(_0x400b05)), ar(0, 0));
    }
    if (_0x23e886.indexOf("qza:") === 0) {
      let _0x7415ba = _0x23e886.split(":");
      let _0x2ac77e = +_0x7415ba[1];
      let _0x5162ec = +_0x7415ba[2];
      let _0x536cde = +_0x7415ba[3];
      let _0x2439f7 = ut[_0x2ac77e];
      if (!_0x2439f7) {
        return _0x14e67d("");
      }
      let _0x5732f2 = _0x536cde === _0x2439f7.c;
      let _0x3ad528 = _0x5162ec + (_0x5732f2 ? 1 : 0);
      let _0x33bf31 = null;
      if (_0x5732f2) {
        _0x33bf31 = await Dt(_0x56cba2, _0x4a98fe);
      }
      if (_0x2ac77e + 1 >= ut.length) {
        let _0x43294f = "\u{1F605} \u0628\u06CC\u0634\u062A\u0631 \u062A\u0645\u0631\u06CC\u0646 \u06A9\u0646!";
        if (_0x3ad528 >= 9) {
          _0x43294f = "\u{1F929} \u0646\u0627\u0628\u063A\u0647\u200C\u0627\u06CC!";
        } else if (_0x3ad528 >= 7) {
          _0x43294f = "\u{1F44F} \u062E\u06CC\u0644\u06CC \u062E\u0648\u0628 \u0628\u0648\u062F!";
        } else if (_0x3ad528 >= 4) {
          _0x43294f = "\u{1F60A} \u0628\u062F \u0646\u0628\u0648\u062F!";
        }
        let _0xaea9cf = await H(_0x56cba2, _0x4a98fe);
        await _0x14e67d(_0x5732f2 ? "\u2705 \u062F\u0631\u0633\u062A!" : "\u274C \u0627\u0634\u062A\u0628\u0627\u0647");
        let _0x208928 = "\u{1F3C1} <b>\u067E\u0627\u06CC\u0627\u0646 \u06A9\u0648\u0626\u06CC\u0632!</b>\n\n\u0646\u062A\u06CC\u062C\u0647: " + v(_0x3ad528) + " \u0627\u0632 " + v(ut.length) + "\n" + _0x43294f;
        _0x208928 += "\n\n\u{1F3C6} \u0645\u062C\u0645\u0648\u0639 \u0627\u0645\u062A\u06CC\u0627\u0632\u062A: " + v(at(_0xaea9cf)) + " \u0627\u0632 " + v(A) + "\n" + vt(at(_0xaea9cf), A);
        if (_0x33bf31 && _0x33bf31.saved && _0x33bf31.total >= A) {
          _0x208928 += "\n\u{1F389} \u0627\u0645\u062A\u06CC\u0627\u0632\u062A \u06A9\u0627\u0645\u0644 \u0634\u062F \u2014 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0627\u0632 \u0634\u062F!";
        }
        return _0x518fb4(_0x208928, {
          inline_keyboard: [[{
            text: "\u{1F504} \u062F\u0648\u0628\u0627\u0631\u0647",
            callback_data: "g_quiz"
          }, {
            text: "\u{1F381} \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF",
            callback_data: "freecfg"
          }], [{
            text: "\u{1F3E0} \u0645\u0646\u0648",
            callback_data: "menu"
          }]]
        });
      }
      await _0x14e67d(_0x5732f2 ? "\u2705 \u062F\u0631\u0633\u062A! " + (_0x33bf31 && _0x33bf31.saved ? "+" + v(_0x33bf31.add) + " \u0627\u0645\u062A\u06CC\u0627\u0632" : "") : "\u274C \u0627\u0634\u062A\u0628\u0627\u0647");
      let _0x19796a = _0x5732f2 ? "\u2705 <b>\u062F\u0631\u0633\u062A \u0628\u0648\u062F!</b> " + (_0x33bf31 && _0x33bf31.saved ? "\u{1F3C6} +" + v(_0x33bf31.add) + " \u0627\u0645\u062A\u06CC\u0627\u0632 (\u0645\u062C\u0645\u0648\u0639: " + v(_0x33bf31.total) + ")" : "") + "\n\n" : "\u274C <b>\u0627\u0634\u062A\u0628\u0627\u0647 \u0628\u0648\u062F \u2014 \u062C\u0648\u0627\u0628 \u062F\u0631\u0633\u062A: " + Z(_0x2439f7.a[_0x2439f7.c]) + "</b>\n\n";
      return _0x518fb4(_0x19796a + rr(_0x2ac77e + 1, _0x3ad528), ar(_0x2ac77e + 1, _0x3ad528));
    }
    return _0x14e67d("");
  }
  let _0x72e873 = _0x23e886.replace(/[\u06F0-\u06F9]/g, function(_0x3ebb77) {
    return String.fromCharCode(_0x3ebb77.charCodeAt(0) - 1776 + 48);
  });
  if (_0x194ea0 && /^\d{1,3}$/.test(_0x72e873)) {
    let _0x42c3d5 = await st(_0x56cba2, Pt(_0x4a98fe), 1);
    if (_0x42c3d5.ok && _0x42c3d5.v && _0x42c3d5.v.t === "num" && Date.now() - (_0x42c3d5.v.at || 0) < 6e5) {
      let _0x1b4619 = +_0x72e873;
      let _0x12ceaa = _0x42c3d5.v;
      if (_0x1b4619 === _0x12ceaa.n) {
        try {
          if (_0x56cba2.KV) {
            E("d");
            await _0x56cba2.KV.delete(Pt(_0x4a98fe));
          }
        } catch (_0x4bd397) {
          R(_0x4bd397);
        }
        let _0x5bd2a8 = await Dt(_0x56cba2, _0x4a98fe);
        let _0x5d8644 = "\u{1F389} <b>\u062F\u0631\u0633\u062A \u062D\u062F\u0633 \u0632\u062F\u06CC!</b>\n\u0639\u062F\u062F \u0645\u0646 " + v(_0x12ceaa.n) + " \u0628\u0648\u062F \u2014 \u0628\u0627 " + v((_0x12ceaa.tries || 0) + 1) + " \u062A\u0644\u0627\u0634.";
        _0x5d8644 += pe(_0x5bd2a8);
        _0x5d8644 += "\n\n\u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632\u06CC \u06A9\u0646\u06CC\u061F \u{1F447}";
        return _0x4a7d5c(_0x5d8644, tt());
      }
      _0x12ceaa.tries = (_0x12ceaa.tries || 0) + 1;
      _0x12ceaa.at = Date.now();
      try {
        if (_0x56cba2.KV) {
          E("w");
          await _0x56cba2.KV.put(Pt(_0x4a98fe), JSON.stringify(_0x12ceaa));
        }
      } catch (_0x269a67) {
        R(_0x269a67);
      }
      return _0x4a7d5c("\u{1F50E} " + v(_0x1b4619) + " \u0646\u0647! \u0639\u062F\u062F \u0645\u0646 <b>" + (_0x1b4619 < _0x12ceaa.n ? "\u0628\u0632\u0631\u06AF\u200C\u062A\u0631" : "\u06A9\u0648\u0686\u06A9\u200C\u062A\u0631") + "</b> \u0627\u0633\u062A.\n(\u062A\u0644\u0627\u0634 \u0634\u0645\u0627\u0631\u0647 " + v(_0x12ceaa.tries) + ")");
    }
  }
  if (_0x23e886.indexOf("/start") === 0 || _0x23e886.indexOf("/menu") === 0) {
    if (!_0x194ea0) {
      return _0x4a7d5c(_0x13d8d2, _0x71e508);
    }
    let _0x41b009 = await H(_0x56cba2, _0x4a98fe);
    return _0x4a7d5c(zt(_0x6d86e5, _0x2c40b1, _0x41b009), _0x352bcf);
  }
  if (!_0x194ea0) {
    return _0x4a7d5c(_0x13d8d2, _0x71e508);
  }
  if (_0x23e886.indexOf("/score") === 0) {
    let _0x3e8814 = await H(_0x56cba2, _0x4a98fe);
    return _0x4a7d5c(Je(_0x3e8814), tr());
  }
  if (_0x23e886.indexOf("/gate") === 0) {
    if (!_0x2c40b1) {
      return _0x4a7d5c("\u26D4 \u0627\u06CC\u0646 \u062F\u0633\u062A\u0648\u0631 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631 \u067E\u0646\u0644 \u0627\u0633\u062A.");
    }
    let _0x98d45c = await Ua(_0x1594a5, _0x4a98fe);
    let _0x179592 = 0;
    let _0x31a37b = "";
    _0x98d45c.forEach(function(_0x5da2a9) {
      if (_0x5da2a9.ok) {
        _0x179592++;
        _0x31a37b += "\u2705 @" + _0x5da2a9.u + " \u2014 \u0628\u0631\u0631\u0633\u06CC \u0641\u0639\u0627\u0644" + (_0x5da2a9.member ? " \u2014 \u0639\u0636\u0648\u06CC\u062A \u062A\u0648 \u0647\u0645 \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F" : " \u2014 \u26A0\uFE0F \u062A\u0648 \u0639\u0636\u0648 \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0627\u0644 \u0646\u06CC\u0633\u062A\u06CC!") + "\n";
      } else if (_0x5da2a9.nc) {
        _0x31a37b += "\u274C @" + _0x5da2a9.u + " \u2014 \u0631\u0628\u0627\u062A \u0628\u0647 \u06A9\u0627\u0646\u0627\u0644 \u0627\u0636\u0627\u0641\u0647 \u0646\u0634\u062F\u0647 (\u06AF\u06CC\u062A \u0647\u0645\u0647 \u0631\u0627 \u0628\u0644\u0627\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F)\n";
      } else {
        _0x31a37b += "\u26A0\uFE0F @" + _0x5da2a9.u + " \u2014 \u062E\u0637\u0627\u06CC \u0628\u0631\u0631\u0633\u06CC: " + Z(String(_0x5da2a9.err || "").slice(0, 60)) + "\n";
      }
    });
    if (_0x179592 < O.length) {
      _0x31a37b = "\u{1F517} \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u0622\u0645\u0627\u062F\u0647: " + v(_0x179592) + " \u0627\u0632 " + v(O.length) + "\n\n" + _0x31a37b + "\n" + Ha(_0x54ab14.tgBotUser || "MasterYousefBot");
    } else {
      _0x31a37b = "\u{1F389} \u0647\u0645\u0647\u200C\u06CC \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627 \u0645\u062A\u0635\u0644\u200C\u0627\u0646\u062F (" + v(_0x179592) + "/" + v(O.length) + ") \u2014 \u06AF\u06CC\u062A \u0641\u0639\u0627\u0644 \u0648 \u0633\u0627\u0644\u0645 \u0627\u0633\u062A\n\n" + _0x31a37b;
    }
    return _0x4a7d5c(_0x31a37b, _0x352bcf);
  }
  if (_0x23e886.indexOf("/status") === 0) {
    if (!_0x2c40b1) {
      return _0x4a7d5c("\u26D4 \u0627\u06CC\u0646 \u062F\u0633\u062A\u0648\u0631 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631 \u067E\u0646\u0644 \u0627\u0633\u062A.");
    }
    let _0x3f9247 = await I(_0x56cba2, true);
    let _0x497b00 = await Mt(_0x56cba2);
    let _0x551be5 = 0;
    Object.keys(_0x497b00.p || {}).forEach(function(_0x224bf0) {
      _0x551be5 += _0x497b00.p[_0x224bf0];
    });
    let _0x238a98 = 0;
    let _0xb69029 = 0;
    _0x3f9247.users.forEach(function(_0x3490bc) {
      if (_0x3490bc.enabled === false || _0x3490bc.expiry && Date.now() >= _0x3490bc.expiry) {
        _0xb69029++;
      } else {
        _0x238a98++;
      }
    });
    return _0x4a7d5c("\u{1F4CA} <b>\u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644 MASTER YOUSEF</b>\n\u{1F465} \u06A9\u0627\u0631\u0628\u0631\u0627\u0646: " + v(_0x3f9247.users.length) + " \u0646\u0641\u0631 (\u0641\u0639\u0627\u0644: " + v(_0x238a98) + " \u2014 \u0645\u0646\u0642\u0636\u06CC/\u062E\u0627\u0645\u0648\u0634: " + v(_0xb69029) + ")\n\u{1F7E2} \u0645\u062A\u0635\u0644 \u0627\u0644\u0627\u0646: " + v(_0x551be5) + " \u0646\u0641\u0631\n\u2699\uFE0F \u0646\u0633\u062E\u0647: " + v(N) + "\n\u2601\uFE0F \u0645\u0648\u062A\u0648\u0631: Cloudflare Workers", _0x352bcf);
  }
  if (_0x23e886.indexOf("/config") === 0) {
    if (!_0x2c40b1) {
      return _0x4a7d5c("\u26D4 \u0627\u06CC\u0646 \u062F\u0633\u062A\u0648\u0631 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631 \u067E\u0646\u0644 \u0627\u0633\u062A.");
    }
    let _0x28100c = _0x23e886.split(/\s+/)[1] || "";
    let _0x4955d7 = (await I(_0x56cba2, true)).users.find(function(_0x542b49) {
      return _0x542b49.name === _0x28100c;
    });
    if (_0x4955d7) {
      return _0x4a7d5c("\u{1F4E1} \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 <b>" + Z(_0x4955d7.name) + "</b>:\n<code>" + _0x987ea0 + "/sub?token=" + _0x4955d7.subToken + "</code>", {
        inline_keyboard: [[{
          text: "\u{1F4C4} \u0635\u0641\u062D\u0647\u200C\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9",
          url: _0x987ea0 + "/sub?token=" + _0x4955d7.subToken + "&web=1"
        }]]
      });
    } else {
      return _0x4a7d5c("\u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0627 \u0646\u0627\u0645 <b>" + Z(_0x28100c) + "</b> \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.\n\u0645\u062B\u0627\u0644 \u062F\u0631\u0633\u062A: <code>/config tst</code>");
    }
  }
  if (_0x23e886.indexOf("/help") === 0) {
    let _0x24e621 = "\u{1F4D6} <b>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0631\u0628\u0627\u062A MASTER YOUSEF</b>\n\n";
    _0x24e621 += "/start \u2014 \u0634\u0631\u0648\u0639 \u0648 \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC\n/menu \u2014 \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC\n/score \u2014 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0646\n\n";
    _0x24e621 += "\u{1F3C6} \u0627\u0645\u062A\u06CC\u0627\u0632 \u2014 \u0628\u0627 \u0628\u0631\u062F \u062F\u0631 \u0647\u0631 \u0628\u0627\u0632\u06CC \u06F1 \u062A\u0627 \u06F3 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0627\u0646\u0633\u06CC \u0645\u06CC\u200C\u06AF\u06CC\u0631\u06CC\n";
    _0x24e621 += "\u{1F381} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646 " + V.label + " " + V.daysLabel + " \u2014 \u0628\u0627 " + v(A) + " \u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0627\u0632 \u0645\u06CC\u200C\u0634\u0648\u062F (\u0647\u0631 \u0646\u0641\u0631 \u06CC\u06A9\u200C\u0628\u0627\u0631)\n";
    _0x24e621 += "\u{1F3AE} \u0633\u0631\u06AF\u0631\u0645\u06CC \u2014 \u06F9 \u0628\u0627\u0632\u06CC \u0648 \u0633\u0631\u06AF\u0631\u0645\u06CC\n";
    if (_0x2c40b1) {
      _0x24e621 += "\n<b>\u062F\u0633\u062A\u0648\u0631\u0647\u0627\u06CC \u0645\u062F\u06CC\u0631:</b>\n/status \u2014 \u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644 (\u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u060C \u0645\u062A\u0635\u0644\u06CC\u0646\u060C \u0646\u0633\u062E\u0647)\n/config &lt;\u0646\u0627\u0645&gt; \u2014 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06CC\u06A9 \u06A9\u0627\u0631\u0628\u0631\n/gate \u2014 \u0648\u0636\u0639\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u0631\u0628\u0627\u062A \u0628\u0647 \u06F4 \u06A9\u0627\u0646\u0627\u0644\n";
    }
    _0x24e621 += "\n\u{1F198} \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC: @" + Xt;
    return _0x4a7d5c(_0x24e621, _0x352bcf);
  }
  return _0x4a7d5c("\u{1F914} \u067E\u06CC\u0627\u0645\u062A \u0631\u0627 \u0645\u062A\u0648\u062C\u0647 \u0646\u0634\u062F\u0645 \u2014 \u0627\u0632 \u0645\u0646\u0648\u06CC \u0632\u06CC\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646:", _0x352bcf);
}
function Fa() {
  Wt ||= crypto.subtle.digest("SHA-256", ft.encode(Ie)).then(function(_0x5c7f00) {
    return '"' + _t(new Uint8Array(_0x5c7f00)).slice(0, 32) + '"';
  });
  return Wt;
}
async function or(_0x39e381) {
  let _0x5bedf3 = await Fa();
  let _0x51a93a = "public, max-age=120, must-revalidate";
  let _0x1349dd = _0x39e381.headers.get("if-none-match");
  if (_0x1349dd && _0x1349dd === _0x5bedf3) {
    return new Response(null, {
      status: 304,
      headers: {
        etag: _0x5bedf3,
        "cache-control": _0x51a93a
      }
    });
  } else {
    return new Response(Ie, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": _0x51a93a,
        etag: _0x5bedf3,
        "x-frame-options": "DENY",
        "referrer-policy": "no-referrer"
      }
    });
  }
}
async function Xa() {
  return;
}
function sr() {
  ur ||= Xa();
  return ur;
}
var N, It, fr, mt, kt, he, gr, be, z, Zt, te, ft, hr, yr, wr, Bt, Lt, Vt, Q, _e, Ct, jt, Lr, qr, Ar, Er, Pr, zr, it, ae, wt, Ir, Nr, Or, Se, Ur, L, Me, ue, dr, Za, pr, Et, Ja, tn, xt, Le, ot, gt, qe, Kt, Ft, fe, ia, Ee, $t, en, ze, G, Ie, fa, yt, ge, et, Rt, ga, an, Ne, Oe, Gt, va, xa, Ve, Sa, Ma, Ta, O, Xt, X, V, A, Xe, ut, Wt, __BASE, $a, ur, _0x34845a, sn, core_default;
var init_core = __esm({
  "core.js"() {
    N = "2.7.0";
    It = "MASTER YOUSEF";
    fr = {
      gold: {
        fa: "\u0637\u0644\u0627\u06CC\u06CC \u0633\u0644\u0637\u0646\u062A\u06CC"
      },
      crimson: {
        fa: "\u0642\u0631\u0645\u0632 \u062E\u0648\u0646\u06CC\u0646"
      },
      onyx: {
        fa: "\u0627\u0648\u0646\u06CC\u06A9\u0633 \u0646\u0642\u0631\u0647\u200C\u0627\u06CC"
      },
      emerald: {
        fa: "\u0632\u0645\u0631\u062F \u0633\u0644\u0637\u0646\u062A\u06CC"
      },
      rosegold: {
        fa: "\u0631\u0632\u06AF\u0644\u062F"
      },
      bronze: {
        fa: "\u0628\u0631\u0646\u0632 \u0622\u062A\u0634\u06CC\u0646"
      }
    };
    __name(Yt, "Yt");
    mt = "panel_settings";
    kt = "panel_users";
    he = ["proxyip.nl.cmliussss.net", "178.62.206.22", "46.30.41.73", "185.130.224.105", "proxyip.cmliussss.net", "proxyip.sg.cmliussss.net"];
    gr = ["proxyip.nl.cmliussss.net", "178.62.206.22", "46.30.41.73", "185.130.224.105"];
    be = ["104.21.66.69", "172.64.147.22", "162.159.135.42", "104.19.192.41"];
    z = "https://t.me/vpnstan1";
    Zt = {
      mci: {
        fa: "\u0647\u0645\u0631\u0627\u0647 \u0627\u0648\u0644"
      },
      irancell: {
        fa: "\u0627\u06CC\u0631\u0627\u0646\u0633\u0644"
      },
      rightel: {
        fa: "\u0631\u0627\u06CC\u062A\u0644"
      },
      mkb: {
        fa: "\u0645\u062E\u0627\u0628\u0631\u0627\u062A"
      },
      fiber: {
        fa: "\u0641\u06CC\u0628\u0631 \u0646\u0648\u0631\u06CC"
      },
      modem: {
        fa: "\u0645\u0648\u062F\u0645 TD-LTE"
      }
    };
    __name(Jt, "Jt");
    te = {
      chrome: {
        fa: "\u06A9\u0631\u0648\u0645 (Chrome)"
      },
      firefox: {
        fa: "\u0641\u0627\u06CC\u0631\u0641\u0627\u06A9\u0633 (Firefox)"
      },
      safari: {
        fa: "\u0633\u0627\u0641\u0627\u0631\u06CC (Safari)"
      },
      ios: {
        fa: "\u0622\u06CC\u0641\u0648\u0646 (iOS)"
      },
      android: {
        fa: "\u0627\u0646\u062F\u0631\u0648\u06CC\u062F (Android)"
      },
      edge: {
        fa: "\u0627\u062C (Edge)"
      },
      random: {
        fa: "\u062A\u0635\u0627\u062F\u0641\u06CC (Random)"
      }
    };
    __name(dt, "dt");
    ft = new TextEncoder();
    hr = new TextDecoder();
    __name(_t, "_t");
    __name(br, "br");
    __name(vr, "vr");
    __name(pt, "pt");
    __name(g, "g");
    __name(ve, "ve");
    __name(mr, "mr");
    __name(xr, "xr");
    __name(me, "me");
    __name(Y, "Y");
    __name(F, "F");
    __name(Nt, "Nt");
    __name(xe, "xe");
    __name(Ot, "Ot");
    __name(ee, "ee");
    yr = "162.158.0.0/15 172.64.0.0/13 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 131.0.72.0/22 104.16.0.0/13 104.24.0.0/14".split(" ").map(function(_0x6cafe6) {
      let _0x51944a = _0x6cafe6.split("/");
      return [Ot(_0x51944a[0]), 32 - +_0x51944a[1]];
    });
    __name(re, "re");
    wr = ["2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32", "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32"].map(function(_0x1dec09) {
      let _0x1fe6e5 = _0x1dec09.split("/");
      let _0x52411b = BigInt(128 - +_0x1fe6e5[1]);
      return [ee(_0x1fe6e5[0]) >> _0x52411b, _0x52411b];
    });
    __name(ye, "ye");
    Bt = /* @__PURE__ */ new Map();
    __name(kr, "kr");
    __name(_r, "_r");
    __name(Cr, "Cr");
    __name(we, "we");
    __name(ke, "ke");
    __name(Sr, "Sr");
    __name(Mr, "Mr");
    __name(Tr, "Tr");
    Lt = /* @__PURE__ */ new Map();
    Vt = 1e3;
    __name(Br, "Br");
    Q = /* @__PURE__ */ new Map();
    _e = /* @__PURE__ */ new Map();
    Ct = /* @__PURE__ */ new Map();
    jt = /* @__PURE__ */ new Map();
    Lr = 18e5;
    qr = 10485760;
    Ar = 9e5;
    Er = 6e5;
    Pr = 6e5;
    zr = 3e4;
    __name(qt, "qt");
    __name(Ut, "Ut");
    __name(jr, "jr");
    __name(Ce, "Ce");
    __name(nt, "nt");
    __name(At, "At");
    it = 0;
    ae = 0;
    __name(ne, "ne");
    __name(R, "R");
    __name(st, "st");
    __name(ie, "ie");
    __name(J, "J");
    __name(Rr, "Rr");
    __name(Dr, "Dr");
    wt = "panel_stats";
    Ir = 1e5;
    Nr = 1073741824;
    Or = 1e5;
    Se = 1e3;
    Ur = 1e3;
    L = {
      req: 0,
      reads: 0,
      writes: 0,
      dels: 0
    };
    Me = 0;
    ue = false;
    dr = null;
    Za = 0;
    pr = false;
    __name(Hr, "Hr");
    __name(E, "E");
    __name(St, "St");
    __name(Gr, "Gr");
    Et = null;
    Ja = -6e5;
    tn = 0;
    __name(Vr, "Vr");
    __name(Kr, "Kr");
    __name(Te, "Te");
    __name(Fr, "Fr");
    __name(Be, "Be");
    __name($r, "$r");
    xt = /* @__PURE__ */ new Map();
    Le = 9e4;
    __name(Qr, "Qr");
    __name(Xr, "Xr");
    ot = /* @__PURE__ */ new Map();
    gt = /* @__PURE__ */ new Map();
    qe = 95e3;
    __name(Wr, "Wr");
    __name(Yr, "Yr");
    __name(Zr, "Zr");
    __name(Jr, "Jr");
    __name(oe, "oe");
    __name(Ae, "Ae");
    __name(ta, "ta");
    __name(ea, "ea");
    Kt = null;
    __name(ht, "ht");
    __name(ra, "ra");
    __name(aa, "aa");
    __name(na, "na");
    Ft = 0;
    fe = null;
    __name(Mt, "Mt");
    ia = "https://raw.githubusercontent.com/SoliSpirit/mtproto/master/all_proxies.txt";
    Ee = [{
      s: "valenki.kemerovo.online",
      p: 443,
      k: "eed80703ad02e82988a4b6b4d437fe2c9c76616c656e6b692e6b656d65726f766f2e6f6e6c696e65"
    }, {
      s: "parts.kemerovo.online",
      p: 443,
      k: "ee1111222233334444555566667777888874342e6d79726b612e6469676974616c"
    }, {
      s: "lilythistle.heronglade.space",
      p: 8443,
      k: "eef34d88320a4d0b6e8aaf11541681dd7c786170692e6f7a6f6e2e7275"
    }, {
      s: "kite.heronglade.space",
      p: 443,
      k: "eef34d88320a4d0b6e8aaf11541681dd7c706574726f766963682e7275"
    }, {
      s: "shared2.ddproxy.xyz",
      p: 443,
      k: "7t3d3d3d3d3d3d3d3d3d3d1tLmJlYm9vLnJ1"
    }, {
      s: "a2.anotelinopalk.co.uk",
      p: 8880,
      k: "eeNEgYdJvXrFGRMCIMJdCQ"
    }, {
      s: "refiq.poolaki.co.uk",
      p: 8443,
      k: "EERighJJvXrFGRMCIMJdCQ"
    }, {
      s: "viny19.kelpmoor.xyz",
      p: 443,
      k: "ee71184e2ac505ed5840dd5a00da3318f36f7a6f6e2e7275"
    }, {
      s: "karbon.torobchesho.co.uk",
      p: 443,
      k: "ee79e344828749bd7ac519130220c25d096b6172626f6e2e746f726f6263686573686f2e636f2e756b"
    }, {
      s: "worldmaster.varomax.co.uk",
      p: 5500,
      k: "eeRigzNJvXrFGRMCIMJdEA"
    }, {
      s: "rizolo89.sorrelbay.xyz",
      p: 8443,
      k: "ee71184e2ac505ed5840dd5a00da3318f3617669746f2e7275"
    }, {
      s: "NET.hoookoopdn.site",
      p: 443,
      k: "3RBEYoISSb16xRkTAiDCXQk"
    }, {
      s: "popora96.ashwren.xyz",
      p: 443,
      k: "ee71184e2ac505ed5840dd5a00da3318f3706574726f766963682e7275"
    }, {
      s: "kavilo33.sorrelbay.xyz",
      p: 8443,
      k: "ee71184e2ac505ed5840dd5a00da3318f3786170692e6f7a6f6e2e7275"
    }, {
      s: "vahshianeh.ghodratitarin.info",
      p: 7799,
      k: "dd10400103324995b07c030386e886e7f1"
    }, {
      s: "avangard.pareporeh.info",
      p: 5500,
      k: "7HQighJPBNMYVRNB6tdkVw"
    }];
    $t = null;
    en = 0;
    __name(oa, "oa");
    __name(sa, "sa");
    __name(Pe, "Pe");
    __name(ca, "ca");
    __name(la, "la");
    __name(da, "da");
    ze = "";
    __name(je, "je");
    __name(pa, "pa");
    __name(rt, "rt");
    __name(Z, "Z");
    __name(Re, "Re");
    __name(ua, "ua");
    __name(De, "De");
    G = "data:image/webp;base64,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";
    Ie = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#050b18">
<title>MASTER YOUSEF \u2014 \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="icon" href="${G}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.74);--card2:rgba(20,9,9,.92);
  --line:rgba(212,175,55,.2);--line2:rgba(212,175,55,.4);
  --blue:#d4af37;--cyan:#f0d060;--txt:#f5ecd6;--mut:#b8a47a;--mut2:#7d6d4c;
  --glow:0 0 24px rgba(212,175,55,.32);--accLt:#f0d060;--accHi:#f0d060;
  --accGrad:linear-gradient(135deg,#8b1a1a,#c01830);--accGrad2:linear-gradient(90deg,#8b1a1a,#d4af37);
  --numGrad:linear-gradient(135deg,#f0d060,#d4af37);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#f0d060 45%,#d4af37 75%,#8a6a12);
  --cardGrad:linear-gradient(160deg,rgba(30,14,14,.93),rgba(20,9,9,.95));
  --sideGrad:linear-gradient(180deg,rgba(30,14,14,.9),rgba(20,9,9,.95));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.6),rgba(212,175,55,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#d4af37,#f0d060,#b11226,#d4af37);
  --orbA:#8a6a12;--orbB:#8b1a1a;--orbC:#d4af37;
  --aurA:#8a6a12;--aurB:#8b1a1a;--aurC:#b11226;--star:#f0d060;
  --ok:#2fd98a;--warn:#ffb020;--bad:#ff5470;--rad:18px;
}
/* ---------- MASTER YOUSEF themes ---------- */
[data-theme="gold"]{
  --bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.74);--card2:rgba(20,9,9,.92);
  --line:rgba(212,175,55,.2);--line2:rgba(212,175,55,.4);
  --blue:#d4af37;--cyan:#f0d060;--txt:#f5ecd6;--mut:#b8a47a;--mut2:#7d6d4c;
  --glow:0 0 24px rgba(212,175,55,.32);--accLt:#f0d060;--accHi:#f0d060;
  --accGrad:linear-gradient(135deg,#8b1a1a,#c01830);--accGrad2:linear-gradient(90deg,#8b1a1a,#d4af37);
  --numGrad:linear-gradient(135deg,#f0d060,#d4af37);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#f0d060 45%,#d4af37 75%,#8a6a12);
  --cardGrad:linear-gradient(160deg,rgba(30,14,14,.93),rgba(20,9,9,.95));
  --sideGrad:linear-gradient(180deg,rgba(30,14,14,.9),rgba(20,9,9,.95));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.6),rgba(212,175,55,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#d4af37,#f0d060,#b11226,#d4af37);
  --orbA:#8a6a12;--orbB:#8b1a1a;--orbC:#d4af37;
  --aurA:#8a6a12;--aurB:#8b1a1a;--aurC:#b11226;--star:#f0d060;
}
[data-theme="crimson"]{
  --bg0:#0b0405;--bg1:#130609;--card:rgba(36,10,14,.74);--card2:rgba(22,6,9,.92);
  --line:rgba(224,49,75,.2);--line2:rgba(224,49,75,.4);
  --blue:#e0314b;--cyan:#ff8a6a;--txt:#fbe9e7;--mut:#c49a9a;--mut2:#85605f;
  --glow:0 0 24px rgba(224,49,75,.32);--accLt:#ff8a6a;--accHi:#ff8a6a;
  --accGrad:linear-gradient(135deg,#7a0f20,#e0314b);--accGrad2:linear-gradient(90deg,#7a0f20,#e0314b);
  --numGrad:linear-gradient(135deg,#ff8a6a,#e0314b);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#ff8a6a 45%,#e0314b 75%,#7a0f20);
  --cardGrad:linear-gradient(160deg,rgba(36,10,14,.93),rgba(22,6,9,.95));
  --sideGrad:linear-gradient(180deg,rgba(36,10,14,.9),rgba(22,6,9,.95));
  --ringGrad:linear-gradient(135deg,rgba(224,49,75,.6),rgba(224,49,75,0) 38%,#d4af3766 82%);
  --conic:conic-gradient(from 0deg,#e0314b,#ff8a6a,#d4af37,#e0314b);
  --orbA:#7a0f20;--orbB:#7a0f20;--orbC:#e0314b;
  --aurA:#7a0f20;--aurB:#7a0f20;--aurC:#d4af37;--star:#ff8a6a;
}
[data-theme="onyx"]{
  --bg0:#050506;--bg1:#0b0b0d;--card:rgba(22,22,26,.74);--card2:rgba(14,14,17,.92);
  --line:rgba(207,212,220,.2);--line2:rgba(207,212,220,.4);
  --blue:#cfd4dc;--cyan:#ffffff;--txt:#f1f3f6;--mut:#a3a9b5;--mut2:#6c7280;
  --glow:0 0 24px rgba(207,212,220,.32);--accLt:#ffffff;--accHi:#ffffff;
  --accGrad:linear-gradient(135deg,#2b2f38,#6b7280);--accGrad2:linear-gradient(90deg,#2b2f38,#cfd4dc);
  --numGrad:linear-gradient(135deg,#ffffff,#cfd4dc);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#ffffff 45%,#cfd4dc 75%,#6b7280);
  --cardGrad:linear-gradient(160deg,rgba(22,22,26,.93),rgba(14,14,17,.95));
  --sideGrad:linear-gradient(180deg,rgba(22,22,26,.9),rgba(14,14,17,.95));
  --ringGrad:linear-gradient(135deg,rgba(207,212,220,.6),rgba(207,212,220,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#cfd4dc,#ffffff,#b11226,#cfd4dc);
  --orbA:#6b7280;--orbB:#2b2f38;--orbC:#cfd4dc;
  --aurA:#6b7280;--aurB:#2b2f38;--aurC:#b11226;--star:#ffffff;
}
[data-theme="emerald"]{
  --bg0:#030d09;--bg1:#06150f;--card:rgba(10,34,26,.74);--card2:rgba(6,22,16,.92);
  --line:rgba(46,204,143,.2);--line2:rgba(46,204,143,.4);
  --blue:#2ecc8f;--cyan:#7df0c0;--txt:#e0f8ee;--mut:#86bba6;--mut2:#4f7a68;
  --glow:0 0 24px rgba(46,204,143,.32);--accLt:#7df0c0;--accHi:#7df0c0;
  --accGrad:linear-gradient(135deg,#0b6b49,#14a06b);--accGrad2:linear-gradient(90deg,#0b6b49,#2ecc8f);
  --numGrad:linear-gradient(135deg,#7df0c0,#2ecc8f);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#7df0c0 45%,#2ecc8f 75%,#0b6b49);
  --cardGrad:linear-gradient(160deg,rgba(10,34,26,.93),rgba(6,22,16,.95));
  --sideGrad:linear-gradient(180deg,rgba(10,34,26,.9),rgba(6,22,16,.95));
  --ringGrad:linear-gradient(135deg,rgba(46,204,143,.6),rgba(46,204,143,0) 38%,#d4af3766 82%);
  --conic:conic-gradient(from 0deg,#2ecc8f,#7df0c0,#d4af37,#2ecc8f);
  --orbA:#0b6b49;--orbB:#0b6b49;--orbC:#2ecc8f;
  --aurA:#0b6b49;--aurB:#0b6b49;--aurC:#d4af37;--star:#7df0c0;
}
[data-theme="rosegold"]{
  --bg0:#0c0707;--bg1:#140b0a;--card:rgba(38,20,18,.74);--card2:rgba(24,12,11,.92);
  --line:rgba(232,165,152,.2);--line2:rgba(232,165,152,.4);
  --blue:#e8a598;--cyan:#f6cdbf;--txt:#fdeee8;--mut:#c9a69c;--mut2:#8a6a62;
  --glow:0 0 24px rgba(232,165,152,.32);--accLt:#f6cdbf;--accHi:#f6cdbf;
  --accGrad:linear-gradient(135deg,#8a3a32,#c4685c);--accGrad2:linear-gradient(90deg,#8a3a32,#e8a598);
  --numGrad:linear-gradient(135deg,#f6cdbf,#e8a598);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#f6cdbf 45%,#e8a598 75%,#9c5a4e);
  --cardGrad:linear-gradient(160deg,rgba(38,20,18,.93),rgba(24,12,11,.95));
  --sideGrad:linear-gradient(180deg,rgba(38,20,18,.9),rgba(24,12,11,.95));
  --ringGrad:linear-gradient(135deg,rgba(232,165,152,.6),rgba(232,165,152,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#e8a598,#f6cdbf,#b11226,#e8a598);
  --orbA:#9c5a4e;--orbB:#8a3a32;--orbC:#e8a598;
  --aurA:#9c5a4e;--aurB:#8a3a32;--aurC:#b11226;--star:#f6cdbf;
}
[data-theme="bronze"]{
  --bg0:#0c0603;--bg1:#150a04;--card:rgba(40,22,10,.74);--card2:rgba(26,14,6,.92);
  --line:rgba(224,131,58,.2);--line2:rgba(224,131,58,.4);
  --blue:#e0833a;--cyan:#ffb066;--txt:#fdeede;--mut:#c9a27c;--mut2:#8a6c4c;
  --glow:0 0 24px rgba(224,131,58,.32);--accLt:#ffb066;--accHi:#ffb066;
  --accGrad:linear-gradient(135deg,#8a3a0c,#d4601a);--accGrad2:linear-gradient(90deg,#8a3a0c,#e0833a);
  --numGrad:linear-gradient(135deg,#ffb066,#e0833a);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#ffb066 45%,#e0833a 75%,#8a4410);
  --cardGrad:linear-gradient(160deg,rgba(40,22,10,.93),rgba(26,14,6,.95));
  --sideGrad:linear-gradient(180deg,rgba(40,22,10,.9),rgba(26,14,6,.95));
  --ringGrad:linear-gradient(135deg,rgba(224,131,58,.6),rgba(224,131,58,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#e0833a,#ffb066,#b11226,#e0833a);
  --orbA:#8a4410;--orbB:#8a3a0c;--orbC:#e0833a;
  --aurA:#8a4410;--aurB:#8a3a0c;--aurC:#b11226;--star:#ffb066;
}
html,body{height:100%}
body{font-family:Vazirmatn,'Segoe UI',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:-2;background:
 radial-gradient(1000px 500px at 85% -10%,color-mix(in srgb,var(--blue) 20%,transparent),transparent 60%),
 radial-gradient(800px 420px at -10% 110%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),
 linear-gradient(180deg,var(--bg0),var(--bg1))}
body::after{content:'';position:fixed;inset:0;z-index:-1;opacity:.5;pointer-events:none;
 background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}
a{color:var(--cyan);text-decoration:none}
.hide{display:none!important}
::-webkit-scrollbar{width:9px;height:9px}::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 42%,#050a18);border-radius:9px}
input,textarea,select{font-family:inherit;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:10px 13px;font-size:14px;outline:none;transition:border .2s,box-shadow .2s;width:100%}
input:focus,textarea:focus,select:focus{border-color:var(--blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 18%,transparent)}
label{font-size:12.5px;color:var(--mut);display:block;margin:0 0 6px}
img.av{object-fit:cover;object-position:center;display:block}

/* ---------- \u0622\u06CC\u06A9\u0648\u0646\u200C\u0647\u0627\u06CC SVG (\u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u0627\u06CC\u0645\u0648\u062C\u06CC) ---------- */
.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}
.btn .icn{width:16px;height:16px}
.btn.icon .icn{width:15px;height:15px}
.eye{position:absolute;left:8px;top:50%;transform:translateY(-50%);background:transparent;border:none;cursor:pointer;color:var(--mut);padding:7px;display:flex;border-radius:8px}
.eye:hover{color:var(--accLt);background:color-mix(in srgb,var(--blue) 10%,transparent)}
.eye .icn{width:17px;height:17px}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:12px;
 padding:11px 20px;font-size:14px;font-weight:700;font-family:inherit;color:#fff;
 background:var(--accGrad);box-shadow:var(--glow);transition:transform .15s,filter .2s,box-shadow .2s}
.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.btn:active{transform:translateY(0)}
.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}
.btn.danger{background:linear-gradient(135deg,#e11d48,#f43f5e);box-shadow:0 0 18px rgba(244,63,94,.3)}
.btn.sm{padding:6px 12px;font-size:12.5px;border-radius:9px}
.btn.icon{padding:6px 10px;font-size:13px;border-radius:9px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;padding:4px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.chip.on{color:var(--ok);border-color:rgba(47,217,138,.4)}
.chip.off{color:var(--bad);border-color:rgba(255,84,112,.4)}
.chip .dot{width:7px;height:7px;border-radius:99px;background:currentColor;box-shadow:0 0 8px currentColor}

/* ---------- \u0635\u0641\u062D\u0647 \u0648\u0631\u0648\u062F \u0633\u0647\u200C\u0628\u0639\u062F\u06CC ---------- */
.scene{min-height:100vh;display:flex;align-items:center;justify-content:center;perspective:1200px;padding:22px;position:relative;overflow:hidden}
.orb{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;pointer-events:none;animation:drift 16s ease-in-out infinite alternate}
.orb.a{width:380px;height:380px;background:var(--orbA);top:-110px;right:-90px}
.orb.b{width:300px;height:300px;background:var(--orbB);bottom:-90px;left:-70px;animation-delay:-7s}
.orb.c{width:170px;height:170px;background:var(--orbC);top:55%;left:12%;opacity:.32;animation-delay:-3s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-46px,34px) scale(1.14)}}
.stars{position:absolute;inset:0;pointer-events:none}
.stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--star);opacity:.55;animation:tw 3.4s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:.8;transform:scale(1.25)}}
.card3d{width:408px;max-width:96vw;border-radius:26px;padding:40px 34px 30px;background:var(--cardGrad);
 border:1px solid var(--line2);box-shadow:0 34px 90px rgba(2,6,18,.8),0 0 46px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(150,190,255,.14);
 transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;text-align:center}
.card3d::before{content:'';position:absolute;inset:-1px;border-radius:27px;padding:1px;pointer-events:none;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
/* \u0644\u0648\u06AF\u0648\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0634\u0646\u0627\u0648\u0631 \u2014 \u06A9\u0627\u0645\u0644\u0627\u064B \u0633\u0646\u062A\u0631 \u062F\u0627\u062E\u0644 \u062D\u0644\u0642\u0647 */
.halo{width:118px;height:118px;margin:0 auto 16px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.6s ease-in-out infinite}
.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}
.halo::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;
 background:var(--conic) border-box;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}
.halo::after{content:'';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;
 background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.4s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes logofloat{0%,100%{transform:translateZ(46px) rotateY(-9deg) rotateX(5deg) translateY(0)}50%{transform:translateZ(46px) rotateY(9deg) rotateX(-5deg) translateY(-9px)}}
@keyframes pulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
.brand{font-size:34px;font-weight:900;letter-spacing:5px;transform:translateZ(34px);
 background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent;
 text-shadow:0 0 34px color-mix(in srgb,var(--blue) 35%,transparent)}
.brand-sub{font-size:12.5px;color:var(--mut);margin:7px 0 26px;transform:translateZ(24px)}
.field{transform:translateZ(20px);margin-bottom:15px;text-align:right}
.pwrap-lg{position:relative;transform:translateZ(20px)}
.pwrap-lg input{padding-left:46px}
.card3d .btn{width:100%;padding:13px;font-size:15.5px;transform:translateZ(28px)}
.err{color:var(--bad);font-size:12.5px;min-height:17px;margin-top:9px}
.lg-chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:13px;transform:translateZ(16px)}
.lg-note{font-size:11px;color:var(--mut2);margin-top:11px;line-height:1.9;transform:translateZ(10px);display:flex;align-items:flex-start;gap:7px;text-align:right}
.lg-note .icn{width:15px;height:15px;margin-top:3px;flex-shrink:0;color:var(--accHi)}
.auth-foot{margin-top:22px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:12px;color:var(--mut2);transform:translateZ(14px)}
.auth-foot img{width:17px;height:17px;object-fit:cover;border-radius:50%;opacity:.9}
.ver-chip{display:inline-block;font-size:10.5px;padding:2.5px 9px;border:1px solid var(--line2);border-radius:99px;color:var(--accHi);margin-top:14px;transform:translateZ(12px)}
.shine{position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);animation:shine 5.2s ease-in-out infinite}
@keyframes shine{0%{left:-60%}55%,100%{left:130%}}

/* ---------- \u0686\u06CC\u062F\u0645\u0627\u0646 \u067E\u0646\u0644 ---------- */
.app{display:flex;min-height:100vh}
aside{width:236px;flex-shrink:0;position:sticky;top:0;height:100vh;padding:20px 14px;display:flex;flex-direction:column;gap:5px;
 background:var(--sideGrad);border-left:1px solid var(--line);backdrop-filter:blur(12px)}
.side-brand{display:flex;align-items:center;gap:11px;padding:6px 8px 18px}
.side-brand img{width:46px;height:46px;object-fit:cover;border-radius:50%;box-shadow:0 0 20px color-mix(in srgb,var(--blue) 50%,transparent)}
.side-brand .nm{font-size:21px;font-weight:900;letter-spacing:2.5px;background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.side-brand .tg{font-size:10.5px;color:var(--mut2)}
.nav{display:flex;flex-direction:column;gap:4px}
.nav button{display:flex;align-items:center;gap:11px;padding:11.5px 13px;border:none;border-radius:12px;background:transparent;color:var(--mut);
 font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:right;transition:background .18s,color .18s;position:relative}
.nav button svg{width:19px;height:19px;flex-shrink:0}
.nav button:hover{background:color-mix(in srgb,var(--blue) 9%,transparent);color:var(--accLt)}
.nav button.act{background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 28%,transparent),color-mix(in srgb,var(--cyan) 16%,transparent));color:#fff;box-shadow:inset 0 0 0 1px var(--line2),0 0 18px color-mix(in srgb,var(--blue) 16%,transparent)}
.nav .cnt{margin-right:auto;background:color-mix(in srgb,var(--blue) 20%,transparent);border:1px solid var(--line2);color:var(--accLt);font-size:10.5px;border-radius:99px;padding:1px 8px}
.side-foot{margin-top:auto;padding:13px 9px 4px;border-top:1px solid var(--line);font-size:11.5px;color:var(--mut2);display:flex;flex-direction:column;gap:7px}
.side-foot a{display:inline-flex;align-items:center;gap:6px}
main{flex:1;padding:22px 26px 40px;min-width:0}
.topbar{display:flex;align-items:center;gap:13px;margin-bottom:20px}
.topbar h1{font-size:20px;font-weight:800}
.topbar .sp{flex:1}
section.sec{display:none;animation:fadein .28s ease}
section.sec.act{display:block}
@keyframes fadein{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.grid{display:grid;gap:14px}
.g-stats{grid-template-columns:repeat(auto-fit,minmax(168px,1fr))}
.g2{grid-template-columns:1.15fr .95fr}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:19px;backdrop-filter:blur(10px)}
.panel-card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:22px;backdrop-filter:blur(10px)}
.panel-card h2{font-size:15.5px;font-weight:800;margin-bottom:15px;display:flex;align-items:center;gap:9px}
.panel-card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.panel-card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}
.panel-card h2 .hic .icn{width:16px;height:16px}

/* ---------- \u06A9\u0627\u0631\u062A\u200C\u0647\u0627\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC ---------- */
.t3d{transform-style:preserve-3d;transition:transform .18s ease-out,box-shadow .25s;will-change:transform;position:relative;overflow:hidden}
.t3d:hover{box-shadow:0 18px 44px rgba(2,6,18,.5),0 0 30px color-mix(in srgb,var(--blue) 16%,transparent)}
.stat{position:relative}
.stat .stat-top{display:flex;align-items:center;gap:10px}
.stat .lbl{font-size:12.5px;color:var(--mut);display:flex;align-items:center;gap:8px}
.sic{width:37px;height:37px;border-radius:11px;display:grid;place-items:center;color:var(--accLt);flex-shrink:0;
 background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 34%,transparent),color-mix(in srgb,var(--cyan) 15%,transparent));border:1px solid var(--line2);
 box-shadow:0 8px 22px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(255,255,255,.14);transform:translateZ(24px)}
.sic .icn{width:18px;height:18px}
.stat .val{font-size:24px;font-weight:900;margin-top:10px;letter-spacing:.3px;transform:translateZ(14px)}
.stat .sub{font-size:11px;color:var(--mut2);margin-top:4px;transform:translateZ(8px)}
.stat.hl .val{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat::after{content:'';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent);animation:shine 6.5s ease-in-out infinite}
.stat:nth-child(2n)::after{animation-delay:-3s}
@media (hover:none){
 .stat{animation:cardfloat 6s ease-in-out infinite}
 .stat:nth-child(2n){animation-delay:-2s}.stat:nth-child(3n){animation-delay:-4s}
}
@keyframes cardfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}

/* ---------- \u0647\u06CC\u0631\u0648 \u062F\u0627\u0634\u0628\u0648\u0631\u062F ---------- */
.hero3d{perspective:1100px}
.hero-in{display:flex;align-items:center;gap:17px;padding:19px 21px;transform-style:preserve-3d;animation:herofloat 7s ease-in-out infinite}
@keyframes herofloat{0%,100%{transform:rotateX(1.3deg) rotateY(-1.7deg)}50%{transform:rotateX(-1.1deg) rotateY(1.9deg) translateY(-3px)}}
.hero-logo{width:66px;height:66px;border-radius:50%;padding:2.5px;flex-shrink:0;transform:translateZ(30px);
 background:var(--conic);box-shadow:0 12px 32px color-mix(in srgb,var(--blue) 40%,transparent)}
.hero-logo img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
.hero-t1{font-size:16.5px;font-weight:800}
.hero-t1 b{color:var(--accHi)}
.hero-t2{font-size:12px;color:var(--mut);margin-top:4px}
.hero-chips{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
/* \u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0645\u0635\u0631\u0641 */
.tu{margin-bottom:12px}
.tu:last-child{margin-bottom:2px}
.tu-h{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;margin-bottom:5px;gap:9px}
.tu-n{font-weight:800;color:var(--txt);display:flex;align-items:center;gap:7px}
.tu-n .rk{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.tu-v{font-size:11.5px;color:var(--mut);white-space:nowrap}
/* \u0648\u0636\u0639\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645 */
.sysrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}
.sysrow:last-child{border-bottom:none}
.sysrow .k{color:var(--mut);display:flex;align-items:center;gap:8px}
.sysrow .k .icn{width:15px;height:15px;color:var(--accHi)}
.sysrow .v{font-weight:700;color:var(--accLt);display:flex;align-items:center;gap:6px;direction:ltr}
.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}
.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}
.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}
.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}
.stt.ok{color:#34d399;background:rgba(52,211,153,.1)}
.stt.warn{color:#fbbf24;background:rgba(251,191,36,.1)}
.stt.bad{color:#f43f5e;background:rgba(244,63,94,.1)}

/* ---------- \u0633\u0647\u0645\u06CC\u0647\u200C\u0647\u0627\u06CC \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 (\u067E\u0644\u0646 \u0631\u0627\u06CC\u06AF\u0627\u0646) ---------- */
.qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(218px,1fr));gap:11px}
.qitem{border:1px solid var(--line);border-radius:14px;padding:13px 14px 12px;background:linear-gradient(160deg,rgba(6,11,26,.55),rgba(4,9,22,.4));position:relative;overflow:hidden}
.qitem::after{content:'';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.045),transparent);animation:shine 7.5s ease-in-out infinite}
.qitem:nth-child(2n)::after{animation-delay:-2.6s}
.qitem:nth-child(3n)::after{animation-delay:-4.4s}
.qh{display:flex;align-items:center;gap:8px;font-size:12.5px}
.qh .icn{width:16px;height:16px;color:var(--accHi)}
.qh .qn{font-weight:800;color:var(--txt)}
.qv{margin-right:auto;font-size:10.5px;color:var(--mut);direction:ltr;white-space:nowrap}
.qbar{height:9px;border-radius:99px;background:color-mix(in srgb,var(--blue) 12%,transparent);overflow:hidden;position:relative;margin:9px 0 8px}
.qbar i{display:block;height:100%;border-radius:99px;width:0;transition:width .9s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden}
.qbar i::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transform:translateX(-110%);animation:qshine 2.8s ease-in-out infinite}
@keyframes qshine{0%{transform:translateX(-110%)}55%,100%{transform:translateX(110%)}}
.qbar i.ok{background:linear-gradient(90deg,#059669,#34d399);box-shadow:0 0 10px rgba(52,211,153,.4)}
.qbar i.warn{background:linear-gradient(90deg,#d97706,#fbbf24);box-shadow:0 0 10px rgba(251,191,36,.4)}
.qbar i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e);box-shadow:0 0 10px rgba(244,63,94,.45)}
.qfoot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.qpct{font-size:11px;font-weight:800;direction:ltr}
.qpct.ok{color:#34d399}.qpct.warn{color:#fbbf24}.qpct.bad{color:#f43f5e}
.qsub{font-size:10.5px;color:var(--mut2);margin-top:7px;line-height:1.7}
.qst{font-size:10px;padding:2.5px 9px;border-radius:99px;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.qst::before{content:'';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor}
.qst.ok{color:#34d399;background:rgba(52,211,153,.1)}
.qst.warn{color:#fbbf24;background:rgba(251,191,36,.1)}
.qst.bad{color:#f43f5e;background:rgba(244,63,94,.1)}
.qhist{display:flex;align-items:flex-end;gap:5px;height:52px;margin-top:7px}
.qhist .hb{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;height:100%;justify-content:flex-end}
.qhist .hb i{display:block;width:100%;max-width:30px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,var(--accHi),color-mix(in srgb,var(--blue) 70%,transparent));min-height:3px;opacity:.85;transition:height .7s cubic-bezier(.22,1,.36,1)}
.qhist .hb.today i{box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 45%,transparent);opacity:1}
.qhist .hb span{font-size:8.5px;color:var(--mut2);white-space:nowrap}
.qmeta{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:13px;padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--blue) 16%,transparent);font-size:11.5px;color:var(--mut)}
.qmeta .icn{width:14px;height:14px;color:var(--accHi);vertical-align:-2px}
.qmeta b{color:var(--accLt);font-weight:800}
.livchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(47,217,138,.4);color:var(--ok);background:rgba(47,217,138,.08);font-weight:700;display:inline-flex;align-items:center;gap:5px}
.livchip::before{content:'';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor;animation:tw 2.2s ease-in-out infinite}
.qbanner{display:none;margin-top:13px;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,99,99,.35);background:linear-gradient(135deg,rgba(255,99,99,.13),rgba(255,140,60,.06));font-size:12px;line-height:2;color:#ffb9b9;align-items:flex-start;gap:9px}
.qbanner b{color:#ff8f8f;font-weight:800}
.qbanner .icn{width:16px;height:16px;color:#ff8f8f;flex:none;margin-top:5px}
.qbanner .qb-cd{font-variant-numeric:tabular-nums;letter-spacing:.5px}
.qbanner.ok{border-color:rgba(47,217,138,.3);background:linear-gradient(135deg,rgba(47,217,138,.1),rgba(47,217,138,.04));color:#9fe8c4}
.qbanner.ok b,.qbanner.ok .icn{color:var(--ok)}
.frow{display:grid;gap:13px;margin-bottom:13px}
.f3{grid-template-columns:1fr 1fr 1fr}.f2{grid-template-columns:1fr 1fr}
.tblwrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
table{width:100%;border-collapse:collapse;font-size:13px;min-width:820px}
th{background:rgba(10,19,42,.95);color:#9db7ea;font-size:11.5px;font-weight:700;text-align:right;padding:11px 13px;border-bottom:1px solid var(--line2);white-space:nowrap;position:sticky;top:0}
td{padding:11px 13px;border-bottom:1px solid color-mix(in srgb,var(--blue) 8%,transparent);vertical-align:middle}
tr:hover td{background:color-mix(in srgb,var(--blue) 4.5%,transparent)}
tr:last-child td{border-bottom:none}
th .icn{width:13px;height:13px;color:var(--accHi)}
.uname{font-weight:800;color:var(--txt)}
.uuuid{font-size:10.5px;color:var(--mut2);direction:ltr;text-align:right;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;min-width:90px}
.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);transition:width .4s}
.pb i.warn{background:linear-gradient(90deg,#d97706,#fbbf24)}
.pb i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e)}
.pb i.inf{background:linear-gradient(90deg,#0d9488,#2fd98a)}
.badge{display:inline-block;font-size:10px;padding:2.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt);margin:1.5px 0 1.5px 4px;direction:ltr}
.badge.tls{color:#7ee2b8;border-color:rgba(47,217,138,.35)}
.badge.p{color:#fcd34d;border-color:rgba(251,191,36,.3)}
.badge.op{color:#93c5fd;border-color:rgba(124,58,237,.45);background:rgba(124,58,237,.12);direction:rtl}
.badge.fp{color:#a5b4fc;border-color:rgba(99,102,241,.45);background:rgba(99,102,241,.12);direction:rtl;margin-right:4px}
.btn:disabled{opacity:.55;cursor:wait;transform:none;filter:none}
.row-acts .btn.icon{transition:transform .15s}
.row-acts .btn.icon:hover{transform:translateY(-2px) scale(1.06)}
.row-acts{display:flex;gap:5px;flex-wrap:wrap}
.mut{color:var(--mut2);font-size:12px}
.note{font-size:12.5px;line-height:1.9;color:var(--mut)}
.notice{border:1px solid rgba(255,176,32,.35);background:rgba(255,176,32,.07);color:#ffd88a;border-radius:13px;padding:13px 16px;font-size:13px;margin-bottom:15px;line-height:1.9}
.locknote{display:flex;gap:11px;align-items:flex-start;border:1px solid color-mix(in srgb,var(--blue) 30%,transparent);background:color-mix(in srgb,var(--blue) 8%,transparent);border-radius:14px;padding:13px 15px;font-size:12.5px;line-height:1.95;color:var(--accLt);margin-bottom:15px}
.locknote .icn{width:19px;height:19px;margin-top:4px;flex-shrink:0;color:var(--accHi)}
.lockchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(255,176,32,.45);color:#ffd88a;background:rgba(255,176,32,.09);font-weight:700;letter-spacing:.4px}
.roitem{display:inline-block;font-size:11px;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3.5px 10px;color:var(--accLt);background:rgba(4,9,22,.6);margin:0 0 5px 5px;font-family:ui-monospace,monospace}
.tgcard{display:flex;align-items:center;gap:13px;margin-top:15px}
.tgcard img{width:44px;height:44px;object-fit:cover;border-radius:50%;box-shadow:0 0 16px color-mix(in srgb,var(--blue) 40%,transparent)}
.tgi{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--accHi);background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0}
.tgi .icn{width:20px;height:20px}
.chk{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--txt);cursor:pointer;user-select:none}
.chk input{width:16px;height:16px;accent-color:var(--blue)}
.pgrid{display:flex;flex-wrap:wrap;gap:7px}
.popt{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:10px;padding:6px 11px;font-size:12.5px;cursor:pointer;transition:all .15s;color:var(--mut)}
.popt input{width:14px;height:14px;accent-color:var(--blue)}
.popt:has(input:checked){border-color:var(--blue);color:var(--txt);background:color-mix(in srgb,var(--blue) 13%,transparent);box-shadow:0 0 10px color-mix(in srgb,var(--blue) 15%,transparent)}
.lg{font-size:12px;color:var(--mut);margin-top:7px;line-height:1.9}

/* ---------- \u062A\u0645 \u0631\u0646\u06AF\u06CC: \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631 ---------- */
.themegrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px}
.tsw{cursor:pointer;border:1px solid var(--line);border-radius:12px;padding:11px 8px 9px;text-align:center;background:rgba(4,9,22,.5);transition:transform .16s,border .16s,box-shadow .16s;position:relative}
.tsw:hover{transform:translateY(-2px);border-color:var(--line2)}
.tsw .sw{width:34px;height:34px;border-radius:50%;margin:0 auto 8px;box-shadow:0 4px 12px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.28)}
.tsw .sn1{font-size:11px;font-weight:800;color:var(--txt);line-height:1.5}
.tsw.act{border-color:var(--blue);box-shadow:0 0 0 2px color-mix(in srgb,var(--blue) 35%,transparent)}
.tsw .stchip{position:absolute;top:5px;left:7px;font-size:8.5px;padding:1px 6px;border-radius:99px;background:var(--accGrad);color:#fff;font-weight:800}

/* ---------- \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631 \u0633\u0641\u0627\u0631\u0634\u06CC (\u0634\u06CC\u062A \u0645\u062F\u0631\u0646 \u2014 \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 dropdown \u062E\u0627\u0645\u0648\u0634 \u0633\u06CC\u0633\u062A\u0645) ---------- */
.pkfield{display:flex;align-items:center;gap:10px;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:8px 13px;font-size:14px;cursor:pointer;transition:border .2s,box-shadow .2s;user-select:none;min-height:47px}
.pkfield:hover,.pkfield.open{border-color:var(--blue);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 18%,transparent)}
.pkfield .pkic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0;color:var(--accHi)}
.pkfield .pkic .icn{width:16px;height:16px}
.pkfield .pklbl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;font-size:13.5px}
.pkfield .pklbl.ph{color:var(--mut);font-weight:400}
.pkfield .pkchev{color:var(--mut);transition:transform .25s;flex-shrink:0;display:grid}
.pkfield.open .pkchev{transform:rotate(180deg)}
.pks-mask{position:fixed;inset:0;background:rgba(2,5,14,.72);backdrop-filter:blur(7px);z-index:70;display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .22s}
.pks-mask.show{opacity:1;pointer-events:auto}
.pks{width:560px;max-width:100%;max-height:76vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-bottom:none;border-radius:22px 22px 0 0;padding:9px 16px 22px;transform:translateY(46px);transition:transform .26s cubic-bezier(.2,.9,.3,1.1);box-shadow:0 -18px 50px rgba(0,0,0,.55)}
.pks-mask.show .pks{transform:translateY(0)}
.pks-grip{width:44px;height:4.5px;border-radius:99px;background:var(--line2);margin:4px auto 8px}
.pks-hd{display:flex;align-items:center;gap:9px;padding:4px 2px 11px;position:sticky;top:0;background:var(--card2);z-index:2}
.pks-hd b{font-size:14.5px}
.pks-hd .sp{flex:1}
.pks-hd .pkx{cursor:pointer;color:var(--mut);display:grid;padding:5px;border-radius:9px;border:1px solid var(--line);transition:all .15s}
.pks-hd .pkx:hover{color:var(--txt);border-color:var(--line2)}
.pkopt{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid transparent;border-radius:13px;cursor:pointer;transition:all .15s;margin-bottom:4px}
.pkopt:hover{background:color-mix(in srgb,var(--blue) 8%,transparent)}
.pkopt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 14%,transparent)}
.pkopt .pkic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex-shrink:0;color:var(--accHi);background:color-mix(in srgb,var(--blue) 13%,transparent);border:1px solid var(--line2)}
.pkopt .pkic .icn{width:18px;height:18px}
.pkopt .pkt{flex:1;min-width:0}
.pkopt .pkt b{display:block;font-size:13.5px;color:var(--txt)}
.pkopt .pkt span{display:block;font-size:10.5px;color:var(--mut);margin-top:2px;line-height:1.7}
.pkopt .pkck{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--accGrad);color:#fff;flex-shrink:0}
.pkopt .pkck .icn{width:12px;height:12px}
@media(min-width:640px){.pks-mask{align-items:center;padding:18px}.pks{border-radius:20px;border-bottom:1px solid var(--line2);max-height:80vh}}
/* ---------- \u0645\u062E\u0632\u0646 \u0622\u06CC\u200C\u067E\u06CC \u067E\u0631\u0633\u0631\u0639\u062A ---------- */
.rpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:8px;margin-top:9px}
.rpit{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:11px;padding:8px 10px;background:rgba(5,10,24,.55);transition:border .15s,transform .15s}
.rpit:hover{border-color:var(--line2);transform:translateY(-1px)}
.rpit .rpi{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--cyan) 13%,transparent);border:1px solid var(--line2);color:var(--accHi);flex-shrink:0}
.rpit .rpi .icn{width:14px;height:14px}
.rpit .rpt{flex:1;min-width:0}
.rpit .rpt b{display:block;font-size:10.8px;direction:ltr;text-align:right;font-family:ui-monospace,monospace;color:var(--accLt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rpit .rpt span{display:block;font-size:9.3px;color:var(--mut);margin-top:1.5px}
.rpit .rpa{font-size:9.5px;font-weight:800;padding:4px 10px;border-radius:99px;border:1px solid var(--blue);color:var(--accHi);cursor:pointer;background:transparent;transition:all .15s;flex-shrink:0}
.rpit .rpa:hover{background:color-mix(in srgb,var(--blue) 16%,transparent)}
.rpit.in{border-color:color-mix(in srgb,var(--ok) 55%,transparent)}
.rpfl{font-style:normal;font-size:11px;margin-inline-end:3px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}
#rp-cc{font-size:10px;color:var(--accLt)}
#rp-cc b{color:var(--accHi)}
.rpit.in .rpa{border-color:var(--ok);color:var(--ok)}
.rpit.testing .rpa{opacity:.55;pointer-events:none}

/* ---------- \u0641\u0631\u0645 \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0634\u062F\u0647 ---------- */
.fgrp{border:1px solid var(--line);border-radius:14px;padding:15px 15px 9px;margin-bottom:13px;background:rgba(6,11,26,.45);position:relative}
.fgrp::before{content:'';position:absolute;inset:0;border-radius:14px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 12%,transparent),transparent 45%,color-mix(in srgb,var(--cyan) 9%,transparent));}
.fgrp:hover::before{opacity:1}
.fgtitle{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:var(--accLt);margin-bottom:12px}
.fgtitle .icn{width:15px;height:15px;color:var(--accHi)}
.fgtitle .fnum{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.nu-preview{border:1px dashed var(--line2);border-radius:14px;padding:13px 15px;margin-top:6px;background:color-mix(in srgb,var(--blue) 5%,transparent)}
.nvp-title{font-size:12px;font-weight:800;color:var(--accLt);display:flex;align-items:center;gap:7px;margin-bottom:9px}
.nvp-grid{display:flex;gap:7px;flex-wrap:wrap}
.nvp{display:inline-flex;flex-direction:column;background:rgba(4,9,22,.6);border:1px solid var(--line);border-radius:10px;padding:6px 12px;min-width:88px}
.nvp .n1{font-size:9.5px;color:var(--mut2)}
.nvp .n2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:2px}
.spin{animation:spin .9s linear infinite}

/* ---------- \u0632\u06CC\u0628\u0627\u0633\u0627\u0632\u06CC: \u0627\u0648\u0631\u0648\u0631\u0627 \u0645\u062A\u062D\u0631\u06A9 + \u0631\u06CC\u0646\u06AF \u0645\u0635\u0631\u0641 + \u0622\u0648\u0627\u062A\u0627\u0631 + \u06A9\u0627\u0631\u062A\u200C\u0647\u0627\u06CC \u062A\u0627\u0632\u0647 ---------- */
.aurora{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.aurora i{position:absolute;border-radius:50%;filter:blur(85px);opacity:.15;animation:aur 24s ease-in-out infinite alternate}
.aurora i:nth-child(1){width:540px;height:540px;background:var(--aurA);top:-170px;right:-130px}
.aurora i:nth-child(2){width:430px;height:430px;background:var(--aurB);bottom:-150px;left:-110px;animation-delay:-9s}
.aurora i:nth-child(3){width:300px;height:300px;background:var(--aurC);top:42%;left:32%;opacity:.09;animation-delay:-15s}
@keyframes aur{from{transform:translate(0,0) scale(1)}to{transform:translate(-72px,52px) scale(1.2)}}
.ring3d{position:relative;width:88px;height:88px;flex-shrink:0;margin-right:auto;transform:translateZ(26px)}
.ring3d svg{width:88px;height:88px;transform:rotate(-90deg);display:block}
.ring3d circle{fill:none;stroke-width:7.5;stroke-linecap:round}
.ring3d .bgc{stroke:color-mix(in srgb,var(--blue) 14%,transparent)}
.ring3d .fgc{stroke:url(#rg);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--cyan) 50%,transparent));transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)}
#rg stop:nth-child(1){stop-color:var(--blue)}
#rg stop:nth-child(2){stop-color:var(--cyan)}
.ring3d .rlbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.ring3d .rlbl b{font-size:15px;font-weight:900;color:var(--accHi);display:block;line-height:1.1}
.ring3d .rlbl span{font-size:8.5px;color:var(--mut2);display:block;margin-top:1px}
.rct{display:flex;align-items:center;gap:10px;padding:8.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}
.rct:last-child{border-bottom:none}
.uav{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:14px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}
.rct .rn{font-weight:800;color:var(--txt)}
.rct .rv{margin-right:auto;font-size:11px;color:var(--mut);white-space:nowrap;display:flex;align-items:center;gap:6px}
.step{display:flex;align-items:flex-start;gap:10px;padding:8px 2px;font-size:12.5px;line-height:1.8}
.step .sn{width:22px;height:22px;border-radius:8px;display:grid;place-items:center;font-size:10.5px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2);flex-shrink:0;margin-top:2px}
.step .st-x{color:var(--mut)}
.step .st-x b{color:var(--accLt)}
.gstrow{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
.gst{flex:1;min-width:110px;background:rgba(6,11,26,.65);border:1px solid var(--line);border-radius:11px;padding:9px 12px;text-align:center}
.gst .g1{font-size:10.5px;color:var(--mut2)}
.gst .g2v{font-size:13.5px;font-weight:800;color:var(--accLt);margin-top:3px}
.gst .g2v.hl{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.panel-card.hoverglow{position:relative}
.panel-card.hoverglow::before{content:'';position:absolute;inset:-1px;border-radius:var(--rad);padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.panel-card.hoverglow:hover::before{opacity:1}

/* ---------- \u0645\u0648\u062F\u0627\u0644 ---------- */
.mask{position:fixed;inset:0;background:rgba(2,5,14,.78);backdrop-filter:blur(6px);z-index:50;display:flex;align-items:center;justify-content:center;padding:18px}
.modal{width:620px;max-width:97vw;max-height:92vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-radius:20px;padding:23px;
 box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px color-mix(in srgb,var(--blue) 14%,transparent);animation:fadein .22s ease}
.modal h3{font-size:16px;margin-bottom:15px;display:flex;align-items:center;gap:9px}
.mfoot{display:flex;gap:9px;justify-content:flex-start;margin-top:17px}
.linkbox{display:flex;align-items:center;gap:8px;background:rgba(4,9,22,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:8px}
.linkbox code{flex:1;direction:ltr;text-align:left;font-size:11px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.linkbox .cp{cursor:pointer;font-size:11px;padding:4px 10px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;display:inline-flex;align-items:center;gap:5px}
.linkbox .cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.linkbox .cp .icn{width:12px;height:12px}
.qrwrap{display:flex;justify-content:center;padding:16px;background:#fff;border-radius:14px;margin:13px 0}
.qrwrap svg{width:230px;height:230px}
#toast{position:fixed;bottom:26px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;
 padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:99;animation:fadein .2s ease}
.sechd{display:flex;align-items:center;gap:11px;margin-bottom:14px;flex-wrap:wrap}
.sechd .sp{flex:1}
.inp-sm{max-width:220px}
.kbd{direction:ltr;display:inline-block;background:color-mix(in srgb,var(--blue) 12%,transparent);border:1px solid var(--line);border-radius:7px;padding:2px 8px;font-size:11px;color:var(--accLt)}
@media (max-width:900px){
 .app{flex-direction:column}
 aside{width:100%;height:auto;position:static;flex-direction:row;align-items:center;overflow-x:auto;padding:11px 13px;gap:9px}
 .side-brand{padding:0 5px 0 0}.side-brand .tg{display:none}
 .nav{flex-direction:row}.nav button{padding:9px 12px;font-size:12.5px;white-space:nowrap}.nav button span.txt{display:none}
 .nav .cnt{position:absolute;top:-4px;left:-4px;margin:0}
 .side-foot{margin:0;border:none;flex-direction:row;padding:0 0 0 8px}
 main{padding:17px 13px 34px}
 .f3,.f2{grid-template-columns:1fr}
 .g2{grid-template-columns:1fr}
 .hero-in{flex-direction:column;text-align:center}
 .hero-chips{justify-content:center}
}
/* ===== v2.6: \u0627\u0646\u06CC\u0645\u06CC\u0634\u0646\u200C\u0647\u0627\u06CC \u0645\u06CC\u06A9\u0631\u0648 + \u0628\u062E\u0634 \u062A\u0644\u06AF\u0631\u0627\u0645 + \u062A\u0645 \u0631\u0646\u06AF\u06CC\u0646\u200C\u06A9\u0645\u0627\u0646 ===== */
@keyframes fadeUp{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}
@keyframes popIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes shakeX{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
@keyframes spinIn{from{opacity:0;transform:rotate(-120deg) scale(.6)}to{opacity:1;transform:rotate(0) scale(1)}}
/* \u062F\u06A9\u0645\u0647\u200C\u0647\u0627: \u0631\u06CC\u067E\u0644 + \u0641\u0634\u0631\u062F\u0646 + \u062F\u0631\u062E\u0634\u0634 */
.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s,box-shadow .2s}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:translateY(0) scale(.94)}
.btn:focus-visible{outline:2px solid var(--accHi);outline-offset:2px}
.btn:not(.ghost):not(.danger)::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.34) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn:not(.ghost):not(.danger):hover::before{animation:shineMove .9s ease}
.btn.danger::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn.danger:hover::before{animation:shineMove .9s ease}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.38);pointer-events:none;animation:rippleX .65s ease-out forwards;z-index:1}
.ghost .ripple{background:color-mix(in srgb,var(--blue) 26%,transparent)}
.pkopt,.cp,.tsw,.roitem{position:relative;overflow:hidden}
/* \u0648\u0631\u0648\u062F \u06A9\u0627\u0631\u062A\u200C\u0647\u0627 \u0628\u0627 \u062A\u0627\u062E\u06CC\u0631 \u067E\u0644\u06A9\u0627\u0646\u06CC */
section.sec.act>*{animation:fadeUp .5s cubic-bezier(.22,.9,.36,1) both}
section.sec.act>*:nth-child(2){animation-delay:.06s}
section.sec.act>*:nth-child(3){animation-delay:.12s}
section.sec.act>*:nth-child(4){animation-delay:.18s}
section.sec.act>*:nth-child(5){animation-delay:.24s}
section.sec.act>*:nth-child(6){animation-delay:.3s}
section.sec.act>*:nth-child(7){animation-delay:.36s}
#login-card,#setup-card{animation:popIn .6s cubic-bezier(.34,1.56,.64,1)}
.card3d.shake{animation:shakeX .5s ease}
/* \u0631\u062F\u06CC\u0641 \u062C\u062F\u0648\u0644 + \u0646\u0627\u0648\u0628\u0631\u06CC */
tbody tr{transition:background .18s,transform .18s}
tbody tr:hover{background:color-mix(in srgb,var(--blue) 7%,transparent)}
.nav button{transition:transform .18s,background .18s,color .18s}
.nav button:hover{transform:translateX(-4px)}
.nav button.act{transform:none}
/* \u0686\u06CC\u067E \u0645\u062A\u0635\u0644\u06CC\u0646 */
.conns{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;padding:4px 12px;border-radius:99px;border:1px solid var(--line2);color:var(--mut);background:rgba(4,9,22,.5)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:8px;height:8px;border-radius:99px;background:currentColor;flex-shrink:0}
.conns.on i{animation:livePulse 1.7s infinite}
/* ===== \u0628\u062E\u0634 \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 ===== */
.tg-gen{display:flex;flex-direction:column;gap:12px}
.tg-big{width:100%;padding:15px;font-size:15.5px}
.tgres{border:1px dashed var(--line2);border-radius:15px;padding:15px;animation:popIn .4s cubic-bezier(.34,1.56,.64,1) both;background:rgba(4,9,22,.45)}
.tg-host{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:11px}
.tg-host b{font-family:ui-monospace,monospace;font-size:13.5px;color:var(--accLt);direction:ltr}
.tg-ms{font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}
.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}
.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}
.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}
.tg-ok{font-size:11px;color:var(--ok);border:1px solid rgba(47,217,138,.4);background:rgba(47,217,138,.08);border-radius:99px;padding:3px 10px;font-weight:700}
.tg-links{display:flex;flex-direction:column;gap:8px}
.tg-hist{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px}
.tg-hist span{font-size:10.5px;font-family:ui-monospace,monospace;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3px 9px;color:var(--mut);background:rgba(4,9,22,.55);animation:fadeUp .4s both}
.tg-sponsor{display:flex;align-items:center;gap:13px;border:1px solid color-mix(in srgb,#229ED9 36%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:15px;padding:14px}
.tg-sponsor img{width:46px;height:46px;border-radius:50%;box-shadow:0 0 18px rgba(34,158,217,.45)}
.bot-status{display:flex;flex-direction:column;gap:7px;font-size:12.5px}
.bot-status .k{color:var(--mut);min-width:92px;display:inline-block}
.bot-status .v{font-weight:700;color:var(--txt)}
.stt-b{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}
.stt-b.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.stt-b.off{color:var(--mut);border-color:var(--line2);background:rgba(4,9,22,.5)}
/* \u062A\u0645 \u0631\u0646\u06AF\u06CC\u0646\u200C\u06A9\u0645\u0627\u0646 */
[data-theme="rainbow"]{--bg0:#0b0618;--bg1:#120a24;--card:rgba(28,17,58,.78);--card2:rgba(20,12,42,.92);
  --line:rgba(190,160,255,.16);--line2:rgba(190,160,255,.34);--txt:#f0e9ff;--mut:#a89ac9;--mut2:#6f6194;
  --ok:#2fd98a;--warn:#ffb020;--bad:#ff5470;--blue:#a78bfa;--cyan:#f0abfc;
  --accLt:#e8dcff;--accHi:#c4b5fd;--glow:0 0 22px rgba(167,139,250,.4);
  --accGrad:linear-gradient(135deg,#ff5f6d,#ffc371 30%,#7ee8fa 65%,#a88bff);
  --accGrad2:linear-gradient(90deg,#ff5f6d,#a88bff,#7ee8fa);
  --accTextGrad:linear-gradient(135deg,#ffd6a5,#ffadad 30%,#bdb2ff 65%,#a0f0ed)}
[data-theme="rainbow"] .btn,[data-theme="rainbow"] .hero-in{background-size:200% 200%;animation:gradShift 7s ease infinite}
[data-theme="rainbow"] .ring3d svg .fgc{stroke:url(#rg)}
[data-theme="rainbow"] .hero-t1 b{background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
/* \u0627\u0633\u06A9\u0631\u0648\u0644\u200C\u0628\u0627\u0631 \u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u0631\u0646\u06AF\u06CC */
::selection{background:color-mix(in srgb,var(--blue) 40%,transparent);color:#fff}
::-webkit-scrollbar{width:9px;height:9px}
::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 32%,transparent);border-radius:99px;border:2px solid var(--bg0)}
::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--blue) 55%,transparent)}
::-webkit-scrollbar-track{background:transparent}
/* \u0622\u06CC\u06A9\u0648\u0646\u200C\u0647\u0627\u06CC \u0631\u0646\u06AF\u06CC \u0645\u062A\u0646\u0648\u0639 (\u062A\u0646\u0648\u0639 \u0631\u0646\u06AF\u06CC \u06A9\u0627\u0631\u062A\u200C\u0647\u0627) */
.panel-card:nth-child(4n) .hic{filter:hue-rotate(75deg)}
.panel-card:nth-child(4n+1) .hic{filter:hue-rotate(160deg)}
.panel-card:nth-child(4n+2) .hic{filter:hue-rotate(240deg)}
.card.stat:nth-child(6n) .sic{filter:hue-rotate(70deg)}
.card.stat:nth-child(6n+2) .sic{filter:hue-rotate(150deg)}
.card.stat:nth-child(6n+4) .sic{filter:hue-rotate(230deg)}
</style>
</head>
<body>

<!-- ================= \u0627\u0633\u067E\u0631\u0627\u06CC\u062A \u0622\u06CC\u06A9\u0648\u0646\u200C\u0647\u0627\u06CC SVG ================= -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-act" viewBox="0 0 24 24"><path d="M3 12h4l2.5-7 4.5 14 2.5-7H21"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M5 20v-9M12 20V4M19 20v-6"/></symbol>
<symbol id="i-db" viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13"/><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="3.8"/><path d="M10.2 12.8 20 3M15.5 4.8l3.6 3.6M12.4 8l2.5 2.5"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>
<symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20l4.5-1 11-11a2.12 2.12 0 0 0-3-3l-11 11z"/><path d="M13.5 6.5l3 3"/></symbol>
<symbol id="i-pause" viewBox="0 0 24 24"><path d="M9 5.5v13M15 5.5v13"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5z"/></symbol>
<symbol id="i-reset" viewBox="0 0 24 24"><path d="M4 4.5v5.2h5.2"/><path d="M4.6 13.8a8 8 0 1 0 1.7-7.6L4 9.7"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 6.5h16"/><path d="M8.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h4.4a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l1 13A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5l1-13"/><path d="M10 10.5v6M14 10.5v6"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>
<symbol id="i-out" viewBox="0 0 24 24"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M9 6H5.5A1.5 1.5 0 0 0 4 7.5v11A1.5 1.5 0 0 0 5.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/></symbol>
<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="i-eyeoff" viewBox="0 0 24 24"><path d="M4 4l16 16"/><path d="M10.6 5.9a9.8 9.8 0 0 1 1.4-.4c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-2.4 3.2M6.6 6.9A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9.4 9.4 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></symbol>
<symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></symbol>
<symbol id="i-wifi" viewBox="0 0 24 24"><path d="M3 9.5C8 4.8 16 4.8 21 9.5"/><path d="M6.5 13.5C9.9 10.6 14.1 10.6 17.5 13.5"/><path d="M10 17.2c1.2-1 2.8-1 4 0"/><circle cx="12" cy="19.6" r=".9"/></symbol>
<symbol id="i-unit" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.3h16M9.3 9.3V20"/></symbol>
<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>
<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>
<symbol id="i-server" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="6.5" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.8h.01M17 10.5h.01"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>
<symbol id="i-pal" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .4 18c1.4 0 2.2-.9 2.2-2 0-.6-.3-1.1-.6-1.5-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.2A4.3 4.3 0 0 0 21 9.9C20.6 6.1 16.7 3 12 3z"/><circle cx="7.6" cy="10.6" r="1"/><circle cx="12" cy="7.4" r="1"/><circle cx="16.4" cy="10.6" r="1"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>
<symbol id="i-bot" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4.5M9.5 4.5h5"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M9.5 16.2h5"/><path d="M1.8 12.5v3M22.2 12.5v3"/></symbol>
<symbol id="i-plane" viewBox="0 0 24 24"><path d="M21 4 3 11.2l6 2.1L11.2 20l2.6-5.4L21 4z"/><path d="M9 13.3 21 4"/></symbol>
</defs></svg>

<!-- ================= \u0648\u0631\u0648\u062F ================= -->
<div id="view-login" class="scene">
  <div class="orb a"></div><div class="orb b"></div><div class="orb c"></div>
  <div class="stars" id="stars"></div>
  <div class="card3d" id="login-card">
    <div class="shine"></div>
    <div class="halo"><img class="av" src="${G}" alt="MASTER YOUSEF"></div>
    <div class="brand">MASTER YOUSEF</div>
    <div class="brand-sub">\u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u2014 \u0648\u0631\u0648\u062F \u0645\u062F\u06CC\u0631</div>
    <div class="pwrap-lg"><input id="login-pass" type="password" placeholder="\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u067E\u0646\u0644" autocomplete="current-password"><button class="eye" id="login-eye" type="button" title="\u0646\u0645\u0627\u06CC\u0634 \u0631\u0645\u0632"><svg class="icn"><use href="#i-eye"/></svg></button></div>
    <button class="btn" id="btn-login" style="margin-top:13px"><svg class="icn"><use href="#i-key"/></svg>\u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644</button>
    <div class="err" id="login-err"></div>
    <div class="lg-chips">
      <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>\u2014</span></span>
      <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="login-clock" dir="ltr">--:--:--</span></span>
      <span class="chip on"><span class="dot"></span>\u0627\u062A\u0635\u0627\u0644 \u0627\u0645\u0646 TLS</span>
    </div>
    <div class="lg-note"><svg class="icn"><use href="#i-shield"/></svg><span>\u0627\u062A\u0635\u0627\u0644 \u0634\u0645\u0627 \u0627\u0632 \u062F\u0627\u0645\u0646\u0647 \u0631\u0633\u0645\u06CC Cloudflare \u0628\u0627 \u0631\u0645\u0632\u06AF\u0630\u0627\u0631\u06CC \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0631\u0645\u0632 \u067E\u0646\u0644 \u0631\u0627 \u0641\u0642\u0637 \u062F\u0631 \u0627\u062E\u062A\u06CC\u0627\u0631 \u0627\u0641\u0631\u0627\u062F \u0645\u0648\u0631\u062F \u0627\u0639\u062A\u0645\u0627\u062F \u0642\u0631\u0627\u0631 \u062F\u0647\u06CC\u062F.</span></div>
    <div class="auth-foot"><img class="av" src="${G}" alt=""><a href="${z}" target="_blank">\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 MASTER YOUSEF</a></div>
    <div class="ver-chip">\u0646\u0633\u062E\u0647 ${N}<span id="login-colo"></span></div>
  </div>
</div>

<!-- ================= \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0627\u0648\u0644\u06CC\u0647 ================= -->
<div id="view-setup" class="scene hide">
  <div class="orb a"></div><div class="orb b"></div>
  <div class="card3d" id="setup-card">
    <div class="shine"></div>
    <div class="halo"><img class="av" src="${G}" alt="MASTER YOUSEF"></div>
    <div class="brand">MASTER YOUSEF</div>
    <div class="brand-sub">\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0627\u0648\u0644\u06CC\u0647 \u2014 \u0631\u0645\u0632 \u0645\u062F\u06CC\u0631 \u0631\u0627 \u062A\u0639\u06CC\u06CC\u0646 \u06A9\u0646\u06CC\u062F</div>
    <div class="field"><input id="setup-pass" type="password" placeholder="\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 (\u062D\u062F\u0627\u0642\u0644 \u06F5 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631)"></div>
    <div class="field"><input id="setup-pass2" type="password" placeholder="\u062A\u06A9\u0631\u0627\u0631 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631"></div>
    <button class="btn" id="btn-setup"><svg class="icn"><use href="#i-zap"/></svg>\u0634\u0631\u0648\u0639 \u067E\u0646\u0644</button>
    <div class="err" id="setup-err"></div>
    <div class="ver-chip">\u0646\u0633\u062E\u0647 ${N}</div>
  </div>
</div>
<!-- ================= \u0627\u067E\u0644\u06CC\u06A9\u06CC\u0634\u0646 ================= -->
<div id="view-app" class="app hide">
  <div class="aurora"><i></i><i></i><i></i></div>
  <aside>
    <div class="side-brand">
      <img class="av" src="${G}" alt="">
      <div><div class="nm">MASTER YOUSEF</div><div class="tg">\u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF</div></div>
    </div>
    <nav class="nav">
      <button data-sec="dash" class="act"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="txt">\u062F\u0627\u0634\u0628\u0648\u0631\u062F</span></button>
      <button data-sec="users"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></svg><span class="txt">\u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span><span class="cnt hide" id="nav-users-count">0</span></button>
      <button data-sec="add"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.6"/><path d="M3.2 19.6c.9-3.2 3.4-5 6.8-5s5.9 1.8 6.8 5"/><path d="M18.5 6.5v6M15.5 9.5h6"/></svg><span class="txt">\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631</span></button>
      <button data-sec="traffic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5v13M7.5 17.5l-3.2-3.4M7.5 17.5l3.2-3.4"/><path d="M16.5 19.5v-13M16.5 6.5l-3.2 3.4M16.5 6.5l3.2 3.4"/></svg><span class="txt">\u0622\u067E\u0644\u0648\u062F / \u062F\u0627\u0646\u0644\u0648\u062F</span></button>
      <button data-sec="tg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4 3 11.2l6 2.1L11.2 20l2.6-5.4L21 4z"/><path d="M9 13.3 21 4"/></svg><span class="txt">\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645</span><span class="cnt hide" id="nav-tg-live">\u{1F7E2}</span></button>
      <button data-sec="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h0a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg><span class="txt">\u062A\u0646\u0638\u06CC\u0645\u0627\u062A</span></button>
    </nav>
    <div class="side-foot">
      <a href="${z}" target="_blank" id="side-telegram"><svg class="icn"><use href="#i-send"/></svg>\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645</a>
      <span>\u0646\u0633\u062E\u0647 ${N}</span>
    </div>
  </aside>

  <main>
    <div class="topbar">
      <h1 id="page-title">\u062F\u0627\u0634\u0628\u0648\u0631\u062F</h1>
      <div class="sp"></div>
      <span class="chip" id="kvchip"><span class="dot"></span>\u2026</span>
      <button class="btn ghost sm" id="btn-logout">\u062E\u0631\u0648\u062C</button>
    </div>

    <!-- ===== \u062F\u0627\u0634\u0628\u0648\u0631\u062F ===== -->
    <section class="sec act" id="sec-dash">
      <div class="notice hide" id="no-kv">\u0627\u062A\u0635\u0627\u0644 KV \u062A\u0634\u062E\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0646\u0634\u062F \u2014 \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u0648 \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u062F\u0627\u0626\u0645\u06CC \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0627\u0633\u062A. \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648\u0631\u06A9\u0631 \u06CC\u06A9 \u0641\u0636\u0627\u06CC KV \u0628\u0627 \u0646\u0627\u0645 <span class="kbd">KV</span> \u0645\u062A\u0635\u0644 \u06A9\u0646\u06CC\u062F.</div>

      <div class="hero3d">
        <div class="card hero-in">
          <div class="hero-logo"><img class="av" src="${G}" alt="MASTER YOUSEF"></div>
          <div style="min-width:0">
            <div class="hero-t1">\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F \u0628\u0647 <b>MASTER YOUSEF</b></div>
            <div class="hero-t2">\u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF VLESS over WebSocket \u2014 \u0646\u0633\u062E\u0647 ${N}</div>
            <div class="hero-chips">
              <span class="chip on"><span class="dot"></span>\u067E\u0646\u0644 \u0622\u0646\u0644\u0627\u06CC\u0646 \u0627\u0633\u062A</span>
              <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>\u2014</span></span>
              <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="dash-clock" dir="ltr">--:--:--</span></span>
              <span class="chip" id="hero-users"><svg class="icn"><use href="#i-users"/></svg>\u06F0 \u06A9\u0627\u0631\u0628\u0631</span>
              <span class="chip" id="hero-req" title="\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u2014 \u0628\u062E\u0634 \u0633\u0647\u0645\u06CC\u0647\u200C\u0647\u0627 \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F"><svg class="icn"><use href="#i-gauge"/></svg>\u2026</span>
              <span class="chip" id="hero-colo" title="\u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u06A9\u0647 \u0628\u0647 \u0634\u0645\u0627 \u067E\u0627\u0633\u062E \u0645\u06CC\u200C\u062F\u0647\u062F \u2014 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0628\u0633\u062A\u0647 \u0628\u0647 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0645\u062A\u0641\u0627\u0648\u062A \u0627\u0633\u062A"><svg class="icn"><use href="#i-server"/></svg><span dir="ltr">\u2026</span></span>
              <span class="chip" id="hero-host"><svg class="icn"><use href="#i-globe"/></svg><span dir="ltr">\u2026</span></span>
            </div>
          </div>
          <div class="ring3d" title="\u0645\u0635\u0631\u0641 \u06A9\u0644 \u0627\u0632 \u0633\u0647\u0645\u06CC\u0647 \u062A\u0639\u06CC\u06CC\u0646\u200C\u0634\u062F\u0647">
            <svg viewBox="0 0 88 88"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#19c8ff"/></linearGradient></defs><circle class="bgc" cx="44" cy="44" r="37"/><circle class="fgc" id="ring-fg" cx="44" cy="44" r="37" stroke-dasharray="232.5" stroke-dashoffset="232.5"/></svg>
            <div class="rlbl"><div><b id="ring-pct">\u06F0\u066A</b><span>\u0645\u0635\u0631\u0641 \u06A9\u0644</span></div></div>
          </div>
        </div>
      </div>

      <div class="grid g-stats" style="margin-top:14px">
        <div class="card stat t3d hl" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-users"/></svg></span><span class="lbl">\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647</span></div>
          <div class="val" id="st-users">\u06F0</div><div class="sub">\u0645\u062C\u0645\u0648\u0639 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u067E\u0646\u0644</div>
        </div>
        <div class="card stat t3d hl" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-act"/></svg></span><span class="lbl">\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0641\u0639\u0627\u0644</span></div>
          <div class="val" id="st-active">\u06F0</div><div class="sub" id="st-off-sub">\u063A\u06CC\u0631\u0641\u0639\u0627\u0644: \u06F0 \u2014 \u0645\u0646\u0642\u0636\u06CC: \u06F0</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-up"/></svg></span><span class="lbl">\u0622\u067E\u0644\u0648\u062F \u06A9\u0644</span></div>
          <div class="val" id="st-up">0 B</div><div class="sub">\u0627\u0632 \u0633\u0645\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0628\u0647 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-down"/></svg></span><span class="lbl">\u062F\u0627\u0646\u0644\u0648\u062F \u06A9\u0644</span></div>
          <div class="val" id="st-down">0 B</div><div class="sub">\u0627\u0632 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u0628\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-chart"/></svg></span><span class="lbl">\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0644</span></div>
          <div class="val" id="st-total">0 B</div><div class="sub" id="st-usage-sub">\u0622\u067E\u0644\u0648\u062F + \u062F\u0627\u0646\u0644\u0648\u062F</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-db"/></svg></span><span class="lbl">\u0633\u0647\u0645\u06CC\u0647 \u06A9\u0644 \u062A\u0639\u06CC\u06CC\u0646\u200C\u0634\u062F\u0647</span></div>
          <div class="val" id="st-quota">\u221E</div><div class="sub" id="st-quota-sub">\u0645\u062C\u0645\u0648\u0639 \u062D\u062C\u0645 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</div>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-chart"/></svg></span>\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0645\u0635\u0631\u0641 <span class="ln"></span></h2>
          <div id="dash-top"></div>
        </div>
        <div class="panel-card t3d hoverglow" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>\u0648\u0636\u0639\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645 <span class="ln"></span></h2>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-zap"/></svg>\u0645\u0648\u062A\u0648\u0631</span><span class="v">VLESS over WS</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-info"/></svg>\u0646\u0633\u062E\u0647 \u067E\u0646\u0644</span><span class="v" id="si-ver">\u2026</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>\u062F\u0627\u0645\u0646\u0647 \u0627\u062A\u0635\u0627\u0644</span><span class="v" id="si-host" title="\u06A9\u0644\u06CC\u06A9 = \u06A9\u067E\u06CC \u062F\u0627\u0645\u0646\u0647" style="cursor:pointer">\u2014</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-db"/></svg>\u0641\u0636\u0627\u06CC KV</span><span class="v" id="si-kv">\u2026</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632</span><span class="v" id="si-req">\u2026</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-db"/></svg>\u062D\u062C\u0645 \u0645\u0635\u0631\u0641\u06CC KV</span><span class="v" id="si-kvsz">\u2026</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-shield"/></svg>ProxyIP \u067E\u0634\u062A\u06CC\u0628\u0627\u0646</span><span class="v" id="si-proxy">\u2014</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062F\u0644\u062E\u0648\u0627\u0647</span><span class="v" id="si-addrs">\u2014</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-pal"/></svg>\u062A\u0645 \u0641\u0639\u0627\u0644</span><span class="v" id="si-theme">\u2014</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>\u062A\u0623\u062E\u06CC\u0631 \u067E\u0627\u0633\u062E \u067E\u0646\u0644</span><span class="v" id="si-ping">\u2026</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-clock"/></svg>\u0632\u0645\u0627\u0646 \u0633\u0631\u0648\u0631</span><span class="v" id="si-time">--:--:--</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-edit"/></svg>\u0646\u0648\u0634\u062A\u0646 KV \u0627\u0645\u0631\u0648\u0632</span><span class="v" id="si-wr">\u2026</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0633\u0647\u0645\u06CC\u0647 \u062A\u0627</span><span class="v" id="si-reset">--:--:--</span></div>
        </div>
      </div>

      <div class="panel-card t3d hoverglow" data-tilt style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>\u0633\u0647\u0645\u06CC\u0647\u200C\u0647\u0627\u06CC \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u2014 \u067E\u0644\u0646 \u0631\u0627\u06CC\u06AF\u0627\u0646 <span class="ln"></span><span class="livchip" id="q-srcchip">\u0632\u0646\u062F\u0647</span></h2>
        <div class="qgrid">
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-globe"/></svg><span class="qn">\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632</span></div>
            <div class="qv" id="qv-req">\u2014 / \u2014</div>
            <div class="qbar"><i id="qb-req"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-req">\u0622\u0632\u0627\u062F</span><span class="qpct ok" id="qp-req">\u06F0\u066A</span></div>
            <div class="qsub">\u0633\u0642\u0641 \u067E\u0644\u0646 \u0631\u0627\u06CC\u06AF\u0627\u0646: \u06F1\u06F0\u06F0\u066C\u06F0\u06F0\u06F0 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062F\u0631 \u0631\u0648\u0632 \u2014 \u067E\u0646\u0644\u060C \u0633\u0627\u0628 \u0648 \u0627\u062A\u0635\u0627\u0644\u200C\u0647\u0627\u06CC \u0647\u0645\u0647\u200C\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0634\u0645\u0631\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">\u062D\u062C\u0645 \u0645\u0635\u0631\u0641\u06CC KV</span></div>
            <div class="qv" id="qv-kv">\u2014 / \u2014</div>
            <div class="qbar"><i id="qb-kv"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-kv">\u0622\u0632\u0627\u062F</span><span class="qpct ok" id="qp-kv">\u06F0\u066A</span></div>
            <div class="qsub" id="qs2-kv">\u0633\u0642\u0641: \u06F1 \u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A \u2014 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u0646\u0644.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-edit"/></svg><span class="qn">\u0646\u0648\u0634\u062A\u0646 KV \u0627\u0645\u0631\u0648\u0632</span></div>
            <div class="qv" id="qv-wr">\u2014 / \u2014</div>
            <div class="qbar"><i id="qb-wr"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-wr">\u0622\u0632\u0627\u062F</span><span class="qpct ok" id="qp-wr">\u06F0\u066A</span></div>
            <div class="qsub">\u0633\u0642\u0641: \u06F1\u066C\u06F0\u06F0\u06F0 \u0646\u0648\u0634\u062A\u0646 \u062F\u0631 \u0631\u0648\u0632 \u2014 \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631\u060C \u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648 \u062B\u0628\u062A \u0645\u0635\u0631\u0641.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-eye"/></svg><span class="qn">\u062E\u0648\u0627\u0646\u062F\u0646 KV \u0627\u0645\u0631\u0648\u0632</span></div>
            <div class="qv" id="qv-rd">\u2014 / \u2014</div>
            <div class="qbar"><i id="qb-rd"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-rd">\u0622\u0632\u0627\u062F</span><span class="qpct ok" id="qp-rd">\u06F0\u066A</span></div>
            <div class="qsub">\u0633\u0642\u0641: \u06F1\u06F0\u06F0\u066C\u06F0\u06F0\u06F0 \u062E\u0648\u0627\u0646\u062F\u0646 \u062F\u0631 \u0631\u0648\u0632 \u2014 \u0646\u0645\u0627\u06CC\u0634 \u0644\u06CC\u0633\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0648 \u0635\u0641\u062D\u0647\u200C\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9.</div>
          </div>
        </div>
        <div class="qbanner" id="q-banner" style="display:none"></div>
        <div style="margin-top:14px">
          <div style="font-size:12px;color:var(--mut);display:flex;align-items:center;gap:7px;font-weight:700"><svg class="icn"><use href="#i-chart"/></svg>\u0631\u0648\u0646\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u06F7 \u0631\u0648\u0632 \u0627\u062E\u06CC\u0631</div>
          <div class="qhist" id="q-hist"></div>
        </div>
        <div class="qmeta">
          <span><svg class="icn"><use href="#i-clock"/></svg> \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0633\u0647\u0645\u06CC\u0647 \u062A\u0627 <b id="q-reset-in">--:--:--</b></span>
          <span id="q-scan">\u2026</span>
          <span class="mut" id="q-srcnote">\u0634\u0645\u0627\u0631\u0634 \u0634\u0627\u0645\u0644 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u062E\u0648\u062F \u067E\u0646\u0644 \u0647\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u0627\u0639\u062F\u0627\u062F \u062A\u0642\u0631\u06CC\u0628\u06CC \u0648 \u0632\u0646\u062F\u0647\u200C\u0627\u0646\u062F</span>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d hoverglow" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-user"/></svg></span>\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u062A\u0627\u0632\u0647 <span class="ln"></span></h2>
          <div id="dash-recent"></div>
        </div>
        <div class="panel-card t3d hoverglow" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0633\u0631\u06CC\u0639 \u0627\u062A\u0635\u0627\u0644 <span class="ln"></span></h2>
          <div class="step"><span class="sn">\u06F1</span><span class="st-x">\u062F\u0631 \u0628\u062E\u0634 <b>\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631</b> \u06CC\u06A9 \u06A9\u0627\u0631\u0628\u0631 \u0628\u0627 \u062D\u062C\u0645 \u0648 \u0645\u062F\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0633\u0627\u0632\u06CC\u062F.</span></div>
          <div class="step"><span class="sn">\u06F2</span><span class="st-x">\u0631\u0648\u06CC \u0622\u06CC\u06A9\u0648\u0646 <b>QR</b> \u0628\u0632\u0646\u06CC\u062F \u0648 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0631\u0627 \u06A9\u067E\u06CC \u06A9\u0646\u06CC\u062F.</span></div>
          <div class="step"><span class="sn">\u06F3</span><span class="st-x">\u062F\u0631 \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631 (v2rayNG\u060C Hiddify\u060C Streisand\u2026) \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 <b>\u0627\u06CC\u0645\u067E\u0648\u0631\u062A</b> \u06A9\u0646\u06CC\u062F.</span></div>
          <div class="step"><span class="sn">\u06F4</span><span class="st-x">\u06CC\u06A9 \u0628\u0627\u0631 <b>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9</b> \u0628\u0632\u0646\u06CC\u062F \u0648 \u0648\u0635\u0644 \u0634\u0648\u06CC\u062F.</span></div>
          <div class="gstrow">
            <div class="gst"><div class="g1">\u067E\u0631\u0648\u062A\u06A9\u0644</div><div class="g2v">VLESS</div></div>
            <div class="gst"><div class="g1">\u0634\u0628\u06A9\u0647</div><div class="g2v">WebSocket</div></div>
            <div class="gst"><div class="g1">\u0627\u0645\u0646\u06CC\u062A</div><div class="g2v hl">TLS</div></div>
          </div>
        </div>
      </div>

      <div class="panel-card" style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-zap"/></svg></span>\u062F\u0633\u062A\u0631\u0633\u06CC \u0633\u0631\u06CC\u0639 <span class="ln"></span></h2>
        <div style="display:flex;gap:9px;flex-wrap:wrap">
          <button class="btn" id="q-add"><svg class="icn"><use href="#i-plus"/></svg>\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F</button>
          <button class="btn ghost" id="q-users"><svg class="icn"><use href="#i-users"/></svg>\u0645\u0634\u0627\u0647\u062F\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</button>
          <button class="btn ghost" id="q-refresh"><svg class="icn"><use href="#i-refresh"/></svg>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0622\u0645\u0627\u0631</button>
          <button class="btn ghost" id="q-subcopy"><svg class="icn"><use href="#i-link"/></svg>\u06A9\u067E\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u062F\u06CC\u0631</button>
          <button class="btn ghost" id="q-theme"><svg class="icn"><use href="#i-pal"/></svg>\u062A\u0645 \u0631\u0646\u06AF\u06CC</button>
        </div>
        <div class="tgcard">
          <img class="av" src="${G}" alt="">
          <div>
            <div style="font-weight:800;font-size:13.5px">\u06A9\u0627\u0646\u0627\u0644 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC MASTER YOUSEF</div>
            <a href="${z}" target="_blank" id="dash-telegram" dir="ltr">${z}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 ===== -->
    <section class="sec" id="sec-users">
      <div class="sechd">
        <input class="inp-sm" id="user-search" placeholder="\u062C\u0633\u062A\u062C\u0648\u06CC \u06A9\u0627\u0631\u0628\u0631\u2026">
        <div class="sp"></div>
        <button class="btn sm" id="u-add"><svg class="icn"><use href="#i-plus"/></svg>\u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F</button>
        <button class="btn ghost sm" id="u-refresh"><svg class="icn"><use href="#i-refresh"/></svg>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC</button>
      </div>
      <div class="tblwrap">
        <table>
          <thead><tr><th>\u06A9\u0627\u0631\u0628\u0631</th><th>\u0648\u0636\u0639\u06CC\u062A</th><th>\u0645\u062A\u0635\u0644</th><th>\u062D\u062C\u0645 \u0645\u0635\u0631\u0641\u06CC / \u0633\u0647\u0645\u06CC\u0647</th><th>\u0627\u0646\u0642\u0636\u0627</th><th>\u0633\u0631\u0639\u062A</th><th>\u067E\u0648\u0631\u062A\u200C\u0647\u0627</th><th>\u0639\u0645\u0644\u06CC\u0627\u062A</th></tr></thead>
          <tbody id="users-body"></tbody>
        </table>
      </div>
    </section>

    <!-- ===== \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 (\u0641\u0631\u0645 \u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0634\u062F\u0647 + \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0632\u0646\u062F\u0647) ===== -->
    <section class="sec" id="sec-add">
      <div class="panel-card" style="max-width:880px">
        <h2><span class="hic"><svg class="icn"><use href="#i-plus"/></svg></span>\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F <span class="ln"></span></h2>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">\u06F1</span><svg class="icn"><use href="#i-user"/></svg>\u0645\u0634\u062E\u0635\u0627\u062A \u06A9\u0627\u0631\u0628\u0631</div>
          <div class="frow f2">
            <div><label>\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC (\u0644\u0627\u062A\u06CC\u0646\u060C \u06F2 \u062A\u0627 \u06F2\u06F4 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631)</label><input id="nu-name" placeholder="\u0645\u062B\u0644\u0627\u064B: ali1" dir="ltr"></div>
            <div><label>\u06CC\u0627\u062F\u062F\u0627\u0634\u062A (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</label><input id="nu-note" placeholder="\u0645\u062B\u0644\u0627\u064B: \u0645\u062E\u0635\u0648\u0635 \u06AF\u0648\u0634\u06CC \u0639\u0644\u06CC"></div>
          </div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">\u06F2</span><svg class="icn"><use href="#i-sim"/></svg>\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0648 \u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS</div>
          <div class="frow f2">
            <div>
              <label>\u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A / \u0627\u067E\u0631\u0627\u062A\u0648\u0631 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</label>
              <div class="pkfield" id="nu-op"></div>
            </div>
            <div>
              <label>\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS (\u0641\u06CC\u0646\u06AF\u0631\u067E\u0631\u06CC\u0646\u062A)</label>
              <div class="pkfield" id="nu-fp"></div>
            </div>
          </div>
          <div class="lg">\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0628\u0647\u200C\u0639\u0646\u0648\u0627\u0646 <b>\u0628\u0631\u0686\u0633\u0628</b> \u0631\u0648\u06CC \u06A9\u0627\u0631\u0628\u0631 \u062B\u0628\u062A \u0645\u06CC\u200C\u0634\u0648\u062F (\u062F\u0631 \u062C\u062F\u0648\u0644\u060C \u062A\u06AF \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 \u0648 \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062F\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F). \u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS \u0647\u0645 \u0645\u062B\u0644 \u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u062D\u0631\u0641\u0647\u200C\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u06A9\u0631\u0648\u0645\u060C \u0641\u0627\u06CC\u0631\u0641\u0627\u06A9\u0633\u060C \u0633\u0627\u0641\u0627\u0631\u06CC\u060C iOS\u060C \u0627\u0646\u062F\u0631\u0648\u06CC\u062F\u060C \u0627\u062C \u06CC\u0627 \u062A\u0635\u0627\u062F\u0641\u06CC \u2014 \u0648 \u062F\u0631 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0628\u0627 \u067E\u0627\u0631\u0627\u0645\u062A\u0631 <b>fp</b> \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u06CC\u0634\u0647 \u0627\u0632 \u062F\u0627\u0645\u0646\u0647 \u062E\u0648\u062F\u0650 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u062F.</div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">\u06F3</span><svg class="icn"><use href="#i-db"/></svg>\u062D\u062C\u0645 \u0648 \u0645\u062F\u062A \u0627\u0639\u062A\u0628\u0627\u0631</div>
          <div class="frow f2">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-unlimited"> \u062D\u062C\u0645 \u0646\u0627\u0645\u062D\u062F\u0648\u062F</label>
              <div style="display:flex;gap:8px"><input id="nu-quota" type="number" min="0" step="any" placeholder="\u062D\u062C\u0645" dir="ltr"><div class="pkfield" id="nu-unit" style="max-width:148px;flex-shrink:0"></div></div>
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-noexpiry"> \u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0636\u0627</label>
              <div style="display:flex;gap:8px">
                <input id="nu-days" type="number" min="0" placeholder="\u0631\u0648\u0632" dir="ltr">
                <input id="nu-hours" type="number" min="0" placeholder="\u0633\u0627\u0639\u062A" dir="ltr">
                <input id="nu-mins" type="number" min="0" placeholder="\u062F\u0642\u06CC\u0642\u0647" dir="ltr">
              </div>
            </div>
          </div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">\u06F4</span><svg class="icn"><use href="#i-zap"/></svg>\u0633\u0631\u0639\u062A\u060C \u067E\u0648\u0631\u062A\u200C\u0647\u0627 \u0648 \u062A\u0639\u062F\u0627\u062F \u0627\u0641\u0631\u0627\u062F</div>
          <div class="frow f3">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-nospeed" checked> \u0633\u0631\u0639\u062A \u0646\u0627\u0645\u062D\u062F\u0648\u062F</label>
              <input id="nu-speed" type="number" min="0" step="any" placeholder="\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0633\u0631\u0639\u062A (\u0645\u06AF\u0627\u0628\u06CC\u062A \u0628\u0631 \u062B\u0627\u0646\u06CC\u0647)" disabled dir="ltr">
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-allports" checked> \u0647\u0645\u0647 \u067E\u0648\u0631\u062A\u200C\u0647\u0627</label>
              <div class="pgrid" id="nu-ports"></div>
            </div>
            <div>
              <label>\u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646 (\u062A\u0639\u062F\u0627\u062F \u0627\u0641\u0631\u0627\u062F)</label>
              <input id="nu-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="\u0686\u0646\u062F \u0646\u0641\u0631 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0646\u062F \u0647\u0645\u0632\u0645\u0627\u0646 \u0628\u0627 \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0648\u0635\u0644 \u0628\u0627\u0634\u0646\u062F">
            </div>
          </div>
          <div class="lg">\u0631\u0627\u0647\u0646\u0645\u0627: \u062D\u062C\u0645 = \u0633\u0642\u0641 \u0645\u0635\u0631\u0641 \u06A9\u0644 (\u0622\u067E\u0644\u0648\u062F + \u062F\u0627\u0646\u0644\u0648\u062F). \u0627\u0646\u0642\u0636\u0627 = \u0645\u0647\u0644\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647. \u0633\u0631\u0639\u062A \u0628\u0647\u200C\u0627\u0632\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F. \xAB\u062A\u0639\u062F\u0627\u062F \u0627\u0641\u0631\u0627\u062F\xBB \u06CC\u0639\u0646\u06CC \u062D\u062F\u0627\u06A9\u062B\u0631 \u0686\u0646\u062F \u0646\u0641\u0631 (\u0628\u0631 \u0627\u0633\u0627\u0633 IP \u06CC\u06A9\u062A\u0627) \u0647\u0645\u0632\u0645\u0627\u0646 \u0628\u0627 \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u062C\u0627\u0632\u0646\u062F \u2014 \u0647\u0631 \u0646\u0641\u0631 \u0645\u0645\u06A9\u0646 \u0627\u0633\u062A \u0686\u0646\u062F\u06CC\u0646 \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646 \u0628\u0627\u0632 \u06A9\u0646\u062F \u0648 \u0634\u0645\u0627\u0631\u0634 \u062F\u0642\u06CC\u0642\u0627\u064B \u0628\u0631 \u067E\u0627\u06CC\u0647\u200C\u06CC \u0646\u0641\u0631 \u0627\u0633\u062A\u060C \u0646\u0647 \u062A\u0639\u062F\u0627\u062F \u0627\u062A\u0635\u0627\u0644. \u062A\u0639\u062F\u0627\u062F \u0645\u062A\u0635\u0644\u06CC\u0646\u0650 \u0644\u062D\u0638\u0647\u200C\u0627\u06CC \u062F\u0631 \u062C\u062F\u0648\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0648 \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0627\u06AF\u0631 \u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u062E\u0627\u0635\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u0648\u0646\u062F\u060C \u0627\u062A\u0635\u0627\u0644 \u0641\u0642\u0637 \u0627\u0632 \u0647\u0645\u0627\u0646 \u067E\u0648\u0631\u062A\u200C\u0647\u0627 \u067E\u0630\u06CC\u0631\u0641\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</div>
        </div>

        <div class="nu-preview">
          <div class="nvp-title"><svg class="icn"><use href="#i-info"/></svg>\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0632\u0646\u062F\u0647 \u06A9\u0627\u0631\u0628\u0631</div>
          <div class="nvp-grid" id="nu-preview-grid"></div>
        </div>

        <div class="err" id="nu-err"></div>
        <div class="mfoot">
          <button class="btn" id="btn-nu-create" style="min-width:170px"><svg class="icn"><use href="#i-plus"/></svg><span>\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631</span></button>
          <button class="btn ghost" id="btn-nu-reset"><svg class="icn"><use href="#i-reset"/></svg>\u062E\u0627\u0644\u06CC \u06A9\u0631\u062F\u0646 \u0641\u0631\u0645</button>
        </div>
      </div>
    </section>

    <!-- ===== \u062A\u0631\u0627\u0641\u06CC\u06A9 ===== -->
    <section class="sec" id="sec-traffic">
      <div class="sechd">
        <span class="mut">\u062A\u0641\u06A9\u06CC\u06A9 \u0622\u067E\u0644\u0648\u062F \u0648 \u062F\u0627\u0646\u0644\u0648\u062F \u0628\u0647\u200C\u0627\u0632\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631</span>
        <div class="sp"></div>
        <button class="btn ghost sm" id="t-refresh"><svg class="icn"><use href="#i-refresh"/></svg>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC</button>
      </div>
      <div class="tblwrap">
        <table>
          <thead><tr><th>\u06A9\u0627\u0631\u0628\u0631</th><th><svg class="icn"><use href="#i-up"/></svg> \u0622\u067E\u0644\u0648\u062F</th><th><svg class="icn"><use href="#i-down"/></svg> \u062F\u0627\u0646\u0644\u0648\u062F</th><th>\u062C\u0645\u0639</th><th>\u0633\u0647\u0645\u06CC\u0647</th><th>\u0639\u0645\u0644\u06CC\u0627\u062A</th></tr></thead>
          <tbody id="traffic-body"></tbody>
          <tfoot><tr style="background:rgba(10,19,42,.9)"><td style="font-weight:800">\u062C\u0645\u0639 \u06A9\u0644</td><td id="tr-total-up" style="font-weight:700">0 B</td><td id="tr-total-down" style="font-weight:700">0 B</td><td id="tr-total-all" style="font-weight:800;color:#7db4ff">0 B</td><td colspan="2"></td></tr></tfoot>
        </table>
      </div>
    </section>

    <!-- ===== \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 ===== -->
    <section class="sec" id="sec-tg">
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(340px,1fr))">
        <div class="panel-card t3d" data-tilt style="grid-column:1/-1">
          <h2><span class="hic"><svg class="icn"><use href="#i-plane"/></svg></span>\u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (MTProto) <span class="ln"></span><span class="livchip">\u0686\u0631\u062E\u0634\u06CC \u0648 \u062A\u0633\u062A\u200C\u0634\u062F\u0647</span></h2>
          <div class="note" style="margin-bottom:13px">\u0647\u0631 \u0628\u0627\u0631 \u06A9\u0647 \u062F\u06A9\u0645\u0647 \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F\u060C \u06CC\u06A9 <b>\u067E\u0631\u0648\u06A9\u0633\u06CC \u0645\u062A\u0641\u0627\u0648\u062A</b> \u0627\u0632 \u0633\u0631\u0648\u0631\u0647\u0627\u06CC \u0639\u0645\u0648\u0645\u06CC MTProto \u0628\u0631\u0627\u06CC \u0634\u0645\u0627 \u062A\u0633\u062A \u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u067E\u06CC\u0646\u06AF \u0648\u0627\u0642\u0639\u06CC \u0627\u0632 \u0633\u0631\u0648\u0631 \u067E\u0646\u0644 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0628\u0647\u062A\u0631\u06CC\u0646\u0650 \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u0628\u0647 \u0634\u0645\u0627 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0644\u06CC\u0646\u06A9 \u0631\u0627 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u2192 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.</div>
          <div class="tg-gen">
            <button class="btn tg-big" id="btn-tg-gen"><svg class="icn"><use href="#i-plane"/></svg><span>\u{1F504} \u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u062A\u0644\u06AF\u0631\u0627\u0645</span></button>
            <div class="tgres" id="tg-result" style="display:none"></div>
            <div class="tg-hist" id="tg-hist"></div>
          </div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>\u06A9\u0627\u0646\u0627\u0644 \u0627\u0633\u067E\u0627\u0646\u0633\u0631 <span class="ln"></span></h2>
          <div class="tg-sponsor">
            <img class="av" src="${G}" alt="">
            <div style="min-width:0">
              <div style="font-weight:800;font-size:13.5px;margin-bottom:3px">\u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC MASTER YOUSEF</div>
              <a href="${z}" target="_blank" dir="ltr" style="font-size:12px">${z}</a>
            </div>
          </div>
          <div class="note" style="margin-top:12px">\u0648\u0642\u062A\u06CC \u06A9\u0627\u0631\u0628\u0631 \u0628\u0627 \u067E\u0631\u0648\u06A9\u0633\u06CC MTProto \u0648\u0635\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F\u060C \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0627\u0644\u0627\u06CC \u0686\u062A\u200C\u0647\u0627 \u06CC\u06A9 <b>\u06A9\u0627\u0646\u0627\u0644 \u0627\u0633\u067E\u0627\u0646\u0633\u0631</b> \u0646\u0634\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F. \u0627\u06CC\u0646 \u06A9\u0627\u0646\u0627\u0644 \u0631\u0627 <b>\u0627\u067E\u0631\u0627\u062A\u0648\u0631\u0650 \u0633\u0631\u0648\u0631\u0650 \u067E\u0631\u0648\u06A9\u0633\u06CC</b> \u0627\u0632 \u0637\u0631\u06CC\u0642 \u0631\u0628\u0627\u062A <span class="kbd">@MTProxybot</span> \u062A\u0639\u06CC\u06CC\u0646 \u0645\u06CC\u200C\u06A9\u0646\u062F \u2014 \u0628\u0631\u0627\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627\u06CC \u0639\u0645\u0648\u0645\u06CC\u060C \u0627\u0633\u067E\u0627\u0646\u0633\u0631\u0650 \u062E\u0648\u062F \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0627\u0633\u062A. \u0627\u06AF\u0631 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F <b>\u06A9\u0627\u0646\u0627\u0644 \u062E\u0648\u062F\u062A\u0627\u0646</b> \u0622\u0646\u062C\u0627 \u0628\u0627\u0634\u062F\u060C \u0628\u0627\u06CC\u062F \u06CC\u06A9 \u0633\u0631\u0648\u0631 MTProto \u0627\u062E\u062A\u0635\u0627\u0635\u06CC (VPS \u0628\u0627 mtg) \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F \u0648 \u062F\u0631 @MTProxybot \u0628\u0627 \u06A9\u0627\u0646\u0627\u0644 \u062E\u0648\u062F \u062B\u0628\u062A\u0634 \u06A9\u0646\u06CC\u062F\u061B \u0633\u067E\u0633 \u0622\u062F\u0631\u0633 \u0622\u0646 \u0631\u0627 \u062F\u0631 \u0641\u06CC\u0644\u062F \u067E\u0627\u06CC\u06CC\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F \u062A\u0627 \u067E\u0646\u0644 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0634\u0645\u0627 \u0631\u0627 \u0647\u0645 \u0628\u0633\u0627\u0632\u062F.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-bot"/></svg></span>\u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 \u067E\u0646\u0644 <span class="ln"></span><span class="stt-b off" id="tgbot-badge">\u0642\u0637\u0639</span></h2>
          <div class="note" style="margin-bottom:12px">\u0628\u0627 \u062A\u0648\u06A9\u0646\u06CC \u06A9\u0647 \u0627\u0632 <span class="kbd">@BotFather</span> \u06AF\u0631\u0641\u062A\u06CC\u062F\u060C \u0631\u0628\u0627\u062A \u0631\u0627 \u0628\u0647 \u067E\u0646\u0644 \u0648\u0635\u0644 \u06A9\u0646\u06CC\u062F \u2014 \u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644\u060C \u062A\u0639\u062F\u0627\u062F \u0645\u062A\u0635\u0644\u06CC\u0646 \u0648 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u0632 \u062F\u0627\u062E\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0634\u0645\u0627\u0633\u062A.</div>
          <div class="pwrap-lg" style="position:relative">
            <input id="tgbot-token" type="password" placeholder="123456789:AAHxxx\u2026 (\u06A9\u067E\u06CC \u06A9\u0627\u0645\u0644 \u0627\u0632 @BotFather)" dir="ltr" style="padding-left:46px">
            <button class="eye" id="tgbot-eye" type="button" title="\u0646\u0645\u0627\u06CC\u0634 \u062A\u0648\u06A9\u0646"><svg class="icn"><use href="#i-eye"/></svg></button>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="btn sm" id="btn-tgbot-connect"><svg class="icn"><use href="#i-zap"/></svg>\u0627\u062A\u0635\u0627\u0644 \u0631\u0628\u0627\u062A</button>
            <button class="btn ghost sm" id="btn-tgbot-disconnect"><svg class="icn"><use href="#i-reset"/></svg>\u0642\u0637\u0639 \u0627\u062A\u0635\u0627\u0644</button>
            <button class="btn ghost sm" id="btn-tgbot-resetadmin">\u062A\u063A\u06CC\u06CC\u0631 \u0627\u062F\u0645\u06CC\u0646</button>
          </div>
          <div class="bot-status" id="tgbot-status" style="margin-top:13px">
            <div><span class="k">\u0648\u0636\u0639\u06CC\u062A</span><span class="v" id="tgb-state">\u0645\u062A\u0635\u0644 \u0646\u06CC\u0633\u062A</span></div>
            <div><span class="k">\u0631\u0628\u0627\u062A</span><span class="v" id="tgb-user" dir="ltr">\u2014</span></div>
            <div><span class="k">\u0627\u062F\u0645\u06CC\u0646</span><span class="v" id="tgb-admin" dir="ltr">\u2014</span></div>
            <div><span class="k">Webhook</span><span class="v" id="tgb-hook" dir="ltr">\u2014</span></div>
          </div>
          <div class="err" id="tgbot-err"></div>
          <div class="note" style="margin-top:11px">\u0628\u0639\u062F \u0627\u0632 \u0627\u062A\u0635\u0627\u0644\u060C \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0647 \u0631\u0628\u0627\u062A <b>/start</b> \u0628\u0632\u0646\u06CC\u062F \u2014 \u0627\u0648\u0644\u06CC\u0646 \u0646\u0641\u0631\u06CC \u06A9\u0647 \u067E\u06CC\u0627\u0645 \u0628\u062F\u0647\u062F \u0627\u062F\u0645\u06CC\u0646 \u0631\u0628\u0627\u062A \u0645\u06CC\u200C\u0634\u0648\u062F (\u0627\u0632 \u062F\u06A9\u0645\u0647 \xAB\u062A\u063A\u06CC\u06CC\u0631 \u0627\u062F\u0645\u06CC\u0646\xBB \u0642\u0627\u0628\u0644 \u0631\u06CC\u0633\u062A \u0627\u0633\u062A). \u062F\u0633\u062A\u0648\u0631\u0647\u0627: /status \u0648\u0636\u0639\u06CC\u062A \u067E\u0646\u0644 \u2014 /config &lt;\u0646\u0627\u0645&gt; \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u0627\u0631\u0628\u0631.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-zap"/></svg></span>\u062A\u0633\u062A \u06AF\u0631\u0648\u0647\u06CC \u0633\u0631\u0648\u0631\u0647\u0627 <span class="ln"></span></h2>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <button class="btn sm" id="btn-tg-testall"><svg class="icn"><use href="#i-zap"/></svg>\u062A\u0633\u062A \u06F8 \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0635\u0627\u062F\u0641\u06CC</button>
            <span class="mut" id="tg-test-msg"></span>
          </div>
          <div style="margin-top:12px" id="tg-test-list"></div>
        </div>
      </div>
    </section>

    <!-- ===== \u062A\u0646\u0638\u06CC\u0645\u0627\u062A (\u0631\u0645\u0632 + \u062A\u0645 \u0631\u0646\u06AF\u06CC + \u067E\u0631\u0648\u06A9\u0633\u06CC/\u0622\u06CC\u200C\u067E\u06CC) ===== -->
    <section class="sec" id="sec-settings">
      <div class="locknote">
        <svg class="icn"><use href="#i-shield"/></svg>
        <span>\u067E\u0627\u0631\u062A\u200C\u0647\u0627\u06CC \u0641\u0646\u06CC \u067E\u0646\u0644 (\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u060C \u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0648 \u062A\u0648\u06A9\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9) <b>\u0642\u0641\u0644</b> \u0634\u062F\u0647\u200C\u0627\u0646\u062F \u0648 \u0641\u0642\u0637 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0645\u0648\u0627\u0631\u062F \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631: <b>\u0631\u0645\u0632 \u067E\u0646\u0644</b>\u060C <b>\u062A\u0645 \u0631\u0646\u06AF\u06CC</b>\u060C <b>\u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627</b> \u0648 <b>\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062F\u0644\u062E\u0648\u0627\u0647</b>.</span>
      </div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(330px,1fr))">
        <div class="panel-card t3d" data-tilt id="theme-card">
          <h2><span class="hic"><svg class="icn"><use href="#i-pal"/></svg></span>\u062A\u0645 \u0631\u0646\u06AF\u06CC <span class="ln"></span></h2>
          <div class="note" style="margin-bottom:12px">\u062A\u0645 \u062F\u0644\u062E\u0648\u0627\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u2014 \u0628\u0644\u0627\u0641\u0627\u0635\u0644\u0647 \u0631\u0648\u06CC \u067E\u0646\u0644 \u0627\u0639\u0645\u0627\u0644 \u0648 \u0628\u0631\u0627\u06CC \u0647\u0645\u0647\u200C\u06CC \u0628\u0627\u0632\u062F\u06CC\u062F\u0647\u0627 (\u0634\u0627\u0645\u0644 \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9) \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</div>
          <div class="themegrid" id="theme-grid"></div>
          <div class="err" id="theme-msg"></div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u067E\u0646\u0644 <span class="ln"></span></h2>
          <label>\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F (\u062D\u062F\u0627\u0642\u0644 \u06F5 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631)</label>
          <div class="pwrap-lg" style="display:flex;gap:8px;align-items:stretch">
            <div style="position:relative;flex:1">
              <input id="set-newpass" type="password" placeholder="\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F" style="padding-left:46px">
              <button class="eye" id="set-eye" type="button" title="\u0646\u0645\u0627\u06CC\u0634 \u0631\u0645\u0632"><svg class="icn"><use href="#i-eye"/></svg></button>
            </div>
            <button class="btn sm" id="btn-set-pass">\u062B\u0628\u062A \u0631\u0645\u0632</button>
          </div>
          <div class="err" id="set-err"></div>
          <div class="note" style="margin-top:10px">\u067E\u0633 \u0627\u0632 \u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632\u060C \u062F\u0631 \u0648\u0631\u0648\u062F \u0628\u0639\u062F\u06CC \u0627\u0632 \u0631\u0645\u0632 \u062C\u062F\u06CC\u062F \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-globe"/></svg></span>\u067E\u0648\u0631\u062A\u200C\u0647\u0627 <span class="ln"></span><span class="lockchip">\u0642\u0641\u0644</span></h2>
          <label>\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC TLS</label><div class="pgrid" id="ro-tlsports" style="margin-bottom:11px"></div>
          <label>\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 TLS</label><div class="pgrid" id="ro-plainports"></div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-shield"/></svg></span>\u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627 \u0648 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627 <span class="ln"></span></h2>
          <label>ProxyIP \u0647\u0627 \u2014 \u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u06A9\u0631\u062F\u0646 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u067E\u0634\u062A \u06A9\u0644\u0627\u062F\u0641\u0644\u0631\u0646\u062F</label>
          <div id="ed-proxyips" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-proxyip" placeholder="host \u06CC\u0627 host:port" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-proxyip">\u0627\u0641\u0632\u0648\u062F\u0646</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-proxyips">\u0630\u062E\u06CC\u0631\u0647 \u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627</button>
            <span class="mut" id="savep-msg"></span>
          </div>
          <div style="margin-top:16px;padding-top:13px;border-top:1px dashed var(--line)">
            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-zap"/></svg>\u0645\u062E\u0632\u0646 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0633\u0631\u0639\u062A \u2014 <span id="rp-count">\u06F1\u06F0</span> \u0622\u06CC\u200C\u067E\u06CC \u0622\u0645\u0627\u062F\u0647 <span id="rp-cc" class="mut" style="margin-inline-start:6px">\u06A9\u0634\u0648\u0631 \u062E\u0631\u0648\u062C\u06CC \u063A\u0627\u0644\u0628: \u0647\u0644\u0646\u062F \u{1F1F3}\u{1F1F1}</span></label>
            <div class="lg" style="margin-top:4px">\u0647\u0631 \u0622\u06CC\u200C\u067E\u06CC \u0628\u0627 \u06CC\u06A9 \u0636\u0631\u0628\u0647 \u0628\u0647 \u067E\u0646\u0644 \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u062F\u06A9\u0645\u0647 \xAB\u062A\u0633\u062A\xBB \u0632\u0645\u0627\u0646 \u0627\u062A\u0635\u0627\u0644 \u0648\u0627\u0642\u0639\u06CC \u0631\u0627 \u0627\u0632 \u0633\u0631\u0648\u0631 \u067E\u0646\u0644 \u0627\u0646\u062F\u0627\u0632\u0647 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u062F. \u0633\u0631\u0648\u0631\u0647\u0627\u06CC \u0647\u0644\u0646\u062F \u0628\u0627 relay \u0648\u0627\u0642\u0639\u06CC SNI \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F\u0647\u200C\u0627\u0646\u062F (\u062E\u0631\u0648\u062C\u06CC cf-ray=AMS) \u0648 \u0631\u0648\u06CC \u0627\u062C\u0631\u0627\u06CC \u062A\u0627\u0632\u0647\u200C\u06CC \u067E\u0646\u0644\u060C \u06F4 \u0622\u06CC\u200C\u067E\u06CC \u0647\u0644\u0646\u062F + \u06F2 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u062B\u0628\u062A \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</div>
            <div class="rpgrid" id="proxyrepo"></div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">
              <button class="btn ghost sm" id="btn-repo-testall"><svg class="icn"><use href="#i-zap"/></svg>\u062A\u0633\u062A \u0647\u0645\u0647</button>
              <button class="btn ghost sm" id="btn-repo-addall"><svg class="icn"><use href="#i-plus"/></svg>\u0627\u0641\u0632\u0648\u062F\u0646 \u0647\u0645\u0647</button>
              <span class="mut" id="repo-msg"></span>
            </div>
          </div>
          <label style="margin-top:14px;display:block">\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062F\u0644\u062E\u0648\u0627\u0647 \u2014 \u0647\u0631 \u0622\u06CC\u200C\u067E\u06CC \u06CC\u06A9 \u0644\u06CC\u0646\u06A9 \u0627\u0636\u0627\u0641\u0647 \u062F\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u06CC\u200C\u0633\u0627\u0632\u062F</label>
          <div id="ed-addresses" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-address" placeholder="\u0622\u06CC\u200C\u067E\u06CC \u06CC\u0627 \u062F\u0627\u0645\u0646\u0647" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-address">\u0627\u0641\u0632\u0648\u062F\u0646</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-addresses">\u0630\u062E\u06CC\u0631\u0647 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627</button>
            <span class="mut" id="savea-msg"></span>
          </div>
          <label style="margin-top:14px;display:block">\u062A\u0633\u062A \u0627\u062A\u0635\u0627\u0644</label>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="set-testip" placeholder="\u062A\u0633\u062A ProxyIP (host:port)" dir="ltr" style="max-width:210px">
            <button class="btn ghost sm" id="btn-test">\u062A\u0633\u062A \u0627\u062A\u0635\u0627\u0644</button>
            <span class="mut" id="test-result"></span>
          </div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 <span class="ln"></span><span class="lockchip">\u0642\u0641\u0644</span></h2>
          <div class="tgcard" style="margin-top:4px">
            <span class="tgi"><svg class="icn"><use href="#i-send"/></svg></span>
            <div>
              <div style="font-weight:800;font-size:13.5px">\u06A9\u0627\u0646\u0627\u0644 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC MASTER YOUSEF</div>
              <a id="ro-telegram" href="${z}" target="_blank" dir="ltr" style="font-size:12px">${z}</a>
            </div>
          </div>
          <div class="note" style="margin-top:12px">\u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u062F\u0631 \u0635\u0641\u062D\u0647 \u0648\u0631\u0648\u062F\u060C \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0648 \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0627\u0632 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631 \u0646\u06CC\u0633\u062A.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>\u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u062F\u06CC\u0631 <span class="ln"></span></h2>
          <label>\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u0644 (\u0647\u0645\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646)</label>
          <div class="linkbox"><code id="set-suburl"></code><span class="cp" id="cp-suball"><svg class="icn"><use href="#i-copy"/></svg>\u06A9\u067E\u06CC</span></div>
          <div class="note" style="margin-top:11px">\u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u0631\u0627 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u062A\u0627\u0646 \u0646\u06AF\u0647 \u062F\u0627\u0631\u06CC\u062F\u061B \u0634\u0627\u0645\u0644 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0647\u0645\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0641\u0639\u0627\u0644 \u0627\u0633\u062A.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>\u062F\u0631\u0628\u0627\u0631\u0647 \u067E\u0646\u0644 <span class="ln"></span></h2>
          <div class="sysrow"><span class="k">\u0646\u0627\u0645 \u067E\u0646\u0644</span><span class="v">MASTER YOUSEF</span></div>
          <div class="sysrow"><span class="k">\u0646\u0633\u062E\u0647</span><span class="v">${N}</span></div>
          <div class="sysrow"><span class="k">\u0645\u0648\u062A\u0648\u0631</span><span class="v">VLESS over WebSocket</span></div>
          <div class="sysrow"><span class="k">\u0627\u062C\u0631\u0627 \u0631\u0648\u06CC</span><span class="v">Cloudflare Workers</span></div>
          <div class="sysrow"><span class="k">\u062A\u0639\u062F\u0627\u062F \u062A\u0645\u200C\u0647\u0627\u06CC \u0631\u0646\u06AF\u06CC</span><span class="v" id="ab-themes">\u06F8</span></div>
          <div class="sysrow"><span class="k">\u0633\u0647\u0645\u06CC\u0647 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0631\u0648\u0632\u0627\u0646\u0647</span><span class="v">\u06F1\u06F0\u06F0\u066C\u06F0\u06F0\u06F0</span></div>
          <div class="sysrow"><span class="k">\u0633\u0647\u0645\u06CC\u0647 \u062D\u062C\u0645 KV</span><span class="v">\u06F1 \u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A</span></div>
          <div class="sysrow"><span class="k">\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632</span><span class="v" id="ab-req">\u2026</span></div>
          <div class="sysrow"><span class="k">\u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631</span><span class="v" id="ab-colo">\u2014</span></div>
          <div class="sysrow"><span class="k">\u0645\u0633\u06CC\u0631\u0647\u0627\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645 IP</span><span class="v" id="ab-entries">\u2014</span></div>
          <div class="sysrow"><span class="k">\u062A\u0623\u062E\u06CC\u0631 \u067E\u0627\u0633\u062E \u067E\u0646\u0644</span><span class="v" id="ab-ping">\u2014</span></div>
          <div class="lg">\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u06A9\u0634\u0648\u0631 \u0648 \u067E\u06CC\u0646\u06AF: \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0648 \u0646\u0632\u062F\u06CC\u06A9\u200C\u062A\u0631\u06CC\u0646 \u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631 \u0631\u0627 \u0628\u0647 \u0634\u0645\u0627 \u0627\u062E\u062A\u0635\u0627\u0635 \u0645\u06CC\u200C\u062F\u0647\u062F (\u0628\u0633\u062A\u0647 \u0628\u0647 \u0627\u067E\u0631\u0627\u062A\u0648\u0631\u060C \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u0647\u0646\u06AF\u200C\u06A9\u0646\u06AF \u06CC\u0627 \u0627\u0631\u0648\u067E\u0627). \u0631\u0648\u06CC Cloudflare Workers \u0627\u0645\u06A9\u0627\u0646 \u062B\u0627\u0628\u062A\u200C\u06A9\u0631\u062F\u0646 \u06A9\u0634\u0648\u0631 \u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631 (\u0645\u062B\u0644\u0627\u064B \u0647\u0644\u0646\u062F) \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F \u2014 \u0627\u06CC\u0646 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062E\u0648\u062F\u0650 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u0627\u0633\u062A\u060C \u0646\u0647 \u067E\u0646\u0644. \u067E\u06CC\u0646\u06AF \u0646\u0645\u0627\u06CC\u0634\u200C\u062F\u0627\u062F\u0647\u200C\u0634\u062F\u0647 \xAB\u0628\u0647\u062A\u0631\u06CC\u0646 \u0627\u0632 \u06F3 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC\xBB \u0627\u0633\u062A \u062A\u0627 \u0646\u0648\u0633\u0627\u0646 \u0634\u0628\u06A9\u0647 \u0639\u062F\u062F\u0647\u0627 \u0631\u0627 \u062E\u0631\u0627\u0628 \u0646\u06A9\u0646\u062F\u061B \u06A9\u06CC\u0641\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u062A\u0627\u0646 \u0628\u0647 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0648 \u0645\u0633\u06CC\u0631 \u0628\u06CC\u0646\u200C\u0627\u0644\u0645\u0644\u0644 \u0622\u0646\u200C\u0647\u0627 \u0628\u0633\u062A\u06AF\u06CC \u062F\u0627\u0631\u062F.</div>
        </div>
      </div>
    </section>
  </main>
</div>

<!-- ================= \u0645\u0648\u062F\u0627\u0644 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 ================= -->
<div class="mask hide" id="m-links">
  <div class="modal">
    <h3>\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC <span id="ml-title" style="color:#7db4ff"></span></h3>
    <label>\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0627\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 (\u0628\u0631\u0627\u06CC \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631\u0647\u0627\u06CC v2ray)</label>
    <div class="linkbox"><code id="ml-sub" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>\u06A9\u067E\u06CC</span></div>
    <label style="margin-top:6px">UUID \u06A9\u0627\u0631\u0628\u0631</label>
    <div class="linkbox"><code id="ml-uuid" dir="ltr"></code><span class="cp" id="cp-uuid"><svg class="icn"><use href="#i-copy"/></svg>\u06A9\u067E\u06CC</span></div>
    <div style="display:flex;gap:8px;margin:9px 0 13px;flex-wrap:wrap">
      <a class="btn ghost sm" id="ml-web" target="_blank"><svg class="icn"><use href="#i-out"/></svg>\u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9</a>
      <button class="btn ghost sm" id="ml-copyall"><svg class="icn"><use href="#i-copy"/></svg>\u06A9\u067E\u06CC \u0647\u0645\u0647 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627</button>
      <button class="btn ghost sm" id="ml-subqr"><svg class="icn"><use href="#i-qr"/></svg>QR \u0627\u0634\u062A\u0631\u0627\u06A9</button>
    </div>
    <div id="ml-list"></div>
    <div class="qrwrap hide" id="ml-qr"></div>
    <div class="mfoot"><button class="btn ghost" id="ml-close">\u0628\u0633\u062A\u0646</button></div>
  </div>
</div>

<!-- ================= \u0645\u0648\u062F\u0627\u0644 \u0648\u06CC\u0631\u0627\u06CC\u0634 ================= -->
<div class="mask hide" id="m-edit">
  <div class="modal">
    <h3>\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631 <span id="ed-name" style="color:#7db4ff"></span></h3>
    <div class="frow f2">
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-unlimited"> \u062D\u062C\u0645 \u0646\u0627\u0645\u062D\u062F\u0648\u062F</label>
        <div style="display:flex;gap:8px"><input id="ed-quota" type="number" min="0" step="any" dir="ltr"><div class="pkfield" id="ed-unit" style="max-width:148px;flex-shrink:0"></div></div>
      </div>
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-noexpiry"> \u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0636\u0627</label>
        <div style="display:flex;gap:8px">
          <input id="ed-days" type="number" min="0" placeholder="\u0631\u0648\u0632" dir="ltr">
          <input id="ed-hours" type="number" min="0" placeholder="\u0633\u0627\u0639\u062A" dir="ltr">
          <input id="ed-mins" type="number" min="0" placeholder="\u062F\u0642\u06CC\u0642\u0647" dir="ltr">
        </div>
      </div>
    </div>
    <div class="frow f2">
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-nospeed"> \u0633\u0631\u0639\u062A \u0646\u0627\u0645\u062D\u062F\u0648\u062F</label>
        <input id="ed-speed" type="number" min="0" step="any" placeholder="\u0645\u06AF\u0627\u0628\u06CC\u062A \u0628\u0631 \u062B\u0627\u0646\u06CC\u0647" dir="ltr">
      </div>
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-enabled"> \u06A9\u0627\u0631\u0628\u0631 \u0641\u0639\u0627\u0644 \u0628\u0627\u0634\u062F</label>
        <label>\u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646 (\u062A\u0639\u062F\u0627\u062F \u0627\u0641\u0631\u0627\u062F)</label>
        <input id="ed-maxconn" type="number" min="1" max="50" value="10" dir="ltr" style="max-width:120px">
        <label class="chk" style="margin-top:7px"><input type="checkbox" id="ed-allports"> \u0647\u0645\u0647 \u067E\u0648\u0631\u062A\u200C\u0647\u0627</label>
      </div>
    </div>
    <div><label>\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0645\u062C\u0627\u0632</label><div class="pgrid" id="ed-ports"></div></div>
    <div style="margin-top:13px"><label>\u06CC\u0627\u062F\u062F\u0627\u0634\u062A</label><input id="ed-note"></div>
    <div class="frow f2" style="margin-top:13px">
      <div><label>\u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A / \u0627\u067E\u0631\u0627\u062A\u0648\u0631</label><div class="pkfield" id="ed-op"></div></div>
      <div><label>\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS (\u0641\u06CC\u0646\u06AF\u0631\u067E\u0631\u06CC\u0646\u062A)</label><div class="pkfield" id="ed-fp"></div></div>
    </div>
    <div class="err" id="ed-err"></div>
    <div class="mfoot"><button class="btn" id="btn-ed-save"><svg class="icn"><use href="#i-check"/></svg>\u0630\u062E\u06CC\u0631\u0647 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A</button><button class="btn ghost" id="ed-close">\u0627\u0646\u0635\u0631\u0627\u0641</button></div>
  </div>
</div>

<!-- ================= \u0645\u0648\u062F\u0627\u0644 \u062A\u0623\u06CC\u06CC\u062F ================= -->
<div class="mask hide" id="m-confirm">
  <div class="modal" style="width:430px">
    <h3>\u062A\u0623\u06CC\u06CC\u062F \u0639\u0645\u0644\u06CC\u0627\u062A</h3>
    <div class="note" id="mc-text"></div>
    <div class="mfoot"><button class="btn danger" id="mc-yes">\u0628\u0644\u0647\u060C \u0627\u0646\u062C\u0627\u0645 \u0628\u062F\u0647</button><button class="btn ghost" id="mc-no">\u0627\u0646\u0635\u0631\u0627\u0641</button></div>
  </div>
</div>

<!-- ================= \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631 \u0633\u0641\u0627\u0631\u0634\u06CC (\u0634\u06CC\u062A) ================= -->
<div class="pks-mask" id="pks-mask"><div class="pks" id="pks-box"></div></div>

<div id="toast" class="hide"></div>

<script>//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\\u0020width="';
      img += size;
      img += '"';
      img += '\\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '\u2588\u2588': '\u2588',
        '\u2588 ': '\u2580',
        ' \u2588': '\u2584',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '\u2588\u2588': '\u2580',
        '\u2588 ': '\u2580',
        ' \u2588': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '\u2588';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '\u2588';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('\u2580');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('\u2588\u2588');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
<\/script>
<script>(function () {
  var S = { session: null, users: [], tlsPorts: [], plainPorts: [], editName: null, confirmCb: null, filter: '', ops: {}, fps: {}, host: '' };

  /* ---------- \u062A\u0645 \u0631\u0646\u06AF\u06CC (\u06F7 \u062A\u0645 \u2014 \u0627\u0639\u0645\u0627\u0644 \u0641\u0648\u0631\u06CC + \u0630\u062E\u06CC\u0631\u0647 \u062F\u0631 \u0633\u0631\u0648\u0631) ---------- */
  var THEMES = [
    { id: 'gold', fa: '\u0637\u0644\u0627\u06CC\u06CC \u0633\u0644\u0637\u0646\u062A\u06CC', c1: '#d4af37', c2: '#b11226' },
    { id: 'crimson', fa: '\u0642\u0631\u0645\u0632 \u062E\u0648\u0646\u06CC\u0646', c1: '#e0314b', c2: '#d4af37' },
    { id: 'onyx', fa: '\u0627\u0648\u0646\u06CC\u06A9\u0633 \u0646\u0642\u0631\u0647\u200C\u0627\u06CC', c1: '#cfd4dc', c2: '#b11226' },
    { id: 'emerald', fa: '\u0632\u0645\u0631\u062F \u0633\u0644\u0637\u0646\u062A\u06CC', c1: '#2ecc8f', c2: '#d4af37' },
    { id: 'rosegold', fa: '\u0631\u0632\u06AF\u0644\u062F', c1: '#e8a598', c2: '#b11226' },
    { id: 'bronze', fa: '\u0628\u0631\u0646\u0632 \u0622\u062A\u0634\u06CC\u0646', c1: '#e0833a', c2: '#b11226' }
  ]
  var CUR_THEME = 'gold';
  function themeFa(id) { for (var k = 0; k < THEMES.length; k++) if (THEMES[k].id === id) return THEMES[k].fa; return id; }
  function syncThemeChips() {
    document.querySelectorAll('.tsw').forEach(function (s) {
      var on = s.getAttribute('data-t') === CUR_THEME;
      s.classList.toggle('act', on);
      var chip = s.querySelector('.stchip');
      if (chip) chip.classList.toggle('hide', !on);
    });
  }
  function applyTheme(id, save) {
    var found = false;
    for (var k = 0; k < THEMES.length; k++) if (THEMES[k].id === id) { found = true; break; }
    if (!found) id = 'blue';
    CUR_THEME = id;
    document.documentElement.setAttribute('data-theme', id);
    try { localStorage.setItem('sukot-theme', id); } catch (e) {}
    var st = $('si-theme');
    if (st) st.textContent = themeFa(id);
    syncThemeChips();
    if (save) api('POST', '/api/settings', { theme: id }, function (j, s2) { if (s2 !== 200 && j && j.error) toast(j.error); });
  }
  function buildThemeGrid() {
    var g = $('theme-grid'); if (!g || g.childElementCount) return;
    THEMES.forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'tsw'; d.setAttribute('data-t', t.id);
      d.innerHTML = '<div class="sw" style="background:linear-gradient(135deg,' + t.c1 + ',' + t.c2 + ')"></div><div class="sn1">' + t.fa + '</div>';
      var chip = document.createElement('span'); chip.className = 'stchip hide'; chip.textContent = '\u0641\u0639\u0627\u0644'; d.appendChild(chip);
      d.onclick = function () { applyTheme(t.id, true); toast('\u062A\u0645 \xAB' + t.fa + '\xBB \u0627\u0639\u0645\u0627\u0644 \u0634\u062F'); };
      g.appendChild(d);
    });
    syncThemeChips();
  }
  (function () { var t = 'gold'; try { t = localStorage.getItem('sukot-theme') || 'gold'; } catch (e) {} applyTheme(t, false); })();

  function $(id) { return document.getElementById(id); }
  function show(v) { ['view-login', 'view-setup', 'view-app'].forEach(function (x) { $(x).classList.add('hide'); }); $(v).classList.remove('hide'); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ic(n) { return '<svg class="icn" aria-hidden="true"><use href="#i-' + n + '"></use></svg>'; }
  function faN(n) { try { return (+n || 0).toLocaleString('fa-IR'); } catch (e) { return String(n); } }
  var tT;
  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.remove('hide'); clearTimeout(tT); tT = setTimeout(function () { t.classList.add('hide'); }, 2600); }
  function copy(txt, msg) {
    var fb = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(msg || '\u06A9\u067E\u06CC \u0634\u062F'); }, function () { fb(); toast(msg || '\u06A9\u067E\u06CC \u0634\u062F'); });
    else { fb(); toast(msg || '\u06A9\u067E\u06CC \u0634\u062F'); }
  }
  function api(m, p, body, cb) {
    fetch(p, { method: m, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : null })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: {} }; }); })
      .then(function (o) { if (o.s === 401 && p !== '/api/login') { show('view-login'); return; } cb(o.j, o.s); })
      .catch(function () { toast('\u062E\u0637\u0627\u06CC \u0634\u0628\u06A9\u0647'); });
  }

  /* ---------- \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631 \u0633\u0641\u0627\u0631\u0634\u06CC (\u0634\u06CC\u062A \u0645\u062F\u0631\u0646 \u2014 \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 dropdown \u062E\u0627\u0645\u0648\u0634 \u0633\u06CC\u0633\u062A\u0645) ---------- */
  var PK_OPS = {
    mci: { fa: '\u0647\u0645\u0631\u0627\u0647 \u0627\u0648\u0644', ic: 'sim', sub: 'MCI \u2014 \u062E\u0637 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0627\u0648\u0644' },
    irancell: { fa: '\u0627\u06CC\u0631\u0627\u0646\u0633\u0644', ic: 'sim', sub: 'Irancell \u2014 \u062E\u0637 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062F\u0648\u0645' },
    rightel: { fa: '\u0631\u0627\u06CC\u062A\u0644', ic: 'sim', sub: 'Rightel \u2014 \u062E\u0637 \u0645\u062E\u0635\u0648\u0635 \u0631\u0627\u06CC\u062A\u0644' },
    mkb: { fa: '\u0645\u062E\u0627\u0628\u0631\u0627\u062A', ic: 'server', sub: 'TIC \u2014 \u062E\u0637 \u062B\u0627\u0628\u062A \u0645\u062E\u0627\u0628\u0631\u0627\u062A' },
    fiber: { fa: '\u0641\u06CC\u0628\u0631 \u0646\u0648\u0631\u06CC', ic: 'zap', sub: 'FTTH \u2014 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u067E\u0631\u0633\u0631\u0639\u062A \u0641\u06CC\u0628\u0631' },
    modem: { fa: '\u0645\u0648\u062F\u0645 TD-LTE', ic: 'wifi', sub: '\u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u0628\u06CC\u200C\u0633\u06CC\u0645 \u062B\u0627\u0628\u062A' }
  };
  var PK_FPS = {
    chrome: { fa: '\u06A9\u0631\u0648\u0645 (Chrome)', ic: 'globe', sub: '\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u067E\u0646\u0644 \u2014 \u0633\u0627\u0632\u06AF\u0627\u0631 \u0628\u0627 \u0647\u0645\u0647 \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627' },
    firefox: { fa: '\u0641\u0627\u06CC\u0631\u0641\u0627\u06A9\u0633 (Firefox)', ic: 'globe', sub: '\u0645\u062E\u0635\u0648\u0635 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0641\u0627\u06CC\u0631\u0641\u0627\u06A9\u0633' },
    safari: { fa: '\u0633\u0627\u0641\u0627\u0631\u06CC (Safari)', ic: 'globe', sub: '\u0645\u0631\u0648\u0631\u06AF\u0631 \u0627\u067E\u0644' },
    ios: { fa: '\u0622\u06CC\u0641\u0648\u0646 (iOS)', ic: 'user', sub: '\u0645\u0646\u0627\u0633\u0628 \u06A9\u0644\u0627\u06CC\u0646\u062A\u200C\u0647\u0627\u06CC \u0622\u06CC\u0641\u0648\u0646 (Streisand\u060C V2Box)' },
    android: { fa: '\u0627\u0646\u062F\u0631\u0648\u06CC\u062F (Android)', ic: 'user', sub: '\u0645\u0646\u0627\u0633\u0628 v2rayNG \u0648 hiddify \u0627\u0646\u062F\u0631\u0648\u06CC\u062F' },
    edge: { fa: '\u0627\u062C (Edge)', ic: 'globe', sub: '\u0645\u0631\u0648\u0631\u06AF\u0631 \u0645\u0627\u06CC\u06A9\u0631\u0648\u0633\u0627\u0641\u062A \u0627\u062C' },
    random: { fa: '\u062A\u0635\u0627\u062F\u0641\u06CC (Random)', ic: 'refresh', sub: '\u0647\u0631 \u0628\u0627\u0631 \u06CC\u06A9 \u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A \u0645\u062A\u0641\u0627\u0648\u062A' }
  };
  function pkDef(kind) {
    if (kind === 'op') {
      var items = [{ v: '', fa: '\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u2014 \u0628\u062F\u0648\u0646 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062E\u0627\u0635', sub: '\u0628\u0631\u0627\u06CC \u0647\u0645\u0647 \u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A\u200C\u0647\u0627 \u0648 \u062E\u0637\u0648\u0637', ic: 'globe' }];
      var src = S.ops && Object.keys(S.ops).length ? S.ops : PK_OPS;
      Object.keys(src).forEach(function (k) { items.push({ v: k, fa: (src[k] || {}).fa || k, sub: (PK_OPS[k] || {}).sub || ('\u062E\u0637 \u0645\u062E\u0635\u0648\u0635 ' + ((src[k] || {}).fa || k)), ic: (PK_OPS[k] || {}).ic || 'sim' }); });
      return { title: '\u0627\u0646\u062A\u062E\u0627\u0628 \u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A / \u0627\u067E\u0631\u0627\u062A\u0648\u0631', items: items };
    }
    if (kind === 'fp') {
      var src2 = S.fps && Object.keys(S.fps).length ? S.fps : PK_FPS;
      var items2 = [];
      Object.keys(src2).forEach(function (k) { items2.push({ v: k, fa: (src2[k] || {}).fa || k, sub: (PK_FPS[k] || {}).sub || '', ic: (PK_FPS[k] || {}).ic || 'fp' }); });
      return { title: '\u0627\u0646\u062A\u062E\u0627\u0628 \u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS', items: items2 };
    }
    return { title: '\u0627\u0646\u062A\u062E\u0627\u0628 \u0648\u0627\u062D\u062F \u062D\u062C\u0645', items: [
      { v: '1073741824', fa: '\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A (GB)', sub: '\u0645\u0646\u0627\u0633\u0628 \u062D\u062C\u0645\u200C\u0647\u0627\u06CC \u0645\u0627\u0647\u0627\u0646\u0647 \u2014 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u067E\u0646\u0644', ic: 'unit' },
      { v: '1048576', fa: '\u0645\u06AF\u0627\u0628\u0627\u06CC\u062A (MB)', sub: '\u0628\u0631\u0627\u06CC \u062D\u062C\u0645\u200C\u0647\u0627\u06CC \u06A9\u0648\u0686\u06A9 \u062A\u0633\u062A', ic: 'unit' },
      { v: '1099511627776', fa: '\u062A\u0631\u0627\u0628\u0627\u06CC\u062A (TB)', sub: '\u0628\u0631\u0627\u06CC \u062D\u062C\u0645\u200C\u0647\u0627\u06CC \u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF', ic: 'unit' }
    ] };
  }
  function pkRender(el) {
    var v = el.value || '';
    var items = el._items || [];
    var cur = null;
    for (var k = 0; k < items.length; k++) if (items[k].v === v) cur = items[k];
    var lbl = el.querySelector('.pklbl');
    var pi = el.querySelector('.pkic');
    if (!lbl || !pi) return;
    if (cur) { lbl.textContent = cur.fa; lbl.classList.remove('ph'); pi.innerHTML = ic(cur.ic || 'sim'); }
    else { lbl.textContent = el._ph || '\u2014'; lbl.classList.add('ph'); }
  }
  function pkSet(el, v) { el.value = v; pkRender(el); }
  function pkLabel(el) {
    var items = el._items || [];
    for (var k = 0; k < items.length; k++) if (items[k].v === (el.value || '')) return items[k].fa;
    return '';
  }
  function pkFill(el, kind, val) {
    var d = pkDef(kind);
    el._items = d.items;
    pkSet(el, val === undefined ? (el.value || (d.items[0] ? d.items[0].v : '')) : val);
  }
  var PK_CUR = null;
  function pkClose() {
    var m = $('pks-mask'); if (m) m.classList.remove('show');
    if (PK_CUR) PK_CUR.classList.remove('open');
    PK_CUR = null;
  }
  function pkOpen(el) {
    var d = pkDef(el._kind);
    PK_CUR = el;
    var box = $('pks-box'); if (!box) return;
    var h = '<div class="pks-grip"></div><div class="pks-hd"><b>' + esc(d.title) + '</b><span class="sp"></span><span class="pkx" id="pks-x">' + ic('x') + '</span></div>';
    d.items.forEach(function (it) {
      var sel = it.v === (el.value || '');
      h += '<div class="pkopt' + (sel ? ' sel' : '') + '" data-v="' + esc(String(it.v)) + '"><span class="pkic">' + ic(it.ic || 'sim') + '</span><span class="pkt"><b>' + esc(it.fa) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') + '</span>' + (sel ? '<span class="pkck">' + ic('check') + '</span>' : '') + '</div>';
    });
    box.innerHTML = h;
    $('pks-mask').classList.add('show');
    el.classList.add('open');
    box.querySelectorAll('.pkopt').forEach(function (o) {
      o.addEventListener('click', function () {
        var v = o.getAttribute('data-v');
        pkSet(el, v);
        pkClose();
        if (el._onChange) el._onChange(v);
      });
    });
    var x = $('pks-x'); if (x) x.onclick = pkClose;
  }
  function pkInit(el, kind, ph, onChange) {
    if (!el) return;
    el._kind = kind; el._ph = ph || '\u2014'; el._onChange = onChange || null; el._items = [];
    el.innerHTML = '<span class="pkic">' + ic('sim') + '</span><span class="pklbl ph">' + esc(el._ph) + '</span><span class="pkchev">' + ic('chev') + '</span>';
    el.addEventListener('click', function () { pkOpen(el); });
  }
  $('pks-mask').addEventListener('click', function (e) { if (e.target === this) pkClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pkClose(); });

  /* ---------- \u0645\u062E\u0632\u0646 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0633\u0631\u0639\u062A (\u06A9\u0634\u0648\u0631 \u062E\u0631\u0648\u062C\u06CC: \u0647\u0644\u0646\u062F \u{1F1F3}\u{1F1F1}) ----------
   * \u0633\u0631\u0648\u0631\u0647\u0627\u06CC \u0647\u0644\u0646\u062F \u0628\u0627 relay \u0648\u0627\u0642\u0639\u06CC SNI \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F\u0647\u200C\u0627\u0646\u062F (cf-ray=AMS)\u061B
   * \u0633\u0631\u0648\u0631\u0647\u0627\u06CC SoftEther \u0698\u0627\u067E\u0646 \u062D\u0630\u0641 \u0634\u062F\u0646\u062F \u0686\u0648\u0646 relay \u0646\u06CC\u0633\u062A\u0646\u062F \u0648 \u062F\u0631 \u0645\u0633\u0627\u0628\u0642\u0647 \u0627\u062A\u0635\u0627\u0644 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0631\u0627 \u062E\u0631\u0627\u0628 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F */
  var IPREPO = [
    { h: 'proxyip.nl.cmliussss.net', fa: '\u0647\u0644\u0646\u062F \u2014 \u0645\u062E\u0632\u0646 \u0686\u0631\u062E\u0634\u06CC (\u06F2\u06F5 \u0633\u0631\u0648\u0631 NL)' },
    { h: '178.62.206.22', fa: '\u0647\u0644\u0646\u062F \u2014 DigitalOcean \u0622\u0645\u0633\u062A\u0631\u062F\u0627\u0645' },
    { h: '46.30.41.73', fa: '\u0647\u0644\u0646\u062F \u2014 Iron Hosting' },
    { h: '185.130.224.105', fa: '\u0647\u0644\u0646\u062F \u2014 Hostkey' },
    { h: '147.45.117.151', fa: '\u0647\u0644\u0646\u062F \u2014 \u0645\u062E\u0632\u0646 NL' },
    { h: '147.90.11.46', fa: '\u0647\u0644\u0646\u062F \u2014 \u0645\u062E\u0632\u0646 NL' },
    { h: 'proxyip.cmliussss.net', fa: '\u067E\u0631\u0648\u0698\u0647 CM \u2014 \u062C\u0647\u0627\u0646\u06CC (\u067E\u0634\u062A\u06CC\u0628\u0627\u0646)' },
    { h: 'proxyip.sg.cmliussss.net', fa: '\u067E\u0631\u0648\u0698\u0647 CM \u2014 \u0633\u0646\u06AF\u0627\u067E\u0648\u0631' },
    { h: 'proxyip.jp.cmliussss.net', fa: '\u067E\u0631\u0648\u0698\u0647 CM \u2014 \u0698\u0627\u067E\u0646' },
    { h: 'proxyip.fxxk.dedyn.io', fa: '\u067E\u0631\u0648\u0698\u0647 CM \u2014 \u062C\u0647\u0627\u0646\u06CC' }
  ];
  function curProxyList() { return (S.session && S.session.settings && S.session.settings.proxyips) || []; }
  function applyProxyList(list) {
    if (S.session && S.session.settings) S.session.settings.proxyips = list;
    edProxy.set(list);
    renderRepo();
  }
  function saveProxyList(list, okMsg) {
    api('POST', '/api/settings', { proxyips: list }, function (j, s2) {
      if (s2 === 200) { applyProxyList(j.proxyips || list); fetchGeo(); if (okMsg) toast(okMsg); }
      else { var m = $('repo-msg'); if (m) m.textContent = (j && j.error) || '\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647'; toast((j && j.error) || '\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647 \u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627'); }
    });
  }
  function renderRepo() {
    var g = $('proxyrepo'); if (!g) return;
    var cur = curProxyList();
    var cnt = $('rp-count'); if (cnt) cnt.textContent = faN(IPREPO.length);
    /* \u0686\u06CC\u067E \u06A9\u0634\u0648\u0631 \u062E\u0631\u0648\u062C\u06CC \u063A\u0627\u0644\u0628: \u0647\u0644\u0646\u062F \u{1F1F3}\u{1F1F1} */
    var ccEl = $('rp-cc');
    if (ccEl) {
      var nlCount = cur.filter(function (h) { return GEO[h] && GEO[h].cc === 'NL'; }).length;
      var firstG = cur.length && GEO[cur[0]] ? GEO[cur[0]] : null;
      ccEl.innerHTML = firstG && firstG.cc ? ('\u06A9\u0634\u0648\u0631 \u062E\u0631\u0648\u062C\u06CC \u063A\u0627\u0644\u0628: <b dir="ltr">' + (firstG.flag || '') + ' ' + esc(firstG.fa || firstG.cc) + '</b>' + (nlCount ? ' \u2014 ' + faN(nlCount) + ' \u0633\u0631\u0648\u0631 \u0647\u0644\u0646\u062F \u0641\u0639\u0627\u0644' : '')) : '\u06A9\u0634\u0648\u0631 \u062E\u0631\u0648\u062C\u06CC \u063A\u0627\u0644\u0628: \u0647\u0644\u0646\u062F \u{1F1F3}\u{1F1F1}';
    }
    g.innerHTML = '';
    IPREPO.forEach(function (r) {
      var inList = cur.indexOf(r.h) > -1;
      var geo = GEO[r.h] || null;
      var d = document.createElement('div');
      d.className = 'rpit' + (inList ? ' in' : '');
      d.innerHTML = '<span class="rpi">' + ic('shield') + '</span><span class="rpt"><b>' + (geo && geo.flag ? '<i class="rpfl" title="' + esc(geo.fa || geo.cc) + '">' + geo.flag + '</i> ' : '') + esc(r.h) + '</b><span>' + (geo && geo.fa && geo.cc ? esc(geo.fa) + ' \u2014 ' : '') + esc(r.fa) + '</span></span>';
      var b = document.createElement('button'); b.className = 'rpa'; b.type = 'button';
      if (inList) { b.textContent = '\u062F\u0631 \u067E\u0646\u0644 \u2713'; }
      else {
        b.textContent = '+ \u0627\u0641\u0632\u0648\u062F\u0646';
        b.onclick = function () { var list = curProxyList().slice(); list.push(r.h); b.textContent = '\u2026'; saveProxyList(list, '\u0622\u06CC\u200C\u067E\u06CC \u0628\u0647 \u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627 \u0627\u0636\u0627\u0641\u0647 \u0648 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F'); };
      }
      d.appendChild(b);
      g.appendChild(d);
    });
  }
  /* ---------- \u062C\u063A\u0631\u0627\u0641\u06CC\u0627\u06CC ProxyIP\u0647\u0627 \u0627\u0632 \u0633\u0631\u0648\u0631 (\u0641\u0644\u06AF + \u06A9\u0634\u0648\u0631) ---------- */
  var GEO = {};
  var geoTimer = null;
  function fetchGeo() {
    clearTimeout(geoTimer);
    geoTimer = setTimeout(function () {
      var hosts = curProxyList().slice();
      IPREPO.forEach(function (r) { if (hosts.indexOf(r.h) < 0) hosts.push(r.h); });
      hosts = hosts.filter(Boolean).slice(0, 40);
      if (!hosts.length) return;
      api('POST', '/api/geoip', { hosts: hosts }, function (j) {
        if (j && j.geo) { GEO = j.geo || {}; renderRepo(); edProxy.set(curProxyList()); }
      });
    }, 250);
  }
  function fmtB(n) {
    n = +n || 0; var u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'], i = 0;
    while (Math.abs(n) >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i === 0 ? n : n.toFixed(2)) + ' ' + u[i];
  }
  function fmtDate(ts) {
    if (!ts) return '\u2014';
    try { return new Date(ts).toLocaleDateString('fa-IR') + ' ' + new Date(ts).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ts).toISOString().slice(0, 16).replace('T', ' '); }
  }
  function fmtLeft(ts) {
    if (!ts) return '\u221E';
    var ms = ts - Date.now();
    if (ms <= 0) return '\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647';
    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    var out = [];
    if (d) out.push(d + ' \u0631\u0648\u0632');
    if (h) out.push(h + ' \u0633\u0627\u0639\u062A');
    if (mm && !d) out.push(mm + ' \u062F\u0642\u06CC\u0642\u0647');
    return out.length ? out.join(' \u0648 ') + ' \u0645\u0627\u0646\u062F\u0647' : '\u06A9\u0645\u062A\u0631 \u0627\u0632 \u06CC\u06A9 \u062F\u0642\u06CC\u0642\u0647';
  }

  /* ---------- \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647 \u0648\u0631\u0648\u062F: \u0633\u062A\u0627\u0631\u0647\u200C\u0647\u0627 + \u0627\u0641\u06A9\u062A \u0633\u0647\u200C\u0628\u0639\u062F\u06CC ---------- */
  function initFx() {
    var st = $('stars');
    if (st && !st.childElementCount) {
      for (var i = 0; i < 44; i++) {
        var d = document.createElement('i');
        d.style.left = (Math.random() * 100) + '%';
        d.style.top = (Math.random() * 100) + '%';
        d.style.animationDelay = (Math.random() * 3.4) + 's';
        d.style.transform = 'scale(' + (0.5 + Math.random()) + ')';
        st.appendChild(d);
      }
    }
    ['login-card', 'setup-card'].forEach(function (id) {
      var card = $(id); if (!card) return;
      var scene = card.parentElement;
      scene.addEventListener('mousemove', function (e) {
        var r = scene.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'rotateY(' + (x * 13) + 'deg) rotateX(' + (-y * 13) + 'deg)';
      });
      scene.addEventListener('mouseleave', function () { card.style.transform = 'rotateY(0) rotateX(0)'; });
    });
  }

  /* ---------- \u0627\u0641\u06A9\u062A \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u06A9\u0627\u0631\u062A\u200C\u0647\u0627\u06CC \u062F\u0627\u0634\u0628\u0648\u0631\u062F ---------- */
  function initTilt() {
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      if (el.__tilt) return; el.__tilt = true;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(950px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg) translateY(-2px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- \u0633\u0627\u0639\u062A \u0632\u0646\u062F\u0647 \u0633\u0631\u0648\u0631 ---------- */
  function tickClock() {
    var s;
    try { s = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    catch (e) { s = new Date().toTimeString().slice(0, 8); }
    var a = $('dash-clock'), b = $('si-time'), c = $('login-clock');
    if (a) a.textContent = s;
    if (b) b.textContent = s;
    if (c) c.textContent = s;
    var ds = '';
    try { ds = new Date().toLocaleDateString('fa-IR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) {}
    if (ds && ds !== tickClock.__d) {
      tickClock.__d = ds;
      document.querySelectorAll('[data-fadate]').forEach(function (el) { el.textContent = ds; });
    }
  }
  setInterval(tickClock, 1000);

  /* ---------- \u067E\u06CC\u0646\u06AF \u0632\u0646\u062F\u0647 \u067E\u0646\u0644 (RTT \u0648\u0627\u0642\u0639\u06CC \u0634\u0628\u06A9\u0647 \u0628\u0627 Performance Timing + \u06A9\u062F \u06A9\u0648\u0644\u0648) ----------
   * \u0642\u0628\u0644\u0627\u064B \u06A9\u0644 \u0637\u0648\u0644 fetch (\u0634\u0627\u0645\u0644 DNS/TLS \u0633\u0631\u062F \u0648 \u0647\u0646\u062F\u0644\u0631) \u0627\u0646\u062F\u0627\u0632\u0647 \u06AF\u0631\u0641\u062A\u0647 \u0645\u06CC\u200C\u0634\u062F\u061B \u062D\u0627\u0644\u0627
   * responseStart-requestStart \u0641\u0642\u0637 RTT \u0648\u0627\u0642\u0639\u06CC \u0634\u0628\u06A9\u0647 \u0631\u0627 \u0645\u06CC\u200C\u062F\u0647\u062F \u2014 \u0639\u062F\u062F \u067E\u0627\u06CC\u06CC\u0646\u200C\u062A\u0631 \u0648 \u0635\u0627\u062F\u0642\u0627\u0646\u0647\u200C\u062A\u0631 */
  function pingOnce() {
    return new Promise(function (resolve) {
      var t0 = performance.now();
      fetch('/health?_p=' + Date.now() + Math.random().toString(36).slice(2, 6), { cache: 'no-store' }).then(function (r) {
        return r.json().then(function (j) { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: j && j.colo || '' }); }, function () { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: '' }); });
      }).catch(function () { resolve({ ms: -1, colo: '' }); });
    });
  }
  function pingPanel() {
    /* \u0633\u0647 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC \u067E\u0634\u062A\u200C\u0633\u0631\u0647\u0645\u061B \u06A9\u0645\u062A\u0631\u06CC\u0646 = \u067E\u06CC\u0646\u06AF \u0648\u0627\u0642\u0639\u06CC \u0634\u0628\u06A9\u0647 \u0628\u062F\u0648\u0646 \u0646\u0648\u0633\u0627\u0646 */
    Promise.all([pingOnce(), pingOnce(), pingOnce()]).then(function (rs) {
      var ok = rs.filter(function (x) { return x.ms > 0; });
      if (!ok.length) { ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class="stt off">\u0646\u0627\u0645\u0648\u0641\u0642</span>'; }); return; }
      var ms = Math.min.apply(null, ok.map(function (x) { return x.ms; }));
      var colo = '';
      ok.forEach(function (x) { if (x.colo) colo = x.colo; });
      try {
        /* RTT \u0648\u0627\u0642\u0639\u06CC \u0627\u0632 PerformanceResourceTiming \u2014 \u0641\u0642\u0637 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC\u200C\u0647\u0627\u06CC \u062A\u0627\u0632\u0647 (\u06F6\u06F0s \u0627\u062E\u06CC\u0631) */
        var now = performance.now();
        var rtts = performance.getEntriesByType('resource').filter(function (e) { return e.name.indexOf('/health?_p=') > -1 && e.requestStart > 0 && e.responseStart > e.requestStart && now - e.startTime < 65000; }).map(function (e) { return Math.round(e.responseStart - e.requestStart); });
        if (rtts.length) ms = Math.min(ms, Math.min.apply(null, rtts));
      } catch (e) {}
      var cls = ms < 150 ? 'on' : (ms < 350 ? 'exp' : 'off');
      var q = cls === 'on' ? '\u0639\u0627\u0644\u06CC' : (cls === 'exp' ? '\u0645\u062A\u0648\u0633\u0637' : '\u062F\u0648\u0631');
      var txt = faN(ms) + ' \u0645\u06CC\u0644\u06CC\u200C\u062B\u0627\u0646\u06CC\u0647 \u2014 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0627\u0632 \u06F3 (' + q + ')' + (colo ? ' \xB7 \u06A9\u0648\u0644\u0648 ' + colo : '');
      ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class="stt ' + cls + '">' + txt + '</span>'; });
    });
  }
  setInterval(pingPanel, 60000);

  /* ---------- \u0633\u0647\u0645\u06CC\u0647\u200C\u0647\u0627\u06CC \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 (\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627 + \u062D\u062C\u0645 KV + \u0639\u0645\u0644\u06CC\u0627\u062A) ----------
   * \u0633\u0647 \u0631\u0646\u06AF: \u0632\u06CC\u0631 \u06F6\u06F0\u066A \u0633\u0628\u0632 (\u0622\u0632\u0627\u062F) \u2014 \u06F6\u06F0 \u062A\u0627 \u06F8\u06F5\u066A \u0632\u0631\u062F (\u0645\u0635\u0631\u0641 \u0645\u062A\u0648\u0633\u0637) \u2014 \u0628\u0627\u0644\u0627\u06CC \u06F8\u06F5\u066A \u0642\u0631\u0645\u0632 (\u06A9\u0645 \u0645\u0627\u0646\u062F\u0647) */
  function qCls(p) { return p >= 85 ? 'bad' : (p >= 60 ? 'warn' : 'ok'); }
  function qTxt(c) { return c === 'bad' ? '\u06A9\u0645 \u0645\u0627\u0646\u062F\u0647' : (c === 'warn' ? '\u0645\u0635\u0631\u0641 \u0645\u062A\u0648\u0633\u0637' : '\u0622\u0632\u0627\u062F'); }
  var _qTimer = null, _qEnd = 0;
  function setBar(p, used, lim, fmt, force) {
    var pct = lim > 0 ? Math.min(100, Math.round((used || 0) * 100 / lim)) : 0;
    var c = qCls(pct);
    if (force) { if (force.cls) c = force.cls; if (typeof force.pct === 'number') pct = force.pct; }
    var bar = $('qb-' + p);
    if (bar) { bar.className = c; bar.style.width = (pct > 0 ? Math.max(2.5, pct) : 0) + '%'; }
    var v = $('qv-' + p);
    if (v) v.textContent = fmt(used || 0) + ' / ' + fmt(lim);
    var st = $('qs-' + p);
    if (st) { st.className = 'qst ' + c; st.textContent = (force && force.txt) || qTxt(c); }
    var pc = $('qp-' + p);
    if (pc) { pc.className = 'qpct ' + c; pc.textContent = faN(pct) + '\u066A'; }
    return pct;
  }
  function renderQuota(j) {
    if (!j || typeof j !== 'object') return;
    var dead = !!j.kvWriteDead;
    setBar('req', j.requests && j.requests.used, (j.requests && j.requests.limit) || 100000, faN);
    setBar('kv', j.kv && j.kv.bytes, (j.kv && j.kv.limit) || 1073741824, fmtB);
    setBar('wr', j.ops && j.ops.writes, (j.ops && j.ops.writeLimit) || 1000, faN, dead ? { cls: 'bad', pct: 100, txt: '\u062A\u0645\u0627\u0645 \u0634\u062F\u0647' } : null);
    setBar('rd', j.ops && j.ops.reads, (j.ops && j.ops.readLimit) || 100000, faN);
    /* \u0645\u0646\u0628\u0639 \u062F\u0627\u062F\u0647: \u0634\u0645\u0627\u0631\u0634 \u062F\u0642\u06CC\u0642 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u06CC\u0627 \u0628\u0631\u0622\u0648\u0631\u062F \u067E\u0646\u0644 */
    var scchip = $('q-srcchip');
    if (scchip) scchip.textContent = j.source === 'cloudflare' ? '\u062F\u0627\u062F\u0647 \u062F\u0642\u06CC\u0642 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631' : '\u0628\u0631\u0622\u0648\u0631\u062F \u067E\u0646\u0644';
    var srcnote = $('q-srcnote');
    if (srcnote) srcnote.textContent = j.source === 'cloudflare' ? '\u0634\u0645\u0627\u0631\u0634 \u062F\u0642\u06CC\u0642 \u0627\u0632 GraphQL \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u2014 \u06A9\u0644 \u0627\u06A9\u0627\u0646\u062A\u060C \u0647\u0645\u0647\u200C\u06CC \u0648\u0631\u06A9\u0631\u0647\u0627' : '\u0634\u0645\u0627\u0631\u0634 \u0634\u0627\u0645\u0644 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u062E\u0648\u062F \u067E\u0646\u0644 \u0647\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u0627\u0639\u062F\u0627\u062F \u062A\u0642\u0631\u06CC\u0628\u06CC \u0648 \u0632\u0646\u062F\u0647\u200C\u0627\u0646\u062F';
    /* \u0647\u0634\u062F\u0627\u0631 \u062A\u0645\u0627\u0645\u200C\u0634\u062F\u0646 \u0648\u0627\u0642\u0639\u06CC \u0633\u0647\u0645\u06CC\u0647 \u0646\u0648\u0634\u062A\u0646 KV */
    var bn = $('q-banner');
    if (bn) {
      if (dead) {
        var wrU = (j.ops && j.ops.writes) || 0, wrL = (j.ops && j.ops.writeLimit) || 1000;
        bn.innerHTML = ic('zap') + '<span>\u0633\u0647\u0645\u06CC\u0647 \u0646\u0648\u0634\u062A\u0646 KV \u0627\u0645\u0631\u0648\u0632 <b>\u0648\u0627\u0642\u0639\u0627\u064B \u062A\u0645\u0627\u0645 \u0634\u062F\u0647</b> \u2014 <b>' + faN(wrU) + ' \u0627\u0632 ' + faN(wrL) + '</b> (\u0634\u0645\u0627\u0631\u0634 \u062F\u0642\u06CC\u0642 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631). \u062A\u0627 \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC <b class="qb-cd">--:--:--</b> \u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A / \u0633\u0627\u062E\u062A \u0648 \u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631 \u06A9\u0627\u0631 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F\u061B \u062E\u0648\u0627\u0646\u062F\u0646\u060C \u0627\u0634\u062A\u0631\u0627\u06A9 \u0648 \u062A\u0627\u0646\u0644 \u06A9\u0627\u0645\u0644\u0627\u064B \u0633\u0627\u0644\u0645\u200C\u0627\u0646\u062F. \u0631\u06CC\u0633\u062A: \u06F0\u06F0:\u06F0\u06F0 UTC (\u06F0\u06F3:\u06F3\u06F0 \u0628\u0627\u0645\u062F\u0627\u062F \u062A\u0647\u0631\u0627\u0646).</span>';
        bn.style.display = 'flex';
      } else { bn.style.display = 'none'; bn.innerHTML = ''; }
    }
    var swr = $('si-wr');
    if (swr) {
      var wu = (j.ops && j.ops.writes) || 0, wl = (j.ops && j.ops.writeLimit) || 1000;
      var wp = Math.round(wu * 100 / wl);
      swr.innerHTML = '<span class="stt ' + (dead ? 'bad' : qCls(wp)) + '">' + (dead ? '\u062A\u0645\u0627\u0645 \u0634\u062F\u0647 \u2014 ' : '') + faN(wu) + ' \u0627\u0632 ' + faN(wl) + '</span>';
    }
    /* \u0633\u0637\u0631\u0647\u0627\u06CC \u0648\u0636\u0639\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645 */
    var rq = j.requests || {};
    var p1 = rq.limit ? Math.round((rq.used || 0) * 100 / rq.limit) : 0;
    var sr = $('si-req');
    if (sr) sr.innerHTML = '<span class="stt ' + qCls(p1) + '">' + faN(rq.used || 0) + ' \u0627\u0632 ' + faN(rq.limit || 0) + '</span>';
    var kv = j.kv || {};
    var p2 = kv.limit ? Math.round((kv.bytes || 0) * 100 / kv.limit) : 0;
    var sz = $('si-kvsz');
    if (sz) sz.innerHTML = '<span class="stt ' + qCls(p2) + '">' + fmtB(kv.bytes || 0) + ' \u2014 ' + faN(kv.keys || 0) + ' \u06A9\u0644\u06CC\u062F</span>';
    var hr = $('hero-req');
    if (hr) hr.innerHTML = ic('gauge') + faN((j.requests && j.requests.used) || 0) + ' \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u0645\u0631\u0648\u0632';
    var ab = $('ab-req'); if (ab) ab.textContent = faN((j.requests && j.requests.used) || 0);
    /* \u0631\u0648\u0646\u062F \u06F7 \u0631\u0648\u0632 \u0627\u062E\u06CC\u0631 */
    var hb = $('q-hist');
    if (hb) {
      var h = (j.history || []).slice(-7);
      var mx = 1;
      h.forEach(function (d) { mx = Math.max(mx, d.req || 0); });
      while (h.length < 7) h.unshift(null);
      hb.innerHTML = h.map(function (d, i) {
        if (!d) return '<div class="hb"><i style="height:3px;opacity:.22"></i><span>\u2014</span></div>';
        var pct = d.req ? Math.max(8, Math.round((d.req || 0) / mx * 100)) : 3;
        var today = i === h.length - 1;
        var lbl = today ? '\u0627\u0645\u0631\u0648\u0632' : String(d.d || '').slice(5).replace('-', '/');
        return '<div class="hb' + (today ? ' today' : '') + '" title="' + faN(d.req || 0) + ' \u062F\u0631\u062E\u0648\u0627\u0633\u062A"><i style="height:' + pct + '%"></i><span>' + lbl + '</span></div>';
      }).join('');
    }
    var qs = $('q-scan');
    if (qs) qs.innerHTML = kv.scanAt ? ('\u0622\u062E\u0631\u06CC\u0646 \u0627\u0633\u06A9\u0646 \u062D\u062C\u0645 KV: <b>' + fmtDate(kv.scanAt) + '</b>') : '\u0627\u0633\u06A9\u0646 \u062D\u062C\u0645 KV \u062F\u0631 \u0627\u0648\u0644\u06CC\u0646 \u0628\u0627\u0632\u062F\u06CC\u062F \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F';
    /* \u0634\u0645\u0627\u0631\u0634 \u0645\u0639\u06A9\u0648\u0633 \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC (\u06F0\u06F0:\u06F0\u06F0 UTC) */
    _qEnd = Date.now() + (j.resetInMs || 0);
    if (_qTimer) { clearInterval(_qTimer); _qTimer = null; }
    function tickQ() {
      var ms = Math.max(0, _qEnd - Date.now());
      var s = Math.floor(ms / 1000), h2 = Math.floor(s / 3600), m2 = Math.floor((s % 3600) / 60), s2 = s % 60;
      function pp(n) { return (n < 10 ? '0' : '') + n; }
      var txt = pp(h2) + ':' + pp(m2) + ':' + pp(s2);
      var a = $('q-reset-in'), b = $('si-reset'), c2 = document.querySelector('#q-banner .qb-cd');
      if (a) a.textContent = txt;
      if (b) b.textContent = txt;
      if (c2) c2.textContent = txt;
    }
    tickQ();
    _qTimer = setInterval(tickQ, 1000);
  }
  function loadCachedStats() {
    try {
      var c = JSON.parse(localStorage.getItem('sukot-stats') || 'null');
      var today = new Date().toISOString().slice(0, 10);
      if (c && c.j && c.j.date === today && Date.now() - c.at < 600000) renderQuota(c.j);
    } catch (e) {}
  }
  function loadStats() {
    api('GET', '/api/stats', null, function (j, s) {
      if (s !== 200 || !j || !j.requests) return;
      try { localStorage.setItem('sukot-stats', JSON.stringify({ at: Date.now(), j: j })); } catch (e) {}
      renderQuota(j);
    });
  }
  setInterval(function () { if (S.session) loadStats(); }, 120000);

  /* ---------- \u0634\u0645\u0627\u0631\u0646\u062F\u0647 \u0645\u062A\u062D\u0631\u06A9 ---------- */
  function animNum(el, to) {
    if (!el) return;
    var from = +(el.getAttribute('data-v') || 0);
    el.setAttribute('data-v', to);
    if (from === to) { el.textContent = faN(to); return; }
    var t0 = performance.now();
    function step(t) {
      var k = Math.min(1, (t - t0) / 620);
      k = 1 - Math.pow(1 - k, 3);
      el.textContent = faN(Math.round(from + (to - from) * k));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- \u0646\u0627\u0648\u0628\u0631\u06CC ---------- */
  var TITLES = { dash: '\u062F\u0627\u0634\u0628\u0648\u0631\u062F', users: '\u06A9\u0627\u0631\u0628\u0631\u0627\u0646', add: '\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631', traffic: '\u0622\u067E\u0644\u0648\u062F / \u062F\u0627\u0646\u0644\u0648\u062F', settings: '\u062A\u0646\u0638\u06CC\u0645\u0627\u062A' };
  function go(sec) {
    document.querySelectorAll('.nav button').forEach(function (b) { b.classList.toggle('act', b.getAttribute('data-sec') === sec); });
    document.querySelectorAll('section.sec').forEach(function (s) { s.classList.remove('act'); });
    $('sec-' + sec).classList.add('act');
    $('page-title').textContent = TITLES[sec] || '';
    if (sec === 'settings') fillSettings();
    if (sec === 'dash') { initTilt(); if (S.session) loadStats(); }
  }
  document.querySelectorAll('.nav button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-sec')); if (b.getAttribute('data-sec') === 'tg') loadBot(); }; });

  /* ---------- \u0648\u0631\u0648\u062F / \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC ---------- */
  function boot() {
    api('GET', '/api/session', null, function (j) {
      if (j.setup) { show('view-setup'); return; }
      if (j.authed) { S.session = j; renderApp(j); show('view-app'); loadCachedUsers(); loadUsers(); }
      else { var lc = $('login-colo'); if (lc && j.colo) lc.textContent = ' \u2022 ' + j.colo; show('view-login'); }
    });
  }
  $('btn-login').onclick = function () {
    $('login-err').textContent = '';
    var btn = this;
    if (btn.disabled) return;
    btn.disabled = true;
    var orig = btn.innerHTML;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '\u062F\u0631 \u062D\u0627\u0644 \u0648\u0631\u0648\u062F\u2026';
    api('POST', '/api/login', { pass: $('login-pass').value }, function (j, s) {
      btn.disabled = false; btn.innerHTML = orig;
      if (s === 200) { $('login-pass').value = ''; boot(); } else {
        $('login-err').textContent = j.error || '\u0631\u0645\u0632 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A';
        var lc = $('login-card');
        lc.classList.remove('shake'); void lc.offsetWidth; lc.classList.add('shake');
      }
    });
  };
  $('btn-setup').onclick = function () {
    $('setup-err').textContent = '';
    var p = $('setup-pass').value;
    if (!p || p.length < 5) { $('setup-err').textContent = '\u0631\u0645\u0632 \u062D\u062F\u0627\u0642\u0644 \u06F5 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F'; return; }
    if (p !== $('setup-pass2').value) { $('setup-err').textContent = '\u062A\u06A9\u0631\u0627\u0631 \u0631\u0645\u0632 \u0645\u0637\u0627\u0628\u0642\u062A \u0646\u062F\u0627\u0631\u062F'; return; }
    api('POST', '/api/setup', { pass: p }, function (j, s) { if (s === 200) { $('setup-pass').value = ''; $('setup-pass2').value = ''; boot(); } else $('setup-err').textContent = j.error || '\u062E\u0637\u0627'; });
  };
  $('btn-logout').onclick = function () { api('POST', '/api/logout', null, function () { location.reload(); }); };
  $('login-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-login').click(); });
  $('setup-pass2').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-setup').click(); });

  /* ---------- \u0646\u0645\u0627\u06CC\u0634/\u0645\u062E\u0641\u06CC \u06A9\u0631\u062F\u0646 \u0631\u0645\u0632 ---------- */
  function bindEye(btnId, inpId) {
    var b = $(btnId); if (!b) return;
    b.onclick = function () {
      var i = $(inpId), on = i.type === 'password';
      i.type = on ? 'text' : 'password';
      b.innerHTML = ic(on ? 'eyeoff' : 'eye');
      b.title = on ? '\u0645\u062E\u0641\u06CC \u06A9\u0631\u062F\u0646 \u0631\u0645\u0632' : '\u0646\u0645\u0627\u06CC\u0634 \u0631\u0645\u0632';
    };
  }
  bindEye('login-eye', 'login-pass');
  bindEye('set-eye', 'set-newpass');

  /* ---------- \u06A9\u0634\u0648\u0631/\u0634\u0647\u0631 \u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631\u200C\u0647\u0627\u06CC \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 (\u0646\u0645\u0627\u06CC\u0634 \u0641\u0627\u0631\u0633\u06CC) ---------- */
  var COLO_FA = {
    HKG: '\u0647\u0646\u06AF\u200C\u06A9\u0646\u06AF \u2014 \u0686\u06CC\u0646', NRT: '\u062A\u0648\u06A9\u06CC\u0648 \u2014 \u0698\u0627\u067E\u0646', KIX: '\u0627\u0648\u0633\u0627\u06A9\u0627 \u2014 \u0698\u0627\u067E\u0646', SIN: '\u0633\u0646\u06AF\u0627\u067E\u0648\u0631', ICN: '\u0633\u0626\u0648\u0644 \u2014 \u06A9\u0631\u0647 \u062C\u0646\u0648\u0628\u06CC',
    FRA: '\u0641\u0631\u0627\u0646\u06A9\u0641\u0648\u0631\u062A \u2014 \u0622\u0644\u0645\u0627\u0646', AMS: '\u0622\u0645\u0633\u062A\u0631\u062F\u0627\u0645 \u2014 \u0647\u0644\u0646\u062F', LHR: '\u0644\u0646\u062F\u0646 \u2014 \u0627\u0646\u06AF\u0644\u06CC\u0633', CDG: '\u067E\u0627\u0631\u06CC\u0633 \u2014 \u0641\u0631\u0627\u0646\u0633\u0647',
    MXP: '\u0645\u06CC\u0644\u0627\u0646 \u2014 \u0627\u06CC\u062A\u0627\u0644\u06CC\u0627', MRS: '\u0645\u0627\u0631\u0633\u06CC \u2014 \u0641\u0631\u0627\u0646\u0633\u0647', VIE: '\u0648\u06CC\u0646 \u2014 \u0627\u062A\u0631\u06CC\u0634', ZRH: '\u0632\u0648\u0631\u06CC\u062E \u2014 \u0633\u0648\u0626\u06CC\u0633', MAD: '\u0645\u0627\u062F\u0631\u06CC\u062F \u2014 \u0627\u0633\u067E\u0627\u0646\u06CC\u0627',
    WAW: '\u0648\u0631\u0634\u0648 \u2014 \u0644\u0647\u0633\u062A\u0627\u0646', BUC: '\u0628\u062E\u0627\u0631\u0633\u062A \u2014 \u0631\u0648\u0645\u0627\u0646\u06CC', OTP: '\u0628\u062E\u0627\u0631\u0633\u062A \u2014 \u0631\u0648\u0645\u0627\u0646\u06CC', ARN: '\u0627\u0633\u062A\u06A9\u0647\u0644\u0645 \u2014 \u0633\u0648\u0626\u062F', CPH: '\u06A9\u067E\u0646\u0647\u0627\u06AF \u2014 \u062F\u0627\u0646\u0645\u0627\u0631\u06A9',
    IST: '\u0627\u0633\u062A\u0627\u0646\u0628\u0648\u0644 \u2014 \u062A\u0631\u06A9\u06CC\u0647', DXB: '\u062F\u0628\u06CC \u2014 \u0627\u0645\u0627\u0631\u0627\u062A', DOH: '\u062F\u0648\u062D\u0647 \u2014 \u0642\u0637\u0631', BAH: '\u0628\u062D\u0631\u06CC\u0646', RUH: '\u0631\u06CC\u0627\u0636 \u2014 \u0639\u0631\u0628\u0633\u062A\u0627\u0646',
    BOM: '\u0628\u0645\u0628\u0626\u06CC \u2014 \u0647\u0646\u062F', DEL: '\u062F\u0647\u0644\u06CC \u2014 \u0647\u0646\u062F', MAA: '\u0686\u0646\u0627\u06CC \u2014 \u0647\u0646\u062F', CGP: '\u0686\u06CC\u062A\u0627\u06AF\u0648\u0646\u06AF \u2014 \u0628\u0646\u06AF\u0644\u0627\u062F\u0634',
    KHI: '\u06A9\u0631\u0627\u0686\u06CC \u2014 \u067E\u0627\u06A9\u0633\u062A\u0627\u0646', ISB: '\u0627\u0633\u0644\u0627\u0645\u200C\u0622\u0628\u0627\u062F \u2014 \u067E\u0627\u06A9\u0633\u062A\u0627\u0646', LHE: '\u0644\u0627\u0647\u0648\u0631 \u2014 \u067E\u0627\u06A9\u0633\u062A\u0627\u0646',
    IAD: '\u0648\u0627\u0634\u0646\u06AF\u062A\u0646 \u2014 \u0622\u0645\u0631\u06CC\u06A9\u0627', MIA: '\u0645\u06CC\u0627\u0645\u06CC \u2014 \u0622\u0645\u0631\u06CC\u06A9\u0627', LAX: '\u0644\u0633\u200C\u0622\u0646\u062C\u0644\u0633 \u2014 \u0622\u0645\u0631\u06CC\u06A9\u0627', ORD: '\u0634\u06CC\u06A9\u0627\u06AF\u0648 \u2014 \u0622\u0645\u0631\u06CC\u06A9\u0627', ATL: '\u0622\u062A\u0644\u0627\u0646\u062A\u0627 \u2014 \u0622\u0645\u0631\u06CC\u06A9\u0627',
    YYZ: '\u062A\u0648\u0631\u0646\u062A\u0648 \u2014 \u06A9\u0627\u0646\u0627\u062F\u0627', GRU: '\u0633\u0627\u0626\u0648\u067E\u0627\u0626\u0648\u0644\u0648 \u2014 \u0628\u0631\u0632\u06CC\u0644', JNB: '\u0698\u0648\u0647\u0627\u0646\u0633\u0628\u0648\u0631\u06AF \u2014 \u0622\u0641\u0631\u06CC\u0642\u0627\u06CC \u062C\u0646\u0648\u0628\u06CC', SYD: '\u0633\u06CC\u062F\u0646\u06CC \u2014 \u0627\u0633\u062A\u0631\u0627\u0644\u06CC\u0627'
  };
  function coloFa(code) { return COLO_FA[String(code || '').toUpperCase()] || ''; }

  function renderApp(j) {
    $('kvchip').innerHTML = '<span class="dot"></span>' + (j.kvBound ? 'KV \u0645\u062A\u0635\u0644' : 'KV \u063A\u06CC\u0631\u0641\u0639\u0627\u0644');
    $('kvchip').className = 'chip ' + (j.kvBound ? 'on' : 'off');
    $('no-kv').classList.toggle('hide', !!j.kvBound);
    var tg = (j.settings && j.settings.telegram) || j.telegram || '#';
    $('dash-telegram').textContent = tg;
    $('dash-telegram').href = tg;
    $('side-telegram').href = tg;
    $('ro-telegram').href = tg;
    $('ro-telegram').textContent = tg;
    /* \u062F\u06CC\u062A\u0627\u0633\u0646\u062A\u0631 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 + \u067E\u06CC\u0646\u06AF \u0632\u0646\u062F\u0647 */
    var colo = j.colo || '\u2014';
    var coloTxt = colo !== '\u2014' ? (colo + (coloFa(colo) ? ' \u2014 ' + coloFa(colo) : '')) : '\u2014';
    var hc = $('hero-colo'); if (hc) { var hsp = hc.querySelector('span[dir=ltr]'); if (hsp) hsp.textContent = coloTxt; }
    var ab = $('ab-colo'); if (ab) ab.textContent = coloTxt;
    var ae = $('ab-entries'); if (ae) ae.textContent = j.entryIps ? faN(j.entryIps) + ' \u0645\u0633\u06CC\u0631 \u0645\u0633\u062A\u0642\u06CC\u0645 IP \u062F\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9' : '\u2014';
    /* \u062A\u0645 \u0633\u0631\u0648\u0631 + \u062C\u0632\u0626\u06CC\u0627\u062A \u0633\u06CC\u0633\u062A\u0645 */
    if (j.settings && j.settings.theme) applyTheme(j.settings.theme, false);
    var sv = $('si-ver'); if (sv) sv.textContent = j.version || '';
    var sa = $('si-addrs');
    if (sa) sa.textContent = faN(((j.settings && j.settings.addresses) || []).length) + ' \u0622\u06CC\u062A\u0645';
    pingPanel();
    loadCachedStats();
    loadStats();
  }

  /* ---------- \u0634\u0628\u06A9\u0647 \u067E\u0648\u0631\u062A\u200C\u0647\u0627 (\u0641\u0631\u0645\u200C\u0647\u0627) ---------- */
  function portsGrid(cid, selected, allId) {
    var box = $(cid); box.innerHTML = '';
    var all = [];
    (S.tlsPorts || []).forEach(function (p) { all.push({ p: p, tls: true }); });
    (S.plainPorts || []).forEach(function (p) { all.push({ p: p, tls: false }); });
    all.forEach(function (x) {
      var l = document.createElement('label'); l.className = 'popt';
      var c = document.createElement('input'); c.type = 'checkbox'; c.value = x.p;
      c.checked = !!(selected && selected.length && selected.indexOf(x.p) > -1);
      l.appendChild(c);
      var s = document.createElement('span'); s.textContent = x.p;
      l.appendChild(s);
      var b = document.createElement('span'); b.style.cssText = 'font-size:9.5px;color:' + (x.tls ? '#7ee2b8' : '#fcd34d') + ';font-weight:700';
      b.textContent = x.tls ? 'TLS' : 'P';
      l.appendChild(b);
      box.appendChild(l);
    });
    var sync = function () {
      var any = Array.prototype.some.call(box.querySelectorAll('input'), function (i) { return i.checked; });
      if (allId) $(allId).checked = !any;
    };
    box.addEventListener('change', sync);
    sync();
  }
  function portsFrom(cid, allId) {
    if ($(allId).checked) return [];
    var out = [];
    $(cid).querySelectorAll('input').forEach(function (i) { if (i.checked) out.push(+i.value); });
    return out;
  }

  /* ---------- \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 (\u06A9\u0634 \u0645\u062D\u0644\u06CC \u0628\u0631\u0627\u06CC \u0633\u0631\u0639\u062A + \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647) ---------- */
  function cacheUsers(j) {
    try { localStorage.setItem('sukot-users', JSON.stringify({ at: Date.now(), j: { users: j.users, tlsPorts: j.tlsPorts, plainPorts: j.plainPorts, totals: j.totals, operators: j.operators, fingerprints: j.fingerprints, host: j.host } })); } catch (e) {}
  }
  function applyUsers(j) {
    S.users = j.users || [];
    S.tlsPorts = j.tlsPorts || [];
    S.plainPorts = j.plainPorts || [];
    S.ops = j.operators || {};
    S.fps = j.fingerprints || {};
    if (j.host) S.host = j.host;
    fillFpSelects();
    renderStats(j.totals || {});
    renderUsers();
    renderTraffic();
  }
  function loadCachedUsers() {
    try {
      var c = JSON.parse(localStorage.getItem('sukot-users') || 'null');
      if (!c || !c.j || !c.j.users || Date.now() - c.at > 3600000) return;
      applyUsers(c.j);
    } catch (e) {}
  }
  function loadUsers() {
    api('GET', '/api/users', null, function (j, s) {
      if (s !== 200) return;
      cacheUsers(j);
      applyUsers(j);
    });
  }
  /* ---------- \u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS \u0648 \u0627\u067E\u0631\u0627\u062A\u0648\u0631: \u067E\u0631\u06A9\u0631\u062F\u0646 \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631\u0647\u0627 ---------- */
  function faFp(id) { return (S.fps[id] || PK_FPS[id] || {}).fa || id || 'chrome'; }
  function faOp(id) { return (S.ops[id] || PK_OPS[id] || {}).fa || ''; }
  function fillFpSelects() {
    ['nu-fp', 'ed-fp'].forEach(function (id) {
      var el = $(id); if (!el) return;
      var cur = el.value || 'chrome';
      var def = pkDef('fp');
      var ok = false;
      def.items.forEach(function (it) { if (it.v === cur) ok = true; });
      pkFill(el, 'fp', ok ? cur : 'chrome');
    });
    ['nu-op', 'ed-op'].forEach(function (id) {
      var el = $(id); if (!el) return;
      pkFill(el, 'op', el.value || '');
    });
  }
  /* ---------- \u0631\u06CC\u0646\u06AF \u0645\u0635\u0631\u0641 \u06A9\u0644 ---------- */
  function renderRing(t) {
    var c = $('ring-fg'), p = $('ring-pct');
    if (!c || !p) return;
    var tot = (t.up || 0) + (t.down || 0);
    var q = t.quotaSum || 0;
    var pct = q > 0 ? Math.min(100, Math.round(tot * 100 / q)) : 0;
    c.setAttribute('stroke-dashoffset', String(232.5 - 232.5 * pct / 100));
    p.textContent = q > 0 ? faN(pct) + '\u066A' : '\u221E';
  }
  /* ---------- \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u062A\u0627\u0632\u0647 ---------- */
  function renderRecent() {
    var box = $('dash-recent'); if (!box) return;
    var arr = S.users.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 4);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">\u0647\u0646\u0648\u0632 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0633\u0627\u062E\u062A\u0647 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A \u2014 \u0627\u0632 \u0628\u062E\u0634 \xAB\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631\xBB \u0634\u0631\u0648\u0639 \u06A9\u0646\u06CC\u062F</div>'; return; }
    box.innerHTML = arr.map(function (u) {
      var stt = statusOf(u);
      var opFa = (S.ops[u.operator] || {}).fa || '';
      return '<div class="rct"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><span class="rn">' + esc(u.name) + '</span>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="rv"><span class="stt ' + stt[0] + '">' + stt[1] + '</span>' + fmtB(u.total) + '</span></div>';
    }).join('');
  }
  function renderStats(t) {
    animNum($('st-users'), t.count || 0);
    animNum($('st-active'), t.active || 0);
    $('st-up').textContent = fmtB(t.up);
    $('st-down').textContent = fmtB(t.down);
    var tot = (t.up || 0) + (t.down || 0);
    $('st-total').textContent = fmtB(tot);
    $('st-quota').textContent = t.quotaSum ? fmtB(t.quotaSum) : '\u221E';
    $('st-off-sub').textContent = '\u063A\u06CC\u0631\u0641\u0639\u0627\u0644: ' + faN(t.disabled || 0) + ' \u2014 \u0645\u0646\u0642\u0636\u06CC: ' + faN(t.expired || 0);
    $('st-usage-sub').textContent = t.quotaSum ? ('\u0645\u0635\u0631\u0641 \u0627\u0632 \u0633\u0647\u0645\u06CC\u0647: ' + faN(Math.min(100, Math.round(tot * 100 / t.quotaSum))) + '\u066A') : '\u0622\u067E\u0644\u0648\u062F + \u062F\u0627\u0646\u0644\u0648\u062F';
    $('st-quota-sub').textContent = '\u0645\u0635\u0631\u0641\u200C\u0634\u062F\u0647 \u06A9\u0644: ' + fmtB(tot);
    var c = $('nav-users-count'); c.textContent = faN(t.count || 0); c.classList.remove('hide');
    var hu = $('hero-users');
    if (hu) hu.innerHTML = ic('users') + faN(t.count || 0) + ' \u06A9\u0627\u0631\u0628\u0631 \u2014 ' + faN(t.active || 0) + ' \u0641\u0639\u0627\u0644';
    renderRing(t);
    renderTop();
    renderSys(t);
    renderRecent();
  }
  function renderTop() {
    var box = $('dash-top');
    var arr = S.users.slice().sort(function (a, b) { return (b.total || 0) - (a.total || 0); }).slice(0, 5);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">\u0647\u0646\u0648\u0632 \u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A</div>'; return; }
    var mx = Math.max.apply(null, arr.map(function (u) { return u.total || 0; })) || 1;
    box.innerHTML = arr.map(function (u, i) {
      var w = Math.max(3, Math.round((u.total || 0) / mx * 100));
      return '<div class="tu"><div class="tu-h"><span class="tu-n"><span class="rk">' + faN(i + 1) + '</span>' + esc(u.name) + '</span><span class="tu-v">' + fmtB(u.total) + (u.quota ? ' <span class="mut">/ ' + faN(u.pct) + '\u066A</span>' : '') + '</span></div><div class="pb"><i class="' + barCls(u) + '" style="width:' + w + '%"></i></div></div>';
    }).join('');
  }
  function renderSys(t) {
    var kv = $('si-kv');
    if (kv) kv.innerHTML = (S.session && S.session.kvBound) ? '<span class="stt on">\u0645\u062A\u0635\u0644</span>' : '<span class="stt off">\u063A\u06CC\u0631\u0641\u0639\u0627\u0644</span>';
    var ho = (S.session && S.session.host) || '';
    var pi = ho.indexOf('://'); if (pi > -1) ho = ho.slice(pi + 3);
    var h = ho || location.host;
    var sh = $('si-host');
    if (sh) { sh.textContent = h; sh.onclick = function () { copy(h, '\u062F\u0627\u0645\u0646\u0647 \u06A9\u067E\u06CC \u0634\u062F'); }; }
    var hh = $('hero-host');
    if (hh) { var sp = hh.querySelector('span[dir=ltr]'); if (sp) sp.textContent = h; }
    var pr = $('si-proxy');
    if (pr) {
      var n = ((S.session && S.session.settings && S.session.settings.proxyips) || []).length;
      pr.textContent = faN(n) + ' \u0622\u06CC\u062A\u0645';
    }
  }
  function statusOf(u) {
    if (u.enabled === false) return ['off', '\u063A\u06CC\u0631\u0641\u0639\u0627\u0644'];
    if (u.expiry && Date.now() >= u.expiry) return ['exp', '\u0645\u0646\u0642\u0636\u06CC'];
    if (u.quota > 0 && u.total >= u.quota) return ['exp', '\u0627\u062A\u0645\u0627\u0645 \u062D\u062C\u0645'];
    return ['on', '\u0641\u0639\u0627\u0644'];
  }
  function barCls(u) {
    if (!u.quota) return 'inf';
    if (u.pct >= 100) return 'bad';
    if (u.pct >= 80) return 'warn';
    return '';
  }
  function renderUsers() {
    var tb = $('users-body'); tb.innerHTML = '';
    var f = S.filter.toLowerCase();
    S.users.filter(function (u) { return !f || (u.name + ' ' + (u.note || '') + ' ' + u.uuid).toLowerCase().indexOf(f) > -1; })
      .forEach(function (u) {
        var tr = document.createElement('tr');
        var stt = statusOf(u);
        var opFa = (S.ops[u.operator] || {}).fa || '';
        var fpFa = faFp(u.fp || 'chrome');
        var maxC = u.maxConn || 10;
        var conn = u.conns || 0;
        var portHtml = (u.ports && u.ports.length)
          ? u.ports.map(function (p) { var tls = S.tlsPorts.indexOf(p) > -1; return '<span class="badge ' + (tls ? 'tls' : 'p') + '">' + p + '</span>'; }).join('')
          : '<span class="mut">\u0647\u0645\u0647 \u067E\u0648\u0631\u062A\u200C\u0647\u0627</span>';
        tr.innerHTML =
          '<td><div style="display:flex;align-items:center;gap:9px"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><div style="min-width:0"><div class="uname">' + esc(u.name) + '</div><div class="uuuid" title="\u06A9\u0644\u06CC\u06A9=\u06A9\u067E\u06CC UUID" data-act="cpuuid">' + esc(u.uuid) + '</div>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="badge fp" title="\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS">' + ic('fp') + esc(fpFa) + '</span>' + (u.note ? '<div class="mut" style="font-size:11px">' + esc(u.note) + '</div>' : '') + '</div></div></td>' +
          '<td><span class="stt ' + stt[0] + '">' + stt[1] + '</span></td>' +
          '<td><span class="conns' + (conn > 0 ? ' on' : '') + '" title="\u0627\u0641\u0631\u0627\u062F \u0622\u0646\u0644\u0627\u06CC\u0646 (IP \u06CC\u06A9\u062A\u0627) \u2014 \u0633\u0642\u0641: ' + faN(maxC) + ' \u0646\u0641\u0631"><i></i>' + faN(conn) + ' / ' + faN(maxC) + '</span></td>' +
          '<td><div style="display:flex;align-items:center;gap:9px"><div class="pb" style="flex:1"><i class="' + barCls(u) + '" style="width:' + (u.quota ? u.pct : 100) + '%"></i></div><span style="font-size:11.5px;white-space:nowrap">' + fmtB(u.total) + (u.quota ? ' / ' + fmtB(u.quota) : ' / \u221E') + '</span></div></td>' +
          '<td><div style="font-size:11.5px">' + (u.expiry ? fmtDate(u.expiry) : '\u221E') + '</div><div class="mut" style="font-size:10.5px">' + fmtLeft(u.expiry) + '</div></td>' +
          '<td>' + (u.speed ? u.speed + ' Mb/s' : '\u221E') + '</td>' +
          '<td>' + portHtml + '</td>' +
          '<td><div class="row-acts">' +
            '<button class="btn icon" data-act="links" title="\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0648 QR">' + ic('qr') + '</button>' +
            '<button class="btn ghost icon" data-act="edit" title="\u0648\u06CC\u0631\u0627\u06CC\u0634">' + ic('edit') + '</button>' +
            '<button class="btn ghost icon" data-act="toggle" title="' + (u.enabled ? '\u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC' : '\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC') + '">' + ic(u.enabled ? 'pause' : 'play') + '</button>' +
            '<button class="btn ghost icon" data-act="reset" title="\u0635\u0641\u0631 \u06A9\u0631\u062F\u0646 \u062A\u0631\u0627\u0641\u06CC\u06A9">' + ic('reset') + '</button>' +
            '<button class="btn danger icon" data-act="del" title="\u062D\u0630\u0641">' + ic('trash') + '</button>' +
          '</div></td>';
        tr.querySelectorAll('[data-act]').forEach(function (el) {
          var act = el.getAttribute('data-act');
          if (act === 'cpuuid') { el.style.cursor = 'pointer'; el.onclick = function () { copy(u.uuid, 'UUID \u06A9\u067E\u06CC \u0634\u062F'); }; return; }
          el.onclick = function () { rowAction(act, u); };
        });
        tb.appendChild(tr);
      });
    if (!S.users.length) tb.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--mut2);padding:26px">\u0647\u0646\u0648\u0632 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0633\u0627\u062E\u062A\u0647 \u0646\u0634\u062F\u0647 \u2014 \u0627\u0632 \u0628\u062E\u0634 \xAB\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631\xBB \u0634\u0631\u0648\u0639 \u06A9\u0646\u06CC\u062F</td></tr>';
  }
  function rowAction(act, u) {
    if (act === 'links') openLinks(u.name);
    else if (act === 'edit') openEdit(u);
    else if (act === 'toggle') actUser(u.name, 'toggle', '\u0648\u0636\u0639\u06CC\u062A \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F');
    else if (act === 'reset') showConfirm('\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0627\u0631\u0628\u0631 \xAB' + u.name + '\xBB \u0635\u0641\u0631 \u0634\u0648\u062F\u061F', function () { actUser(u.name, 'reset', '\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0635\u0641\u0631 \u0634\u062F'); });
    else if (act === 'del') showConfirm('\u06A9\u0627\u0631\u0628\u0631 \xAB' + u.name + '\xBB \u0628\u0631\u0627\u06CC \u0647\u0645\u06CC\u0634\u0647 \u062D\u0630\u0641 \u0634\u0648\u062F\u061F', function () {
      api('DELETE', '/api/users/' + u.name, null, function (j, s) { if (s === 200) { toast('\u06A9\u0627\u0631\u0628\u0631 \u062D\u0630\u0641 \u0634\u062F'); loadUsers(); } else toast(j.error || '\u062E\u0637\u0627'); });
    });
  }
  function actUser(name, action, msg) {
    api('POST', '/api/users/' + name, { action: action }, function (j, s) { if (s === 200) { toast(msg || '\u0627\u0646\u062C\u0627\u0645 \u0634\u062F'); loadUsers(); } else toast(j.error || '\u062E\u0637\u0627'); });
  }
  $('user-search').addEventListener('input', function () { S.filter = this.value; renderUsers(); });
  $('u-refresh').onclick = loadUsers;
  $('t-refresh').onclick = loadUsers;
  $('q-refresh').onclick = loadUsers;
  $('u-add').onclick = function () { go('add'); };
  $('q-add').onclick = function () { go('add'); };
  $('q-users').onclick = function () { go('users'); };
  $('q-theme').onclick = function () { go('settings'); setTimeout(function () { var c = $('theme-card'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 90); };
  $('q-subcopy').onclick = function () {
    var st = (S.session && S.session.settings) || {};
    copy((S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || ''), '\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u062F\u06CC\u0631 \u06A9\u067E\u06CC \u0634\u062F');
  };

  /* ---------- \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 (\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0632\u0646\u062F\u0647 + \u062D\u0627\u0644\u062A \u0644\u0648\u062F\u06CC\u0646\u06AF + \u0631\u06CC\u0633\u062A \u0641\u0631\u0645) ---------- */
  function updateNuPreview() {
    var g = $('nu-preview-grid'); if (!g) return;
    var name = $('nu-name').value.trim();
    var op = $('nu-op') ? $('nu-op').value : '';
    var fp = $('nu-fp') ? $('nu-fp').value : 'chrome';
    var unitTxt = $('nu-unit') ? (pkLabel($('nu-unit')) || '\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A') : '\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A';
    var quota = $('nu-unlimited').checked ? '\u221E \u0646\u0627\u0645\u062D\u062F\u0648\u062F' : (($('nu-quota').value || '\u06F0') + ' ' + unitTxt);
    var exp;
    if ($('nu-noexpiry').checked) exp = '\u221E \u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0636\u0627';
    else {
      var d = +$('nu-days').value || 0, h = +$('nu-hours').value || 0, m = +$('nu-mins').value || 0;
      var parts = [];
      if (d) parts.push(faN(d) + ' \u0631\u0648\u0632');
      if (h) parts.push(faN(h) + ' \u0633\u0627\u0639\u062A');
      if (m && !d) parts.push(faN(m) + ' \u062F\u0642\u06CC\u0642\u0647');
      exp = parts.length ? parts.join(' \u0648 ') : '\u2014';
    }
    var ports = $('nu-allports').checked ? '\u0647\u0645\u0647 \u067E\u0648\u0631\u062A\u200C\u0647\u0627' : faN(portsFrom('nu-ports', 'nu-allports').length) + ' \u067E\u0648\u0631\u062A';
    var speed = $('nu-nospeed').checked ? '\u221E' : (faN(+$('nu-speed').value || 0) + ' Mb/s');
    var maxC = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));
    var items = [['\u0646\u0627\u0645', name ? esc(name) : '\u2014'], ['\u0627\u067E\u0631\u0627\u062A\u0648\u0631', op ? esc(faOp(op)) : '\u067E\u06CC\u0634\u200C\u0641\u0631\u0636'], ['\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A', esc(faFp(fp))], ['\u062D\u062C\u0645', esc(quota)], ['\u0627\u0639\u062A\u0628\u0627\u0631', esc(exp)], ['\u067E\u0648\u0631\u062A\u200C\u0647\u0627', esc(ports)], ['\u0633\u0631\u0639\u062A', esc(speed)], ['\u062A\u0639\u062F\u0627\u062F \u0627\u0641\u0631\u0627\u062F', faN(maxC) + ' \u0646\u0641\u0631']];
    g.innerHTML = items.map(function (it) { return '<span class="nvp"><span class="n1">' + it[0] + '</span><span class="n2">' + it[1] + '</span></span>'; }).join('');
  }
  ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-maxconn'].forEach(function (id) {
    var el = $(id); if (el) el.addEventListener('input', updateNuPreview);
  });
  ['nu-unlimited', 'nu-noexpiry', 'nu-nospeed', 'nu-allports'].forEach(function (id) {
    var el = $(id); if (el) el.addEventListener('change', updateNuPreview);
  });
  var nuPortsBox = $('nu-ports');
  if (nuPortsBox) nuPortsBox.addEventListener('change', updateNuPreview);
  /* ---------- \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631\u0647\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC ---------- */
  pkInit($('nu-op'), 'op', '\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u2014 \u0628\u062F\u0648\u0646 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062E\u0627\u0635', updateNuPreview);
  pkInit($('nu-fp'), 'fp', '\u06A9\u0631\u0648\u0645 (Chrome)', updateNuPreview);
  pkInit($('nu-unit'), 'unit', '\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A', updateNuPreview);
  pkInit($('ed-op'), 'op', '\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u2014 \u0628\u062F\u0648\u0646 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062E\u0627\u0635', null);
  pkInit($('ed-fp'), 'fp', '\u06A9\u0631\u0648\u0645 (Chrome)', null);
  pkInit($('ed-unit'), 'unit', '\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A', null);
  pkFill($('nu-op'), 'op', '');
  pkFill($('nu-fp'), 'fp', 'chrome');
  pkFill($('nu-unit'), 'unit', '1073741824');
  pkFill($('ed-op'), 'op', '');
  pkFill($('ed-fp'), 'fp', 'chrome');
  pkFill($('ed-unit'), 'unit', '1073741824');
  updateNuPreview();
  $('nu-allports').addEventListener('change', function () { if (this.checked) $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  $('nu-nospeed').addEventListener('change', function () { $('nu-speed').disabled = this.checked; if (this.checked) $('nu-speed').value = ''; });
  $('nu-unlimited').addEventListener('change', function () { $('nu-quota').disabled = this.checked; if (this.checked) $('nu-quota').value = ''; });
  $('nu-noexpiry').addEventListener('change', function () {
    var off = this.checked;
    ['nu-days', 'nu-hours', 'nu-mins'].forEach(function (id) { var el = $(id); el.disabled = off; if (off) el.value = ''; });
  });
  function resetNuForm() {
    ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed'].forEach(function (id) { var el = $(id); if (el) { el.value = ''; el.disabled = false; } });
    if ($('nu-maxconn')) $('nu-maxconn').value = 5;
    $('nu-unlimited').checked = false;
    $('nu-noexpiry').checked = false;
    $('nu-nospeed').checked = true; $('nu-speed').disabled = true;
    $('nu-allports').checked = true;
    $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; });
    if ($('nu-op')) pkSet($('nu-op'), '');
    if ($('nu-fp')) pkSet($('nu-fp'), 'chrome');
    if ($('nu-unit')) pkSet($('nu-unit'), '1073741824');
    $('nu-err').textContent = '';
    updateNuPreview();
  }
  $('btn-nu-reset').onclick = resetNuForm;
  var nuBusy = false;
  $('btn-nu-create').onclick = function () {
    if (nuBusy) return;
    $('nu-err').textContent = '';
    var name = $('nu-name').value.trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(name)) { $('nu-err').textContent = '\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A (\u06F2 \u062A\u0627 \u06F2\u06F4 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0644\u0627\u062A\u06CC\u0646)'; return; }
    var quota = $('nu-unlimited').checked ? 0 : Math.round((+$('nu-quota').value || 0) * (+$('nu-unit').value));
    if (!$('nu-unlimited').checked && quota <= 0) { $('nu-err').textContent = '\u062D\u062C\u0645 \u0631\u0627 \u062A\u0639\u06CC\u06CC\u0646 \u06A9\u0646\u06CC\u062F \u06CC\u0627 \xAB\u062D\u062C\u0645 \u0646\u0627\u0645\u062D\u062F\u0648\u062F\xBB \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F'; return; }
    var expiry = 0;
    if (!$('nu-noexpiry').checked) {
      var mins = (+$('nu-days').value || 0) * 1440 + (+$('nu-hours').value || 0) * 60 + (+$('nu-mins').value || 0);
      if (mins <= 0) { $('nu-err').textContent = '\u0645\u062F\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0631\u0627 \u062A\u0639\u06CC\u06CC\u0646 \u06A9\u0646\u06CC\u062F \u06CC\u0627 \xAB\u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0636\u0627\xBB \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F'; return; }
      expiry = Date.now() + mins * 60000;
    }
    var speed = $('nu-nospeed').checked ? 0 : (+$('nu-speed').value || 0);
    var maxConn = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));
    var operator = $('nu-op') ? $('nu-op').value : '';
    var fpSel = $('nu-fp');
    var fp = fpSel ? fpSel.value : 'chrome';
    var body = { name: name, quota: quota, expiry: expiry, speed: speed, maxConn: maxConn, ports: portsFrom('nu-ports', 'nu-allports'), note: $('nu-note').value.trim(), operator: operator, fp: fp };
    var btn = $('btn-nu-create');
    nuBusy = true;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '<span>\u062F\u0631 \u062D\u0627\u0644 \u0633\u0627\u062E\u062A\u2026</span>';
    api('POST', '/api/users', body, function (j, s) {
      nuBusy = false;
      btn.disabled = false;
      btn.innerHTML = ic('plus') + '<span>\u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631</span>';
      if (s === 200) {
        toast('\u06A9\u0627\u0631\u0628\u0631 \xAB' + name + '\xBB \u0633\u0627\u062E\u062A\u0647 \u0634\u062F');
        resetNuForm();
        loadUsers();
        go('users');
        openLinks(name);
      } else $('nu-err').textContent = j.error || '\u062E\u0637\u0627 \u062F\u0631 \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631';
    });
  };

  /* ---------- \u0648\u06CC\u0631\u0627\u06CC\u0634 ---------- */
  function openEdit(u) {
    S.editName = u.name;
    $('ed-name').textContent = u.name;
    $('ed-err').textContent = '';
    $('ed-unlimited').checked = !u.quota;
    $('ed-quota').disabled = !u.quota;
    $('ed-quota').value = u.quota ? +(u.quota / 1073741824).toFixed(3) : '';
    pkSet($('ed-unit'), '1073741824');
    $('ed-noexpiry').checked = !u.expiry;
    if (u.expiry) {
      var ms = Math.max(0, u.expiry - Date.now());
      var m = Math.round(ms / 60000);
      $('ed-days').value = Math.floor(m / 1440);
      $('ed-hours').value = Math.floor((m % 1440) / 60);
      $('ed-mins').value = m % 60;
    } else { $('ed-days').value = ''; $('ed-hours').value = ''; $('ed-mins').value = ''; }
    $('ed-nospeed').checked = !u.speed;
    $('ed-speed').value = u.speed || '';
    $('ed-maxconn').value = u.maxConn || 10;
    $('ed-enabled').checked = u.enabled !== false;
    $('ed-note').value = u.note || '';
    if ($('ed-op')) pkSet($('ed-op'), u.operator || '');
    if ($('ed-fp')) pkSet($('ed-fp'), u.fp || 'chrome');
    portsGrid('ed-ports', u.ports, 'ed-allports');
    $('ed-allports').checked = !(u.ports && u.ports.length);
    $('m-edit').classList.remove('hide');
  }
  $('ed-allports').addEventListener('change', function () { if (this.checked) $('ed-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  $('ed-close').onclick = function () { $('m-edit').classList.add('hide'); };
  $('btn-ed-save').onclick = function () {
    $('ed-err').textContent = '';
    var quota = $('ed-unlimited').checked ? 0 : Math.round((+$('ed-quota').value || 0) * (+$('ed-unit').value));
    var expiry = 0;
    if (!$('ed-noexpiry').checked) {
      var mins = (+$('ed-days').value || 0) * 1440 + (+$('ed-hours').value || 0) * 60 + (+$('ed-mins').value || 0);
      expiry = Date.now() + mins * 60000;
    }
    var body = {
      quota: quota, expiry: expiry,
      speed: $('ed-nospeed').checked ? 0 : (+$('ed-speed').value || 0),
      maxConn: Math.max(1, Math.min(50, +$('ed-maxconn').value || 10)),
      ports: $('ed-allports').checked ? [] : portsFrom('ed-ports', 'ed-allports'),
      enabled: $('ed-enabled').checked,
      note: $('ed-note').value.trim(),
      operator: $('ed-op') ? $('ed-op').value : undefined,
      fp: $('ed-fp') ? $('ed-fp').value : 'chrome'
    };
    api('PUT', '/api/users/' + S.editName, body, function (j, s) {
      if (s === 200) { toast('\u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F'); $('m-edit').classList.add('hide'); loadUsers(); }
      else $('ed-err').textContent = j.error || '\u062E\u0637\u0627';
    });
  };

  /* ---------- \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0648 QR ---------- */
  function showQrIn(uri) {
    var q = $('ml-qr'); q.classList.remove('hide'); q.innerHTML = '';
    try {
      var qr = qrcode(0, 'M'); qr.addData(uri); qr.make();
      q.innerHTML = qr.createSvgTag(4, 2);
    } catch (e) { q.textContent = 'QR error'; }
  }
  function openLinks(name) {
    api('GET', '/api/userlinks?name=' + encodeURIComponent(name), null, function (j, s) {
      if (s !== 200) { toast(j.error || '\u062E\u0637\u0627'); return; }
      $('ml-title').textContent = j.name;
      $('ml-sub').textContent = j.subUrl;
      $('ml-uuid').textContent = j.uuid || '';
      $('ml-web').href = j.webUrl;
      $('cp-uuid').onclick = function () { copy(j.uuid, 'UUID \u06A9\u067E\u06CC \u0634\u062F'); };
      $('ml-subqr').onclick = function () { showQrIn(j.subUrl); };
      var list = $('ml-list'); list.innerHTML = '';
      $('ml-qr').classList.add('hide');
      j.links.forEach(function (l) {
        var d = document.createElement('div'); d.className = 'linkbox';
        var c = document.createElement('code'); c.textContent = l.uri;
        var b1 = document.createElement('span'); b1.className = 'cp'; b1.innerHTML = ic('qr') + 'QR';
        b1.onclick = function () { showQrIn(l.uri); };
        var b2 = document.createElement('span'); b2.className = 'cp'; b2.innerHTML = ic('copy') + '\u06A9\u067E\u06CC';
        b2.onclick = function () { copy(l.uri, '\u0644\u06CC\u0646\u06A9 \u06A9\u067E\u06CC \u0634\u062F'); };
        d.appendChild(c); d.appendChild(b1); d.appendChild(b2);
        list.appendChild(d);
      });
      $('cp-sub').onclick = function () { copy(j.subUrl, '\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u067E\u06CC \u0634\u062F'); };
      $('ml-copyall').onclick = function () { copy(j.links.map(function (x) { return x.uri; }).join('\\n'), '\u0647\u0645\u0647 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u06A9\u067E\u06CC \u0634\u062F'); };
      $('m-links').classList.remove('hide');
    });
  }
  $('ml-close').onclick = function () { $('m-links').classList.add('hide'); };

  /* ---------- \u062A\u0631\u0627\u0641\u06CC\u06A9 ---------- */
  function renderTraffic() {
    var tb = $('traffic-body'); tb.innerHTML = '';
    var tU = 0, tD = 0;
    S.users.forEach(function (u) {
      tU += u.up; tD += u.down;
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><span class="uname">' + esc(u.name) + '</span></td>' +
        '<td style="color:#7ee2b8">' + fmtB(u.up) + '</td>' +
        '<td style="color:#7db4ff">' + fmtB(u.down) + '</td>' +
        '<td style="font-weight:700">' + fmtB(u.total) + '</td>' +
        '<td>' + (u.quota ? fmtB(u.quota) + ' (' + faN(u.pct) + '\u066A)' : '\u221E') + '</td>' +
        '<td><button class="btn ghost sm" data-nm="' + esc(u.name) + '">' + ic('reset') + '\u0635\u0641\u0631 \u06A9\u0631\u062F\u0646</button></td>';
      tr.querySelector('button').onclick = function () { showConfirm('\u062A\u0631\u0627\u0641\u06CC\u06A9 \xAB' + u.name + '\xBB \u0635\u0641\u0631 \u0634\u0648\u062F\u061F', function () { actUser(u.name, 'reset', '\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0635\u0641\u0631 \u0634\u062F'); }); };
      tb.appendChild(tr);
    });
    $('tr-total-up').textContent = fmtB(tU);
    $('tr-total-down').textContent = fmtB(tD);
    $('tr-total-all').textContent = fmtB(tU + tD);
    if (!S.users.length) tb.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--mut2);padding:26px">\u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u0646\u06CC\u0633\u062A</td></tr>';
  }

  /* ---------- \u062A\u0646\u0638\u06CC\u0645\u0627\u062A (\u0646\u0645\u0627\u06CC\u0634\u06CC \u2014 \u0641\u0642\u0637 \u0631\u0645\u0632 \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631) ---------- */
  function fillBadges(cid, arr, tls) {
    var b = $(cid); if (!b) return;
    b.innerHTML = '';
    (arr || []).forEach(function (p) {
      var s = document.createElement('span');
      s.className = 'badge ' + (tls ? 'tls' : 'p');
      s.textContent = p;
      b.appendChild(s);
    });
    if (!(arr || []).length) b.innerHTML = '<span class="mut">\u2014</span>';
  }
  function listEditor(cid, inputId, addBtnId, saveBtnId, msgId, key) {
    var arr = [];
    var saveTimer = null;
    function render() {
      var b = $(cid); if (!b) return;
      b.innerHTML = '';
      if (!arr.length) { b.innerHTML = '<span class="mut">\u2014 \u062E\u0627\u0644\u06CC \u2014 \u0627\u0632 \u0641\u0631\u0645 \u067E\u0627\u06CC\u06CC\u0646 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F \u2014</span>'; return; }
      arr.forEach(function (x, i) {
        var s = document.createElement('span');
        s.className = 'roitem'; s.dir = 'ltr';
        /* \u0641\u0644\u06AF \u06A9\u0634\u0648\u0631 \u06A9\u0646\u0627\u0631 \u0647\u0627\u0633\u062A (\u0648\u0642\u062A\u06CC geo \u0633\u0631\u0648\u0631 \u0622\u0645\u062F\u0647 \u0628\u0627\u0634\u062F) */
        var gg = key === 'proxyips' ? (GEO[String(x).toLowerCase()] || null) : null;
        if (gg && gg.flag) { var fl = document.createElement('i'); fl.className = 'rpfl'; fl.title = gg.fa || gg.cc; fl.textContent = gg.flag; fl.style.fontStyle = 'normal'; fl.style.marginInlineEnd = '4px'; s.appendChild(fl); }
        var tx = document.createElement('span'); tx.textContent = x; s.appendChild(tx);
        var rm = document.createElement('span');
        rm.textContent = ' \xD7'; rm.style.cursor = 'pointer'; rm.style.fontWeight = '700'; rm.style.marginInlineStart = '6px'; rm.style.color = '#e5484d';
        rm.onclick = function () { arr.splice(i, 1); render(); scheduleSave(); };
        s.appendChild(rm);
        b.appendChild(s);
      });
    }
    function scheduleSave() {
      /* \u0630\u062E\u06CC\u0631\u0647 \u062E\u0648\u062F\u06A9\u0627\u0631: \u0628\u0627 \u062D\u0630\u0641/\u0627\u0641\u0632\u0648\u062F\u0646\u060C \u06F7\u06F0\u06F0ms \u0628\u0639\u062F \u062E\u0648\u062F\u06A9\u0627\u0631 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u062A\u0627 \u0628\u0627 \u062E\u0631\u0648\u062C \u0627\u0632 \u067E\u0646\u0644 \u0686\u06CC\u0632\u06CC \u06AF\u0645 \u0646\u0634\u0648\u062F */
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { doSave(true); }, 700);
    }
    function applySaved(list) {
      if (S.session && S.session.settings) S.session.settings[key] = list;
      renderRepo();
    }
    function doSave(quiet) {
      $(saveBtnId).disabled = true;
      var body = {}; body[key] = arr;
      api('POST', '/api/settings', body, function (j, s) {
        $(saveBtnId).disabled = false;
        if (s === 200) {
          applySaved(j[key] || arr);
          $(msgId).textContent = quiet ? '\u0630\u062E\u06CC\u0631\u0647 \u062E\u0648\u062F\u06A9\u0627\u0631 \u2713' : '\u0630\u062E\u06CC\u0631\u0647 \u0634\u062F \u2713';
          if (!quiet) toast(key === 'proxyips' ? '\u067E\u0631\u0648\u06A9\u0633\u06CC\u200C\u0647\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F' : '\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F');
          setTimeout(function () { $(msgId).textContent = ''; }, 2500);
        } else {
          $(msgId).textContent = (j && j.error) || '\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647';
          if (quiet) toast((j && j.error) || '\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647 \u062E\u0648\u062F\u06A9\u0627\u0631');
        }
      });
    }
    $(addBtnId).onclick = function () {
      var v = ($(inputId).value || '').trim();
      if (!v) return;
      if (arr.indexOf(v) >= 0) { $(inputId).value = ''; return; }
      if (arr.length >= 30) { $(msgId).textContent = '\u062D\u062F\u0627\u06A9\u062B\u0631 \u06F3\u06F0 \u0645\u0648\u0631\u062F'; return; }
      arr.push(v); $(inputId).value = ''; render(); $(msgId).textContent = ''; scheduleSave();
    };
    $(inputId).onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $(addBtnId).onclick(); } };
    $(saveBtnId).onclick = function () { clearTimeout(saveTimer); doSave(false); };
    return { set: function (a) { arr = (a || []).slice(); render(); } };
  }
  var edProxy = listEditor('ed-proxyips', 'add-proxyip', 'btn-add-proxyip', 'btn-save-proxyips', 'savep-msg', 'proxyips');
  var edAddr = listEditor('ed-addresses', 'add-address', 'btn-add-address', 'btn-save-addresses', 'savea-msg', 'addresses');
  function fillSettings() {
    var st = (S.session && S.session.settings) || {};
    buildThemeGrid();
    fillBadges('ro-tlsports', st.tlsPorts, true);
    fillBadges('ro-plainports', st.plainPorts, false);
    edProxy.set(st.proxyips);
    edAddr.set(st.addresses);
    renderRepo();
    var tg = st.telegram || (S.session && S.session.telegram) || '#';
    $('ro-telegram').href = tg;
    $('ro-telegram').textContent = tg;
    $('set-suburl').textContent = (S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || '');
    fetchGeo();
  }
  $('btn-set-pass').onclick = function () {
    $('set-err').textContent = '';
    var v = $('set-newpass').value;
    if (!v || v.length < 5) { $('set-err').textContent = '\u0631\u0645\u0632 \u062D\u062F\u0627\u0642\u0644 \u06F5 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F'; return; }
    api('POST', '/api/settings', { pass: v }, function (j, s) {
      if (s === 200) { toast('\u0631\u0645\u0632 \u067E\u0646\u0644 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F'); $('set-newpass').value = ''; }
      else $('set-err').textContent = j.error || '\u062E\u0637\u0627';
    });
  };
  $('btn-test').onclick = function () {
    $('test-result').textContent = '\u2026';
    api('POST', '/api/proxytest', { proxyip: $('set-testip').value }, function (j) {
      $('test-result').textContent = j.ok ? '\u0648\u0635\u0644 \u0634\u062F (' + j.ms + ' \u0645\u06CC\u0644\u06CC\u200C\u062B\u0627\u0646\u06CC\u0647)' : '\u0646\u0627\u0645\u0648\u0641\u0642: ' + (j.err || '');
    });
  };
  /* ---------- \u0645\u062E\u0632\u0646 \u0622\u06CC\u200C\u067E\u06CC: \u062A\u0633\u062A \u0647\u0645\u0647 + \u0627\u0641\u0632\u0648\u062F\u0646 \u0647\u0645\u0647 ---------- */
  $('btn-repo-testall').onclick = function () {
    var btn = this;
    var items = Array.prototype.slice.call(($('proxyrepo') || {}).querySelectorAll ? $('proxyrepo').querySelectorAll('.rpit') : []);
    if (!items.length) return;
    btn.disabled = true;
    $('repo-msg').textContent = '\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A\u2026';
    var i = 0;
    (function next() {
      if (i >= items.length) { $('repo-msg').textContent = '\u062A\u0633\u062A \u0647\u0645\u0647 \u0627\u0646\u062C\u0627\u0645 \u0634\u062F \u2014 \u0632\u0645\u0627\u0646\u200C\u0647\u0627 \u0632\u06CC\u0631 \u0647\u0631 \u0622\u06CC\u200C\u067E\u06CC \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0634\u062F'; btn.disabled = false; return; }
      var it = items[i++];
      var host = it.querySelector('.rpt b').textContent;
      var sp = it.querySelector('.rpt span');
      it.classList.add('testing');
      api('POST', '/api/proxytest', { proxyip: host }, function (j) {
        it.classList.remove('testing');
        sp.textContent = j && j.ok ? '\u0648\u0635\u0644 \u0634\u062F \u2014 ' + faN(j.ms || 0) + ' ms' : '\u0642\u0637\u0639 \u06CC\u0627 \u0646\u0627\u0645\u0648\u0641\u0642';
        next();
      });
    })();
  };
  $('btn-repo-addall').onclick = function () {
    var list = curProxyList().slice();
    IPREPO.forEach(function (r) { if (list.indexOf(r.h) < 0 && list.length < 30) list.push(r.h); });
    saveProxyList(list, '\u0647\u0645\u0647 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u0645\u062E\u0632\u0646 \u0627\u0636\u0627\u0641\u0647 \u0648 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F');
  };
  $('cp-suball').onclick = function () { copy($('set-suburl').textContent, '\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u062F\u06CC\u0631 \u06A9\u067E\u06CC \u0634\u062F'); };

  /* ---------- \u062A\u0623\u06CC\u06CC\u062F ---------- */
  function showConfirm(text, cb) { $('mc-text').textContent = text; S.confirmCb = cb; $('m-confirm').classList.remove('hide'); }
  $('mc-yes').onclick = function () { $('m-confirm').classList.add('hide'); if (S.confirmCb) S.confirmCb(); };
  $('mc-no').onclick = function () { $('m-confirm').classList.add('hide'); };
  ['m-links', 'm-edit', 'm-confirm'].forEach(function (id) {
    $(id).addEventListener('click', function (e) { if (e.target === this && id !== 'm-links') this.classList.add('hide'); });
  });

  /* ---------- \u0628\u062E\u0634 \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 ---------- */
  var tgAvoid = '';
  var tgHist = [];
  function tgMsChip(ms) {
    var cls = ms < 150 ? 'g' : (ms < 300 ? 'm' : 'b');
    var lbl = ms < 150 ? '\u0639\u0627\u0644\u06CC' : (ms < 300 ? '\u062E\u0648\u0628' : '\u0645\u062A\u0648\u0633\u0637');
    return '<span class="tg-ms ' + cls + '" title="\u067E\u06CC\u0646\u06AF \u0648\u0627\u0642\u0639\u06CC \u0627\u0632 \u0633\u0631\u0648\u0631 \u067E\u0646\u0644 (\u06A9\u0644\u0627\u062F\u0641\u0644\u0631) \u062A\u0627 \u0627\u06CC\u0646 \u067E\u0631\u0648\u06A9\u0633\u06CC">' + faN(ms < 0 ? 0 : ms) + ' ms \u2014 ' + lbl + '</span>';
  }
  function renderTgBest(j) {
    var box = $('tg-result');
    if (!box) return;
    var p = j.best;
    var lk = j.links || {};
    if (!p) { box.style.display = 'none'; return; }
    box.style.display = '';
    box.innerHTML =
      '<div class="tg-host"><b>' + esc(p.server) + ':' + p.port + '</b>' + tgMsChip(p.ms || -1) +
      (p.confirmed ? '<span class="tg-ok">\u2713 \u067E\u0627\u0633\u062E \u067E\u0631\u0648\u062A\u06A9\u0644 \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F</span>' : '<span class="tg-ms m">TCP \u0632\u0646\u062F\u0647</span>') + '</div>' +
      '<div class="tg-links">' +
      '<div class="linkbox"><code dir="ltr" style="font-size:11px">' + esc(lk.web || '') + '</code><span class="cp" data-cp="' + esc(lk.web || '') + '">' + ic('copy') + '\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9</span></div>' +
      '<div class="linkbox"><code dir="ltr" style="font-size:11px">' + esc(lk.tg || '') + '</code><span class="cp" data-cp="' + esc(lk.tg || '') + '">' + ic('copy') + '\u06A9\u067E\u06CC tg://</span></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' +
      '<a class="btn sm" href="' + esc(lk.web || '#') + '" target="_blank">' + ic('plane') + '\u0627\u062A\u0635\u0627\u0644 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a>' +
      '<span class="cp btn ghost sm" id="tg-qrbtn">' + ic('qr') + 'QR \u0644\u06CC\u0646\u06A9</span>' +
      '</div><div class="qrwrap hide" id="tg-qrbox" style="margin-top:10px"></div>';
    box.querySelectorAll('[data-cp]').forEach(function (b) {
      b.onclick = function () { copy(b.getAttribute('data-cp'), '\u0644\u06CC\u0646\u06A9 \u067E\u0631\u0648\u06A9\u0633\u06CC \u06A9\u067E\u06CC \u0634\u062F'); };
    });
    var qb = box.querySelector('#tg-qrbtn');
    if (qb) qb.onclick = function () {
      var q = box.querySelector('#tg-qrbox');
      q.classList.toggle('hide');
      if (!q.classList.contains('hide') && !q.innerHTML) {
        try { var qr = qrcode(0, 'M'); qr.addData(lk.web || ''); qr.make(); q.innerHTML = qr.createSvgTag(4, 2); } catch (e) { q.textContent = 'QR error'; }
      }
    };
    tgAvoid = p.server + ':' + p.port;
    tgHist.unshift(p.server + ':' + p.port);
    tgHist = tgHist.slice(0, 5);
    var h = $('tg-hist');
    if (h) h.innerHTML = tgHist.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
  }
  var tgBusy = false;
  function tgGen() {
    if (tgBusy) return;
    tgBusy = true;
    var btn = $('btn-tg-gen');
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '<span>\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A \u0633\u0631\u0648\u0631\u0647\u0627\u2026</span>';
    api('POST', '/api/mtproto', { avoid: tgAvoid, count: 6 }, function (j, s) {
      tgBusy = false;
      btn.disabled = false;
      btn.innerHTML = ic('plane') + '<span>\u{1F504} \u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u062A\u0644\u06AF\u0631\u0627\u0645</span>';
      if (s === 200 && j.best) { renderTgBest(j); toast('\u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u0633\u0627\u062E\u062A\u0647 \u0634\u062F \u2014 ' + (j.best.ms || '\u061F') + 'ms'); }
      else toast((j && j.error) || '\u0633\u0631\u0648\u0631\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F');
    });
  }
  if ($('btn-tg-gen')) $('btn-tg-gen').onclick = tgGen;
  if ($('btn-tg-testall')) $('btn-tg-testall').onclick = function () {
    var btn = this;
    btn.disabled = true;
    $('tg-test-msg').textContent = '\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A\u2026';
    api('POST', '/api/mtproto', { count: 8, avoid: '' }, function (j, s) {
      btn.disabled = false;
      if (s !== 200 || !j.tested) { $('tg-test-msg').textContent = (j && j.error) || '\u062E\u0637\u0627'; return; }
      $('tg-test-msg').textContent = '\u0627\u0646\u062C\u0627\u0645 \u0634\u062F \u2014 ' + faN(j.tested.filter(function (x) { return x.ok; }).length) + ' \u0627\u0632 ' + faN(j.tested.length) + ' \u0633\u0631\u0648\u0631 \u0632\u0646\u062F\u0647';
      $('tg-test-list').innerHTML = '<div class="tblwrap"><table><thead><tr><th>\u0633\u0631\u0648\u0631</th><th>\u067E\u0648\u0631\u062A</th><th>\u067E\u06CC\u0646\u06AF</th><th>\u0648\u0636\u0639\u06CC\u062A</th><th></th></tr></thead><tbody>' +
        j.tested.map(function (x) {
          return '<tr><td style="font-family:ui-monospace,monospace;direction:ltr;font-size:11.5px">' + esc(x.server) + '</td><td dir="ltr">' + x.port + '</td><td>' + tgMsChip(x.ms) + '</td><td><span class="stt ' + (x.ok ? 'on' : 'off') + '">' + (x.ok ? '\u0632\u0646\u062F\u0647' : '\u0628\u06CC\u200C\u067E\u0627\u0633\u062E') + '</span></td><td>' + (x.ok ? '<button class="btn ghost sm" data-srv="' + esc(x.server) + ':' + x.port + '">\u0633\u0627\u062E\u062A \u0644\u06CC\u0646\u06A9</button>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      $('tg-test-list').querySelectorAll('[data-srv]').forEach(function (b) {
        b.onclick = function () {
          var key = b.getAttribute('data-srv');
          var found = j.tested.filter(function (x) { return x.server + ':' + x.port === key; })[0];
          if (!found) return;
          renderTgBest({ best: found, links: { tg: 'tg://proxy?server=' + encodeURIComponent(found.server) + '&port=' + found.port + '&secret=' + encodeURIComponent(found.secret), web: 'https://t.me/proxy?server=' + encodeURIComponent(found.server) + '&port=' + found.port + '&secret=' + encodeURIComponent(found.secret) } });
          toast('\u0644\u06CC\u0646\u06A9 \u0647\u0645\u06CC\u0646 \u0633\u0631\u0648\u0631 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F');
        };
      });
    });
  };

  /* ---------- \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 ---------- */
  function renderBot(j) {
    var badge = $('tgbot-badge');
    if (!badge) return;
    var conn = !!(j && j.connected);
    badge.className = 'stt-b ' + (conn ? 'on' : 'off');
    badge.textContent = conn ? '\u0648\u0635\u0644' : '\u0642\u0637\u0639';
    $('tgb-state').textContent = conn ? '\u0648\u0635\u0644 \u0627\u0633\u062A' : '\u0645\u062A\u0635\u0644 \u0646\u06CC\u0633\u062A';
    $('tgb-user').textContent = (j && j.bot && j.bot.username) ? '@' + j.bot.username : '\u2014';
    $('tgb-admin').textContent = (j && j.admin) ? String(j.admin) : '\u2014';
    $('tgb-hook').textContent = (j && j.webhook) ? '\u0641\u0639\u0627\u0644 \u2713' : '\u2014';
  }
  function loadBot() {
    api('GET', '/api/tgbot', null, function (j, s) { if (s === 200) renderBot(j); });
  }
  if ($('tgbot-eye')) bindEye('tgbot-eye', 'tgbot-token');
  /* \u067E\u0627\u06A9\u200C\u0633\u0627\u0632\u06CC \u062A\u0648\u06A9\u0646 \u062F\u0631 \u0633\u0645\u062A \u06A9\u0644\u0627\u06CC\u0646\u062A (\u0647\u0645\u0627\u0647\u0646\u06AF \u0628\u0627 \u0633\u0631\u0648\u0631): \u0627\u0631\u0642\u0627\u0645 \u0641\u0627\u0631\u0633\u06CC/\u0639\u0631\u0628\u06CC \u2192 \u0644\u0627\u062A\u06CC\u0646\u060C \u062D\u0630\u0641 \u0646\u0648\u06CC\u0633\u0647\u200C\u0647\u0627\u06CC \u0645\u062E\u0641\u06CC \u0648 \u0641\u0627\u0635\u0644\u0647\u200C\u0647\u0627 */
  function normBotTokenClient(v) {
    var s = String(v == null ? '' : v);
    s = s.replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u206F\\uFEFF\\u00AD]/g, '');
    s = s.replace(/[\\u06F0-\\u06F9]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48); });
    s = s.replace(/[\\u0660-\\u0669]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48); });
    s = s.replace(/\\uFF1A/g, ':');
    return s.replace(/[\\s\\u00A0\\u2007\\u202F]+/g, '');
  }
  if ($('btn-tgbot-connect')) $('btn-tgbot-connect').onclick = function () {
    $('tgbot-err').textContent = '';
    var tok = normBotTokenClient($('tgbot-token').value);
    if (!tok) { $('tgbot-err').textContent = '\u062A\u0648\u06A9\u0646 \u0631\u0628\u0627\u062A \u0631\u0627 \u0627\u0632 @BotFather \u0628\u06AF\u06CC\u0631\u06CC\u062F \u0648 \u0627\u06CC\u0646\u062C\u0627 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F'; return; }
    var btn = this;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '\u062F\u0631 \u062D\u0627\u0644 \u0627\u062A\u0635\u0627\u0644\u2026';
    api('POST', '/api/tgbot', { token: tok }, function (j, s) {
      btn.disabled = false;
      btn.innerHTML = ic('zap') + '\u0627\u062A\u0635\u0627\u0644 \u0631\u0628\u0627\u062A';
      if (s === 200) { $('tgbot-token').value = ''; toast('\u0631\u0628\u0627\u062A \u0648\u0635\u0644 \u0634\u062F \u2014 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645 /start \u0628\u0632\u0646\u06CC\u062F'); renderBot(j); }
      else $('tgbot-err').textContent = (j && j.error) || '\u062E\u0637\u0627 \u062F\u0631 \u0627\u062A\u0635\u0627\u0644';
    });
  };
  if ($('btn-tgbot-disconnect')) $('btn-tgbot-disconnect').onclick = function () {
    api('POST', '/api/tgbot', { action: 'disconnect' }, function (j, s) {
      if (s === 200) { toast('\u0631\u0628\u0627\u062A \u0642\u0637\u0639 \u0634\u062F'); renderBot({ connected: false }); }
    });
  };
  if ($('btn-tgbot-resetadmin')) $('btn-tgbot-resetadmin').onclick = function () {
    api('POST', '/api/tgbot', { action: 'reset-admin' }, function (j, s) {
      if (s === 200) { toast('\u0627\u062F\u0645\u06CC\u0646 \u0631\u06CC\u0633\u062A \u0634\u062F \u2014 \u0627\u0648\u0644\u06CC\u0646 \u067E\u06CC\u0627\u0645 \u0628\u0639\u062F\u06CC\u060C \u0627\u062F\u0645\u06CC\u0646 \u062C\u062F\u06CC\u062F \u0645\u06CC\u200C\u0634\u0648\u062F'); renderBot({ connected: true, admin: 0, bot: null, webhook: '' }); loadBot(); }
    });
  };

  /* ---------- \u0631\u06CC\u067E\u0644 \u06A9\u0644\u06CC\u06A9 \u0631\u0648\u06CC \u0647\u0645\u0647 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627 ---------- */
  function initRipple() {
    document.addEventListener('pointerdown', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.btn, .pkopt, .cp, .tsw, .nav button') : null;
      if (!b) return;
      try {
        var r = b.getBoundingClientRect();
        var s = document.createElement('span');
        s.className = 'ripple';
        var d = Math.max(r.width, r.height);
        s.style.width = s.style.height = d + 'px';
        s.style.left = (e.clientX - r.left - d / 2) + 'px';
        s.style.top = (e.clientY - r.top - d / 2) + 'px';
        b.appendChild(s);
        setTimeout(function () { s.remove(); }, 700);
      } catch (err) {}
    }, { passive: true });
  }

  /* ---------- \u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u062A\u0639\u062F\u0627\u062F \u0645\u062A\u0635\u0644\u06CC\u0646 ---------- */
  setInterval(function () {
    if (!S.session || document.hidden) return;
    loadUsers();
  }, 120000);

  initFx();
  initTilt();
  initRipple();
  tickClock();
  boot();
})();<\/script>
</body>
</html>`;
    fa = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#04060e">
<title>MASTER YOUSEF \u2014 \u0627\u0634\u062A\u0631\u0627\u06A9</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="icon" href="${G}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.74);--card2:rgba(20,9,9,.92);
  --line:rgba(212,175,55,.2);--line2:rgba(212,175,55,.4);
  --blue:#d4af37;--cyan:#f0d060;--txt:#f5ecd6;--mut:#b8a47a;--mut2:#7d6d4c;
  --glow:0 0 24px rgba(212,175,55,.32);--accLt:#f0d060;--accHi:#f0d060;
  --accGrad:linear-gradient(135deg,#8b1a1a,#c01830);--accGrad2:linear-gradient(90deg,#8b1a1a,#d4af37);
  --numGrad:linear-gradient(135deg,#f0d060,#d4af37);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#f0d060 45%,#d4af37 75%,#8a6a12);
  --cardGrad:linear-gradient(160deg,rgba(30,14,14,.93),rgba(20,9,9,.95));
  --sideGrad:linear-gradient(180deg,rgba(30,14,14,.9),rgba(20,9,9,.95));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.6),rgba(212,175,55,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#d4af37,#f0d060,#b11226,#d4af37);
  --orbA:#8a6a12;--orbB:#8b1a1a;--orbC:#d4af37;
  --aurA:#8a6a12;--aurB:#8b1a1a;--aurC:#b11226;--star:#f0d060;
  --ok:#2fd98a;--warn:#ffb020;--bad:#ff5470;--rad:18px;
}
/* ---------- MASTER YOUSEF themes ---------- */
[data-theme="gold"]{
  --bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.74);--card2:rgba(20,9,9,.92);
  --line:rgba(212,175,55,.2);--line2:rgba(212,175,55,.4);
  --blue:#d4af37;--cyan:#f0d060;--txt:#f5ecd6;--mut:#b8a47a;--mut2:#7d6d4c;
  --glow:0 0 24px rgba(212,175,55,.32);--accLt:#f0d060;--accHi:#f0d060;
  --accGrad:linear-gradient(135deg,#8b1a1a,#c01830);--accGrad2:linear-gradient(90deg,#8b1a1a,#d4af37);
  --numGrad:linear-gradient(135deg,#f0d060,#d4af37);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#f0d060 45%,#d4af37 75%,#8a6a12);
  --cardGrad:linear-gradient(160deg,rgba(30,14,14,.93),rgba(20,9,9,.95));
  --sideGrad:linear-gradient(180deg,rgba(30,14,14,.9),rgba(20,9,9,.95));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.6),rgba(212,175,55,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#d4af37,#f0d060,#b11226,#d4af37);
  --orbA:#8a6a12;--orbB:#8b1a1a;--orbC:#d4af37;
  --aurA:#8a6a12;--aurB:#8b1a1a;--aurC:#b11226;--star:#f0d060;
}
[data-theme="crimson"]{
  --bg0:#0b0405;--bg1:#130609;--card:rgba(36,10,14,.74);--card2:rgba(22,6,9,.92);
  --line:rgba(224,49,75,.2);--line2:rgba(224,49,75,.4);
  --blue:#e0314b;--cyan:#ff8a6a;--txt:#fbe9e7;--mut:#c49a9a;--mut2:#85605f;
  --glow:0 0 24px rgba(224,49,75,.32);--accLt:#ff8a6a;--accHi:#ff8a6a;
  --accGrad:linear-gradient(135deg,#7a0f20,#e0314b);--accGrad2:linear-gradient(90deg,#7a0f20,#e0314b);
  --numGrad:linear-gradient(135deg,#ff8a6a,#e0314b);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#ff8a6a 45%,#e0314b 75%,#7a0f20);
  --cardGrad:linear-gradient(160deg,rgba(36,10,14,.93),rgba(22,6,9,.95));
  --sideGrad:linear-gradient(180deg,rgba(36,10,14,.9),rgba(22,6,9,.95));
  --ringGrad:linear-gradient(135deg,rgba(224,49,75,.6),rgba(224,49,75,0) 38%,#d4af3766 82%);
  --conic:conic-gradient(from 0deg,#e0314b,#ff8a6a,#d4af37,#e0314b);
  --orbA:#7a0f20;--orbB:#7a0f20;--orbC:#e0314b;
  --aurA:#7a0f20;--aurB:#7a0f20;--aurC:#d4af37;--star:#ff8a6a;
}
[data-theme="onyx"]{
  --bg0:#050506;--bg1:#0b0b0d;--card:rgba(22,22,26,.74);--card2:rgba(14,14,17,.92);
  --line:rgba(207,212,220,.2);--line2:rgba(207,212,220,.4);
  --blue:#cfd4dc;--cyan:#ffffff;--txt:#f1f3f6;--mut:#a3a9b5;--mut2:#6c7280;
  --glow:0 0 24px rgba(207,212,220,.32);--accLt:#ffffff;--accHi:#ffffff;
  --accGrad:linear-gradient(135deg,#2b2f38,#6b7280);--accGrad2:linear-gradient(90deg,#2b2f38,#cfd4dc);
  --numGrad:linear-gradient(135deg,#ffffff,#cfd4dc);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#ffffff 45%,#cfd4dc 75%,#6b7280);
  --cardGrad:linear-gradient(160deg,rgba(22,22,26,.93),rgba(14,14,17,.95));
  --sideGrad:linear-gradient(180deg,rgba(22,22,26,.9),rgba(14,14,17,.95));
  --ringGrad:linear-gradient(135deg,rgba(207,212,220,.6),rgba(207,212,220,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#cfd4dc,#ffffff,#b11226,#cfd4dc);
  --orbA:#6b7280;--orbB:#2b2f38;--orbC:#cfd4dc;
  --aurA:#6b7280;--aurB:#2b2f38;--aurC:#b11226;--star:#ffffff;
}
[data-theme="emerald"]{
  --bg0:#030d09;--bg1:#06150f;--card:rgba(10,34,26,.74);--card2:rgba(6,22,16,.92);
  --line:rgba(46,204,143,.2);--line2:rgba(46,204,143,.4);
  --blue:#2ecc8f;--cyan:#7df0c0;--txt:#e0f8ee;--mut:#86bba6;--mut2:#4f7a68;
  --glow:0 0 24px rgba(46,204,143,.32);--accLt:#7df0c0;--accHi:#7df0c0;
  --accGrad:linear-gradient(135deg,#0b6b49,#14a06b);--accGrad2:linear-gradient(90deg,#0b6b49,#2ecc8f);
  --numGrad:linear-gradient(135deg,#7df0c0,#2ecc8f);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#7df0c0 45%,#2ecc8f 75%,#0b6b49);
  --cardGrad:linear-gradient(160deg,rgba(10,34,26,.93),rgba(6,22,16,.95));
  --sideGrad:linear-gradient(180deg,rgba(10,34,26,.9),rgba(6,22,16,.95));
  --ringGrad:linear-gradient(135deg,rgba(46,204,143,.6),rgba(46,204,143,0) 38%,#d4af3766 82%);
  --conic:conic-gradient(from 0deg,#2ecc8f,#7df0c0,#d4af37,#2ecc8f);
  --orbA:#0b6b49;--orbB:#0b6b49;--orbC:#2ecc8f;
  --aurA:#0b6b49;--aurB:#0b6b49;--aurC:#d4af37;--star:#7df0c0;
}
[data-theme="rosegold"]{
  --bg0:#0c0707;--bg1:#140b0a;--card:rgba(38,20,18,.74);--card2:rgba(24,12,11,.92);
  --line:rgba(232,165,152,.2);--line2:rgba(232,165,152,.4);
  --blue:#e8a598;--cyan:#f6cdbf;--txt:#fdeee8;--mut:#c9a69c;--mut2:#8a6a62;
  --glow:0 0 24px rgba(232,165,152,.32);--accLt:#f6cdbf;--accHi:#f6cdbf;
  --accGrad:linear-gradient(135deg,#8a3a32,#c4685c);--accGrad2:linear-gradient(90deg,#8a3a32,#e8a598);
  --numGrad:linear-gradient(135deg,#f6cdbf,#e8a598);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#f6cdbf 45%,#e8a598 75%,#9c5a4e);
  --cardGrad:linear-gradient(160deg,rgba(38,20,18,.93),rgba(24,12,11,.95));
  --sideGrad:linear-gradient(180deg,rgba(38,20,18,.9),rgba(24,12,11,.95));
  --ringGrad:linear-gradient(135deg,rgba(232,165,152,.6),rgba(232,165,152,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#e8a598,#f6cdbf,#b11226,#e8a598);
  --orbA:#9c5a4e;--orbB:#8a3a32;--orbC:#e8a598;
  --aurA:#9c5a4e;--aurB:#8a3a32;--aurC:#b11226;--star:#f6cdbf;
}
[data-theme="bronze"]{
  --bg0:#0c0603;--bg1:#150a04;--card:rgba(40,22,10,.74);--card2:rgba(26,14,6,.92);
  --line:rgba(224,131,58,.2);--line2:rgba(224,131,58,.4);
  --blue:#e0833a;--cyan:#ffb066;--txt:#fdeede;--mut:#c9a27c;--mut2:#8a6c4c;
  --glow:0 0 24px rgba(224,131,58,.32);--accLt:#ffb066;--accHi:#ffb066;
  --accGrad:linear-gradient(135deg,#8a3a0c,#d4601a);--accGrad2:linear-gradient(90deg,#8a3a0c,#e0833a);
  --numGrad:linear-gradient(135deg,#ffb066,#e0833a);
  --accTextGrad:linear-gradient(135deg,#fff7dc,#ffb066 45%,#e0833a 75%,#8a4410);
  --cardGrad:linear-gradient(160deg,rgba(40,22,10,.93),rgba(26,14,6,.95));
  --sideGrad:linear-gradient(180deg,rgba(40,22,10,.9),rgba(26,14,6,.95));
  --ringGrad:linear-gradient(135deg,rgba(224,131,58,.6),rgba(224,131,58,0) 38%,#b1122666 82%);
  --conic:conic-gradient(from 0deg,#e0833a,#ffb066,#b11226,#e0833a);
  --orbA:#8a4410;--orbB:#8a3a0c;--orbC:#e0833a;
  --aurA:#8a4410;--aurB:#8a3a0c;--aurC:#b11226;--star:#ffb066;
}
body{font-family:Vazirmatn,'Segoe UI',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);min-height:100vh;padding:26px 14px 60px;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:-2;background:
 radial-gradient(900px 460px at 50% -8%,color-mix(in srgb,var(--blue) 22%,transparent),transparent 62%),
 radial-gradient(700px 400px at 100% 105%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),var(--bg0)}
body::after{content:'';position:fixed;inset:0;z-index:-1;opacity:.45;pointer-events:none;
 background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}
.wrap{max-width:780px;margin:0 auto}
.hide{display:none!important}
a{color:var(--cyan);text-decoration:none}
.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}
/* \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647: \u0633\u062A\u0627\u0631\u0647\u200C\u0647\u0627 + \u0627\u0648\u0631\u0648\u0631\u0627 */
.stars{position:fixed;inset:0;z-index:-1;pointer-events:none}
.stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--star);opacity:.5;animation:tw 3.4s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:.12;transform:scale(.7)}50%{opacity:.75;transform:scale(1.25)}}
.orb{position:fixed;border-radius:50%;filter:blur(80px);opacity:.22;pointer-events:none;z-index:-1;animation:drift 18s ease-in-out infinite alternate}
.orb.a{width:420px;height:420px;background:var(--orbA);top:-140px;right:-110px}
.orb.b{width:330px;height:330px;background:var(--orbB);bottom:-120px;left:-90px;animation-delay:-8s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-50px,40px) scale(1.15)}}
.head{text-align:center;margin-bottom:22px;perspective:900px}
/* \u0644\u0648\u06AF\u0648\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0634\u0646\u0627\u0648\u0631 \u2014 \u06A9\u0627\u0645\u0644\u0627\u064B \u0633\u0646\u062A\u0631 \u062F\u0627\u062E\u0644 \u062D\u0644\u0642\u0647 */
.hwrap{display:grid;place-items:center;transform-style:preserve-3d;transition:transform .25s ease-out}
.halo{width:104px;height:104px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.2s ease-in-out infinite}
.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}
.halo::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;
 background:var(--conic) border-box;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}
.halo::after{content:'';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;
 background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.2s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes logofloat{0%,100%{transform:rotateY(-10deg) rotateX(6deg) translateY(0)}50%{transform:rotateY(10deg) rotateX(-6deg) translateY(-9px)}}
@keyframes pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
.brand{font-size:31px;font-weight:900;letter-spacing:5px;
 background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.subt{color:var(--mut);font-size:12.5px;margin-top:6px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;padding:3.5px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--accHi);margin:3px;background:color-mix(in srgb,var(--bg0) 60%,transparent)}
.chip .icn{width:12px;height:12px}
.chip.clk{cursor:pointer;transition:background .2s}
.chip.clk:hover{background:color-mix(in srgb,var(--blue) 16%,transparent);color:var(--accLt)}
.card{background:color-mix(in srgb,var(--blue) 7%,#0a1120);border:1px solid var(--line);border-radius:17px;padding:20px;margin-bottom:15px;backdrop-filter:blur(10px);position:relative}
.card::before{content:'';position:absolute;inset:-1px;border-radius:18px;padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.card:hover::before{opacity:1}
.card h2{font-size:15.5px;font-weight:800;display:flex;align-items:center;gap:9px;margin-bottom:13px;flex-wrap:wrap}
.card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}
.card h2 .hic .icn{width:16px;height:16px}
.badge{display:inline-block;font-size:10px;padding:2.5px 9px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt)}
.strow{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:12px}
.st{flex:1;min-width:118px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px}
.st .l{font-size:10.5px;color:var(--mut);display:flex;align-items:center;gap:6px}
.st .l .icn{width:13px;height:13px;color:var(--accHi)}
.st .v{font-size:14.5px;font-weight:800;margin-top:4px}
.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;margin:6px 0 2px}
.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);position:relative;overflow:hidden;transition:width .8s cubic-bezier(.2,.8,.2,1)}
.pb i::after{content:'';position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:sweep 3.4s ease-in-out infinite}
@keyframes sweep{0%{left:-60%}55%,100%{left:130%}}
/* \u06A9\u0627\u0631\u062A \u0628\u0627\u0644\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631: \u0631\u06CC\u0646\u06AF + \u0622\u0645\u0627\u0631 */
.ucard-top{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:13px}
.uring{position:relative;width:96px;height:96px;flex-shrink:0;margin:0 auto}
.uring svg{width:96px;height:96px;transform:rotate(-90deg);display:block}
.uring circle{fill:none;stroke-width:8;stroke-linecap:round}
.uring .bgc{stroke:color-mix(in srgb,var(--blue) 14%,transparent)}
.uring .fgc{stroke:url(#rg2);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--cyan) 50%,transparent));transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)}
#rg2 stop:nth-child(1){stop-color:var(--blue)}
#rg2 stop:nth-child(2){stop-color:var(--cyan)}
.uring .ulbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.uring .ulbl b{font-size:16px;font-weight:900;color:var(--accHi);display:block;line-height:1.1}
.uring .ulbl span{font-size:8.5px;color:var(--mut2);display:block;margin-top:1px}
.ustats{flex:1;min-width:210px}
.uav{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:15px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}
.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}
.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}
.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}
.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}
/* \u06A9\u0627\u0634\u06CC\u200C\u0647\u0627\u06CC \u0645\u0634\u062E\u0635\u0627\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF */
.ctrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px;margin:4px 0 13px}
.ct{background:color-mix(in srgb,var(--bg0) 65%,transparent);border:1px solid var(--line);border-radius:11px;padding:8.5px 11px;text-align:center}
.ct .c1{font-size:10px;color:var(--mut2)}
.ct .c2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:3px;direction:ltr}
.ct .c2.fa{direction:rtl}
.lb{display:flex;align-items:center;gap:8px;background:rgba(2,5,12,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:7px;transition:border .2s}
.ltag{display:flex;align-items:center;gap:6px;margin:13px 0 5px;font-size:10.3px;color:var(--accHi);direction:rtl}
.ltag .lbar{flex:1;height:1px;background:var(--line)}
.ltag b{font-weight:700;font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.2px}
.ltag span.kind{font-size:8.8px;font-weight:800;padding:1.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.ltag.k-ip span.kind{color:#7ee2b8;border-color:rgba(46,217,138,.4)}
.ltag.k-ex span.kind{color:#fcd34d;border-color:rgba(255,176,32,.4)}
.lb:hover{border-color:var(--line2)}
.lb code{flex:1;direction:ltr;text-align:left;font-size:10.5px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.cp{cursor:pointer;font-size:11px;padding:4.5px 11px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:5px}
.cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.cp .icn{width:12px;height:12px}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:5px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:11px;
 padding:10px 19px;font-size:13.5px;font-weight:700;font-family:inherit;color:#fff;
 background:var(--accGrad);box-shadow:0 0 20px color-mix(in srgb,var(--blue) 30%,transparent);transition:filter .2s,transform .15s}
.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.btn .icn{width:15px;height:15px}
.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}
/* \u062F\u0627\u0646\u0644\u0648\u062F \u06A9\u0644\u0627\u06CC\u0646\u062A\u200C\u0647\u0627 */
.clrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}
.cl{display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px;color:var(--txt);transition:all .2s}
.cl:hover{border-color:var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);transform:translateY(-2px)}
.cl .ci{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--accLt);background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 30%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);flex-shrink:0}
.cl .cn{font-size:12.5px;font-weight:800}
.cl .cp2{font-size:10px;color:var(--mut);margin-top:2px}
/* \u0647\u0634\u062F\u0627\u0631 */
.warnb{display:flex;gap:11px;align-items:flex-start;border:1px solid rgba(255,176,32,.4);background:rgba(255,176,32,.08);border-radius:13px;padding:13px 15px;font-size:12.5px;line-height:1.9;color:#ffd88a;margin-bottom:15px}
.warnb .icn{width:19px;height:19px;margin-top:3px;flex-shrink:0}
.warnb a{color:#ffd88a;text-decoration:underline}
.qbox{background:#fff;border-radius:15px;padding:15px;box-shadow:0 24px 70px rgba(0,0,0,.7)}
.qbox svg{width:230px;height:230px;display:block}
.qrline{display:flex;justify-content:center;padding:14px;background:#fff;border-radius:14px;margin-top:13px}
.qrline svg{width:200px;height:200px}
.mask{position:fixed;inset:0;background:rgba(2,5,14,.8);backdrop-filter:blur(6px);z-index:50;display:flex;align-items:center;justify-content:center;padding:18px}
#toast{position:fixed;bottom:24px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;
 padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:99}
.foot{text-align:center;color:var(--mut2);font-size:11.5px;margin-top:26px;line-height:2.2}
.foot .flogo{width:20px;height:20px;object-fit:cover;border-radius:50%;vertical-align:-5px;margin-left:5px}
.foot .flink{display:inline-flex;align-items:center;gap:6px}
.foot .flink .icn{width:13px;height:13px}
.hint{background:color-mix(in srgb,var(--blue) 7%,transparent);border:1px solid color-mix(in srgb,var(--blue) 20%,transparent);border-radius:12px;padding:11px 14px;font-size:12px;color:#9db7ea;line-height:1.9;margin-bottom:15px}
.uhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.uhead .un{font-size:15px;font-weight:900;color:var(--txt)}
/* \u062A\u0633\u062A \u067E\u06CC\u0646\u06AF + \u0646\u06A9\u0627\u062A \u0633\u0631\u0639\u062A */
.tips{display:flex;flex-direction:column;gap:9px;margin-top:6px}
.tip{display:flex;gap:9px;align-items:flex-start;font-size:12px;color:#9db7ea;line-height:1.85;background:color-mix(in srgb,var(--bg0) 55%,transparent);border:1px solid var(--line);border-radius:11px;padding:9px 12px;transition:border .2s}
.tip:hover{border-color:var(--line2)}
.tip .icn{width:15px;height:15px;color:var(--accHi);margin-top:4px;flex-shrink:0}
.tip b{color:var(--accLt)}
#ping-val{font-size:16px;font-weight:900}
.pingrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:11px}
/* ===== v2.6: \u0645\u062A\u0635\u0644\u06CC\u0646 \u0632\u0646\u062F\u0647 + \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 + \u0627\u0646\u06CC\u0645\u06CC\u0634\u0646 ===== */
@keyframes fadeUp2{from{opacity:0;transform:translateY(13px)}to{opacity:1;transform:none}}
@keyframes popIn2{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
#users .card{animation:fadeUp2 .55s cubic-bezier(.22,.9,.36,1) both}
#users .card:nth-child(2){animation-delay:.08s}#users .card:nth-child(3){animation-delay:.16s}#users .card:nth-child(4){animation-delay:.24s}
.cp{position:relative;overflow:hidden}
.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s}
.btn:active{transform:translateY(0) scale(.94)}
.btn::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn:hover::before{animation:shineMove .9s ease}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.4);pointer-events:none;animation:rippleX .65s ease-out forwards}
.conns{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:7px;height:7px;border-radius:99px;background:currentColor}
.conns.on i{animation:livePulse 1.7s infinite}
.tgcard2{border:1px solid color-mix(in srgb,#229ED9 34%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:17px;padding:17px;margin-bottom:16px;animation:fadeUp2 .5s both}
.tgcard2 h2{display:flex;align-items:center;gap:9px;font-size:14.5px;margin-bottom:10px}
.tgres{border:1px dashed var(--line2);border-radius:14px;padding:13px;margin-top:12px;animation:popIn2 .4s cubic-bezier(.34,1.56,.64,1) both}
.tg-host{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:10px}
.tg-host b{font-family:ui-monospace,monospace;font-size:12.5px;color:var(--accLt);direction:ltr}
.tg-ms{font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;border:1px solid}
.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}
.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}
.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}
.linkbox{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-top:8px;background:color-mix(in srgb,var(--bg0) 55%,transparent);flex-wrap:wrap}
.linkbox code{font-size:10.5px;color:var(--accLt);word-break:break-all;flex:1;min-width:140px}
@media (max-width:560px){.ucard-top{flex-direction:column}.ustats{width:100%}}
</style>
</head>
<body>
<div class="orb a"></div><div class="orb b"></div>
<div class="stars" id="stars"></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>
<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>
<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>
<symbol id="i-dl" viewBox="0 0 24 24"><path d="M12 3.5v12M6.5 10 12 15.5 17.5 10"/><path d="M4 19.5h16"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>
<symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>
<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>
</defs></svg>
<div class="wrap">
  <div class="head" id="head3d">
    <div class="hwrap" id="hwrap"><div class="halo"><img src="${G}" alt="MASTER YOUSEF"></div></div>
    <div class="brand">MASTER YOUSEF</div>
    <div class="subt">\u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u2014 \u0646\u0633\u062E\u0647 ${N}</div>
    <div id="chips"></div>
  </div>

  <div id="warnbox"></div>

  <div class="hint">\u0628\u0631\u0627\u06CC \u0627\u062A\u0635\u0627\u0644: \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u067E\u0627\u06CC\u06CC\u0646 \u0631\u0627 \u062F\u0631 \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631 (V2rayNG\u060C Hiddify\u060C NekoBox\u060C Streisand \u0648\u2026) \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u0644\u06CC\u0646\u06A9 \u0647\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627 \u062C\u062F\u0627\u06AF\u0627\u0646\u0647 \u06A9\u067E\u06CC \u0648 \u0628\u0627 QR \u0627\u0633\u06A9\u0646 \u06A9\u0646\u06CC\u062F. \u0627\u0648\u0644\u06CC\u0646 \u0628\u0627\u0631 \xAB\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\xBB \u0631\u0627 \u062F\u0631 \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631 \u0628\u0632\u0646\u06CC\u062F. \u0627\u062A\u0635\u0627\u0644 \u0627\u0632 \u062F\u0627\u0645\u0646\u0647 \u0631\u0633\u0645\u06CC Cloudflare \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F.</div>

  <div class="card" id="subcard">
    <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 <span class="ln"></span></h2>
    <div class="lb"><code id="suburl" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>\u06A9\u067E\u06CC</span></div>
    <div class="acts">
      <button class="btn" id="copy-all"><svg class="icn"><use href="#i-copy"/></svg>\u06A9\u067E\u06CC \u0647\u0645\u0647 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627</button>
      <a class="btn ghost" id="dl-base64" download="master-yousef-sub.txt"><svg class="icn"><use href="#i-down"/></svg>\u062F\u0627\u0646\u0644\u0648\u062F \u0641\u0627\u06CC\u0644 \u0627\u0634\u062A\u0631\u0627\u06A9</a>
      <button class="btn ghost" id="qr-sub"><svg class="icn"><use href="#i-qr"/></svg>QR \u0627\u0634\u062A\u0631\u0627\u06A9</button>
      <button class="btn ghost" id="btn-reload"><svg class="icn"><use href="#i-refresh"/></svg>\u0628\u0627\u0632\u0622\u0648\u0631\u06CC</button>
    </div>
    <div class="qrline hide" id="subqr"></div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>\u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0646\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 <span class="ln"></span></h2>
    <div class="ctrow" style="margin-bottom:9px">
      <div class="ct"><div class="c1">\u067E\u0631\u0648\u062A\u06A9\u0644</div><div class="c2">VLESS</div></div>
      <div class="ct"><div class="c1">\u0627\u0646\u062A\u0642\u0627\u0644</div><div class="c2">WebSocket</div></div>
      <div class="ct"><div class="c1">\u0627\u0645\u0646\u06CC\u062A</div><div class="c2">TLS</div></div>
      <div class="ct"><div class="c1">\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC TLS</div><div class="c2" id="nt-tls">\u2026</div></div>
      <div class="ct"><div class="c1">\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC \u0633\u0627\u062F\u0647</div><div class="c2" id="nt-plain">\u2026</div></div>
      <div class="ct"><div class="c1">\u0645\u0633\u06CC\u0631</div><div class="c2" style="font-size:10px">/?ed=2048</div></div>
      <div class="ct"><div class="c1">Early Data</div><div class="c2">\u0641\u0639\u0627\u0644</div></div>
      <div class="ct"><div class="c1">\u062F\u0627\u0645\u0646\u0647</div><div class="c2" style="font-size:9.5px" id="nt-host">\u2026</div></div>
    </div>
    <div class="hint" style="margin-bottom:0" id="nt-upd">\u2026</div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-dl"/></svg></span>\u062F\u0627\u0646\u0644\u0648\u062F \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631\u0647\u0627\u06CC \u0627\u062A\u0635\u0627\u0644 <span class="ln"></span></h2>
    <div class="clrow">
      <a class="cl" href="https://play.google.com/store/apps/details?id=com.v2ray.ang" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">v2rayNG</span><span class="cp2" style="display:block">\u0627\u0646\u062F\u0631\u0648\u06CC\u062F</span></span></a>
      <a class="cl" href="https://github.com/hiddify/hiddify-app/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">Hiddify</span><span class="cp2" style="display:block">\u0627\u0646\u062F\u0631\u0648\u06CC\u062F / iOS / PC</span></span></a>
      <a class="cl" href="https://github.com/MatsuriDayo/NekoBoxForAndroid/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">NekoBox</span><span class="cp2" style="display:block">\u0627\u0646\u062F\u0631\u0648\u06CC\u062F</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/streisand/id6450534064" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">Streisand</span><span class="cp2" style="display:block">\u0622\u06CC\u0641\u0648\u0646</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/v2box/id6446822711" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">V2Box</span><span class="cp2" style="display:block">\u0622\u06CC\u0641\u0648\u0646</span></span></a>
      <a class="cl" href="https://github.com/2dust/v2rayN/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">v2rayN</span><span class="cp2" style="display:block">\u0648\u06CC\u0646\u062F\u0648\u0632</span></span></a>
    </div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>\u062A\u0633\u062A \u067E\u06CC\u0646\u06AF \u0648 \u0628\u0647\u06CC\u0646\u0647\u200C\u0633\u0627\u0632\u06CC \u0633\u0631\u0639\u062A <span class="ln"></span></h2>
    <div class="pingrow">
      <div class="st" style="min-width:190px;flex:1">
        <div class="l"><svg class="icn"><use href="#i-zap"/></svg>\u062A\u0623\u062E\u06CC\u0631 \u067E\u0627\u0633\u062E \u0633\u0631\u0648\u0631 (\u0632\u0646\u062F\u0647)</div>
        <div class="v" id="ping-val" style="font-size:16px">\u2026</div>
        <div class="pb" style="margin-top:8px"><i id="ping-bar" style="width:4%"></i></div>
      </div>
      <button class="btn ghost" id="btn-ping" style="flex-shrink:0"><svg class="icn"><use href="#i-refresh"/></svg>\u062A\u0633\u062A \u0645\u062C\u062F\u062F \u067E\u06CC\u0646\u06AF</button>
    </div>
    <div class="tips">
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>\u067E\u0648\u0631\u062A\u200C\u0647\u0627\u06CC <b>\u06F4\u06F4\u06F3</b> \u0648 <b>\u06F2\u06F0\u06F5\u06F3</b> (TLS) \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u0628\u0647\u062A\u0631\u06CC\u0646 \u067E\u0627\u06CC\u062F\u0627\u0631\u06CC \u0648 \u0633\u0631\u0639\u062A \u0631\u0627 \u062F\u0627\u0631\u0646\u062F\u061B \u0627\u06AF\u0631 \u06CC\u06A9 \u067E\u0648\u0631\u062A \u06A9\u0646\u062F \u0628\u0648\u062F\u060C \u06A9\u0627\u0646\u0641\u06CC\u06AF \u067E\u0648\u0631\u062A \u062F\u06CC\u06AF\u0631\u06CC \u0631\u0627 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u06CC\u062F.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>\u062F\u0631 \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631 \u0627\u062A\u0635\u0627\u0644\u060C \u06AF\u0632\u06CC\u0646\u0647 <b>Mux</b> \u0631\u0627 \u062E\u0627\u0645\u0648\u0634 \u0646\u06AF\u0647 \u062F\u0627\u0631\u06CC\u062F \u2014 \u0627\u06CC\u0646 \u0633\u0631\u0648\u0631 \u0627\u0632 Mux \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F \u0648 \u0631\u0648\u0634\u0646\u200C\u0628\u0648\u062F\u0646\u0634 \u0633\u0631\u0639\u062A \u0631\u0627 \u06A9\u0645 \u0645\u06CC\u200C\u06A9\u0646\u062F.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>\u062F\u0631 \u0633\u0627\u0639\u062A\u200C\u0647\u0627\u06CC \u0634\u0644\u0648\u063A \u0634\u0628\u06A9\u0647 (\u06F2\u06F1 \u062A\u0627 \u06F2\u06F4)\u060C \u0627\u06AF\u0631 \u0633\u0631\u0639\u062A \u06A9\u0645 \u0634\u062F\u060C \u06CC\u06A9 \u0628\u0627\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 <b>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC</b> \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u062F\u0648\u0646 TLS (\u067E\u0648\u0631\u062A \u06F8\u06F0) \u0631\u0627 \u062A\u0633\u062A \u06A9\u0646\u06CC\u062F.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>\u0627\u06AF\u0631 \u0647\u06CC\u0686\u200C\u06A9\u062F\u0627\u0645 \u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F\u060C \u0627\u0632 <b>\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645</b> \u0628\u062E\u0648\u0627\u0647\u06CC\u062F \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A \u0634\u0645\u0627 \u0631\u0627 \u0631\u0648\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF \u062B\u0628\u062A \u06A9\u0646\u062F.</span></div>
    </div>
  </div>

  <div class="tgcard2" id="tgpx-card">
    <h2><svg class="icn" style="width:18px;height:18px;color:#4cb8f0"><use href="#i-send"/></svg>\u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 (MTProto)</h2>
    <div style="font-size:12px;color:var(--mut);line-height:1.9;margin-bottom:12px">\u0647\u0631 \u0628\u0627\u0631 \u062F\u06A9\u0645\u0647 \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F \u06CC\u06A9 <b style="color:var(--accLt)">\u067E\u0631\u0648\u06A9\u0633\u06CC \u0645\u062A\u0641\u0627\u0648\u062A</b> \u0628\u0627 \u067E\u06CC\u0646\u06AF \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u0628\u0647 \u0634\u0645\u0627 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u0644\u06CC\u0646\u06A9 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u062A\u0644\u06AF\u0631\u0627\u0645 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0648\u0635\u0644 \u0634\u0648\u062F. \u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u062C\u062F\u06CC\u062F \u0647\u0645 \u0647\u0645\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F.</div>
    <button class="btn" id="btn-subtg" style="width:100%;padding:13px;font-size:14.5px"><svg class="icn"><use href="#i-send"/></svg>\u{1F504} \u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u062A\u0644\u06AF\u0631\u0627\u0645</button>
    <div class="tgres" id="subtg-result" style="display:none"></div>
    <div style="display:flex;align-items:center;gap:10px;margin-top:13px;flex-wrap:wrap">
      <img class="flogo" src="${G}" alt="" style="width:38px;height:38px;border-radius:50%;box-shadow:0 0 14px rgba(34,158,217,.5)">
      <div style="font-size:11.5px;color:var(--mut);line-height:1.8">\u{1F4E2} <b style="color:var(--accLt)">\u06A9\u0627\u0646\u0627\u0644 \u0627\u0633\u067E\u0627\u0646\u0633\u0631:</b> <a href="${z}" target="_blank" dir="ltr" style="color:#4cb8f0">${z}</a></div>
    </div>
  </div>

  <div id="users"></div>

  <div class="foot">
    <div><img class="flogo" src="${G}" alt=""><a id="tg-link" class="flink" href="#" target="_blank"><svg class="icn"><use href="#i-send"/></svg>\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 MASTER YOUSEF</a></div>
    <div>\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u062A\u0648\u0633\u0637 MASTER YOUSEF</div>
  </div>
</div>

<div class="mask hide" id="mask"><div class="qbox" id="qbox"></div></div>
<div id="toast" class="hide"></div>

<script>//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\\u0020width="';
      img += size;
      img += '"';
      img += '\\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '\u2588\u2588': '\u2588',
        '\u2588 ': '\u2580',
        ' \u2588': '\u2584',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '\u2588\u2588': '\u2580',
        '\u2588 ': '\u2580',
        ' \u2588': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '\u2588';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '\u2588';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('\u2580');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('\u2588\u2588');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
<\/script>
<script>
var D = __SUBDATA__;
if (D && D.theme) { try { document.documentElement.setAttribute('data-theme', D.theme); } catch (e) {} }
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function fmtB(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++}return (i===0?n:n.toFixed(2))+' '+u[i]}
function faN(n){try{return (+n||0).toLocaleString('fa-IR')}catch(e){return String(n)}}
var tT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(tT);tT=setTimeout(function(){t.classList.add('hide')},2400)}
function copy(txt,msg){
  var fb=function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast(msg||'\u06A9\u067E\u06CC \u0634\u062F')},function(){fb();toast(msg||'\u06A9\u067E\u06CC \u0634\u062F')});
  else{fb();toast(msg||'\u06A9\u067E\u06CC \u0634\u062F')}
}
function makeQr(uri,el){
  try{var qr=qrcode(0,'M');qr.addData(uri);qr.make();el.innerHTML=qr.createSvgTag(4,2)}
  catch(e){el.textContent='QR error'}
}
function leftOf(ts){if(!ts)return '\u221E';var ms=ts-Date.now();if(ms<=0)return '\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647';
 var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60),ss=s%60;var o=[];
 if(d)o.push(faN(d)+' \u0631\u0648\u0632');if(h)o.push(faN(h)+' \u0633\u0627\u0639\u062A');if(m&&!d)o.push(faN(m)+' \u062F\u0642\u06CC\u0642\u0647');if(!d&&!h&&ss)o.push(faN(ss)+' \u062B\u0627\u0646\u06CC\u0647');
 return o.length?o.join(' \u0648 '):'\u06A9\u0645\u062A\u0631 \u0627\u0632 \u06CC\u06A9 \u062F\u0642\u06CC\u0642\u0647'}

/* \u0633\u062A\u0627\u0631\u0647\u200C\u0647\u0627\u06CC \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647 */
(function(){var st=$('stars');for(var i=0;i<36;i++){var d=document.createElement('i');d.style.left=(Math.random()*100)+'%';d.style.top=(Math.random()*100)+'%';d.style.animationDelay=(Math.random()*3.4)+'s';d.style.transform='scale('+(0.5+Math.random())+')';st.appendChild(d)}})();

var multi = D.users.length > 1;
var allLinks = [];
D.users.forEach(function(g){ g.links.forEach(function(l){ allLinks.push(l.uri) }) });

var subUrl = location.origin + location.pathname + location.search.replace('&web=1','');
$('suburl').textContent = subUrl;
$('cp-sub').onclick = function(){ copy(subUrl,'\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u067E\u06CC \u0634\u062F') };
$('copy-all').onclick = function(){ copy(allLinks.join('\\n'),'\u0647\u0645\u0647 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 \u06A9\u067E\u06CC \u0634\u062F ('+allLinks.length+' \u0639\u062F\u062F)') };
$('dl-base64').href = subUrl + '&raw=0';
$('qr-sub').onclick = function(){ var q=$('subqr'); q.classList.remove('hide'); makeQr(subUrl,q); };
$('btn-reload').onclick = function(){ location.reload() };
$('tg-link').href = D.telegram || '#';

/* \u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0646\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 */
(function(){
  var tl=$('nt-tls'),pl=$('nt-plain');
  if(tl)tl.textContent=faN(D.tlsCount||0)+' \u067E\u0648\u0631\u062A';
  if(pl)pl.textContent=faN(D.plainCount||0)+' \u067E\u0648\u0631\u062A';
  var nh=$('nt-host');if(nh)nh.textContent=D.host||'';
  var up='';
  try{up=new Date(D.generatedAt).toLocaleString('fa-IR')}catch(e){}
  var nu=$('nt-upd');
  if(nu)nu.innerHTML='\u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0648\u0636\u0639\u06CC\u062A \u0644\u062D\u0638\u0647\u200C\u0627\u06CC \u0645\u0635\u0631\u0641 \u0648 \u0627\u0639\u062A\u0628\u0627\u0631 \u0634\u0645\u0627 \u0631\u0627 \u0646\u0634\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F \u0648 \u0628\u0627 \u0647\u0631 \u0628\u0627\u0631 \u0628\u0627\u0632 \u0634\u062F\u0646 \u062A\u0627\u0632\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0622\u062E\u0631\u06CC\u0646 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC: <b>'+up+'</b> \u2014 \u0646\u0633\u062E\u0647 \u067E\u0646\u0644: <b>'+esc(D.version||'')+'</b>';
})();

/* \u062A\u0633\u062A \u067E\u06CC\u0646\u06AF \u0632\u0646\u062F\u0647 \u0628\u0647 \u0633\u0631\u0648\u0631 */
function pingTest(){
  var el=$('ping-val');if(!el)return;
  el.textContent='\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A\u2026';el.style.color='';
  var t0=performance.now();
  fetch('/health?_p='+Date.now(),{cache:'no-store'}).then(function(){
    var ms=Math.max(1,Math.round(performance.now()-t0));
    el.textContent=faN(ms)+' \u0645\u06CC\u0644\u06CC\u200C\u062B\u0627\u0646\u06CC\u0647';
    el.style.color=ms<250?'#2fd98a':(ms<700?'#ffb020':'#ff5470');
    var bar=$('ping-bar');if(bar)bar.style.width=Math.max(4,Math.min(100,Math.round(100-ms/14)))+'%';
  }).catch(function(){el.textContent='\u0646\u0627\u0645\u0648\u0641\u0642';el.style.color='#ff5470'});
}
$('btn-ping').onclick=pingTest;pingTest();

/* \u0633\u0627\u0639\u062A \u0632\u0646\u062F\u0647 + \u062A\u0627\u0631\u06CC\u062E \u0634\u0645\u0633\u06CC + \u067E\u0627\u0631\u0627\u0644\u0627\u06A9\u0633 \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0644\u0648\u06AF\u0648 */
function tickClock(){
  var s;try{s=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){s=new Date().toTimeString().slice(0,8)}
  var c=$('live-clock');if(c)c.textContent=s;
  var ds='';
  try{ds=new Date().toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}catch(e){}
  if(ds&&ds!==tickClock.__d){tickClock.__d=ds;document.querySelectorAll('[data-fadate]').forEach(function(el){el.textContent=ds})}
}
setInterval(tickClock,1000);tickClock();
(function(){
  var hw=$('hwrap');
  function onMove(x,y){
    if(!hw)return;
    var rx=(y-0.5)*-22,ry=(x-0.5)*22;
    hw.style.transform='rotateX('+rx.toFixed(1)+'deg) rotateY('+ry.toFixed(1)+'deg)';
  }
  window.addEventListener('mousemove',function(e){onMove(e.clientX/window.innerWidth,e.clientY/window.innerHeight)});
  window.addEventListener('touchmove',function(e){
    if(!e.touches||!e.touches[0])return;
    var t=e.touches[0];onMove(t.clientX/window.innerWidth,t.clientY/window.innerHeight);
  },{passive:true});
  window.addEventListener('mouseout',function(){if(hw)hw.style.transform='rotateX(0) rotateY(0)'});
})();

/* \u0686\u06CC\u067E\u200C\u0647\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0635\u0641\u062D\u0647 */
var chips = $('chips');
var upd = '\u2014';
try{upd=new Date(D.generatedAt).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}catch(e){}
if (multi) chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-user"></use></svg>'+faN(D.users.length)+' \u06A9\u0627\u0631\u0628\u0631</span>';
chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-cal"></use></svg><span data-fadate>\u2014</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-link"></use></svg>'+faN(allLinks.length)+' \u06A9\u0627\u0646\u0641\u06CC\u06AF</span>'
 + '<span class="chip"><svg class="icn"><use href="#i-globe"></use></svg><span dir="ltr">'+esc(D.host||'')+'</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-clock"></use></svg>\u0633\u0627\u0639\u062A \u0633\u0631\u0648\u0631: <span id="live-clock" dir="ltr">--:--:--</span></span>'
 + '<span class="chip clk" id="chip-reload" title="\u0628\u0627\u0632\u0622\u0648\u0631\u06CC \u0635\u0641\u062D\u0647"><svg class="icn"><use href="#i-refresh"></use></svg>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC: '+upd+'</span>';
$('chip-reload').onclick=function(){location.reload()};
tickClock.__d='';tickClock();

/* \u0634\u0645\u0627\u0631\u0634 \u0645\u0639\u06A9\u0648\u0633 \u0632\u0646\u062F\u0647 */
var CD = [];
function tickCd(){
  var now = Date.now();
  CD.forEach(function(o){
    if(!o.el)return;
    var ms=(+o.exp||0)-now;
    if(!o.exp){o.el.textContent='\u221E';return}
    if(ms<=0){o.el.textContent='\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647';o.el.style.color='#ffb020';return}
    o.el.textContent=leftOf(+o.exp);
  });
}
setInterval(tickCd,1000);

var OPN = D.operators || {};
var FPS = D.fingerprints || {};
function opFa(id){ return (OPN[id]||{}).fa || ''; }
function fpFa(id){ return (FPS[id||'chrome']||{}).fa || (id||'chrome'); }
function statusOf(g){
  var total=(g.up||0)+(g.down||0);
  if (g.expiry && Date.now()>=g.expiry) return ['exp','\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647'];
  if (g.quota>0 && total>=g.quota) return ['exp','\u0627\u062A\u0645\u0627\u0645 \u062D\u062C\u0645'];
  return ['on','\u0641\u0639\u0627\u0644'];
}

/* \u0647\u0634\u062F\u0627\u0631 \u0627\u0646\u0642\u0636\u0627 / \u0627\u062A\u0645\u0627\u0645 \u062D\u062C\u0645 */
(function(){
  var bad=D.users.filter(function(g){return statusOf(g)[0]==='exp'});
  if(!bad.length)return;
  var w=$('warnbox');
  var names=bad.map(function(g){return esc(g.name)}).join('\u060C ');
  w.innerHTML='<div class="warnb"><svg class="icn"><use href="#i-warn"></use></svg><span><b>\u0647\u0634\u062F\u0627\u0631:</b> \u0627\u0634\u062A\u0631\u0627\u06A9 '+names+' \u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647 \u06CC\u0627 \u062D\u062C\u0645 \u0622\u0646 \u0628\u0647 \u067E\u0627\u06CC\u0627\u0646 \u0631\u0633\u06CC\u062F\u0647 \u0627\u0633\u062A. \u0628\u0631\u0627\u06CC \u062A\u0645\u062F\u06CC\u062F \u0628\u0627 <a href="'+esc(D.telegram||'#')+'" target="_blank">\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645</a> \u062F\u0631 \u062A\u0645\u0627\u0633 \u0628\u0627\u0634\u06CC\u062F.</span></div>';
})();

/* \u06A9\u0627\u0631\u062A \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 */
var box = $('users');
var CIRC = 2*Math.PI*37;
D.users.forEach(function(g, gi){
  var pct = g.quota ? Math.min(100, Math.round((g.up+g.down)*100/g.quota)) : 0;
  var stt = statusOf(g);
  var c = document.createElement('div'); c.className = 'card';
  var h = '<h2><span class="hic"><svg class="icn"><use href="#i-user"></use></svg></span><span class="uhead"><span class="uav">'+esc((g.name[0]||'?').toUpperCase())+'</span><span class="un">'+(multi?esc(g.name):'\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0634\u0645\u0627')+'</span></span> <span class="ln"></span><span class="conns'+((g.conns||0)>0?' on':'')+'" id="conns-'+gi+'" title="\u0627\u0641\u0631\u0627\u062F \u0622\u0646\u0644\u0627\u06CC\u0646 (\u0628\u0631 \u0627\u0633\u0627\u0633 IP \u06CC\u06A9\u062A\u0627)"><i></i>\u0645\u062A\u0635\u0644: '+faN(g.conns||0)+' / '+faN(g.maxConn||10)+'</span><span class="stt '+stt[0]+'">'+stt[1]+'</span><span class="badge">'+faN(g.links.length)+' \u0644\u06CC\u0646\u06A9</span></h2>';
  if (g.operator && opFa(g.operator)) h += '<div style="margin:-4px 0 12px"><span class="chip" style="color:#93c5fd;border-color:rgba(124,58,237,.5)"><svg class="icn"><use href="#i-sim"></use></svg>\u0645\u062E\u0635\u0648\u0635 \u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A '+esc(opFa(g.operator))+'</span></div>';
  h += '<div class="ucard-top">';
  h += '<div class="uring"><svg viewBox="0 0 96 96"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#19c8ff"/></linearGradient></defs><circle class="bgc" cx="48" cy="48" r="37"/><circle class="fgc" id="ring-'+gi+'" cx="48" cy="48" r="37" stroke-dasharray="'+CIRC.toFixed(1)+'" stroke-dashoffset="'+CIRC.toFixed(1)+'"/></svg><div class="ulbl"><div><b id="ringp-'+gi+'">'+(g.quota?faN(pct)+'\u066A':'\u221E')+'</b><span>\u0645\u0635\u0631\u0641</span></div></div></div>';
  h += '<div class="ustats"><div class="strow" style="margin-bottom:0">';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-up"></use></svg>\u0622\u067E\u0644\u0648\u062F</div><div class="v" style="color:#7ee2b8">'+fmtB(g.up)+'</div></div>';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-down"></use></svg>\u062F\u0627\u0646\u0644\u0648\u062F</div><div class="v" style="color:#7db4ff">'+fmtB(g.down)+'</div></div>';
  h += '<div class="st"><div class="l">\u062D\u062C\u0645 \u06A9\u0644</div><div class="v">'+(g.quota?fmtB(g.quota):'\u221E \u0646\u0627\u0645\u062D\u062F\u0648\u062F')+'</div></div>';
  h += '<div class="st"><div class="l">\u062D\u062C\u0645 \u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647</div><div class="v">'+(g.quota?fmtB(Math.max(0,g.quota-g.up-g.down)):'\u221E')+'</div></div>';
  h += '</div></div></div>';
  if (g.quota) h += '<div class="pb"><i style="width:'+pct+'%"></i></div><div style="font-size:10.5px;color:var(--mut);margin-bottom:11px">'+faN(pct)+'\u066A \u0645\u0635\u0631\u0641 \u0634\u062F\u0647 \u0627\u0632 '+fmtB(g.quota)+'</div>';
  h += '<div class="strow"><div class="st" style="min-width:180px"><div class="l"><svg class="icn"><use href="#i-clock"></use></svg>\u0632\u0645\u0627\u0646 \u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647 (\u0632\u0646\u062F\u0647)</div><div class="v" style="font-size:13px" data-cd="'+(g.expiry||0)+'">'+leftOf(g.expiry)+'</div></div>' +
       (g.speed?'<div class="st"><div class="l"><svg class="icn"><use href="#i-zap"></use></svg>\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0633\u0631\u0639\u062A</div><div class="v">'+faN(g.speed)+' Mb/s</div></div>':'') + '</div>';
  h += '<div class="ctrow">';
  h += '<div class="ct"><div class="c1">\u067E\u0631\u0648\u062A\u06A9\u0644</div><div class="c2">VLESS</div></div>';
  h += '<div class="ct"><div class="c1">\u0627\u0645\u0646\u06CC\u062A</div><div class="c2">TLS</div></div>';
  h += '<div class="ct"><div class="c1">\u0634\u0628\u06A9\u0647</div><div class="c2">WebSocket</div></div>';
  h += '<div class="ct"><div class="c1">\u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A TLS</div><div class="c2 fa" style="font-size:10px">'+esc(fpFa(g.fp))+'</div></div>';
  h += '<div class="ct"><div class="c1">\u062F\u0627\u0645\u0646\u0647 \u0627\u062A\u0635\u0627\u0644</div><div class="c2" style="font-size:10.5px">'+esc(D.host||'')+'</div></div>';
  h += '<div class="ct"><div class="c1">\u0645\u0633\u06CC\u0631</div><div class="c2" style="font-size:10.5px">/?ed=2048</div></div>';
  h += '</div>';
  h += '<div id="links-'+gi+'"></div>';
  c.innerHTML = h;
  var ring=c.querySelector('#ring-'+gi);
  if(ring){var off=CIRC-(CIRC*(g.quota?pct:0)/100);if(!g.quota&&pct===0)off=CIRC;ring.setAttribute('stroke-dashoffset',String(off));}
  CD.push({el:c.querySelector('[data-cd]'),exp:g.expiry||0});
  var lk = c.querySelector('#links-'+gi);
  var lastKind = null;
  g.links.forEach(function(l){
    /* \u0633\u0631\u06AF\u0631\u0648\u0647 \u0647\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF: IP = \u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u0647 \u0622\u06CC\u200C\u067E\u06CC \u06A9\u0644\u0627\u062F\u0641\u0644\u0631\u060C EX = \u062E\u0631\u0648\u062C\u06CC \u0645\u0634\u062E\u0635\u060C \u0628\u0642\u06CC\u0647 = \u0627\u0635\u0644\u06CC */
    var kind = l.tag.indexOf('-IP-') > 0 ? 'ip' : (l.tag.indexOf('-EX-') > 0 ? 'ex' : 'main');
    if (kind !== lastKind) {
      var hd = document.createElement('div');
      var ktxt = kind === 'ip' ? '\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 IP \u2014 \u0628\u0631\u0627\u06CC \u0648\u0642\u062A\u06CC \u062F\u0627\u0645\u0646\u0647 \u0628\u0627\u0632 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F (\u0633\u0627\u0645\u0633\u0648\u0646\u06AF/\u0648\u0627\u06CC\u200C\u0641\u0627\u06CC)' : (kind === 'ex' ? '\u062E\u0631\u0648\u062C\u06CC\u200C\u0647\u0627\u06CC ProxyIP \u2014 \u06A9\u0634\u0648\u0631 \u0647\u0644\u0646\u062F \u{1F1F3}\u{1F1F1} (\u0628\u0631\u0627\u06CC \u0645\u0642\u0635\u062F\u0647\u0627\u06CC \u067E\u0634\u062A \u06A9\u0644\u0627\u062F\u0641\u0644\u0631)' : '\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0627\u0635\u0644\u06CC');
      var kcl = kind === 'ip' ? 'k-ip' : (kind === 'ex' ? 'k-ex' : '');
      hd.className = 'ltag ' + kcl;
      hd.innerHTML = '<span class="kind">' + (kind === 'ip' ? 'IP' : (kind === 'ex' ? 'EX' : '\u0627\u0635\u0644\u06CC')) + '</span><span>' + ktxt + '</span><span class="lbar"></span>';
      lk.appendChild(hd);
      lastKind = kind;
    }
    var d = document.createElement('div'); d.className='lb';
    d.innerHTML = '<code dir="ltr"></code>';
    d.querySelector('code').textContent = l.uri;
    var b1=document.createElement('span');b1.className='cp';b1.innerHTML='<svg class="icn"><use href="#i-qr"></use></svg>QR';
    b1.onclick=function(){
      var q=$('qbox');q.innerHTML='';
      makeQr(l.uri,q);
      $('mask').classList.remove('hide');
    };
    var b2=document.createElement('span');b2.className='cp';b2.innerHTML='<svg class="icn"><use href="#i-copy"></use></svg>\u06A9\u067E\u06CC';
    b2.onclick=function(){copy(l.uri,'\u0644\u06CC\u0646\u06A9 \u06A9\u067E\u06CC \u0634\u062F')};
    d.appendChild(b1);d.appendChild(b2);
    lk.appendChild(d);
  });
  box.appendChild(c);
});
tickCd();

/* ---------- v2.6: \u0645\u062A\u0635\u0644\u06CC\u0646 \u0632\u0646\u062F\u0647 (\u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC \u0647\u0631 \u06F3\u06F0 \u062B\u0627\u0646\u06CC\u0647) + \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 ---------- */
(function(){
  var tk='';
  try{ tk=new URLSearchParams(location.search).get('token')||'' }catch(e){}
  if(!tk) return;
  function tickLive(){
    fetch('/sub?token='+encodeURIComponent(tk)+'&live=1',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.live)return;
      D.users.forEach(function(g,gi){
        var el=document.getElementById('conns-'+gi); if(!el)return;
        var v=(j.live[g.name]||{}).conns||0;
        el.className='conns'+(v>0?' on':'');
        el.innerHTML='<i></i>\u0645\u062A\u0635\u0644: '+faN(v)+' / '+faN((j.live[g.name]||{}).maxConn||5);
      });
    }).catch(function(){});
  }
  setInterval(tickLive,30000); setTimeout(tickLive,4000);
  /* \u0631\u06CC\u067E\u0644 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627 */
  document.addEventListener('pointerdown',function(e){
    var b=e.target&&e.target.closest?e.target.closest('.btn,.cp'):null; if(!b)return;
    try{
      var r=b.getBoundingClientRect(); var s=document.createElement('span'); s.className='ripple';
      var d=Math.max(r.width,r.height); s.style.width=s.style.height=d+'px';
      s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';
      b.appendChild(s); setTimeout(function(){s.remove()},700);
    }catch(err){}
  },{passive:true});
  /* \u062F\u06A9\u0645\u0647 \u067E\u0631\u0648\u06A9\u0633\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 */
  var btn=document.getElementById('btn-subtg');
  var box=document.getElementById('subtg-result');
  if(btn) btn.onclick=function(){
    btn.disabled=true;
    btn.innerHTML='<svg class="icn" style="animation:spin 1s linear infinite"><use href="#i-refresh"/></svg>\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A \u0633\u0631\u0648\u0631\u0647\u0627\u2026';
    fetch('/sub?token='+encodeURIComponent(tk)+'&tgproxy=1',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      btn.disabled=false;
      btn.innerHTML='<svg class="icn"><use href="#i-send"/></svg>\u{1F504} \u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u062A\u0644\u06AF\u0631\u0627\u0645';
      if(!j||!j.ok||!j.proxy){ toast((j&&j.error)||'\u0633\u0631\u0648\u0631\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646\u06CC\u062F'); return; }
      var p=j.proxy, lk=j.links||{};
      var ms=p.ms<0?0:p.ms; var cls=ms<150?'g':(ms<300?'m':'b'); var lbl=ms<150?'\u0639\u0627\u0644\u06CC':(ms<300?'\u062E\u0648\u0628':'\u0645\u062A\u0648\u0633\u0637');
      box.style.display='';
      box.innerHTML='<div class="tg-host"><b>'+esc(p.server)+':'+p.port+'</b><span class="tg-ms '+cls+'">'+faN(ms)+' ms \u2014 '+lbl+'</span>'+(p.confirmed?'<span class="tg-ms g">\u2713 \u062A\u0623\u06CC\u06CC\u062F\u0634\u062F\u0647</span>':'')+'</div>'+
        '<div class="linkbox"><code dir="ltr">'+esc(lk.web||'')+'</code><span class="cp" data-x="'+esc(lk.web||'')+'">\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9</span></div>'+
        '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn ghost" style="padding:8px 16px;font-size:13px" href="'+esc(lk.web||'#')+'" target="_blank">\u0627\u062A\u0635\u0627\u0644 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a>'+
        '<span class="cp btn ghost" id="subtg-qr" style="padding:8px 16px;font-size:13px">QR</span></div>'+
        '<div class="qbox" id="subtg-qrbox" style="margin:10px auto 0;display:none;background:#fff;padding:10px;border-radius:10px"></div>';
      box.querySelectorAll('[data-x]').forEach(function(c){ c.onclick=function(){ copy(c.getAttribute('data-x'),'\u0644\u06CC\u0646\u06A9 \u067E\u0631\u0648\u06A9\u0633\u06CC \u06A9\u067E\u06CC \u0634\u062F'); }; });
      var qb=document.getElementById('subtg-qr');
      if(qb) qb.onclick=function(){
        var q=document.getElementById('subtg-qrbox'); q.style.display=q.style.display==='none'?'block':'none';
        if(q.style.display==='block'&&!q.innerHTML){ try{ makeQr(lk.web||'',q); }catch(e){ q.textContent='QR error'; } }
      };
      toast('\u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u0622\u0645\u0627\u062F\u0647 \u0634\u062F');
    }).catch(function(){
      btn.disabled=false;
      btn.innerHTML='<svg class="icn"><use href="#i-send"/></svg>\u{1F504} \u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F \u062A\u0644\u06AF\u0631\u0627\u0645';
      toast('\u062E\u0637\u0627\u06CC \u0634\u0628\u06A9\u0647 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F');
    });
  };
})();

$('mask').onclick = function(){ this.classList.add('hide') };
<\/script>
</body>
</html>`;
    yt = null;
    ge = 0;
    et = null;
    Rt = 0;
    ga = 45e3;
    an = 45e3;
    Ne = [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084];
    Oe = [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081];
    __name(Ht, "Ht");
    __name(se, "se");
    __name(bt, "bt");
    __name(I, "I");
    __name(lt, "lt");
    __name(ce, "ce");
    __name(W, "W");
    __name(Ue, "Ue");
    __name(He, "He");
    __name(Ge, "Ge");
    Gt = /* @__PURE__ */ new Map();
    __name(ha, "ha");
    __name(ba, "ba");
    __name(Qt, "Qt");
    va = {
      "178.62.206.22": "nl22",
      "46.30.41.73": "nl73",
      "185.130.224.105": "nl105",
      "147.45.117.151": "nl151",
      "147.90.11.46": "nl146",
      "66.151.33.31": "nl31",
      "77.238.228.195": "nl195"
    };
    __name(ma, "ma");
    xa = {
      NL: "\u0647\u0644\u0646\u062F",
      IR: "\u0627\u06CC\u0631\u0627\u0646",
      DE: "\u0622\u0644\u0645\u0627\u0646",
      FR: "\u0641\u0631\u0627\u0646\u0633\u0647",
      GB: "\u0628\u0631\u06CC\u062A\u0627\u0646\u06CC\u0627",
      US: "\u0622\u0645\u0631\u06CC\u06A9\u0627",
      CA: "\u06A9\u0627\u0646\u0627\u062F\u0627",
      SG: "\u0633\u0646\u06AF\u0627\u067E\u0648\u0631",
      JP: "\u0698\u0627\u067E\u0646",
      HK: "\u0647\u0646\u06AF\u200C\u06A9\u0646\u06AF",
      KR: "\u06A9\u0631\u0647 \u062C\u0646\u0648\u0628\u06CC",
      TW: "\u062A\u0627\u06CC\u0648\u0627\u0646",
      TR: "\u062A\u0631\u06A9\u06CC\u0647",
      AE: "\u0627\u0645\u0627\u0631\u0627\u062A",
      RU: "\u0631\u0648\u0633\u06CC\u0647",
      RO: "\u0631\u0648\u0645\u0627\u0646\u06CC",
      SE: "\u0633\u0648\u0626\u062F",
      FI: "\u0641\u0646\u0644\u0627\u0646\u062F",
      NO: "\u0646\u0631\u0648\u0698",
      DK: "\u062F\u0627\u0646\u0645\u0627\u0631\u06A9",
      AT: "\u0627\u062A\u0631\u06CC\u0634",
      BE: "\u0628\u0644\u0698\u06CC\u06A9",
      IT: "\u0627\u06CC\u062A\u0627\u0644\u06CC\u0627",
      ES: "\u0627\u0633\u067E\u0627\u0646\u06CC\u0627",
      PT: "\u067E\u0631\u062A\u063A\u0627\u0644",
      PL: "\u0644\u0647\u0633\u062A\u0627\u0646",
      CH: "\u0633\u0648\u0626\u06CC\u0633",
      CZ: "\u0686\u06A9",
      UA: "\u0627\u0648\u06A9\u0631\u0627\u06CC\u0646",
      IN: "\u0647\u0646\u062F",
      BR: "\u0628\u0631\u0632\u06CC\u0644",
      AU: "\u0627\u0633\u062A\u0631\u0627\u0644\u06CC\u0627",
      BG: "\u0628\u0644\u063A\u0627\u0631\u0633\u062A\u0627\u0646",
      GR: "\u06CC\u0648\u0646\u0627\u0646",
      HU: "\u0645\u062C\u0627\u0631\u0633\u062A\u0627\u0646",
      SA: "\u0639\u0631\u0628\u0633\u062A\u0627\u0646",
      QA: "\u0642\u0637\u0631",
      MY: "\u0645\u0627\u0644\u0632\u06CC",
      ID: "\u0627\u0646\u062F\u0648\u0646\u0632\u06CC",
      VN: "\u0648\u06CC\u062A\u0646\u0627\u0645",
      TH: "\u062A\u0627\u06CC\u0644\u0646\u062F",
      KZ: "\u0642\u0632\u0627\u0642\u0633\u062A\u0627\u0646",
      AM: "\u0627\u0631\u0645\u0646\u0633\u062A\u0627\u0646",
      GE: "\u06AF\u0631\u062C\u0633\u062A\u0627\u0646",
      AZ: "\u0622\u0630\u0631\u0628\u0627\u06CC\u062C\u0627\u0646",
      LT: "\u0644\u06CC\u062A\u0648\u0627\u0646\u06CC",
      LV: "\u0644\u062A\u0648\u0646\u06CC",
      EE: "\u0627\u0633\u062A\u0648\u0646\u06CC",
      AL: "\u0622\u0644\u0628\u0627\u0646\u06CC",
      RS: "\u0635\u0631\u0628\u0633\u062A\u0627\u0646",
      CY: "\u0642\u0628\u0631\u0633",
      IE: "\u0627\u06CC\u0631\u0644\u0646\u062F",
      IS: "\u0627\u06CC\u0633\u0644\u0646\u062F",
      LU: "\u0644\u0648\u06A9\u0632\u0627\u0645\u0628\u0648\u0631\u06AF",
      NZ: "\u0646\u06CC\u0648\u0632\u06CC\u0644\u0646\u062F",
      MX: "\u0645\u06A9\u0632\u06CC\u06A9",
      AR: "\u0622\u0631\u0698\u0627\u0646\u062A\u06CC\u0646",
      ZA: "\u0622\u0641\u0631\u06CC\u0642\u0627\u06CC \u062C\u0646\u0648\u0628\u06CC",
      EG: "\u0645\u0635\u0631"
    };
    __name(ya, "ya");
    Ve = /* @__PURE__ */ new Map();
    __name(wa, "wa");
    __name(Ke, "Ke");
    __name(ka, "ka");
    __name(_a, "_a");
    __name(Fe, "Fe");
    __name(Ca, "Ca");
    __name($e, "$e");
    __name(Qe, "Qe");
    Sa = {
      "worker.js": "asset:worker.js",
      "readme.md": "asset:readme.md"
    };
    Ma = "asset:info";
    Ta = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>\u067E\u0646\u0644 MASTER YOUSEF \u2014 \u062F\u0627\u0646\u0644\u0648\u062F \u0641\u0627\u06CC\u0644 \u0646\u0635\u0628</title>
<style>
:root{--bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.8);--line:rgba(212,175,55,.22);--acc:#8b1a1a;--acc2:#c01830;--accLt:#f0d060;--txt:#f5ecd6;--mut:#b8a47a}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Segoe UI',Tahoma,Vazirmatn,sans-serif;background:radial-gradient(1200px 700px at 70% -10%,rgba(212,175,55,.18),transparent 60%),radial-gradient(900px 600px at 10% 110%,rgba(177,18,38,.16),transparent 55%),linear-gradient(180deg,var(--bg0),var(--bg1));min-height:100vh;color:var(--txt);display:flex;align-items:flex-start;justify-content:center;padding:28px 14px}
.wrap{width:100%;max-width:680px}
.hero{text-align:center;padding:26px 8px 18px}
.logo{width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;font-size:34px;margin:0 auto 14px;box-shadow:0 10px 34px rgba(177,18,38,.45)}
h1{font-size:22px;font-weight:800;background:linear-gradient(135deg,#fff7dc,#f0d060 55%,#d4af37);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:var(--mut);font-size:13px;margin-top:8px;line-height:1.9}
.chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.chip{background:rgba(212,175,55,.1);border:1px solid var(--line);color:var(--accLt);font-size:11.5px;padding:5px 12px;border-radius:999px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin-top:14px;backdrop-filter:blur(8px)}
.card h2{font-size:15px;font-weight:700;margin-bottom:12px;display:flex;align-items:center;gap:8px}
.btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:14px 16px;border-radius:13px;font-size:14.5px;font-weight:700;text-decoration:none;transition:filter .15s}
.btn:hover{filter:brightness(1.12)}
.btn-p{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;box-shadow:0 8px 26px rgba(177,18,38,.4)}
.btn-s{background:rgba(212,175,55,.08);border:1px solid var(--line);color:var(--accLt);margin-top:10px}
.btn .bnote{font-weight:400;font-size:11.5px;opacity:.85}
ol{padding-right:20px;color:var(--txt);font-size:13.5px;line-height:2.2}
ol b{color:var(--accLt)}
.note{background:rgba(212,175,55,.06);border:1px dashed rgba(212,175,55,.3);border-radius:12px;padding:10px 14px;font-size:12px;color:var(--accLt);line-height:2;margin-top:14px}
.tg{background:linear-gradient(135deg,#229ED9,#1a7fb0)}
.foot{text-align:center;color:var(--mut);font-size:11.5px;padding:20px 0 8px;line-height:2}
</style>
</head>
<body>
<div class="wrap">
  <div class="hero">
    <div class="logo">\u{1F451}</div>
    <h1>\u067E\u0646\u0644 MASTER YOUSEF \u2014 \u062F\u0627\u0646\u0644\u0648\u062F \u0641\u0627\u06CC\u0644 \u0646\u0635\u0628</h1>
    <div class="sub">\u0622\u06CC\u0646\u0647\u200C\u06CC \u0631\u0633\u0645\u06CC \u062F\u0627\u0646\u0644\u0648\u062F \u0641\u0627\u06CC\u0644 <b>worker.js</b> \u2014 \u0647\u0645\u06CC\u0634\u0647 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633\u060C \u062D\u062A\u06CC \u0648\u0642\u062A\u06CC \u06AF\u06CC\u062A\u200C\u0647\u0627\u0628 \u0628\u0627\u0632 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F</div>
    <div class="chips"><span class="chip">\u0646\u0633\u062E\u0647 @@VER@@</span><span class="chip">\u062D\u062C\u0645 @@SIZE@@</span><span class="chip">\u0628\u06CC\u0644\u062F @@BUILT@@</span><span class="chip">\u{1F1F3}\u{1F1F1} \u062E\u0631\u0648\u062C\u06CC \u0647\u0644\u0646\u062F</span></div>
  </div>
  <div class="card">
    <h2>\u2B07\uFE0F \u0641\u0627\u06CC\u0644 \u0646\u0635\u0628</h2>
    <a class="btn btn-p" href="/gh/worker.js" download="master-yousef-worker.js">\u062F\u0627\u0646\u0644\u0648\u062F worker.js <span class="bnote">(@@SIZE@@)</span></a>
    <a class="btn btn-s" href="/gh/readme.md" target="_blank">\u{1F4C4} \u0645\u0634\u0627\u0647\u062F\u0647 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u06A9\u0627\u0645\u0644 (README)</a>
  </div>
  <div class="card">
    <h2>\u{1F916} \u0646\u0635\u0628 \u0628\u0627 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC z.ai \u2014 \u0641\u0642\u0637 \u06F3 \u0642\u062F\u0645</h2>
    <ol>
      <li>\u0628\u0647 <b>dash.cloudflare.com</b> \u0628\u0631\u0648\u06CC\u062F \u0648 \u06CC\u06A9 <b>API Token</b> \u0628\u0633\u0627\u0632\u06CC\u062F (\u0645\u062C\u0648\u0632\u0647\u0627: <b>Workers Scripts : Edit</b> \u0648 <b>Workers KV Storage : Edit</b>).</li>
      <li>\u0648\u0627\u0631\u062F <b>z.ai</b> \u0634\u0648\u06CC\u062F \u0648 \u0641\u0627\u06CC\u0644 <b>worker.js</b> \u0631\u0627 \u0628\u0647 \u0647\u0645\u0631\u0627\u0647 \u062A\u0648\u06A9\u0646 \u06A9\u0644\u0627\u062F\u0641\u0644\u0631 \u0628\u0647 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC \u0628\u062F\u0647\u06CC\u062F.</li>
      <li>\u0628\u0647 \u0622\u0646 \u0628\u06AF\u0648\u06CC\u06CC\u062F: <b>\xAB\u067E\u0646\u0644 \u0631\u0627 \u0628\u0631\u0627\u06CC\u0645 \u0628\u0627\u0644\u0627 \u0628\u06CC\u0627\u0648\u0631 \u0648 \u0644\u06CC\u0646\u06A9 \u0628\u062F\u0647\xBB</b> \u2014 \u0628\u0642\u06CC\u0647\u200C\u06CC \u06A9\u0627\u0631 \u0628\u0627 \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC \u0627\u0633\u062A.</li>
    </ol>
  </div>
  <div class="card">
    <h2>\u{1F4E2} \u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC</h2>
    <a class="btn tg" href="@@TG@@" target="_blank">\u2708\uFE0F \u0639\u0636\u0648\u06CC\u062A \u062F\u0631 \u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645</a>
  </div>
  <div class="note">\u{1F4A1} \u0627\u06AF\u0631 \u06AF\u06CC\u062A\u200C\u0647\u0627\u0628 \u0628\u0631\u0627\u06CC \u0634\u0645\u0627 \u062E\u0637\u0627\u06CC <b>404</b> \u0646\u0634\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F\u060C \u0645\u0634\u06A9\u0644 \u0627\u0632 \u0641\u0627\u06CC\u0644 \u0646\u06CC\u0633\u062A \u2014 \u062D\u0633\u0627\u0628 \u06AF\u06CC\u062A\u200C\u0647\u0627\u0628\u0650 \u0635\u0627\u062D\u0628 \u0631\u06CC\u067E\u0648 \u0645\u0645\u06A9\u0646 \u0627\u0633\u062A \u0645\u0648\u0642\u062A\u0627\u064B \u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u062F\u06CC\u062F\u06A9\u0646\u0646\u062F\u06AF\u0627\u0646 \u0645\u062E\u0641\u06CC \u0634\u062F\u0647 \u0628\u0627\u0634\u062F. \u0627\u0632 \u0647\u0645\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0647\u0645\u06CC\u0634\u0647 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0622\u062E\u0631\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0631\u0627 \u062F\u0627\u0646\u0644\u0648\u062F \u06A9\u0646\u06CC\u062F.</div>
  <div class="foot">MASTER YOUSEF Panel v@@VER@@ \u2014 \u0627\u062C\u0631\u0627 \u0631\u0648\u06CC Cloudflare Workers</div>
</div>
</body>
</html>`;
    __name(Ba, "Ba");
    __name(La, "La");
    __name(qa, "qa");
    O = [{
      u: "vpnstan1",
      t: "\u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC MASTER YOUSEF"
    }];
    Xt = "Kmnbvczx0090";
    X = [{
      e: "\u{1F451}",
      role: "\u0633\u0627\u0632\u0646\u062F\u0647 \u0631\u0628\u0627\u062A \u0648 \u067E\u0646\u0644 MASTER YOUSEF",
      id: "Kmnbvczx0090"
    }];
    V = {
      quota: 5368709120,
      days: 20,
      label: "\u06F5 \u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A",
      daysLabel: "\u06F2\u06F0 \u0631\u0648\u0632"
    };
    A = 100;
    Xe = 3;
    ut = [{
      q: "\u0628\u0632\u0631\u06AF\u200C\u062A\u0631\u06CC\u0646 \u0633\u06CC\u0627\u0631\u0647\u200C\u06CC \u0645\u0646\u0638\u0648\u0645\u0647\u200C\u06CC \u0634\u0645\u0633\u06CC \u06A9\u062F\u0627\u0645 \u0627\u0633\u062A\u061F",
      a: ["\u0645\u0634\u062A\u0631\u06CC", "\u0632\u0645\u06CC\u0646", "\u0645\u0631\u06CC\u062E", "\u0632\u0647\u0631\u0647"],
      c: 0
    }, {
      q: "\u06A9\u062F\u0627\u0645 \u067E\u0631\u0648\u062A\u06A9\u0644 \u0628\u0631\u0627\u06CC \u0639\u0628\u0648\u0631 \u0627\u0632 \u062A\u062D\u0631\u06CC\u0645 \u0648 \u0641\u06CC\u0644\u062A\u0631\u06CC\u0646\u06AF \u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u061F",
      a: ["FTP", "VLESS", "SMTP", "SNMP"],
      c: 1
    }, {
      q: "\u067E\u0627\u06CC\u062A\u062E\u062A \u0698\u0627\u067E\u0646 \u06A9\u062F\u0627\u0645 \u0634\u0647\u0631 \u0627\u0633\u062A\u061F",
      a: ["\u0627\u0648\u0633\u0627\u06A9\u0627", "\u06A9\u06CC\u0648\u062A\u0648", "\u062A\u0648\u06A9\u06CC\u0648", "\u0633\u0626\u0648\u0644"],
      c: 2
    }, {
      q: "\u0633\u0627\u0632\u0646\u062F\u06AF\u0627\u0646 \u067E\u06CC\u0627\u0645\u200C\u0631\u0633\u0627\u0646 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0627\u0647\u0644 \u06A9\u062F\u0627\u0645 \u06A9\u0634\u0648\u0631 \u0647\u0633\u062A\u0646\u062F\u061F",
      a: ["\u0631\u0648\u0633\u06CC\u0647", "\u0622\u0645\u0631\u06CC\u06A9\u0627", "\u0622\u0644\u0645\u0627\u0646", "\u062A\u0631\u06A9\u06CC\u0647"],
      c: 0
    }, {
      q: "\u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u06CC\u0646 \u062D\u06CC\u0648\u0627\u0646 \u062E\u0634\u06A9\u06CC \u06A9\u062F\u0627\u0645 \u0627\u0633\u062A\u061F",
      a: ["\u0634\u06CC\u0631", "\u0627\u0633\u0628", "\u0622\u0647\u0648", "\u06CC\u0648\u0632\u067E\u0644\u0646\u06AF"],
      c: 3
    }, {
      q: "\u062A\u062E\u0635\u0635 \u0627\u0635\u0644\u06CC \u0634\u0631\u06A9\u062A Cloudflare \u0686\u06CC\u0633\u062A\u061F",
      a: ["\u0628\u0627\u0632\u06CC \u0645\u0648\u0628\u0627\u06CC\u0644\u06CC", "\u0632\u06CC\u0631\u0633\u0627\u062E\u062A \u0648\u0628 \u0648 CDN", "\u0634\u0628\u06A9\u0647\u200C\u06CC \u0627\u062C\u062A\u0645\u0627\u0639\u06CC", "\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0622\u0646\u0644\u0627\u06CC\u0646"],
      c: 1
    }, {
      q: "\u0647\u0631 \u062A\u06CC\u0645 \u0641\u0648\u062A\u0628\u0627\u0644 \u0686\u0646\u062F \u0628\u0627\u0632\u06CC\u06A9\u0646 \u062F\u0631 \u0632\u0645\u06CC\u0646 \u062F\u0627\u0631\u062F\u061F",
      a: ["\u06F9", "\u06F1\u06F0", "\u06F1\u06F1", "\u06F1\u06F2"],
      c: 2
    }, {
      q: "V2Ray \u0628\u0647 \u06A9\u062F\u0627\u0645 \u062F\u0633\u062A\u0647 \u0627\u0632 \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631\u0647\u0627 \u062A\u0639\u0644\u0642 \u062F\u0627\u0631\u062F\u061F",
      a: ["\u0627\u0628\u0632\u0627\u0631 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0648 \u0641\u06CC\u0644\u062A\u0631\u0634\u06A9\u0646", "\u0645\u062C\u0645\u0648\u0639\u0647\u200C\u06CC \u0622\u0641\u06CC\u0633", "\u0628\u0627\u0632\u06CC \u0622\u0646\u0644\u0627\u06CC\u0646", "\u0633\u06CC\u0633\u062A\u0645\u200C\u0639\u0627\u0645\u0644"],
      c: 0
    }, {
      q: "\u0628\u0632\u0631\u06AF\u200C\u062A\u0631\u06CC\u0646 \u0627\u0642\u06CC\u0627\u0646\u0648\u0633 \u062C\u0647\u0627\u0646 \u06A9\u062F\u0627\u0645 \u0627\u0633\u062A\u061F",
      a: ["\u0627\u0637\u0644\u0633", "\u0647\u0646\u062F", "\u0645\u0646\u062C\u0645\u062F \u0634\u0645\u0627\u0644\u06CC", "\u0622\u0631\u0627\u0645"],
      c: 3
    }, {
      q: "\u06A9\u062F\u0627\u0645\u200C\u06CC\u06A9 \u062C\u0632\u06CC\u0631\u0647 \u0646\u06CC\u0633\u062A\u061F",
      a: ["\u0642\u0628\u0631\u0633", "\u0647\u0644\u0646\u062F", "\u0628\u062D\u0631\u06CC\u0646", "\u0645\u0627\u0644\u062A"],
      c: 1
    }];
    __name(v, "v");
    __name(Aa, "Aa");
    __name(Ea, "Ea");
    __name(We, "We");
    __name(le, "le");
    __name(Pt, "Pt");
    __name(de, "de");
    __name(Pa, "Pa");
    __name(vt, "vt");
    __name(at, "at");
    __name(H, "H");
    __name(za, "za");
    __name(Dt, "Dt");
    __name(pe, "pe");
    __name(Ye, "Ye");
    __name(ja, "ja");
    __name(Ra, "Ra");
    __name(Ze, "Ze");
    __name(zt, "zt");
    __name(Da, "Da");
    __name(Je, "Je");
    __name(tr, "tr");
    __name(Ia, "Ia");
    __name(Na, "Na");
    __name(tt, "tt");
    __name(er, "er");
    __name(rr, "rr");
    __name(ar, "ar");
    __name(nr, "nr");
    __name(Oa, "Oa");
    __name(Ua, "Ua");
    __name(Ha, "Ha");
    __name(Ga, "Ga");
    __name(Va, "Va");
    __name(ir, "ir");
    __name(ct, "ct");
    __name(Ka, "Ka");
    Wt = null;
    __name(Fa, "Fa");
    __name(or, "or");
    __BASE = "";
    $a = /* @__PURE__ */ __name(async (_0x22d6aa, _0xeadb5d, _0x407d1d) => {
      try {
        __BASE = "https://" + String(_0xeadb5d.PUBLIC_URL || new URL(_0x22d6aa.url).host).replace(/^https?:\/\//, "").replace(/\/+$/, "");
      } catch {
      }
      await sr();
      Dr(_0xeadb5d);
      Hr();
      Be(_0xeadb5d, _0x407d1d);
      let _0x557400;
      try {
        _0x557400 = new URL(_0x22d6aa.url);
      } catch {
        return new Response("bad request", {
          status: 400
        });
      }
      try {
        if (_0x557400.pathname === "/health") {
          if (_0x557400.searchParams.get("dbg") === "do") {
            let _0x2eb695 = Date.now();
            let _0x1256a2 = false;
            let _0x552c7a = "";
            let _0x430302 = null;
            let _0xf0b6d0 = null;
            try {
              let _0x17d3ab = ht(_0xeadb5d);
              _0x1256a2 = !!_0x17d3ab;
              if (_0x17d3ab) {
                _0x430302 = await (await _0x17d3ab.fetch("https://do/snapshot")).json();
                _0xf0b6d0 = await (await _0x17d3ab.fetch("https://do/acquire?uuid=__dbg__&max=2")).json();
                if (_0xf0b6d0 && _0xf0b6d0.token) {
                  await _0x17d3ab.fetch("https://do/release?token=" + encodeURIComponent(_0xf0b6d0.token));
                }
              }
            } catch (_0x107335) {
              _0x552c7a = String(_0x107335 && _0x107335.message || _0x107335);
            }
            return g({
              ok: true,
              dbg: "do",
              stubOk: _0x1256a2,
              err: _0x552c7a,
              snap: _0x430302,
              acq: _0xf0b6d0,
              ms: Date.now() - _0x2eb695
            });
          }
          if (_0x557400.searchParams.get("dbg") === "doreset") {
            let _0x1fb1b3 = "";
            try {
              let _0x18162e = ht(_0xeadb5d);
              if (_0x18162e) {
                await _0x18162e.fetch("https://do/reset");
              }
            } catch (_0x1d1909) {
              _0x1fb1b3 = String(_0x1d1909 && _0x1d1909.message || _0x1d1909);
            }
            const _0x4f25f7 = {
              ok: !_0x1fb1b3,
              reset: !_0x1fb1b3,
              err: _0x1fb1b3
            };
            return g(_0x4f25f7);
          }
          return g({
            ok: true,
            app: It,
            version: N,
            time: Date.now(),
            colo: _0x22d6aa.cf && _0x22d6aa.cf.colo || ""
          });
        }
        if ((_0x22d6aa.headers.get("upgrade") || "").toLowerCase() === "websocket") {
          return De(_0x22d6aa, _0xeadb5d, _0x407d1d);
        }
        if (_0x557400.pathname === "/gh" || _0x557400.pathname === "/gh/") {
          return Ba(_0xeadb5d);
        }
        if (_0x557400.pathname.indexOf("/gh/") === 0) {
          return La(_0xeadb5d, _0x557400.pathname.slice(4));
        }
        if (_0x557400.pathname.indexOf("/tgbot/") === 0) {
          return await qa(_0x22d6aa, _0x557400, _0xeadb5d);
        }
        let _0x2dc5e2 = await ce(_0xeadb5d);
        let _0x2a542c = await I(_0xeadb5d);
        if (_0x557400.pathname === "/sub" || _0x557400.pathname.indexOf("/sub/") === 0) {
          return await $e(_0x22d6aa, _0x557400, _0xeadb5d, _0x2dc5e2, _0x2a542c);
        } else if (_0x557400.pathname.indexOf("/api/") === 0) {
          return await Qe(_0x22d6aa, _0x557400, _0xeadb5d, _0x2dc5e2, _0x2a542c, _0x407d1d);
        } else if (_0x557400.pathname === "/" || _0x557400.pathname === "/panel" || _0x557400.pathname === "/index.html") {
          return or(_0x22d6aa);
        } else if (_0x557400.pathname === "/favicon.ico") {
          return new Response(null, {
            status: 204
          });
        } else {
          return new Response("Not Found", {
            status: 404
          });
        }
      } catch (_0x2232ef) {
        console.log("[master-yousef] fatal " + (_0x2232ef && _0x2232ef.message || _0x2232ef));
        return g({
          error: "internal error"
        }, 500);
      }
    }, "$a");
    ur = null;
    __name(Xa, "Xa");
    __name(sr, "sr");
    sr().catch(function() {
    });
    _0x34845a = {
      fetch: $a
    };
    sn = _0x34845a;
    core_default = sn;
  }
});

// acct-inject.js
var ACCT_JS;
var init_acct_inject = __esm({
  "acct-inject.js"() {
    ACCT_JS = `
(function(){
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function showCred(c){
    var m=el('div');m.id='mysCredModal';m.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;font-family:Vazirmatn,Tahoma,sans-serif;direction:rtl';
    var b=el('div');b.style.cssText='background:#140909;border:1px solid #d4af37;border-radius:16px;max-width:440px;width:100%;padding:20px;color:#f5ecd6';
    b.appendChild(el('h3',null,'\u{1F43A} \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0633\u0627\u062E\u062A\u0647 \u0634\u062F')).style.cssText='margin:0 0 8px;color:#f0d060';
    var d=el('div');d.style.cssText='background:#000;border:1px dashed #d4af37;border-radius:10px;padding:10px;direction:ltr;text-align:left;word-break:break-all;font-size:14px';
    d.appendChild(el('div',null,'\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC: '+c.username));d.appendChild(el('div',null,'\u0631\u0645\u0632 \u0639\u0628\u0648\u0631: '+c.password));d.appendChild(el('div',null,'\u0644\u06CC\u0646\u06A9 \u0648\u0631\u0648\u062F: '+c.loginUrl));b.appendChild(d);
    var w=el('p',null,'\u26A0 \u0627\u06CC\u0646 \u0631\u0645\u0632 \u0641\u0642\u0637 \u0647\u0645\u06CC\u0646 \u06CC\u06A9\u200C\u0628\u0627\u0631 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0647\u0645\u06CC\u0646 \u062D\u0627\u0644\u0627 \u06A9\u067E\u06CC \u06A9\u0646\u06CC\u062F.');w.style.cssText='color:#f0b429;font-size:13px';b.appendChild(w);
    var cp=el('button',null,'\u06A9\u067E\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0631\u0648\u062F');var cl=el('button',null,'\u0628\u0633\u062A\u0646');
    [cp,cl].forEach(function(x){x.style.cssText='margin-inline-end:8px;padding:9px 14px;border-radius:10px;border:0;cursor:pointer;font:inherit;font-weight:700;background:#d4af37;color:#1a1204'});
    cl.style.background='#333';cl.style.color='#fff';
    cp.onclick=function(){var t='\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC: '+c.username+'\\n\u0631\u0645\u0632 \u0639\u0628\u0648\u0631: '+c.password+'\\n\u0644\u06CC\u0646\u06A9 \u0648\u0631\u0648\u062F: '+c.loginUrl;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent='\u06A9\u067E\u06CC \u0634\u062F \u2713'},function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');cp.textContent='\u06A9\u067E\u06CC \u0634\u062F \u2713'}catch(e){}document.body.removeChild(a)})};
    cl.onclick=function(){document.body.removeChild(m)};
    b.appendChild(cp);b.appendChild(cl);m.appendChild(b);document.body.appendChild(m);
  }
  var of=window.fetch;
  if(of){window.fetch=function(i,o){var p=of.apply(this,arguments);
    try{var u=typeof i==='string'?i:(i&&i.url)||'';var mth=((o&&o.method)||(i&&i.method)||'GET').toUpperCase();
      if(mth==='POST'&&/\\/api\\/users$/.test(u.split('?')[0])){p.then(function(r){return r.clone().json()}).then(function(j){if(j&&j.account&&j.account.password)showCred(j.account)}).catch(function(){})}
    }catch(e){}return p}}
  function addBtn(){
    if(document.getElementById('mysAcctBtn'))return;
    var a=document.createElement('a');a.id='mysAcctBtn';a.href='/_my/accounts';a.textContent='\u{1F465} \u062D\u0633\u0627\u0628\u200C\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646';
    a.style.cssText='position:fixed;bottom:16px;left:16px;z-index:2147483000;padding:10px 16px;border-radius:12px;background:linear-gradient(180deg,#f0d060,#d4af37 55%,#8a6a12);color:#1a1204;font:700 13px Vazirmatn,Tahoma,sans-serif;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.5)';
    document.body.appendChild(a)}
  function check(){fetch('/api/session',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){var b=document.getElementById('mysAcctBtn');if(j&&j.authed){addBtn()}else if(b){b.remove()}}).catch(function(){})}
  check();setInterval(check,15000);
})();
`;
  }
});

// main.js
var main_exports = {};
__export(main_exports, {
  LiveCounter: () => LiveCounter,
  default: () => core_default
});
import { connect as Wa2 } from "cloudflare:sockets";
function jout(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
}
async function readBody(req) {
  try {
    return await req.json();
  } catch (e) {
    return {};
  }
}
async function kvGet(env, key, dflt) {
  if (!env || !env.KV) return dflt;
  try {
    const v2 = await env.KV.get(key);
    if (v2 == null) return dflt;
    return JSON.parse(v2);
  } catch (e) {
    return dflt;
  }
}
async function kvSet(env, key, val) {
  if (!env || !env.KV) return false;
  try {
    await env.KV.put(key, JSON.stringify(val));
    return true;
  } catch (e) {
    return false;
  }
}
function randToken(n) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let s = "";
  const rb = new Uint8Array(n || 24);
  crypto.getRandomValues(rb);
  for (let i = 0; i < rb.length; i++) s += chars[rb[i] % chars.length];
  return s;
}
async function isAdmin(req, env, ctx, originalFetch) {
  try {
    const sub = new Request(new URL("/api/session", req.url), { method: "GET", headers: req.headers });
    const r = await originalFetch.call(null, sub, env, ctx);
    const j = await r.json();
    return !!(j && j.authed);
  } catch (e) {
    return false;
  }
}
async function getWolfState(env) {
  const s = await kvGet(env, "wolf_state", null);
  if (!s) return JSON.parse(JSON.stringify(DEFAULT_WOLF_STATE));
  return Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_WOLF_STATE)), s);
}
async function saveWolfState(env, s) {
  s._updatedAt = Date.now();
  await kvSet(env, "wolf_state", s);
}
async function computeStats(env) {
  const users = await kvGet(env, "panel_users", { users: [] });
  const list = users.users || [];
  const now = Date.now();
  let total = list.length, active = 0, expired = 0, nearExpiry = 0, disabled = 0;
  for (const u of list) {
    if (!u.enabled) {
      disabled++;
      continue;
    }
    if (u.expiry && u.expiry < now) {
      expired++;
      continue;
    }
    active++;
    if (u.expiry && u.expiry - now < 3 * 864e5) nearExpiry++;
  }
  return { total, active, expired, nearExpiry, disabled };
}
function statusPageHTML(state) {
  const maintOn = state.maint && state.maint.on;
  const status = maintOn ? "under-maintenance" : "operational";
  const color = maintOn ? "#ef4444" : "#22c55e";
  const title = maintOn ? "\u{1F6E0} \u062F\u0631 \u062D\u0627\u0644 \u062A\u0639\u0645\u06CC\u0631" : "\u{1F7E2} \u0633\u0631\u0648\u06CC\u0633 \u0628\u0631\u0642\u0631\u0627\u0631 \u0627\u0633\u062A";
  const msg = maintOn ? state.maint.text || "\u062F\u0631 \u062D\u0627\u0644 \u062A\u0639\u0645\u06CC\u0631 \u0648 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC. \u0644\u0637\u0641\u0627\u064B \u0686\u0646\u062F \u062F\u0642\u06CC\u0642\u0647 \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F." : "\u0647\u0645\u0647\u200C\u06CC \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627 \u0628\u0647\u200C\u062F\u0631\u0633\u062A\u06CC \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F.";
  return `<!doctype html>
<html lang="fa" dir="rtl"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>\u0648\u0636\u0639\u06CC\u062A \u0633\u0631\u0648\u06CC\u0633 \u2014 MASTER YOUSEF WOLF EMPIRE</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 30% 20%, #1a0a2a, #050018);
  font-family:'Vazirmatn',system-ui,sans-serif;color:#efe6ff;padding:20px}
.card{max-width:480px;width:100%;text-align:center;
  background:rgba(28,12,55,.72);border:1px solid rgba(168,85,247,.3);
  border-radius:24px;padding:36px 24px;backdrop-filter:blur(20px);
  box-shadow:0 18px 60px rgba(0,0,0,.6),0 0 0 1px rgba(168,85,247,.15)}
.logo{font-size:48px;margin-bottom:8px}
.title{font-size:22px;font-weight:800;background:linear-gradient(135deg,#fbbf24,#a855f7);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px}
.sub{font-size:12px;color:#a896c8;letter-spacing:3px;margin-bottom:24px}
.dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:${color};box-shadow:0 0 14px ${color};margin-left:6px;vertical-align:middle}
.status{font-size:18px;font-weight:700;margin-bottom:12px}
.msg{font-size:13.5px;color:#c4b8e0;line-height:1.7;margin-bottom:24px}
.footer{font-size:11px;color:#7a6890;margin-top:18px;border-top:1px solid rgba(168,85,247,.15);padding-top:14px}
.btn{display:inline-block;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;text-decoration:none;padding:10px 22px;border-radius:12px;font-size:13px;margin-top:8px}
</style></head>
<body>
<div class="card">
  <div class="logo">\u{1F451}\u{1F43A}</div>
  <div class="title">MASTER YOUSEF</div>
  <div class="sub">W O L F &nbsp; E M P I R E</div>
  <div class="status"><span class="dot"></span>${title}</div>
  <div class="msg">${msg}</div>
  <a class="btn" href="https://t.me/vpnstan1">\u0639\u0636\u0648\u06CC\u062A \u062F\u0631 \u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC</a>
  <div class="footer">\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0628\u0627 \u0642\u062F\u0631\u062A \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641 \u{1F43A}<br>Powered by MASTER YOUSEF WOLF EMPIRE</div>
</div>
<script>setTimeout(function(){location.reload();},30000);<\/script>
</body></html>`;
}
function viewerPageHTML(stats, state) {
  const lines = [];
  lines.push('<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>\u0646\u0645\u0627\u06CC \u0647\u0645\u06A9\u0627\u0631 \u2014 MASTER YOUSEF</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"><style>');
  lines.push("*{box-sizing:border-box;margin:0;padding:0}body{background:radial-gradient(circle at 30% 20%,#1a0a2a,#050018);min-height:100vh;font-family:Vazirmatn,system-ui,sans-serif;color:#efe6ff;padding:20px}.wrap{max-width:720px;margin:0 auto}.head{text-align:center;padding:24px 0}.head h1{font-size:24px;background:linear-gradient(135deg,#fbbf24,#a855f7);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:14px}.card{background:rgba(28,12,55,.72);border:1px solid rgba(168,85,247,.3);border-radius:14px;padding:16px;text-align:center}.card .v{font-size:24px;font-weight:800;color:#c084fc}.card .k{font-size:11px;color:#a896c8;margin-top:4px}.foot{text-align:center;color:#7a6890;font-size:11px;margin-top:24px}");
  lines.push('</style></head><body><div class="wrap"><div class="head"><h1>\u{1F451} \u0646\u0645\u0627\u06CC \u0647\u0645\u06A9\u0627\u0631 MASTER YOUSEF</h1></div>');
  lines.push('<div class="grid">');
  lines.push(`<div class="card"><div class="v">${stats.total}</div><div class="k">\u06A9\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</div></div>`);
  lines.push(`<div class="card"><div class="v">${stats.active}</div><div class="k">\u0641\u0639\u0627\u0644</div></div>`);
  lines.push(`<div class="card"><div class="v">${stats.expired}</div><div class="k">\u0645\u0646\u0642\u0636\u06CC</div></div>`);
  lines.push(`<div class="card"><div class="v">${stats.nearExpiry}</div><div class="k">\u0646\u0632\u062F\u06CC\u06A9 \u0627\u0646\u0642\u0636\u0627</div></div>`);
  lines.push(`<div class="card"><div class="v">${stats.disabled}</div><div class="k">\u063A\u06CC\u0631\u0641\u0639\u0627\u0644</div></div>`);
  lines.push(`<div class="card"><div class="v">${(state.tickets || []).filter((t) => t.status === "open").length}</div><div class="k">\u062A\u06CC\u06A9\u062A \u0628\u0627\u0632</div></div>`);
  lines.push(`</div><div class="foot">\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0628\u0627 \u0642\u062F\u0631\u062A \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641 \u{1F43A} \u2014 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC</div></div></body></html>`);
  return lines.join("");
}
async function handleTgBot(req, env, ctx) {
  const update = await readBody(req);
  const msg = update.message || update.callback_query && (update.callback_query.message && Object.assign({}, update.callback_query.message, { text: "", from: update.callback_query.from, callback: update.callback_query.data })) || null;
  if (!msg || !msg.from) return jout({ ok: true });
  const TOKEN = env.TG_BOT_TOKEN || "";
  const ADMIN_ID = parseInt(env.TG_ADMIN_ID || "0", 10);
  const fromId = msg.from.id;
  const isAdmin2 = fromId === ADMIN_ID;
  const text = msg.text || "";
  async function tgReply(chatId, txt, keyboard) {
    if (!TOKEN) return;
    const body2 = { chat_id: chatId, text: txt, parse_mode: "HTML" };
    if (keyboard) body2.reply_markup = keyboard;
    try {
      await fetch("https://api.telegram.org/bot" + TOKEN + "/sendMessage", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body2) });
    } catch (e) {
    }
  }
  __name(tgReply, "tgReply");
  async function tgAnswerCallback(cbId, txt) {
    if (!TOKEN || !cbId) return;
    try {
      await fetch("https://api.telegram.org/bot" + TOKEN + "/answerCallbackQuery", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ callback_query_id: cbId, text: txt }) });
    } catch (e) {
    }
  }
  __name(tgAnswerCallback, "tgAnswerCallback");
  if (update.callback_query) {
    const cb = update.callback_query;
    const data = cb.data || "";
    const cbId = cb.id;
    if (data.startsWith("approve:") || data.startsWith("reject:")) {
      const oid = data.split(":")[1];
      const st2 = await getWolfState(env);
      const o = (st2.orders || []).find((x) => x.id === oid);
      if (o) {
        o.status = data.startsWith("approve:") ? "approved" : "rejected";
        o.atResolved = Date.now();
        await saveWolfState(env, st2);
        await tgAnswerCallback(cbId, o.status === "approved" ? "\u062A\u0623\u06CC\u06CC\u062F \u0634\u062F" : "\u0631\u062F \u0634\u062F");
        await tgReply(cb.message.chat.id, "\u2705 \u0633\u0641\u0627\u0631\u0634 #" + oid + " \u0648\u0636\u0639\u06CC\u062A \u0634\u062F: " + o.status);
      } else {
        await tgAnswerCallback(cbId, "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F");
      }
      return jout({ ok: true });
    }
  }
  if (text.startsWith("/start")) {
    const arg = text.slice(6).trim();
    if (arg && arg.startsWith("link_")) {
      const subId = arg.slice(5);
      const st2 = await getWolfState(env);
      st2.aiRate = st2.aiRate || {};
      st2.aiRate["tg_" + fromId] = st2.aiRate["tg_" + fromId] || {};
      st2.aiRate["tg_" + fromId].subId = subId;
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u2705 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0634\u0645\u0627 \u0648\u0635\u0644 \u0634\u062F.\n/me \u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646 \u0648\u0636\u0639\u06CC\u062A.");
    } else {
      const welcome = isAdmin2 ? "\u{1F43A} \u0633\u0644\u0627\u0645 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641!\n/stats /users /health /maint /kill /announce /tickets /viewer" : "\u{1F43A} \u0628\u0647 \u0631\u0628\u0627\u062A MASTER YOUSEF \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F.\n\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062E\u0648\u062F \u0631\u0627 \u0628\u0641\u0631\u0633\u062A\u06CC\u062F \u062A\u0627 \u0648\u0635\u0644 \u0634\u0648\u06CC\u062F.";
      await tgReply(msg.chat.id, welcome);
    }
    return jout({ ok: true });
  }
  if (text.startsWith("http") && text.indexOf("/sub") !== -1) {
    const m = text.match(/token=([a-f0-9]+)/i);
    if (m) {
      const st2 = await getWolfState(env);
      st2.aiRate = st2.aiRate || {};
      st2.aiRate["tg_" + fromId] = st2.aiRate["tg_" + fromId] || {};
      st2.aiRate["tg_" + fromId].subToken = m[1];
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u2705 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0648\u0635\u0644 \u0634\u062F. /me \u0628\u0631\u0627\u06CC \u0648\u0636\u0639\u06CC\u062A.");
      return jout({ ok: true });
    }
  }
  if (!isAdmin2) {
    if (text === "/me") {
      const st2 = await getWolfState(env);
      const u = (st2.aiRate || {})["tg_" + fromId] || {};
      if (!u.subToken) {
        await tgReply(msg.chat.id, "\u0627\u0628\u062A\u062F\u0627 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062E\u0648\u062F \u0631\u0627 \u0628\u0641\u0631\u0633\u062A\u06CC\u062F.");
        return jout({ ok: true });
      }
      const users = await kvGet(env, "panel_users", { users: [] });
      const usr = (users.users || []).find((x) => x.subToken === u.subToken);
      if (!usr) {
        await tgReply(msg.chat.id, "\u06A9\u0627\u0631\u0628\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F.");
        return jout({ ok: true });
      }
      const now = Date.now();
      const daysLeft = usr.expiry ? Math.max(0, Math.ceil((usr.expiry - now) / 864e5)) : "\u0646\u0627\u0645\u062D\u062F\u0648\u062F";
      const usedGB = ((usr.used || 0) / 1073741824).toFixed(2);
      const totalGB = usr.quota ? (usr.quota / 1073741824).toFixed(0) + "GB" : "\u0646\u0627\u0645\u062D\u062F\u0648\u062F";
      await tgReply(msg.chat.id, "\u{1F4CA} \u0648\u0636\u0639\u06CC\u062A \u0627\u0634\u062A\u0631\u0627\u06A9 \u0634\u0645\u0627:\n\u{1F464} \u0646\u0627\u0645: " + usr.name + "\n\u23F1 \u0631\u0648\u0632 \u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647: " + daysLeft + "\n\u{1F4C8} \u0645\u0635\u0631\u0641: " + usedGB + "/" + totalGB + "\n" + (usr.enabled ? "\u{1F7E2} \u0641\u0639\u0627\u0644" : "\u{1F534} \u063A\u06CC\u0631\u0641\u0639\u0627\u0644"));
      return jout({ ok: true });
    }
    if (text === "/plans") {
      await tgReply(msg.chat.id, "\u{1F4CB} \u067E\u0644\u0646\u200C\u0647\u0627:\n" + (env.PLANS || "\u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F."));
      return jout({ ok: true });
    }
    if (text.startsWith("/ticket")) {
      const t = text.slice(7).trim();
      if (!t) {
        await tgReply(msg.chat.id, "\u0645\u062A\u0646 \u062A\u06CC\u06A9\u062A \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F: /ticket \u0645\u062A\u0646");
        return jout({ ok: true });
      }
      const st2 = await getWolfState(env);
      const id = "T" + Date.now().toString(36);
      st2.tickets = st2.tickets || [];
      st2.tickets.push({ id, user: "tg_" + fromId, subject: t, status: "open", messages: [{ from: "user", text: t, at: Date.now() }], at: Date.now() });
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u2705 \u062A\u06CC\u06A9\u062A \u062B\u0628\u062A \u0634\u062F. \u0634\u0645\u0627\u0631\u0647: " + id);
      if (ADMIN_ID) await tgReply(ADMIN_ID, "\u{1F3AB} \u062A\u06CC\u06A9\u062A \u062C\u062F\u06CC\u062F #" + id + " \u0627\u0632 tg_" + fromId + ":\n" + t);
      return jout({ ok: true });
    }
    if (text === "/trial") {
      const st2 = await getWolfState(env);
      st2.orders = st2.orders || [];
      const oid = "O" + Date.now().toString(36);
      st2.orders.push({ id: oid, user: "tg_" + fromId, plan: "trial", at: Date.now(), status: "pending" });
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u06A9\u0627\u0646\u062A \u062A\u0633\u062A \u062B\u0628\u062A \u0634\u062F. \u0645\u0646\u062A\u0638\u0631 \u062A\u0623\u06CC\u06CC\u062F \u0627\u062F\u0645\u06CC\u0646 \u0628\u0645\u0627\u0646\u06CC\u062F.");
      const kb = { inline_keyboard: [[{ text: "\u2705 \u062A\u0623\u06CC\u06CC\u062F", callback_data: "approve:" + oid }, { text: "\u274C \u0631\u062F", callback_data: "reject:" + oid }]] };
      if (ADMIN_ID) await tgReply(ADMIN_ID, "\u{1F504} \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u06A9\u0627\u0646\u062A \u062A\u0633\u062A \u0627\u0632 tg_" + fromId + "\n\u0634\u0645\u0627\u0631\u0647 \u0633\u0641\u0627\u0631\u0634: " + oid, kb);
      return jout({ ok: true });
    }
    await tgReply(msg.chat.id, "\u062F\u0633\u062A\u0648\u0631 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0646\u0634\u062F\u0647. /me /plans /ticket /trial");
    return jout({ ok: true });
  }
  const parts = text.split(/\s+/);
  const cmd = parts[0];
  const arg1 = parts[1] || "";
  const arg2 = parts.slice(2).join(" ");
  if (cmd === "/stats") {
    const stats = await computeStats(env);
    await tgReply(msg.chat.id, "\u{1F4CA} \u0622\u0645\u0627\u0631 \u067E\u0646\u0644:\n\u{1F465} \u06A9\u0644: " + stats.total + "\n\u{1F7E2} \u0641\u0639\u0627\u0644: " + stats.active + "\n\u{1F534} \u0645\u0646\u0642\u0636\u06CC: " + stats.expired + "\n\u23F0 \u0646\u0632\u062F\u06CC\u06A9 \u0627\u0646\u0642\u0636\u0627: " + stats.nearExpiry + "\n\u{1F7E0} \u063A\u06CC\u0631\u0641\u0639\u0627\u0644: " + stats.disabled);
    return jout({ ok: true });
  }
  if (cmd === "/users") {
    const users = await kvGet(env, "panel_users", { users: [] });
    const q = arg1;
    const list = (users.users || []).filter((u) => !q || (u.name || "").includes(q));
    const lines = list.slice(0, 20).map((u) => {
      const days = u.expiry ? Math.max(0, Math.ceil((u.expiry - Date.now()) / 864e5)) : "\u221E";
      return "\u2022 " + u.name + " | " + (u.enabled ? "\u{1F7E2}" : "\u{1F534}") + " | " + days + " \u0631\u0648\u0632";
    });
    await tgReply(msg.chat.id, "\u{1F465} \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 (" + list.length + " \u0627\u0632 \u06A9\u0644):\n" + (lines.join("\n") || "\u2014"));
    return jout({ ok: true });
  }
  if (cmd === "/user") {
    const users = await kvGet(env, "panel_users", { users: [] });
    const u = (users.users || []).find((x) => x.name === arg1);
    if (!u) {
      await tgReply(msg.chat.id, "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F");
      return jout({ ok: true });
    }
    const days = u.expiry ? Math.max(0, Math.ceil((u.expiry - Date.now()) / 864e5)) : "\u221E";
    await tgReply(msg.chat.id, "\u{1F464} " + u.name + "\nUUID: <code>" + u.uuid + "</code>\n\u0631\u0648\u0632: " + days + "\n\u0645\u0635\u0631\u0641: " + ((u.used || 0) / 1073741824).toFixed(2) + "GB\n\u0648\u0636\u0639\u06CC\u062A: " + (u.enabled ? "\u{1F7E2} \u0641\u0639\u0627\u0644" : "\u{1F534} \u063A\u06CC\u0631\u0641\u0639\u0627\u0644"));
    return jout({ ok: true });
  }
  if (cmd === "/new") {
    const name = arg1;
    const days = parseInt(parts[2] || "0", 10);
    const gb = parseFloat(parts[3] || "0");
    const nosub = (parts[4] || "") === "nosub";
    if (!name) {
      await tgReply(msg.chat.id, "\u0627\u0633\u062A\u0641\u0627\u062F\u0647: /new name days gb [nosub]");
      return jout({ ok: true });
    }
    const users = await kvGet(env, "panel_users", { users: [] });
    if ((users.users || []).find((x) => x.name === name)) {
      await tgReply(msg.chat.id, "\u0646\u0627\u0645 \u062A\u06A9\u0631\u0627\u0631\u06CC");
      return jout({ ok: true });
    }
    const uuid = crypto.randomUUID();
    const subToken = randToken(20);
    const u = { name, uuid, subToken, quota: gb ? gb * 1073741824 : 0, expiry: days ? Date.now() + days * 864e5 : 0, speed: 0, ports: [], operator: "tg_" + fromId, fp: "chrome", maxConn: 10, enabled: true, note: "", createdAt: Date.now() };
    users.users = users.users || [];
    users.users.push(u);
    await kvSet(env, "panel_users", users);
    const subUrl2 = nosub ? "(\u0628\u062F\u0648\u0646 \u0633\u0627\u0628)" : "https://" + env.PUBLIC_URL + "/sub?token=" + subToken;
    await tgReply(msg.chat.id, "\u2705 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0633\u0627\u062E\u062A\u0647 \u0634\u062F:\n\u0646\u0627\u0645: " + name + "\nUUID: <code>" + uuid + "</code>\n\u0633\u0627\u0628: " + subUrl2);
    return jout({ ok: true });
  }
  if (cmd === "/extend") {
    const users = await kvGet(env, "panel_users", { users: [] });
    const u = (users.users || []).find((x) => x.name === arg1);
    if (!u) {
      await tgReply(msg.chat.id, "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F");
      return jout({ ok: true });
    }
    const days = parseInt(parts[2] || "0", 10);
    u.expiry = (u.expiry && u.expiry > Date.now() ? u.expiry : Date.now()) + days * 864e5;
    await kvSet(env, "panel_users", users);
    await tgReply(msg.chat.id, "\u2705 \u062A\u0645\u062F\u06CC\u062F \u0634\u062F: " + arg1 + " +" + days + " \u0631\u0648\u0632");
    return jout({ ok: true });
  }
  if (cmd === "/disable" || cmd === "/enable") {
    const users = await kvGet(env, "panel_users", { users: [] });
    const u = (users.users || []).find((x) => x.name === arg1);
    if (!u) {
      await tgReply(msg.chat.id, "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F");
      return jout({ ok: true });
    }
    u.enabled = cmd === "/enable";
    await kvSet(env, "panel_users", users);
    await tgReply(msg.chat.id, "\u2705 " + arg1 + " " + (u.enabled ? "\u0641\u0639\u0627\u0644" : "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644") + " \u0634\u062F");
    return jout({ ok: true });
  }
  if (cmd === "/health") {
    const stats = await computeStats(env);
    const now = Date.now();
    await tgReply(msg.chat.id, "\u{1FA7A} \u0633\u0644\u0627\u0645\u062A \u0633\u0631\u0648\u0631:\n\u2699\uFE0F Worker: \u{1F7E2} \u0633\u0627\u0644\u0645\n\u{1F465} \u06A9\u0627\u0631\u0628\u0631\u0627\u0646: " + stats.total + " (" + stats.active + " \u0641\u0639\u0627\u0644)\n\u23F1 \u0632\u0645\u0627\u0646: " + new Date(now).toLocaleString("fa-IR"));
    return jout({ ok: true });
  }
  if (cmd === "/backup") {
    const users = await kvGet(env, "panel_users", { users: [] });
    const st2 = await getWolfState(env);
    const payload = JSON.stringify({ users, wolf_state: st2, at: Date.now() }, null, 2);
    if (TOKEN && ADMIN_ID) {
      try {
        const form = new FormData();
        form.append("chat_id", ADMIN_ID);
        form.append("document", new Blob([payload], { type: "application/json" }), "wolf-backup-" + Date.now() + ".json");
        await fetch("https://api.telegram.org/bot" + TOKEN + "/sendDocument", { method: "POST", body: form });
      } catch (e) {
      }
    }
    await tgReply(msg.chat.id, "\u{1F4BE} \u0628\u06A9\u0627\u067E \u0633\u0627\u062E\u062A\u0647 \u0634\u062F \u0648 \u0628\u0647 \u0686\u062A \u0627\u062F\u0645\u06CC\u0646 \u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0634\u062F (" + payload.length + " bytes).");
    return jout({ ok: true });
  }
  if (cmd === "/orders") {
    const st2 = await getWolfState(env);
    const pend = (st2.orders || []).filter((o) => o.status === "pending");
    if (!pend.length) {
      await tgReply(msg.chat.id, "\u0633\u0641\u0627\u0631\u0634 \u0645\u0639\u0644\u0642\u06CC \u0646\u06CC\u0633\u062A.");
      return jout({ ok: true });
    }
    const kb = { inline_keyboard: pend.map((o) => [{ text: "\u2705 " + o.id, callback_data: "approve:" + o.id }, { text: "\u274C " + o.id, callback_data: "reject:" + o.id }]) };
    await tgReply(msg.chat.id, "\u{1F6D2} \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 (" + pend.length + "):", kb);
    return jout({ ok: true });
  }
  if (cmd === "/maint") {
    const st2 = await getWolfState(env);
    if (arg1 === "on") {
      st2.maint = { on: true, text: arg2 || "\u062F\u0631 \u062D\u0627\u0644 \u062A\u0639\u0645\u06CC\u0631 \u0648 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC", at: Date.now() };
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u{1F6E0} \u062D\u0627\u0644\u062A \u062A\u0639\u0645\u06CC\u0631 \u0641\u0639\u0627\u0644 \u0634\u062F");
    } else if (arg1 === "off") {
      st2.maint = { on: false, text: "", at: 0 };
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u2705 \u062D\u0627\u0644\u062A \u062A\u0639\u0645\u06CC\u0631 \u062E\u0627\u0645\u0648\u0634 \u0634\u062F");
    } else {
      await tgReply(msg.chat.id, "\u0627\u0633\u062A\u0641\u0627\u062F\u0647: /maint on|off [\u0645\u062A\u0646]");
    }
    return jout({ ok: true });
  }
  if (cmd === "/kill") {
    const st2 = await getWolfState(env);
    if (arg1 === "on" || arg1 === "off") {
      const users = await kvGet(env, "panel_users", { users: [] });
      if (arg1 === "on") {
        st2.kill = { on: true, savedEnabled: {}, at: Date.now() };
        (users.users || []).forEach((u) => {
          st2.kill.savedEnabled[u.name] = !!u.enabled;
          u.enabled = false;
        });
        await kvSet(env, "panel_users", users);
        await saveWolfState(env, st2);
        await tgReply(msg.chat.id, "\u{1F6D1} \u0647\u0645\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0634\u062F\u0646\u062F. /kill off \u0628\u0631\u0627\u06CC \u0628\u0631\u06AF\u0631\u062F\u0627\u0646\u062F\u0646.");
      } else {
        const saved = st2.kill.savedEnabled || {};
        (users.users || []).forEach((u) => {
          if (saved[u.name] !== void 0) u.enabled = saved[u.name];
        });
        await kvSet(env, "panel_users", users);
        st2.kill = { on: false, savedEnabled: {}, at: 0 };
        await saveWolfState(env, st2);
        await tgReply(msg.chat.id, "\u{1F50C} \u0648\u0636\u0639\u06CC\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0628\u0631\u06AF\u0631\u062F\u0627\u0646\u062F\u0647 \u0634\u062F.");
      }
    } else {
      await tgReply(msg.chat.id, "\u0627\u0633\u062A\u0641\u0627\u062F\u0647: /kill on|off");
    }
    return jout({ ok: true });
  }
  if (cmd === "/viewer") {
    const st2 = await getWolfState(env);
    if (arg1 === "new" || !st2.viewer || !st2.viewer.token) {
      st2.viewer = { token: randToken(28), at: Date.now() };
      await saveWolfState(env, st2);
    }
    await tgReply(msg.chat.id, "\u{1F50E} \u0644\u06CC\u0646\u06A9 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC:\nhttps://" + (env.PUBLIC_URL || req.headers.get("host")) + "/_my/view/" + st2.viewer.token);
    return jout({ ok: true });
  }
  if (cmd === "/announce") {
    const st2 = await getWolfState(env);
    if (arg1 === "off") {
      st2.announce = { on: false, text: "", at: 0 };
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u{1F4E3} \u0627\u0639\u0644\u0627\u0646 \u067E\u0627\u06A9 \u0634\u062F");
    } else if (arg2) {
      st2.announce = { on: true, text: arg2, at: Date.now() };
      await saveWolfState(env, st2);
      await tgReply(msg.chat.id, "\u{1F4E3} \u0627\u0639\u0644\u0627\u0646 \u062B\u0628\u062A \u0634\u062F");
    } else {
      await tgReply(msg.chat.id, "\u0627\u0633\u062A\u0641\u0627\u062F\u0647: /announce \u0645\u062A\u0646 \u06CC\u0627 /announce off");
    }
    return jout({ ok: true });
  }
  if (cmd === "/tickets") {
    const st2 = await getWolfState(env);
    const open = (st2.tickets || []).filter((t) => t.status === "open");
    if (!open.length) {
      await tgReply(msg.chat.id, "\u062A\u06CC\u06A9\u062A \u0628\u0627\u0632\u06CC \u0646\u06CC\u0633\u062A.");
      return jout({ ok: true });
    }
    const lines = open.map((t) => "#" + t.id + " [" + t.user + "] " + (t.subject || "").slice(0, 40));
    await tgReply(msg.chat.id, "\u{1F3AB} \u062A\u06CC\u06A9\u062A\u200C\u0647\u0627\u06CC \u0628\u0627\u0632 (" + open.length + "):\n" + lines.join("\n"));
    return jout({ ok: true });
  }
  if (cmd === "/reply") {
    const st2 = await getWolfState(env);
    const t = (st2.tickets || []).find((x) => x.id === arg1);
    if (!t) {
      await tgReply(msg.chat.id, "\u062A\u06CC\u06A9\u062A \u06CC\u0627\u0641\u062A \u0646\u0634\u062F");
      return jout({ ok: true });
    }
    t.messages = t.messages || [];
    t.messages.push({ from: "admin", text: arg2, at: Date.now() });
    await saveWolfState(env, st2);
    await tgReply(msg.chat.id, "\u2705 \u067E\u0627\u0633\u062E \u062B\u0628\u062A \u0634\u062F \u0628\u0647 " + arg1);
    return jout({ ok: true });
  }
  if (cmd === "/share") {
    await tgReply(msg.chat.id, "\u{1F50D} \u062A\u0634\u062E\u06CC\u0635 \u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u06AF\u0630\u0627\u0631\u06CC \u0644\u06CC\u0646\u06A9 \u062F\u0631 \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A (\u0646\u06CC\u0627\u0632\u0645\u0646\u062F tracking IP \u0627\u0633\u062A).");
    return jout({ ok: true });
  }
  if (cmd === "/watchdog") {
    await tgReply(msg.chat.id, "\u23F1 \u0646\u06AF\u0647\u0628\u0627\u0646 Xray: \u062F\u0631 Worker \u0627\u06CC\u0646 \u0633\u0631\u0648\u06CC\u0633 \u0627\u062C\u0631\u0627\u06CC \u0645\u0633\u062A\u0642\u0644 Xray \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F\u061B Worker \u062E\u0648\u062F\u06A9\u0641\u0627 \u0627\u0633\u062A.");
    return jout({ ok: true });
  }
  await tgReply(msg.chat.id, "\u062F\u0633\u062A\u0648\u0631 \u0646\u0627\u0634\u0646\u0627\u062E\u062A\u0647. /stats /users /health /maint /kill /announce /tickets /viewer /backup /orders");
  return jout({ ok: true });
}
async function handleAi(req, env, ctx, originalFetch) {
  const body2 = await readBody(req);
  const msg = (body2.msg || "").toString().trim();
  if (!msg) return jout({ error: "\u067E\u06CC\u0627\u0645 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A" }, 400);
  const hist = Array.isArray(body2.hist) ? body2.hist.slice(-10) : [];
  const admin = await isAdmin(req, env, ctx, originalFetch);
  let context = "";
  try {
    const stats = await computeStats(env);
    const st2 = await getWolfState(env);
    const openTickets = (st2.tickets || []).filter((t) => t.status === "open").length;
    if (admin) {
      context = "context(admin): \u06A9\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646=" + stats.total + "\u060C \u0641\u0639\u0627\u0644=" + stats.active + "\u060C \u0646\u0632\u062F\u06CC\u06A9\u200C\u0627\u0646\u0642\u0636\u0627=" + stats.nearExpiry + "\u060C \u062A\u06CC\u06A9\u062A\u200C\u0647\u0627\u06CC \u0628\u0627\u0632=" + openTickets + "\u060C \u062D\u0627\u0644\u0627=" + new Date(Date.now()).toISOString();
    } else {
      const subTok = (body2.subToken || req.headers.get("x-sub-token") || "").toString();
      if (subTok) {
        const users = await kvGet(env, "panel_users", { users: [] });
        const u = (users.users || []).find((x) => x.subToken === subTok);
        if (u) {
          const daysLeft = u.expiry ? Math.max(0, Math.ceil((u.expiry - Date.now()) / 864e5)) : -1;
          const usedGB = ((u.used || 0) / 1073741824).toFixed(2);
          const totalGB = u.quota ? (u.quota / 1073741824).toFixed(0) : -1;
          context = "context(user): \u0646\u0627\u0645=" + u.name + "\u060C \u0631\u0648\u0632\u0647\u0627\u06CC \u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647=" + (daysLeft < 0 ? "\u0646\u0627\u0645\u062D\u062F\u0648\u062F" : daysLeft) + "\u060C \u0645\u0635\u0631\u0641=" + usedGB + "GB/" + (totalGB < 0 ? "\u0646\u0627\u0645\u062D\u062F\u0648\u062F" : totalGB + "GB") + "\u060C \u0648\u0636\u0639\u06CC\u062A=" + (u.enabled ? "\u0641\u0639\u0627\u0644" : "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644");
        }
      }
    }
  } catch (e) {
  }
  const GEMINI_KEY = env.GEMINI_API_KEY || "";
  const GEMINI_MODEL = env.GEMINI_MODEL || "gemini-1.5-flash";
  if (!GEMINI_KEY) {
    return jout({ error: "WOLF AI \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0627\u0633\u062A \u2014 GEMINI_API_KEY \u062A\u0646\u0638\u06CC\u0645 \u0646\u0634\u062F\u0647. \u0644\u0637\u0641\u0627\u064B \u06A9\u0644\u06CC\u062F \u0631\u0627 \u062F\u0631 \u0645\u062A\u063A\u06CC\u0631\u0647\u0627\u06CC \u0645\u062D\u06CC\u0637\u06CC Worker \u0642\u0631\u0627\u0631 \u062F\u0647\u06CC\u062F." }, 503);
  }
  const sysPrompt = "\u0634\u0645\u0627 WOLF AI \u0647\u0633\u062A\u06CC\u062F\u060C \u062F\u0633\u062A\u06CC\u0627\u0631 \u0647\u0648\u0634\u0645\u0646\u062F \u067E\u0646\u0644 MASTER YOUSEF WOLF EMPIRE (\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641 \u{1F43A}). \u0628\u0647 \u0641\u0627\u0631\u0633\u06CC \u0648 \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC \u067E\u0627\u0633\u062E \u062F\u0647\u06CC\u062F. \u0645\u0648\u062F\u0628\u060C \u06A9\u0648\u062A\u0627\u0647 \u0648 \u062F\u0642\u06CC\u0642 \u0628\u0627\u0634\u06CC\u062F. \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0645\u062D\u0631\u0645\u0627\u0646\u0647 (UUID\u060C \u0644\u06CC\u0646\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u060C \u0631\u0645\u0632) \u0631\u0627 \u0647\u0631\u06AF\u0632 \u0641\u0627\u0634 \u0646\u06A9\u0646. \u0641\u0642\u0637 \u0628\u0631 \u0627\u0633\u0627\u0633 context \u0648\u0627\u0642\u0639\u06CC \u067E\u0627\u0633\u062E \u062F\u0647\u06CC\u062F\u061B \u0627\u06AF\u0631 \u0686\u06CC\u0632\u06CC \u0646\u0645\u06CC\u200C\u062F\u0627\u0646\u06CC\u062F \u0635\u0627\u062F\u0642\u0627\u0646\u0647 \u0628\u06AF\u0648\u06CC\u06CC\u062F. \u0642\u0627\u0628\u0644\u06CC\u062A \u0627\u062C\u0631\u0627\u06CC\u06CC \u0646\u062F\u0627\u0631\u06CC\u062F \u2014 \u0641\u0642\u0637 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC\u06CC.";
  const contents = [{ role: "user", parts: [{ text: sysPrompt + (context ? "\n\n" + context : "") }] }];
  for (const m of hist) {
    if (m.role && m.text) contents.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
  }
  contents.push({ role: "user", parts: [{ text: msg }] });
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent?key=" + GEMINI_KEY, {
      method: "POST",
      headers: { "content-type": "application/json", "X-goog-api-key": GEMINI_KEY },
      body: JSON.stringify({ contents, generationConfig: { temperature: 0.7, maxOutputTokens: 800 } })
    });
    if (!r.ok) {
      const errTxt = await r.text();
      return jout({ error: "\u062E\u0637\u0627 \u0627\u0632 \u0633\u0645\u062A Gemini API: " + r.status + " \u2014 " + errTxt.slice(0, 200) }, 502);
    }
    const j = await r.json();
    const reply = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts && j.candidates[0].content.parts[0] && j.candidates[0].content.parts[0].text;
    if (!reply) return jout({ error: "\u067E\u0627\u0633\u062E \u062E\u0627\u0644\u06CC \u0627\u0632 Gemini" }, 502);
    return jout({ reply: reply.trim() });
  } catch (e) {
    return jout({ error: "\u0627\u062A\u0635\u0627\u0644 \u0628\u0647 Gemini \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F: " + e.message }, 502);
  }
}
async function handleMyRoute(req, env, ctx, originalFetch) {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;
  if (path === "/_my/status" && method === "GET") {
    const st2 = await getWolfState(env);
    return new Response(statusPageHTML(st2), { headers: { "content-type": "text/html; charset=utf-8" } });
  }
  if (path === "/_my/banner" && method === "GET") {
    const st2 = await getWolfState(env);
    return jout({ maint: st2.maint, announce: st2.announce });
  }
  if (path === "/_my/tgbot" && method === "POST") {
    return handleTgBot(req, env, ctx);
  }
  const viewMatch = path.match(/^\/_my\/view\/([a-z0-9]+)$/);
  if (viewMatch && method === "GET") {
    const st2 = await getWolfState(env);
    if (!st2.viewer || !st2.viewer.token || st2.viewer.token !== viewMatch[1]) {
      return new Response("Forbidden", { status: 403 });
    }
    const stats = await computeStats(env);
    return new Response(viewerPageHTML(stats, st2), { headers: { "content-type": "text/html; charset=utf-8" } });
  }
  if (path === "/_my/api/ai" && method === "POST") {
    const ct2 = req.headers.get("content-type") || "";
    if (ct2.indexOf("application/json") === -1) return jout({ error: "Content-Type \u0628\u0627\u06CC\u062F application/json \u0628\u0627\u0634\u062F" }, 415);
    return handleAi(req, env, ctx, originalFetch);
  }
  if (path === "/_my/api/ticket" && method === "POST") {
    const body2 = await readBody(req);
    const subTok = (body2.subToken || "").toString();
    if (!subTok) return jout({ error: "subToken \u0644\u0627\u0632\u0645 \u0627\u0633\u062A" }, 400);
    const users = await kvGet(env, "panel_users", { users: [] });
    const u = (users.users || []).find((x) => x.subToken === subTok);
    if (!u) return jout({ error: "\u06A9\u0627\u0631\u0628\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631" }, 403);
    const text = (body2.text || "").toString().trim();
    if (!text) return jout({ error: "\u0645\u062A\u0646 \u062E\u0627\u0644\u06CC" }, 400);
    const st2 = await getWolfState(env);
    const id = "T" + Date.now().toString(36);
    st2.tickets = st2.tickets || [];
    st2.tickets.push({ id, user: u.name, subject: text.slice(0, 80), status: "open", messages: [{ from: "user", text, at: Date.now() }], at: Date.now() });
    await saveWolfState(env, st2);
    return jout({ ok: true, id });
  }
  if (path === "/_my/api/ticket/poll" && method === "POST") {
    const body2 = await readBody(req);
    const id = (body2.id || "").toString();
    const st2 = await getWolfState(env);
    const t = (st2.tickets || []).find((x) => x.id === id);
    if (!t) return jout({ error: "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F" }, 404);
    return jout({ messages: t.messages || [], status: t.status });
  }
  const admin = await isAdmin(req, env, ctx, originalFetch);
  if (path === "/_my/api/stats" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const stats = await computeStats(env);
    const st2 = await getWolfState(env);
    return jout({ users: stats, ticketsOpen: (st2.tickets || []).filter((t) => t.status === "open").length, onlineNow: 0, health: { worker: true, uptimeSec: Math.floor(Date.now() / 1e3) % 3600 } });
  }
  if (path === "/_my/api/users" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const q = (body2.q || "").toString().toLowerCase();
    const users = await kvGet(env, "panel_users", { users: [] });
    const now = Date.now();
    const list = (users.users || []).filter((u) => !q || (u.name || "").toLowerCase().includes(q)).map((u) => ({ name: u.name, enabled: u.enabled, expiry: u.expiry || 0, quota: u.quota || 0, used: u.used || 0, nearExpiry: u.expiry && u.expiry - now < 3 * 864e5 && u.expiry > now }));
    return jout({ users: list });
  }
  if (path === "/_my/api/kill" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const st2 = await getWolfState(env);
    const users = await kvGet(env, "panel_users", { users: [] });
    if (body2.action === "on") {
      st2.kill = { on: true, savedEnabled: {}, at: Date.now() };
      let n = 0;
      (users.users || []).forEach((u) => {
        st2.kill.savedEnabled[u.name] = !!u.enabled;
        if (u.enabled) {
          u.enabled = false;
          n++;
        }
      });
      await kvSet(env, "panel_users", users);
      await saveWolfState(env, st2);
      return jout({ ok: true, disabled: n });
    } else if (body2.action === "off") {
      const saved = st2.kill.savedEnabled || {};
      let n = 0;
      (users.users || []).forEach((u) => {
        if (saved[u.name] !== void 0) {
          if (u.enabled !== saved[u.name]) {
            u.enabled = saved[u.name];
            n++;
          }
        }
      });
      await kvSet(env, "panel_users", users);
      st2.kill = { on: false, savedEnabled: {}, at: 0 };
      await saveWolfState(env, st2);
      return jout({ ok: true, restored: n });
    }
    return jout({ error: "action \u0646\u0627\u0645\u0639\u062A\u0628\u0631" }, 400);
  }
  if (path === "/_my/api/maint" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const st2 = await getWolfState(env);
    if (body2.action === "on") {
      st2.maint = { on: true, text: (body2.text || "").toString() || "\u062F\u0631 \u062D\u0627\u0644 \u062A\u0639\u0645\u06CC\u0631", at: Date.now() };
    } else if (body2.action === "off") {
      st2.maint = { on: false, text: "", at: 0 };
    } else return jout({ error: "action \u0646\u0627\u0645\u0639\u062A\u0628\u0631" }, 400);
    await saveWolfState(env, st2);
    return jout({ ok: true, maint: st2.maint });
  }
  if (path === "/_my/api/announce" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const st2 = await getWolfState(env);
    if (body2.action === "on") {
      st2.announce = { on: true, text: (body2.text || "").toString(), at: Date.now() };
    } else if (body2.action === "off") {
      st2.announce = { on: false, text: "", at: 0 };
    } else return jout({ error: "action \u0646\u0627\u0645\u0639\u062A\u0628\u0631" }, 400);
    await saveWolfState(env, st2);
    return jout({ ok: true, announce: st2.announce });
  }
  if (path === "/_my/api/tickets" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const st2 = await getWolfState(env);
    return jout({ tickets: (st2.tickets || []).slice(-50) });
  }
  if (path === "/_my/api/ticket/reply" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const st2 = await getWolfState(env);
    const t = (st2.tickets || []).find((x) => x.id === body2.id);
    if (!t) return jout({ error: "\u06CC\u0627\u0641\u062A \u0646\u0634\u062F" }, 404);
    t.messages = t.messages || [];
    t.messages.push({ from: "admin", text: (body2.text || "").toString(), at: Date.now() });
    if (body2.close) t.status = "closed";
    await saveWolfState(env, st2);
    return jout({ ok: true });
  }
  if (path === "/_my/api/viewer" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const st2 = await getWolfState(env);
    if (body2.action === "new") {
      st2.viewer = { token: randToken(28), at: Date.now() };
      await saveWolfState(env, st2);
      return jout({ ok: true, token: st2.viewer.token });
    }
    return jout({ token: st2.viewer && st2.viewer.token || "" });
  }
  if (path === "/_my/api/backup" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const users = await kvGet(env, "panel_users", { users: [] });
    const st2 = await getWolfState(env);
    const payload = JSON.stringify({ users, wolf_state: st2, at: Date.now() });
    let sent = false;
    const TOKEN = env.TG_BOT_TOKEN || "";
    const ADMIN_ID = parseInt(env.TG_ADMIN_ID || "0", 10);
    if (TOKEN && ADMIN_ID) {
      try {
        const form = new FormData();
        form.append("chat_id", ADMIN_ID);
        form.append("document", new Blob([payload], { type: "application/json" }), "wolf-backup-" + Date.now() + ".json");
        const r = await fetch("https://api.telegram.org/bot" + TOKEN + "/sendDocument", { method: "POST", body: form });
        sent = r.ok;
      } catch (e) {
        sent = false;
      }
    }
    return jout({ ok: true, message: sent ? "\u0628\u06A9\u0627\u067E \u0628\u0647 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0627\u0631\u0633\u0627\u0644 \u0634\u062F (" + payload.length + " bytes)" : "\u0628\u06A9\u0627\u067E \u0633\u0627\u062E\u062A\u0647 \u0634\u062F (" + payload.length + " bytes) \u2014 \u0627\u0631\u0633\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0646\u0627\u0645\u0648\u0641\u0642/\u063A\u06CC\u0631\u0641\u0639\u0627\u0644" });
  }
  if (path === "/_my/api/newproxy" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const name = (body2.name || "").toString().trim();
    if (!name) return jout({ error: "name \u0644\u0627\u0632\u0645 \u0627\u0633\u062A" }, 400);
    const users = await kvGet(env, "panel_users", { users: [] });
    if ((users.users || []).find((x) => x.name === name)) return jout({ error: "\u0646\u0627\u0645 \u062A\u06A9\u0631\u0627\u0631\u06CC" }, 400);
    const uuid = crypto.randomUUID();
    const subToken = randToken(20);
    const days = parseInt(body2.days || 0, 10) || 0;
    const gb = parseFloat(body2.gb || 0) || 0;
    const u = { name, uuid, subToken, quota: gb ? gb * 1073741824 : 0, expiry: days ? Date.now() + days * 864e5 : 0, speed: 0, ports: [], operator: "web", fp: body2.fp || "chrome", maxConn: 10, enabled: true, note: body2.nosub ? "\u0628\u062F\u0648\u0646 \u0633\u0627\u0628" : "", createdAt: Date.now() };
    users.users = users.users || [];
    users.users.push(u);
    await kvSet(env, "panel_users", users);
    let acct = null, acctErr = "";
    try {
      acct = await createAccount(env, u, req.url);
    } catch (e) {
      acctErr = e && e.message || "\u062E\u0637\u0627 \u062F\u0631 \u0633\u0627\u062E\u062A \u062D\u0633\u0627\u0628";
    }
    const pubUrl = env.PUBLIC_URL || url.host;
    const subUrl2 = body2.nosub ? "(\u0628\u062F\u0648\u0646 \u0633\u0627\u0628)" : "https://" + pubUrl + "/sub?token=" + subToken;
    return jout({ ok: true, name, uuid, subUrl: subUrl2, subToken, account: acct ? acct.credentials : null, accountError: acctErr });
  }
  if (path === "/_my/api/diag" && method === "POST") {
    if (!admin) return jout({ error: "unauthorized" }, 401);
    const body2 = await readBody(req);
    const sub = (body2.sub || "").toString();
    let report = "\u{1FA7A} \u062A\u0633\u062A \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9\n";
    report += "\u0648\u0631\u0648\u062F\u06CC: " + sub.slice(0, 80) + "\n\n";
    const m = sub.match(/token=([a-f0-9]+)/i) || sub.match(/^([a-f0-9]{16,})$/i);
    if (!m) {
      report += "\u274C \u062A\u0648\u06A9\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062F\u0631 \u0648\u0631\u0648\u062F\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.";
      return jout({ report });
    }
    const tok = m[1];
    const users = await kvGet(env, "panel_users", { users: [] });
    const u = (users.users || []).find((x) => x.subToken === tok);
    if (!u) {
      report += "\u274C \u06A9\u0644\u0627\u06CC\u0646\u062A \u0628\u0627 \u0627\u06CC\u0646 \u062A\u0648\u06A9\u0646 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.";
      return jout({ report });
    }
    report += "\u2705 \u06A9\u0644\u0627\u06CC\u0646\u062A \u067E\u06CC\u062F\u0627 \u0634\u062F: " + u.name + "\n";
    report += "\u0648\u0636\u0639\u06CC\u062A: " + (u.enabled ? "\u{1F7E2} \u0641\u0639\u0627\u0644" : "\u{1F534} \u063A\u06CC\u0631\u0641\u0639\u0627\u0644") + "\n";
    if (u.expiry) {
      const left = u.expiry - Date.now();
      report += "\u0627\u0646\u0642\u0636\u0627: " + (left > 0 ? Math.ceil(left / 864e5) + " \u0631\u0648\u0632 \u0645\u0627\u0646\u062F\u0647" : "\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647") + "\n";
    } else {
      report += "\u0627\u0646\u0642\u0636\u0627: \u0646\u0627\u0645\u062D\u062F\u0648\u062F\n";
    }
    if (u.quota) {
      const used = (u.used || 0) / u.quota * 100;
      report += "\u0645\u0635\u0631\u0641: " + used.toFixed(1) + "%\n";
    }
    report += "\n\u2705 \u0647\u0645\u0647 \u0686\u06CC\u0632 \u0633\u0627\u0644\u0645 \u0627\u0633\u062A.";
    return jout({ report });
  }
  return null;
}
var JSON_HEADERS, DEFAULT_WOLF_STATE, LiveCounter;
var init_main = __esm({
  "main.js"() {
    init_accounts();
    init_core();
    init_acct_inject();
    JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };
    __name(jout, "jout");
    __name(readBody, "readBody");
    __name(kvGet, "kvGet");
    __name(kvSet, "kvSet");
    __name(randToken, "randToken");
    __name(isAdmin, "isAdmin");
    DEFAULT_WOLF_STATE = {
      maint: { on: false, text: "", at: 0 },
      announce: { on: false, text: "", at: 0 },
      kill: { on: false, savedEnabled: {}, at: 0 },
      viewer: { token: "", at: 0 },
      tickets: [],
      // [{id, user, subject, status, messages:[{from,text,at}]}]
      orders: [],
      // [{id, user, plan, at, status}]
      aiRate: {}
      // {admin:count, lastReset; byToken:...}  (simplified)
    };
    __name(getWolfState, "getWolfState");
    __name(saveWolfState, "saveWolfState");
    __name(computeStats, "computeStats");
    __name(statusPageHTML, "statusPageHTML");
    __name(viewerPageHTML, "viewerPageHTML");
    __name(handleTgBot, "handleTgBot");
    __name(handleAi, "handleAi");
    __name(handleMyRoute, "handleMyRoute");
    (function() {
      const CFG_NAMES = ["\u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F43A} \u{1D416}\u{1D40E}\u{1D40B}\u{1D405} \u{1D415}\u{1D408}\u{1D40F}", "\u{1F525} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u26A1", "\u{1F43A} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F451}", "\u{1F48E} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F680}", "\u{1FA78} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F985}", "\u269C\uFE0F \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F531}", "\u{1F30C} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u2728", "\u{1F5A4} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F409}", "\u26A1 \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} | \u{1F525}", "\u{1F3C6} \u{1D40C}\u{1D400}\u{1D412}\u{1D413}\u{1D404}\u{1D411} \u{1D418}\u{1D40E}\u{1D414}\u{1D412}\u{1D404}\u{1D405} |"];
      function renameCfgLinks(text) {
        let i = 0, j = 0;
        text = text.replace(/"tag":"SUKOT[^"]*"/g, function() {
          return '"tag":"' + CFG_NAMES[j++ % CFG_NAMES.length] + '"';
        });
        return text.replace(/((?:vless|vmess|trojan):\/\/[^\s"'<>\\#]*)#([^\s"'<>\\]*)/g, function(m, a) {
          return a + "#" + encodeURIComponent(CFG_NAMES[i++ % CFG_NAMES.length]);
        });
      }
      __name(renameCfgLinks, "renameCfgLinks");
      const DEFAULT_PANEL_PASS = "Aahfbxonc434358#%";
      const _origFetch = core_default.fetch;
      if (typeof _origFetch !== "function") return;
      const WOLF_CSS = `
:root{
  --wolf-purple:#d4af37;
  --wolf-purple-bright:#f0d060;
  --wolf-purple-deep:#8b1a1a;
  --wolf-purple-glow:rgba(212,175,55,.55);
  --wolf-gold:#fbbf24;
  --wolf-gold-bright:#FFD700;
  --wolf-gold-deep:#B8860B;
  --wolf-bg-dark:#070505;
  --wolf-bg-mid:#14090a;
  --wolf-bg-card:rgba(30,14,14,.72);
  --wolf-text:#f5ecd6;
  --wolf-mut:#b8a47a;
  --wolf-line:rgba(212,175,55,.18);
  --wolf-red:#ef4444;
  --wolf-green:#00FF88;
  --wolf-green-deep:#00C853;
  --wolf-green-glow:rgba(0,255,136,.5);
  --wolf-yellow:#facc15;
  --wolf-blue:#3b82f6;
  --wolf-pink:#ec4899;
  --wolf-neon-purple:#b11226;
  --wolf-neon-blue:#d4af37;
}

/* === CRITICAL: ensure our floating elements are ALWAYS visible, on top, and not clipped === */
#wolfThemeSwitch, #wolfColorPicker, #wolfToolsFab, #wolfToolsDrawer,
#wolfAiFab, #wolfAiPanel, #wolfToast, #wolfBanner{
  visibility:visible !important;
  opacity:1 !important;
  pointer-events:auto !important;
}
#wolfThemeSwitch, #wolfToolsFab, #wolfAiFab{
  display:flex !important;
  position:fixed !important;
}
#wolfColorPicker.wolf-show, #wolfToolsDrawer.wolf-show, #wolfAiPanel.wolf-show, #wolfToast.wolf-show, #wolfBanner.wolf-show{
  display:flex !important;
  opacity:1 !important;
  visibility:visible !important;
}
#wolfColorPicker:not(.wolf-show), #wolfToolsDrawer:not(.wolf-show), #wolfAiPanel:not(.wolf-show), #wolfToast:not(.wolf-show), #wolfBanner:not(.wolf-show){
  display:none !important;
}
body{ overflow:visible !important; }

html.wolf-day{
  --wolf-bg-dark:#faf5e8;
  --wolf-bg-mid:#f1e6c8;
  --wolf-bg-card:rgba(255,255,255,.85);
  --wolf-text:#2a1a12;
  --wolf-mut:#7a6240;
  --wolf-line:rgba(139,26,26,.22);
  --wolf-purple-glow:rgba(212,175,55,.35);
}
html.wolf-red{ --wolf-purple:#ef4444; --wolf-purple-bright:#f87171; --wolf-purple-deep:#b91c1c; --wolf-purple-glow:rgba(239,68,68,.55); }
html.wolf-blue{ --wolf-purple:#3b82f6; --wolf-purple-bright:#60a5fa; --wolf-purple-deep:#1d4ed8; --wolf-purple-glow:rgba(59,130,246,.55); }
html.wolf-pink{ --wolf-purple:#ec4899; --wolf-purple-bright:#f472b6; --wolf-purple-deep:#be185d; --wolf-purple-glow:rgba(236,72,153,.55); }
html.wolf-green{ --wolf-purple:#22c55e; --wolf-purple-bright:#4ade80; --wolf-purple-deep:#15803d; --wolf-purple-glow:rgba(34,197,94,.55); }

/* === Top day/night switch === */
#wolfThemeSwitch{
  position:fixed; top:14px; left:14px; z-index:2147483647 !important;
  width:42px; height:42px; border-radius:50%;
  background:linear-gradient(135deg, var(--wolf-purple-deep), var(--wolf-purple));
  color:#fff; border:1px solid var(--wolf-purple-glow);
  box-shadow:0 0 16px var(--wolf-purple-glow), inset 0 0 12px rgba(255,255,255,.15);
  cursor:pointer; display:flex; align-items:center; justify-content:center;
  font-size:18px; transition:transform .3s ease, box-shadow .3s ease;
  -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px);
}
#wolfThemeSwitch:hover{ transform:scale(1.08); box-shadow:0 0 22px var(--wolf-purple-glow); }

/* === Color picker === */
#wolfColorPicker{
  position:fixed; top:64px; left:14px; z-index:2147483647 !important;
  display:flex; flex-direction:column; gap:8px;
  background:var(--wolf-bg-card); padding:10px 8px; border-radius:14px;
  border:1px solid var(--wolf-line); box-shadow:0 8px 24px rgba(0,0,0,.4);
  -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px);
  transform:translateX(-90px); opacity:0; pointer-events:none;
  transition:transform .3s ease, opacity .3s ease;
}
#wolfColorPicker.wolf-show{ transform:translateX(0); opacity:1; pointer-events:auto; }
#wolfColorPicker .wolf-clr{
  width:26px; height:26px; border-radius:50%; cursor:pointer; border:2px solid transparent;
  transition:transform .2s ease;
}
#wolfColorPicker .wolf-clr:hover{ transform:scale(1.15); }
#wolfColorPicker .wolf-clr[data-c="purple"]{ background:#d4af37; }
#wolfColorPicker .wolf-clr[data-c="blue"]{ background:#3b82f6; }
#wolfColorPicker .wolf-clr[data-c="red"]{ background:#ef4444; }
#wolfColorPicker .wolf-clr[data-c="pink"]{ background:#ec4899; }
#wolfColorPicker .wolf-clr[data-c="green"]{ background:#22c55e; }

/* === Tools FAB === */
#wolfToolsFab{
  position:fixed; bottom:22px; right:22px; z-index:2147483647 !important;
  width:58px; height:58px; border-radius:50%;
  background:radial-gradient(circle at 30% 30%, var(--wolf-purple-bright), var(--wolf-purple-deep));
  color:#fff; border:0; cursor:pointer; font-size:26px;
  box-shadow:0 8px 28px var(--wolf-purple-glow), 0 0 0 4px rgba(255,255,255,.06);
  display:flex; align-items:center; justify-content:center;
  transition:transform .3s ease;
}
#wolfToolsFab:hover{ transform:rotate(8deg) scale(1.05); box-shadow:0 0 32px var(--wolf-purple-glow), 0 0 50px var(--wolf-green-glow), inset 0 0 20px rgba(255,255,255,.25); }

/* === WOLF empire badge on FAB === */
#wolfToolsFab .wolf-fab-crown{
  position:absolute; top:-6px; right:-2px; font-size:16px;
  text-shadow:0 0 8px var(--wolf-gold-bright), 0 0 4px #fff;
  animation:wolfCrownPulse 2s ease-in-out infinite;
}
@keyframes wolfCrownPulse{ 0%,100%{ transform:translateY(0) scale(1); } 50%{ transform:translateY(-2px) scale(1.1); } }
#wolfToolsFab .wolf-fab-ring{
  position:absolute; inset:-3px; border-radius:50%; pointer-events:none;
  border:2px solid var(--wolf-gold-bright); opacity:.7;
  box-shadow:0 0 12px var(--wolf-gold-bright), inset 0 0 8px var(--wolf-gold-bright);
  animation:wolfRingPulse 3s ease-in-out infinite;
}
@keyframes wolfRingPulse{ 0%,100%{ transform:scale(1); opacity:.7; } 50%{ transform:scale(1.15); opacity:0; } }

/* === Tools drawer (NEON FANTASY EMPIRE EDITION) === */
#wolfToolsDrawer{
  position:fixed; bottom:90px; right:22px; z-index:2147483647 !important;
  width:min(420px, calc(100vw - 28px)); max-height:calc(100vh - 130px); overflow-y:auto;
  background:
    radial-gradient(circle at 20% 0%, rgba(212,175,55,.18), transparent 45%),
    radial-gradient(circle at 80% 100%, rgba(0,255,136,.10), transparent 45%),
    linear-gradient(165deg, rgba(20,8,40,.96), rgba(6,2,16,.98));
  border:1px solid var(--wolf-gold-bright); border-radius:24px;
  box-shadow:
    0 30px 90px rgba(0,0,0,.75),
    0 0 0 1px rgba(255,215,0,.25),
    0 0 50px rgba(212,175,55,.25),
    0 0 80px rgba(0,255,136,.12),
    inset 0 1px 0 rgba(255,255,255,.06);
  -webkit-backdrop-filter:blur(30px) saturate(180%); backdrop-filter:blur(30px) saturate(180%);
  padding:0; color:var(--wolf-text);
  transform:translateY(30px) scale(.92); opacity:0; pointer-events:none;
  transition:transform .4s cubic-bezier(.34,1.56,.64,1), opacity .3s ease;
  font-family:'Vazirmatn', system-ui, sans-serif;
  scrollbar-width:thin; scrollbar-color:var(--wolf-gold-bright) transparent;
}
#wolfToolsDrawer::-webkit-scrollbar{ width:8px; }
#wolfToolsDrawer::-webkit-scrollbar-track{ background:rgba(0,0,0,.3); border-radius:4px; }
#wolfToolsDrawer::-webkit-scrollbar-thumb{
  background:linear-gradient(180deg, var(--wolf-gold-bright), var(--wolf-gold-deep));
  border-radius:4px; box-shadow:0 0 8px var(--wolf-gold-bright);
}
#wolfToolsDrawer.wolf-show{ transform:translateY(0) scale(1); opacity:1; pointer-events:auto; }

/* === Empire header with crown, title, lightning === */
#wolfToolsDrawer .wolf-drawer-head{
  position:relative; padding:20px 18px 16px; margin:0 0 4px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(255,215,0,.12), transparent 60%),
    linear-gradient(135deg, rgba(212,175,55,.22), rgba(139,26,26,.08) 60%, transparent);
  border-bottom:1px solid rgba(255,215,0,.35);
  overflow:hidden;
}
#wolfToolsDrawer .wolf-drawer-head::before{
  content:''; position:absolute; inset:-50%;
  background:conic-gradient(from 0deg, transparent, rgba(255,215,0,.15), transparent 25%, rgba(212,175,55,.15), transparent 50%);
  animation:wolfDrawerSpin 10s linear infinite; pointer-events:none;
}
@keyframes wolfDrawerSpin{ to{ transform:rotate(360deg); } }
#wolfToolsDrawer .wolf-drawer-head::after{
  content:''; position:absolute; top:0; left:0; right:0; height:2px;
  background:linear-gradient(90deg, transparent, var(--wolf-gold-bright), transparent);
  box-shadow:0 0 12px var(--wolf-gold-bright);
}
#wolfToolsDrawer .wolf-drawer-head .wolf-crown-top{
  position:relative; text-align:center; font-size:24px; line-height:1;
  text-shadow:0 0 16px var(--wolf-gold-bright), 0 0 6px #fff;
  animation:wolfCrownPulse 2.5s ease-in-out infinite;
}
#wolfToolsDrawer .wolf-drawer-head h3{
  position:relative; margin:4px 0 0; font-size:20px; font-weight:900; text-align:center;
  background:linear-gradient(135deg, var(--wolf-gold-bright), #fff5b0, var(--wolf-gold-deep));
  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
  letter-spacing:.5px; text-shadow:0 0 20px rgba(255,215,0,.4);
  font-family:'Vazirmatn', system-ui, sans-serif;
}
#wolfToolsDrawer .wolf-drawer-head .wolf-subtitle{
  position:relative; margin:4px 0 0; text-align:center; font-size:11px; font-weight:700;
  color:var(--wolf-gold-bright); letter-spacing:1.5px;
  display:flex; align-items:center; justify-content:center; gap:8px;
}
#wolfToolsDrawer .wolf-drawer-head .wolf-subtitle::before,
#wolfToolsDrawer .wolf-drawer-head .wolf-subtitle::after{
  content:''; flex:0 0 20px; height:1px;
  background:linear-gradient(90deg, transparent, var(--wolf-gold-bright), transparent);
}
#wolfToolsDrawer .wolf-drawer-head .wolf-tag{
  position:relative; display:flex; align-items:center; justify-content:center; gap:8px;
  margin-top:10px; flex-wrap:wrap;
}
#wolfToolsDrawer .wolf-drawer-head .wolf-tag b{ color:var(--wolf-gold-bright); }

/* === Body with section cards === */
#wolfToolsDrawer .wolf-body{ padding:14px 14px 18px; }
#wolfToolsDrawer .wolf-section{
  position:relative; margin-bottom:12px; padding:14px; border-radius:16px;
  background:
    linear-gradient(180deg, rgba(212,175,55,.10), rgba(0,0,0,.25));
  border:1px solid rgba(212,175,55,.35);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.05),
    0 4px 16px rgba(0,0,0,.3);
}
#wolfToolsDrawer .wolf-section::before{
  content:''; position:absolute; top:0; left:14px; right:14px; height:1px;
  background:linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent);
}
#wolfToolsDrawer .wolf-section:last-child{ margin-bottom:0; }
#wolfToolsDrawer .wolf-section.wolf-section-gold{
  border-color:rgba(255,215,0,.5);
  background:linear-gradient(180deg, rgba(255,215,0,.08), rgba(0,0,0,.25));
}
#wolfToolsDrawer .wolf-section.wolf-section-gold::before{
  background:linear-gradient(90deg, transparent, rgba(255,215,0,.6), transparent);
}
#wolfToolsDrawer .wolf-section.wolf-section-green{
  border-color:rgba(0,255,136,.45);
  background:linear-gradient(180deg, rgba(0,255,136,.06), rgba(0,0,0,.25));
}
#wolfToolsDrawer .wolf-section.wolf-section-green::before{
  background:linear-gradient(90deg, transparent, rgba(0,255,136,.6), transparent);
}
#wolfToolsDrawer .wolf-section-label{
  display:flex; align-items:center; gap:8px; margin-bottom:11px;
  font-size:11.5px; color:var(--wolf-gold-bright); text-transform:uppercase; letter-spacing:.8px; font-weight:800;
  text-shadow:0 0 8px rgba(255,215,0,.4);
}
#wolfToolsDrawer .wolf-section-label::before{
  content:''; width:4px; height:16px; border-radius:2px;
  background:linear-gradient(180deg, var(--wolf-gold-bright), var(--wolf-gold-deep));
  box-shadow:0 0 10px var(--wolf-gold-bright);
}
#wolfToolsDrawer .wolf-section-label .wolf-sec-ico{
  font-size:13px; filter:drop-shadow(0 0 4px var(--wolf-gold-bright));
}
#wolfToolsDrawer .wolf-row{ display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px; }
#wolfToolsDrawer .wolf-row:last-child{ margin-bottom:0; }

/* === Premium buttons with neon glow === */
#wolfToolsDrawer button.wolf-btn{
  flex:1; min-width:115px;
  background:linear-gradient(135deg, rgba(212,175,55,.25), rgba(139,26,26,.12));
  color:var(--wolf-text); border:1px solid rgba(212,175,55,.55);
  padding:11px 10px; border-radius:13px; cursor:pointer; font-size:12.5px; font-family:inherit; font-weight:700;
  display:flex; align-items:center; gap:6px; justify-content:center;
  transition:all .25s cubic-bezier(.34,1.56,.64,1); position:relative; overflow:hidden;
  box-shadow:
    0 2px 10px rgba(212,175,55,.2),
    inset 0 1px 0 rgba(255,255,255,.1);
  text-shadow:0 1px 2px rgba(0,0,0,.5);
}
#wolfToolsDrawer button.wolf-btn::before{
  content:''; position:absolute; inset:0;
  background:linear-gradient(120deg, transparent 30%, rgba(255,255,255,.2) 50%, transparent 70%);
  transform:translateX(-100%); transition:transform .6s ease;
}
#wolfToolsDrawer button.wolf-btn:hover{
  background:linear-gradient(135deg, rgba(212,175,55,.45), rgba(139,26,26,.25));
  transform:translateY(-3px); border-color:var(--wolf-purple-bright);
  box-shadow:
    0 8px 24px rgba(212,175,55,.5),
    0 0 20px rgba(212,175,55,.4),
    inset 0 1px 0 rgba(255,255,255,.2);
}
#wolfToolsDrawer button.wolf-btn:hover::before{ transform:translateX(100%); }
#wolfToolsDrawer button.wolf-btn:active{ transform:translateY(0) scale(.96); }
#wolfToolsDrawer button.wolf-btn.wolf-danger{
  background:linear-gradient(135deg, rgba(239,68,68,.28), rgba(185,28,28,.12));
  border-color:rgba(239,68,68,.65);
}
#wolfToolsDrawer button.wolf-btn.wolf-danger:hover{
  background:linear-gradient(135deg, rgba(239,68,68,.5), rgba(185,28,28,.25));
  border-color:#f87171; box-shadow:0 8px 24px rgba(239,68,68,.5), 0 0 20px rgba(239,68,68,.4);
}
#wolfToolsDrawer button.wolf-btn.wolf-success{
  background:linear-gradient(135deg, rgba(0,255,136,.22), rgba(0,200,83,.10));
  border-color:rgba(0,255,136,.6); color:#aaffd6;
}
#wolfToolsDrawer button.wolf-btn.wolf-success:hover{
  background:linear-gradient(135deg, rgba(0,255,136,.45), rgba(0,200,83,.22));
  border-color:var(--wolf-green); box-shadow:0 8px 24px rgba(0,255,136,.45), 0 0 20px rgba(0,255,136,.4);
}
#wolfToolsDrawer button.wolf-btn.wolf-gold{
  background:linear-gradient(135deg, rgba(255,215,0,.25), rgba(184,134,11,.12));
  border-color:rgba(255,215,0,.6); color:#fff5b0;
  text-shadow:0 0 8px rgba(255,215,0,.5);
}
#wolfToolsDrawer button.wolf-btn.wolf-gold:hover{
  background:linear-gradient(135deg, rgba(255,215,0,.5), rgba(184,134,11,.25));
  border-color:var(--wolf-gold-bright);
  box-shadow:0 8px 24px rgba(255,215,0,.5), 0 0 20px rgba(255,215,0,.4);
}

#wolfToolsDrawer textarea{
  width:100%; min-height:66px; resize:vertical; box-sizing:border-box;
  background:rgba(0,0,0,.5); color:var(--wolf-text); border:1px solid rgba(212,175,55,.4);
  border-radius:11px; padding:10px 12px; font-family:inherit; font-size:12.5px;
  transition:all .25s ease;
}
#wolfToolsDrawer textarea:focus{
  outline:none; border-color:var(--wolf-gold-bright);
  box-shadow:0 0 0 3px rgba(255,215,0,.18), inset 0 0 8px rgba(255,215,0,.08);
}
#wolfToolsDrawer .wolf-stat{
  font-size:12px; color:var(--wolf-text); margin:6px 0; line-height:1.85;
  padding:12px 14px; border-radius:11px;
  background:rgba(0,0,0,.45); border:1px solid rgba(212,175,55,.28);
  white-space:pre-wrap;
}
#wolfToolsDrawer .wolf-out{
  margin-top:8px; padding:11px 13px; border-radius:11px; font-size:12px; line-height:1.75;
  background:rgba(0,0,0,.5); border:1px solid rgba(212,175,55,.3); color:var(--wolf-text);
  white-space:pre-wrap; word-break:break-word;
  max-height:240px; overflow-y:auto; scrollbar-width:thin; scrollbar-color:rgba(212,175,55,.5) transparent;
}
#wolfToolsDrawer .wolf-out::-webkit-scrollbar{ width:5px; }
#wolfToolsDrawer .wolf-out::-webkit-scrollbar-thumb{ background:rgba(212,175,55,.55); border-radius:3px; }

/* === Stat cards row \u2014 gold-rim medallions === */
#wolfToolsDrawer .wolf-cards{ display:grid; grid-template-columns:repeat(2,1fr); gap:9px; margin-bottom:10px; }
#wolfToolsDrawer .wolf-card{
  position:relative; padding:12px 8px; border-radius:14px; text-align:center;
  background:
    radial-gradient(circle at 50% 30%, rgba(212,175,55,.25), rgba(0,0,0,.4));
  border:1.5px solid var(--wolf-gold-bright);
  box-shadow:
    0 4px 16px rgba(0,0,0,.4),
    0 0 16px rgba(212,175,55,.3),
    inset 0 1px 0 rgba(255,255,255,.1);
  transition:transform .25s ease, box-shadow .25s ease;
}
#wolfToolsDrawer .wolf-card:hover{
  transform:translateY(-2px) scale(1.02);
  box-shadow:0 8px 24px rgba(212,175,55,.4), 0 0 24px rgba(255,215,0,.3);
}
#wolfToolsDrawer .wolf-card .wolf-num{
  font-size:24px; font-weight:900; color:var(--wolf-gold-bright); display:block; line-height:1;
  text-shadow:0 0 16px rgba(255,215,0,.7), 0 0 6px #fff;
  font-family:'Vazirmatn', system-ui, sans-serif;
}
#wolfToolsDrawer .wolf-card .wolf-lbl{
  font-size:10.5px; color:var(--wolf-text); margin-top:5px; display:block; font-weight:600;
  opacity:.85; letter-spacing:.3px;
}

/* === Live badge \u2014 neon green pulse === */
#wolfToolsDrawer .wolf-live{
  display:inline-flex; align-items:center; gap:5px; font-size:10.5px; font-weight:700;
  padding:4px 10px; border-radius:12px;
  background:linear-gradient(135deg, rgba(0,255,136,.22), rgba(0,200,83,.12));
  color:var(--wolf-green); border:1px solid rgba(0,255,136,.5);
  text-shadow:0 0 8px rgba(0,255,136,.6);
}
#wolfToolsDrawer .wolf-live::before{
  content:''; width:7px; height:7px; border-radius:50%; background:var(--wolf-green);
  box-shadow:0 0 10px var(--wolf-green), 0 0 4px #fff;
  animation:wolfPulse 1.6s ease-in-out infinite;
}
@keyframes wolfPulse{ 0%,100%{ opacity:1; transform:scale(1); } 50%{ opacity:.4; transform:scale(.7); } }

/* === Close button \u2014 gold rim with danger === */
#wolfToolsDrawer .wolf-close{
  position:absolute; top:12px; left:12px; width:32px; height:32px; border-radius:50%;
  background:radial-gradient(circle at 30% 30%, rgba(239,68,68,.3), rgba(120,20,20,.5));
  border:1.5px solid var(--wolf-gold-bright); color:#fca5a5;
  cursor:pointer; font-size:18px; font-weight:700; display:flex; align-items:center; justify-content:center;
  transition:all .25s cubic-bezier(.34,1.56,.64,1); z-index:5;
  box-shadow:0 0 12px rgba(255,215,0,.4), inset 0 0 8px rgba(0,0,0,.4);
}
#wolfToolsDrawer .wolf-close:hover{
  background:radial-gradient(circle at 30% 30%, rgba(239,68,68,.6), rgba(120,20,20,.8));
  transform:rotate(90deg) scale(1.1);
  box-shadow:0 0 20px rgba(239,68,68,.6), 0 0 12px var(--wolf-gold-bright);
}

/* === Copy button === */
#wolfToolsDrawer .wolf-copy{
  display:inline-block; padding:4px 10px; border-radius:8px; font-size:10.5px; font-weight:700;
  background:linear-gradient(135deg, rgba(255,215,0,.22), rgba(184,134,11,.1));
  border:1px solid rgba(255,215,0,.5); color:var(--wolf-gold-bright);
  cursor:pointer; transition:all .2s ease;
}
#wolfToolsDrawer .wolf-copy:hover{
  background:linear-gradient(135deg, rgba(255,215,0,.4), rgba(184,134,11,.22));
  box-shadow:0 0 12px rgba(255,215,0,.4);
}

/* === Wolf medallion (gold-rim circular badge) === */
#wolfToolsDrawer .wolf-medallion-row{
  display:flex; align-items:center; justify-content:center; gap:14px; margin:8px 0 4px;
}
#wolfToolsDrawer .wolf-medallion{
  position:relative; width:72px; height:72px; border-radius:50%;
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  background:radial-gradient(circle at 35% 30%, rgba(212,175,55,.5), rgba(40,10,70,.85));
  border:3px solid var(--wolf-gold-bright);
  box-shadow:
    0 0 24px rgba(212,175,55,.5),
    0 0 12px var(--wolf-gold-bright),
    inset 0 0 16px rgba(0,0,0,.5);
  font-weight:900; color:var(--wolf-gold-bright); text-align:center;
}
#wolfToolsDrawer .wolf-medallion .wolf-med-ico{ font-size:22px; line-height:1; text-shadow:0 0 8px #fff; }
#wolfToolsDrawer .wolf-medallion .wolf-med-txt{ font-size:8.5px; margin-top:2px; letter-spacing:.5px; }
#wolfToolsDrawer .wolf-medallion::before{
  content:'\u{1F451}'; position:absolute; top:-10px; left:50%; transform:translateX(-50%); font-size:14px;
  text-shadow:0 0 8px var(--wolf-gold-bright);
  animation:wolfCrownPulse 2.5s ease-in-out infinite;
}
#wolfToolsDrawer .wolf-medallion.wolf-med-green{
  background:radial-gradient(circle at 35% 30%, rgba(0,255,136,.35), rgba(0,40,20,.85));
  border-color:var(--wolf-green);
  box-shadow:0 0 24px rgba(0,255,136,.5), 0 0 12px var(--wolf-gold-bright), inset 0 0 16px rgba(0,0,0,.5);
}

/* === Feature chips (small icon+text pills) === */
#wolfToolsDrawer .wolf-chips{ display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
#wolfToolsDrawer .wolf-chip{
  display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:20px;
  background:linear-gradient(135deg, rgba(212,175,55,.18), rgba(0,0,0,.3));
  border:1px solid rgba(212,175,55,.4); color:var(--wolf-text);
  font-size:10.5px; font-weight:600; white-space:nowrap;
}
#wolfToolsDrawer .wolf-chip .wolf-chip-ico{ font-size:12px; filter:drop-shadow(0 0 4px var(--wolf-purple-bright)); }

/* === Footer chain decoration === */
#wolfToolsDrawer .wolf-drawer-foot{
  position:relative; padding:22px 14px 18px; margin-top:8px;
  background:linear-gradient(180deg, transparent, rgba(212,175,55,.1));
  border-top:2px solid var(--wolf-gold-bright); text-align:center;
  box-shadow:0 -8px 20px rgba(255,215,0,.15);
}
#wolfToolsDrawer .wolf-chain-row{
  position:absolute; top:-10px; left:8px; right:8px; height:18px;
  display:flex; align-items:center; justify-content:center; gap:0;
  font-size:13px; line-height:1; color:var(--wolf-gold-bright);
  text-shadow:0 0 8px var(--wolf-gold-bright), 0 0 4px #fff;
  letter-spacing:1px; opacity:.9;
  animation:wolfChainShine 2.5s ease-in-out infinite;
  pointer-events:none;
}
@keyframes wolfChainShine{ 0%,100%{ opacity:.8; text-shadow:0 0 6px var(--wolf-gold-bright); } 50%{ opacity:1; text-shadow:0 0 12px var(--wolf-gold-bright), 0 0 6px #fff; } }
#wolfToolsDrawer .wolf-drawer-foot .wolf-foot-title{
  font-size:14px; font-weight:900; letter-spacing:.5px;
  background:linear-gradient(135deg, var(--wolf-gold-bright), #fff5b0, var(--wolf-gold-deep));
  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
  text-shadow:0 0 16px rgba(255,215,0,.4);
}
#wolfToolsDrawer .wolf-drawer-foot .wolf-foot-sub{
  font-size:11px; color:var(--wolf-purple-bright); margin-top:6px; font-weight:600;
  text-shadow:0 0 8px rgba(212,175,55,.5);
}
#wolfToolsDrawer .wolf-drawer-foot .wolf-foot-paws{
  font-size:12px; margin-top:8px; letter-spacing:4px; opacity:.7;
  filter:drop-shadow(0 0 4px var(--wolf-gold-bright));
}

/* === WOLF AI chat bubble === */
#wolfAiFab{
  position:fixed; bottom:22px; left:22px; z-index:2147483647 !important;
  width:62px; height:62px; border-radius:50%;
  background:radial-gradient(circle at 35% 30%, #1a0a2a, #050018);
  border:1px solid var(--wolf-purple-glow); cursor:pointer;
  box-shadow:0 0 24px var(--wolf-purple-glow);
  display:flex; align-items:center; justify-content:center; font-size:30px;
  position:fixed; transition:transform .3s ease;
}
#wolfAiFab:hover{ transform:scale(1.08); }
#wolfAiFab .wolf-eyes{ position:absolute; top:42%; left:50%; transform:translate(-50%,-50%); display:flex; gap:6px; }
#wolfAiFab .wolf-eyes::before, #wolfAiFab .wolf-eyes::after{
  content:''; width:5px; height:5px; border-radius:50%; background:var(--wolf-purple-bright);
  box-shadow:0 0 8px var(--wolf-purple-bright), 0 0 4px #fff;
  animation:wolfBlink 4s infinite;
}
@keyframes wolfBlink{ 0%,92%,100%{ transform:scaleY(1); } 95%{ transform:scaleY(.1); } }

#wolfAiPanel{
  position:fixed; bottom:96px; left:22px; z-index:2147483647 !important;
  width:min(380px, calc(100vw - 28px)); height:min(520px, calc(100vh - 140px));
  display:flex; flex-direction:column;
  background:linear-gradient(180deg, rgba(20,8,40,.92), rgba(8,4,20,.96));
  border:1px solid var(--wolf-purple-glow); border-radius:18px;
  box-shadow:0 18px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(212,175,55,.18);
  -webkit-backdrop-filter:blur(24px); backdrop-filter:blur(24px);
  color:var(--wolf-text); font-family:'Vazirmatn', system-ui, sans-serif;
  transform:translateY(20px) scale(.96); opacity:0; pointer-events:none;
  transition:transform .28s ease, opacity .28s ease; overflow:hidden;
}
#wolfAiPanel.wolf-show{ transform:translateY(0) scale(1); opacity:1; pointer-events:auto; }
#wolfAiPanel .wolf-ai-head{
  padding:12px 14px; border-bottom:1px solid var(--wolf-line);
  display:flex; align-items:center; gap:8px; background:rgba(212,175,55,.08);
}
#wolfAiPanel .wolf-ai-head .wolf-title{ font-weight:800; font-size:14px; color:var(--wolf-purple-bright); }
#wolfAiPanel .wolf-ai-head .wolf-sub{ font-size:10.5px; color:var(--wolf-mut); }
#wolfAiPanel .wolf-ai-head .wolf-actions{ margin-left:auto; display:flex; gap:4px; }
#wolfAiPanel .wolf-ai-head button{
  background:rgba(212,175,55,.15); color:var(--wolf-text); border:1px solid var(--wolf-line);
  border-radius:8px; padding:5px 8px; cursor:pointer; font-size:11px; font-family:inherit;
}
#wolfAiPanel .wolf-ai-head button:hover{ background:rgba(212,175,55,.3); }
#wolfAiPanel .wolf-ai-body{ flex:1; overflow-y:auto; padding:12px 14px; display:flex; flex-direction:column; gap:10px; }
#wolfAiPanel .wolf-msg{ max-width:85%; padding:9px 12px; border-radius:12px; font-size:13px; line-height:1.6; word-break:break-word; white-space:pre-wrap; }
#wolfAiPanel .wolf-msg.wolf-user{ align-self:flex-end; background:linear-gradient(135deg, var(--wolf-purple-deep), var(--wolf-purple)); color:#fff; border-bottom-right-radius:4px; }
#wolfAiPanel .wolf-msg.wolf-bot{ align-self:flex-start; background:rgba(255,255,255,.06); border:1px solid var(--wolf-line); border-bottom-left-radius:4px; }
#wolfAiPanel .wolf-msg.wolf-bot b{ color:var(--wolf-purple-bright); }
#wolfAiPanel .wolf-msg.wolf-bot code{
  display:block; background:rgba(0,0,0,.45); border:1px solid var(--wolf-line); border-radius:6px;
  padding:6px 8px; font-family:'Vazirmatn', ui-monospace, monospace; font-size:11.5px; margin-top:6px; white-space:pre-wrap; direction:ltr;
}
#wolfAiPanel .wolf-typing{ display:flex; gap:4px; align-self:flex-start; padding:9px 14px; }
#wolfAiPanel .wolf-typing span{
  width:7px; height:7px; border-radius:50%; background:var(--wolf-purple-bright);
  animation:wolfDot 1.2s infinite;
}
#wolfAiPanel .wolf-typing span:nth-child(2){ animation-delay:.2s; }
#wolfAiPanel .wolf-typing span:nth-child(3){ animation-delay:.4s; }
@keyframes wolfDot{ 0%,60%,100%{ transform:translateY(0); opacity:.4; } 30%{ transform:translateY(-5px); opacity:1; } }
#wolfAiPanel .wolf-ai-input{ padding:10px 12px; border-top:1px solid var(--wolf-line); display:flex; gap:8px; background:rgba(0,0,0,.25); }
#wolfAiPanel .wolf-ai-input textarea{
  flex:1; resize:none; max-height:80px; min-height:38px;
  background:rgba(0,0,0,.35); color:var(--wolf-text); border:1px solid var(--wolf-line); border-radius:10px;
  padding:8px 10px; font-family:inherit; font-size:13px; direction:rtl;
}
#wolfAiPanel .wolf-ai-input button{
  width:42px; background:linear-gradient(135deg, var(--wolf-purple-deep), var(--wolf-purple));
  color:#fff; border:0; border-radius:10px; cursor:pointer; font-size:18px;
}
#wolfAiPanel .wolf-chips{ display:flex; gap:6px; padding:6px 10px; flex-wrap:wrap; border-top:1px solid var(--wolf-line); background:rgba(0,0,0,.2); }
#wolfAiPanel .wolf-chips button{
  background:rgba(212,175,55,.15); color:var(--wolf-purple-bright); border:1px solid var(--wolf-line);
  border-radius:99px; padding:5px 11px; cursor:pointer; font-size:11.5px; font-family:inherit;
}
#wolfAiPanel .wolf-chips button:hover{ background:rgba(212,175,55,.3); }
#wolfAiPanel .wolf-msg .wolf-copy{
  display:inline-block; margin-top:6px; padding:3px 9px; font-size:10.5px; cursor:pointer;
  background:rgba(212,175,55,.18); border:1px solid var(--wolf-line); border-radius:6px; color:var(--wolf-purple-bright);
}

/* === Toast === */
#wolfToast{
  position:fixed; top:14px; left:50%; transform:translateX(-50%) translateY(-100px); z-index:2147483647 !important;
  background:rgba(20,8,40,.95); color:#fff; padding:10px 18px; border-radius:10px;
  border:1px solid var(--wolf-purple-glow); box-shadow:0 8px 24px rgba(0,0,0,.4);
  font-family:'Vazirmatn', system-ui, sans-serif; font-size:13px; opacity:0;
  transition:transform .35s ease, opacity .35s ease; pointer-events:none;
}
#wolfToast.wolf-show{ transform:translateX(-50%) translateY(0); opacity:1; }

/* === Maintenance / announcement banner === */
#wolfBanner{
  position:fixed; top:0; left:0; right:0; z-index:2147483647 !important;
  background:linear-gradient(90deg, rgba(212,175,55,.96), rgba(139,26,26,.96));
  color:#fff; padding:10px 16px; font-family:'Vazirmatn', system-ui, sans-serif; font-size:13px;
  text-align:center; box-shadow:0 2px 12px rgba(0,0,0,.4);
  transform:translateY(-100%); transition:transform .35s ease;
}
#wolfBanner.wolf-show{ transform:translateY(0); }
#wolfBanner.wolf-maint{ background:linear-gradient(90deg, rgba(239,68,68,.96), rgba(185,28,28,.96)); }
`;
      const WOLF_JS = `
(function(){
  function ts(){ return Date.now(); }
  function $(id){ return document.getElementById(id); }
  function post(path, body, cb){
    var xhr = new XMLHttpRequest();
    xhr.open('POST', path, true);
    xhr.setRequestHeader('Content-Type','application/json');
    xhr.onreadystatechange = function(){
      if (xhr.readyState === 4) {
        try { var j = JSON.parse(xhr.responseText); cb(j, xhr.status); }
        catch(e){ cb({error:'\u067E\u0627\u0633\u062E \u0646\u0627\u0645\u0639\u062A\u0628\u0631'}, xhr.status); }
      }
    };
    xhr.send(JSON.stringify(body||{}));
  }
  function toast(msg, dur){
    var t = $('wolfToast');
    if (!t){ t = document.createElement('div'); t.id='wolfToast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('wolf-show');
    clearTimeout(t._timer); t._timer = setTimeout(function(){ t.classList.remove('wolf-show'); }, dur||2500);
  }
  window.__wolfToast = toast;

  // === Theme + color picker ===
  function applyTheme(mode){
    if (mode === 'day') document.documentElement.classList.add('wolf-day');
    else document.documentElement.classList.remove('wolf-day');
    try { localStorage.setItem('wolfTheme', mode); } catch(e){}
  }
  function autoTheme(){
    try { var saved = localStorage.getItem('wolfTheme'); if (saved) return saved; } catch(e){}
    var h = new Date().getHours();
    return (h >= 6 && h < 18) ? 'day' : 'night';
  }
  function applyColor(c){
    document.documentElement.classList.remove('wolf-red','wolf-blue','wolf-pink','wolf-green');
    if (c && c !== 'purple') document.documentElement.classList.add('wolf-' + c);
    try { localStorage.setItem('wolfColor', c||'purple'); } catch(e){}
  }

  function ensureSwitch(){
    if ($('wolfThemeSwitch')) return;
    var btn = document.createElement('button');
    btn.id = 'wolfThemeSwitch'; btn.title = '\u062D\u0627\u0644\u062A \u0634\u0628/\u0631\u0648\u0632';
    btn.innerHTML = '<span class="wolf-icon">\u{1F319}</span>';
    btn.onclick = function(){
      var cur = document.documentElement.classList.contains('wolf-day') ? 'day' : 'night';
      applyTheme(cur === 'day' ? 'night' : 'day');
      btn.querySelector('.wolf-icon').textContent = cur === 'day' ? '\u2600\uFE0F' : '\u{1F319}';
      var cp = $('wolfColorPicker'); if (cp) cp.classList.toggle('wolf-show');
    };
    document.body.appendChild(btn);

    var cp = document.createElement('div');
    cp.id = 'wolfColorPicker';
    cp.innerHTML = '<div class="wolf-clr" data-c="purple" title="\u0628\u0646\u0641\u0634"></div>'
                 + '<div class="wolf-clr" data-c="blue" title="\u0622\u0628\u06CC"></div>'
                 + '<div class="wolf-clr" data-c="red" title="\u0642\u0631\u0645\u0632"></div>'
                 + '<div class="wolf-clr" data-c="pink" title="\u0635\u0648\u0631\u062A\u06CC"></div>'
                 + '<div class="wolf-clr" data-c="green" title="\u0633\u0628\u0632"></div>';
    cp.querySelectorAll('.wolf-clr').forEach(function(el){
      el.onclick = function(){ applyColor(el.getAttribute('data-c')); };
    });
    document.body.appendChild(cp);
  }

  // === Banner (announcement / maintenance) ===
  function ensureBanner(){
    if ($('wolfBanner')) return;
    var b = document.createElement('div'); b.id = 'wolfBanner'; document.body.appendChild(b);
  }
  function showBanner(text, isMaint){
    ensureBanner();
    var b = $('wolfBanner');
    b.textContent = text; b.className = 'wolf-show' + (isMaint ? ' wolf-maint' : '');
  }
  function hideBanner(){
    var b = $('wolfBanner'); if (b) b.className = '';
  }

  // === Tools FAB + drawer (admin only) ===
  function ensureTools(){
    var existingFab = $('wolfToolsFab');
    var existingDrawer = $('wolfToolsDrawer');
    // If both exist, just make sure onclick is bound and stop.
    if (existingFab && existingDrawer){
      if (!existingFab._wolfBound){
        existingFab.onclick = function(){
          existingDrawer.classList.toggle('wolf-show');
          if (existingDrawer.classList.contains('wolf-show')) loadStats();
        };
        existingFab._wolfBound = true;
      }
      return;
    }
    var fab = existingFab || document.createElement('button');
    if (!existingFab){
      fab.id='wolfToolsFab'; fab.title='\u0627\u0628\u0632\u0627\u0631\u0647\u0627\u06CC \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641';
      fab.innerHTML='<span class="wolf-fab-ring"></span>\u{1F451}<span class="wolf-fab-crown">\u{1F43A}</span>';
      document.body.appendChild(fab);
    }

    var dr = existingDrawer || document.createElement('div');
    var isNewDrawer = !existingDrawer;
    if (isNewDrawer){
      dr.id='wolfToolsDrawer';
      var closeBtn = document.createElement('button'); closeBtn.className='wolf-close'; closeBtn.innerHTML='\xD7';
      closeBtn.onclick = function(){ dr.classList.remove('wolf-show'); };
      dr.appendChild(closeBtn);

      // === Empire header: crown + gold title + subtitle ribbon + live badge ===
      var head = document.createElement('div'); head.className='wolf-drawer-head';
      head.innerHTML =
          '<div class="wolf-crown-top">\u{1F451}</div>'
        + '<h3>MASTER YOUSEF</h3>'
        + '<div class="wolf-subtitle">\u{1F43A} WOLF EMPIRE \u{1F43A}</div>'
        + '<div class="wolf-tag"><span class="wolf-live">\u0622\u0646\u0644\u0627\u06CC\u0646</span> <b>\u2022</b> \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A <b>\u0627\u0645\u067E\u0631\u0627\u0637\u0648\u0631\u06CC</b></div>';
      dr.appendChild(head);

      // === Body with premium empire sections ===
      var bodyDiv = document.createElement('div'); bodyDiv.className='wolf-body';

      // Section 1: Medallions row (gold-rim server badges like reference)
      bodyDiv.innerHTML += '<div class="wolf-section wolf-section-gold">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u{1F3F0}</span> \u0627\u0645\u067E\u0631\u0627\u0637\u0648\u0631\u06CC \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641</div>'
        +   '<div class="wolf-medallion-row">'
        +     '<div class="wolf-medallion"><span class="wolf-med-ico">\u{1F43A}</span><span class="wolf-med-txt">WOLF</span></div>'
        +     '<div class="wolf-medallion wolf-med-green"><span class="wolf-med-ico">\u26A1</span><span class="wolf-med-txt">X4G</span></div>'
        +     '<div class="wolf-medallion"><span class="wolf-med-ico">\u{1F451}</span><span class="wolf-med-txt">MASTER</span></div>'
        +   '</div>'
        +   '<div class="wolf-chips">'
        +     '<span class="wolf-chip"><span class="wolf-chip-ico">\u{1F512}</span> \u0627\u062A\u0635\u0627\u0644 \u0627\u0645\u0646 TLS</span>'
        +     '<span class="wolf-chip"><span class="wolf-chip-ico">\u{1F4F6}</span> \u067E\u06CC\u0646\u06AF \u0645\u0646\u0627\u0633\u0628</span>'
        +     '<span class="wolf-chip"><span class="wolf-chip-ico">\u26A1</span> \u0633\u0631\u0639\u062A \u0628\u0627\u0644\u0627</span>'
        +     '<span class="wolf-chip"><span class="wolf-chip-ico">\u{1F4E1}</span> \u0647\u0645\u0647 \u0627\u067E\u0631\u0627\u062A\u0648\u0631\u0647\u0627</span>'
        +   '</div>'
        + '</div>';

      // Section 2: Quick stat cards (gold-rim medallions)
      bodyDiv.innerHTML += '<div class="wolf-section">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u{1F4CA}</span> \u0622\u0645\u0627\u0631 \u0627\u0645\u067E\u0631\u0627\u0637\u0648\u0631\u06CC</div>'
        +   '<div class="wolf-cards">'
        +     '<div class="wolf-card"><span class="wolf-num" id="wolfCardTotal">\u2014</span><span class="wolf-lbl">\u{1F465} \u06A9\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</span></div>'
        +     '<div class="wolf-card"><span class="wolf-num" id="wolfCardActive">\u2014</span><span class="wolf-lbl">\u{1F7E2} \u0641\u0639\u0627\u0644</span></div>'
        +     '<div class="wolf-card"><span class="wolf-num" id="wolfCardOnline">\u2014</span><span class="wolf-lbl">\u{1F310} \u0622\u0646\u0644\u0627\u06CC\u0646</span></div>'
        +     '<div class="wolf-card"><span class="wolf-num" id="wolfCardTickets">\u2014</span><span class="wolf-lbl">\u{1F3AB} \u062A\u06CC\u06A9\u062A \u0628\u0627\u0632</span></div>'
        +   '</div>'
        +   '<div class="wolf-stat" id="wolfStatsLine">\u23F3 \u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026</div>'
        +   '<div class="wolf-row"><button class="wolf-btn wolf-gold" id="wolfBtnStats">\u{1F504} \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062C\u062F\u062F</button>'
        +   '<button class="wolf-btn" id="wolfBtnUsers">\u{1F465} \u0644\u06CC\u0633\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</button></div>'
        + '</div>';

      // Section 3: Quick actions (danger zone with green/gold)
      bodyDiv.innerHTML += '<div class="wolf-section wolf-section-green">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u26A1</span> \u0639\u0645\u0644\u06CC\u0627\u062A \u0633\u0631\u06CC\u0639</div>'
        +   '<div class="wolf-row"><button class="wolf-btn wolf-success" id="wolfBtnRevive">\u{1F50C} \u0648\u0635\u0644 \u0647\u0645\u0647</button>'
        +   '<button class="wolf-btn wolf-danger" id="wolfBtnKill">\u{1F6D1} \u0642\u0637\u0639 \u0627\u0636\u0637\u0631\u0627\u0631\u06CC</button></div>'
        +   '<div class="wolf-row"><button class="wolf-btn" id="wolfBtnMaint">\u{1F6E0} \u062D\u0627\u0644\u062A \u062A\u0639\u0645\u06CC\u0631</button>'
        +   '<button class="wolf-btn wolf-gold" id="wolfBtnBackup">\u{1F4BE} \u0628\u06A9\u0627\u067E \u0627\u0645\u067E\u0631\u0627\u0637\u0648\u0631\u06CC</button></div>'
        + '</div>';

      // Section 4: Announcements
      bodyDiv.innerHTML += '<div class="wolf-section">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u{1F4E3}</span> \u0627\u0639\u0644\u0627\u0646 \u0648 \u062A\u0639\u0645\u06CC\u0631</div>'
        +   '<textarea id="wolfAnnounceText" placeholder="\u0645\u062A\u0646 \u0627\u0639\u0644\u0627\u0646 \u06CC\u0627 \u062D\u0627\u0644\u062A \u062A\u0639\u0645\u06CC\u0631\u2026"></textarea>'
        +   '<div class="wolf-row" style="margin-top:8px"><button class="wolf-btn wolf-success" id="wolfBtnSetAnnounce">\u{1F4E3} \u062B\u0628\u062A \u0627\u0639\u0644\u0627\u0646</button>'
        +   '<button class="wolf-btn wolf-gold" id="wolfBtnSetMaint">\u{1F6E0} \u062B\u0628\u062A \u062A\u0639\u0645\u06CC\u0631</button>'
        +   '<button class="wolf-btn wolf-danger" id="wolfBtnClearAnnounce">\u{1F9F9} \u067E\u0627\u06A9</button></div>'
        +   '<button class="wolf-btn" id="wolfBtnAnnounce" style="margin-top:8px;width:100%">\u{1F4E3} \u062B\u0628\u062A \u0633\u0631\u06CC\u0639 \u0627\u0639\u0644\u0627\u0646</button>'
        + '</div>';

      // Section 5: Tickets
      bodyDiv.innerHTML += '<div class="wolf-section">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u{1F3AB}</span> \u062A\u06CC\u06A9\u062A\u200C\u0647\u0627</div>'
        +   '<div class="wolf-row"><button class="wolf-btn" id="wolfBtnTickets" style="width:100%">\u{1F3AB} \u062A\u06CC\u06A9\u062A\u200C\u0647\u0627\u06CC \u0628\u0627\u0632</button></div>'
        +   '<div class="wolf-out" id="wolfTicketsOut">\u2014</div>'
        + '</div>';

      // Section 6: Proxy tools
      bodyDiv.innerHTML += '<div class="wolf-section wolf-section-gold">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u{1F4F1}</span> \u0627\u0628\u0632\u0627\u0631 \u067E\u0631\u0648\u06A9\u0633\u06CC</div>'
        +   '<div class="wolf-row"><button class="wolf-btn" id="wolfBtnGenSub">\u{1F4F1} \u0633\u0627\u062E\u062A \u067E\u0631\u0648\u06A9\u0633\u06CC</button>'
        +   '<button class="wolf-btn" id="wolfBtnHealth">\u{1FA7A} \u062A\u0633\u062A \u0644\u06CC\u0646\u06A9</button></div>'
        +   '<div class="wolf-row"><button class="wolf-btn wolf-gold" id="wolfBtnViewer" style="width:100%">\u{1F50E} \u0633\u0627\u062E\u062A \u0644\u06CC\u0646\u06A9 \u0647\u0645\u06A9\u0627\u0631</button></div>'
        +   '<div class="wolf-out" id="wolfActionOut"></div>'
        + '</div>';

      // Section 7: Panel info
      bodyDiv.innerHTML += '<div class="wolf-section">'
        +   '<div class="wolf-section-label"><span class="wolf-sec-ico">\u2139\uFE0F</span> \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0646\u0644</div>'
        +   '<div class="wolf-stat" id="wolfPanelInfo">\u2014</div>'
        + '</div>';

      dr.appendChild(bodyDiv);

      // === Footer with chains decoration ===
      var foot = document.createElement('div'); foot.className='wolf-drawer-foot';
      foot.innerHTML =
          '<div class="wolf-chain-row">\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3</div>'
        + '<div class="wolf-foot-title">\u{1F451} MASTER YOUSEF WOLF EMPIRE \u{1F451}</div>'
        + '<div class="wolf-foot-sub">\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u0628\u0627 \u0642\u062F\u0631\u062A \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641</div>'
        + '<div class="wolf-foot-paws">\u{1F43E} \u{1F43E} \u{1F43E}</div>';
      dr.appendChild(foot);

      document.body.appendChild(dr);
    }

    if (!fab._wolfBound){
      fab.onclick = function(){
        dr.classList.toggle('wolf-show');
        if (dr.classList.contains('wolf-show')) loadStats();
      };
      fab._wolfBound = true;
    }

    function out(id, txt){ var e=$(id); if(e){ e.textContent = txt; } }
    function setHTML(id, html){ var e=$(id); if(e){ e.innerHTML = html; } }

    function fmtUptime(sec){
      sec = sec||0;
      var d = Math.floor(sec/86400), h = Math.floor((sec%86400)/3600), m = Math.floor((sec%3600)/60);
      if (d>0) return d+' \u0631\u0648\u0632 \u0648 '+h+' \u0633\u0627\u0639\u062A';
      if (h>0) return h+' \u0633\u0627\u0639\u062A \u0648 '+m+' \u062F\u0642\u06CC\u0642\u0647';
      return m+' \u062F\u0642\u06CC\u0642\u0647';
    }

    function loadStats(){
      out('wolfStatsLine', '\u23F3 \u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026');
      post('/_my/api/stats', {}, function(j, s){
        if (s !== 200){ out('wolfStatsLine', '\u274C \u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0622\u0645\u0627\u0631'); return; }
        var u = j.users||{}, h = j.health||{};
        // Fill stat cards
        out('wolfCardTotal', u.total||0);
        out('wolfCardActive', u.active||0);
        out('wolfCardOnline', j.onlineNow||0);
        out('wolfCardTickets', j.ticketsOpen||0);
        // Detailed stats
        out('wolfStatsLine',
          '\u{1F465} \u06A9\u0644: '+u.total+' \u2022 \u0641\u0639\u0627\u0644: '+u.active+' \u2022 \u0645\u0646\u0642\u0636\u06CC: '+u.expired+' \u2022 \u0646\u0632\u062F\u06CC\u06A9 \u0627\u0646\u0642\u0636\u0627: '+u.nearExpiry+'\\n'
          + '\u{1F3AB} \u062A\u06CC\u06A9\u062A \u0628\u0627\u0632: '+(j.ticketsOpen||0)+' \u2022 \u{1F310} \u0622\u0646\u0644\u0627\u06CC\u0646: '+(j.onlineNow||0)+'\\n'
          + '\u2699\uFE0F Worker: '+(h.worker?'\u{1F7E2} \u0633\u0627\u0644\u0645':'\u{1F534} \u0642\u0637\u0639')+' \u2022 \u23F1 \u0622\u067E\u200C\u062A\u0627\u06CC\u0645: '+fmtUptime(h.uptimeSec)
        );
        // Panel info footer
        out('wolfPanelInfo',
          '\u{1F43A} \u0628\u0631\u0646\u062F: MASTER YOUSEF WOLF EMPIRE\\n'
          + '\u{1F310} \u0622\u062F\u0631\u0633: '+location.host+'\\n'
          + '\u{1F4CA} \u0648\u0636\u0639\u06CC\u062A: '+(h.worker?'\u{1F7E2} \u0641\u0639\u0627\u0644':'\u{1F534} \u063A\u06CC\u0631\u0641\u0639\u0627\u0644')+' \u2022 \u23F1 '+fmtUptime(h.uptimeSec)
        );
      });
    }
    if ($('wolfBtnStats')) $('wolfBtnStats').onclick = loadStats;

    if ($('wolfBtnUsers')) $('wolfBtnUsers').onclick = function(){
      post('/_my/api/users', {q:''}, function(j, s){
        if (s !== 200){ out('wolfActionOut', '\u062E\u0637\u0627: '+(j.error||s)); return; }
        var lines = (j.users||[]).map(function(u){
          var stat = u.enabled ? (u.expiry && u.expiry < Date.now() ? '\u{1F534} \u0645\u0646\u0642\u0636\u06CC' : '\u{1F7E2} \u0641\u0639\u0627\u0644') : '\u{1F7E0} \u063A\u06CC\u0631\u0641\u0639\u0627\u0644';
          return '['+u.name+'] '+stat+' \u2022 \u0631\u0648\u0632: '+(u.expiry?Math.max(0,Math.ceil((u.expiry-Date.now())/86400000)):'\u221E')+' \u2022 \u0645\u0635\u0631\u0641: '+(u.quota?((u.used||0)/1073741824).toFixed(2)+'/'+(u.quota/1073741824).toFixed(0)+'GB':((u.used||0)/1073741824).toFixed(2)+'GB/\u221E');
        });
        out('wolfActionOut', lines.join('\\\\n') || '\u0628\u062F\u0648\u0646 \u06A9\u0627\u0631\u0628\u0631');
      });
    };

    if ($('wolfBtnKill')) $('wolfBtnKill').onclick = function(){
      if (!confirm('\u0642\u0637\u0639 \u0627\u0636\u0637\u0631\u0627\u0631\u06CC \u0647\u0645\u0647\u200C\u06CC \u0627\u06CC\u0646\u0628\u0627\u0646\u062F\u0647\u0627\u061F \u0648\u0636\u0639\u06CC\u062A \u0642\u0628\u0644\u06CC \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.')) return;
      post('/_my/api/kill', {action:'on'}, function(j, s){
        out('wolfActionOut', s===200 ? ('\u{1F6D1} \u0647\u0645\u0647 \u0642\u0637\u0639 \u0634\u062F\u0646\u062F. '+j.disabled+' \u0627\u06CC\u0646\u0628\u0627\u0646\u062F.') : ('\u062E\u0637\u0627: '+(j.error||s)));
      });
    };
    if ($('wolfBtnRevive')) $('wolfBtnRevive').onclick = function(){
      post('/_my/api/kill', {action:'off'}, function(j, s){
        out('wolfActionOut', s===200 ? ('\u{1F50C} \u0647\u0645\u0647 \u0648\u0635\u0644 \u0634\u062F\u0646\u062F. '+j.restored+' \u0627\u06CC\u0646\u0628\u0627\u0646\u062F.') : ('\u062E\u0637\u0627: '+(j.error||s)));
      });
    };
    if ($('wolfBtnViewer')) $('wolfBtnViewer').onclick = function(){
      post('/_my/api/viewer', {action:'new'}, function(j, s){
        if (s===200){ out('wolfActionOut', '\u0644\u06CC\u0646\u06A9 \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC:\\\\n'+location.origin+'/_my/view/'+j.token); toast('\u0644\u06CC\u0646\u06A9 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F'); }
        else out('wolfActionOut', '\u062E\u0637\u0627: '+(j.error||s));
      });
    };
    if ($('wolfBtnBackup')) $('wolfBtnBackup').onclick = function(){
      toast('\u062F\u0631 \u062D\u0627\u0644 \u0628\u06A9\u0627\u067E\u2026'); post('/_my/api/backup', {}, function(j, s){
        out('wolfActionOut', s===200 ? ('\u{1F4BE} '+j.message) : ('\u062E\u0637\u0627: '+(j.error||s)));
      });
    };
    if ($('wolfBtnTickets')) $('wolfBtnTickets').onclick = function(){
      post('/_my/api/tickets', {action:'list'}, function(j, s){
        if (s !== 200){ out('wolfTicketsOut', '\u062E\u0637\u0627'); return; }
        var t = (j.tickets||[]).map(function(x){
          return '#'+x.id+' ['+x.user+'] '+(x.subject||'')+' ('+x.status+')';
        });
        out('wolfTicketsOut', t.join('\\\\n') || '\u062A\u06CC\u06A9\u062A \u0628\u0627\u0632\u06CC \u0646\u06CC\u0633\u062A');
      });
    };
    if ($('wolfBtnAnnounce')) $('wolfBtnAnnounce').onclick = function(){
      var t = ($('wolfAnnounceText').value||'').trim();
      post('/_my/api/announce', {action:'on', text:t}, function(j, s){
        out('wolfActionOut', s===200 ? '\u{1F4E3} \u0627\u0639\u0644\u0627\u0646 \u062B\u0628\u062A \u0634\u062F' : ('\u062E\u0637a: '+(j.error||s)));
      });
    };
    if ($('wolfBtnSetMaint')) $('wolfBtnSetMaint').onclick = function(){
      var t = ($('wolfAnnounceText').value||'').trim() || '\u062F\u0631 \u062D\u0627\u0644 \u062A\u0639\u0645\u06CC\u0631 \u0648 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC';
      post('/_my/api/maint', {action:'on', text:t}, function(j, s){
        out('wolfActionOut', s===200 ? '\u{1F6E0} \u062D\u0627\u0644\u062A \u062A\u0639\u0645\u06CC\u0631 \u0641\u0639\u0627\u0644 \u0634\u062F' : ('\u062E\u0637\u0627: '+(j.error||s)));
      });
    };
    if ($('wolfBtnClearAnnounce')) $('wolfBtnClearAnnounce').onclick = function(){
      post('/_my/api/announce', {action:'off'}, function(){ post('/_my/api/maint',{action:'off'}, function(j,s){ out('wolfActionOut','\u067E\u0627\u06A9 \u0634\u062F'); }); });
    };
    if ($('wolfBtnGenSub')) $('wolfBtnGenSub').onclick = function(){
      var name = prompt('\u0627\u0633\u0645 \u067E\u0631\u0648\u06A9\u0633\u06CC \u062C\u062F\u06CC\u062F:'); if (!name) return;
      var days = parseInt(prompt('\u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632 (0=\u0646\u0627\u0645\u062D\u062F\u0648\u062F):','0')||'0',10);
      var gb = parseFloat(prompt('\u062D\u062C\u0645 GB (0=\u0646\u0627\u0645\u062D\u062F\u0648\u062F):','0')||'0');
      post('/_my/api/newproxy', {name:name, days:days, gb:gb, nosub:false}, function(j, s){
        if (s===200){ out('wolfActionOut', '\u2705 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F:\\\\n'+j.subUrl+'\\\\nUUID: '+j.uuid); toast('\u067E\u0631\u0648\u06A9\u0633\u06CC \u0633\u0627\u062E\u062A\u0647 \u0634\u062F'); }
        else out('wolfActionOut', '\u062E\u0637\u0627: '+(j.error||s));
      });
    };
    if ($('wolfBtnHealth')) $('wolfBtnHealth').onclick = function(){
      var sub = prompt('\u0622\u06CC\u062F\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u06CC\u0627 \u0644\u06CC\u0646\u06A9 \u06A9\u0627\u0645\u0644:'); if (!sub) return;
      post('/_my/api/diag', {sub:sub}, function(j, s){
        out('wolfActionOut', s===200 ? (j.report||'\u2014') : ('\u062E\u0637\u0627: '+(j.error||s)));
      });
    };
  }

  // === WOLF AI panel ===
  function ensureAi(){
    if ($('wolfAiFab')) return;
    var fab = document.createElement('button'); fab.id='wolfAiFab'; fab.title='WOLF AI';
    fab.innerHTML = '\u{1F43A}<span class="wolf-eyes"></span>';
    document.body.appendChild(fab);

    var p = document.createElement('div'); p.id='wolfAiPanel';
    p.innerHTML = '<div class="wolf-ai-head">'
      + '<div><div class="wolf-title">\u{1F43A} WOLF AI</div><div class="wolf-sub">\u062F\u0633\u062A\u06CC\u0627\u0631 \u0647\u0648\u0634\u0645\u0646\u062F \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641</div></div>'
      + '<div class="wolf-actions"><button id="wolfAiNew">\u062C\u062F\u06CC\u062F</button><button id="wolfAiClear">\u067E\u0627\u06A9</button><button id="wolfAiExport">\u062E\u0631\u0648\u062C\u06CC</button><button id="wolfAiToggle">\xD7</button></div>'
      + '</div>'
      + '<div class="wolf-ai-body" id="wolfAiBody"></div>'
      + '<div class="wolf-chips" id="wolfAiChips"></div>'
      + '<div class="wolf-ai-input"><textarea id="wolfAiInput" placeholder="\u0633\u0648\u0627\u0644\u062A \u0631\u0648 \u0628\u067E\u0631\u0633\u2026" rows="1"></textarea><button id="wolfAiSend">\u27A4</button></div>';
    document.body.appendChild(p);

    fab.onclick = function(){ p.classList.toggle('wolf-show'); };
    $('wolfAiToggle').onclick = function(){ p.classList.remove('wolf-show'); };
    $('wolfAiNew').onclick = function(){ try{ localStorage.removeItem('wolfAiHist'); }catch(e){} $('wolfAiBody').innerHTML=''; renderChips(); };
    $('wolfAiClear').onclick = function(){ $('wolfAiBody').innerHTML=''; };
    $('wolfAiExport').onclick = function(){
      var txt = Array.from($('wolfAiBody').children).map(function(m){
        return (m.classList.contains('wolf-user')?'[\u0634\u0645\u0627] ':'[WOLF] ')+m.innerText;
      }).join('\\\\n');
      var blob = new Blob([txt], {type:'text/plain'});
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download='wolf-ai-chat.txt'; a.click();
    };

    function loadHist(){
      try { return JSON.parse(localStorage.getItem('wolfAiHist')||'[]'); } catch(e){ return []; }
    }
    function saveHist(h){ try { localStorage.setItem('wolfAiHist', JSON.stringify(h.slice(-30))); } catch(e){} }
    function renderHist(){
      var body = $('wolfAiBody'); body.innerHTML='';
      loadHist().forEach(function(m){ addMsg(m.role, m.text, false); });
    }
    function addMsg(role, text, save){
      var body = $('wolfAiBody');
      var m = document.createElement('div');
      m.className = 'wolf-msg ' + (role==='user'?'wolf-user':'wolf-bot');
      m.innerHTML = formatMd(text);
      var cp = document.createElement('span'); cp.className='wolf-copy'; cp.textContent='\u06A9\u067E\u06CC'; cp.onclick=function(){ navigator.clipboard && navigator.clipboard.writeText(text); toast('\u06A9\u067E\u06CC \u0634\u062F'); };
      m.appendChild(cp);
      body.appendChild(m); body.scrollTop = body.scrollHeight;
      if (save){ var h = loadHist(); h.push({role:role, text:text}); saveHist(h); }
    }
    function formatMd(t){
      // bold + triple-backtick code blocks; use charCode for backticks
      var bt = String.fromCharCode(96);
      var triple = bt + bt + bt;
      var esc = t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      esc = esc.replace(/\\\\*\\\\*([^*]+)\\\\*\\\\*/g,'<b>$1</b>');
      var escaped = triple.replace(/[-\\\\/\\\\\\\\^$*+?.()|[\\\\]{}]/g, '\\\\\\\\$&');
      var re = new RegExp(escaped + '([\\\\\\\\s\\\\\\\\S]*?)' + escaped, 'g');
      esc = esc.replace(re, '<code>$1</code>');
      return esc;
    }
    function showTyping(){
      var body = $('wolfAiBody'); var t = document.createElement('div'); t.className='wolf-typing'; t.id='wolfTyping';
      t.innerHTML='<span></span><span></span><span></span>'; body.appendChild(t); body.scrollTop = body.scrollHeight;
    }
    function hideTyping(){ var t=$('wolfTyping'); if(t) t.remove(); }

    function send(text){
      if (!text || !text.trim()) return;
      addMsg('user', text, true);
      $('wolfAiInput').value='';
      showTyping();
      var hist = loadHist(); hist.push({role:'user', text:text});
      post('/_my/api/ai', {msg:text, hist:hist.slice(-10)}, function(j, s){
        hideTyping();
        if (s===200 && j.reply){ addMsg('bot', j.reply, true); }
        else { addMsg('bot', '\u26A0\uFE0F '+(j.error||'\u062E\u0637\u0627\u06CC \u0646\u0627\u0634\u0646\u0627\u062E\u062A\u0647'), false); }
      });
    }
    $('wolfAiSend').onclick = function(){ send($('wolfAiInput').value); };
    $('wolfAiInput').addEventListener('keydown', function(e){ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); send(this.value); } });

    function renderChips(){
      var c = $('wolfAiChips'); c.innerHTML='';
      var admin = (document.cookie.indexOf('wolf_admin=1') !== -1) || !!window.__wolfIsAdmin;
      var chips = admin
        ? ['\u062E\u0644\u0627\u0635\u0647\u200C\u06CC \u0648\u0636\u0639\u06CC\u062A \u0627\u0645\u0631\u0648\u0632 \u0686\u06CC\u0647\u061F','\u0686\u0646\u062F \u06A9\u0627\u0631\u0628\u0631 \u0646\u0632\u062F\u06CC\u06A9 \u0627\u0646\u0642\u0636\u0627 \u062F\u0627\u0631\u06CC\u0645\u061F','\u062A\u06CC\u06A9\u062A\u200C\u0647\u0627\u06CC \u0628\u0627\u0632 \u0631\u0648 \u0628\u06AF\u0648','\u0633\u0644\u0627\u0645\u062A \u0633\u0631\u0648\u0631 \u0686\u0637\u0648\u0631\u0647\u061F']
        : ['\u0627\u0634\u062A\u0631\u0627\u06A9\u0645 \u06A9\u06CC \u062A\u0645\u0648\u0645 \u0645\u06CC\u0634\u0647\u061F','\u0686\u0637\u0648\u0631 \u0648\u0635\u0644 \u0634\u0645\u061F','\u0645\u0635\u0631\u0641\u0645 \u0686\u0642\u062F\u0631\u0647\u061F','\u0633\u0631\u0639\u062A \u0686\u0637\u0648\u0631\u0647\u061F'];
      chips.forEach(function(q){
        var b = document.createElement('button'); b.textContent=q; b.onclick=function(){ send(q); };
        c.appendChild(b);
      });
    }

    renderHist(); renderChips();
  }

  // === Boot ===
  function ensureAll(){
    ensureSwitch();
    ensureBanner();
    ensureTools();
    ensureAi();
  }
  function boot(){
    applyTheme(autoTheme());
    try { applyColor(localStorage.getItem('wolfColor')||'purple'); } catch(e){ applyColor('purple'); }
    ensureAll();

    // Re-inject after delays in case the panel's SPA renders after us
    setTimeout(ensureAll, 300);
    setTimeout(ensureAll, 1000);
    setTimeout(ensureAll, 2500);
    setTimeout(ensureAll, 5000);

    // Watch for our elements being removed and re-add them
    try {
      var mo = new MutationObserver(function(mutations){
        // Check if any of our FABs are missing
        if (!$('wolfToolsFab') || !$('wolfAiFab') || !$('wolfThemeSwitch')) {
          ensureAll();
        }
      });
      mo.observe(document.body, { childList:true, subtree:false });
    } catch(e){}

    // Load banner state
    fetch('/_my/api/banner').then(function(r){ return r.json(); }).then(function(j){
      if (j && j.maint && j.maint.on) showBanner('\u{1F6E0} \u062D\u0627\u0644\u062A \u062A\u0639\u0645\u06CC\u0631: '+(j.maint.text||''), true);
      else if (j && j.announce && j.announce.on) showBanner('\u{1F4E3} '+(j.announce.text||''), false);
    }).catch(function(){});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
`;
      const WOLF_SUB_CSS = `/* === WOLF EMPIRE \u2014 Subscription page neon-fantasy overrides ===
   This CSS is injected only on the /sub page (via body class .wolf-sub-page).
   It transforms the default Sukot sub page into the neon-fantasy empire theme
   matching the reference design: black/neon-purple background, gold-rim cards,
   green neon status, gold gradient title, medallions, chains. */

/* Force night-mode color scheme on the sub page (override data-theme="rose" etc) */
html.wolf-sub-page {
  --bg0: #070505;
  --bg1: #14090a;
  --bg2: #1a0830;
  --txt: #f5ecd6;
  --mut: #b8a47a;
  --line: rgba(212,175,55,.22);
  --blue: #d4af37;
  --cyan: #f0d060;
  --purple: #d4af37;
  --gold: #FFD700;
  --green: #00FF88;
  --red: #ef4444;
  --pink: #ec4899;
  --card: rgba(30,14,14,.65);
  --shadow: 0 18px 60px rgba(0,0,0,.6);
  background: #070505 !important;
  color: #f5ecd6 !important;
}

html.wolf-sub-page body {
  background:
    radial-gradient(circle at 15% 5%, rgba(212,175,55,.18), transparent 45%),
    radial-gradient(circle at 85% 95%, rgba(0,255,136,.10), transparent 45%),
    radial-gradient(circle at 50% 50%, rgba(139,26,26,.08), transparent 60%),
    linear-gradient(165deg, #070505 0%, #14090a 50%, #050010 100%) !important;
  background-attachment: fixed;
  color: #f5ecd6 !important;
  font-family: 'Vazirmatn', system-ui, sans-serif !important;
}

/* === Wrapper \u2014 gold border container === */
html.wolf-sub-page .wrap {
  max-width: 720px;
  margin: 0 auto;
  padding: 14px;
  position: relative;
}

/* === Header (head3d) \u2014 empire banner with crown === */
html.wolf-sub-page .head, html.wolf-sub-page #head3d {
  position: relative;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(255,215,0,.18), transparent 65%),
    linear-gradient(135deg, rgba(212,175,55,.28), rgba(139,26,26,.12) 60%, transparent);
  border: 2px solid #FFD700 !important;
  border-radius: 22px !important;
  padding: 22px 18px 18px !important;
  margin-bottom: 16px !important;
  box-shadow:
    0 0 50px rgba(212,175,55,.35),
    0 0 30px rgba(255,215,0,.25),
    inset 0 1px 0 rgba(255,255,255,.06) !important;
  overflow: hidden;
  text-align: center;
}
html.wolf-sub-page .head::before, html.wolf-sub-page #head3d::before {
  content: '\u{1F451}';
  display: block;
  font-size: 34px;
  line-height: 1;
  margin-bottom: 6px;
  text-shadow: 0 0 18px #FFD700, 0 0 8px #fff;
  animation: wolfCrownPulse 2.5s ease-in-out infinite;
}
@keyframes wolfCrownPulse { 0%,100%{ transform:translateY(0) scale(1); } 50%{ transform:translateY(-3px) scale(1.08); } }

/* Brand text (MASTER YOUSEF) \u2014 gold gradient */
html.wolf-sub-page .brand {
  font-size: 28px !important;
  font-weight: 900 !important;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #FFD700, #fff5b0, #B8860B) !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  text-shadow: 0 0 24px rgba(255,215,0,.5);
  margin: 4px 0 !important;
  display: block;
}

/* Subtitle ribbon */
html.wolf-sub-page .subt {
  display: inline-block;
  font-size: 11px !important;
  font-weight: 700;
  color: #f0d060 !important;
  letter-spacing: 1px;
  margin-top: 4px;
  padding: 3px 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(212,175,55,.2), rgba(0,0,0,.3));
  border: 1px solid rgba(212,175,55,.4);
}

/* Avatar with gold ring */
html.wolf-sub-page .head .halo, html.wolf-sub-page #head3d .halo {
  position: relative;
  display: inline-block;
  padding: 4px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFD700, #B8860B);
  box-shadow: 0 0 24px rgba(255,215,0,.5), 0 0 12px rgba(212,175,55,.4);
  margin-bottom: 8px;
}
html.wolf-sub-page .head .halo img, html.wolf-sub-page #head3d .halo img,
html.wolf-sub-page .head img.av, html.wolf-sub-page #head3d img.av {
  border-radius: 50%;
  border: 2px solid #FFD700;
  box-shadow: inset 0 0 12px rgba(0,0,0,.5);
}

/* === Hint text \u2014 subtle glow === */
html.wolf-sub-page .hint {
  background: rgba(212,175,55,.10) !important;
  border: 1px solid rgba(212,175,55,.3) !important;
  border-radius: 14px !important;
  padding: 12px 14px !important;
  margin: 12px 0 !important;
  color: #c8b8e8 !important;
  font-size: 12px !important;
  line-height: 1.8 !important;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.04);
}

/* === Cards \u2014 gold-rim neon glassmorphism === */
html.wolf-sub-page .card, html.wolf-sub-page .tgcard, html.wolf-sub-page .tgcard2 {
  position: relative;
  background:
    linear-gradient(180deg, rgba(212,175,55,.12), rgba(10,4,24,.7)) !important;
  border: 1.5px solid rgba(255,215,0,.4) !important;
  border-radius: 18px !important;
  padding: 16px !important;
  margin: 12px 0 !important;
  box-shadow:
    0 8px 32px rgba(0,0,0,.5),
    0 0 24px rgba(212,175,55,.18),
    inset 0 1px 0 rgba(255,255,255,.05) !important;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  overflow: hidden;
}
html.wolf-sub-page .card::before, html.wolf-sub-page .tgcard2::before {
  content: '';
  position: absolute;
  top: 0; left: 16px; right: 16px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,215,0,.6), transparent);
}

/* Card headings \u2014 gold gradient */
html.wolf-sub-page .card h2, html.wolf-sub-page .tgcard2 h2 {
  font-size: 15px !important;
  font-weight: 800 !important;
  color: #FFD700 !important;
  text-shadow: 0 0 12px rgba(255,215,0,.5);
  margin: 0 0 12px !important;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255,215,0,.2);
  display: flex;
  align-items: center;
  gap: 8px;
}
html.wolf-sub-page .card h2 .hic, html.wolf-sub-page .tgcard2 h2 .hic {
  display: inline-flex;
  width: 28px; height: 28px;
  align-items: center; justify-content: center;
  background: linear-gradient(135deg, rgba(255,215,0,.25), rgba(184,134,11,.12));
  border: 1px solid rgba(255,215,0,.5);
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(255,215,0,.3);
}
html.wolf-sub-page .card h2 .hic svg, html.wolf-sub-page .tgcard2 h2 .hic svg {
  width: 16px; height: 16px;
  stroke: #FFD700;
  filter: drop-shadow(0 0 4px rgba(255,215,0,.6));
}
html.wolf-sub-page .card h2 .ln, html.wolf-sub-page .tgcard2 h2 .ln {
  color: #00FF88 !important;
  font-size: 10px !important;
  margin-right: auto !important;
  padding: 3px 10px;
  background: rgba(0,255,136,.15);
  border: 1px solid rgba(0,255,136,.4);
  border-radius: 10px;
  font-weight: 700;
  text-shadow: 0 0 8px rgba(0,255,136,.5);
}

/* === Code blocks (subscription URL) === */
html.wolf-sub-page code, html.wolf-sub-page #suburl {
  background: rgba(0,0,0,.5) !important;
  color: #c8b8e8 !important;
  border: 1px solid rgba(212,175,55,.3) !important;
  border-radius: 8px !important;
  padding: 8px 10px !important;
  font-size: 11px !important;
  word-break: break-all;
  display: block;
  font-family: 'Courier New', monospace;
}

/* === Buttons \u2014 neon glassmorphism === */
html.wolf-sub-page .btn {
  background: linear-gradient(135deg, rgba(212,175,55,.3), rgba(139,26,26,.15)) !important;
  color: #f5ecd6 !important;
  border: 1px solid rgba(212,175,55,.55) !important;
  border-radius: 12px !important;
  padding: 10px 14px !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  cursor: pointer;
  transition: all .25s cubic-bezier(.34,1.56,.64,1) !important;
  box-shadow: 0 2px 10px rgba(212,175,55,.2), inset 0 1px 0 rgba(255,255,255,.1) !important;
  text-shadow: 0 1px 2px rgba(0,0,0,.5);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
}
html.wolf-sub-page .btn:hover {
  background: linear-gradient(135deg, rgba(212,175,55,.5), rgba(139,26,26,.28)) !important;
  border-color: #f0d060 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 24px rgba(212,175,55,.45), 0 0 20px rgba(212,175,55,.35) !important;
}
html.wolf-sub-page .btn:active { transform: translateY(0) scale(.97) !important; }
html.wolf-sub-page .btn svg { width: 14px; height: 14px; stroke: currentColor; }

/* Ghost buttons \u2014 gold outline */
html.wolf-sub-page .btn.ghost {
  background: linear-gradient(135deg, rgba(255,215,0,.18), rgba(184,134,11,.08)) !important;
  border-color: rgba(255,215,0,.5) !important;
  color: #fff5b0 !important;
  text-shadow: 0 0 8px rgba(255,215,0,.4);
}
html.wolf-sub-page .btn.ghost:hover {
  background: linear-gradient(135deg, rgba(255,215,0,.35), rgba(184,134,11,.18)) !important;
  border-color: #FFD700 !important;
  box-shadow: 0 8px 24px rgba(255,215,0,.4), 0 0 20px rgba(255,215,0,.3) !important;
}

/* Action rows */
html.wolf-sub-page .acts {
  display: flex; flex-wrap: wrap; gap: 8px;
  margin-top: 10px;
}

/* === Tech-spec rows (ctrow) === */
html.wolf-sub-page .ctrow {
  display: flex; flex-wrap: wrap; gap: 6px;
}
html.wolf-sub-page .ct {
  background: rgba(0,0,0,.35) !important;
  border: 1px solid rgba(212,175,55,.25) !important;
  border-radius: 8px !important;
  padding: 6px 10px !important;
  display: flex; flex-direction: column;
  flex: 1; min-width: 80px;
}
html.wolf-sub-page .ct .c1 {
  color: #b8a47a !important;
  font-size: 10px !important;
  margin-bottom: 2px;
}
html.wolf-sub-page .ct .c2 {
  color: #f5ecd6 !important;
  font-size: 12px !important;
  font-weight: 700;
}

/* === Client download links (clrow) === */
html.wolf-sub-page .clrow {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px;
}
html.wolf-sub-page .cl {
  background: linear-gradient(135deg, rgba(212,175,55,.18), rgba(0,0,0,.4)) !important;
  border: 1px solid rgba(212,175,55,.4) !important;
  border-radius: 10px !important;
  padding: 10px 12px !important;
  color: #f5ecd6 !important;
  font-size: 11.5px !important;
  font-weight: 600 !important;
  text-decoration: none;
  text-align: center;
  transition: all .25s ease;
}
html.wolf-sub-page .cl:hover {
  background: linear-gradient(135deg, rgba(212,175,55,.4), rgba(139,26,26,.2)) !important;
  border-color: #f0d060 !important;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(212,175,55,.4);
}

/* === Ping test === */
html.wolf-sub-page .pingrow {
  background: rgba(0,0,0,.35);
  border: 1px solid rgba(212,175,55,.25);
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 10px;
}
html.wolf-sub-page .pingrow .st .l { color: #b8a47a !important; font-size: 11.5px !important; }
html.wolf-sub-page .pingrow .st .v { color: #00FF88 !important; font-weight: 800; font-size: 16px; text-shadow: 0 0 10px rgba(0,255,136,.5); }
html.wolf-sub-page .pingrow .pb {
  background: rgba(0,0,0,.5); border-radius: 6px; height: 6px; overflow: hidden; margin-top: 6px;
  border: 1px solid rgba(212,175,55,.2);
}
html.wolf-sub-page .pingrow .pb i {
  display: block; height: 100%;
  background: linear-gradient(90deg, #00FF88, #d4af37);
  box-shadow: 0 0 8px rgba(0,255,136,.5);
  transition: width .4s ease;
}
html.wolf-sub-page .tips {
  color: #b8a47a !important;
  font-size: 11px !important;
  line-height: 1.8;
  background: rgba(0,0,0,.25);
  border-radius: 10px;
  padding: 10px;
  border: 1px solid rgba(212,175,55,.18);
}

/* === Telegram card === */
html.wolf-sub-page .tgcard2 {
  border-color: rgba(42,165,224,.5) !important;
  background:
    linear-gradient(180deg, rgba(42,165,224,.10), rgba(10,4,24,.7)) !important;
}
html.wolf-sub-page .tgcard2::before {
  background: linear-gradient(90deg, transparent, rgba(42,165,224,.6), transparent);
}
html.wolf-sub-page .tgcard2 h2 {
  color: #29B6F6 !important;
  text-shadow: 0 0 12px rgba(41,182,246,.5);
}
html.wolf-sub-page .tgcard2 h2 .hic {
  background: linear-gradient(135deg, rgba(41,182,246,.25), rgba(0,0,0,.2));
  border-color: rgba(41,182,246,.5);
  box-shadow: 0 0 10px rgba(41,182,246,.3);
}
html.wolf-sub-page .tgcard2 h2 .hic svg { stroke: #29B6F6; }
html.wolf-sub-page .flogo {
  border-radius: 50%;
  border: 1px solid rgba(41,182,246,.4);
}

/* === Users / stats section === */
html.wolf-sub-page #users, html.wolf-sub-page .urow {
  background: linear-gradient(180deg, rgba(212,175,55,.08), rgba(0,0,0,.3)) !important;
  border: 1px solid rgba(212,175,55,.25) !important;
  border-radius: 14px !important;
  padding: 12px !important;
  margin: 12px 0 !important;
}
html.wolf-sub-page .tu {
  background: rgba(0,0,0,.35) !important;
  border: 1px solid rgba(212,175,55,.2) !important;
  border-radius: 10px !important;
  padding: 8px 10px !important;
  margin-bottom: 6px;
  color: #f5ecd6 !important;
}
html.wolf-sub-page .tu .nm { color: #FFD700 !important; font-weight: 800; }
html.wolf-sub-page .tu .pct, html.wolf-sub-page .pct { color: #00FF88 !important; font-weight: 700; }

/* Progress bars */
html.wolf-sub-page .pb i, html.wolf-sub-page progress {
  background: linear-gradient(90deg, #d4af37, #FFD700) !important;
}

/* === Warnbox (alerts) === */
html.wolf-sub-page #warnbox {
  background: linear-gradient(135deg, rgba(239,68,68,.2), rgba(0,0,0,.4)) !important;
  border: 1px solid rgba(239,68,68,.5) !important;
  border-radius: 12px !important;
  padding: 12px !important;
  color: #fca5a5 !important;
  font-weight: 600;
  text-shadow: 0 0 8px rgba(239,68,68,.4);
}

/* === QR modal/mask === */
html.wolf-sub-page #mask {
  background: rgba(5,2,12,.85) !important;
  backdrop-filter: blur(8px);
}
html.wolf-sub-page #qbox {
  background:
    linear-gradient(180deg, rgba(212,175,55,.15), rgba(10,4,24,.9)) !important;
  border: 2px solid #FFD700 !important;
  border-radius: 18px !important;
  padding: 18px !important;
  box-shadow: 0 0 40px rgba(255,215,0,.4), 0 0 60px rgba(212,175,55,.3) !important;
}
html.wolf-sub-page #qbox h3, html.wolf-sub-page #qbox .qt {
  color: #FFD700 !important;
  text-shadow: 0 0 12px rgba(255,215,0,.5);
}
html.wolf-sub-page #qbox canvas, html.wolf-sub-page #qbox img {
  border-radius: 10px;
  border: 2px solid rgba(255,215,0,.3);
  background: #fff;
  padding: 8px;
}

/* === Chips (status indicators) === */
html.wolf-sub-page #chips, html.wolf-sub-page .chips {
  display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;
}
html.wolf-sub-page #chips > *, html.wolf-sub-page .chip {
  background: linear-gradient(135deg, rgba(0,255,136,.18), rgba(0,0,0,.3)) !important;
  border: 1px solid rgba(0,255,136,.4) !important;
  color: #aaffd6 !important;
  padding: 4px 10px !important;
  border-radius: 12px !important;
  font-size: 10.5px !important;
  font-weight: 700;
  text-shadow: 0 0 6px rgba(0,255,136,.4);
}

/* === Footer === */
html.wolf-sub-page .foot, html.wolf-sub-page footer {
  text-align: center;
  padding: 18px 14px;
  margin-top: 16px;
  background: linear-gradient(180deg, transparent, rgba(212,175,55,.1));
  border-top: 2px solid #FFD700;
  border-radius: 16px 16px 0 0;
  position: relative;
}
html.wolf-sub-page .foot::before, html.wolf-sub-page footer::before {
  content: '\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3\u26D3';
  position: absolute;
  top: -10px; left: 0; right: 0;
  text-align: center;
  font-size: 13px;
  color: #FFD700;
  text-shadow: 0 0 8px #FFD700, 0 0 4px #fff;
  letter-spacing: 1px;
  animation: wolfChainShine 2.5s ease-in-out infinite;
  pointer-events: none;
}
@keyframes wolfChainShine { 0%,100%{ opacity:.8; } 50%{ opacity:1; text-shadow:0 0 12px #FFD700, 0 0 6px #fff; } }
html.wolf-sub-page .foot .brand, html.wolf-sub-page footer .brand {
  font-size: 16px;
  background: linear-gradient(135deg, #FFD700, #fff5b0, #B8860B);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 16px rgba(255,215,0,.4);
}
html.wolf-sub-page .foot a, html.wolf-sub-page footer a {
  color: #29B6F6 !important;
  text-decoration: none;
  font-weight: 700;
}

/* === QR toggle line === */
html.wolf-sub-page .qrline {
  margin-top: 12px;
  padding: 12px;
  background: rgba(0,0,0,.4);
  border: 1px solid rgba(255,215,0,.3);
  border-radius: 12px;
  text-align: center;
}
html.wolf-sub-page .qrline canvas, html.wolf-sub-page .qrline img {
  border-radius: 8px;
  border: 2px solid rgba(255,215,0,.4);
  background: #fff;
  padding: 8px;
}

/* Hide elements that are clipped or unwanted */
html.wolf-sub-page .hide { display: none !important; }

/* Selection color */
html.wolf-sub-page ::selection {
  background: rgba(255,215,0,.3);
  color: #fff;
}

/* Scrollbar */
html.wolf-sub-page ::-webkit-scrollbar { width: 8px; }
html.wolf-sub-page ::-webkit-scrollbar-track { background: rgba(0,0,0,.3); }
html.wolf-sub-page ::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #FFD700, #B8860B);
  border-radius: 4px;
  box-shadow: 0 0 8px rgba(255,215,0,.5);
}

/* Headings inside cards */
html.wolf-sub-page h1, html.wolf-sub-page h2, html.wolf-sub-page h3 {
  color: #FFD700 !important;
}

/* Links */
html.wolf-sub-page a { color: #f0d060 !important; }
html.wolf-sub-page a:hover { color: #FFD700 !important; text-shadow: 0 0 8px rgba(255,215,0,.5); }

/* ===== MASTER YOUSEF sub page v2 \u2014 refined premium layer ===== */
html.wolf-sub-page body{background:radial-gradient(900px 520px at 50% -10%,rgba(212,175,55,.16),transparent 62%),radial-gradient(700px 480px at 100% 100%,rgba(177,18,38,.16),transparent 60%),linear-gradient(180deg,#070505,#0d0707 60%,#070505)!important}
html.wolf-sub-page .head,html.wolf-sub-page #head3d{border:1px solid rgba(212,175,55,.45)!important;border-radius:26px!important;background:linear-gradient(160deg,rgba(40,18,18,.82),rgba(14,7,7,.92))!important;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.03) inset,0 0 38px rgba(212,175,55,.12)!important;padding:26px 18px 20px!important}
html.wolf-sub-page .head::after,html.wolf-sub-page #head3d::after{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,transparent 40%,rgba(240,208,96,.10) 50%,transparent 60%);background-size:250% 100%;animation:myShine 6s linear infinite}
@keyframes myShine{0%{background-position:150% 0}100%{background-position:-100% 0}}
html.wolf-sub-page .head .halo,html.wolf-sub-page #head3d .halo{background:conic-gradient(from 0deg,#d4af37,#f0d060,#b11226,#d4af37)!important;box-shadow:0 0 28px rgba(212,175,55,.35)!important}
html.wolf-sub-page .brand{font-size:30px!important;letter-spacing:4px!important;background:linear-gradient(135deg,#fff7dc,#f0d060 45%,#d4af37 75%,#8a6a12)!important;-webkit-background-clip:text!important;background-clip:text!important;text-shadow:none!important}
html.wolf-sub-page .chip{background:rgba(212,175,55,.08)!important;border:1px solid rgba(212,175,55,.3)!important;color:#f0d060!important}
html.wolf-sub-page #warnbox:empty{display:none!important}
html.wolf-sub-page #warnbox{background:none!important;border:0!important;padding:0!important;min-height:0!important;box-shadow:none!important}
html.wolf-sub-page .card,html.wolf-sub-page .tgcard,html.wolf-sub-page .tgcard2{border:1px solid rgba(212,175,55,.28)!important;border-radius:20px!important;background:linear-gradient(165deg,rgba(32,15,15,.86),rgba(14,7,7,.92))!important;box-shadow:0 14px 40px rgba(0,0,0,.5)!important}
html.wolf-sub-page .card:hover{border-color:rgba(240,208,96,.5)!important;transition:border-color .25s}
html.wolf-sub-page .hint{background:rgba(212,175,55,.06)!important;border:1px solid rgba(212,175,55,.22)!important;color:#d9c9a0!important}
html.wolf-sub-page .btn{border-radius:14px!important;font-weight:800!important}
html.wolf-sub-page .btn:not(.ghost){background:linear-gradient(135deg,#8b1a1a,#c01830)!important;border:1px solid rgba(240,208,96,.45)!important;color:#fff5d6!important;box-shadow:0 8px 22px rgba(177,18,38,.35)!important}
html.wolf-sub-page .btn.ghost{background:rgba(212,175,55,.08)!important;border:1px solid rgba(212,175,55,.35)!important;color:#f0d060!important}
html.wolf-sub-page ::selection{background:rgba(212,175,55,.35)}

html.wolf-sub-page .head .chip,html.wolf-sub-page #chips .chip,html.wolf-sub-page span.chip{background:rgba(212,175,55,.08)!important;border:1px solid rgba(212,175,55,.32)!important;color:#f0d060!important;box-shadow:none!important}
html.wolf-sub-page .ln,html.wolf-sub-page .lbar{background:linear-gradient(90deg,rgba(212,175,55,.5),transparent)!important;border:0!important;box-shadow:none!important;height:2px!important;border-radius:2px}
html.wolf-sub-page .head .brand{font-size:25px!important;letter-spacing:3px!important;white-space:nowrap}
`;
      const WOLF_AVATAR_SQUARE = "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";
      const WOLF_AVATAR_FULL = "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";
      const OLD_AVATAR_B64 = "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";
      const GOLD_OVERRIDE = '[data-theme="gold"]{--bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.72);--card2:rgba(20,9,9,.92);--line:rgba(212,175,55,.22);--line2:rgba(212,175,55,.4);--blue:#d4af37;--cyan:#f0d060;--txt:#f5ecd6;--mut:#b8a47a;--glow:0 0 22px rgba(212,175,55,.3);--accGrad:linear-gradient(135deg,#8b1a1a,#b11226);--accGrad2:linear-gradient(90deg,#8b1a1a,#d4af37);--cardGrad:linear-gradient(160deg,rgba(34,16,16,.92),rgba(14,7,7,.94));--sideGrad:linear-gradient(180deg,rgba(26,12,12,.9),rgba(10,5,5,.94));--conic:conic-gradient(from 0deg,#d4af37,#f0d060,#b11226,#d4af37);--orbA:#6e0f1f;--orbB:#8a6a12;--orbC:#d4af37;--aurA:#6e0f1f;--aurB:#8a6a12;--aurC:#b11226}';
      function rewriteHtml(body2) {
        if (body2.indexOf("var THEMES = [") !== -1) {
          body2 = body2.split("var CUR_THEME = 'blue';").join("var CUR_THEME = 'gold';");
          body2 = body2.split("var t = 'blue'; try { t = localStorage.getItem('sukot-theme') || 'blue';").join("var t = 'gold'; try { t = localStorage.getItem('sukot-theme') || 'gold';");
          body2 = body2.split('<html dir="rtl" lang="fa">').join('<html data-theme="gold" dir="rtl" lang="fa">');
        }
        body2 = body2.split("sukot-").join("wolf-panel-");
        body2 = body2.split("<div>Sukot Panel v2.7.0 \u2014 \u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0631\u0648\u06CC Cloudflare Workers</div>").join("<div>\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u062A\u0648\u0633\u0637 MASTER YOUSEF</div>");
        body2 = body2.split("https://t.me/SUKOT1344").join("https://t.me/vpnstan1");
        body2 = body2.split("\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 Sukot").join("\u06A9\u0627\u0646\u0627\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645");
        body2 = body2.split("\u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC Sukot").join("\u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC");
        body2 = body2.split("\u06A9\u0627\u0646\u0627\u0644 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC Sukot").join("\u06A9\u0627\u0646\u0627\u0644 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC");
        body2 = body2.split("\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F \u0628\u0647 <b>Sukot</b>").join("\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641");
        body2 = body2.split("\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F \u0628\u0647 Sukot").join("\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647 \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641");
        body2 = body2.split("\u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0639 \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641").join("\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u062A\u0648\u0633\u0637 \u0645\u0633\u062A\u0631 \u06CC\u0648\u0633\u0641 \u{1F43A}\u{1F451}");
        body2 = body2.split("\u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A Sukot").join("\u067E\u0646\u0644 MASTER YOUSEF WOLF EMPIRE");
        body2 = body2.split(">Sukot</div>").join(">MASTER YOUSEF</div>");
        body2 = body2.split(">Sukot</title>").join(">MASTER YOUSEF WOLF EMPIRE</title>");
        body2 = body2.split("title>Sukot<").join("title>MASTER YOUSEF WOLF EMPIRE<");
        body2 = body2.split(">Sukot</a>").join(">MASTER YOUSEF</a>");
        body2 = body2.split('"brand">Sukot<').join('"brand">MASTER YOUSEF<');
        body2 = body2.split('"brand">SUKOT<').join('"brand">MASTER YOUSEF<');
        body2 = body2.split('"nm">SUKOT<').join('"nm">MASTER YOUSEF<');
        body2 = body2.split('"nm">Sukot<').join('"nm">MASTER YOUSEF<');
        body2 = body2.split('alt="Sukot"').join('alt="MASTER YOUSEF WOLF EMPIRE"');
        body2 = body2.split("<title>Sukot").join("<title>MASTER YOUSEF WOLF EMPIRE");
        body2 = body2.split("Sukot \u2014 \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A").join("MASTER YOUSEF \u2014 \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A");
        body2 = body2.split(">Sukot</span>").join(">MASTER YOUSEF</span>");
        body2 = body2.split(">SUKOT</span>").join(">MASTER YOUSEF</span>");
        body2 = body2.split('"Sukot"').join('"MASTER YOUSEF"');
        body2 = body2.split(":Sukot<").join(":MASTER YOUSEF<");
        body2 = body2.split('app":"Sukot"').join('app":"MASTER YOUSEF"');
        body2 = body2.split(OLD_AVATAR_B64).join(WOLF_AVATAR_SQUARE);
        var isSubPage = body2.indexOf("subcard") !== -1 || body2.indexOf("head3d") !== -1;
        if (isSubPage) {
          var dq = String.fromCharCode(34);
          body2 = body2.split("<html dir=").join("<html class=" + dq + "wolf-sub-page" + dq + " dir=");
          body2 = body2.split("<html lang=").join("<html class=" + dq + "wolf-sub-page" + dq + " lang=");
          body2 = body2.split("<html>").join("<html class=" + dq + "wolf-sub-page" + dq + ">");
          body2 = body2.split("<html ").join("<html class=" + dq + "wolf-sub-page" + dq + " ");
        }
        var subStyleTag = isSubPage ? '<style id="wolf-sub-css">' + WOLF_SUB_CSS + "</style>" : "";
        if (body2.indexOf("</head>") !== -1) {
          body2 = body2.split("</head>").join('<style id="wolf-brand-css">' + WOLF_CSS + GOLD_OVERRIDE + "</style>" + subStyleTag + "</head>");
        } else if (body2.indexOf("<head>") !== -1) {
          body2 = body2.split("<head>").join('<head><style id="wolf-brand-css">' + WOLF_CSS + "</style>" + subStyleTag);
        } else {
          body2 = '<style id="wolf-brand-css">' + WOLF_CSS + "</style>" + subStyleTag + body2;
        }
        if (!isSubPage) {
          if (body2.indexOf("</body>") !== -1) {
            body2 = body2.split("</body>").join('<script id="wolf-brand-js">' + WOLF_JS + '<\/script><script id="wolf-acct-js">' + ACCT_JS + "<\/script></body>");
          } else {
            body2 = body2 + '<script id="wolf-brand-js">' + WOLF_JS + "<\/script>";
          }
        }
        return body2;
      }
      __name(rewriteHtml, "rewriteHtml");
      function hardenCookies(res, reqUrl) {
        try {
          const sc = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
          if (!sc.length || !sc.some(function(c) {
            return c.indexOf("pauth=") === 0;
          })) return res;
          const https = new URL(reqUrl).protocol === "https:";
          const nh = new Headers(res.headers);
          nh.delete("set-cookie");
          sc.forEach(function(c) {
            if (c.indexOf("pauth=") === 0) {
              c = c.replace(/SameSite=Lax/i, "SameSite=Strict");
              if (https && !/;\s*Secure/i.test(c)) c += "; Secure";
            }
            nh.append("set-cookie", c);
          });
          return new Response(res.body, { status: res.status, statusText: res.statusText, headers: nh });
        } catch (e) {
          return res;
        }
      }
      __name(hardenCookies, "hardenCookies");
      const _inner = /* @__PURE__ */ __name(async function(req, env, ctx) {
        const url = new URL(req.url);
        const p = url.pathname;
        if (p === "/account" || p === "/account/" || p === "/_my/accounts" || p.indexOf("/_my/api/account") === 0) {
          try {
            const r = await handleAccountRoute(req, env, ctx, { isAdmin: /* @__PURE__ */ __name(function() {
              return isAdmin(req, env, ctx, _origFetch.bind(core_default));
            }, "isAdmin") });
            if (r) return r;
          } catch (e) {
            return jout({ error: "\u062E\u0637\u0627\u06CC \u062F\u0627\u062E\u0644\u06CC \u0633\u0631\u0648\u0631" }, 500);
          }
        }
        if (p === "/api/login" && req.method === "POST" && env.KV) {
          try {
            let raw = await env.KV.get("panel_settings");
            if (!raw) {
              await _origFetch.call(this, new Request(url.origin + "/api/session"), env, ctx);
              raw = await env.KV.get("panel_settings");
            }
            if (raw) {
              const o = JSON.parse(raw);
              if (o && o.panelPass === "SUKOT") {
                o.panelPass = DEFAULT_PANEL_PASS;
                o.updatedAt = Date.now();
                await env.KV.put("panel_settings", JSON.stringify(o));
                return jout({ error: "\u0631\u0645\u0632 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 MASTER YOUSEF \u0641\u0639\u0627\u0644 \u0634\u062F. \u062D\u062F\u0648\u062F \u06F6\u06F0 \u062B\u0627\u0646\u06CC\u0647 \u0635\u0628\u0631 \u06A9\u0646\u06CC\u062F \u0648 \u062F\u0648\u0628\u0627\u0631\u0647 \u0648\u0627\u0631\u062F \u0634\u0648\u06CC\u062F." }, 409);
              }
            }
          } catch (e) {
            console.error("[MY-ERR] pass-sync :: " + String(e && (e.message || e)).slice(0, 200));
          }
        }
        if (p === "/api/login" && req.method === "POST") {
          try {
            const b = await req.clone().json();
            if (b && String(b.pass) === "SUKOT") return jout({ error: "\u0631\u0645\u0632 \u0642\u062F\u06CC\u0645\u06CC SUKOT \u063A\u06CC\u0631\u0645\u062C\u0627\u0632 \u0627\u0633\u062A." }, 403);
          } catch (e) {
          }
        }
        if (p === "/api/users" && req.method === "POST") {
          let r0;
          try {
            r0 = await _origFetch.call(this, req, env, ctx);
          } catch (e) {
            console.error("[MY-ERR] POST /api/users :: " + String(e && (e.message || e)).slice(0, 300));
            return jout({ error: "\u062E\u0637\u0627\u06CC \u0645\u0648\u0642\u062A \u0633\u0631\u0648\u0631\u061B \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F" }, 503);
          }
          try {
            if (r0.status === 200) {
              const j = await r0.clone().json();
              if (j && j.ok && j.user && j.user.uuid) {
                let acc = null, accErr = "";
                try {
                  acc = await createAccount(env, j.user, req.url);
                } catch (e) {
                  accErr = e && e.message || "\u062E\u0637\u0627 \u062F\u0631 \u0633\u0627\u062E\u062A \u062D\u0633\u0627\u0628";
                }
                return new Response(JSON.stringify(Object.assign({}, j, acc ? { account: acc.credentials } : { accountError: accErr })), { status: 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
              }
            }
          } catch (e) {
          }
          return r0;
        }
        try {
          if (p === "/_my/status" || p === "/_my/banner" || p === "/_my/tgbot" || p.indexOf("/_my/api/") === 0 || p.indexOf("/_my/view/") === 0) {
            const myRes = await handleMyRoute(req, env, ctx, _origFetch.bind(core_default));
            if (myRes) return myRes;
          }
        } catch (e) {
        }
        let res;
        try {
          res = await _origFetch.call(this, req, env, ctx);
        } catch (e) {
          const msg = String(e && (e.message || e)).slice(0, 300);
          console.error("[MY-ERR] " + req.method + " " + p + " :: " + msg + " :: " + String(e && e.stack || "").split("\n").slice(0, 4).join(" | "));
          const wantsHtml = req.method === "GET" && (req.headers.get("accept") || "").indexOf("text/html") !== -1;
          if (wantsHtml) return new Response('<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MASTER YOUSEF</title><body style="background:#070505;color:#f5ecd6;font-family:Tahoma,sans-serif;text-align:center;padding:60px 16px"><h2 style="color:#f0d060">\u062E\u0637\u0627\u06CC \u0645\u0648\u0642\u062A \u0633\u0631\u0648\u0631</h2><p>\u0686\u0646\u062F \u062B\u0627\u0646\u06CC\u0647 \u0628\u0639\u062F \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F.</p><p style="color:#b8a47a;direction:ltr;font-size:12px">' + msg.replace(/[<>&]/g, "") + "</p></body></html>", { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "5" } });
          return jout({ error: "\u062E\u0637\u0627\u06CC \u0645\u0648\u0642\u062A \u0633\u0631\u0648\u0631\u061B \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F", detail: msg }, 503);
        }
        res = hardenCookies(res, req.url);
        if ((p === "/sub" || p.indexOf("/sub/") === 0 || p === "/api/userlinks") && res.status === 200) {
          try {
            const ct1 = (res.headers.get("content-type") || "").toLowerCase();
            if (ct1.indexOf("text/plain") !== -1 || ct1.indexOf("text/html") !== -1 || ct1.indexOf("application/json") !== -1) {
              let txt = await res.text();
              let wasB64 = false;
              if (ct1.indexOf("text/plain") !== -1 && txt.indexOf("://") === -1 && /^[A-Za-z0-9+\/=\s]+$/.test(txt) && txt.length > 8) {
                const bin = atob(txt.replace(/\s+/g, ""));
                const u8 = Uint8Array.from(bin, function(c) {
                  return c.charCodeAt(0);
                });
                txt = new TextDecoder().decode(u8);
                wasB64 = true;
              }
              txt = renameCfgLinks(txt);
              if (wasB64) {
                const u8 = new TextEncoder().encode(txt);
                let bin = "";
                for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
                txt = btoa(bin);
              }
              const nh = new Headers(res.headers);
              nh.delete("content-length");
              res = new Response(txt, { status: res.status, statusText: res.statusText, headers: nh });
            }
          } catch (e) {
            console.error("[MY-ERR] rename :: " + String(e && (e.message || e)).slice(0, 200));
          }
        }
        try {
          const ct0 = res.headers && res.headers.get ? res.headers.get("content-type") : "";
          if (p === "/api/session" && ct0 && ct0.indexOf("application/json") !== -1) {
            let t = await res.text();
            t = t.split('"app":"Sukot"').join('"app":"MASTER YOUSEF WOLF PANEL"').split("https://t.me/SUKOT1344").join("https://t.me/vpnstan1");
            const nh0 = new Headers(res.headers);
            nh0.delete("content-length");
            return new Response(t, { status: res.status, statusText: res.statusText, headers: nh0 });
          }
        } catch (e) {
        }
        try {
          const ct2 = res.headers && res.headers.get ? res.headers.get("content-type") : "";
          if (ct2 && ct2.indexOf("text/html") !== -1) {
            let body2 = await res.text();
            body2 = rewriteHtml(body2);
            const nh = new Headers(res.headers);
            nh.set("content-type", "text/html; charset=utf-8");
            nh.delete("content-length");
            return new Response(body2, { status: res.status, statusText: res.statusText, headers: nh });
          }
        } catch (e) {
        }
        return res;
      }, "_inner");
      core_default.fetch = async function(req, env, ctx) {
        try {
          return await _inner.call(this, req, env, ctx);
        } catch (e) {
          const msg = String(e && (e.message || e)).slice(0, 300);
          try {
            console.error("[MY-ERR-OUTER] " + (req && req.method) + " " + (req && req.url) + " :: " + msg + " :: " + String(e && e.stack || "").split("\n").slice(0, 4).join(" | "));
          } catch (_) {
          }
          let html = false;
          try {
            html = req.method === "GET" && (req.headers.get("accept") || "").indexOf("text/html") !== -1;
          } catch (_) {
          }
          if (html) return new Response('<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MASTER YOUSEF</title><body style="background:#070505;color:#f5ecd6;font-family:Tahoma,sans-serif;text-align:center;padding:60px 16px"><h2 style="color:#f0d060">\u062E\u0637\u0627\u06CC \u0645\u0648\u0642\u062A \u0633\u0631\u0648\u0631</h2><p>\u0686\u0646\u062F \u062B\u0627\u0646\u06CC\u0647 \u0628\u0639\u062F \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F.</p><p style="color:#b8a47a;direction:ltr;font-size:13px">' + msg.replace(/[<>&]/g, "") + "</p></body></html>", { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "5" } });
          return new Response(JSON.stringify({ error: "\u062E\u0637\u0627\u06CC \u0645\u0648\u0642\u062A \u0633\u0631\u0648\u0631\u061B \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F", detail: msg }), { status: 503, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
        }
      };
    })();
    LiveCounter = class {
      static {
        __name(this, "LiveCounter");
      }
      constructor(state, env) {
        this.state = state;
        this.env = env;
        this.tokens = /* @__PURE__ */ new Map();
        this.ips = /* @__PURE__ */ new Map();
      }
      janitor() {
        const now = Date.now();
        for (const [k, v2] of this.tokens) {
          if (v2.exp < now) this.tokens.delete(k);
        }
        for (const [uu, m] of this.ips) {
          for (const [ip, t] of m) {
            if (now - t > 95e3) m.delete(ip);
          }
          if (!m.size) this.ips.delete(uu);
        }
      }
      /* ثبت/تازه‌سازی IP یکتا — کلید از شخص-normalize شده در ورکر می‌آید (IPv6 → /64) */
      ipMark(uuid, ip) {
        if (!ip) return;
        let m = this.ips.get(uuid);
        if (!m) {
          m = /* @__PURE__ */ new Map();
          this.ips.set(uuid, m);
        }
        if (!m.has(ip) && m.size >= 64) {
          let old = null, ot2 = Infinity;
          for (const [k, t] of m) {
            if (t < ot2) {
              ot2 = t;
              old = k;
            }
          }
          if (old) m.delete(old);
        }
        m.set(ip, Date.now());
      }
      people(uuid) {
        const m = this.ips.get(uuid);
        if (!m) return 0;
        const now = Date.now();
        let n = 0;
        for (const t of m.values()) {
          if (now - t <= 95e3) n++;
        }
        return n;
      }
      count(uuid) {
        let n = 0;
        for (const v2 of this.tokens.values()) {
          if (v2.uuid === uuid) n++;
        }
        return n;
      }
      async fetch(req) {
        let url;
        try {
          url = new URL(req.url);
        } catch (e) {
          return new Response('{"error":"bad request"}', { status: 400, headers: { "content-type": "application/json" } });
        }
        const op = url.pathname;
        const uuid = (url.searchParams.get("uuid") || "").slice(0, 80);
        const ip = (url.searchParams.get("ip") || "").slice(0, 64);
        const rj = /* @__PURE__ */ __name(function(o, s) {
          return new Response(JSON.stringify(o), { status: s || 200, headers: { "content-type": "application/json" } });
        }, "rj");
        if (op === "/acquire") {
          const max = Math.max(1, Math.min(50, +url.searchParams.get("max") || 5));
          const tmax = Math.max(30, Math.min(200, +url.searchParams.get("tmax") || 40));
          this.janitor();
          const n = this.count(uuid);
          const hasIp = ip ? !!(this.ips.get(uuid) && this.ips.get(uuid).has(ip)) : false;
          const tok = uuid.slice(0, 8) + "." + Date.now().toString(36) + "." + Math.random().toString(36).slice(2, 10);
          this.tokens.set(tok, { uuid, exp: Date.now() + 95e3 });
          if (ip) this.ipMark(uuid, ip);
          return rj({ ok: true, token: tok, count: n + 1, people: this.people(uuid) });
        }
        if (op === "/touch") {
          const tok = url.searchParams.get("token") || "";
          const t = this.tokens.get(tok);
          if (t) {
            t.exp = Date.now() + 95e3;
            if (ip) this.ipMark(t.uuid, ip);
          }
          return rj({ ok: true, live: !!t });
        }
        if (op === "/release") {
          this.tokens.delete(url.searchParams.get("token") || "");
          return rj({ ok: true });
        }
        if (op === "/snapshot") {
          this.janitor();
          return rj({ c: {}, p: {} });
        }
        if (op === "/reset") {
          if (uuid) {
            for (const [k, v2] of this.tokens) {
              if (v2.uuid === uuid) this.tokens.delete(k);
            }
            const m = this.ips.get(uuid);
            if (m) m.clear();
          } else {
            this.tokens.clear();
            this.ips.clear();
          }
          return rj({ ok: true });
        }
        return rj({ error: "not found" }, 404);
      }
    };
  }
});

// worker.js
var _m = null;
var _err = null;
async function load() {
  if (_m) return _m;
  if (_err) throw _err;
  try {
    _m = await Promise.resolve().then(() => (init_main(), main_exports));
    return _m;
  } catch (e) {
    _err = e;
    throw e;
  }
}
__name(load, "load");
function fail(req, e, where) {
  const msg = String(e && (e.message || e)).slice(0, 400);
  const st2 = String(e && e.stack || "").split("\n").slice(0, 5).join(" | ");
  try {
    console.error("[MY-LOAD-ERR] " + where + " :: " + msg + " :: " + st2);
  } catch (_) {
  }
  return new Response('<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MASTER YOUSEF</title><body style="background:#070505;color:#f5ecd6;font-family:Tahoma,sans-serif;text-align:center;padding:50px 16px"><h2 style="color:#f0d060">\u062E\u0637\u0627\u06CC \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC</h2><p>\u0627\u06CC\u0646 \u0645\u062A\u0646 \u0631\u0627 \u0628\u0631\u0627\u06CC \u0633\u0627\u0632\u0646\u062F\u0647 \u0628\u0641\u0631\u0633\u062A\u06CC\u062F:</p><p style="color:#f0d060;direction:ltr;font-size:14px;word-break:break-word">' + where + ": " + msg.replace(/[<>&]/g, "") + '</p><p style="color:#b8a47a;direction:ltr;font-size:11px;word-break:break-word">' + st2.replace(/[<>&]/g, "") + "</p></body></html>", { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
__name(fail, "fail");
var worker_default = {
  async fetch(req, env, ctx) {
    try {
      const m = await load();
      return await m.default.fetch(req, env, ctx);
    } catch (e) {
      return fail(req, e, "fetch");
    }
  }
};
var LiveCounter2 = class {
  static {
    __name(this, "LiveCounter");
  }
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.inst = null;
  }
  async fetch(req) {
    if (!this.inst) {
      const m = await load();
      this.inst = new m.LiveCounter(this.state, this.env);
    }
    return this.inst.fetch(req);
  }
};
export {
  LiveCounter2 as LiveCounter,
  worker_default as default
};
//# sourceMappingURL=worker.js.map
