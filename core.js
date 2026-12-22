import{connect as Wa}from"cloudflare:sockets";
var N = "2.7.0";
var It = "MASTER YOUSEF";
var fr = {
  gold: {
    fa: "طلایی سلطنتی"
  },
  crimson: {
    fa: "قرمز خونین"
  },
  onyx: {
    fa: "اونیکس نقره‌ای"
  },
  emerald: {
    fa: "زمرد سلطنتی"
  },
  rosegold: {
    fa: "رزگلد"
  },
  bronze: {
    fa: "برنز آتشین"
  }
};
function Yt(_0x539c7a) {
  let _0xb67bc7 = String(_0x539c7a || "").trim().toLowerCase();
  if (fr[_0xb67bc7]) {
    return _0xb67bc7;
  } else {
    return "";
  }
}
var mt = "panel_settings";
var kt = "panel_users";
var Ya = ["8.8.8.8", "1.1.1.1"];
var he = ["proxyip.nl.cmliussss.net", "178.62.206.22", "46.30.41.73", "185.130.224.105", "proxyip.cmliussss.net", "proxyip.sg.cmliussss.net"];
var gr = ["proxyip.nl.cmliussss.net", "178.62.206.22", "46.30.41.73", "185.130.224.105"];
var be = ["104.21.66.69", "172.64.147.22", "162.159.135.42", "104.19.192.41"];
var z = "https://t.me/vpnstan1";
var Zt = {
  mci: {
    fa: "همراه اول"
  },
  irancell: {
    fa: "ایرانسل"
  },
  rightel: {
    fa: "رایتل"
  },
  mkb: {
    fa: "مخابرات"
  },
  fiber: {
    fa: "فیبر نوری"
  },
  modem: {
    fa: "مودم TD-LTE"
  }
};
function Jt(_0x567e50) {
  let _0x107a03 = String(_0x567e50 || "").trim().toLowerCase();
  if (Zt[_0x107a03]) {
    return _0x107a03;
  } else {
    return "";
  }
}
var te = {
  chrome: {
    fa: "کروم (Chrome)"
  },
  firefox: {
    fa: "فایرفاکس (Firefox)"
  },
  safari: {
    fa: "سافاری (Safari)"
  },
  ios: {
    fa: "آیفون (iOS)"
  },
  android: {
    fa: "اندروید (Android)"
  },
  edge: {
    fa: "اج (Edge)"
  },
  random: {
    fa: "تصادفی (Random)"
  }
};
function dt(_0x29a305) {
  let _0xa97eae = String(_0x29a305 || "").trim().toLowerCase();
  if (te[_0xa97eae]) {
    return _0xa97eae;
  } else {
    return "chrome";
  }
}
var ft = new TextEncoder();
var hr = new TextDecoder();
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
  for (_0x38c21f = _0x38c21f.replace(/-/g, "+").replace(/_/g, "/"); _0x38c21f.length % 4;) {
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
  (_0x424264 || "").split(";").forEach(function (_0xbc8245) {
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
  return new Promise(function (_0x39a793) {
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
  let _0x549bf4 = function (_0x4169a7) {
    if (_0x4169a7.length && _0x4169a7[_0x4169a7.length - 1].includes(".")) {
      let _0x28fa8e = Ot(_0x4169a7[_0x4169a7.length - 1]);
      if (_0x28fa8e === null) {
        return null;
      }
      _0x4169a7 = _0x4169a7.slice(0, -1);
      _0x4169a7.push((_0x28fa8e >>> 16 & 65535).toString(16), (_0x28fa8e & 65535).toString(16));
    }
    return _0x4169a7;
  };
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
var yr = "162.158.0.0/15 172.64.0.0/13 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 131.0.72.0/22 104.16.0.0/13 104.24.0.0/14".split(" ").map(function (_0x6cafe6) {
  let _0x51944a = _0x6cafe6.split("/");
  return [Ot(_0x51944a[0]), 32 - +_0x51944a[1]];
});
function re(_0x5b203d) {
  return yr.some(function (_0x1a8b3b) {
    return _0x5b203d >>> _0x1a8b3b[1] === _0x1a8b3b[0] >>> _0x1a8b3b[1];
  });
}
var wr = ["2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32", "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32"].map(function (_0x1dec09) {
  let _0x1fe6e5 = _0x1dec09.split("/");
  let _0x52411b = BigInt(128 - +_0x1fe6e5[1]);
  return [ee(_0x1fe6e5[0]) >> _0x52411b, _0x52411b];
});
function ye(_0x5920a7) {
  if (_0x5920a7 >> 0x20n === 0xffffn) {
    return re(Number(_0x5920a7 & 0xffffffffn));
  } else {
    return wr.some(function (_0x11f01f) {
      return _0x5920a7 >> _0x11f01f[1] === _0x11f01f[0];
    });
  }
}
var Bt = new Map();
async function kr(_0xf46ba8) {
  let _0x553aef = Date.now();
  let _0x957e2 = Bt.get(_0xf46ba8);
  if (_0x957e2 && _0x957e2.exp > _0x553aef) {
    return _0x957e2.v;
  }
  let _0x29327d = !1;
  try {
    for (let _0x264443 of ["A", "AAAA"]) {
      let _0x3ace2b = await fetch("https://1.1.1.1/dns-query?name=" + encodeURIComponent(_0xf46ba8) + "&type=" + _0x264443, {
        headers: {
          accept: "application/dns-json"
        },
        signal: AbortSignal.timeout(4000)
      });
      if (!_0x3ace2b.ok) {
        continue;
      }
      let _0x1e6879 = ((await _0x3ace2b.json()).Answer || []).filter(function (_0x2198ba) {
        if (_0x264443 === "A") {
          return _0x2198ba.type === 1;
        } else {
          return _0x2198ba.type === 28;
        }
      }).map(function (_0xd91a80) {
        return _0xd91a80.data;
      });
      for (let _0xfd9bc4 of _0x1e6879) {
        if (_0x264443 === "A") {
          let _0x4de676 = Ot(_0xfd9bc4);
          if (_0x4de676 !== null && re(_0x4de676)) {
            _0x29327d = !0;
            break;
          }
        } else {
          let _0x594ad2 = ee(_0xfd9bc4);
          if (_0x594ad2 !== null && ye(_0x594ad2)) {
            _0x29327d = !0;
            break;
          }
        }
      }
      if (_0x29327d || _0x1e6879.length) {
        break;
      }
    }
  } catch {
    _0x29327d = !1;
  }
  if (Bt.size > 500) {
    Bt.clear();
  }
  Bt.set(_0xf46ba8, {
    v: _0x29327d,
    exp: _0x553aef + 600000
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
      _0x4e7975.addEventListener("message", function (_0x3802ba) {
        let _0x209a95 = _0x3802ba.data;
        try {
          _0x3989a7.enqueue(typeof _0x209a95 == "string" ? ft.encode(_0x209a95) : new Uint8Array(_0x209a95));
        } catch {}
      });
      _0x4e7975.addEventListener("close", function () {
        try {
          _0x3989a7.close();
        } catch {}
      });
      _0x4e7975.addEventListener("error", function () {
        try {
          _0x3989a7.error(new Error("ws error"));
        } catch {}
      });
    },
    cancel() {
      try {
        _0x4e7975.close();
      } catch {}
    }
  });
}
function we(_0x741e3e, _0x1a6eb5) {
  const _0x48eec0 = {
    hostname: _0x741e3e.h,
    port: _0x741e3e.p || _0x1a6eb5
  };
  let _0x3bd122 = Wa(_0x48eec0);
  return _0x3bd122.opened.then(function () {
    return _0x3bd122;
  }).catch(function (_0x317634) {
    try {
      _0x3bd122.close();
    } catch {}
    throw _0x317634;
  });
}
function ke(_0x2a9b9e, _0x406770) {
  return new Promise(function (_0x271d76, _0x288b65) {
    let _0xf44dde = _0x2a9b9e.length;
    let _0x51f03e = !1;
    let _0x2dbf30 = [];
    if (!_0xf44dde) {
      _0x288b65(new Error("no candidates"));
      return;
    }
    _0x2a9b9e.forEach(function (_0x504dc1) {
      we(_0x504dc1, _0x406770).then(function (_0x2142b3) {
        if (_0x51f03e) {
          try {
            _0x2142b3.close();
          } catch {}
          return;
        }
        _0x51f03e = !0;
        _0x271d76(_0x2142b3);
      }).catch(function (_0x36aa3a) {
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
  let _0x22718e = !1;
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
    throw new Error("connect to " + _0x34cb43 + ":" + _0x5680f7 + " — " + (_0x2d4680 && _0x2d4680.message || _0x2d4680));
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
          signal: AbortSignal.timeout(8000)
        });
        if (_0x160bad.ok) {
          _0x41c3a1 = new Uint8Array(await _0x160bad.arrayBuffer());
        }
      } catch {}
      if (!_0x41c3a1 || !_0x41c3a1.length) {
        try {
          let _0x247125 = await fetch("https://8.8.8.8/resolve?dns=" + Mr(_0x516e1c), {
            headers: {
              accept: "application/dns-message"
            },
            signal: AbortSignal.timeout(8000)
          });
          if (_0x247125.ok) {
            _0x41c3a1 = new Uint8Array(await _0x247125.arrayBuffer());
          }
        } catch {}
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
  } catch {}
}
var Lt = new Map();
var Vt = 1000;
function Br(_0x353027, _0x508a38) {
  if (!_0x508a38 || _0x508a38 <= 0) {
    return async function () {};
  }
  let _0x3f1006 = _0x508a38 * 125000;
  if (Lt.size > 2000) {
    Lt.clear();
  }
  let _0x4c62a5 = Lt.get(_0x353027);
  if (!_0x4c62a5) {
    _0x4c62a5 = {
      next: Date.now() - Vt
    };
    Lt.set(_0x353027, _0x4c62a5);
  }
  return async function (_0x3ad0fa) {
    if (!_0x3ad0fa) {
      return;
    }
    let _0x597a48 = Date.now();
    if (_0x4c62a5.next < _0x597a48 - Vt) {
      _0x4c62a5.next = _0x597a48 - Vt;
    }
    _0x4c62a5.next += _0x3ad0fa / _0x3f1006 * 1000;
    let _0x2f8b10 = _0x4c62a5.next - Date.now();
    if (_0x2f8b10 > 0) {
      await Nt(_0x2f8b10);
    }
  };
}
var Q = new Map();
var _e = new Map();
var Ct = new Map();
var jt = new Map();
var Lr = 1800000;
var qr = 10485760;
var Ar = 900000;
var Er = 600000;
var Pr = 600000;
var zr = 30000;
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
  let _0x40b42a = (_e.get(_0x369c7d) || Promise.resolve()).then(async function () {
    for (let _0x877e75 = 0; _0x877e75 < 3; _0x877e75++) {
      try {
        let _0xfe4b61 = await nt(_0x231ee0, _0x369c7d, !0);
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
var it = 0;
var ae = 0;
function ne(_0x1390da) {
  let _0x5d11d4 = String(_0x1390da && _0x1390da.message || _0x1390da || "");
  return _0x5d11d4.indexOf("10048") >= 0 || /usage limit/i.test(_0x5d11d4) || /limit exceeded/i.test(_0x5d11d4);
}
function R(_0x1578dd) {
  if (ne(_0x1578dd)) {
    ae = Date.now();
    it = Math.max(it, Date.now() + 120000);
  }
}
async function st(_0x4e45d3, _0x2affdd, _0x41e1ec) {
  if (Date.now() < it) {
    return {
      ok: !1,
      err: "10048 KV daily usage limit exceeded (cached)"
    };
  }
  E("r");
  let _0x65a48b = _0x41e1ec || 2;
  for (let _0x24c4b4 = 0; _0x24c4b4 < _0x65a48b; _0x24c4b4++) {
    try {
      return {
        ok: !0,
        v: await _0x4e45d3.KV.get(_0x2affdd, "json")
      };
    } catch (_0x233ca7) {
      if (ne(_0x233ca7)) {
        it = Date.now() + 120000;
        return {
          ok: !1,
          err: _0x233ca7 && _0x233ca7.message || String(_0x233ca7)
        };
      }
      if (_0x24c4b4 === _0x65a48b - 1) {
        return {
          ok: !1,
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
      return !0;
    } catch (_0x585d50) {
      _0x437a9e = _0x585d50;
      if (ne(_0x585d50)) {
        ae = Date.now();
        it = Date.now() + 120000;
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
    return "سهمیه نوشتن KV امروز واقعاً تمام شده (۱٬۰۰۰ نوشتن/روز — پلن رایگان؛ شمارش دقیق کلادفلر). بعد از ریست ۰۰:۰۰ UTC (۰۳:۳۰ بامداد به وقت تهران) دوباره امتحان کنید — تا آن موقع خواندن، اشتراک و تانل سالم کار می‌کنند";
  } else if (_0x1bb21a.indexOf("KV_NOT_BOUND") >= 0) {
    return "فضای KV متصل نیست";
  } else {
    return "ذخیره‌سازی ناموفق: " + _0x1bb21a.slice(0, 90);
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
        keys: (_0x57ddd4 && _0x57ddd4.result || []).map(function (_0x4bec46) {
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
    } catch {}
  }
  return _0x453fb9;
}
var wt = "panel_stats";
var Ir = 100000;
var Nr = 1073741824;
var Or = 100000;
var Se = 1000;
var Ur = 1000;
var L = {
  req: 0,
  reads: 0,
  writes: 0,
  dels: 0
};
var Me = 0;
var ue = !1;
var dr = null;
var Za = 0;
var pr = !1;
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
  return Math.max(0, Date.parse(St(_0x4a7bf9) + "T00:00:00.000Z") + 86400000 - _0x4a7bf9);
}
var Et = null;
var Ja = -600000;
var tn = 0;
async function Vr(_0x48f662) {
  let _0xd80288 = _0x48f662.CF_STATS_TOKEN;
  let _0xbf4aa7 = _0x48f662.CF_ACCOUNT_ID;
  let _0x495e29 = Date.now();
  if (!_0xd80288 || !_0xbf4aa7) {
    return null;
  }
  if (Et && _0x495e29 - Ja < 90000) {
    return Et;
  }
  if (_0x495e29 - tn < 60000) {
    return null;
  }
  let _0x59e48a = St(_0x495e29) + "T00:00:00Z";
  let _0x19dff7 = St(_0x495e29 - 518400000) + "T00:00:00Z";
  let _0x344579 = "query { viewer { accounts(filter: {accountTag: \"" + _0xbf4aa7 + "\"}) { req: workersInvocationsAdaptive(limit: 48, filter: {datetime_geq: \"" + _0x59e48a + "\"}) { sum { requests } dimensions { datetimeHour } } kv: kvOperationsAdaptiveGroups(limit: 10, filter: {datetime_geq: \"" + _0x59e48a + "\"}) { sum { requests } dimensions { actionType } } hist: workersInvocationsAdaptive(limit: 200, filter: {datetime_geq: \"" + _0x19dff7 + "\"}) { sum { requests } dimensions { datetimeHour } } } } }";
  let _0x10a97e = new AbortController();
  let _0x254f7a = setTimeout(function () {
    try {
      _0x10a97e.abort();
    } catch {}
  }, 8000);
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
    let _0x33aac8 = Object.keys(_0x46d50e).sort().slice(-7).map(function (_0x230625) {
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
        } catch {}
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
  } catch {}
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
    }); _0x5e85b3.length > 7;) {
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
  if (_0x52425e < 50 && _0x37c750 - Me < (_0x4b1e55 || 480000)) {
    return;
  }
  ue = !0;
  let _0x4c11a3 = Fr(_0x4edc68).catch(function () {}).then(function () {
    ue = !1;
  });
  try {
    _0x1ac374.waitUntil(_0x4c11a3);
  } catch {
    ue = !1;
  }
}
async function $r(_0x563bc7) {
  let _0x5aed57 = Date.now();
  if (dr && _0x5aed57 - Za < 15000) {
    return dr;
  }
  let _0xad1bf0 = St();
  let _0xa2da7 = null;
  if (_0x563bc7.KV) {
    E("r");
    try {
      _0xa2da7 = await _0x563bc7.KV.get(wt, "json");
    } catch {}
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
  let _0x5c87a3 = !1;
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
  if (_0x563bc7.KV && (!_0x563bc7.CF_STATS_TOKEN || !_0x563bc7.CF_ACCOUNT_ID) && _0x5aed57 - (_0xa2da7.kvScanAt || 0) > 600000 && !pr) {
    pr = !0;
    let _0x346677 = await Kr(_0x563bc7);
    pr = !1;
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
        if (Date.now() - ae > 600000) {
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
    _0x222f47.kvWriteDead = _0x5aed57 - ae < 1800000;
  }
  dr = _0x222f47;
  Za = _0x5aed57;
  return _0x222f47;
}
var xt = new Map();
var Le = 90000;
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
var ot = new Map();
var gt = new Map();
var qe = 95000;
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
  ot.forEach(function (_0x136931, _0x56adc4) {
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
    _0x1de89c = new Map();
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
var Kt = null;
function ht(_0x1c4fb5) {
  try {
    if (_0x1c4fb5 && _0x1c4fb5.LIVECTR) {
      Kt ||= _0x1c4fb5.LIVECTR.idFromName("g");
      return _0x1c4fb5.LIVECTR.get(Kt);
    }
  } catch {}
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
    } catch {}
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
    } catch {}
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
    } catch {}
  }
}
var Ft = 0;
var fe = null;
async function Mt(_0x5204e1) {
  let _0x19953f = ht(_0x5204e1);
  if (_0x19953f) {
    let _0x285f25 = Date.now();
    if (fe && _0x285f25 - Ft < 2000) {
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
    } catch {}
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
var ia = "https://raw.githubusercontent.com/SoliSpirit/mtproto/master/all_proxies.txt";
var Ee = [{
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
var $t = null;
var en = 0;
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
  if ($t && _0x1a46ef - en < 600000) {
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
      (await _0xd844dd.text()).split("\n").forEach(function (_0x42d079) {
        oa(_0x42d079, _0x25468a);
      });
    }
  } catch {}
  if (_0x25468a.length >= 8) {
    let _0x2db14d = {};
    _0x25468a.forEach(function (_0x1ae8a6) {
      _0x2db14d[_0x1ae8a6.s + ":" + _0x1ae8a6.p] = 1;
    });
    Ee.forEach(function (_0x51204e) {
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
  let _0x1bf9ff = function (_0x3f1ff8) {
    for (let _0x29c90b = 0; _0x29c90b < _0x3f1ff8.length; _0x29c90b++) {
      _0x2d42bf.push(_0x3f1ff8[_0x29c90b]);
    }
  };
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
  let _0x512ed2 = function (_0x3ab613) {
    for (let _0x1037b5 = 0; _0x1037b5 < _0x3ab613.length; _0x1037b5++) {
      _0x158f25.push(_0x3ab613[_0x1037b5]);
    }
  };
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
      } catch {}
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
    await Promise.race([_0x2fcf8d.opened, new Promise(function (_0x8a487c, _0x55f37b) {
      setTimeout(function () {
        _0x55f37b(new Error("connect timeout"));
      }, 2600);
    })]);
    let _0x14e983 = Date.now() - _0x392bcc;
    let _0x250a6a = !1;
    try {
      let _0xe3029c = _0x2fcf8d.writable.getWriter();
      await _0xe3029c.write(la(_0xa394c));
      _0xe3029c.releaseLock();
      let _0x2f5007 = _0x2fcf8d.readable.getReader();
      let _0x30f17d = await Promise.race([_0x2f5007.read(), new Promise(function (_0x3dfffc, _0x343127) {
        setTimeout(function () {
          _0x343127(new Error("resp timeout"));
        }, 1300);
      })]);
      if (_0x30f17d && _0x30f17d.value && _0x30f17d.value.length) {
        _0x250a6a = true;
      }
      try {
        _0x2f5007.cancel();
      } catch {}
    } catch {}
    try {
      _0x2fcf8d.close();
    } catch {}
    const _0x26be60 = {
      ok: !0,
      ms: _0x14e983,
      confirmed: _0x250a6a
    };
    return _0x26be60;
  } catch {
    try {
      if (_0x2fcf8d) {
        _0x2fcf8d.close();
      }
    } catch {}
    const _0x306ba0 = {
      ok: !1,
      ms: -1,
      confirmed: !1
    };
    return _0x306ba0;
  }
}
var ze = "";
async function je(_0x5ab991, _0x48ce1a) {
  let _0x42f531 = await sa();
  let _0x4fce54 = String(_0x48ce1a || "").split(",").map(function (_0x55c92f) {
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
  _0xa69075.forEach(function (_0x2aa1d9) {
    if (!(_0x185314.length >= (_0x5ab991 || 6)) && !_0x5f0a43[_0x2aa1d9.k] && !(_0x4fce54.indexOf(_0x2aa1d9.s + ":" + _0x2aa1d9.p) >= 0) && (_0x2aa1d9.k !== ze || !(_0x185314.length < 3))) {
      _0x5f0a43[_0x2aa1d9.k] = 1;
      _0x185314.push(_0x2aa1d9);
    }
  });
  let _0x5b445a = await Promise.all(_0x185314.map(async function (_0x52cb5a) {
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
  _0x5b445a.sort(function (_0xa4f6d2, _0xac887c) {
    return _0xac887c.confirmed - _0xa4f6d2.confirmed || _0xa4f6d2.ms - _0xac887c.ms;
  });
  let _0x401d3d = _0x5b445a.filter(function (_0x4dd436) {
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
  _0x49e572 = _0x49e572.replace(/[\u06F0-\u06F9]/g, function (_0xdd6eeb) {
    return String.fromCharCode(_0xdd6eeb.charCodeAt(0) - 1776 + 48);
  });
  _0x49e572 = _0x49e572.replace(/[\u0660-\u0669]/g, function (_0x57c865) {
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
    let _0x5904ad = await _0x1cb1f9.json().catch(function () {
      return {};
    });
    return {
      ok: _0x1cb1f9.ok && _0x5904ad.ok === !0,
      result: _0x5904ad.result,
      error: _0x5904ad.description || "HTTP " + _0x1cb1f9.status
    };
  } catch (_0x367460) {
    const _0x4207ea = {
      ok: !1,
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
    } else if (Array.isArray(_0x24e8f4.ports) && _0x24e8f4.ports.length && _0x1147d8 !== undefined && _0x24e8f4.ports.indexOf(_0x1147d8) < 0) {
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
    } catch {}
    return;
  }
  try {
    _0x53be8a.accept();
  } catch {}
  let _0x7c81ce = function (_0x1cb135) {
    console.log("[master-yousef] " + _0x1cb135);
  };
  let _0xcaf624 = function (_0x523022, _0x14dbfa) {
    _0x7c81ce("denied: " + _0x14dbfa);
    try {
      _0x53be8a.close(_0x523022, _0x14dbfa);
    } catch {}
  };
  let _0x108afd = Cr(_0x53be8a, _0x3df49e).getReader();
  let _0x50a1f3 = new Uint8Array(0);
  try {
    let _0x44bd3f = null;
    let _0x3ba325 = !0;
    while (true) {
      if (!_0x3ba325) {
        let _0x4e76c8 = await _0x108afd.read();
        if (_0x4e76c8.done) {
          try {
            _0x53be8a.close(1000);
          } catch {}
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
        } catch {}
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
    let _0x164a73 = _0xe2e36d.users.find(function (_0x3097c0) {
      return _0x3097c0.uuid === _0x44bd3f.uuid;
    });
    let _0x1afd55 = Re(_0x164a73, _0x2f5cae);
    if (!_0x1afd55 || !Qr(_0x44bd3f.uuid)) {
      if (_0x1afd55) {
        let _0x500fc6 = (await I(_0x15efe1, !0)).users.find(function (_0x1d3db8) {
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
      } catch {}
      return;
    }
    let _0x51bbd3 = _0x164a73.quota || 0;
    if (_0x51bbd3 > 0) {
      let _0x375be9 = await nt(_0x15efe1, _0x164a73.uuid);
      if (_0x375be9.up + _0x375be9.down >= _0x51bbd3) {
        let _0x3284d1 = (await I(_0x15efe1, !0)).users.find(function (_0x481a99) {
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
      let _0x3c4279 = async function () {
        if (Date.now() - _0x31905f < 30000) {
          return !0;
        }
        _0x31905f = Date.now();
        aa(_0x15efe1, _0x235c3b, _0x3c0eee);
        if (_0x51bbd3 > 0) {
          let _0x5c7ace = await nt(_0x15efe1, _0x164a73.uuid);
          let _0x47929a = _0x5c7ace.up + _0x5c7ace.down;
          await At(_0x15efe1, _0x164a73.uuid, _0x47929a >= _0x51bbd3);
          if (_0x47929a >= _0x51bbd3) {
            return !1;
          }
        } else {
          await At(_0x15efe1, _0x164a73.uuid);
        }
        return !_0x164a73.expiry || !(Date.now() >= _0x164a73.expiry);
      };
      if (_0x44bd3f.cmd === 2) {
        await Tr(_0x53be8a, _0x108afd, _0x40906a, function (_0x3aa74c, _0x92f2c6) {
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
        } catch {}
        return;
      }
      _0x53be8a.send(new Uint8Array([0, 0]));
      let _0x46bc2c = _0x51c075.writable.getWriter();
      let _0x3698b8 = async function () {
        try {
          if (_0x40906a.length) {
            await _0x46bc2c.write(_0x40906a);
          }
        } catch {}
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
        } catch {}
        try {
          await _0x46bc2c.close();
        } catch {}
      }();
      let _0x43150f = async function () {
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
            if (!(await _0x3c4279())) {
              _0x7c81ce("limit hit mid-conn (" + _0x164a73.name + ")");
              break;
            }
          }
        } catch {}
        try {
          _0x53be8a.close();
        } catch {}
        try {
          _0x51c075.close();
        } catch {}
      }();
      await Promise.allSettled([_0x3698b8, _0x43150f]);
      await At(_0x15efe1, _0x164a73.uuid);
      _0x7c81ce("session " + _0x164a73.name + " up=" + xe(_0x4847e1.n) + " down=" + xe(_0x11b56a.n));
    } finally {
      try {
        await na(_0x15efe1, _0x235c3b);
      } catch {}
    }
  } catch (_0x2469bb) {
    _0x7c81ce("vless err " + (_0x2469bb && _0x2469bb.message || _0x2469bb));
    try {
      _0x53be8a.close(1011);
    } catch {}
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
    } catch {}
  }
  let _0x40ee0e = new WebSocketPair();
  _0x1c85b2.waitUntil(ua(_0x470b9a, _0x40ee0e[1], _0xacf3bd, _0x20a057).catch(function () {}));
  return new Response(null, {
    status: 101,
    webSocket: _0x40ee0e[0]
  });
}
var G = "data:image/webp;base64,UklGRjwsAABXRUJQVlA4WAoAAAAQAAAA/wAA/wAAQUxQSJsBAAABkB1Jsq1G5b8xclDa7V8e0zUnLhBExATw9f+r7c9DriUPvo3fJ91CnlxfRhSXQZVlXFsZWVQGd5Th/aSgm5T0kqJSUtVI6tpIZRUp7SHFJaS6gdSvF4HlorBZNNaKyFJRWSky+0RomSitEqlForVGxJaI2gqRWyB6x4vg4aJ4tEg+WNE8VkQPFdUjRfaBiu5xInyYKD9KkT5ItB+jiB8i6o9Q5B+g6H+6LPDwZIVHJ0s8OFnjsckiLxpZ5ZHJMi8YWeflIgu9WGSlLxVZ6gtF1vo2IYv9kJTVfv33IsFm+JDEXnibwFZ4oWAnvFSwES4W7IPLBdvggsEuODJsgosGe+DYsAUODjvg6LABDg/+eH57HCDccYQwx5TeOEZYY1JnHCWMMa0v5rXFgcIVM5tiak/MbYmDhSNmN8T0fpjfDg3d0NEMLb3Q0wpNndDVCHVt0NgFnU3Q2gPFHdDdAO37IbAbDpuhsRUmOyGzD0K74LQJWlugtgF6p0PxZHieCdnzYHwSvM+A/Wdjic/CMh+NrT4GK74NX/9fdQEAVlA4IHoqAADQiwCdASoAAQABPmEqkUWkIqGWe5UsQAYEtjdwYAAzBjY3d5w/p/7B+4HsvVz+5f3X9gf2n3M9gfWvlt87f9b/Ce1P/O/8L2OfqD/we4D+qv6y+uJ6oP3G/ID4Bf03/U/t37wP/Q/cD3b/3H/jewH/Vf8f/7Own/d/2Bf3Z9Nf9xvg//tn++/bz4EP2b///sAf/P1AP/DxTvm38qfxviH+N/Tf6r+7/kJz3IqHzP8D/zP8F6ReBvzr1C/yr+jf7zf6QDfYX/k/4byYNXTxj7An5n+Wj4oNAD9IerZ/h/t96G/rr9r/gP/Xn/udi30pP26aaWmlppaaWmlppaZq8jnZqWDdy+JaRjrsM/88F4DrI1tYNO6hx/3E8HrBBAVdAP/5EepCBYLQn17b/73i9iSQfpLh7ca8unm31Suq/OIda6YzdOnZV04DI2e1SecSXryM5Z8TXQkXWgRyFUssI9TIWJxkkRN3h5ZluwwuTYdRs/GmY0eHazUNAKFc+RIChRdOheoeJxLEhSx13gcyGXTgXL58spErSumsX2rSBPgDAcgNuKa6t00o6+4hn39awnRSgb6bFk5vUU0tI4LkeduKTf2+wiFui+Tx+4V51iYMQZ66iaa8VcRIPA8NfAi7jdolMSCTH3AxxXKpDRrI1Yurpuld9tkVxJ2ULeVY91KSB3Hr/eOkK480cznoZXzBP4kYoFVu1nCdZ9tcSocJjGU9Kfe31mqbXYF0K42kWYfosYPfcjBYpIlFpezGTNMEskcX9U5/t/yTyGhqZ/egL45nmr8Uw2TbxC5ql8XClizvzQMjXer8+3Cv4lwQBdtIHkSSvwbQh2GlPy+Tz1muVX1Is/dlCSDC8+kGxl/jgT4BXkkfzsB3Zd7X85Th6SObVrxen+GPJ79zlTtmpqV+OvPvsJuN+0nqrOAdFw0A8A3LLjtZiZn3GQP8gbKmGgzsGED5CX4XXKD91TGaE3qlr0J2VXOfS+0W5eml1gWJJITWOexnGkzw2LRVo4CDdEa29Nt/3ufpEPZAE2P6T7sFIqG4Xuq2BLC/9tuLn7FofdhC3eZd5D4FULoxWr/GS/mz07QcQaLMFY2zYy3D7qTUgsApg3CDsOPlT9EXUAOgRcW53INAjjyzZJHXGAgNEp6UDWGjGKzDT9wzDTtA/FiZpKCX9lsZn8RkgM+N2CyBUvUegGVrvTBHfq+PZbpk5ns8yFCvSq2edIfa10zr0jtuXJCRAOqtRcPHOE10R9i2mQ1GU7DuNSKdZOj06Y0gwhpIeK5qhnTW8wRlIux6JrzmLPlrxJ0QHCbTT88oLlpnlIhkd1VoUioyqOVO2uEqiVEjCfoSjFxZrL3Mh5t0Ew6jhNM/KcS4w0mLh4WaQEAZKSbaXKvU3l7SQxR7Wxj6nmAO+cc4sAhwC6bZd06jy8Rfas5mJHyyoAPKJlqE2u3+4t+h6dCKbge0bvlh0+XnLYQvlwI8dCu//3tjlnUZ4PWD2tVEAe+h++RIAAD+7EHAAABK4ZwZ0nT2RAkhfZAW/HkZG6RaUSwZam3rsIpOlD7JjYGqDDJr1msbxd458oUw4Mj44H4pccvyUjDkBXPO2tvjETQvUKxH9Sj16+SFPDi45JdXJjfOP0pNU/IL2sqwWDtWAb/FXimo6VEl1xvUTooF87fcP8UWns1EfZfo86PewnN4/zEdqGQSrDX7AIg5te8jHpzUcD4FuvMdxnLM7ScH02o+QCRoyPnfCinYyOvcr9LUYh6IGR3bGY0ZE4jOmOLdRRkxBvbK8xNV+T1H48fujMIgMWYeXlfw4vnUGI6xm2KkWsyXvd2fHrTQY1JsGdqQEEFUWRptB35q+ztUVUBaDun58oE91tce1I7860UaP9qiO3RCUmbhXZDsfkoj10dPqQu34A4N95d/LqeNAygQj40kK3rc2oCxztWN1UahEOh5AqepR2P3X3dNO0bENDrjBwhpv3VpNNM4DUgvNVWqfKfUP4iWHHZUtYoKaQCnT65Bg8DRRoQWChsOfzOER3/2R1VysrfmVgfwE1pKAkkmE4zTtv9CAK2CZzZBdouGQPpcb2B/U7YF7d7YpbZxKYoyPC7TaJ4mjxUMiH2yoTcMaJYXH6anF0bj/xgCyAwcH2PGepfh5NIiA6ukSF7wJ6QDbapyn3EPLGgW/fed3bAwt9qwsPbDkSFRjQ+io2H3s/Y/H/xWzMVpqEBgsdJQfsZP5ZX8d7ngqshSht1UoDh5R+VrIhcAE9D9Ihgh6beSnjwKQqe+4YOBKEGCpBvGvwe7slFSQdOyTGY3n93OywqmlwUxlH7JkCVM+wBBfN0WSX6p3hiy+RPoyhHMAyd7LSaaGOGln18w9NoUAwCG7RPQHkpR9EHVg8Jd6or3EzHnI+U2XrFyW3ukBkzbgPGI3uYTwDbtO+B3S1eTYely2EAJ2v7Ycv4xnI0vDR3BWStgVk8wlyP1vmr2+lLsaaFpBhwghgVfln5frhzLl9GBxscLLDceBPC9PU01S+SmyFe9ZQoY9p1yMhgm7BlY2ZqpNcMFap72bKiXHU8VWh/JYIL/uawDLVUP4tE0CwJ6wX7kpdomZaw0aYPd0nP1YQH/bAlcbuTPW2RE8G0u8l2vQoK5hb3HtidLHrvmZ8BnMlkuzyEcRwv26s69IfAgU/aevcfvehwWJ4PfI0NUBewQst20sxw6b5BLtmNkv2DbnU0RB+tij3/vYctvORhboRfyJh+L7rPX/xiHV43woTpxlmNbShuCR6hJzpJgT3/F6NqKVoUQBR+cLbbcnBYww0gwsLTCfnF08l3nG4tSW5znJK7oslUT8+Cqu68d3pLG298Xi2ZYTgD1rGoY1vb7+NjrhvgmyJG/lLUl4a3Wo+vTBjNB496hgFBzxQdOXzyi5+c1GNWnyiUQoVkyhi/XEQf7Zctu4qNzmdIJj0BPemMWr9RXHwtnJHpNCOaS+FCbOG+CPJDWuMI5iZGg5kyo/izbm0+9IiyR+KSk+Y288ppoF6mDxFCYf+bG3p3VUGDW319ugwIMHR141kllCCF2t0FOziS+mR6mNXrtK/+lErsFVSO7eieIM2ioZvvmYRBpgIEfnZzU0a75VuMWHF8mBhBiTebtFeo6Lh3UDXux0v8ilmIyANn+ruGjeSuCZRPv8QGCReTNbXqMGnTGyI6TE2gE3r2PS2z8CTgL9IH5qtRnSXxPfkUzFoUlhfd6jCcd4yEnFNC8M5eWhKokDAiF3mKQqAO+qNZkvfydnqavhaDzBW+pL6SMhV5IN7Qt8HaVSGaUwGggfZBWaSFQeSIJ8+K6kzNCwKvVbE2Eo6jRzqgcQb04C5Gl63aGQYbZqTtJwKiq29Y/P4xEosVrrxOi5Rt5kZlI47WZtE4VTJa+WKtB1y5m6wrMgHLPcIkqPYj7KRG+9hRUr2kcoOiesIa8RVynSate7gIQ5czQGP3yK3N29rydBPhIHMEQm1TFU1R9UOpswJN644j5VmxOhiuQ9nUOzDdEuW0SYv77dTV5JZ2F6PnQcbvcqBZJj6VfL7a04Fe3wSXeAdU0uuGxncJfyS0cQXuFdm2PZkrunuf9tbgCvQWgaE2dhg4F7QDQe4q2M8cozLoZirJFlwHxPdrNhUlanTuhyhsC1eWNOyf8Jii2YrHKE0tLiNRRp8t8BR+Wu4xzj4c0gwX6v0+UOs3JbpwYbf4C8AOiLbKeyJDFlHD5s1T6i4qk5opX0y0tTjb5ZqdL6KJm5SaFx95eeBDIRTpqErBArjsght3zJEPLN+lEXkv7tJKhXtiJT0LBswU0bmpWdfVYf4eL+YfAa7fhMVfJt6gt2MuhXYZRt0t1b9cdgtYX9tvkT8khhDx9Hh2jNxP5fEE/zm2rjtdvxNv4Yn735nkRo8we9WkexDCO4U79i1BSBH2gquOMerPbVHE/7H/yLoyRqp2cCNR3ykvZXZNrpOoU+vySzW0fT5G0LZ+Cc4alBlXhHnHiHxfQ/1J5mBbc3uZYjSSqKpTmytxRTDR3ce2CadHFKnWRIlId7aXOgBAz93wO/9xUuxHvQ2sAr89SabWWOTeKrIhjVzIz9vpfit+iWogZNXsgcmV3YcYQltEBEGEESlNNBKNLMnAW1RYXFVnw8PeiVIz8QVe7siG74Xs8eiYDv7hmPwym8n7Zd4bfhrOr9WliqTn2qE2n/aeAIGcr62dsGV2igTNqvfw9MMuLj44F0m1EM0pKjvGUJjcezuwf0Hk8/9VonNBEkGMhxGVF/KX0iHuPjxJZqgLjbhOeUregB9dzNNxsY8LUUZvnLQxCeTOxBC8Il1Sm6ANqtF2liWp19QffWKRbQjbAEF1qM16hciO1yM3LOCPP9op9I37JDzdorceJ/aR3j7ZpBkn2dq/ckn16o/QwUAzMKooH4/XgDnTgeJaMs6QWG22HThG4KiWZ9YQDlh39Db8GMM3ZV4jS0epSNfRRI7G+N8RfChFl8WqIkx40R1RBjB+PwAlbxUFAXZHWLsLB9JI8tfTT8zmsTdgOqYypctaRU3ufdKHkdzuYJ1FIGjkYM6lb4BYNP5iPLoKR3Q/lNQBlXmlerAK/G3ouvZyZmPHa4m6p2hdC0BGQYVKKL3n+Pq1vD6yg7OekMUH4t4fA++tPtH8VAbuCZrOT3vtrXr4C60cjhOn7v7bblpbO8zHQLax9gtHEqAAzzjfiUQfB5fV2aF3pfiZHBhWl5YZsv5XI318Of+tiu0kjqElaluajvmkh6dPMQNK+uEoVB3SUaxxCjNqcvMlJwH41x4Aop5ucXiE/v+bXQyfJJGjLR8q8FQwe2rg0cfsO6zz+rWF6vStcfdBQOo247P5U44kRNa4e4mXZmw/KO2HmKXGldhJgAlEIWEMp3HtQeV+cvkXzX5p7dUFc6uCn0/emTYxamd+RYluz+clMrS2B42N56+7ZZJufjLQjVxwcfw2pTQTQz7qEyLqRyNAACsFlQPnF1aNjPvA+ZxWgaHMzCeXbO2/rYF89JWk84pWZ/qAG0tSDq0hCw2+Pf7bR+Qiy/XH4Jiwm/I+iRdvSAdui/++rZ05NjaukpUwcO96AjCs5adIPTwE4A/RO9eyQXGvlw9jWmE5H47cD99Y9fj+iLRpyk9ayKfTVkfrbmkZJFF47jr7sS3fDpNw1+5cSqQFRB8ce/rXcwbEXauz7BGy5/D9oUzUrApA8MkJYEfBrGlCXErGaVoM9KDYN1dWkRpsW/GZamYxwL30UBDZxxLxmBI3aP/a0/2wTc+5v5S/dQkGGGhMeyEcWuyX2oC+hIz6lEy9fhlZcf9lY6mrIL3aDi0D4phu8Iv88fN0dcTZpmcLKCd8pTDIlb2x29fad72aDKjYlK//xv3qtPBsHksCscLp8+W4TQjpUUinl62CaMu1MzVNZDFoXCE0H1NBydExpsUqdv/XG+tAIMsTaZaMjQ/u0+V6At6W9v5j6tXn7JVKS9hH78Uy3DZKvpyAr5eqZ3Hsd6c0V0CBExJWyC9iRRtfFn9vg3+ueUWIixh4luo4pg1VT+ZnXVjblfU2rfeT830Nu//KdKfhfuyNupurIlJ+VE2jsUo4LLSlcVwPsTPTeIA5pRAC+TWUClMquz7eJnkjNyxlu3r7HiwxiswT1/Kwf7Tyi+62c94/IO/NaltLkeK+s8IGsobZsGBOikrKqDP8XOYdzIbCYfotyamuX2O0UoI2VrWpi1YbcHnYglD65qFMpEd9Jd0AeAtYadIFrJbA93EHbJYkNz2XKMu0YRjj32ezjxqzjMoeLIuvC3EmdNjuZhFws5Xn9Wx8szNQUNaVilqWIJdfleGdukXg8twAaIPUJcZW96JY0tYQh3oQLp5ELuURprYsNgz9uGIPOtSXfanJEiR2VZ6JTaJyYuwswMVICk42ucNOAaOmgBVNTL/WGxEd5rZ5MpBMFITVLITQcMAIZjV9T/8oDcR0dPVmieDnyKNSd/hbKrwzw5KqbMt1groogWuoXfE3hUEtWnjeK747DqioUUActooIzs/5mgmikCv8fQA4GB2/rzYd7jTgXZQmKtZYIVjP66VgX50U6UW949N7hXaK1DMtGkvLk694T7XQDA32uxEZqCuKxLH+s5gir/akDPuTD/Fct9YtSbsmOgmNGHOb+48wh7mTGy7cRTwrJToVllhGDQ9JDGyGsVo3+D6xaplqsfk9FTw3nMxi/7qfDwLfw4doi+x9qN+6+2dyAMtrOVVEXqhJMr1DuYulzhJh613WiT4FCuMLUuAnsEf6FP/nFJ2dPr8Cg6I5a9d6WUARd/Gu7AZhC4mWewhznxl6a/MLqokOj2yU3LC8Vb9XTZrAHlWuumR8G7AUIK+lslkcFZ88t/AVeubQj2ej5mx90Mvt+uE5Hk0hBVS3cSahyTD5BRJh6XtuSdRjKU8W6kZoiKLLreb9I1BMLMJvKG2HYYnEetnP8ll23xzWemlQvJKarSZ1u72zT8jJcjsefq9tOFaz6RAWvTiU3845iT8qPjL3G+EetI6Z2XWphnd9dpTqhnxntA4g/RbTt1VRORHGlt+ZgWY3jSSMB+f33avayIOEwzn04l4TJ5p2nR7+PTQY4ZgPEqH5Hbh/c+0YbIPuJGBxQ7AjGQBCe/3Wi/nNEUH7WsBNW1nDaG/PPAx8XnzUXFHyqWSj+7q1DqA50M5pR+GJZ9frEq9vfiWLv5j14y5nhPPdsUrSHjnZ4WE+dzwZjPiR6aRTXvIg3Ry1Ajag3ZueXAa/xOpLsvtJ4Vy+W9nO39Biz36uWNLdDoeEFYrd0CclHpR4ddGXRQjN5bxMSQdUc+n52BoYHKLZVJFFWuOORZWDFpZvqprnBItDOcGVblAjJYYFI//WRW6NHldy4HUqIts+TSkVfMQ/SPj1EWj6wwblL7Yqtx4F0js5RHGgj4j6Gv09qh6Pyo2zOqUhBNZwtsqV/lq8zAVAcbflrTsdVQPfyeUk3Swi3X07X7/f9tVxaM6QOnhYH2th45/ibq4/GqKuf2kbfMWxPFXRX1peR5hG7/V0JBAdGzlMPBD+Y1/f7tJf2AWQ3tZNDtfaV2vYHWNHUu3QzU6CBHkmSE5ntPOt5ksr3l53yo28n9KBlOyZDwxrgw123H+hRFEFlfFaM6DjJ5GQx4loAGiHQZY/xmh8q7B+weplPZkXV4l6P9lHJJOAFIq8Hr0o7YJtZKnpVBPVaIMNEuc7oZjO5XbF9BIoSEfqaxLAnz4we+zhQ6vbwrQ6r0cMKsoCz1zu3wv820kAnxiBqg3P9v2e5NUnMFK0YyUzXBgPuIhEvnKvjahh/kjkB/4sUkTmODLmgLO5SvSQtVEnv9lipMM6KBx8t8aSUtoY7+fIQ3rdxXK04jFaK39z49komRxiQqBe9hTsdrjlyclBmN+osPAkBs7HQTvaotg1lZAYB//eQcuFISjGVn7nTegDKQJI8sSTLb0HphtSbbmCbg5tEiMgVTKpdQ166RPnh1E7F7SHMZ9l/SzYOrQm/L9lq1VT2eSU6VqTg//HhjI/4CIoOmrJF6eVEbAgwysxXTCnCyvW5SKTor3xqiDUytX8TO25hq5s4bM1fNF9DrbuKjyB3Y8wetCXuB0ePkYXXZq7OBFLXv+kOE8EhSNJIWuZGtyd5Uk6vvqL6wQYbYdj274xqF424o+XZorb8XJQcCkzZNBj7ODig3AN5fXdy4ie06LBUBWmRV7uQZrFrskGsKHUsD7Em7ewjc5AIbVWSJWFceB90Rl/xzuUTWtn3xTQbOz5aygVEq6wgbydKwqBQlhITB0v82WfCO1Qf58WiKtD1RP2zTa0kUqtcipwzhMrLboOMhiFc8/GprpO3H86xj7jTJELiionqFRYAKFN4suuswCFzmFn624TBThM4Q+5+vIILZKkG20Da2nfY5gHYvq4BSvtIxbHM52MoquycseWASwHaQbp3BB1+JfnMoHyTfLq3/t3cC4Ul1fi120aMOL/HLx16AlGQbbRqEAvlAQLzbMBZIxeY0Szu9zcRkMX1iqds4PNYC14cbglCcLxyr2Q+1JV+39lIn8bHyv7KbY4304tq0Vc9OVtQeXlNC88GunaRCnU3cuKXO4toLfZ3vXFUndDA9Q0EttTnsSG1mKofS8XPKSG5xrYhjjf9dwunvr9NOk/vuUrv8lU6c65pA0GfcgLsCvsw8cl7Do7VmIlnWovZGSBbTvyuO5H7qjcKTllPrx514Oa2g6uZ3L+XkDVXYRxITSwAqSneAIH31t7xtgVgurnRPj7Sm/1FIs2oNnUcytQJnQcN3BU2RLmuPZagjjbZmxr/48IvBAm3oAi8aTNrPRH5scjo4iZVRXTsVsRo0pUncLvCJhkChuY49gwVjZNQ2Upx+rvbUMyKiK2IWblt4bJ8oONWm6cEPe9TFg8BO76q+FzR5yr9MWQTkxzSnBIQB6ezVs4yTRtA2lZesvugiNxNMi82yPFKuJ0cf2agFLYphUIhYL10HLu5fU8c/TZGZL8huMLl5Q26+Zgz/LkO6IocoQCL97hZqSCn7exPeqnhaaJUf8/obh//sIQFMPwf4ZFqC8BFAd5PGcYvLr42SBHDDX+2IJUKOQceDI0crYHgHv9+SYSApNFcWRjEDjbM34GaOyXZtIe7Hdv/SU2dTaz3/zjNgsha12yUVjVIU/3t+yJdkcYZzAnsX2BOtrlKraUo1jc8gtBDHDskamcsXByOUjJwtczMT49UAzJVcpxaonOMoI8FN0hQRydERS5OhpoIbayYk/CMicczVmB0yjWk6Hx694LVd6a2w+0sTa4B3LBlWhOn/KagZmYr+dflwN4CQ5SgD1gBWaJMi27huN1mlW8c8VTbK4soQzuQWPpc0KIucBxN1ine7WNRySlGIqiKZL/vcoE7Vmbphg6q4Z1QgY8TPUny5+m02uO+cNN51vrPBCcb2uNKjtev15PVTkMsPhW4mF+4s+aZXCD5g6povqDaFSlcNr3vmIUKsnURoRSswNqi97ooOYtvF7TEA8eyg0dTCTZ0Cb2N5R+shB/p86bF4oUXR3inssuW7+qH8cE3T2X2E0NpIaKtTi9t0eJ3S3YmbeOv/ubavBASkw8LmuFa4E5xQKHMRYyLQWhubeSQtYPUVH10bMPhDo6rq8tog2IRSrC8A5uN5vVH3FOIWaiWXG7O925z7s4snnOswxUe95ZXmW3uymSlLaMx932AYU/vRg8hap/4cSpqtQ0cZP3sDOZRx4sCO1kvcoaW0EIN5RWOMGU7vt3Z9lUHx6pYkN8i/8htb2aSC7k+TtEQLGgJYhZDNxuPhsaIVOaxeJ0alOICHGuty3miuICcuSUwNp1yhVKGD4egaZmlZKimMCgd5qhT5Efsl6GFF9D8EMmduNFN2oN/fYGrt05b3H2+X9iCQdQsCPbMtANawyfJmTxjVors4F+5/xsxExpJvDGx3iGeSBexawSHAP/7JoQqGe4Lh4VdtHuXSg/KKp9Ilr2NgUEZsOStrRBAqRLPJ1Uo5AVWMrCXk6k3YKGqE08I4UNASc6k2u6r4ClMh0fsXIbiHEoqdHlo3RUHyE1MXlye/MhvOn0ZVckTR0+7tPgQljGcDhyFvEZJ3OkUBH/RGgtQ7IrTqbWyMl1Kn/ZizSX95nXojiPEVTE7R2k4wefJOgrf3w4a8PAocBSoU4MTbpVTE6OSr/4xeMZ8uw9ZV8YZoTsLkOjcpLUzhVBqFHRK6RW2YeA/62BY9gs7fpgwT+8H0+BbasMSrg2Ut28zNIIo6+E3xyWWSxxNsvzHc59J10ltkGZWWKGc0wTU1r7vctGm24ycevY34dkm8w2h+nB6CLZnWFSLG7T+Uh65rgWbTl6Tyjl+UxgQe2d5KqyMzA8yo9kgKPOGbhbZTdK8W74lkLhYMHQn403Hk7HpQBxWi4XD1c3zgVUVbWSsA3YyzzfjqhU3PeUy2wkw8F+3ZwcXzz+yvjxRaFRGusZyryc+OFTIipQz4LSosaaJZwSzDTcCylipHMx4d8o9NR5S5KhOkpEihJyf7BlcJtuJhTwdxkbgxr36ZgwD3Wqle2Pi8lXcDvusG57Jn0BymJOPStcOMuWoeof34X5Ykxovxn6pRqpp0WydKBHTMuiPSWwmNF+o9BeEU6Ljcv43T5DbVRUPkNP3JYinys3RpImydDXz2QrnkA+I7wtcrnfw/vru2nt3O+aScsmA7Kfrefq3ft//b9ZfkRhOEPiWwmufUkaQRtlfUQsw113reSD35uwJ+RGSiPDBcF9LQR2JVcdAN+DW2XsWvAoBEd4D4Rfdoa9Zh7VdjZoGC5wcpan0SGSeE+xxaS4x/FCnTQ6h7fb308IVW8K7js/jfyOFxLbfm7WJOKjXrTe/hh+y6jmbJuGUnQSRWAvqQSu2SO+T0AMCp9xdUeLS5bw8Wk/wt7CzkcOb/K9vBO31LF2Se8Qqj4upO02+a4wOdz3SFB3jr69bWeTvMG7OX+IsfNPO6VN1ttjADrIsc8Ln04o65/aRxXjs/oDoFr2wmMPh+IGsdNSiyZV5lWJ7TtpsoDgtyf05uuMMxAROgThkzNSZJ+/Y1Fd1QjI4w+iynDeFsLVOOtH/H82nT8DFbGkXUf7DjMznRoKS5eWI3RRxP9WrO/hTL++mXGH3ta4Vn5LPVukQy/+NeAHFJuR8+26h5YwPBSEdXqAMG0tlyVZPEAkAoOJoh1BhsvUYyDXn59QPkN9GSLcPmY5+cQUQdsKWVTZZ/Axt2gQjEhZz97J1GHfA0/aBQ3RJun3Iy4UbDS8gUYn7SZt4gzjygmwBpfN1UQBQqesrv8LtNAcxEivOX/C1SvBuCyNgH1JVmh4Iz4GvV5nLVXERc5qfIyiVf/Ic2auHH0yufTojKd8zwllHIpCYH6Sp8RcIXOG+SfoH4X2JQtJv72ugGtea2UkGlz1bBGxCgSzUP64aDVX+nk1b9Ms/9AqwZZAJ81aDaCa78JAbYIYBYN+4GdThD7545wZwNtLWr7GSgGiMKcQDE3I0GVjTS47RZ7YA6cl7UFJ+Okr2cILyZ69bgfjrd8DbYWhrzhBcpIrLARF+jxhJ5mZA5uq8LOGScnO0jSlWmiziADSQylIM1+5mHjoSyfexUhL5RlRI0o1bIbar0bi5l5n2UyNL45rtuIwct3W51Nu3rCeJuWdQYzQgo+X8R9SD5WGIlOo0nBJbwytKQ0ym5/OWT6+ZlVNfjrWyHhSJLAZO+MXyRT/6zeEsYB/JgUlJ5yqrM1wWE+H7LsclxU2GL7jJWjEkzpWdDhNaEGVSpbNScso+1IwjVNlylfc5YS/DVmirLiPa8mntqZz2lSYT+ZAS2qTkhbM63rJOUKPnwlNl4CNxyyiXoqf9NV+IkEXicT3VyePfhd1xmpnjZJhkn3USkOMiXHMOFvcgjR+OFibhD/3LoilHnce0h1YovukMFrogCfrdmjk6oUwf6AfWwRK2wDY7EvgLeEThQ1la4XpezSf0caF3Smcij2q1c8V6Kv1z3VY997XeJ6jJBxYFWoEfYWR2XbvNYUHbakCsTr8KTxBcwwZHxv2Oq6gfbJ/vgB4ge2Wjs5g31bvMIMZ8b9P6TfhLiD4Y7oXBqeZ/pz2j6SUmmuUULONSzPvuHyDifQIUM+Cd+C90bPCSiAV5RirRFKscPH1zBEHug7Byi9wSzd74dDraV5pcMjz3Yirw5NME//MeCQ2uN5PmZOOVuVU60j81p4sIrQs7tilxzA2bzr/iUnJp/FsnBEFbWWhExOXH/G//4Ph6+Bv72NWMpA3BVY/e3C1OXXqajuvkvHmv//c78X3s59VWio4Pa2+DAomb+f3gdd1xk2FIjhby/Tw5sC8UL55ERBlEDxz1QypeygUCVyx4GSpuG8qQ9M/qD3d9bWDvoIroiSgtf4aFEtdY+cKnzIjEZvsYx5X47QqubGa13Q29ilUxD82oZ3YaOk9op+BeGn2a3zUhNl+oNU94Owl2SvWP0Bnxxpfsmmzoh3tEdw7dbS/jiJmUuKr0KjyQvtaasavkZGP1NXbhT9EZIMpyimlvHzWuniPbo5+3vSuyzaR9jzy97eRR3mTipVKTNmn8o7zIn436kOei64b6lgLCP0hTLI9Wrp1h+KV5pQ+tQ4ZztMBXpfY2Y3f1EguCWex04l7vpuoL+cuRbPVcSOHwdaI0tUgEnYqzM7NzhVcLG89KWj9LyMs8A2UeckljYS0v61lR0tCRWuEBWgmeTF010EXcSRDukt6sg/tqEOuQ2fQesw01x5Ub2/QYLl2N5c0p5t5RJDwn8cDq9HZhtay2Xj9nAzBS+NF2ApbnQWuM78PNp2qddND7s5CM2Dm5O92pP+hN72K++HH5IvghEur+0VGGxDcDjWCx9blLcOUG6HsJ9/btK76Ge/6XZ4H67kuXgZwtXry7SIee5HBIT9WGEohPIiCoEz7j6+jEKE4L8xuBYRAwfyEYiQKfkiX6WFUOJxVKNWZ4eta8ryuJDDelXDoclSP8GYUxzgbf17revDcvwlyjHL32zsbGW/6HRC7yBfW/0TqoNX4cV183d9G8hDXXWfpN1ddLZnHu7md3OYvPvmL4SKHEUBYHRfu6+FdC8Cb+tpQtSxSeFBmqdzeNZKzaWczX8C1I3BFdssog11V6An+x381XRJ5PD0HAjExmRuSXBjkoBOyhgs3WjSvW6Uld3G9Txrvof1w6kiKyN7BzStT7HZqD49Xw78u9TVIXr9o7Qj8Vk1BbwsfLtA+iVk8AQ8ozPERxkVBLVVZqvgsyxAHNwBYz5/7Y2177p0ElJlwWNg7k3ejnjOyCawZ1rkfRulVyVeSf4EKETlGSmJf8CxnIQ3IWDSOiuAKnGTuVulzZSbh0JKtjG9QK7KN8glMLA+R9zhXThe4Cv8uX8xsTConcozUAAD887lnv+8EgDix9YnalOgjdXICiqW2a5icmezHs6Bd6MrYeXbJhY9KcuFhPv4DVDmQinnqxW8LaO2xHktwJhff+OGCOLE+IqKGXA8LXTU0yDpvEaLyJh9Lg0cvRdAidLe6GmmaZ55IH8uZlFfroF3opPjpE+GvqSFXyfXEYScY5IlU4vIIqZ2bG0GOH1PLQWnGvUxNpMi0J5AFl5ouTI+GzTy3WEc4MPL/aowHGxbqm20DO4OcamNJgmS/SgDegIX3MX8Yi/m2v6W6HxIkZ3q1sqwVol+XXVjed5WWc7hw+xJRVIzck0fnNaUDBifdF1ia4XYgCH+OgagR/zcFy0a0unkVNlczm0weoLo8z7JThKauuFJZ/9wkik1CC49DfXpCGjndxdnkmvKIsnG1gEqLNKPjPTwmjgntLY3M8qmoWQde20JlFSdoYfaVj2xKS3H6pYNjVT2sazGGneP1UcsF5YhFzFDlK0/5KOjakKRcR08ItCPoNNDI8GprJqWD6kNw9QKd96gUdSCHbUEJ9GahWtFVWdT6L9HrtvzyAGrWcvTqhin82KW0S2f0Jfa7QHlUszmRDFS2Vo8MUUSsEyHbBQwe6PhQAxNPzHpazPrK3H6T0BTSBNvwpT2vBKUZf17Fyo3vlogptdZb1NKuqJjhrcBw/euF+OvwYE/Ze5vLFBhpi8ueMwUgYbaUAATYsaD7Wx51tc8MUzmEGtrqQPS2GXGtJxEDRGqsQ+plQW+1ZhIXRtp3WrVuR6VzCeklNA5HvIKHryJLIX+Z6gc7NsHHbAPAxlGaxnzfd9cU+8VbtLZkqexqVrUEb748XdcA0avVWlqgtL2lFvdtt0eKDxv/oZHa+wbmdhHDL2ebgPHWE3AgGwv6cy6J/8fVvgjBcmLR3ndff+MTLbFr2KhSfZhKkFRxQrUrpEVmNMhNs+QcbhE91eru8fXW6LnZMHVQy0Ty2xVyGjgucZoTylMp4Nsbag+Ehwzpo+ghAAAVFAPiMfj24kMdZ2iKoPJeG/X2k6K3hUe4tjtEeTgaPqq6J8oeNQx3SdAD4GA8Hb7Xvfj8UWYs0L7K02R7F4vqNKcHqG7wKcmlpr1bOqi9QvjThehbwPBVg8fU57yXPswRLauWGDI0WDfCdf0LiLD5QwIznG8qiirAnphnC2PO2gcOLH30bbbwW4u0w5UFP6SzilP5wbz0eCz/UhvrFWlWOMJ9Vjsq9x6Se3GMl8x5StRTl2RMCkf6ooSt9A+sgsyXAPc5sQ8Z8TBIpMlHKKxMGQIUQXdze9SumlvyhGg+wTxDm1VJ4nN+8D8y/UdYXl3BORqXvDDLb7YrTWSdwcgbjW12yziWYPAlvCuP3F2jjKNrGhWAZ1p18pfJV2f6KbOUTL65zefN72LRJl6XZ/4f2TZatPdVSd7+CA6EhW1aMYO/DrC4zCG8YAZbDUKvYvHnaNuBxh27Q2/90Y1EzI3yV9m9vka/D6vz5eMT/u/xpK3VKPuPYKDJPT0MASzzkPlJlwfJc1whOou1ooLBIyK+N3GTHIdY9WCSaWJKYpHJTSFzU/2TfWV79hICybEiKtR10Wj/oGPHdjB//+gCw0NXY+lY7DtMpLHZAvqpWABeAAAAAAAAAAAAAAA==";
var Ie = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#050b18">
<title>MASTER YOUSEF — پنل مدیریت</title>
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

/* ---------- آیکون‌های SVG (جایگزین ایموجی) ---------- */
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

/* ---------- صفحه ورود سه‌بعدی ---------- */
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
/* لوگوی سه‌بعدی شناور — کاملاً سنتر داخل حلقه */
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

/* ---------- چیدمان پنل ---------- */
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

/* ---------- کارت‌های سه‌بعدی ---------- */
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

/* ---------- هیرو داشبورد ---------- */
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
/* بیشترین مصرف */
.tu{margin-bottom:12px}
.tu:last-child{margin-bottom:2px}
.tu-h{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;margin-bottom:5px;gap:9px}
.tu-n{font-weight:800;color:var(--txt);display:flex;align-items:center;gap:7px}
.tu-n .rk{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.tu-v{font-size:11.5px;color:var(--mut);white-space:nowrap}
/* وضعیت سیستم */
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

/* ---------- سهمیه‌های کلادفلر (پلن رایگان) ---------- */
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

/* ---------- تم رنگی: انتخابگر ---------- */
.themegrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px}
.tsw{cursor:pointer;border:1px solid var(--line);border-radius:12px;padding:11px 8px 9px;text-align:center;background:rgba(4,9,22,.5);transition:transform .16s,border .16s,box-shadow .16s;position:relative}
.tsw:hover{transform:translateY(-2px);border-color:var(--line2)}
.tsw .sw{width:34px;height:34px;border-radius:50%;margin:0 auto 8px;box-shadow:0 4px 12px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.28)}
.tsw .sn1{font-size:11px;font-weight:800;color:var(--txt);line-height:1.5}
.tsw.act{border-color:var(--blue);box-shadow:0 0 0 2px color-mix(in srgb,var(--blue) 35%,transparent)}
.tsw .stchip{position:absolute;top:5px;left:7px;font-size:8.5px;padding:1px 6px;border-radius:99px;background:var(--accGrad);color:#fff;font-weight:800}

/* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */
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
/* ---------- مخزن آی‌پی پرسرعت ---------- */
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

/* ---------- فرم ساخت کاربر گروه‌بندی‌شده ---------- */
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

/* ---------- زیباسازی: اورورا متحرک + رینگ مصرف + آواتار + کارت‌های تازه ---------- */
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

/* ---------- مودال ---------- */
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
/* ===== v2.6: انیمیشن‌های میکرو + بخش تلگرام + تم رنگین‌کمان ===== */
@keyframes fadeUp{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}
@keyframes popIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes shakeX{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
@keyframes spinIn{from{opacity:0;transform:rotate(-120deg) scale(.6)}to{opacity:1;transform:rotate(0) scale(1)}}
/* دکمه‌ها: ریپل + فشردن + درخشش */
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
/* ورود کارت‌ها با تاخیر پلکانی */
section.sec.act>*{animation:fadeUp .5s cubic-bezier(.22,.9,.36,1) both}
section.sec.act>*:nth-child(2){animation-delay:.06s}
section.sec.act>*:nth-child(3){animation-delay:.12s}
section.sec.act>*:nth-child(4){animation-delay:.18s}
section.sec.act>*:nth-child(5){animation-delay:.24s}
section.sec.act>*:nth-child(6){animation-delay:.3s}
section.sec.act>*:nth-child(7){animation-delay:.36s}
#login-card,#setup-card{animation:popIn .6s cubic-bezier(.34,1.56,.64,1)}
.card3d.shake{animation:shakeX .5s ease}
/* ردیف جدول + ناوبری */
tbody tr{transition:background .18s,transform .18s}
tbody tr:hover{background:color-mix(in srgb,var(--blue) 7%,transparent)}
.nav button{transition:transform .18s,background .18s,color .18s}
.nav button:hover{transform:translateX(-4px)}
.nav button.act{transform:none}
/* چیپ متصلین */
.conns{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;padding:4px 12px;border-radius:99px;border:1px solid var(--line2);color:var(--mut);background:rgba(4,9,22,.5)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:8px;height:8px;border-radius:99px;background:currentColor;flex-shrink:0}
.conns.on i{animation:livePulse 1.7s infinite}
/* ===== بخش پروکسی تلگرام ===== */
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
/* تم رنگین‌کمان */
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
/* اسکرول‌بار و انتخاب رنگی */
::selection{background:color-mix(in srgb,var(--blue) 40%,transparent);color:#fff}
::-webkit-scrollbar{width:9px;height:9px}
::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 32%,transparent);border-radius:99px;border:2px solid var(--bg0)}
::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--blue) 55%,transparent)}
::-webkit-scrollbar-track{background:transparent}
/* آیکون‌های رنگی متنوع (تنوع رنگی کارت‌ها) */
.panel-card:nth-child(4n) .hic{filter:hue-rotate(75deg)}
.panel-card:nth-child(4n+1) .hic{filter:hue-rotate(160deg)}
.panel-card:nth-child(4n+2) .hic{filter:hue-rotate(240deg)}
.card.stat:nth-child(6n) .sic{filter:hue-rotate(70deg)}
.card.stat:nth-child(6n+2) .sic{filter:hue-rotate(150deg)}
.card.stat:nth-child(6n+4) .sic{filter:hue-rotate(230deg)}
</style>
</head>
<body>

<!-- ================= اسپرایت آیکون‌های SVG ================= -->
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

<!-- ================= ورود ================= -->
<div id="view-login" class="scene">
  <div class="orb a"></div><div class="orb b"></div><div class="orb c"></div>
  <div class="stars" id="stars"></div>
  <div class="card3d" id="login-card">
    <div class="shine"></div>
    <div class="halo"><img class="av" src="${G}" alt="MASTER YOUSEF"></div>
    <div class="brand">MASTER YOUSEF</div>
    <div class="brand-sub">پنل مدیریت کانفیگ — ورود مدیر</div>
    <div class="pwrap-lg"><input id="login-pass" type="password" placeholder="رمز عبور پنل" autocomplete="current-password"><button class="eye" id="login-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button></div>
    <button class="btn" id="btn-login" style="margin-top:13px"><svg class="icn"><use href="#i-key"/></svg>ورود به پنل</button>
    <div class="err" id="login-err"></div>
    <div class="lg-chips">
      <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>
      <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="login-clock" dir="ltr">--:--:--</span></span>
      <span class="chip on"><span class="dot"></span>اتصال امن TLS</span>
    </div>
    <div class="lg-note"><svg class="icn"><use href="#i-shield"/></svg><span>اتصال شما از دامنه رسمی Cloudflare با رمزگذاری انجام می‌شود؛ رمز پنل را فقط در اختیار افراد مورد اعتماد قرار دهید.</span></div>
    <div class="auth-foot"><img class="av" src="${G}" alt=""><a href="${z}" target="_blank">کانال تلگرام MASTER YOUSEF</a></div>
    <div class="ver-chip">نسخه ${N}<span id="login-colo"></span></div>
  </div>
</div>

<!-- ================= راه‌اندازی اولیه ================= -->
<div id="view-setup" class="scene hide">
  <div class="orb a"></div><div class="orb b"></div>
  <div class="card3d" id="setup-card">
    <div class="shine"></div>
    <div class="halo"><img class="av" src="${G}" alt="MASTER YOUSEF"></div>
    <div class="brand">MASTER YOUSEF</div>
    <div class="brand-sub">راه‌اندازی اولیه — رمز مدیر را تعیین کنید</div>
    <div class="field"><input id="setup-pass" type="password" placeholder="رمز عبور (حداقل ۵ کاراکتر)"></div>
    <div class="field"><input id="setup-pass2" type="password" placeholder="تکرار رمز عبور"></div>
    <button class="btn" id="btn-setup"><svg class="icn"><use href="#i-zap"/></svg>شروع پنل</button>
    <div class="err" id="setup-err"></div>
    <div class="ver-chip">نسخه ${N}</div>
  </div>
</div>
<!-- ================= اپلیکیشن ================= -->
<div id="view-app" class="app hide">
  <div class="aurora"><i></i><i></i><i></i></div>
  <aside>
    <div class="side-brand">
      <img class="av" src="${G}" alt="">
      <div><div class="nm">MASTER YOUSEF</div><div class="tg">پنل مدیریت کانفیگ</div></div>
    </div>
    <nav class="nav">
      <button data-sec="dash" class="act"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="txt">داشبورد</span></button>
      <button data-sec="users"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></svg><span class="txt">کاربران</span><span class="cnt hide" id="nav-users-count">0</span></button>
      <button data-sec="add"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.6"/><path d="M3.2 19.6c.9-3.2 3.4-5 6.8-5s5.9 1.8 6.8 5"/><path d="M18.5 6.5v6M15.5 9.5h6"/></svg><span class="txt">ساخت کاربر</span></button>
      <button data-sec="traffic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5v13M7.5 17.5l-3.2-3.4M7.5 17.5l3.2-3.4"/><path d="M16.5 19.5v-13M16.5 6.5l-3.2 3.4M16.5 6.5l3.2 3.4"/></svg><span class="txt">آپلود / دانلود</span></button>
      <button data-sec="tg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4 3 11.2l6 2.1L11.2 20l2.6-5.4L21 4z"/><path d="M9 13.3 21 4"/></svg><span class="txt">پروکسی تلگرام</span><span class="cnt hide" id="nav-tg-live">🟢</span></button>
      <button data-sec="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h0a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg><span class="txt">تنظیمات</span></button>
    </nav>
    <div class="side-foot">
      <a href="${z}" target="_blank" id="side-telegram"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام</a>
      <span>نسخه ${N}</span>
    </div>
  </aside>

  <main>
    <div class="topbar">
      <h1 id="page-title">داشبورد</h1>
      <div class="sp"></div>
      <span class="chip" id="kvchip"><span class="dot"></span>…</span>
      <button class="btn ghost sm" id="btn-logout">خروج</button>
    </div>

    <!-- ===== داشبورد ===== -->
    <section class="sec act" id="sec-dash">
      <div class="notice hide" id="no-kv">اتصال KV تشخیص داده نشد — ساخت کاربر و ذخیره‌سازی دائمی غیرفعال است. در تنظیمات ورکر یک فضای KV با نام <span class="kbd">KV</span> متصل کنید.</div>

      <div class="hero3d">
        <div class="card hero-in">
          <div class="hero-logo"><img class="av" src="${G}" alt="MASTER YOUSEF"></div>
          <div style="min-width:0">
            <div class="hero-t1">خوش آمدید به <b>MASTER YOUSEF</b></div>
            <div class="hero-t2">پنل مدیریت کانفیگ VLESS over WebSocket — نسخه ${N}</div>
            <div class="hero-chips">
              <span class="chip on"><span class="dot"></span>پنل آنلاین است</span>
              <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>
              <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="dash-clock" dir="ltr">--:--:--</span></span>
              <span class="chip" id="hero-users"><svg class="icn"><use href="#i-users"/></svg>۰ کاربر</span>
              <span class="chip" id="hero-req" title="درخواست‌های امروز کلادفلر — بخش سهمیه‌ها را ببینید"><svg class="icn"><use href="#i-gauge"/></svg>…</span>
              <span class="chip" id="hero-colo" title="دیتاسنتر کلادفلر که به شما پاسخ می‌دهد — خودکار انتخاب می‌شود و بسته به اپراتور متفاوت است"><svg class="icn"><use href="#i-server"/></svg><span dir="ltr">…</span></span>
              <span class="chip" id="hero-host"><svg class="icn"><use href="#i-globe"/></svg><span dir="ltr">…</span></span>
            </div>
          </div>
          <div class="ring3d" title="مصرف کل از سهمیه تعیین‌شده">
            <svg viewBox="0 0 88 88"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#19c8ff"/></linearGradient></defs><circle class="bgc" cx="44" cy="44" r="37"/><circle class="fgc" id="ring-fg" cx="44" cy="44" r="37" stroke-dasharray="232.5" stroke-dashoffset="232.5"/></svg>
            <div class="rlbl"><div><b id="ring-pct">۰٪</b><span>مصرف کل</span></div></div>
          </div>
        </div>
      </div>

      <div class="grid g-stats" style="margin-top:14px">
        <div class="card stat t3d hl" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-users"/></svg></span><span class="lbl">کاربران ساخته‌شده</span></div>
          <div class="val" id="st-users">۰</div><div class="sub">مجموع کاربران پنل</div>
        </div>
        <div class="card stat t3d hl" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-act"/></svg></span><span class="lbl">کاربران فعال</span></div>
          <div class="val" id="st-active">۰</div><div class="sub" id="st-off-sub">غیرفعال: ۰ — منقضی: ۰</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-up"/></svg></span><span class="lbl">آپلود کل</span></div>
          <div class="val" id="st-up">0 B</div><div class="sub">از سمت کاربران به اینترنت</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-down"/></svg></span><span class="lbl">دانلود کل</span></div>
          <div class="val" id="st-down">0 B</div><div class="sub">از اینترنت به کاربران</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-chart"/></svg></span><span class="lbl">ترافیک کل</span></div>
          <div class="val" id="st-total">0 B</div><div class="sub" id="st-usage-sub">آپلود + دانلود</div>
        </div>
        <div class="card stat t3d" data-tilt>
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-db"/></svg></span><span class="lbl">سهمیه کل تعیین‌شده</span></div>
          <div class="val" id="st-quota">∞</div><div class="sub" id="st-quota-sub">مجموع حجم کاربران</div>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-chart"/></svg></span>بیشترین مصرف <span class="ln"></span></h2>
          <div id="dash-top"></div>
        </div>
        <div class="panel-card t3d hoverglow" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>وضعیت سیستم <span class="ln"></span></h2>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-zap"/></svg>موتور</span><span class="v">VLESS over WS</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-info"/></svg>نسخه پنل</span><span class="v" id="si-ver">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>دامنه اتصال</span><span class="v" id="si-host" title="کلیک = کپی دامنه" style="cursor:pointer">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-db"/></svg>فضای KV</span><span class="v" id="si-kv">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>درخواست‌های امروز</span><span class="v" id="si-req">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-db"/></svg>حجم مصرفی KV</span><span class="v" id="si-kvsz">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-shield"/></svg>ProxyIP پشتیبان</span><span class="v" id="si-proxy">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>آی‌پی‌های دلخواه</span><span class="v" id="si-addrs">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-pal"/></svg>تم فعال</span><span class="v" id="si-theme">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>تأخیر پاسخ پنل</span><span class="v" id="si-ping">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-clock"/></svg>زمان سرور</span><span class="v" id="si-time">--:--:--</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-edit"/></svg>نوشتن KV امروز</span><span class="v" id="si-wr">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>بازنشانی سهمیه تا</span><span class="v" id="si-reset">--:--:--</span></div>
        </div>
      </div>

      <div class="panel-card t3d hoverglow" data-tilt style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>سهمیه‌های کلادفلر — پلن رایگان <span class="ln"></span><span class="livchip" id="q-srcchip">زنده</span></h2>
        <div class="qgrid">
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-globe"/></svg><span class="qn">درخواست‌های امروز</span></div>
            <div class="qv" id="qv-req">— / —</div>
            <div class="qbar"><i id="qb-req"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-req">آزاد</span><span class="qpct ok" id="qp-req">۰٪</span></div>
            <div class="qsub">سقف پلن رایگان: ۱۰۰٬۰۰۰ درخواست در روز — پنل، ساب و اتصال‌های همه‌ی کاربران شمرده می‌شوند.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">حجم مصرفی KV</span></div>
            <div class="qv" id="qv-kv">— / —</div>
            <div class="qbar"><i id="qb-kv"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-kv">آزاد</span><span class="qpct ok" id="qp-kv">۰٪</span></div>
            <div class="qsub" id="qs2-kv">سقف: ۱ گیگابایت — داده‌های کاربران و تنظیمات پنل.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-edit"/></svg><span class="qn">نوشتن KV امروز</span></div>
            <div class="qv" id="qv-wr">— / —</div>
            <div class="qbar"><i id="qb-wr"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-wr">آزاد</span><span class="qpct ok" id="qp-wr">۰٪</span></div>
            <div class="qsub">سقف: ۱٬۰۰۰ نوشتن در روز — ساخت کاربر، ذخیره تنظیمات و ثبت مصرف.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-eye"/></svg><span class="qn">خواندن KV امروز</span></div>
            <div class="qv" id="qv-rd">— / —</div>
            <div class="qbar"><i id="qb-rd"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-rd">آزاد</span><span class="qpct ok" id="qp-rd">۰٪</span></div>
            <div class="qsub">سقف: ۱۰۰٬۰۰۰ خواندن در روز — نمایش لیست کاربران و صفحه‌ی اشتراک.</div>
          </div>
        </div>
        <div class="qbanner" id="q-banner" style="display:none"></div>
        <div style="margin-top:14px">
          <div style="font-size:12px;color:var(--mut);display:flex;align-items:center;gap:7px;font-weight:700"><svg class="icn"><use href="#i-chart"/></svg>روند درخواست‌های ۷ روز اخیر</div>
          <div class="qhist" id="q-hist"></div>
        </div>
        <div class="qmeta">
          <span><svg class="icn"><use href="#i-clock"/></svg> بازنشانی سهمیه تا <b id="q-reset-in">--:--:--</b></span>
          <span id="q-scan">…</span>
          <span class="mut" id="q-srcnote">شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند</span>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d hoverglow" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-user"/></svg></span>کاربران تازه <span class="ln"></span></h2>
          <div id="dash-recent"></div>
        </div>
        <div class="panel-card t3d hoverglow" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>راهنمای سریع اتصال <span class="ln"></span></h2>
          <div class="step"><span class="sn">۱</span><span class="st-x">در بخش <b>ساخت کاربر</b> یک کاربر با حجم و مدت اعتبار بسازید.</span></div>
          <div class="step"><span class="sn">۲</span><span class="st-x">روی آیکون <b>QR</b> بزنید و لینک اشتراک اختصاصی را کپی کنید.</span></div>
          <div class="step"><span class="sn">۳</span><span class="st-x">در نرم‌افزار (v2rayNG، Hiddify، Streisand…) اشتراک را <b>ایمپورت</b> کنید.</span></div>
          <div class="step"><span class="sn">۴</span><span class="st-x">یک بار <b>به‌روزرسانی اشتراک</b> بزنید و وصل شوید.</span></div>
          <div class="gstrow">
            <div class="gst"><div class="g1">پروتکل</div><div class="g2v">VLESS</div></div>
            <div class="gst"><div class="g1">شبکه</div><div class="g2v">WebSocket</div></div>
            <div class="gst"><div class="g1">امنیت</div><div class="g2v hl">TLS</div></div>
          </div>
        </div>
      </div>

      <div class="panel-card" style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-zap"/></svg></span>دسترسی سریع <span class="ln"></span></h2>
        <div style="display:flex;gap:9px;flex-wrap:wrap">
          <button class="btn" id="q-add"><svg class="icn"><use href="#i-plus"/></svg>ساخت کاربر جدید</button>
          <button class="btn ghost" id="q-users"><svg class="icn"><use href="#i-users"/></svg>مشاهده کاربران</button>
          <button class="btn ghost" id="q-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی آمار</button>
          <button class="btn ghost" id="q-subcopy"><svg class="icn"><use href="#i-link"/></svg>کپی اشتراک مدیر</button>
          <button class="btn ghost" id="q-theme"><svg class="icn"><use href="#i-pal"/></svg>تم رنگی</button>
        </div>
        <div class="tgcard">
          <img class="av" src="${G}" alt="">
          <div>
            <div style="font-weight:800;font-size:13.5px">کانال پشتیبانی MASTER YOUSEF</div>
            <a href="${z}" target="_blank" id="dash-telegram" dir="ltr">${z}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== کاربران ===== -->
    <section class="sec" id="sec-users">
      <div class="sechd">
        <input class="inp-sm" id="user-search" placeholder="جستجوی کاربر…">
        <div class="sp"></div>
        <button class="btn sm" id="u-add"><svg class="icn"><use href="#i-plus"/></svg>کاربر جدید</button>
        <button class="btn ghost sm" id="u-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی</button>
      </div>
      <div class="tblwrap">
        <table>
          <thead><tr><th>کاربر</th><th>وضعیت</th><th>متصل</th><th>حجم مصرفی / سهمیه</th><th>انقضا</th><th>سرعت</th><th>پورت‌ها</th><th>عملیات</th></tr></thead>
          <tbody id="users-body"></tbody>
        </table>
      </div>
    </section>

    <!-- ===== ساخت کاربر (فرم گروه‌بندی‌شده + پیش‌نمایش زنده) ===== -->
    <section class="sec" id="sec-add">
      <div class="panel-card" style="max-width:880px">
        <h2><span class="hic"><svg class="icn"><use href="#i-plus"/></svg></span>ساخت کاربر جدید <span class="ln"></span></h2>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۱</span><svg class="icn"><use href="#i-user"/></svg>مشخصات کاربر</div>
          <div class="frow f2">
            <div><label>نام کاربری (لاتین، ۲ تا ۲۴ کاراکتر)</label><input id="nu-name" placeholder="مثلاً: ali1" dir="ltr"></div>
            <div><label>یادداشت (اختیاری)</label><input id="nu-note" placeholder="مثلاً: مخصوص گوشی علی"></div>
          </div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۲</span><svg class="icn"><use href="#i-sim"/></svg>اپراتور و اثر انگشت TLS</div>
          <div class="frow f2">
            <div>
              <label>سیم‌کارت / اپراتور (اختیاری)</label>
              <div class="pkfield" id="nu-op"></div>
            </div>
            <div>
              <label>اثر انگشت TLS (فینگرپرینت)</label>
              <div class="pkfield" id="nu-fp"></div>
            </div>
          </div>
          <div class="lg">اپراتور به‌عنوان <b>برچسب</b> روی کاربر ثبت می‌شود (در جدول، تگ کانفیگ‌ها و صفحه اشتراک دیده می‌شود). اثر انگشت TLS هم مثل پنل‌های حرفه‌ای انتخاب می‌شود — کروم، فایرفاکس، سافاری، iOS، اندروید، اج یا تصادفی — و در لینک‌ها با پارامتر <b>fp</b> اعمال می‌شود. اتصال همیشه از دامنه خودِ کلادفلر انجام می‌گیرد.</div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۳</span><svg class="icn"><use href="#i-db"/></svg>حجم و مدت اعتبار</div>
          <div class="frow f2">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-unlimited"> حجم نامحدود</label>
              <div style="display:flex;gap:8px"><input id="nu-quota" type="number" min="0" step="any" placeholder="حجم" dir="ltr"><div class="pkfield" id="nu-unit" style="max-width:148px;flex-shrink:0"></div></div>
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-noexpiry"> بدون انقضا</label>
              <div style="display:flex;gap:8px">
                <input id="nu-days" type="number" min="0" placeholder="روز" dir="ltr">
                <input id="nu-hours" type="number" min="0" placeholder="ساعت" dir="ltr">
                <input id="nu-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">
              </div>
            </div>
          </div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۴</span><svg class="icn"><use href="#i-zap"/></svg>سرعت، پورت‌ها و تعداد افراد</div>
          <div class="frow f3">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-nospeed" checked> سرعت نامحدود</label>
              <input id="nu-speed" type="number" min="0" step="any" placeholder="محدودیت سرعت (مگابیت بر ثانیه)" disabled dir="ltr">
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-allports" checked> همه پورت‌ها</label>
              <div class="pgrid" id="nu-ports"></div>
            </div>
            <div>
              <label>حداکثر اتصال همزمان (تعداد افراد)</label>
              <input id="nu-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="چند نفر می‌توانند همزمان با این کانفیگ وصل باشند">
            </div>
          </div>
          <div class="lg">راهنما: حجم = سقف مصرف کل (آپلود + دانلود). انقضا = مهلت استفاده. سرعت به‌ازای هر کاربر اعمال می‌شود. «تعداد افراد» یعنی حداکثر چند نفر (بر اساس IP یکتا) همزمان با این کانفیگ مجازند — هر نفر ممکن است چندین اتصال همزمان باز کند و شمارش دقیقاً بر پایه‌ی نفر است، نه تعداد اتصال. تعداد متصلینِ لحظه‌ای در جدول کاربران و صفحه اشتراک نمایش داده می‌شود. اگر پورت‌های خاصی انتخاب شوند، اتصال فقط از همان پورت‌ها پذیرفته می‌شود.</div>
        </div>

        <div class="nu-preview">
          <div class="nvp-title"><svg class="icn"><use href="#i-info"/></svg>پیش‌نمایش زنده کاربر</div>
          <div class="nvp-grid" id="nu-preview-grid"></div>
        </div>

        <div class="err" id="nu-err"></div>
        <div class="mfoot">
          <button class="btn" id="btn-nu-create" style="min-width:170px"><svg class="icn"><use href="#i-plus"/></svg><span>ساخت کاربر</span></button>
          <button class="btn ghost" id="btn-nu-reset"><svg class="icn"><use href="#i-reset"/></svg>خالی کردن فرم</button>
        </div>
      </div>
    </section>

    <!-- ===== ترافیک ===== -->
    <section class="sec" id="sec-traffic">
      <div class="sechd">
        <span class="mut">تفکیک آپلود و دانلود به‌ازای هر کاربر</span>
        <div class="sp"></div>
        <button class="btn ghost sm" id="t-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی</button>
      </div>
      <div class="tblwrap">
        <table>
          <thead><tr><th>کاربر</th><th><svg class="icn"><use href="#i-up"/></svg> آپلود</th><th><svg class="icn"><use href="#i-down"/></svg> دانلود</th><th>جمع</th><th>سهمیه</th><th>عملیات</th></tr></thead>
          <tbody id="traffic-body"></tbody>
          <tfoot><tr style="background:rgba(10,19,42,.9)"><td style="font-weight:800">جمع کل</td><td id="tr-total-up" style="font-weight:700">0 B</td><td id="tr-total-down" style="font-weight:700">0 B</td><td id="tr-total-all" style="font-weight:800;color:#7db4ff">0 B</td><td colspan="2"></td></tr></tfoot>
        </table>
      </div>
    </section>

    <!-- ===== پروکسی تلگرام ===== -->
    <section class="sec" id="sec-tg">
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(340px,1fr))">
        <div class="panel-card t3d" data-tilt style="grid-column:1/-1">
          <h2><span class="hic"><svg class="icn"><use href="#i-plane"/></svg></span>ساخت پروکسی تلگرام (MTProto) <span class="ln"></span><span class="livchip">چرخشی و تست‌شده</span></h2>
          <div class="note" style="margin-bottom:13px">هر بار که دکمه را بزنید، یک <b>پروکسی متفاوت</b> از سرورهای عمومی MTProto برای شما تست و انتخاب می‌شود — پینگ واقعی از سرور پنل اندازه‌گیری می‌شود و بهترینِ همان لحظه به شما داده می‌شود. لینک را در تلگرام باز کنید یا در تنظیمات → پروکسی وارد کنید.</div>
          <div class="tg-gen">
            <button class="btn tg-big" id="btn-tg-gen"><svg class="icn"><use href="#i-plane"/></svg><span>🔄 ساخت پروکسی جدید تلگرام</span></button>
            <div class="tgres" id="tg-result" style="display:none"></div>
            <div class="tg-hist" id="tg-hist"></div>
          </div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>کانال اسپانسر <span class="ln"></span></h2>
          <div class="tg-sponsor">
            <img class="av" src="${G}" alt="">
            <div style="min-width:0">
              <div style="font-weight:800;font-size:13.5px;margin-bottom:3px">کانال رسمی MASTER YOUSEF</div>
              <a href="${z}" target="_blank" dir="ltr" style="font-size:12px">${z}</a>
            </div>
          </div>
          <div class="note" style="margin-top:12px">وقتی کاربر با پروکسی MTProto وصل می‌شود، تلگرام بالای چت‌ها یک <b>کانال اسپانسر</b> نشان می‌دهد. این کانال را <b>اپراتورِ سرورِ پروکسی</b> از طریق ربات <span class="kbd">@MTProxybot</span> تعیین می‌کند — برای پروکسی‌های عمومی، اسپانسرِ خود اپراتور است. اگر می‌خواهید <b>کانال خودتان</b> آنجا باشد، باید یک سرور MTProto اختصاصی (VPS با mtg) داشته باشید و در @MTProxybot با کانال خود ثبتش کنید؛ سپس آدرس آن را در فیلد پایین وارد کنید تا پنل لینک‌های اختصاصی شما را هم بسازد.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-bot"/></svg></span>ربات تلگرام پنل <span class="ln"></span><span class="stt-b off" id="tgbot-badge">قطع</span></h2>
          <div class="note" style="margin-bottom:12px">با توکنی که از <span class="kbd">@BotFather</span> گرفتید، ربات را به پنل وصل کنید — وضعیت پنل، تعداد متصلین و لینک اشتراک کاربران از داخل تلگرام در دسترس شماست.</div>
          <div class="pwrap-lg" style="position:relative">
            <input id="tgbot-token" type="password" placeholder="123456789:AAHxxx… (کپی کامل از @BotFather)" dir="ltr" style="padding-left:46px">
            <button class="eye" id="tgbot-eye" type="button" title="نمایش توکن"><svg class="icn"><use href="#i-eye"/></svg></button>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="btn sm" id="btn-tgbot-connect"><svg class="icn"><use href="#i-zap"/></svg>اتصال ربات</button>
            <button class="btn ghost sm" id="btn-tgbot-disconnect"><svg class="icn"><use href="#i-reset"/></svg>قطع اتصال</button>
            <button class="btn ghost sm" id="btn-tgbot-resetadmin">تغییر ادمین</button>
          </div>
          <div class="bot-status" id="tgbot-status" style="margin-top:13px">
            <div><span class="k">وضعیت</span><span class="v" id="tgb-state">متصل نیست</span></div>
            <div><span class="k">ربات</span><span class="v" id="tgb-user" dir="ltr">—</span></div>
            <div><span class="k">ادمین</span><span class="v" id="tgb-admin" dir="ltr">—</span></div>
            <div><span class="k">Webhook</span><span class="v" id="tgb-hook" dir="ltr">—</span></div>
          </div>
          <div class="err" id="tgbot-err"></div>
          <div class="note" style="margin-top:11px">بعد از اتصال، در تلگرام به ربات <b>/start</b> بزنید — اولین نفری که پیام بدهد ادمین ربات می‌شود (از دکمه «تغییر ادمین» قابل ریست است). دستورها: /status وضعیت پنل — /config &lt;نام&gt; لینک اشتراک کاربر.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-zap"/></svg></span>تست گروهی سرورها <span class="ln"></span></h2>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <button class="btn sm" id="btn-tg-testall"><svg class="icn"><use href="#i-zap"/></svg>تست ۸ پروکسی تصادفی</button>
            <span class="mut" id="tg-test-msg"></span>
          </div>
          <div style="margin-top:12px" id="tg-test-list"></div>
        </div>
      </div>
    </section>

    <!-- ===== تنظیمات (رمز + تم رنگی + پروکسی/آی‌پی) ===== -->
    <section class="sec" id="sec-settings">
      <div class="locknote">
        <svg class="icn"><use href="#i-shield"/></svg>
        <span>پارت‌های فنی پنل (پورت‌ها، کانال تلگرام و توکن اشتراک) <b>قفل</b> شده‌اند و فقط نمایش داده می‌شوند. موارد قابل تغییر: <b>رمز پنل</b>، <b>تم رنگی</b>، <b>پروکسی‌ها</b> و <b>آی‌پی‌های دلخواه</b>.</span>
      </div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(330px,1fr))">
        <div class="panel-card t3d" data-tilt id="theme-card">
          <h2><span class="hic"><svg class="icn"><use href="#i-pal"/></svg></span>تم رنگی <span class="ln"></span></h2>
          <div class="note" style="margin-bottom:12px">تم دلخواه را انتخاب کنید — بلافاصله روی پنل اعمال و برای همه‌ی بازدیدها (شامل صفحه اشتراک) ذخیره می‌شود.</div>
          <div class="themegrid" id="theme-grid"></div>
          <div class="err" id="theme-msg"></div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>تغییر رمز پنل <span class="ln"></span></h2>
          <label>رمز جدید (حداقل ۵ کاراکتر)</label>
          <div class="pwrap-lg" style="display:flex;gap:8px;align-items:stretch">
            <div style="position:relative;flex:1">
              <input id="set-newpass" type="password" placeholder="رمز جدید" style="padding-left:46px">
              <button class="eye" id="set-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button>
            </div>
            <button class="btn sm" id="btn-set-pass">ثبت رمز</button>
          </div>
          <div class="err" id="set-err"></div>
          <div class="note" style="margin-top:10px">پس از تغییر رمز، در ورود بعدی از رمز جدید استفاده کنید.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-globe"/></svg></span>پورت‌ها <span class="ln"></span><span class="lockchip">قفل</span></h2>
          <label>پورت‌های TLS</label><div class="pgrid" id="ro-tlsports" style="margin-bottom:11px"></div>
          <label>پورت‌های بدون TLS</label><div class="pgrid" id="ro-plainports"></div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-shield"/></svg></span>پروکسی‌ها و آی‌پی‌ها <span class="ln"></span></h2>
          <label>ProxyIP ها — برای بازکردن سایت‌هایی که پشت کلادفلرند</label>
          <div id="ed-proxyips" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-proxyip" placeholder="host یا host:port" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-proxyip">افزودن</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-proxyips">ذخیره پروکسی‌ها</button>
            <span class="mut" id="savep-msg"></span>
          </div>
          <div style="margin-top:16px;padding-top:13px;border-top:1px dashed var(--line)">
            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-zap"/></svg>مخزن آی‌پی‌های پرسرعت — <span id="rp-count">۱۰</span> آی‌پی آماده <span id="rp-cc" class="mut" style="margin-inline-start:6px">کشور خروجی غالب: هلند 🇳🇱</span></label>
            <div class="lg" style="margin-top:4px">هر آی‌پی با یک ضربه به پنل اضافه می‌شود؛ دکمه «تست» زمان اتصال واقعی را از سرور پنل اندازه می‌گیرد. سرورهای هلند با relay واقعی SNI تأیید شده‌اند (خروجی cf-ray=AMS) و روی اجرای تازه‌ی پنل، ۴ آی‌پی هلند + ۲ پشتیبان به‌صورت خودکار ثبت می‌شوند.</div>
            <div class="rpgrid" id="proxyrepo"></div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">
              <button class="btn ghost sm" id="btn-repo-testall"><svg class="icn"><use href="#i-zap"/></svg>تست همه</button>
              <button class="btn ghost sm" id="btn-repo-addall"><svg class="icn"><use href="#i-plus"/></svg>افزودن همه</button>
              <span class="mut" id="repo-msg"></span>
            </div>
          </div>
          <label style="margin-top:14px;display:block">آی‌پی‌های دلخواه — هر آی‌پی یک لینک اضافه در اشتراک می‌سازد</label>
          <div id="ed-addresses" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-address" placeholder="آی‌پی یا دامنه" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-address">افزودن</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-addresses">ذخیره آی‌پی‌ها</button>
            <span class="mut" id="savea-msg"></span>
          </div>
          <label style="margin-top:14px;display:block">تست اتصال</label>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="set-testip" placeholder="تست ProxyIP (host:port)" dir="ltr" style="max-width:210px">
            <button class="btn ghost sm" id="btn-test">تست اتصال</button>
            <span class="mut" id="test-result"></span>
          </div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>کانال تلگرام <span class="ln"></span><span class="lockchip">قفل</span></h2>
          <div class="tgcard" style="margin-top:4px">
            <span class="tgi"><svg class="icn"><use href="#i-send"/></svg></span>
            <div>
              <div style="font-weight:800;font-size:13.5px">کانال پشتیبانی MASTER YOUSEF</div>
              <a id="ro-telegram" href="${z}" target="_blank" dir="ltr" style="font-size:12px">${z}</a>
            </div>
          </div>
          <div class="note" style="margin-top:12px">این لینک در صفحه ورود، داشبورد و صفحه اشتراک نمایش داده می‌شود و از تنظیمات قابل تغییر نیست.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>اشتراک مدیر <span class="ln"></span></h2>
          <label>لینک اشتراک کل (همه کاربران)</label>
          <div class="linkbox"><code id="set-suburl"></code><span class="cp" id="cp-suball"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
          <div class="note" style="margin-top:11px">این لینک را فقط برای خودتان نگه دارید؛ شامل کانفیگ همه کاربران فعال است.</div>
        </div>
        <div class="panel-card t3d" data-tilt>
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>درباره پنل <span class="ln"></span></h2>
          <div class="sysrow"><span class="k">نام پنل</span><span class="v">MASTER YOUSEF</span></div>
          <div class="sysrow"><span class="k">نسخه</span><span class="v">${N}</span></div>
          <div class="sysrow"><span class="k">موتور</span><span class="v">VLESS over WebSocket</span></div>
          <div class="sysrow"><span class="k">اجرا روی</span><span class="v">Cloudflare Workers</span></div>
          <div class="sysrow"><span class="k">تعداد تم‌های رنگی</span><span class="v" id="ab-themes">۸</span></div>
          <div class="sysrow"><span class="k">سهمیه درخواست روزانه</span><span class="v">۱۰۰٬۰۰۰</span></div>
          <div class="sysrow"><span class="k">سهمیه حجم KV</span><span class="v">۱ گیگابایت</span></div>
          <div class="sysrow"><span class="k">درخواست‌های امروز</span><span class="v" id="ab-req">…</span></div>
          <div class="sysrow"><span class="k">دیتاسنتر</span><span class="v" id="ab-colo">—</span></div>
          <div class="sysrow"><span class="k">مسیرهای مستقیم IP</span><span class="v" id="ab-entries">—</span></div>
          <div class="sysrow"><span class="k">تأخیر پاسخ پنل</span><span class="v" id="ab-ping">—</span></div>
          <div class="lg">راهنمای کشور و پینگ: کلادفلر خودکار و نزدیک‌ترین دیتاسنتر را به شما اختصاص می‌دهد (بسته به اپراتور، معمولاً هنگ‌کنگ یا اروپا). روی Cloudflare Workers امکان ثابت‌کردن کشور دیتاسنتر (مثلاً هلند) وجود ندارد — این محدودیت خودِ کلادفلر است، نه پنل. پینگ نمایش‌داده‌شده «بهترین از ۳ اندازه‌گیری» است تا نوسان شبکه عددها را خراب نکند؛ کیفیت اتصال کاربرانتان به اپراتور و مسیر بین‌الملل آن‌ها بستگی دارد.</div>
        </div>
      </div>
    </section>
  </main>
</div>

<!-- ================= مودال لینک‌ها ================= -->
<div class="mask hide" id="m-links">
  <div class="modal">
    <h3>کانفیگ‌های <span id="ml-title" style="color:#7db4ff"></span></h3>
    <label>لینک اشتراک اختصاصی این کاربر (برای نرم‌افزارهای v2ray)</label>
    <div class="linkbox"><code id="ml-sub" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <label style="margin-top:6px">UUID کاربر</label>
    <div class="linkbox"><code id="ml-uuid" dir="ltr"></code><span class="cp" id="cp-uuid"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <div style="display:flex;gap:8px;margin:9px 0 13px;flex-wrap:wrap">
      <a class="btn ghost sm" id="ml-web" target="_blank"><svg class="icn"><use href="#i-out"/></svg>صفحه اشتراک</a>
      <button class="btn ghost sm" id="ml-copyall"><svg class="icn"><use href="#i-copy"/></svg>کپی همه لینک‌ها</button>
      <button class="btn ghost sm" id="ml-subqr"><svg class="icn"><use href="#i-qr"/></svg>QR اشتراک</button>
    </div>
    <div id="ml-list"></div>
    <div class="qrwrap hide" id="ml-qr"></div>
    <div class="mfoot"><button class="btn ghost" id="ml-close">بستن</button></div>
  </div>
</div>

<!-- ================= مودال ویرایش ================= -->
<div class="mask hide" id="m-edit">
  <div class="modal">
    <h3>ویرایش کاربر <span id="ed-name" style="color:#7db4ff"></span></h3>
    <div class="frow f2">
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-unlimited"> حجم نامحدود</label>
        <div style="display:flex;gap:8px"><input id="ed-quota" type="number" min="0" step="any" dir="ltr"><div class="pkfield" id="ed-unit" style="max-width:148px;flex-shrink:0"></div></div>
      </div>
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-noexpiry"> بدون انقضا</label>
        <div style="display:flex;gap:8px">
          <input id="ed-days" type="number" min="0" placeholder="روز" dir="ltr">
          <input id="ed-hours" type="number" min="0" placeholder="ساعت" dir="ltr">
          <input id="ed-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">
        </div>
      </div>
    </div>
    <div class="frow f2">
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-nospeed"> سرعت نامحدود</label>
        <input id="ed-speed" type="number" min="0" step="any" placeholder="مگابیت بر ثانیه" dir="ltr">
      </div>
      <div>
        <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-enabled"> کاربر فعال باشد</label>
        <label>حداکثر اتصال همزمان (تعداد افراد)</label>
        <input id="ed-maxconn" type="number" min="1" max="50" value="10" dir="ltr" style="max-width:120px">
        <label class="chk" style="margin-top:7px"><input type="checkbox" id="ed-allports"> همه پورت‌ها</label>
      </div>
    </div>
    <div><label>پورت‌های مجاز</label><div class="pgrid" id="ed-ports"></div></div>
    <div style="margin-top:13px"><label>یادداشت</label><input id="ed-note"></div>
    <div class="frow f2" style="margin-top:13px">
      <div><label>سیم‌کارت / اپراتور</label><div class="pkfield" id="ed-op"></div></div>
      <div><label>اثر انگشت TLS (فینگرپرینت)</label><div class="pkfield" id="ed-fp"></div></div>
    </div>
    <div class="err" id="ed-err"></div>
    <div class="mfoot"><button class="btn" id="btn-ed-save"><svg class="icn"><use href="#i-check"/></svg>ذخیره تغییرات</button><button class="btn ghost" id="ed-close">انصراف</button></div>
  </div>
</div>

<!-- ================= مودال تأیید ================= -->
<div class="mask hide" id="m-confirm">
  <div class="modal" style="width:430px">
    <h3>تأیید عملیات</h3>
    <div class="note" id="mc-text"></div>
    <div class="mfoot"><button class="btn danger" id="mc-yes">بله، انجام بده</button><button class="btn ghost" id="mc-no">انصراف</button></div>
  </div>
</div>

<!-- ================= انتخابگر سفارشی (شیت) ================= -->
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
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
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

      var white = Array(cellSize+1).join('██');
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
        case '\$' : return 37;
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
        } else if (c.match(/^\\s\$/) ) {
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
</script>
<script>(function () {
  var S = { session: null, users: [], tlsPorts: [], plainPorts: [], editName: null, confirmCb: null, filter: '', ops: {}, fps: {}, host: '' };

  /* ---------- تم رنگی (۷ تم — اعمال فوری + ذخیره در سرور) ---------- */
  var THEMES = [
    { id: 'gold', fa: 'طلایی سلطنتی', c1: '#d4af37', c2: '#b11226' },
    { id: 'crimson', fa: 'قرمز خونین', c1: '#e0314b', c2: '#d4af37' },
    { id: 'onyx', fa: 'اونیکس نقره‌ای', c1: '#cfd4dc', c2: '#b11226' },
    { id: 'emerald', fa: 'زمرد سلطنتی', c1: '#2ecc8f', c2: '#d4af37' },
    { id: 'rosegold', fa: 'رزگلد', c1: '#e8a598', c2: '#b11226' },
    { id: 'bronze', fa: 'برنز آتشین', c1: '#e0833a', c2: '#b11226' }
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
    var st = \$('si-theme');
    if (st) st.textContent = themeFa(id);
    syncThemeChips();
    if (save) api('POST', '/api/settings', { theme: id }, function (j, s2) { if (s2 !== 200 && j && j.error) toast(j.error); });
  }
  function buildThemeGrid() {
    var g = \$('theme-grid'); if (!g || g.childElementCount) return;
    THEMES.forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'tsw'; d.setAttribute('data-t', t.id);
      d.innerHTML = '<div class="sw" style="background:linear-gradient(135deg,' + t.c1 + ',' + t.c2 + ')"></div><div class="sn1">' + t.fa + '</div>';
      var chip = document.createElement('span'); chip.className = 'stchip hide'; chip.textContent = 'فعال'; d.appendChild(chip);
      d.onclick = function () { applyTheme(t.id, true); toast('تم «' + t.fa + '» اعمال شد'); };
      g.appendChild(d);
    });
    syncThemeChips();
  }
  (function () { var t = 'gold'; try { t = localStorage.getItem('sukot-theme') || 'gold'; } catch (e) {} applyTheme(t, false); })();

  function \$(id) { return document.getElementById(id); }
  function show(v) { ['view-login', 'view-setup', 'view-app'].forEach(function (x) { \$(x).classList.add('hide'); }); \$(v).classList.remove('hide'); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ic(n) { return '<svg class="icn" aria-hidden="true"><use href="#i-' + n + '"></use></svg>'; }
  function faN(n) { try { return (+n || 0).toLocaleString('fa-IR'); } catch (e) { return String(n); } }
  var tT;
  function toast(m) { var t = \$('toast'); t.textContent = m; t.classList.remove('hide'); clearTimeout(tT); tT = setTimeout(function () { t.classList.add('hide'); }, 2600); }
  function copy(txt, msg) {
    var fb = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(msg || 'کپی شد'); }, function () { fb(); toast(msg || 'کپی شد'); });
    else { fb(); toast(msg || 'کپی شد'); }
  }
  function api(m, p, body, cb) {
    fetch(p, { method: m, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : null })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: {} }; }); })
      .then(function (o) { if (o.s === 401 && p !== '/api/login') { show('view-login'); return; } cb(o.j, o.s); })
      .catch(function () { toast('خطای شبکه'); });
  }

  /* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */
  var PK_OPS = {
    mci: { fa: 'همراه اول', ic: 'sim', sub: 'MCI — خط اپراتور اول' },
    irancell: { fa: 'ایرانسل', ic: 'sim', sub: 'Irancell — خط اپراتور دوم' },
    rightel: { fa: 'رایتل', ic: 'sim', sub: 'Rightel — خط مخصوص رایتل' },
    mkb: { fa: 'مخابرات', ic: 'server', sub: 'TIC — خط ثابت مخابرات' },
    fiber: { fa: 'فیبر نوری', ic: 'zap', sub: 'FTTH — اینترنت پرسرعت فیبر' },
    modem: { fa: 'مودم TD-LTE', ic: 'wifi', sub: 'اینترنت بی‌سیم ثابت' }
  };
  var PK_FPS = {
    chrome: { fa: 'کروم (Chrome)', ic: 'globe', sub: 'پیشنهاد پنل — سازگار با همه سرویس‌ها' },
    firefox: { fa: 'فایرفاکس (Firefox)', ic: 'globe', sub: 'مخصوص مرورگر فایرفاکس' },
    safari: { fa: 'سافاری (Safari)', ic: 'globe', sub: 'مرورگر اپل' },
    ios: { fa: 'آیفون (iOS)', ic: 'user', sub: 'مناسب کلاینت‌های آیفون (Streisand، V2Box)' },
    android: { fa: 'اندروید (Android)', ic: 'user', sub: 'مناسب v2rayNG و hiddify اندروید' },
    edge: { fa: 'اج (Edge)', ic: 'globe', sub: 'مرورگر مایکروسافت اج' },
    random: { fa: 'تصادفی (Random)', ic: 'refresh', sub: 'هر بار یک اثر انگشت متفاوت' }
  };
  function pkDef(kind) {
    if (kind === 'op') {
      var items = [{ v: '', fa: 'پیش‌فرض — بدون اپراتور خاص', sub: 'برای همه سیم‌کارت‌ها و خطوط', ic: 'globe' }];
      var src = S.ops && Object.keys(S.ops).length ? S.ops : PK_OPS;
      Object.keys(src).forEach(function (k) { items.push({ v: k, fa: (src[k] || {}).fa || k, sub: (PK_OPS[k] || {}).sub || ('خط مخصوص ' + ((src[k] || {}).fa || k)), ic: (PK_OPS[k] || {}).ic || 'sim' }); });
      return { title: 'انتخاب سیم‌کارت / اپراتور', items: items };
    }
    if (kind === 'fp') {
      var src2 = S.fps && Object.keys(S.fps).length ? S.fps : PK_FPS;
      var items2 = [];
      Object.keys(src2).forEach(function (k) { items2.push({ v: k, fa: (src2[k] || {}).fa || k, sub: (PK_FPS[k] || {}).sub || '', ic: (PK_FPS[k] || {}).ic || 'fp' }); });
      return { title: 'انتخاب اثر انگشت TLS', items: items2 };
    }
    return { title: 'انتخاب واحد حجم', items: [
      { v: '1073741824', fa: 'گیگابایت (GB)', sub: 'مناسب حجم‌های ماهانه — پیشنهاد پنل', ic: 'unit' },
      { v: '1048576', fa: 'مگابایت (MB)', sub: 'برای حجم‌های کوچک تست', ic: 'unit' },
      { v: '1099511627776', fa: 'ترابایت (TB)', sub: 'برای حجم‌های خیلی بزرگ', ic: 'unit' }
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
    else { lbl.textContent = el._ph || '—'; lbl.classList.add('ph'); }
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
    var m = \$('pks-mask'); if (m) m.classList.remove('show');
    if (PK_CUR) PK_CUR.classList.remove('open');
    PK_CUR = null;
  }
  function pkOpen(el) {
    var d = pkDef(el._kind);
    PK_CUR = el;
    var box = \$('pks-box'); if (!box) return;
    var h = '<div class="pks-grip"></div><div class="pks-hd"><b>' + esc(d.title) + '</b><span class="sp"></span><span class="pkx" id="pks-x">' + ic('x') + '</span></div>';
    d.items.forEach(function (it) {
      var sel = it.v === (el.value || '');
      h += '<div class="pkopt' + (sel ? ' sel' : '') + '" data-v="' + esc(String(it.v)) + '"><span class="pkic">' + ic(it.ic || 'sim') + '</span><span class="pkt"><b>' + esc(it.fa) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') + '</span>' + (sel ? '<span class="pkck">' + ic('check') + '</span>' : '') + '</div>';
    });
    box.innerHTML = h;
    \$('pks-mask').classList.add('show');
    el.classList.add('open');
    box.querySelectorAll('.pkopt').forEach(function (o) {
      o.addEventListener('click', function () {
        var v = o.getAttribute('data-v');
        pkSet(el, v);
        pkClose();
        if (el._onChange) el._onChange(v);
      });
    });
    var x = \$('pks-x'); if (x) x.onclick = pkClose;
  }
  function pkInit(el, kind, ph, onChange) {
    if (!el) return;
    el._kind = kind; el._ph = ph || '—'; el._onChange = onChange || null; el._items = [];
    el.innerHTML = '<span class="pkic">' + ic('sim') + '</span><span class="pklbl ph">' + esc(el._ph) + '</span><span class="pkchev">' + ic('chev') + '</span>';
    el.addEventListener('click', function () { pkOpen(el); });
  }
  \$('pks-mask').addEventListener('click', function (e) { if (e.target === this) pkClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pkClose(); });

  /* ---------- مخزن آی‌پی‌های پرسرعت (کشور خروجی: هلند 🇳🇱) ----------
   * سرورهای هلند با relay واقعی SNI تأیید شده‌اند (cf-ray=AMS)؛
   * سرورهای SoftEther ژاپن حذف شدند چون relay نیستند و در مسابقه اتصال ترافیک را خراب می‌کنند */
  var IPREPO = [
    { h: 'proxyip.nl.cmliussss.net', fa: 'هلند — مخزن چرخشی (۲۵ سرور NL)' },
    { h: '178.62.206.22', fa: 'هلند — DigitalOcean آمستردام' },
    { h: '46.30.41.73', fa: 'هلند — Iron Hosting' },
    { h: '185.130.224.105', fa: 'هلند — Hostkey' },
    { h: '147.45.117.151', fa: 'هلند — مخزن NL' },
    { h: '147.90.11.46', fa: 'هلند — مخزن NL' },
    { h: 'proxyip.cmliussss.net', fa: 'پروژه CM — جهانی (پشتیبان)' },
    { h: 'proxyip.sg.cmliussss.net', fa: 'پروژه CM — سنگاپور' },
    { h: 'proxyip.jp.cmliussss.net', fa: 'پروژه CM — ژاپن' },
    { h: 'proxyip.fxxk.dedyn.io', fa: 'پروژه CM — جهانی' }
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
      else { var m = \$('repo-msg'); if (m) m.textContent = (j && j.error) || 'خطا در ذخیره'; toast((j && j.error) || 'خطا در ذخیره پروکسی‌ها'); }
    });
  }
  function renderRepo() {
    var g = \$('proxyrepo'); if (!g) return;
    var cur = curProxyList();
    var cnt = \$('rp-count'); if (cnt) cnt.textContent = faN(IPREPO.length);
    /* چیپ کشور خروجی غالب: هلند 🇳🇱 */
    var ccEl = \$('rp-cc');
    if (ccEl) {
      var nlCount = cur.filter(function (h) { return GEO[h] && GEO[h].cc === 'NL'; }).length;
      var firstG = cur.length && GEO[cur[0]] ? GEO[cur[0]] : null;
      ccEl.innerHTML = firstG && firstG.cc ? ('کشور خروجی غالب: <b dir="ltr">' + (firstG.flag || '') + ' ' + esc(firstG.fa || firstG.cc) + '</b>' + (nlCount ? ' — ' + faN(nlCount) + ' سرور هلند فعال' : '')) : 'کشور خروجی غالب: هلند 🇳🇱';
    }
    g.innerHTML = '';
    IPREPO.forEach(function (r) {
      var inList = cur.indexOf(r.h) > -1;
      var geo = GEO[r.h] || null;
      var d = document.createElement('div');
      d.className = 'rpit' + (inList ? ' in' : '');
      d.innerHTML = '<span class="rpi">' + ic('shield') + '</span><span class="rpt"><b>' + (geo && geo.flag ? '<i class="rpfl" title="' + esc(geo.fa || geo.cc) + '">' + geo.flag + '</i> ' : '') + esc(r.h) + '</b><span>' + (geo && geo.fa && geo.cc ? esc(geo.fa) + ' — ' : '') + esc(r.fa) + '</span></span>';
      var b = document.createElement('button'); b.className = 'rpa'; b.type = 'button';
      if (inList) { b.textContent = 'در پنل ✓'; }
      else {
        b.textContent = '+ افزودن';
        b.onclick = function () { var list = curProxyList().slice(); list.push(r.h); b.textContent = '…'; saveProxyList(list, 'آی‌پی به پروکسی‌ها اضافه و ذخیره شد'); };
      }
      d.appendChild(b);
      g.appendChild(d);
    });
  }
  /* ---------- جغرافیای ProxyIPها از سرور (فلگ + کشور) ---------- */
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
    if (!ts) return '—';
    try { return new Date(ts).toLocaleDateString('fa-IR') + ' ' + new Date(ts).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ts).toISOString().slice(0, 16).replace('T', ' '); }
  }
  function fmtLeft(ts) {
    if (!ts) return '∞';
    var ms = ts - Date.now();
    if (ms <= 0) return 'منقضی شده';
    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    var out = [];
    if (d) out.push(d + ' روز');
    if (h) out.push(h + ' ساعت');
    if (mm && !d) out.push(mm + ' دقیقه');
    return out.length ? out.join(' و ') + ' مانده' : 'کمتر از یک دقیقه';
  }

  /* ---------- پس‌زمینه ورود: ستاره‌ها + افکت سه‌بعدی ---------- */
  function initFx() {
    var st = \$('stars');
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
      var card = \$(id); if (!card) return;
      var scene = card.parentElement;
      scene.addEventListener('mousemove', function (e) {
        var r = scene.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'rotateY(' + (x * 13) + 'deg) rotateX(' + (-y * 13) + 'deg)';
      });
      scene.addEventListener('mouseleave', function () { card.style.transform = 'rotateY(0) rotateX(0)'; });
    });
  }

  /* ---------- افکت سه‌بعدی کارت‌های داشبورد ---------- */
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

  /* ---------- ساعت زنده سرور ---------- */
  function tickClock() {
    var s;
    try { s = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    catch (e) { s = new Date().toTimeString().slice(0, 8); }
    var a = \$('dash-clock'), b = \$('si-time'), c = \$('login-clock');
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

  /* ---------- پینگ زنده پنل (RTT واقعی شبکه با Performance Timing + کد کولو) ----------
   * قبلاً کل طول fetch (شامل DNS/TLS سرد و هندلر) اندازه گرفته می‌شد؛ حالا
   * responseStart-requestStart فقط RTT واقعی شبکه را می‌دهد — عدد پایین‌تر و صادقانه‌تر */
  function pingOnce() {
    return new Promise(function (resolve) {
      var t0 = performance.now();
      fetch('/health?_p=' + Date.now() + Math.random().toString(36).slice(2, 6), { cache: 'no-store' }).then(function (r) {
        return r.json().then(function (j) { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: j && j.colo || '' }); }, function () { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: '' }); });
      }).catch(function () { resolve({ ms: -1, colo: '' }); });
    });
  }
  function pingPanel() {
    /* سه اندازه‌گیری پشت‌سرهم؛ کمترین = پینگ واقعی شبکه بدون نوسان */
    Promise.all([pingOnce(), pingOnce(), pingOnce()]).then(function (rs) {
      var ok = rs.filter(function (x) { return x.ms > 0; });
      if (!ok.length) { ['si-ping', 'ab-ping'].forEach(function (id) { var el = \$(id); if (el) el.innerHTML = '<span class="stt off">ناموفق</span>'; }); return; }
      var ms = Math.min.apply(null, ok.map(function (x) { return x.ms; }));
      var colo = '';
      ok.forEach(function (x) { if (x.colo) colo = x.colo; });
      try {
        /* RTT واقعی از PerformanceResourceTiming — فقط اندازه‌گیری‌های تازه (۶۰s اخیر) */
        var now = performance.now();
        var rtts = performance.getEntriesByType('resource').filter(function (e) { return e.name.indexOf('/health?_p=') > -1 && e.requestStart > 0 && e.responseStart > e.requestStart && now - e.startTime < 65000; }).map(function (e) { return Math.round(e.responseStart - e.requestStart); });
        if (rtts.length) ms = Math.min(ms, Math.min.apply(null, rtts));
      } catch (e) {}
      var cls = ms < 150 ? 'on' : (ms < 350 ? 'exp' : 'off');
      var q = cls === 'on' ? 'عالی' : (cls === 'exp' ? 'متوسط' : 'دور');
      var txt = faN(ms) + ' میلی‌ثانیه — بهترین از ۳ (' + q + ')' + (colo ? ' · کولو ' + colo : '');
      ['si-ping', 'ab-ping'].forEach(function (id) { var el = \$(id); if (el) el.innerHTML = '<span class="stt ' + cls + '">' + txt + '</span>'; });
    });
  }
  setInterval(pingPanel, 60000);

  /* ---------- سهمیه‌های کلادفلر (درخواست‌ها + حجم KV + عملیات) ----------
   * سه رنگ: زیر ۶۰٪ سبز (آزاد) — ۶۰ تا ۸۵٪ زرد (مصرف متوسط) — بالای ۸۵٪ قرمز (کم مانده) */
  function qCls(p) { return p >= 85 ? 'bad' : (p >= 60 ? 'warn' : 'ok'); }
  function qTxt(c) { return c === 'bad' ? 'کم مانده' : (c === 'warn' ? 'مصرف متوسط' : 'آزاد'); }
  var _qTimer = null, _qEnd = 0;
  function setBar(p, used, lim, fmt, force) {
    var pct = lim > 0 ? Math.min(100, Math.round((used || 0) * 100 / lim)) : 0;
    var c = qCls(pct);
    if (force) { if (force.cls) c = force.cls; if (typeof force.pct === 'number') pct = force.pct; }
    var bar = \$('qb-' + p);
    if (bar) { bar.className = c; bar.style.width = (pct > 0 ? Math.max(2.5, pct) : 0) + '%'; }
    var v = \$('qv-' + p);
    if (v) v.textContent = fmt(used || 0) + ' / ' + fmt(lim);
    var st = \$('qs-' + p);
    if (st) { st.className = 'qst ' + c; st.textContent = (force && force.txt) || qTxt(c); }
    var pc = \$('qp-' + p);
    if (pc) { pc.className = 'qpct ' + c; pc.textContent = faN(pct) + '٪'; }
    return pct;
  }
  function renderQuota(j) {
    if (!j || typeof j !== 'object') return;
    var dead = !!j.kvWriteDead;
    setBar('req', j.requests && j.requests.used, (j.requests && j.requests.limit) || 100000, faN);
    setBar('kv', j.kv && j.kv.bytes, (j.kv && j.kv.limit) || 1073741824, fmtB);
    setBar('wr', j.ops && j.ops.writes, (j.ops && j.ops.writeLimit) || 1000, faN, dead ? { cls: 'bad', pct: 100, txt: 'تمام شده' } : null);
    setBar('rd', j.ops && j.ops.reads, (j.ops && j.ops.readLimit) || 100000, faN);
    /* منبع داده: شمارش دقیق کلادفلر یا برآورد پنل */
    var scchip = \$('q-srcchip');
    if (scchip) scchip.textContent = j.source === 'cloudflare' ? 'داده دقیق کلادفلر' : 'برآورد پنل';
    var srcnote = \$('q-srcnote');
    if (srcnote) srcnote.textContent = j.source === 'cloudflare' ? 'شمارش دقیق از GraphQL کلادفلر — کل اکانت، همه‌ی ورکرها' : 'شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند';
    /* هشدار تمام‌شدن واقعی سهمیه نوشتن KV */
    var bn = \$('q-banner');
    if (bn) {
      if (dead) {
        var wrU = (j.ops && j.ops.writes) || 0, wrL = (j.ops && j.ops.writeLimit) || 1000;
        bn.innerHTML = ic('zap') + '<span>سهمیه نوشتن KV امروز <b>واقعاً تمام شده</b> — <b>' + faN(wrU) + ' از ' + faN(wrL) + '</b> (شمارش دقیق کلادفلر). تا بازنشانی <b class="qb-cd">--:--:--</b> ذخیره تنظیمات / ساخت و ویرایش کاربر کار نمی‌کند؛ خواندن، اشتراک و تانل کاملاً سالم‌اند. ریست: ۰۰:۰۰ UTC (۰۳:۳۰ بامداد تهران).</span>';
        bn.style.display = 'flex';
      } else { bn.style.display = 'none'; bn.innerHTML = ''; }
    }
    var swr = \$('si-wr');
    if (swr) {
      var wu = (j.ops && j.ops.writes) || 0, wl = (j.ops && j.ops.writeLimit) || 1000;
      var wp = Math.round(wu * 100 / wl);
      swr.innerHTML = '<span class="stt ' + (dead ? 'bad' : qCls(wp)) + '">' + (dead ? 'تمام شده — ' : '') + faN(wu) + ' از ' + faN(wl) + '</span>';
    }
    /* سطرهای وضعیت سیستم */
    var rq = j.requests || {};
    var p1 = rq.limit ? Math.round((rq.used || 0) * 100 / rq.limit) : 0;
    var sr = \$('si-req');
    if (sr) sr.innerHTML = '<span class="stt ' + qCls(p1) + '">' + faN(rq.used || 0) + ' از ' + faN(rq.limit || 0) + '</span>';
    var kv = j.kv || {};
    var p2 = kv.limit ? Math.round((kv.bytes || 0) * 100 / kv.limit) : 0;
    var sz = \$('si-kvsz');
    if (sz) sz.innerHTML = '<span class="stt ' + qCls(p2) + '">' + fmtB(kv.bytes || 0) + ' — ' + faN(kv.keys || 0) + ' کلید</span>';
    var hr = \$('hero-req');
    if (hr) hr.innerHTML = ic('gauge') + faN((j.requests && j.requests.used) || 0) + ' درخواست امروز';
    var ab = \$('ab-req'); if (ab) ab.textContent = faN((j.requests && j.requests.used) || 0);
    /* روند ۷ روز اخیر */
    var hb = \$('q-hist');
    if (hb) {
      var h = (j.history || []).slice(-7);
      var mx = 1;
      h.forEach(function (d) { mx = Math.max(mx, d.req || 0); });
      while (h.length < 7) h.unshift(null);
      hb.innerHTML = h.map(function (d, i) {
        if (!d) return '<div class="hb"><i style="height:3px;opacity:.22"></i><span>—</span></div>';
        var pct = d.req ? Math.max(8, Math.round((d.req || 0) / mx * 100)) : 3;
        var today = i === h.length - 1;
        var lbl = today ? 'امروز' : String(d.d || '').slice(5).replace('-', '/');
        return '<div class="hb' + (today ? ' today' : '') + '" title="' + faN(d.req || 0) + ' درخواست"><i style="height:' + pct + '%"></i><span>' + lbl + '</span></div>';
      }).join('');
    }
    var qs = \$('q-scan');
    if (qs) qs.innerHTML = kv.scanAt ? ('آخرین اسکن حجم KV: <b>' + fmtDate(kv.scanAt) + '</b>') : 'اسکن حجم KV در اولین بازدید انجام می‌شود';
    /* شمارش معکوس بازنشانی (۰۰:۰۰ UTC) */
    _qEnd = Date.now() + (j.resetInMs || 0);
    if (_qTimer) { clearInterval(_qTimer); _qTimer = null; }
    function tickQ() {
      var ms = Math.max(0, _qEnd - Date.now());
      var s = Math.floor(ms / 1000), h2 = Math.floor(s / 3600), m2 = Math.floor((s % 3600) / 60), s2 = s % 60;
      function pp(n) { return (n < 10 ? '0' : '') + n; }
      var txt = pp(h2) + ':' + pp(m2) + ':' + pp(s2);
      var a = \$('q-reset-in'), b = \$('si-reset'), c2 = document.querySelector('#q-banner .qb-cd');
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

  /* ---------- شمارنده متحرک ---------- */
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

  /* ---------- ناوبری ---------- */
  var TITLES = { dash: 'داشبورد', users: 'کاربران', add: 'ساخت کاربر', traffic: 'آپلود / دانلود', settings: 'تنظیمات' };
  function go(sec) {
    document.querySelectorAll('.nav button').forEach(function (b) { b.classList.toggle('act', b.getAttribute('data-sec') === sec); });
    document.querySelectorAll('section.sec').forEach(function (s) { s.classList.remove('act'); });
    \$('sec-' + sec).classList.add('act');
    \$('page-title').textContent = TITLES[sec] || '';
    if (sec === 'settings') fillSettings();
    if (sec === 'dash') { initTilt(); if (S.session) loadStats(); }
  }
  document.querySelectorAll('.nav button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-sec')); if (b.getAttribute('data-sec') === 'tg') loadBot(); }; });

  /* ---------- ورود / راه‌اندازی ---------- */
  function boot() {
    api('GET', '/api/session', null, function (j) {
      if (j.setup) { show('view-setup'); return; }
      if (j.authed) { S.session = j; renderApp(j); show('view-app'); loadCachedUsers(); loadUsers(); }
      else { var lc = \$('login-colo'); if (lc && j.colo) lc.textContent = ' • ' + j.colo; show('view-login'); }
    });
  }
  \$('btn-login').onclick = function () {
    \$('login-err').textContent = '';
    var btn = this;
    if (btn.disabled) return;
    btn.disabled = true;
    var orig = btn.innerHTML;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + 'در حال ورود…';
    api('POST', '/api/login', { pass: \$('login-pass').value }, function (j, s) {
      btn.disabled = false; btn.innerHTML = orig;
      if (s === 200) { \$('login-pass').value = ''; boot(); } else {
        \$('login-err').textContent = j.error || 'رمز اشتباه است';
        var lc = \$('login-card');
        lc.classList.remove('shake'); void lc.offsetWidth; lc.classList.add('shake');
      }
    });
  };
  \$('btn-setup').onclick = function () {
    \$('setup-err').textContent = '';
    var p = \$('setup-pass').value;
    if (!p || p.length < 5) { \$('setup-err').textContent = 'رمز حداقل ۵ کاراکتر باشد'; return; }
    if (p !== \$('setup-pass2').value) { \$('setup-err').textContent = 'تکرار رمز مطابقت ندارد'; return; }
    api('POST', '/api/setup', { pass: p }, function (j, s) { if (s === 200) { \$('setup-pass').value = ''; \$('setup-pass2').value = ''; boot(); } else \$('setup-err').textContent = j.error || 'خطا'; });
  };
  \$('btn-logout').onclick = function () { api('POST', '/api/logout', null, function () { location.reload(); }); };
  \$('login-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') \$('btn-login').click(); });
  \$('setup-pass2').addEventListener('keydown', function (e) { if (e.key === 'Enter') \$('btn-setup').click(); });

  /* ---------- نمایش/مخفی کردن رمز ---------- */
  function bindEye(btnId, inpId) {
    var b = \$(btnId); if (!b) return;
    b.onclick = function () {
      var i = \$(inpId), on = i.type === 'password';
      i.type = on ? 'text' : 'password';
      b.innerHTML = ic(on ? 'eyeoff' : 'eye');
      b.title = on ? 'مخفی کردن رمز' : 'نمایش رمز';
    };
  }
  bindEye('login-eye', 'login-pass');
  bindEye('set-eye', 'set-newpass');

  /* ---------- کشور/شهر دیتاسنتر‌های کلادفلر (نمایش فارسی) ---------- */
  var COLO_FA = {
    HKG: 'هنگ‌کنگ — چین', NRT: 'توکیو — ژاپن', KIX: 'اوساکا — ژاپن', SIN: 'سنگاپور', ICN: 'سئول — کره جنوبی',
    FRA: 'فرانکفورت — آلمان', AMS: 'آمستردام — هلند', LHR: 'لندن — انگلیس', CDG: 'پاریس — فرانسه',
    MXP: 'میلان — ایتالیا', MRS: 'مارسی — فرانسه', VIE: 'وین — اتریش', ZRH: 'زوریخ — سوئیس', MAD: 'مادرید — اسپانیا',
    WAW: 'ورشو — لهستان', BUC: 'بخارست — رومانی', OTP: 'بخارست — رومانی', ARN: 'استکهلم — سوئد', CPH: 'کپنهاگ — دانمارک',
    IST: 'استانبول — ترکیه', DXB: 'دبی — امارات', DOH: 'دوحه — قطر', BAH: 'بحرین', RUH: 'ریاض — عربستان',
    BOM: 'بمبئی — هند', DEL: 'دهلی — هند', MAA: 'چنای — هند', CGP: 'چیتاگونگ — بنگلادش',
    KHI: 'کراچی — پاکستان', ISB: 'اسلام‌آباد — پاکستان', LHE: 'لاهور — پاکستان',
    IAD: 'واشنگتن — آمریکا', MIA: 'میامی — آمریکا', LAX: 'لس‌آنجلس — آمریکا', ORD: 'شیکاگو — آمریکا', ATL: 'آتلانتا — آمریکا',
    YYZ: 'تورنتو — کانادا', GRU: 'سائوپائولو — برزیل', JNB: 'ژوهانسبورگ — آفریقای جنوبی', SYD: 'سیدنی — استرالیا'
  };
  function coloFa(code) { return COLO_FA[String(code || '').toUpperCase()] || ''; }

  function renderApp(j) {
    \$('kvchip').innerHTML = '<span class="dot"></span>' + (j.kvBound ? 'KV متصل' : 'KV غیرفعال');
    \$('kvchip').className = 'chip ' + (j.kvBound ? 'on' : 'off');
    \$('no-kv').classList.toggle('hide', !!j.kvBound);
    var tg = (j.settings && j.settings.telegram) || j.telegram || '#';
    \$('dash-telegram').textContent = tg;
    \$('dash-telegram').href = tg;
    \$('side-telegram').href = tg;
    \$('ro-telegram').href = tg;
    \$('ro-telegram').textContent = tg;
    /* دیتاسنتر کلادفلر + پینگ زنده */
    var colo = j.colo || '—';
    var coloTxt = colo !== '—' ? (colo + (coloFa(colo) ? ' — ' + coloFa(colo) : '')) : '—';
    var hc = \$('hero-colo'); if (hc) { var hsp = hc.querySelector('span[dir=ltr]'); if (hsp) hsp.textContent = coloTxt; }
    var ab = \$('ab-colo'); if (ab) ab.textContent = coloTxt;
    var ae = \$('ab-entries'); if (ae) ae.textContent = j.entryIps ? faN(j.entryIps) + ' مسیر مستقیم IP در اشتراک' : '—';
    /* تم سرور + جزئیات سیستم */
    if (j.settings && j.settings.theme) applyTheme(j.settings.theme, false);
    var sv = \$('si-ver'); if (sv) sv.textContent = j.version || '';
    var sa = \$('si-addrs');
    if (sa) sa.textContent = faN(((j.settings && j.settings.addresses) || []).length) + ' آیتم';
    pingPanel();
    loadCachedStats();
    loadStats();
  }

  /* ---------- شبکه پورت‌ها (فرم‌ها) ---------- */
  function portsGrid(cid, selected, allId) {
    var box = \$(cid); box.innerHTML = '';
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
      if (allId) \$(allId).checked = !any;
    };
    box.addEventListener('change', sync);
    sync();
  }
  function portsFrom(cid, allId) {
    if (\$(allId).checked) return [];
    var out = [];
    \$(cid).querySelectorAll('input').forEach(function (i) { if (i.checked) out.push(+i.value); });
    return out;
  }

  /* ---------- بارگذاری کاربران (کش محلی برای سرعت + به‌روزرسانی پس‌زمینه) ---------- */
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
  /* ---------- اثر انگشت TLS و اپراتور: پرکردن انتخابگرها ---------- */
  function faFp(id) { return (S.fps[id] || PK_FPS[id] || {}).fa || id || 'chrome'; }
  function faOp(id) { return (S.ops[id] || PK_OPS[id] || {}).fa || ''; }
  function fillFpSelects() {
    ['nu-fp', 'ed-fp'].forEach(function (id) {
      var el = \$(id); if (!el) return;
      var cur = el.value || 'chrome';
      var def = pkDef('fp');
      var ok = false;
      def.items.forEach(function (it) { if (it.v === cur) ok = true; });
      pkFill(el, 'fp', ok ? cur : 'chrome');
    });
    ['nu-op', 'ed-op'].forEach(function (id) {
      var el = \$(id); if (!el) return;
      pkFill(el, 'op', el.value || '');
    });
  }
  /* ---------- رینگ مصرف کل ---------- */
  function renderRing(t) {
    var c = \$('ring-fg'), p = \$('ring-pct');
    if (!c || !p) return;
    var tot = (t.up || 0) + (t.down || 0);
    var q = t.quotaSum || 0;
    var pct = q > 0 ? Math.min(100, Math.round(tot * 100 / q)) : 0;
    c.setAttribute('stroke-dashoffset', String(232.5 - 232.5 * pct / 100));
    p.textContent = q > 0 ? faN(pct) + '٪' : '∞';
  }
  /* ---------- کاربران تازه ---------- */
  function renderRecent() {
    var box = \$('dash-recent'); if (!box) return;
    var arr = S.users.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 4);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">هنوز کاربری ساخته نشده است — از بخش «ساخت کاربر» شروع کنید</div>'; return; }
    box.innerHTML = arr.map(function (u) {
      var stt = statusOf(u);
      var opFa = (S.ops[u.operator] || {}).fa || '';
      return '<div class="rct"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><span class="rn">' + esc(u.name) + '</span>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="rv"><span class="stt ' + stt[0] + '">' + stt[1] + '</span>' + fmtB(u.total) + '</span></div>';
    }).join('');
  }
  function renderStats(t) {
    animNum(\$('st-users'), t.count || 0);
    animNum(\$('st-active'), t.active || 0);
    \$('st-up').textContent = fmtB(t.up);
    \$('st-down').textContent = fmtB(t.down);
    var tot = (t.up || 0) + (t.down || 0);
    \$('st-total').textContent = fmtB(tot);
    \$('st-quota').textContent = t.quotaSum ? fmtB(t.quotaSum) : '∞';
    \$('st-off-sub').textContent = 'غیرفعال: ' + faN(t.disabled || 0) + ' — منقضی: ' + faN(t.expired || 0);
    \$('st-usage-sub').textContent = t.quotaSum ? ('مصرف از سهمیه: ' + faN(Math.min(100, Math.round(tot * 100 / t.quotaSum))) + '٪') : 'آپلود + دانلود';
    \$('st-quota-sub').textContent = 'مصرف‌شده کل: ' + fmtB(tot);
    var c = \$('nav-users-count'); c.textContent = faN(t.count || 0); c.classList.remove('hide');
    var hu = \$('hero-users');
    if (hu) hu.innerHTML = ic('users') + faN(t.count || 0) + ' کاربر — ' + faN(t.active || 0) + ' فعال';
    renderRing(t);
    renderTop();
    renderSys(t);
    renderRecent();
  }
  function renderTop() {
    var box = \$('dash-top');
    var arr = S.users.slice().sort(function (a, b) { return (b.total || 0) - (a.total || 0); }).slice(0, 5);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">هنوز داده‌ای ثبت نشده است</div>'; return; }
    var mx = Math.max.apply(null, arr.map(function (u) { return u.total || 0; })) || 1;
    box.innerHTML = arr.map(function (u, i) {
      var w = Math.max(3, Math.round((u.total || 0) / mx * 100));
      return '<div class="tu"><div class="tu-h"><span class="tu-n"><span class="rk">' + faN(i + 1) + '</span>' + esc(u.name) + '</span><span class="tu-v">' + fmtB(u.total) + (u.quota ? ' <span class="mut">/ ' + faN(u.pct) + '٪</span>' : '') + '</span></div><div class="pb"><i class="' + barCls(u) + '" style="width:' + w + '%"></i></div></div>';
    }).join('');
  }
  function renderSys(t) {
    var kv = \$('si-kv');
    if (kv) kv.innerHTML = (S.session && S.session.kvBound) ? '<span class="stt on">متصل</span>' : '<span class="stt off">غیرفعال</span>';
    var ho = (S.session && S.session.host) || '';
    var pi = ho.indexOf('://'); if (pi > -1) ho = ho.slice(pi + 3);
    var h = ho || location.host;
    var sh = \$('si-host');
    if (sh) { sh.textContent = h; sh.onclick = function () { copy(h, 'دامنه کپی شد'); }; }
    var hh = \$('hero-host');
    if (hh) { var sp = hh.querySelector('span[dir=ltr]'); if (sp) sp.textContent = h; }
    var pr = \$('si-proxy');
    if (pr) {
      var n = ((S.session && S.session.settings && S.session.settings.proxyips) || []).length;
      pr.textContent = faN(n) + ' آیتم';
    }
  }
  function statusOf(u) {
    if (u.enabled === false) return ['off', 'غیرفعال'];
    if (u.expiry && Date.now() >= u.expiry) return ['exp', 'منقضی'];
    if (u.quota > 0 && u.total >= u.quota) return ['exp', 'اتمام حجم'];
    return ['on', 'فعال'];
  }
  function barCls(u) {
    if (!u.quota) return 'inf';
    if (u.pct >= 100) return 'bad';
    if (u.pct >= 80) return 'warn';
    return '';
  }
  function renderUsers() {
    var tb = \$('users-body'); tb.innerHTML = '';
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
          : '<span class="mut">همه پورت‌ها</span>';
        tr.innerHTML =
          '<td><div style="display:flex;align-items:center;gap:9px"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><div style="min-width:0"><div class="uname">' + esc(u.name) + '</div><div class="uuuid" title="کلیک=کپی UUID" data-act="cpuuid">' + esc(u.uuid) + '</div>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="badge fp" title="اثر انگشت TLS">' + ic('fp') + esc(fpFa) + '</span>' + (u.note ? '<div class="mut" style="font-size:11px">' + esc(u.note) + '</div>' : '') + '</div></div></td>' +
          '<td><span class="stt ' + stt[0] + '">' + stt[1] + '</span></td>' +
          '<td><span class="conns' + (conn > 0 ? ' on' : '') + '" title="افراد آنلاین (IP یکتا) — سقف: ' + faN(maxC) + ' نفر"><i></i>' + faN(conn) + ' / ' + faN(maxC) + '</span></td>' +
          '<td><div style="display:flex;align-items:center;gap:9px"><div class="pb" style="flex:1"><i class="' + barCls(u) + '" style="width:' + (u.quota ? u.pct : 100) + '%"></i></div><span style="font-size:11.5px;white-space:nowrap">' + fmtB(u.total) + (u.quota ? ' / ' + fmtB(u.quota) : ' / ∞') + '</span></div></td>' +
          '<td><div style="font-size:11.5px">' + (u.expiry ? fmtDate(u.expiry) : '∞') + '</div><div class="mut" style="font-size:10.5px">' + fmtLeft(u.expiry) + '</div></td>' +
          '<td>' + (u.speed ? u.speed + ' Mb/s' : '∞') + '</td>' +
          '<td>' + portHtml + '</td>' +
          '<td><div class="row-acts">' +
            '<button class="btn icon" data-act="links" title="لینک‌ها و QR">' + ic('qr') + '</button>' +
            '<button class="btn ghost icon" data-act="edit" title="ویرایش">' + ic('edit') + '</button>' +
            '<button class="btn ghost icon" data-act="toggle" title="' + (u.enabled ? 'غیرفعال‌سازی' : 'فعال‌سازی') + '">' + ic(u.enabled ? 'pause' : 'play') + '</button>' +
            '<button class="btn ghost icon" data-act="reset" title="صفر کردن ترافیک">' + ic('reset') + '</button>' +
            '<button class="btn danger icon" data-act="del" title="حذف">' + ic('trash') + '</button>' +
          '</div></td>';
        tr.querySelectorAll('[data-act]').forEach(function (el) {
          var act = el.getAttribute('data-act');
          if (act === 'cpuuid') { el.style.cursor = 'pointer'; el.onclick = function () { copy(u.uuid, 'UUID کپی شد'); }; return; }
          el.onclick = function () { rowAction(act, u); };
        });
        tb.appendChild(tr);
      });
    if (!S.users.length) tb.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--mut2);padding:26px">هنوز کاربری ساخته نشده — از بخش «ساخت کاربر» شروع کنید</td></tr>';
  }
  function rowAction(act, u) {
    if (act === 'links') openLinks(u.name);
    else if (act === 'edit') openEdit(u);
    else if (act === 'toggle') actUser(u.name, 'toggle', 'وضعیت تغییر کرد');
    else if (act === 'reset') showConfirm('ترافیک کاربر «' + u.name + '» صفر شود؟', function () { actUser(u.name, 'reset', 'ترافیک صفر شد'); });
    else if (act === 'del') showConfirm('کاربر «' + u.name + '» برای همیشه حذف شود؟', function () {
      api('DELETE', '/api/users/' + u.name, null, function (j, s) { if (s === 200) { toast('کاربر حذف شد'); loadUsers(); } else toast(j.error || 'خطا'); });
    });
  }
  function actUser(name, action, msg) {
    api('POST', '/api/users/' + name, { action: action }, function (j, s) { if (s === 200) { toast(msg || 'انجام شد'); loadUsers(); } else toast(j.error || 'خطا'); });
  }
  \$('user-search').addEventListener('input', function () { S.filter = this.value; renderUsers(); });
  \$('u-refresh').onclick = loadUsers;
  \$('t-refresh').onclick = loadUsers;
  \$('q-refresh').onclick = loadUsers;
  \$('u-add').onclick = function () { go('add'); };
  \$('q-add').onclick = function () { go('add'); };
  \$('q-users').onclick = function () { go('users'); };
  \$('q-theme').onclick = function () { go('settings'); setTimeout(function () { var c = \$('theme-card'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 90); };
  \$('q-subcopy').onclick = function () {
    var st = (S.session && S.session.settings) || {};
    copy((S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || ''), 'لینک اشتراک مدیر کپی شد');
  };

  /* ---------- ساخت کاربر (پیش‌نمایش زنده + حالت لودینگ + ریست فرم) ---------- */
  function updateNuPreview() {
    var g = \$('nu-preview-grid'); if (!g) return;
    var name = \$('nu-name').value.trim();
    var op = \$('nu-op') ? \$('nu-op').value : '';
    var fp = \$('nu-fp') ? \$('nu-fp').value : 'chrome';
    var unitTxt = \$('nu-unit') ? (pkLabel(\$('nu-unit')) || 'گیگابایت') : 'گیگابایت';
    var quota = \$('nu-unlimited').checked ? '∞ نامحدود' : ((\$('nu-quota').value || '۰') + ' ' + unitTxt);
    var exp;
    if (\$('nu-noexpiry').checked) exp = '∞ بدون انقضا';
    else {
      var d = +\$('nu-days').value || 0, h = +\$('nu-hours').value || 0, m = +\$('nu-mins').value || 0;
      var parts = [];
      if (d) parts.push(faN(d) + ' روز');
      if (h) parts.push(faN(h) + ' ساعت');
      if (m && !d) parts.push(faN(m) + ' دقیقه');
      exp = parts.length ? parts.join(' و ') : '—';
    }
    var ports = \$('nu-allports').checked ? 'همه پورت‌ها' : faN(portsFrom('nu-ports', 'nu-allports').length) + ' پورت';
    var speed = \$('nu-nospeed').checked ? '∞' : (faN(+\$('nu-speed').value || 0) + ' Mb/s');
    var maxC = Math.max(1, Math.min(50, +\$('nu-maxconn').value || 10));
    var items = [['نام', name ? esc(name) : '—'], ['اپراتور', op ? esc(faOp(op)) : 'پیش‌فرض'], ['اثر انگشت', esc(faFp(fp))], ['حجم', esc(quota)], ['اعتبار', esc(exp)], ['پورت‌ها', esc(ports)], ['سرعت', esc(speed)], ['تعداد افراد', faN(maxC) + ' نفر']];
    g.innerHTML = items.map(function (it) { return '<span class="nvp"><span class="n1">' + it[0] + '</span><span class="n2">' + it[1] + '</span></span>'; }).join('');
  }
  ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-maxconn'].forEach(function (id) {
    var el = \$(id); if (el) el.addEventListener('input', updateNuPreview);
  });
  ['nu-unlimited', 'nu-noexpiry', 'nu-nospeed', 'nu-allports'].forEach(function (id) {
    var el = \$(id); if (el) el.addEventListener('change', updateNuPreview);
  });
  var nuPortsBox = \$('nu-ports');
  if (nuPortsBox) nuPortsBox.addEventListener('change', updateNuPreview);
  /* ---------- راه‌اندازی انتخابگرهای سفارشی ---------- */
  pkInit(\$('nu-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', updateNuPreview);
  pkInit(\$('nu-fp'), 'fp', 'کروم (Chrome)', updateNuPreview);
  pkInit(\$('nu-unit'), 'unit', 'گیگابایت', updateNuPreview);
  pkInit(\$('ed-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', null);
  pkInit(\$('ed-fp'), 'fp', 'کروم (Chrome)', null);
  pkInit(\$('ed-unit'), 'unit', 'گیگابایت', null);
  pkFill(\$('nu-op'), 'op', '');
  pkFill(\$('nu-fp'), 'fp', 'chrome');
  pkFill(\$('nu-unit'), 'unit', '1073741824');
  pkFill(\$('ed-op'), 'op', '');
  pkFill(\$('ed-fp'), 'fp', 'chrome');
  pkFill(\$('ed-unit'), 'unit', '1073741824');
  updateNuPreview();
  \$('nu-allports').addEventListener('change', function () { if (this.checked) \$('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  \$('nu-nospeed').addEventListener('change', function () { \$('nu-speed').disabled = this.checked; if (this.checked) \$('nu-speed').value = ''; });
  \$('nu-unlimited').addEventListener('change', function () { \$('nu-quota').disabled = this.checked; if (this.checked) \$('nu-quota').value = ''; });
  \$('nu-noexpiry').addEventListener('change', function () {
    var off = this.checked;
    ['nu-days', 'nu-hours', 'nu-mins'].forEach(function (id) { var el = \$(id); el.disabled = off; if (off) el.value = ''; });
  });
  function resetNuForm() {
    ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed'].forEach(function (id) { var el = \$(id); if (el) { el.value = ''; el.disabled = false; } });
    if (\$('nu-maxconn')) \$('nu-maxconn').value = 5;
    \$('nu-unlimited').checked = false;
    \$('nu-noexpiry').checked = false;
    \$('nu-nospeed').checked = true; \$('nu-speed').disabled = true;
    \$('nu-allports').checked = true;
    \$('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; });
    if (\$('nu-op')) pkSet(\$('nu-op'), '');
    if (\$('nu-fp')) pkSet(\$('nu-fp'), 'chrome');
    if (\$('nu-unit')) pkSet(\$('nu-unit'), '1073741824');
    \$('nu-err').textContent = '';
    updateNuPreview();
  }
  \$('btn-nu-reset').onclick = resetNuForm;
  var nuBusy = false;
  \$('btn-nu-create').onclick = function () {
    if (nuBusy) return;
    \$('nu-err').textContent = '';
    var name = \$('nu-name').value.trim();
    if (!/^[a-zA-Z0-9_-]{2,24}\$/.test(name)) { \$('nu-err').textContent = 'نام کاربری نامعتبر است (۲ تا ۲۴ کاراکتر لاتین)'; return; }
    var quota = \$('nu-unlimited').checked ? 0 : Math.round((+\$('nu-quota').value || 0) * (+\$('nu-unit').value));
    if (!\$('nu-unlimited').checked && quota <= 0) { \$('nu-err').textContent = 'حجم را تعیین کنید یا «حجم نامحدود» را بزنید'; return; }
    var expiry = 0;
    if (!\$('nu-noexpiry').checked) {
      var mins = (+\$('nu-days').value || 0) * 1440 + (+\$('nu-hours').value || 0) * 60 + (+\$('nu-mins').value || 0);
      if (mins <= 0) { \$('nu-err').textContent = 'مدت اعتبار را تعیین کنید یا «بدون انقضا» را بزنید'; return; }
      expiry = Date.now() + mins * 60000;
    }
    var speed = \$('nu-nospeed').checked ? 0 : (+\$('nu-speed').value || 0);
    var maxConn = Math.max(1, Math.min(50, +\$('nu-maxconn').value || 10));
    var operator = \$('nu-op') ? \$('nu-op').value : '';
    var fpSel = \$('nu-fp');
    var fp = fpSel ? fpSel.value : 'chrome';
    var body = { name: name, quota: quota, expiry: expiry, speed: speed, maxConn: maxConn, ports: portsFrom('nu-ports', 'nu-allports'), note: \$('nu-note').value.trim(), operator: operator, fp: fp };
    var btn = \$('btn-nu-create');
    nuBusy = true;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '<span>در حال ساخت…</span>';
    api('POST', '/api/users', body, function (j, s) {
      nuBusy = false;
      btn.disabled = false;
      btn.innerHTML = ic('plus') + '<span>ساخت کاربر</span>';
      if (s === 200) {
        toast('کاربر «' + name + '» ساخته شد');
        resetNuForm();
        loadUsers();
        go('users');
        openLinks(name);
      } else \$('nu-err').textContent = j.error || 'خطا در ساخت کاربر';
    });
  };

  /* ---------- ویرایش ---------- */
  function openEdit(u) {
    S.editName = u.name;
    \$('ed-name').textContent = u.name;
    \$('ed-err').textContent = '';
    \$('ed-unlimited').checked = !u.quota;
    \$('ed-quota').disabled = !u.quota;
    \$('ed-quota').value = u.quota ? +(u.quota / 1073741824).toFixed(3) : '';
    pkSet(\$('ed-unit'), '1073741824');
    \$('ed-noexpiry').checked = !u.expiry;
    if (u.expiry) {
      var ms = Math.max(0, u.expiry - Date.now());
      var m = Math.round(ms / 60000);
      \$('ed-days').value = Math.floor(m / 1440);
      \$('ed-hours').value = Math.floor((m % 1440) / 60);
      \$('ed-mins').value = m % 60;
    } else { \$('ed-days').value = ''; \$('ed-hours').value = ''; \$('ed-mins').value = ''; }
    \$('ed-nospeed').checked = !u.speed;
    \$('ed-speed').value = u.speed || '';
    \$('ed-maxconn').value = u.maxConn || 10;
    \$('ed-enabled').checked = u.enabled !== false;
    \$('ed-note').value = u.note || '';
    if (\$('ed-op')) pkSet(\$('ed-op'), u.operator || '');
    if (\$('ed-fp')) pkSet(\$('ed-fp'), u.fp || 'chrome');
    portsGrid('ed-ports', u.ports, 'ed-allports');
    \$('ed-allports').checked = !(u.ports && u.ports.length);
    \$('m-edit').classList.remove('hide');
  }
  \$('ed-allports').addEventListener('change', function () { if (this.checked) \$('ed-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  \$('ed-close').onclick = function () { \$('m-edit').classList.add('hide'); };
  \$('btn-ed-save').onclick = function () {
    \$('ed-err').textContent = '';
    var quota = \$('ed-unlimited').checked ? 0 : Math.round((+\$('ed-quota').value || 0) * (+\$('ed-unit').value));
    var expiry = 0;
    if (!\$('ed-noexpiry').checked) {
      var mins = (+\$('ed-days').value || 0) * 1440 + (+\$('ed-hours').value || 0) * 60 + (+\$('ed-mins').value || 0);
      expiry = Date.now() + mins * 60000;
    }
    var body = {
      quota: quota, expiry: expiry,
      speed: \$('ed-nospeed').checked ? 0 : (+\$('ed-speed').value || 0),
      maxConn: Math.max(1, Math.min(50, +\$('ed-maxconn').value || 10)),
      ports: \$('ed-allports').checked ? [] : portsFrom('ed-ports', 'ed-allports'),
      enabled: \$('ed-enabled').checked,
      note: \$('ed-note').value.trim(),
      operator: \$('ed-op') ? \$('ed-op').value : undefined,
      fp: \$('ed-fp') ? \$('ed-fp').value : 'chrome'
    };
    api('PUT', '/api/users/' + S.editName, body, function (j, s) {
      if (s === 200) { toast('تغییرات ذخیره شد'); \$('m-edit').classList.add('hide'); loadUsers(); }
      else \$('ed-err').textContent = j.error || 'خطا';
    });
  };

  /* ---------- لینک‌ها و QR ---------- */
  function showQrIn(uri) {
    var q = \$('ml-qr'); q.classList.remove('hide'); q.innerHTML = '';
    try {
      var qr = qrcode(0, 'M'); qr.addData(uri); qr.make();
      q.innerHTML = qr.createSvgTag(4, 2);
    } catch (e) { q.textContent = 'QR error'; }
  }
  function openLinks(name) {
    api('GET', '/api/userlinks?name=' + encodeURIComponent(name), null, function (j, s) {
      if (s !== 200) { toast(j.error || 'خطا'); return; }
      \$('ml-title').textContent = j.name;
      \$('ml-sub').textContent = j.subUrl;
      \$('ml-uuid').textContent = j.uuid || '';
      \$('ml-web').href = j.webUrl;
      \$('cp-uuid').onclick = function () { copy(j.uuid, 'UUID کپی شد'); };
      \$('ml-subqr').onclick = function () { showQrIn(j.subUrl); };
      var list = \$('ml-list'); list.innerHTML = '';
      \$('ml-qr').classList.add('hide');
      j.links.forEach(function (l) {
        var d = document.createElement('div'); d.className = 'linkbox';
        var c = document.createElement('code'); c.textContent = l.uri;
        var b1 = document.createElement('span'); b1.className = 'cp'; b1.innerHTML = ic('qr') + 'QR';
        b1.onclick = function () { showQrIn(l.uri); };
        var b2 = document.createElement('span'); b2.className = 'cp'; b2.innerHTML = ic('copy') + 'کپی';
        b2.onclick = function () { copy(l.uri, 'لینک کپی شد'); };
        d.appendChild(c); d.appendChild(b1); d.appendChild(b2);
        list.appendChild(d);
      });
      \$('cp-sub').onclick = function () { copy(j.subUrl, 'لینک اشتراک کپی شد'); };
      \$('ml-copyall').onclick = function () { copy(j.links.map(function (x) { return x.uri; }).join('\\n'), 'همه لینک‌ها کپی شد'); };
      \$('m-links').classList.remove('hide');
    });
  }
  \$('ml-close').onclick = function () { \$('m-links').classList.add('hide'); };

  /* ---------- ترافیک ---------- */
  function renderTraffic() {
    var tb = \$('traffic-body'); tb.innerHTML = '';
    var tU = 0, tD = 0;
    S.users.forEach(function (u) {
      tU += u.up; tD += u.down;
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><span class="uname">' + esc(u.name) + '</span></td>' +
        '<td style="color:#7ee2b8">' + fmtB(u.up) + '</td>' +
        '<td style="color:#7db4ff">' + fmtB(u.down) + '</td>' +
        '<td style="font-weight:700">' + fmtB(u.total) + '</td>' +
        '<td>' + (u.quota ? fmtB(u.quota) + ' (' + faN(u.pct) + '٪)' : '∞') + '</td>' +
        '<td><button class="btn ghost sm" data-nm="' + esc(u.name) + '">' + ic('reset') + 'صفر کردن</button></td>';
      tr.querySelector('button').onclick = function () { showConfirm('ترافیک «' + u.name + '» صفر شود؟', function () { actUser(u.name, 'reset', 'ترافیک صفر شد'); }); };
      tb.appendChild(tr);
    });
    \$('tr-total-up').textContent = fmtB(tU);
    \$('tr-total-down').textContent = fmtB(tD);
    \$('tr-total-all').textContent = fmtB(tU + tD);
    if (!S.users.length) tb.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--mut2);padding:26px">داده‌ای نیست</td></tr>';
  }

  /* ---------- تنظیمات (نمایشی — فقط رمز قابل تغییر) ---------- */
  function fillBadges(cid, arr, tls) {
    var b = \$(cid); if (!b) return;
    b.innerHTML = '';
    (arr || []).forEach(function (p) {
      var s = document.createElement('span');
      s.className = 'badge ' + (tls ? 'tls' : 'p');
      s.textContent = p;
      b.appendChild(s);
    });
    if (!(arr || []).length) b.innerHTML = '<span class="mut">—</span>';
  }
  function listEditor(cid, inputId, addBtnId, saveBtnId, msgId, key) {
    var arr = [];
    var saveTimer = null;
    function render() {
      var b = \$(cid); if (!b) return;
      b.innerHTML = '';
      if (!arr.length) { b.innerHTML = '<span class="mut">— خالی — از فرم پایین اضافه کنید —</span>'; return; }
      arr.forEach(function (x, i) {
        var s = document.createElement('span');
        s.className = 'roitem'; s.dir = 'ltr';
        /* فلگ کشور کنار هاست (وقتی geo سرور آمده باشد) */
        var gg = key === 'proxyips' ? (GEO[String(x).toLowerCase()] || null) : null;
        if (gg && gg.flag) { var fl = document.createElement('i'); fl.className = 'rpfl'; fl.title = gg.fa || gg.cc; fl.textContent = gg.flag; fl.style.fontStyle = 'normal'; fl.style.marginInlineEnd = '4px'; s.appendChild(fl); }
        var tx = document.createElement('span'); tx.textContent = x; s.appendChild(tx);
        var rm = document.createElement('span');
        rm.textContent = ' ×'; rm.style.cursor = 'pointer'; rm.style.fontWeight = '700'; rm.style.marginInlineStart = '6px'; rm.style.color = '#e5484d';
        rm.onclick = function () { arr.splice(i, 1); render(); scheduleSave(); };
        s.appendChild(rm);
        b.appendChild(s);
      });
    }
    function scheduleSave() {
      /* ذخیره خودکار: با حذف/افزودن، ۷۰۰ms بعد خودکار ذخیره می‌شود تا با خروج از پنل چیزی گم نشود */
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { doSave(true); }, 700);
    }
    function applySaved(list) {
      if (S.session && S.session.settings) S.session.settings[key] = list;
      renderRepo();
    }
    function doSave(quiet) {
      \$(saveBtnId).disabled = true;
      var body = {}; body[key] = arr;
      api('POST', '/api/settings', body, function (j, s) {
        \$(saveBtnId).disabled = false;
        if (s === 200) {
          applySaved(j[key] || arr);
          \$(msgId).textContent = quiet ? 'ذخیره خودکار ✓' : 'ذخیره شد ✓';
          if (!quiet) toast(key === 'proxyips' ? 'پروکسی‌ها ذخیره شد' : 'آی‌پی‌ها ذخیره شد');
          setTimeout(function () { \$(msgId).textContent = ''; }, 2500);
        } else {
          \$(msgId).textContent = (j && j.error) || 'خطا در ذخیره';
          if (quiet) toast((j && j.error) || 'خطا در ذخیره خودکار');
        }
      });
    }
    \$(addBtnId).onclick = function () {
      var v = (\$(inputId).value || '').trim();
      if (!v) return;
      if (arr.indexOf(v) >= 0) { \$(inputId).value = ''; return; }
      if (arr.length >= 30) { \$(msgId).textContent = 'حداکثر ۳۰ مورد'; return; }
      arr.push(v); \$(inputId).value = ''; render(); \$(msgId).textContent = ''; scheduleSave();
    };
    \$(inputId).onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); \$(addBtnId).onclick(); } };
    \$(saveBtnId).onclick = function () { clearTimeout(saveTimer); doSave(false); };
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
    \$('ro-telegram').href = tg;
    \$('ro-telegram').textContent = tg;
    \$('set-suburl').textContent = (S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || '');
    fetchGeo();
  }
  \$('btn-set-pass').onclick = function () {
    \$('set-err').textContent = '';
    var v = \$('set-newpass').value;
    if (!v || v.length < 5) { \$('set-err').textContent = 'رمز حداقل ۵ کاراکتر باشد'; return; }
    api('POST', '/api/settings', { pass: v }, function (j, s) {
      if (s === 200) { toast('رمز پنل تغییر کرد'); \$('set-newpass').value = ''; }
      else \$('set-err').textContent = j.error || 'خطا';
    });
  };
  \$('btn-test').onclick = function () {
    \$('test-result').textContent = '…';
    api('POST', '/api/proxytest', { proxyip: \$('set-testip').value }, function (j) {
      \$('test-result').textContent = j.ok ? 'وصل شد (' + j.ms + ' میلی‌ثانیه)' : 'ناموفق: ' + (j.err || '');
    });
  };
  /* ---------- مخزن آی‌پی: تست همه + افزودن همه ---------- */
  \$('btn-repo-testall').onclick = function () {
    var btn = this;
    var items = Array.prototype.slice.call((\$('proxyrepo') || {}).querySelectorAll ? \$('proxyrepo').querySelectorAll('.rpit') : []);
    if (!items.length) return;
    btn.disabled = true;
    \$('repo-msg').textContent = 'در حال تست…';
    var i = 0;
    (function next() {
      if (i >= items.length) { \$('repo-msg').textContent = 'تست همه انجام شد — زمان‌ها زیر هر آی‌پی نمایش داده شد'; btn.disabled = false; return; }
      var it = items[i++];
      var host = it.querySelector('.rpt b').textContent;
      var sp = it.querySelector('.rpt span');
      it.classList.add('testing');
      api('POST', '/api/proxytest', { proxyip: host }, function (j) {
        it.classList.remove('testing');
        sp.textContent = j && j.ok ? 'وصل شد — ' + faN(j.ms || 0) + ' ms' : 'قطع یا ناموفق';
        next();
      });
    })();
  };
  \$('btn-repo-addall').onclick = function () {
    var list = curProxyList().slice();
    IPREPO.forEach(function (r) { if (list.indexOf(r.h) < 0 && list.length < 30) list.push(r.h); });
    saveProxyList(list, 'همه آی‌پی‌های مخزن اضافه و ذخیره شد');
  };
  \$('cp-suball').onclick = function () { copy(\$('set-suburl').textContent, 'لینک اشتراک مدیر کپی شد'); };

  /* ---------- تأیید ---------- */
  function showConfirm(text, cb) { \$('mc-text').textContent = text; S.confirmCb = cb; \$('m-confirm').classList.remove('hide'); }
  \$('mc-yes').onclick = function () { \$('m-confirm').classList.add('hide'); if (S.confirmCb) S.confirmCb(); };
  \$('mc-no').onclick = function () { \$('m-confirm').classList.add('hide'); };
  ['m-links', 'm-edit', 'm-confirm'].forEach(function (id) {
    \$(id).addEventListener('click', function (e) { if (e.target === this && id !== 'm-links') this.classList.add('hide'); });
  });

  /* ---------- بخش پروکسی تلگرام ---------- */
  var tgAvoid = '';
  var tgHist = [];
  function tgMsChip(ms) {
    var cls = ms < 150 ? 'g' : (ms < 300 ? 'm' : 'b');
    var lbl = ms < 150 ? 'عالی' : (ms < 300 ? 'خوب' : 'متوسط');
    return '<span class="tg-ms ' + cls + '" title="پینگ واقعی از سرور پنل (کلادفلر) تا این پروکسی">' + faN(ms < 0 ? 0 : ms) + ' ms — ' + lbl + '</span>';
  }
  function renderTgBest(j) {
    var box = \$('tg-result');
    if (!box) return;
    var p = j.best;
    var lk = j.links || {};
    if (!p) { box.style.display = 'none'; return; }
    box.style.display = '';
    box.innerHTML =
      '<div class="tg-host"><b>' + esc(p.server) + ':' + p.port + '</b>' + tgMsChip(p.ms || -1) +
      (p.confirmed ? '<span class="tg-ok">✓ پاسخ پروتکل تأیید شد</span>' : '<span class="tg-ms m">TCP زنده</span>') + '</div>' +
      '<div class="tg-links">' +
      '<div class="linkbox"><code dir="ltr" style="font-size:11px">' + esc(lk.web || '') + '</code><span class="cp" data-cp="' + esc(lk.web || '') + '">' + ic('copy') + 'کپی لینک</span></div>' +
      '<div class="linkbox"><code dir="ltr" style="font-size:11px">' + esc(lk.tg || '') + '</code><span class="cp" data-cp="' + esc(lk.tg || '') + '">' + ic('copy') + 'کپی tg://</span></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' +
      '<a class="btn sm" href="' + esc(lk.web || '#') + '" target="_blank">' + ic('plane') + 'اتصال در تلگرام</a>' +
      '<span class="cp btn ghost sm" id="tg-qrbtn">' + ic('qr') + 'QR لینک</span>' +
      '</div><div class="qrwrap hide" id="tg-qrbox" style="margin-top:10px"></div>';
    box.querySelectorAll('[data-cp]').forEach(function (b) {
      b.onclick = function () { copy(b.getAttribute('data-cp'), 'لینک پروکسی کپی شد'); };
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
    var h = \$('tg-hist');
    if (h) h.innerHTML = tgHist.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
  }
  var tgBusy = false;
  function tgGen() {
    if (tgBusy) return;
    tgBusy = true;
    var btn = \$('btn-tg-gen');
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '<span>در حال تست سرورها…</span>';
    api('POST', '/api/mtproto', { avoid: tgAvoid, count: 6 }, function (j, s) {
      tgBusy = false;
      btn.disabled = false;
      btn.innerHTML = ic('plane') + '<span>🔄 ساخت پروکسی جدید تلگرام</span>';
      if (s === 200 && j.best) { renderTgBest(j); toast('پروکسی جدید ساخته شد — ' + (j.best.ms || '؟') + 'ms'); }
      else toast((j && j.error) || 'سروری پیدا نشد — دوباره تلاش کنید');
    });
  }
  if (\$('btn-tg-gen')) \$('btn-tg-gen').onclick = tgGen;
  if (\$('btn-tg-testall')) \$('btn-tg-testall').onclick = function () {
    var btn = this;
    btn.disabled = true;
    \$('tg-test-msg').textContent = 'در حال تست…';
    api('POST', '/api/mtproto', { count: 8, avoid: '' }, function (j, s) {
      btn.disabled = false;
      if (s !== 200 || !j.tested) { \$('tg-test-msg').textContent = (j && j.error) || 'خطا'; return; }
      \$('tg-test-msg').textContent = 'انجام شد — ' + faN(j.tested.filter(function (x) { return x.ok; }).length) + ' از ' + faN(j.tested.length) + ' سرور زنده';
      \$('tg-test-list').innerHTML = '<div class="tblwrap"><table><thead><tr><th>سرور</th><th>پورت</th><th>پینگ</th><th>وضعیت</th><th></th></tr></thead><tbody>' +
        j.tested.map(function (x) {
          return '<tr><td style="font-family:ui-monospace,monospace;direction:ltr;font-size:11.5px">' + esc(x.server) + '</td><td dir="ltr">' + x.port + '</td><td>' + tgMsChip(x.ms) + '</td><td><span class="stt ' + (x.ok ? 'on' : 'off') + '">' + (x.ok ? 'زنده' : 'بی‌پاسخ') + '</span></td><td>' + (x.ok ? '<button class="btn ghost sm" data-srv="' + esc(x.server) + ':' + x.port + '">ساخت لینک</button>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      \$('tg-test-list').querySelectorAll('[data-srv]').forEach(function (b) {
        b.onclick = function () {
          var key = b.getAttribute('data-srv');
          var found = j.tested.filter(function (x) { return x.server + ':' + x.port === key; })[0];
          if (!found) return;
          renderTgBest({ best: found, links: { tg: 'tg://proxy?server=' + encodeURIComponent(found.server) + '&port=' + found.port + '&secret=' + encodeURIComponent(found.secret), web: 'https://t.me/proxy?server=' + encodeURIComponent(found.server) + '&port=' + found.port + '&secret=' + encodeURIComponent(found.secret) } });
          toast('لینک همین سرور ساخته شد');
        };
      });
    });
  };

  /* ---------- ربات تلگرام ---------- */
  function renderBot(j) {
    var badge = \$('tgbot-badge');
    if (!badge) return;
    var conn = !!(j && j.connected);
    badge.className = 'stt-b ' + (conn ? 'on' : 'off');
    badge.textContent = conn ? 'وصل' : 'قطع';
    \$('tgb-state').textContent = conn ? 'وصل است' : 'متصل نیست';
    \$('tgb-user').textContent = (j && j.bot && j.bot.username) ? '@' + j.bot.username : '—';
    \$('tgb-admin').textContent = (j && j.admin) ? String(j.admin) : '—';
    \$('tgb-hook').textContent = (j && j.webhook) ? 'فعال ✓' : '—';
  }
  function loadBot() {
    api('GET', '/api/tgbot', null, function (j, s) { if (s === 200) renderBot(j); });
  }
  if (\$('tgbot-eye')) bindEye('tgbot-eye', 'tgbot-token');
  /* پاک‌سازی توکن در سمت کلاینت (هماهنگ با سرور): ارقام فارسی/عربی → لاتین، حذف نویسه‌های مخفی و فاصله‌ها */
  function normBotTokenClient(v) {
    var s = String(v == null ? '' : v);
    s = s.replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u206F\\uFEFF\\u00AD]/g, '');
    s = s.replace(/[\\u06F0-\\u06F9]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48); });
    s = s.replace(/[\\u0660-\\u0669]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48); });
    s = s.replace(/\\uFF1A/g, ':');
    return s.replace(/[\\s\\u00A0\\u2007\\u202F]+/g, '');
  }
  if (\$('btn-tgbot-connect')) \$('btn-tgbot-connect').onclick = function () {
    \$('tgbot-err').textContent = '';
    var tok = normBotTokenClient(\$('tgbot-token').value);
    if (!tok) { \$('tgbot-err').textContent = 'توکن ربات را از @BotFather بگیرید و اینجا بگذارید'; return; }
    var btn = this;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + 'در حال اتصال…';
    api('POST', '/api/tgbot', { token: tok }, function (j, s) {
      btn.disabled = false;
      btn.innerHTML = ic('zap') + 'اتصال ربات';
      if (s === 200) { \$('tgbot-token').value = ''; toast('ربات وصل شد — در تلگرام /start بزنید'); renderBot(j); }
      else \$('tgbot-err').textContent = (j && j.error) || 'خطا در اتصال';
    });
  };
  if (\$('btn-tgbot-disconnect')) \$('btn-tgbot-disconnect').onclick = function () {
    api('POST', '/api/tgbot', { action: 'disconnect' }, function (j, s) {
      if (s === 200) { toast('ربات قطع شد'); renderBot({ connected: false }); }
    });
  };
  if (\$('btn-tgbot-resetadmin')) \$('btn-tgbot-resetadmin').onclick = function () {
    api('POST', '/api/tgbot', { action: 'reset-admin' }, function (j, s) {
      if (s === 200) { toast('ادمین ریست شد — اولین پیام بعدی، ادمین جدید می‌شود'); renderBot({ connected: true, admin: 0, bot: null, webhook: '' }); loadBot(); }
    });
  };

  /* ---------- ریپل کلیک روی همه دکمه‌ها ---------- */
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

  /* ---------- تازه‌سازی خودکار تعداد متصلین ---------- */
  setInterval(function () {
    if (!S.session || document.hidden) return;
    loadUsers();
  }, 120000);

  initFx();
  initTilt();
  initRipple();
  tickClock();
  boot();
})();</script>
</body>
</html>`;
var fa = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#04060e">
<title>MASTER YOUSEF — اشتراک</title>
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
/* پس‌زمینه: ستاره‌ها + اورورا */
.stars{position:fixed;inset:0;z-index:-1;pointer-events:none}
.stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--star);opacity:.5;animation:tw 3.4s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:.12;transform:scale(.7)}50%{opacity:.75;transform:scale(1.25)}}
.orb{position:fixed;border-radius:50%;filter:blur(80px);opacity:.22;pointer-events:none;z-index:-1;animation:drift 18s ease-in-out infinite alternate}
.orb.a{width:420px;height:420px;background:var(--orbA);top:-140px;right:-110px}
.orb.b{width:330px;height:330px;background:var(--orbB);bottom:-120px;left:-90px;animation-delay:-8s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-50px,40px) scale(1.15)}}
.head{text-align:center;margin-bottom:22px;perspective:900px}
/* لوگوی سه‌بعدی شناور — کاملاً سنتر داخل حلقه */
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
/* کارت بالای کاربر: رینگ + آمار */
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
/* کاشی‌های مشخصات کانفیگ */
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
/* دانلود کلاینت‌ها */
.clrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}
.cl{display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px;color:var(--txt);transition:all .2s}
.cl:hover{border-color:var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);transform:translateY(-2px)}
.cl .ci{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--accLt);background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 30%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);flex-shrink:0}
.cl .cn{font-size:12.5px;font-weight:800}
.cl .cp2{font-size:10px;color:var(--mut);margin-top:2px}
/* هشدار */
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
/* تست پینگ + نکات سرعت */
.tips{display:flex;flex-direction:column;gap:9px;margin-top:6px}
.tip{display:flex;gap:9px;align-items:flex-start;font-size:12px;color:#9db7ea;line-height:1.85;background:color-mix(in srgb,var(--bg0) 55%,transparent);border:1px solid var(--line);border-radius:11px;padding:9px 12px;transition:border .2s}
.tip:hover{border-color:var(--line2)}
.tip .icn{width:15px;height:15px;color:var(--accHi);margin-top:4px;flex-shrink:0}
.tip b{color:var(--accLt)}
#ping-val{font-size:16px;font-weight:900}
.pingrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:11px}
/* ===== v2.6: متصلین زنده + پروکسی تلگرام + انیمیشن ===== */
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
    <div class="subt">صفحه اشتراک کانفیگ — نسخه ${N}</div>
    <div id="chips"></div>
  </div>

  <div id="warnbox"></div>

  <div class="hint">برای اتصال: لینک اشتراک پایین را در نرم‌افزار (V2rayNG، Hiddify، NekoBox، Streisand و…) وارد کنید یا لینک هر کانفیگ را جداگانه کپی و با QR اسکن کنید. اولین بار «به‌روزرسانی اشتراک» را در نرم‌افزار بزنید. اتصال از دامنه رسمی Cloudflare انجام می‌شود.</div>

  <div class="card" id="subcard">
    <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>لینک اشتراک <span class="ln"></span></h2>
    <div class="lb"><code id="suburl" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <div class="acts">
      <button class="btn" id="copy-all"><svg class="icn"><use href="#i-copy"/></svg>کپی همه کانفیگ‌ها</button>
      <a class="btn ghost" id="dl-base64" download="master-yousef-sub.txt"><svg class="icn"><use href="#i-down"/></svg>دانلود فایل اشتراک</a>
      <button class="btn ghost" id="qr-sub"><svg class="icn"><use href="#i-qr"/></svg>QR اشتراک</button>
      <button class="btn ghost" id="btn-reload"><svg class="icn"><use href="#i-refresh"/></svg>بازآوری</button>
    </div>
    <div class="qrline hide" id="subqr"></div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>مشخصات فنی اشتراک <span class="ln"></span></h2>
    <div class="ctrow" style="margin-bottom:9px">
      <div class="ct"><div class="c1">پروتکل</div><div class="c2">VLESS</div></div>
      <div class="ct"><div class="c1">انتقال</div><div class="c2">WebSocket</div></div>
      <div class="ct"><div class="c1">امنیت</div><div class="c2">TLS</div></div>
      <div class="ct"><div class="c1">پورت‌های TLS</div><div class="c2" id="nt-tls">…</div></div>
      <div class="ct"><div class="c1">پورت‌های ساده</div><div class="c2" id="nt-plain">…</div></div>
      <div class="ct"><div class="c1">مسیر</div><div class="c2" style="font-size:10px">/?ed=2048</div></div>
      <div class="ct"><div class="c1">Early Data</div><div class="c2">فعال</div></div>
      <div class="ct"><div class="c1">دامنه</div><div class="c2" style="font-size:9.5px" id="nt-host">…</div></div>
    </div>
    <div class="hint" style="margin-bottom:0" id="nt-upd">…</div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-dl"/></svg></span>دانلود نرم‌افزارهای اتصال <span class="ln"></span></h2>
    <div class="clrow">
      <a class="cl" href="https://play.google.com/store/apps/details?id=com.v2ray.ang" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">v2rayNG</span><span class="cp2" style="display:block">اندروید</span></span></a>
      <a class="cl" href="https://github.com/hiddify/hiddify-app/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">Hiddify</span><span class="cp2" style="display:block">اندروید / iOS / PC</span></span></a>
      <a class="cl" href="https://github.com/MatsuriDayo/NekoBoxForAndroid/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">NekoBox</span><span class="cp2" style="display:block">اندروید</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/streisand/id6450534064" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">Streisand</span><span class="cp2" style="display:block">آیفون</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/v2box/id6446822711" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">V2Box</span><span class="cp2" style="display:block">آیفون</span></span></a>
      <a class="cl" href="https://github.com/2dust/v2rayN/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">v2rayN</span><span class="cp2" style="display:block">ویندوز</span></span></a>
    </div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>تست پینگ و بهینه‌سازی سرعت <span class="ln"></span></h2>
    <div class="pingrow">
      <div class="st" style="min-width:190px;flex:1">
        <div class="l"><svg class="icn"><use href="#i-zap"/></svg>تأخیر پاسخ سرور (زنده)</div>
        <div class="v" id="ping-val" style="font-size:16px">…</div>
        <div class="pb" style="margin-top:8px"><i id="ping-bar" style="width:4%"></i></div>
      </div>
      <button class="btn ghost" id="btn-ping" style="flex-shrink:0"><svg class="icn"><use href="#i-refresh"/></svg>تست مجدد پینگ</button>
    </div>
    <div class="tips">
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>پورت‌های <b>۴۴۳</b> و <b>۲۰۵۳</b> (TLS) معمولاً بهترین پایداری و سرعت را دارند؛ اگر یک پورت کند بود، کانفیگ پورت دیگری را امتحان کنید.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>در نرم‌افزار اتصال، گزینه <b>Mux</b> را خاموش نگه دارید — این سرور از Mux پشتیبانی نمی‌کند و روشن‌بودنش سرعت را کم می‌کند.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>در ساعت‌های شلوغ شبکه (۲۱ تا ۲۴)، اگر سرعت کم شد، یک بار اشتراک را <b>به‌روزرسانی</b> کنید یا کانفیگ بدون TLS (پورت ۸۰) را تست کنید.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>اگر هیچ‌کدام جواب نداد، از <b>پشتیبانی تلگرام</b> بخواهید اپراتور سیم‌کارت شما را روی کانفیگ ثبت کند.</span></div>
    </div>
  </div>

  <div class="tgcard2" id="tgpx-card">
    <h2><svg class="icn" style="width:18px;height:18px;color:#4cb8f0"><use href="#i-send"/></svg>پروکسی تلگرام (MTProto)</h2>
    <div style="font-size:12px;color:var(--mut);line-height:1.9;margin-bottom:12px">هر بار دکمه را بزنید یک <b style="color:var(--accLt)">پروکسی متفاوت</b> با پینگ تست‌شده به شما داده می‌شود — لینک را باز کنید تا تلگرام خودکار وصل شود. برای دریافت کانفیگ‌های جدید هم همین صفحه را دوباره باز کنید.</div>
    <button class="btn" id="btn-subtg" style="width:100%;padding:13px;font-size:14.5px"><svg class="icn"><use href="#i-send"/></svg>🔄 ساخت پروکسی جدید تلگرام</button>
    <div class="tgres" id="subtg-result" style="display:none"></div>
    <div style="display:flex;align-items:center;gap:10px;margin-top:13px;flex-wrap:wrap">
      <img class="flogo" src="${G}" alt="" style="width:38px;height:38px;border-radius:50%;box-shadow:0 0 14px rgba(34,158,217,.5)">
      <div style="font-size:11.5px;color:var(--mut);line-height:1.8">📢 <b style="color:var(--accLt)">کانال اسپانسر:</b> <a href="${z}" target="_blank" dir="ltr" style="color:#4cb8f0">${z}</a></div>
    </div>
  </div>

  <div id="users"></div>

  <div class="foot">
    <div><img class="flogo" src="${G}" alt=""><a id="tg-link" class="flink" href="#" target="_blank"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام MASTER YOUSEF</a></div>
    <div>ساخته شده توسط MASTER YOUSEF</div>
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
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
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

      var white = Array(cellSize+1).join('██');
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
        case '\$' : return 37;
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
        } else if (c.match(/^\\s\$/) ) {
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
</script>
<script>
var D = __SUBDATA__;
if (D && D.theme) { try { document.documentElement.setAttribute('data-theme', D.theme); } catch (e) {} }
function \$(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function fmtB(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++}return (i===0?n:n.toFixed(2))+' '+u[i]}
function faN(n){try{return (+n||0).toLocaleString('fa-IR')}catch(e){return String(n)}}
var tT;
function toast(m){var t=\$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(tT);tT=setTimeout(function(){t.classList.add('hide')},2400)}
function copy(txt,msg){
  var fb=function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast(msg||'کپی شد')},function(){fb();toast(msg||'کپی شد')});
  else{fb();toast(msg||'کپی شد')}
}
function makeQr(uri,el){
  try{var qr=qrcode(0,'M');qr.addData(uri);qr.make();el.innerHTML=qr.createSvgTag(4,2)}
  catch(e){el.textContent='QR error'}
}
function leftOf(ts){if(!ts)return '∞';var ms=ts-Date.now();if(ms<=0)return 'منقضی شده';
 var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60),ss=s%60;var o=[];
 if(d)o.push(faN(d)+' روز');if(h)o.push(faN(h)+' ساعت');if(m&&!d)o.push(faN(m)+' دقیقه');if(!d&&!h&&ss)o.push(faN(ss)+' ثانیه');
 return o.length?o.join(' و '):'کمتر از یک دقیقه'}

/* ستاره‌های پس‌زمینه */
(function(){var st=\$('stars');for(var i=0;i<36;i++){var d=document.createElement('i');d.style.left=(Math.random()*100)+'%';d.style.top=(Math.random()*100)+'%';d.style.animationDelay=(Math.random()*3.4)+'s';d.style.transform='scale('+(0.5+Math.random())+')';st.appendChild(d)}})();

var multi = D.users.length > 1;
var allLinks = [];
D.users.forEach(function(g){ g.links.forEach(function(l){ allLinks.push(l.uri) }) });

var subUrl = location.origin + location.pathname + location.search.replace('&web=1','');
\$('suburl').textContent = subUrl;
\$('cp-sub').onclick = function(){ copy(subUrl,'لینک اشتراک کپی شد') };
\$('copy-all').onclick = function(){ copy(allLinks.join('\\n'),'همه کانفیگ‌ها کپی شد ('+allLinks.length+' عدد)') };
\$('dl-base64').href = subUrl + '&raw=0';
\$('qr-sub').onclick = function(){ var q=\$('subqr'); q.classList.remove('hide'); makeQr(subUrl,q); };
\$('btn-reload').onclick = function(){ location.reload() };
\$('tg-link').href = D.telegram || '#';

/* مشخصات فنی اشتراک */
(function(){
  var tl=\$('nt-tls'),pl=\$('nt-plain');
  if(tl)tl.textContent=faN(D.tlsCount||0)+' پورت';
  if(pl)pl.textContent=faN(D.plainCount||0)+' پورت';
  var nh=\$('nt-host');if(nh)nh.textContent=D.host||'';
  var up='';
  try{up=new Date(D.generatedAt).toLocaleString('fa-IR')}catch(e){}
  var nu=\$('nt-upd');
  if(nu)nu.innerHTML='این صفحه وضعیت لحظه‌ای مصرف و اعتبار شما را نشان می‌دهد و با هر بار باز شدن تازه می‌شود. آخرین به‌روزرسانی: <b>'+up+'</b> — نسخه پنل: <b>'+esc(D.version||'')+'</b>';
})();

/* تست پینگ زنده به سرور */
function pingTest(){
  var el=\$('ping-val');if(!el)return;
  el.textContent='در حال تست…';el.style.color='';
  var t0=performance.now();
  fetch('/health?_p='+Date.now(),{cache:'no-store'}).then(function(){
    var ms=Math.max(1,Math.round(performance.now()-t0));
    el.textContent=faN(ms)+' میلی‌ثانیه';
    el.style.color=ms<250?'#2fd98a':(ms<700?'#ffb020':'#ff5470');
    var bar=\$('ping-bar');if(bar)bar.style.width=Math.max(4,Math.min(100,Math.round(100-ms/14)))+'%';
  }).catch(function(){el.textContent='ناموفق';el.style.color='#ff5470'});
}
\$('btn-ping').onclick=pingTest;pingTest();

/* ساعت زنده + تاریخ شمسی + پارالاکس سه‌بعدی لوگو */
function tickClock(){
  var s;try{s=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){s=new Date().toTimeString().slice(0,8)}
  var c=\$('live-clock');if(c)c.textContent=s;
  var ds='';
  try{ds=new Date().toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}catch(e){}
  if(ds&&ds!==tickClock.__d){tickClock.__d=ds;document.querySelectorAll('[data-fadate]').forEach(function(el){el.textContent=ds})}
}
setInterval(tickClock,1000);tickClock();
(function(){
  var hw=\$('hwrap');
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

/* چیپ‌های بالای صفحه */
var chips = \$('chips');
var upd = '—';
try{upd=new Date(D.generatedAt).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}catch(e){}
if (multi) chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-user"></use></svg>'+faN(D.users.length)+' کاربر</span>';
chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-cal"></use></svg><span data-fadate>—</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-link"></use></svg>'+faN(allLinks.length)+' کانفیگ</span>'
 + '<span class="chip"><svg class="icn"><use href="#i-globe"></use></svg><span dir="ltr">'+esc(D.host||'')+'</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-clock"></use></svg>ساعت سرور: <span id="live-clock" dir="ltr">--:--:--</span></span>'
 + '<span class="chip clk" id="chip-reload" title="بازآوری صفحه"><svg class="icn"><use href="#i-refresh"></use></svg>به‌روزرسانی: '+upd+'</span>';
\$('chip-reload').onclick=function(){location.reload()};
tickClock.__d='';tickClock();

/* شمارش معکوس زنده */
var CD = [];
function tickCd(){
  var now = Date.now();
  CD.forEach(function(o){
    if(!o.el)return;
    var ms=(+o.exp||0)-now;
    if(!o.exp){o.el.textContent='∞';return}
    if(ms<=0){o.el.textContent='منقضی شده';o.el.style.color='#ffb020';return}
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
  if (g.expiry && Date.now()>=g.expiry) return ['exp','منقضی شده'];
  if (g.quota>0 && total>=g.quota) return ['exp','اتمام حجم'];
  return ['on','فعال'];
}

/* هشدار انقضا / اتمام حجم */
(function(){
  var bad=D.users.filter(function(g){return statusOf(g)[0]==='exp'});
  if(!bad.length)return;
  var w=\$('warnbox');
  var names=bad.map(function(g){return esc(g.name)}).join('، ');
  w.innerHTML='<div class="warnb"><svg class="icn"><use href="#i-warn"></use></svg><span><b>هشدار:</b> اشتراک '+names+' منقضی شده یا حجم آن به پایان رسیده است. برای تمدید با <a href="'+esc(D.telegram||'#')+'" target="_blank">پشتیبانی تلگرام</a> در تماس باشید.</span></div>';
})();

/* کارت هر کاربر */
var box = \$('users');
var CIRC = 2*Math.PI*37;
D.users.forEach(function(g, gi){
  var pct = g.quota ? Math.min(100, Math.round((g.up+g.down)*100/g.quota)) : 0;
  var stt = statusOf(g);
  var c = document.createElement('div'); c.className = 'card';
  var h = '<h2><span class="hic"><svg class="icn"><use href="#i-user"></use></svg></span><span class="uhead"><span class="uav">'+esc((g.name[0]||'?').toUpperCase())+'</span><span class="un">'+(multi?esc(g.name):'کانفیگ‌های شما')+'</span></span> <span class="ln"></span><span class="conns'+((g.conns||0)>0?' on':'')+'" id="conns-'+gi+'" title="افراد آنلاین (بر اساس IP یکتا)"><i></i>متصل: '+faN(g.conns||0)+' / '+faN(g.maxConn||10)+'</span><span class="stt '+stt[0]+'">'+stt[1]+'</span><span class="badge">'+faN(g.links.length)+' لینک</span></h2>';
  if (g.operator && opFa(g.operator)) h += '<div style="margin:-4px 0 12px"><span class="chip" style="color:#93c5fd;border-color:rgba(124,58,237,.5)"><svg class="icn"><use href="#i-sim"></use></svg>مخصوص سیم‌کارت '+esc(opFa(g.operator))+'</span></div>';
  h += '<div class="ucard-top">';
  h += '<div class="uring"><svg viewBox="0 0 96 96"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#19c8ff"/></linearGradient></defs><circle class="bgc" cx="48" cy="48" r="37"/><circle class="fgc" id="ring-'+gi+'" cx="48" cy="48" r="37" stroke-dasharray="'+CIRC.toFixed(1)+'" stroke-dashoffset="'+CIRC.toFixed(1)+'"/></svg><div class="ulbl"><div><b id="ringp-'+gi+'">'+(g.quota?faN(pct)+'٪':'∞')+'</b><span>مصرف</span></div></div></div>';
  h += '<div class="ustats"><div class="strow" style="margin-bottom:0">';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-up"></use></svg>آپلود</div><div class="v" style="color:#7ee2b8">'+fmtB(g.up)+'</div></div>';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-down"></use></svg>دانلود</div><div class="v" style="color:#7db4ff">'+fmtB(g.down)+'</div></div>';
  h += '<div class="st"><div class="l">حجم کل</div><div class="v">'+(g.quota?fmtB(g.quota):'∞ نامحدود')+'</div></div>';
  h += '<div class="st"><div class="l">حجم باقی‌مانده</div><div class="v">'+(g.quota?fmtB(Math.max(0,g.quota-g.up-g.down)):'∞')+'</div></div>';
  h += '</div></div></div>';
  if (g.quota) h += '<div class="pb"><i style="width:'+pct+'%"></i></div><div style="font-size:10.5px;color:var(--mut);margin-bottom:11px">'+faN(pct)+'٪ مصرف شده از '+fmtB(g.quota)+'</div>';
  h += '<div class="strow"><div class="st" style="min-width:180px"><div class="l"><svg class="icn"><use href="#i-clock"></use></svg>زمان باقی‌مانده (زنده)</div><div class="v" style="font-size:13px" data-cd="'+(g.expiry||0)+'">'+leftOf(g.expiry)+'</div></div>' +
       (g.speed?'<div class="st"><div class="l"><svg class="icn"><use href="#i-zap"></use></svg>محدودیت سرعت</div><div class="v">'+faN(g.speed)+' Mb/s</div></div>':'') + '</div>';
  h += '<div class="ctrow">';
  h += '<div class="ct"><div class="c1">پروتکل</div><div class="c2">VLESS</div></div>';
  h += '<div class="ct"><div class="c1">امنیت</div><div class="c2">TLS</div></div>';
  h += '<div class="ct"><div class="c1">شبکه</div><div class="c2">WebSocket</div></div>';
  h += '<div class="ct"><div class="c1">اثر انگشت TLS</div><div class="c2 fa" style="font-size:10px">'+esc(fpFa(g.fp))+'</div></div>';
  h += '<div class="ct"><div class="c1">دامنه اتصال</div><div class="c2" style="font-size:10.5px">'+esc(D.host||'')+'</div></div>';
  h += '<div class="ct"><div class="c1">مسیر</div><div class="c2" style="font-size:10.5px">/?ed=2048</div></div>';
  h += '</div>';
  h += '<div id="links-'+gi+'"></div>';
  c.innerHTML = h;
  var ring=c.querySelector('#ring-'+gi);
  if(ring){var off=CIRC-(CIRC*(g.quota?pct:0)/100);if(!g.quota&&pct===0)off=CIRC;ring.setAttribute('stroke-dashoffset',String(off));}
  CD.push({el:c.querySelector('[data-cd]'),exp:g.expiry||0});
  var lk = c.querySelector('#links-'+gi);
  var lastKind = null;
  g.links.forEach(function(l){
    /* سرگروه هر کانفیگ: IP = اتصال مستقیم به آی‌پی کلادفلر، EX = خروجی مشخص، بقیه = اصلی */
    var kind = l.tag.indexOf('-IP-') > 0 ? 'ip' : (l.tag.indexOf('-EX-') > 0 ? 'ex' : 'main');
    if (kind !== lastKind) {
      var hd = document.createElement('div');
      var ktxt = kind === 'ip' ? 'اتصال مستقیم IP — برای وقتی دامنه باز نمی‌شود (سامسونگ/وای‌فای)' : (kind === 'ex' ? 'خروجی‌های ProxyIP — کشور هلند 🇳🇱 (برای مقصدهای پشت کلادفلر)' : 'کانفیگ‌های اصلی');
      var kcl = kind === 'ip' ? 'k-ip' : (kind === 'ex' ? 'k-ex' : '');
      hd.className = 'ltag ' + kcl;
      hd.innerHTML = '<span class="kind">' + (kind === 'ip' ? 'IP' : (kind === 'ex' ? 'EX' : 'اصلی')) + '</span><span>' + ktxt + '</span><span class="lbar"></span>';
      lk.appendChild(hd);
      lastKind = kind;
    }
    var d = document.createElement('div'); d.className='lb';
    d.innerHTML = '<code dir="ltr"></code>';
    d.querySelector('code').textContent = l.uri;
    var b1=document.createElement('span');b1.className='cp';b1.innerHTML='<svg class="icn"><use href="#i-qr"></use></svg>QR';
    b1.onclick=function(){
      var q=\$('qbox');q.innerHTML='';
      makeQr(l.uri,q);
      \$('mask').classList.remove('hide');
    };
    var b2=document.createElement('span');b2.className='cp';b2.innerHTML='<svg class="icn"><use href="#i-copy"></use></svg>کپی';
    b2.onclick=function(){copy(l.uri,'لینک کپی شد')};
    d.appendChild(b1);d.appendChild(b2);
    lk.appendChild(d);
  });
  box.appendChild(c);
});
tickCd();

/* ---------- v2.6: متصلین زنده (تازه‌سازی هر ۳۰ ثانیه) + پروکسی تلگرام ---------- */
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
        el.innerHTML='<i></i>متصل: '+faN(v)+' / '+faN((j.live[g.name]||{}).maxConn||5);
      });
    }).catch(function(){});
  }
  setInterval(tickLive,30000); setTimeout(tickLive,4000);
  /* ریپل دکمه‌ها */
  document.addEventListener('pointerdown',function(e){
    var b=e.target&&e.target.closest?e.target.closest('.btn,.cp'):null; if(!b)return;
    try{
      var r=b.getBoundingClientRect(); var s=document.createElement('span'); s.className='ripple';
      var d=Math.max(r.width,r.height); s.style.width=s.style.height=d+'px';
      s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';
      b.appendChild(s); setTimeout(function(){s.remove()},700);
    }catch(err){}
  },{passive:true});
  /* دکمه پروکسی تلگرام */
  var btn=document.getElementById('btn-subtg');
  var box=document.getElementById('subtg-result');
  if(btn) btn.onclick=function(){
    btn.disabled=true;
    btn.innerHTML='<svg class="icn" style="animation:spin 1s linear infinite"><use href="#i-refresh"/></svg>در حال تست سرورها…';
    fetch('/sub?token='+encodeURIComponent(tk)+'&tgproxy=1',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      btn.disabled=false;
      btn.innerHTML='<svg class="icn"><use href="#i-send"/></svg>🔄 ساخت پروکسی جدید تلگرام';
      if(!j||!j.ok||!j.proxy){ toast((j&&j.error)||'سروری پیدا نشد — دوباره بزنید'); return; }
      var p=j.proxy, lk=j.links||{};
      var ms=p.ms<0?0:p.ms; var cls=ms<150?'g':(ms<300?'m':'b'); var lbl=ms<150?'عالی':(ms<300?'خوب':'متوسط');
      box.style.display='';
      box.innerHTML='<div class="tg-host"><b>'+esc(p.server)+':'+p.port+'</b><span class="tg-ms '+cls+'">'+faN(ms)+' ms — '+lbl+'</span>'+(p.confirmed?'<span class="tg-ms g">✓ تأییدشده</span>':'')+'</div>'+
        '<div class="linkbox"><code dir="ltr">'+esc(lk.web||'')+'</code><span class="cp" data-x="'+esc(lk.web||'')+'">کپی لینک</span></div>'+
        '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn ghost" style="padding:8px 16px;font-size:13px" href="'+esc(lk.web||'#')+'" target="_blank">اتصال در تلگرام</a>'+
        '<span class="cp btn ghost" id="subtg-qr" style="padding:8px 16px;font-size:13px">QR</span></div>'+
        '<div class="qbox" id="subtg-qrbox" style="margin:10px auto 0;display:none;background:#fff;padding:10px;border-radius:10px"></div>';
      box.querySelectorAll('[data-x]').forEach(function(c){ c.onclick=function(){ copy(c.getAttribute('data-x'),'لینک پروکسی کپی شد'); }; });
      var qb=document.getElementById('subtg-qr');
      if(qb) qb.onclick=function(){
        var q=document.getElementById('subtg-qrbox'); q.style.display=q.style.display==='none'?'block':'none';
        if(q.style.display==='block'&&!q.innerHTML){ try{ makeQr(lk.web||'',q); }catch(e){ q.textContent='QR error'; } }
      };
      toast('پروکسی جدید آماده شد');
    }).catch(function(){
      btn.disabled=false;
      btn.innerHTML='<svg class="icn"><use href="#i-send"/></svg>🔄 ساخت پروکسی جدید تلگرام';
      toast('خطای شبکه — دوباره تلاش کنید');
    });
  };
})();

\$('mask').onclick = function(){ this.classList.add('hide') };
</script>
</body>
</html>`;
var yt = null;
var ge = 0;
var et = null;
var Rt = 0;
var ga = 45000;
var an = 45000;
var Ne = [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084];
var Oe = [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081];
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
  (Array.isArray(_0x2adf4a) ? _0x2adf4a : []).forEach(function (_0x2b0a67) {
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
    enabled: !0,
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
  let _0x4c835e = !1;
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
    let _0x1fb14c = (_0x5e47ee.UUID || "").split(",").map(function (_0x217f2b) {
      return _0x217f2b.trim().toLowerCase();
    }).filter(ve);
    let _0x257c6d = ["main", "user2", "user3", "user4", "user5"];
    _0x34a4e8 = {
      users: _0x1fb14c.slice(0, 5).map(function (_0x53dce2, _0x3b1f55) {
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
  let _0x107c18 = !1;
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
      let _0x1c74a4 = (Array.isArray(_0x5abe0f.uuids) ? _0x5abe0f.uuids : []).map(function (_0x2c4ae2) {
        return String(_0x2c4ae2).toLowerCase();
      }).filter(ve);
      if (!_0x1c74a4.length) {
        _0x1c74a4.push(crypto.randomUUID());
      }
      _0x48482d.users = _0x1c74a4.map(function (_0x29b051, _0x5083a3) {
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
  _0x50c866.setupMode = !1;
  yt = _0x50c866;
  ge = Date.now();
}
async function Ue(_0x5a2ecc, _0x314429) {
  let _0x240130 = await crypto.subtle.importKey("raw", ft.encode(String(_0x5a2ecc)), {
    name: "HMAC",
    hash: "SHA-256"
  }, !1, ["sign"]);
  let _0x16da44 = await crypto.subtle.sign("HMAC", _0x240130, ft.encode(String(_0x314429)));
  return _t(new Uint8Array(_0x16da44)).slice(0, 32);
}
async function He(_0x22904c) {
  let _0x37765f = Date.now() + 604800000;
  let _0x53c340 = await Ue(_0x22904c, _0x37765f);
  return "pauth=" + _0x37765f + "." + _0x53c340 + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800";
}
async function Ge(_0x2f064c, _0x5236e6) {
  if (!_0x5236e6.panelPass) {
    return !1;
  }
  let _0x55f30c = xr(_0x2f064c.headers.get("cookie")).pauth;
  if (!_0x55f30c) {
    return !1;
  }
  let _0x3e3f48 = _0x55f30c.indexOf(".");
  if (_0x3e3f48 < 1) {
    return !1;
  }
  let _0x48810e = +_0x55f30c.slice(0, _0x3e3f48);
  if (!_0x48810e || _0x48810e < Date.now()) {
    return !1;
  }
  let _0x2e22cc = await Ue(_0x5236e6.panelPass, _0x48810e);
  let _0x4ba0af = _0x55f30c.slice(_0x3e3f48 + 1);
  if (_0x2e22cc.length !== _0x4ba0af.length) {
    return !1;
  }
  let _0x366812 = 0;
  for (let _0x23ceaa = 0; _0x23ceaa < _0x2e22cc.length; _0x23ceaa++) {
    _0x366812 |= _0x2e22cc.charCodeAt(_0x23ceaa) ^ _0x4ba0af.charCodeAt(_0x23ceaa);
  }
  return _0x366812 === 0;
}
var Gt = new Map();
function ha(_0x5bf880) {
  let _0x34f205 = Gt.get(_0x5bf880);
  if (_0x34f205) {
    if (Date.now() - _0x34f205.t > 60000) {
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
var va = {
  "178.62.206.22": "nl22",
  "46.30.41.73": "nl73",
  "185.130.224.105": "nl105",
  "147.45.117.151": "nl151",
  "147.90.11.46": "nl146",
  "66.151.33.31": "nl31",
  "77.238.228.195": "nl195"
};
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
var xa = {
  NL: "هلند",
  IR: "ایران",
  DE: "آلمان",
  FR: "فرانسه",
  GB: "بریتانیا",
  US: "آمریکا",
  CA: "کانادا",
  SG: "سنگاپور",
  JP: "ژاپن",
  HK: "هنگ‌کنگ",
  KR: "کره جنوبی",
  TW: "تایوان",
  TR: "ترکیه",
  AE: "امارات",
  RU: "روسیه",
  RO: "رومانی",
  SE: "سوئد",
  FI: "فنلاند",
  NO: "نروژ",
  DK: "دانمارک",
  AT: "اتریش",
  BE: "بلژیک",
  IT: "ایتالیا",
  ES: "اسپانیا",
  PT: "پرتغال",
  PL: "لهستان",
  CH: "سوئیس",
  CZ: "چک",
  UA: "اوکراین",
  IN: "هند",
  BR: "برزیل",
  AU: "استرالیا",
  BG: "بلغارستان",
  GR: "یونان",
  HU: "مجارستان",
  SA: "عربستان",
  QA: "قطر",
  MY: "مالزی",
  ID: "اندونزی",
  VN: "ویتنام",
  TH: "تایلند",
  KZ: "قزاقستان",
  AM: "ارمنستان",
  GE: "گرجستان",
  AZ: "آذربایجان",
  LT: "لیتوانی",
  LV: "لتونی",
  EE: "استونی",
  AL: "آلبانی",
  RS: "صربستان",
  CY: "قبرس",
  IE: "ایرلند",
  IS: "ایسلند",
  LU: "لوکزامبورگ",
  NZ: "نیوزیلند",
  MX: "مکزیک",
  AR: "آرژانتین",
  ZA: "آفریقای جنوبی",
  EG: "مصر"
};
function ya(_0x3a1719) {
  if (!_0x3a1719 || _0x3a1719.length !== 2 || !/^[A-Za-z]{2}$/.test(_0x3a1719)) {
    return "";
  } else {
    return String.fromCodePoint(_0x3a1719.toUpperCase().charCodeAt(0) + 127397, _0x3a1719.toUpperCase().charCodeAt(1) + 127397);
  }
}
var Ve = new Map();
async function wa(_0x156013) {
  try {
    let _0x2163a0 = ((await (await fetch("https://1.1.1.1/dns-query?name=" + encodeURIComponent(_0x156013) + "&type=A", {
      headers: {
        accept: "application/dns-json"
      },
      signal: AbortSignal.timeout(4000)
    })).json()).Answer || []).filter(function (_0x195036) {
      return _0x195036.type === 1;
    }).map(function (_0x54d3d7) {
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
    signal: AbortSignal.timeout(6000)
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
  if (_0x1e43f8 && Date.now() - _0x1e43f8.t < 21600000) {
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
  (_0x37fc72.tlsPorts || []).forEach(function (_0x2982cb) {
    const _0x4a5e5b = {
      port: _0x2982cb,
      tls: !0
    };
    _0x3c892c.push(_0x4a5e5b);
  });
  (_0x37fc72.plainPorts || []).forEach(function (_0x5be14f) {
    const _0x2cd0d0 = {
      port: _0x5be14f,
      tls: !1
    };
    _0x3c892c.push(_0x2cd0d0);
  });
  if (Array.isArray(_0x2d40ce.ports) && _0x2d40ce.ports.length) {
    return _0x3c892c.filter(function (_0x12016d) {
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
  let _0x2f12b3 = (_0x2fcc98.find(function (_0xdcd07) {
    return _0xdcd07.tls;
  }) || {}).port || 0;
  if (_0x2f12b3) {
    for (let _0x29ca2d of be) {
      let _0xe03ce5 = "MASTER-YOUSEF" + _0x366716 + "-" + _0x6e1a63.name + "-IP-" + _0x29ca2d;
      _0xa3b5eb.push(Qt(_0x6e1a63.uuid, _0x29ca2d, _0x2f12b3, !0, _0x493ef6, _0xe03ce5, null, _0xa19ac));
    }
    let _0x4e2d6d = (_0x17a2f9.proxyips || []).slice(0, 4);
    for (let _0x25fa5a of _0x4e2d6d) {
      let _0x410aad = "MASTER-YOUSEF" + _0x366716 + "-" + _0x6e1a63.name + "-EX-" + ma(_0x25fa5a);
      _0xa3b5eb.push(Qt(_0x6e1a63.uuid, _0x493ef6, _0x2f12b3, !0, _0x493ef6, _0x410aad, "proxyip=" + encodeURIComponent(_0x25fa5a), _0xa19ac));
    }
  }
  return _0xa3b5eb;
}
function rn(_0x5d3e79) {
  return String(_0x5d3e79).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  let _0x12d190 = !1;
  let _0x45d526 = null;
  if (_0x7d33b7 === _0x4e57bb.subToken) {
    _0x12d190 = true;
  } else {
    _0x45d526 = _0x14fd9a.users.find(function (_0x43ece6) {
      return _0x43ece6.subToken === _0x7d33b7;
    });
  }
  if (!_0x12d190 && !_0x45d526) {
    _0x14fd9a = await I(_0x97a367, true);
    _0x45d526 = _0x14fd9a.users.find(function (_0x117239) {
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
    (_0x12d190 ? _0x14fd9a.users.filter(function (_0x3ecc66) {
      return _0x3ecc66.enabled !== !1;
    }) : [_0x45d526]).forEach(function (_0x5e9dfa) {
      _0x863f2a[_0x5e9dfa.name] = {
        conns: _0x309115[_0x5e9dfa.uuid] || 0,
        tunnels: _0x608edf[_0x5e9dfa.uuid] || 0,
        maxConn: _0x5e9dfa.maxConn || 10
      };
    });
    return g({
      ok: !0,
      live: _0x863f2a,
      t: Date.now()
    });
  }
  if (_0x4deea5.searchParams.get("tgproxy") === "1") {
    let _0x702a22 = await je(6, "");
    if (!_0x702a22.best) {
      return g({
        error: "هیچ سروری در دسترس نبود — دوباره تلاش کنید"
      }, 503);
    }
    let _0x39157e = Pe(_0x702a22.best.server, _0x702a22.best.port, _0x702a22.best.secret);
    return g({
      ok: !0,
      proxy: _0x702a22.best,
      links: _0x39157e,
      channel: _0x4e57bb.telegram || z,
      count: (_0x702a22.tested || []).filter(function (_0x549d7c) {
        return _0x549d7c.ok;
      }).length
    });
  }
  let _0x576b3e = _0x12d190 ? _0x14fd9a.users.filter(function (_0x2fa63d) {
    return _0x2fa63d.enabled !== !1;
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
      links: Fe(_0x50d164, _0x4e57bb, _0x57101a).map(function (_0x1b8182) {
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
    generatedAt: Math.floor(Date.now() / 30000) * 30000,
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
    let _0x780111 = "\"" + _t(new Uint8Array(_0x519d77)).slice(0, 32) + "\"";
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
        error: "تلاش زیاد — یک دقیقه صبر کنید"
      }, 429);
    }
    if (!_0x296f25.panelPass) {
      return g({
        error: "پنل هنوز راه‌اندازی نشده است"
      }, 400);
    }
    let _0x16c8b4 = await F(_0x363f75);
    const _0x1c92b1 = {
      ok: !0
    };
    if (_0x16c8b4 && _0x16c8b4.pass === _0x296f25.panelPass) {
      return g(_0x1c92b1, 200, {
        "set-cookie": await He(_0x296f25.panelPass)
      });
    } else {
      ba(_0x30ab63);
      return g({
        error: "رمز عبور اشتباه است"
      }, 401);
    }
  }
  if (_0x4b18e0 === "/api/setup" && _0x363f75.method === "POST") {
    if (!_0x296f25.setupMode) {
      return g({
        error: "راه‌اندازی قبلاً انجام شده است"
      }, 400);
    }
    if (!_0x54a0b5.KV) {
      return g({
        error: "برای ذخیره رمز باید فضای KV با نام KV به ورکر متصل باشد؛ یا متغیر PANEL_PASS را تعیین کنید"
      }, 400);
    }
    let _0x645812 = await F(_0x363f75);
    let _0x2f90a9 = String(_0x645812 && _0x645812.pass || "").trim();
    if (_0x2f90a9.length < 5 || _0x2f90a9.length > 64) {
      return g({
        error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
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
      ok: !0
    }, 200, {
      "set-cookie": await He(_0x2f90a9)
    });
  }
  const _0x390d95 = {
    ok: !0
  };
  if (_0x4b18e0 === "/api/logout" && _0x363f75.method === "POST") {
    return g(_0x390d95, 200, {
      "set-cookie": "pauth=; Path=/; Max-Age=0"
    });
  }
  if (!(await Ge(_0x363f75, _0x296f25))) {
    return g({
      error: "unauthorized"
    }, 401);
  }
  if (_0x4b18e0 === "/api/stats" && _0x363f75.method === "GET") {
    let _0x3937a1 = await $r(_0x54a0b5);
    Be(_0x54a0b5, _0xc352f7, 480000);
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
      let _0x28ae3c = _0x43fbcc.enabled !== !1 && (!_0x43fbcc.expiry || !(_0xb346f4 >= _0x43fbcc.expiry)) && (!(_0x43fbcc.quota > 0) || !(_0x552674 >= _0x43fbcc.quota));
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
        enabled: _0x43fbcc.enabled !== !1,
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
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    _0x5d412b = await I(_0x54a0b5, !0);
    let _0x516d7b = await F(_0x363f75);
    let _0x5be7b5 = String(_0x516d7b && _0x516d7b.name || "").trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(_0x5be7b5)) {
      return g({
        error: "نام کاربری: ۲ تا ۲۴ کاراکتر لاتین/عدد/خط تیره"
      }, 400);
    }
    if (_0x5d412b.users.some(function (_0xee783d) {
      return _0xee783d.name === _0x5be7b5;
    })) {
      return g({
        error: "این نام قبلاً ثبت شده است"
      }, 400);
    }
    if (_0x5d412b.users.length >= 200) {
      return g({
        error: "حداکثر ۲۰۰ کاربر"
      }, 400);
    }
    let _0x403c27 = Math.max(0, Math.min(1000000000000000, +_0x516d7b.quota || 0));
    let _0x21b1d2 = Math.max(0, Math.min(4102444800000, +_0x516d7b.expiry || 0));
    let _0x3779aa = Math.max(0, Math.min(10000, +_0x516d7b.speed || 0));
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
      ok: !0,
      user: _0x5720bb
    };
    return g(_0x4fe191);
  }
  let _0x40c183 = _0x4b18e0.match(/^\/api\/users\/([a-zA-Z0-9_-]{2,24})$/);
  if (_0x40c183) {
    let _0x137542 = _0x40c183[1];
    _0x5d412b = await I(_0x54a0b5, !0);
    let _0x2996d7 = _0x5d412b.users.findIndex(function (_0x12ff31) {
      return _0x12ff31.name === _0x137542;
    });
    if (_0x2996d7 < 0) {
      return g({
        error: "کاربر پیدا نشد"
      }, 404);
    }
    let _0x1461a9 = _0x5d412b.users[_0x2996d7];
    if (_0x363f75.method === "PUT") {
      if (!_0x54a0b5.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let _0x557699 = await F(_0x363f75);
      let _0x2b54a4 = Object.assign({}, _0x1461a9);
      if ("quota" in _0x557699) {
        _0x1461a9.quota = Math.max(0, Math.min(1000000000000000, +_0x557699.quota || 0));
      }
      if ("expiry" in _0x557699) {
        _0x1461a9.expiry = Math.max(0, Math.min(4102444800000, +_0x557699.expiry || 0));
      }
      if ("speed" in _0x557699) {
        _0x1461a9.speed = Math.max(0, Math.min(10000, +_0x557699.speed || 0));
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
        ok: !0,
        user: _0x1461a9
      };
      return g(_0x31bee3);
    }
    if (_0x363f75.method === "DELETE") {
      if (!_0x54a0b5.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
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
        ok: !0
      });
    }
    if (_0x363f75.method === "POST") {
      if (!_0x54a0b5.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let _0x1b0262 = await F(_0x363f75);
      let _0x4213f5 = _0x1b0262 && _0x1b0262.action || "";
      if (_0x4213f5 === "toggle") {
        _0x1461a9.enabled = _0x1461a9.enabled === !1;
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
          error: "عملیات نامشخص"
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
        ok: !0,
        user: _0x1461a9
      };
      return g(_0x188e82);
    }
  }
  if (_0x4b18e0 === "/api/userlinks" && _0x363f75.method === "GET") {
    let _0xe94812 = _0x41b814.searchParams.get("name") || "";
    let _0x5dc66f = _0x5d412b.users.find(function (_0x1ba77b) {
      return _0x1ba77b.name === _0xe94812;
    });
    if (!_0x5dc66f) {
      _0x5d412b = await I(_0x54a0b5, true);
      _0x5dc66f = _0x5d412b.users.find(function (_0x2d8afe) {
        return _0x2d8afe.name === _0xe94812;
      });
    }
    if (!_0x5dc66f) {
      return g({
        error: "کاربر پیدا نشد"
      }, 404);
    }
    let _0x38c52a = Fe(_0x5dc66f, _0x296f25, _0x41b814.hostname).map(function (_0x1bac97) {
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
    let _0x42b368 = (await F(_0x363f75)) || {};
    if (["tlsPorts", "plainPorts", "telegram", "subToken"].some(function (_0x1fcc8a) {
      return _0x1fcc8a in _0x42b368;
    })) {
      return g({
        error: "پورت‌ها، تلگرام و توکن اشتراک قفل هستند — فقط رمز، پروکسی‌ها و آی‌پی‌ها قابل تغییرند"
      }, 403);
    }
    if ("pass" in _0x42b368) {
      if (!_0x54a0b5.KV) {
        return g({
          error: "تغییر رمز نیازمند اتصال KV است"
        }, 400);
      }
      let _0x471e36 = String(_0x42b368.pass || "").trim();
      if (_0x471e36.length < 5 || _0x471e36.length > 64) {
        return g({
          error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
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
        ok: !0
      };
      return g(_0x1f3958);
    }
    if (Array.isArray(_0x42b368.proxyips) || Array.isArray(_0x42b368.addresses)) {
      if (!_0x54a0b5.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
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
        ok: !0,
        proxyips: _0x1eba4f.proxyips,
        addresses: _0x1eba4f.addresses
      };
      return g(_0x130fb9);
    }
    if ("theme" in _0x42b368) {
      let _0x18fa8d = Yt(_0x42b368.theme);
      if (!_0x18fa8d) {
        return g({
          error: "تم نامعتبر است"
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
        ok: !0,
        theme: _0x18fa8d
      };
      return g(_0x2f5e27);
    }
    return g({
      error: "درخواست نامعتبر است"
    }, 400);
  }
  if (_0x4b18e0 === "/api/secret" && _0x363f75.method === "POST") {
    if (!_0x54a0b5.KV) {
      return g({
        error: "این عملیات نیازمند KV است"
      }, 400);
    }
    let _0x1d2556 = await F(_0x363f75);
    if (_0x1d2556.action === "pass") {
      let _0x2b333 = String(_0x1d2556.value || "").trim();
      if (_0x2b333.length < 5 || _0x2b333.length > 64) {
        return g({
          error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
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
        ok: !0
      };
      return g(_0x57ca06);
    }
    if (_0x1d2556.action === "subtoken") {
      return g({
        error: "تغییر توکن اشتراک مدیر قفل شده است"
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
    await Promise.all(_0x11a1fd.map(async function (_0x24f808) {
      _0x24248f[_0x24f808] = await ka(_0x24f808);
    }));
    return g({
      ok: !0,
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
      } catch {}
      return g({
        ok: !0,
        ms: Date.now() - _0x4d2703
      });
    } catch (_0x22a1c4) {
      return g({
        ok: !1,
        err: String(_0x22a1c4 && _0x22a1c4.message || _0x22a1c4)
      });
    }
  }
  if (_0x4b18e0 === "/api/mtproto" && _0x363f75.method === "POST") {
    let _0x1622c6 = (await F(_0x363f75)) || {};
    let _0x43f6ee = Math.max(1, Math.min(10, +_0x1622c6.count || 6));
    let _0x2e48fa = await je(_0x43f6ee, _0x1622c6.avoid || "");
    if (!_0x2e48fa.best) {
      return g({
        error: "سروری در دسترس نبود — دوباره تلاش کنید"
      }, 503);
    }
    let _0x52d9e0 = Pe(_0x2e48fa.best.server, _0x2e48fa.best.port, _0x2e48fa.best.secret);
    const _0xb58964 = {
      ok: !0,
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
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    let _0x26fc2d = (await F(_0x363f75)) || {};
    const _0x412f13 = {
      drop_pending_updates: !1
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
        ok: !0,
        connected: !1
      });
    }
    if (_0x26fc2d.action === "reset-admin") {
      _0x296f25.tgBotAdmin = 0;
      await W(_0x54a0b5, _0x296f25);
      return g({
        ok: !0,
        admin: 0
      });
    }
    let _0x499914 = pa(_0x26fc2d.token);
    if (!/^\d{2,}:[0-9A-Za-z_\-]{20,}$/.test(_0x499914)) {
      return g({
        error: "فرمت توکن درست نیست — توکن واقعی شکل 123456789:AAHxxx است و دونقطه دارد؛ آن را کامل و بدون تغییر از @BotFather کپی کنید"
      }, 400);
    }
    let _0x158e27 = await rt(_0x499914, "getMe", {});
    if (!_0x158e27.ok || !_0x158e27.result) {
      return g({
        error: "تلگرام این توکن را قبول نکرد: " + (_0x158e27.error || "نامشخص")
      }, 400);
    }
    let _0x29218e = pt(16);
    let _0x5e60ed = pt(24);
    let _0x504f72 = _0x41b814.origin + "/tgbot/" + _0x29218e;
    let _0x2623b0 = await rt(_0x499914, "setWebhook", {
      url: _0x504f72,
      secret_token: _0x5e60ed,
      allowed_updates: ["message", "callback_query"],
      drop_pending_updates: !0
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
          text: "✅ ربات پنل MASTER YOUSEF مجدداً وصل شد.\nبرای وضعیت پنل /status بزنید."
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
        error: "ثبت webhook ناموفق بود: " + (_0x2623b0.error || "نامشخص")
      }, 400);
    }
  }
  return g({
    error: "not found"
  }, 404);
}
var Sa = {
  "worker.js": "asset:worker.js",
  "readme.md": "asset:readme.md"
};
var Ma = "asset:info";
var Ta = "<!doctype html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>پنل MASTER YOUSEF — دانلود فایل نصب</title>\n<style>\n:root{--bg0:#070505;--bg1:#0e0707;--card:rgba(30,14,14,.8);--line:rgba(212,175,55,.22);--acc:#8b1a1a;--acc2:#c01830;--accLt:#f0d060;--txt:#f5ecd6;--mut:#b8a47a}\n*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:'Segoe UI',Tahoma,Vazirmatn,sans-serif;background:radial-gradient(1200px 700px at 70% -10%,rgba(212,175,55,.18),transparent 60%),radial-gradient(900px 600px at 10% 110%,rgba(177,18,38,.16),transparent 55%),linear-gradient(180deg,var(--bg0),var(--bg1));min-height:100vh;color:var(--txt);display:flex;align-items:flex-start;justify-content:center;padding:28px 14px}\n.wrap{width:100%;max-width:680px}\n.hero{text-align:center;padding:26px 8px 18px}\n.logo{width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;font-size:34px;margin:0 auto 14px;box-shadow:0 10px 34px rgba(177,18,38,.45)}\nh1{font-size:22px;font-weight:800;background:linear-gradient(135deg,#fff7dc,#f0d060 55%,#d4af37);-webkit-background-clip:text;background-clip:text;color:transparent}\n.sub{color:var(--mut);font-size:13px;margin-top:8px;line-height:1.9}\n.chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}\n.chip{background:rgba(212,175,55,.1);border:1px solid var(--line);color:var(--accLt);font-size:11.5px;padding:5px 12px;border-radius:999px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin-top:14px;backdrop-filter:blur(8px)}\n.card h2{font-size:15px;font-weight:700;margin-bottom:12px;display:flex;align-items:center;gap:8px}\n.btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:14px 16px;border-radius:13px;font-size:14.5px;font-weight:700;text-decoration:none;transition:filter .15s}\n.btn:hover{filter:brightness(1.12)}\n.btn-p{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;box-shadow:0 8px 26px rgba(177,18,38,.4)}\n.btn-s{background:rgba(212,175,55,.08);border:1px solid var(--line);color:var(--accLt);margin-top:10px}\n.btn .bnote{font-weight:400;font-size:11.5px;opacity:.85}\nol{padding-right:20px;color:var(--txt);font-size:13.5px;line-height:2.2}\nol b{color:var(--accLt)}\n.note{background:rgba(212,175,55,.06);border:1px dashed rgba(212,175,55,.3);border-radius:12px;padding:10px 14px;font-size:12px;color:var(--accLt);line-height:2;margin-top:14px}\n.tg{background:linear-gradient(135deg,#229ED9,#1a7fb0)}\n.foot{text-align:center;color:var(--mut);font-size:11.5px;padding:20px 0 8px;line-height:2}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <div class=\"hero\">\n    <div class=\"logo\">👑</div>\n    <h1>پنل MASTER YOUSEF — دانلود فایل نصب</h1>\n    <div class=\"sub\">آینه‌ی رسمی دانلود فایل <b>worker.js</b> — همیشه در دسترس، حتی وقتی گیت‌هاب باز نمی‌شود</div>\n    <div class=\"chips\"><span class=\"chip\">نسخه @@VER@@</span><span class=\"chip\">حجم @@SIZE@@</span><span class=\"chip\">بیلد @@BUILT@@</span><span class=\"chip\">🇳🇱 خروجی هلند</span></div>\n  </div>\n  <div class=\"card\">\n    <h2>⬇️ فایل نصب</h2>\n    <a class=\"btn btn-p\" href=\"/gh/worker.js\" download=\"master-yousef-worker.js\">دانلود worker.js <span class=\"bnote\">(@@SIZE@@)</span></a>\n    <a class=\"btn btn-s\" href=\"/gh/readme.md\" target=\"_blank\">📄 مشاهده راهنمای کامل (README)</a>\n  </div>\n  <div class=\"card\">\n    <h2>🤖 نصب با هوش مصنوعی z.ai — فقط ۳ قدم</h2>\n    <ol>\n      <li>به <b>dash.cloudflare.com</b> بروید و یک <b>API Token</b> بسازید (مجوزها: <b>Workers Scripts : Edit</b> و <b>Workers KV Storage : Edit</b>).</li>\n      <li>وارد <b>z.ai</b> شوید و فایل <b>worker.js</b> را به همراه توکن کلادفلر به هوش مصنوعی بدهید.</li>\n      <li>به آن بگویید: <b>«پنل را برایم بالا بیاور و لینک بده»</b> — بقیه‌ی کار با هوش مصنوعی است.</li>\n    </ol>\n  </div>\n  <div class=\"card\">\n    <h2>📢 کانال رسمی</h2>\n    <a class=\"btn tg\" href=\"@@TG@@\" target=\"_blank\">✈️ عضویت در کانال تلگرام</a>\n  </div>\n  <div class=\"note\">💡 اگر گیت‌هاب برای شما خطای <b>404</b> نشان می‌دهد، مشکل از فایل نیست — حساب گیت‌هابِ صاحب ریپو ممکن است موقتاً برای بازدیدکنندگان مخفی شده باشد. از همین صفحه همیشه می‌توانید آخرین نسخه را دانلود کنید.</div>\n  <div class=\"foot\">MASTER YOUSEF Panel v@@VER@@ — اجرا روی Cloudflare Workers</div>\n</div>\n</body>\n</html>";
async function Ba(_0x587aeb) {
  let _0x59bc41 = null;
  try {
    _0x59bc41 = JSON.parse((await _0x587aeb.KV.get(Ma)) || "null");
  } catch {
    _0x59bc41 = null;
  }
  let _0x530465 = _0x59bc41 && _0x59bc41.version || N;
  let _0x1abb73 = _0x59bc41 && _0x59bc41.workerSize ? (_0x59bc41.workerSize / 1048576).toFixed(2) + " MB" : "—";
  let _0x3f6274 = _0x59bc41 && _0x59bc41.builtAt || "—";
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
    return new Response("فایل هنوز در مخزن دانلود بارگذاری نشده است — کمی بعد دوباره تلاش کنید.", {
      status: 503,
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  }
  let _0x4a2acb = _0x55622a === "asset:worker.js";
  const _0x342cba = {
    "content-type": _0x4a2acb ? "application/javascript; charset=utf-8" : "text/markdown; charset=utf-8",
    "content-disposition": _0x4a2acb ? "attachment; filename=\"master-yousef-worker.js\"" : "inline; filename=\"README.md\"",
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
      ok: !0
    };
    return g(_0x243cfc);
  }
  try {
    await Ka(_0x26ed55, _0x32aa00, _0x31ca71);
  } catch (_0x47ae48) {
    console.log("[master-yousef] tgbot err " + (_0x47ae48 && _0x47ae48.message || _0x47ae48));
  }
  const _0xa7a705 = {
    ok: !0
  };
  return g(_0xa7a705);
}
var O = [{
  u: "vpnstan1",
  t: "کانال رسمی MASTER YOUSEF"
}];
var Xt = "Kmnbvczx0090";
var X = [{
  e: "👑",
  role: "سازنده ربات و پنل MASTER YOUSEF",
  id: "Kmnbvczx0090"
}];
var V = {
  quota: 5368709120,
  days: 20,
  label: "۵ گیگابایت",
  daysLabel: "۲۰ روز"
};
var A = 100;
var Xe = 3;
var ut = [{
  q: "بزرگ‌ترین سیاره‌ی منظومه‌ی شمسی کدام است؟",
  a: ["مشتری", "زمین", "مریخ", "زهره"],
  c: 0
}, {
  q: "کدام پروتکل برای عبور از تحریم و فیلترینگ ساخته شد؟",
  a: ["FTP", "VLESS", "SMTP", "SNMP"],
  c: 1
}, {
  q: "پایتخت ژاپن کدام شهر است؟",
  a: ["اوساکا", "کیوتو", "توکیو", "سئول"],
  c: 2
}, {
  q: "سازندگان پیام‌رسان تلگرام اهل کدام کشور هستند؟",
  a: ["روسیه", "آمریکا", "آلمان", "ترکیه"],
  c: 0
}, {
  q: "سریع‌ترین حیوان خشکی کدام است؟",
  a: ["شیر", "اسب", "آهو", "یوزپلنگ"],
  c: 3
}, {
  q: "تخصص اصلی شرکت Cloudflare چیست؟",
  a: ["بازی موبایلی", "زیرساخت وب و CDN", "شبکه‌ی اجتماعی", "فروشگاه آنلاین"],
  c: 1
}, {
  q: "هر تیم فوتبال چند بازیکن در زمین دارد؟",
  a: ["۹", "۱۰", "۱۱", "۱۲"],
  c: 2
}, {
  q: "V2Ray به کدام دسته از نرم‌افزارها تعلق دارد؟",
  a: ["ابزار پروکسی و فیلترشکن", "مجموعه‌ی آفیس", "بازی آنلاین", "سیستم‌عامل"],
  c: 0
}, {
  q: "بزرگ‌ترین اقیانوس جهان کدام است؟",
  a: ["اطلس", "هند", "منجمد شمالی", "آرام"],
  c: 3
}, {
  q: "کدام‌یک جزیره نیست؟",
  a: ["قبرس", "هلند", "بحرین", "مالت"],
  c: 1
}];
function v(_0x4a85fa) {
  return String(_0x4a85fa).replace(/[0-9]/g, function (_0x57d31a) {
    return "۰۱۲۳۴۵۶۷۸۹"[+_0x57d31a];
  });
}
function Aa(_0xa03ea9) {
  _0xa03ea9 = +_0xa03ea9 || 0;
  if (_0xa03ea9 >= 1073741824) {
    return v((_0xa03ea9 / 1073741824).toFixed(2)) + " گیگابایت";
  } else if (_0xa03ea9 >= 1048576) {
    return v((_0xa03ea9 / 1048576).toFixed(1)) + " مگابایت";
  } else if (_0xa03ea9 >= 1024) {
    return v((_0xa03ea9 / 1024).toFixed(1)) + " کیلوبایت";
  } else {
    return v(_0xa03ea9) + " بایت";
  }
}
function Ea(_0x147286) {
  try {
    return v(new Date(_0x147286 + 12600000).toISOString().slice(0, 10).replace(/-/g, "/"));
  } catch {
    return "—";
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
    _0xeb13c7 += _0x4f0f2a < _0x8d3d4b ? "▰" : "▱";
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
        ok: !1,
        total: _0x56813a,
        add: 0
      };
    }
  } else {
    return {
      ok: !1,
      total: _0x56813a,
      add: 0
    };
  }
  const _0x2885b0 = {
    ok: !0,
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
    return "\n\n🏆 بردی! (ذخیره‌ی امتیاز موقتاً ممکن نشد — چند لحظه بعد دوباره بازی کن)";
  }
  let _0x121e43 = "\n\n🏆 <b>بردی! +" + v(_0x38db10.add) + " امتیاز</b> — مجموع: " + v(_0x38db10.total) + " از " + v(A) + "\n" + vt(_0x38db10.total, A);
  if (_0x38db10.total >= A) {
    _0x121e43 += "\n🎉 امتیازت کامل شد! حالا از منو «🎁 دریافت کانفیگ رایگان» را بزن.";
  }
  return _0x121e43;
}
function Ye(_0x3b4622) {
  let _0x2b57a5 = String(_0x3b4622 && _0x3b4622.message || _0x3b4622 || "");
  if (_0x2b57a5.indexOf("10048") > -1 || _0x2b57a5.indexOf("limit") > -1 || _0x2b57a5.indexOf("KV") > -1) {
    return "سهمیه‌ی ذخیره‌سازی امروز پر شده است — فردا دوباره امتحان کن.";
  } else {
    return "ساخت کانفیگ ناموفق بود — چند لحظه بعد دوباره تلاش کن.";
  }
}
function ja() {
  let _0x7be121 = [];
  for (let _0x86ec0 = 0; _0x86ec0 < O.length; _0x86ec0 += 2) {
    _0x7be121.push(O.slice(_0x86ec0, _0x86ec0 + 2).map(function (_0x146b43) {
      return {
        text: "📢 " + _0x146b43.t,
        url: "https://t.me/" + _0x146b43.u
      };
    }));
  }
  _0x7be121.push([{
    text: "✅ عضو شدم",
    callback_data: "joined"
  }, {
    text: "🔄 بررسی مجدد",
    callback_data: "joined"
  }]);
  return {
    inline_keyboard: _0x7be121
  };
}
function Ra(_0x2bcb05) {
  let _0x41bbc3 = "🔐 <b>سلام " + Z(_0x2bcb05) + " عزیز!</b>\n\n";
  _0x41bbc3 += "برای ورود به ربات <b>MASTER YOUSEF</b> باید واقعاً در کانال زیر عضو شوی:\n\n";
  O.forEach(function (_0x132622, _0x4b3027) {
    _0x41bbc3 += v(_0x4b3027 + 1) + "️⃣ " + _0x132622.t + " — @" + _0x132622.u + "\n";
  });
  _0x41bbc3 += "\n⚠️ عضویت شما مستقیماً بررسی می‌شود — بدون عضویت واقعی در کانال، دکمه‌ی «عضو شدم» عبور نمی‌کند.\n";
  _0x41bbc3 += "\nبعد از عضویت، دکمه‌ی <b>«✅ عضو شدم»</b> را بزن.";
  return _0x41bbc3;
}
function Ze(_0x5b066c, _0x37670e) {
  let _0x465721 = [[{
    text: "🎁 دریافت کانفیگ رایگان",
    callback_data: "freecfg"
  }], [{
    text: "🏆 امتیاز من",
    callback_data: "score"
  }, {
    text: "📋 کانفیگ من",
    callback_data: "mycfg"
  }], [{
    text: "🎮 سرگرمی و بازی",
    callback_data: "games"
  }], [{
    text: "🆘 پشتیبانی",
    callback_data: "support"
  }, {
    text: "👥 سازندگان",
    callback_data: "builders"
  }]];
  if (_0x37670e) {
    _0x465721.push([{
      text: "📊 وضعیت پنل",
      callback_data: "status"
    }, {
      text: "🆔 شناسه من",
      callback_data: "myid"
    }]);
  }
  _0x465721.push([{
    text: "📢 کانال رسمی MASTER YOUSEF",
    url: _0x5b066c.telegram || z
  }]);
  return {
    inline_keyboard: _0x465721
  };
}
function zt(_0x3ceae7, _0x4bea3e, _0x32f259) {
  let _0x5cf1fd = at(_0x32f259);
  let _0x397b1b = "✨ <b>سلام " + Z(_0x3ceae7) + (_0x4bea3e ? " (مدیر)" : "") + " عزیز!</b>\n\n";
  _0x397b1b += "به ربات رسمی <b>پنل MASTER YOUSEF</b> خوش آمدی 🛡️\n\n";
  _0x397b1b += "🏆 امتیاز تو: <b>" + v(_0x5cf1fd) + "</b> از " + v(A) + "  " + vt(_0x5cf1fd, A) + "\n";
  _0x397b1b += "🎁 با " + v(A) + " امتیاز، کانفیگ رایگان <b>" + V.label + " و " + V.daysLabel + "</b> می‌گیری\n";
  _0x397b1b += "🎮 هر برد در بازی‌ها = ۱ تا ۳ امتیاز شانسی\n";
  _0x397b1b += "🆘 هر سوالی داشتی، پشتیبانی پاسخگو است\n\n";
  _0x397b1b += "از منوی زیر انتخاب کن 👇";
  return _0x397b1b;
}
function Da(_0x22a753) {
  let _0x5845c5 = at(_0x22a753);
  return "🎮 <b>سرگرمی و بازی</b>\n\n🏆 امتیاز تو: <b>" + v(_0x5845c5) + "</b> از " + v(A) + "  " + vt(_0x5845c5, A) + "\n\n💡 هر برد = ۱ تا ۳ امتیاز شانسی — با " + v(A) + " امتیاز کانفیگ رایگان بگیر!\n\nیکی را انتخاب کن 👇";
}
function Je(_0x4f419e) {
  let _0x3c28a0 = Math.max(0, _0x4f419e);
  let _0x23f3f5 = Math.max(0, A - _0x3c28a0);
  let _0x29e10e = "🏆 <b>امتیاز من</b>\n\n";
  _0x29e10e += vt(_0x3c28a0, A) + "\n";
  _0x29e10e += "⭐ امتیاز تو: <b>" + v(_0x3c28a0) + "</b> از " + v(A) + "\n\n";
  if (_0x3c28a0 >= A) {
    _0x29e10e += "🎉 تبریک! امتیاز کافی داری — کانفیگ رایگان " + V.label + " و " + V.daysLabel + " باز شده است!\n";
  } else {
    _0x29e10e += "🔒 برای باز شدن کانفیگ رایگان، <b>" + v(_0x23f3f5) + " امتیاز</b> دیگر لازم داری.\n";
  }
  _0x29e10e += "\n💡 هر برد در بازی‌ها = ۱ تا ۳ امتیاز شانسی\n💡 کوئیز دانش سریع‌ترین راه امتیاز گرفتن است (هر جواب درست امتیاز دارد!)";
  return _0x29e10e;
}
function tr() {
  return {
    inline_keyboard: [[{
      text: "🎮 بازی و امتیاز گرفتن",
      callback_data: "games"
    }], [{
      text: "🎁 دریافت کانفیگ",
      callback_data: "freecfg"
    }, {
      text: "🏠 منوی اصلی",
      callback_data: "menu"
    }]]
  };
}
function Ia(_0x3dbb16) {
  let _0x2719be = Math.max(0, _0x3dbb16);
  let _0x2efaad = Math.max(0, A - _0x2719be);
  let _0x50697a = "🔒 <b>دریافت کانفیگ رایگان با امتیاز باز می‌شود!</b>\n\n";
  _0x50697a += vt(_0x2719be, A) + "\n";
  _0x50697a += "⭐ امتیاز تو: <b>" + v(_0x2719be) + "</b> از " + v(A) + "\n\n";
  if (_0x2719be <= 0) {
    _0x50697a += "❌ امتیاز تو هنوز صفر است — با بازی‌های ربات امتیاز جمع کن!\n";
  } else {
    _0x50697a += "🎯 تا باز شدن کانفیگ، <b>" + v(_0x2efaad) + " امتیاز</b> دیگر لازم داری.\n";
  }
  _0x50697a += "\n💡 هر برد = ۱ تا ۳ امتیاز شانسی. برو سراغ بازی‌ها 👇";
  return _0x50697a;
}
function Na() {
  return {
    inline_keyboard: [[{
      text: "🎮 بازی و امتیاز گرفتن",
      callback_data: "games"
    }], [{
      text: "🏆 امتیاز من",
      callback_data: "score"
    }, {
      text: "🏠 منوی اصلی",
      callback_data: "menu"
    }]]
  };
}
function tt() {
  return {
    inline_keyboard: [[{
      text: "🎲 تاس",
      callback_data: "g_dice"
    }, {
      text: "🪙 شیر یا خط",
      callback_data: "g_coin"
    }], [{
      text: "🏀 بسکتبال",
      callback_data: "g_bball"
    }, {
      text: "🎯 دارت",
      callback_data: "g_dart"
    }], [{
      text: "🎳 بولینگ",
      callback_data: "g_bowl"
    }, {
      text: "🎰 اسلات",
      callback_data: "g_slot"
    }], [{
      text: "✊ سنگ کاغذ قیچی",
      callback_data: "g_rps"
    }, {
      text: "🔢 حدس عدد",
      callback_data: "g_num"
    }], [{
      text: "🧠 کوئیز دانش",
      callback_data: "g_quiz"
    }], [{
      text: "🏆 امتیاز من",
      callback_data: "score"
    }, {
      text: "🏠 منوی اصلی",
      callback_data: "menu"
    }]]
  };
}
function er(_0x3154d4, _0xca6431) {
  return {
    inline_keyboard: [[{
      text: "📄 صفحه‌ی اشتراک",
      url: _0x3154d4 + "/sub?token=" + _0xca6431 + "&web=1"
    }], [{
      text: "📖 راهنمای اتصال",
      callback_data: "guide"
    }, {
      text: "🏠 منوی اصلی",
      callback_data: "menu"
    }]]
  };
}
function rr(_0xeb3a02, _0x5200d8) {
  let _0x5096f6 = ut[_0xeb3a02];
  return "🧠 <b>سؤال " + v(_0xeb3a02 + 1) + " از " + v(ut.length) + "</b> (کوئیز: " + v(_0x5200d8) + ")\n\n" + Z(_0x5096f6.q);
}
function ar(_0x9775fc, _0x2a2b04) {
  let _0x377e87 = ut[_0x9775fc].a.map(function (_0x12b4f0, _0x58ae49) {
    return [{
      text: _0x12b4f0,
      callback_data: "qza:" + _0x9775fc + ":" + _0x2a2b04 + ":" + _0x58ae49
    }];
  });
  _0x377e87.push([{
    text: "🏠 منوی اصلی",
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
  let _0x5e9870 = await Promise.all(O.map(function (_0x4bd8cd) {
    return rt(_0x3aec14, "getChatMember", {
      chat_id: "@" + _0x4bd8cd.u,
      user_id: _0x372675
    }).catch(function () {
      const _0x31bf20 = {
        ok: !1,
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
  let _0x36413b = await Promise.all(O.map(function (_0x4d4d8a) {
    return rt(_0xd36d86, "getChatMember", {
      chat_id: "@" + _0x4d4d8a.u,
      user_id: _0xffa2dd
    }).catch(function () {
      const _0x4096c0 = {
        ok: !1,
        error: "network"
      };
      return _0x4096c0;
    });
  }));
  return O.map(function (_0x18440b, _0x4289cf) {
    let _0x4a81c5 = _0x36413b[_0x4289cf];
    if (_0x4a81c5.ok && _0x4a81c5.result && _0x4a81c5.result.status) {
      let _0x421c63 = _0x4a81c5.result.status;
      let _0x267a3a = _0x421c63 === "member" || _0x421c63 === "administrator" || _0x421c63 === "creator";
      const _0x79f043 = {
        u: _0x18440b.u,
        ok: !0,
        gate: !0,
        member: _0x267a3a,
        status: _0x421c63
      };
      return _0x79f043;
    }
    return {
      u: _0x18440b.u,
      ok: !1,
      gate: !1,
      nc: nr(_0x4a81c5.error),
      err: _0x4a81c5.error || ""
    };
  });
}
function Ha(_0x578bfc) {
  let _0x54d9f5 = "🛠 <b>وضعیت اتصال ربات به کانال‌ها</b>\n\n";
  _0x54d9f5 += "تا وقتی ربات داخل هر ۴ کانال اضافه نشود، تلگرام اجازه‌ی بررسی عضویت نمی‌دهد و گیت همه را بلاک می‌کند.\n\n";
  _0x54d9f5 += "<b>راه اتصال (برای هر کانال ❌):</b>\n";
  _0x54d9f5 += "1️⃣ کانال را باز کن → روی نام کانال بزن\n";
  _0x54d9f5 += "2️⃣ «مدیریت کانال» → Administrators\n";
  _0x54d9f5 += "3️⃣ «افزودن مدیر» → جستجو: @" + _0x578bfc + "\n";
  _0x54d9f5 += "4️⃣ دسترسی‌ها پیش‌فرض بماند → ذخیره\n\n";
  _0x54d9f5 += "بعد از هر کانال، دوباره <code>/gate</code> را بزن تا ✅ شود.";
  return _0x54d9f5;
}
async function Ga(_0x5482af, _0x5391f0) {
  let _0x565160 = await st(_0x5482af, le(_0x5391f0), 1);
  if (!_0x565160.ok || !_0x565160.v || !_0x565160.v.name) {
    return null;
  }
  let _0x18097e = (await I(_0x5482af)).users.find(function (_0x47c166) {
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
      err: "پنل به فضای KV وصل نیست — از تنظیمات پنل اتصال KV را بررسی کنید."
    };
  }
  let _0x4adb90 = await I(_0x1fa685, !0);
  if (_0x4adb90.users.length >= 200) {
    return {
      err: "ظرفیت پنل پر است (حداکثر ۲۰۰ کاربر)."
    };
  }
  let _0x23dc2e = -1;
  let _0x2c3647 = !1;
  _0x4adb90.users.forEach(function (_0xb1cbf0) {
    let _0x1d71f2 = /^tst(\d*)$/i.exec(_0xb1cbf0.name);
    if (_0x1d71f2) {
      if (_0x1d71f2[1] === "") {
        _0x2c3647 = !0;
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
    if (_0x4adb90.users.some(function (_0x4b58c1) {
      return _0x4b58c1.name.toLowerCase() === _0x188554.toLowerCase();
    })) {
      let _0x4950c9 = /^tst(\d+)$/i.exec(_0x188554);
      _0x188554 = "tst" + ((_0x4950c9 ? parseInt(_0x4950c9[1], 10) : 0) + 1);
      continue;
    }
    let _0x39fb9f = bt(_0x188554, null, {
      quota: V.quota,
      expiry: Date.now() + V.days * 86400000,
      note: "ربات تلگرام: " + _0x57339,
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
    if (!(await I(_0x1fa685, !0)).users.some(function (_0x3d3e72) {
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
      ok: !0,
      rec: _0x251215
    };
    return _0x49ce2f;
  }
  return {
    err: "ساخت نام یکتا ممکن نشد — چند لحظه بعد دوباره تلاش کن."
  };
}
async function ir(_0x52d8fb, _0x29dc1e, _0x453ea2) {
  let _0x323e2b = _0x29dc1e.exp ? Math.max(0, Math.ceil((_0x29dc1e.exp - Date.now()) / 86400000)) : 0;
  let _0x1cdbcb = 0;
  try {
    let _0x452b06 = await nt(_0x52d8fb, _0x29dc1e.uuid);
    _0x1cdbcb = _0x452b06.up + _0x452b06.down;
  } catch {}
  let _0x4c8ccf = _0x453ea2 ? "🎁 <b>کانفیگ رایگان شما آماده شد!</b> 🎉\n" : "📋 <b>کانفیگ رایگان شما</b>\n";
  _0x4c8ccf += "━━━━━━━━━━━━━━━━━━\n";
  _0x4c8ccf += "📛 نام: <code>" + Z(_0x29dc1e.name) + "</code>\n";
  _0x4c8ccf += "📊 حجم: " + V.label + " — مصرف‌شده: " + Aa(_0x1cdbcb) + "\n";
  _0x4c8ccf += "📅 اعتبار: " + V.daysLabel + " — انقضا: " + Ea(_0x29dc1e.exp) + " (" + v(_0x323e2b) + " روز مانده)\n";
  _0x4c8ccf += "🔗 لینک اشتراک:\n<code>" + Z(_0x29dc1e.subUrl) + "</code>\n\n";
  _0x4c8ccf += _0x453ea2 ? "💡 لینک را کپی کن و با «📖 راهنمای اتصال» وصل شو." : "💡 هر کاربر فقط یک کانفیگ رایگان دارد.";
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
      text: "❌ ارسال بازی ناموفق بود — دوباره امتحان کن.",
      reply_markup: _0x18a5d9
    });
  }
  let _0x36b99d = _0x37ef32.result.dice.value || 0;
  let _0x3ce848 = !1;
  let _0x5de2e4;
  if (_0x41675b === "dice") {
    _0x3ce848 = _0x36b99d >= 5;
    _0x5de2e4 = _0x36b99d === 6 ? "🎲 شش آوردی! چه شانسی 🔥" : _0x3ce848 ? "🎲 تاس تو: " + v(_0x36b99d) + " — برد! 👏" : "🎲 تاس تو: " + v(_0x36b99d) + " — بدشانسی 😅";
  } else if (_0x41675b === "coin") {
    _0x3ce848 = _0x36b99d === 1;
    _0x5de2e4 = _0x3ce848 ? "🪙 شیر (رو)! بردی 🎉" : "🪙 خط (پشت)! این دست نه 😅";
  } else if (_0x41675b === "bball") {
    _0x3ce848 = _0x36b99d === 4 || _0x36b99d === 5;
    _0x5de2e4 = _0x3ce848 ? "🏀 گوووول! پرتاب عالی 🔥" : "🏀 نشد که نشد 😅 — دوباره پرتاب کن";
  } else if (_0x41675b === "dart") {
    _0x3ce848 = _0x36b99d >= 4;
    _0x5de2e4 = _0x36b99d === 6 ? "🎯 خال‌خالی! تیرانداز حرفه‌ای 🔥" : _0x3ce848 ? "🎯 امتیاز دارت: " + v(_0x36b99d) + " — تیرت نشست 👏" : "🎯 امتیاز دارت: " + v(_0x36b99d) + " — دور از مرکز 😅";
  } else if (_0x41675b === "bowl") {
    _0x3ce848 = _0x36b99d >= 4;
    _0x5de2e4 = _0x36b99d === 6 ? "🎳 استرایک! همه‌ی پین‌ها افتادند 🔥" : _0x3ce848 ? "🎳 امتیاز بولینگ: " + v(_0x36b99d) + " — پرتاب خوب 👏" : "🎳 امتیاز بولینگ: " + v(_0x36b99d) + " — پین‌ها ایستادند 😅";
  } else {
    _0x3ce848 = _0x36b99d === 64;
    _0x5de2e4 = _0x36b99d === 64 ? "🎰 جکپـووووت! سه‌تای یکسان 🤑🎉" : "🎰 اسلات: " + v(_0x36b99d) + " — جکپات = ۶۴";
  }
  if (_0x3ce848) {
    let _0x57b3e4 = await Dt(_0x5d0379, _0x1e66b2);
    _0x5de2e4 += pe(_0x57b3e4);
  } else {
    let _0x1d3dfc = await H(_0x5d0379, _0x1e66b2);
    _0x5de2e4 += "\n\n💡 این دست برد نبود — امتیازت: " + v(at(_0x1d3dfc)) + " از " + v(A);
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
  let _0x6d86e5 = _0x424495 && (_0x424495.first_name || _0x424495.username) ? _0x424495.first_name || "@" + _0x424495.username : "دوست من";
  let _0x2c40b1 = _0x54ab14.tgBotAdmin && _0x4a98fe === _0x54ab14.tgBotAdmin;
  let _0x987ea0 = __BASE || "https://localhost";
  try {
    let _0x37e12c = new URL(_0x54ab14.tgBotUrl || "");
    if (_0x37e12c.hostname) {
      _0x987ea0 = "https://" + _0x37e12c.hostname;
    }
  } catch {}
  let _0x4ff770 = function (_0x3e9e43, _0x2e6972) {
    return rt(_0x1594a5, _0x3e9e43, _0x2e6972 || {});
  };
  let _0x4a7d5c = function (_0x36185d, _0x1e6b5d) {
    const _0x2e9072 = {
      is_disabled: !0
    };
    return _0x4ff770("sendMessage", Object.assign({
      chat_id: _0x4a98fe,
      text: _0x36185d,
      parse_mode: "HTML",
      link_preview_options: _0x2e9072
    }, _0x1e6b5d ? {
      reply_markup: _0x1e6b5d
    } : {}));
  };
  let _0x180c8d = async function (_0x474f41, _0x1ce214) {
    if (!_0x23ca6d) {
      return _0x4a7d5c(_0x474f41, _0x1ce214);
    }
    const _0x3e8e91 = {
      is_disabled: !0
    };
    let _0x2bcaac = await _0x4ff770("editMessageText", {
      chat_id: _0x4a98fe,
      message_id: _0x23ca6d,
      text: _0x474f41,
      parse_mode: "HTML",
      link_preview_options: _0x3e8e91,
      reply_markup: _0x1ce214 || undefined
    });
    if (_0x2bcaac.ok) {
      return _0x2bcaac;
    } else {
      return _0x4a7d5c(_0x474f41, _0x1ce214);
    }
  };
  let _0x518fb4 = function (_0x2e28e2, _0x162267) {
    if (_0x2e5d4e && _0x23ca6d) {
      return _0x180c8d(_0x2e28e2, _0x162267);
    } else {
      return _0x4a7d5c(_0x2e28e2, _0x162267);
    }
  };
  let _0x14e67d = function (_0x4f66a4, _0x4a09a7) {
    if (_0x2e5d4e) {
      return _0x4ff770("answerCallbackQuery", {
        callback_query_id: _0x2e5d4e.id,
        text: _0x4f66a4 || "",
        show_alert: !!_0x4a09a7
      });
    } else {
      return null;
    }
  };
  let _0x352bcf = Ze(_0x54ab14, _0x2c40b1);
  let _0x13d8d2 = Ra(_0x6d86e5);
  let _0x71e508 = ja();
  if (!_0x54ab14.tgBotAdmin) {
    if (_0x2e5d4e) {
      return _0x14e67d("اول یک پیام به ربات بفرست");
    } else {
      _0x54ab14.tgBotAdmin = _0x4a98fe;
      await W(_0x56cba2, _0x54ab14);
      return _0x4a7d5c("🎉 خوش آمدی ادمین!\nاین ربات به پنل <b>MASTER YOUSEF</b> وصل شد.\n\nمنوی کامل و دستورها:", Ze(_0x54ab14, true));
    }
  }
  let _0x194ea0 = !0;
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
            _0x239a08 += "⛔ هنوز عضو این کانال‌ها نشدی:\n";
            _0x37ca4c.missing.forEach(function (_0xb8a692) {
              _0x239a08 += "🔸 @" + _0xb8a692.u + "\n";
            });
          }
          let _0x22c64a = _0x37ca4c.failed.filter(function (_0x1ba03e) {
            return _0x1ba03e.nc;
          });
          let _0x21c8d9 = _0x37ca4c.failed.filter(function (_0x3ce9a6) {
            return !_0x3ce9a6.nc;
          });
          if (_0x22c64a.length) {
            if (_0x239a08) {
              _0x239a08 += "\n";
            }
            _0x239a08 += "🛠 اتصال ربات به این کانال‌ها هنوز توسط مدیر کامل نشده — به‌زودی فعال می‌شود:\n";
            _0x22c64a.forEach(function (_0x27da32) {
              _0x239a08 += "🔸 @" + _0x27da32.u + "\n";
            });
          }
          if (_0x21c8d9.length) {
            if (_0x239a08) {
              _0x239a08 += "\n";
            }
            _0x239a08 += "⏳ بررسی عضویت در این کانال‌ها موقتاً ممکن نشد:\n";
            _0x21c8d9.forEach(function (_0x1b9856) {
              _0x239a08 += "🔸 @" + _0x1b9856.u + "\n";
            });
          }
          _0x239a08 += "\nلطفاً بعداً دوباره «✅ عضو شدم» را بزن.";
          await _0x14e67d("⛔ تأیید نشد");
          return _0x4a7d5c(_0x239a08, _0x71e508);
        }
        await _0x14e67d("عضویت تأیید شد ✅");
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
      return _0x14e67d("⛔ اول باید عضو هر ۴ کانال شوی!");
    }
    if (_0x23e886 === "joined") {
      await _0x14e67d("قبلاً تأیید شده ✅");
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
        return _0x14e67d("⛔ فقط برای مدیر پنل");
      }
      await _0x14e67d("در حال محاسبه…");
      let _0x3097d8 = await I(_0x56cba2, !0);
      let _0x59e61b = await Mt(_0x56cba2);
      let _0x30968c = 0;
      Object.keys(_0x59e61b.p || {}).forEach(function (_0x1fe74d) {
        _0x30968c += _0x59e61b.p[_0x1fe74d];
      });
      let _0xea5512 = 0;
      let _0x56bccd = 0;
      _0x3097d8.users.forEach(function (_0x399b11) {
        if (_0x399b11.enabled === false || _0x399b11.expiry && Date.now() >= _0x399b11.expiry) {
          _0x56bccd++;
        } else {
          _0xea5512++;
        }
      });
      return _0x4a7d5c("📊 <b>وضعیت پنل MASTER YOUSEF</b>\n👥 کاربران: " + v(_0x3097d8.users.length) + " نفر (فعال: " + v(_0xea5512) + " — منقضی/خاموش: " + v(_0x56bccd) + ")\n🟢 متصل الان: " + v(_0x30968c) + " نفر\n⚙️ نسخه: " + v(N) + "\n☁️ موتور: Cloudflare Workers", _0x352bcf);
    }
    if (_0x23e886 === "myid") {
      return _0x4ff770("answerCallbackQuery", {
        callback_query_id: _0x2e5d4e.id,
        text: "شناسه شما: " + _0x4a98fe,
        show_alert: !0
      });
    }
    if (_0x23e886 === "support") {
      await _0x14e67d("");
      return _0x518fb4("🆘 <b>پشتیبانی ربات MASTER YOUSEF</b>\n\nبرای گزارش مشکل یا هر سوالی، فقط از طریق آیدی زیر با ما در ارتباط باش:\n\n👤 <code>@" + Xt + "</code>\n\n⏰ معمولاً خیلی سریع پاسخ می‌دهیم.", {
        inline_keyboard: [[{
          text: "✉️ پیام به پشتیبانی",
          url: "https://t.me/" + Xt
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "builders") {
      await _0x14e67d("");
      let _0x1b9c81 = "👥 <b>سازندگان ربات و پنل MASTER YOUSEF</b>\n\n";
      X.forEach(function (_0x4633da) {
        _0x1b9c81 += _0x4633da.e + " " + _0x4633da.role + ": @" + _0x4633da.id + "\n";
      });
      _0x1b9c81 += "\nساخته‌شده با ❤️ — اجرا روی Cloudflare Workers";
      return _0x518fb4(_0x1b9c81, {
        inline_keyboard: [[{
          text: "🏅 @" + X[0].id,
          url: "https://t.me/" + X[0].id
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "guide") {
      await _0x14e67d("");
      return _0x518fb4("📖 <b>راهنمای سریع اتصال</b>\n\n1️⃣ یکی از برنامه‌ها را نصب کن:\n🤖 اندروید: V2Box / Hiddify / v2rayNG\n🍎 آیفون: V2Box / Streisand\n💻 ویندوز: V2rayN / Hiddify\n\n2️⃣ لینک اشتراک را از «📋 کانفیگ من» کپی کن\n3️⃣ در برنامه: + → «Import from clipboard»\n4️⃣ کانفیگ را انتخاب کن و وصل شو 🚀", {
        inline_keyboard: [[{
          text: "📋 کانفیگ من",
          callback_data: "mycfg"
        }, {
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "freecfg" || _0x23e886 === "mycfg") {
      await _0x14e67d("در حال بررسی…");
      let _0x455f5b = await Ga(_0x56cba2, _0x4a98fe);
      if (_0x455f5b) {
        return _0x518fb4(await ir(_0x56cba2, _0x455f5b, !1), er(_0x987ea0, _0x455f5b.subToken));
      }
      if (_0x23e886 === "mycfg") {
        return _0x518fb4("📋 هنوز کانفیگ رایگان نگرفتی!\nبا جمع کردن " + v(A) + " امتیاز از بازی‌ها، یک کانفیگ <b>" + V.label + " " + V.daysLabel + "</b> بگیر 👇", {
          inline_keyboard: [[{
            text: "🎁 دریافت کانفیگ رایگان",
            callback_data: "freecfg"
          }], [{
            text: "🏆 امتیاز من",
            callback_data: "score"
          }, {
            text: "🏠 منوی اصلی",
            callback_data: "menu"
          }]]
        });
      }
      if (!_0x2c40b1) {
        let _0x1b2126 = await H(_0x56cba2, _0x4a98fe);
        if (_0x1b2126 < 0) {
          return _0x4a7d5c("⚠️ " + Ye(new Error("10048 KV")), _0x352bcf);
        }
        if (_0x1b2126 < A) {
          return _0x518fb4(Ia(_0x1b2126), Na());
        }
      }
      let _0x448c1e = await Va(_0x56cba2, _0x54ab14, _0x4a98fe, _0x987ea0);
      if (_0x448c1e.ok) {
        return _0x518fb4(await ir(_0x56cba2, _0x448c1e.rec, true), er(_0x987ea0, _0x448c1e.rec.subToken));
      } else {
        return _0x4a7d5c("⚠️ " + _0x448c1e.err, _0x352bcf);
      }
    }
    if (_0x23e886 === "games") {
      await _0x14e67d("");
      let _0xe32c1 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(Da(_0xe32c1), tt());
    }
    if (_0x23e886 === "g_dice") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "🎲", "dice", tt());
    }
    if (_0x23e886 === "g_coin") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "🪙", "coin", tt());
    }
    if (_0x23e886 === "g_bball") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "🏀", "bball", tt());
    }
    if (_0x23e886 === "g_dart") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "🎯", "dart", tt());
    }
    if (_0x23e886 === "g_bowl") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "🎳", "bowl", tt());
    }
    if (_0x23e886 === "g_slot") {
      return ct(_0x56cba2, _0x4a98fe, _0x4ff770, "🎰", "slot", tt());
    }
    if (_0x23e886 === "g_rps") {
      await _0x14e67d("");
      return _0x518fb4("✊ <b>سنگ، کاغذ، قیچی!</b>\nانتخاب کن — من همزمان انتخابم را می‌کنم 😏\n\nبرد = ۱ تا ۳ امتیاز!", {
        inline_keyboard: [[{
          text: "✊ سنگ",
          callback_data: "rps:u:r"
        }, {
          text: "✋ کاغذ",
          callback_data: "rps:u:p"
        }, {
          text: "✌️ قیچی",
          callback_data: "rps:u:s"
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886.indexOf("rps:u:") === 0 && _0x23e886.length >= 7) {
      let _0x4082e3 = _0x23e886.charAt(6);
      let _0x148018 = "rps".charAt(Math.floor(Math.random() * 3));
      let _0x31ec85 = {
        r: "سنگ ✊",
        p: "کاغذ ✋",
        s: "قیچی ✌️"
      };
      let _0x8c574b = _0x4082e3 === "r" && _0x148018 === "s" || _0x4082e3 === "p" && _0x148018 === "r" || _0x4082e3 === "s" && _0x148018 === "p";
      let _0x152008;
      if (_0x4082e3 === _0x148018) {
        _0x152008 = "مساوی شد! 🤝";
      } else if (_0x8c574b) {
        _0x152008 = "تو بردی! 🎉";
      } else {
        _0x152008 = "من بردم! 🤖😜";
      }
      await _0x14e67d(_0x152008);
      let _0x40dcce = "انتخاب تو: " + _0x31ec85[_0x4082e3] + "\nانتخاب من: " + _0x31ec85[_0x148018] + "\n\n<b>" + _0x152008 + "</b>";
      if (_0x8c574b) {
        let _0x36b9a7 = await Dt(_0x56cba2, _0x4a98fe);
        _0x40dcce += pe(_0x36b9a7);
      } else {
        let _0xe333b0 = await H(_0x56cba2, _0x4a98fe);
        _0x40dcce += "\n\n💡 امتیازت: " + v(at(_0xe333b0)) + " از " + v(A);
      }
      return _0x518fb4(_0x40dcce, {
        inline_keyboard: [[{
          text: "🔄 یک دست دیگر",
          callback_data: "g_rps"
        }, {
          text: "🏆 امتیاز من",
          callback_data: "score"
        }], [{
          text: "🏠 منو",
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
      return _0x518fb4("🔢 <b>بازی حدس عدد</b>\n\nمن عددی بین <b>۱ تا ۵۰</b> انتخاب کردم.\nعددت را به‌صورت پیام بفرست تا با راهنمایی «بزرگ‌تر/کوچک‌تر» پیدایش کنی! 🕵️\n\n🏆 پیدایش کنی ۱ تا ۳ امتیاز می‌گیری!\n⏱ مهلت: ۱۰ دقیقه", {
        inline_keyboard: [[{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (_0x23e886 === "g_quiz") {
      await _0x14e67d("");
      let _0x400b05 = await H(_0x56cba2, _0x4a98fe);
      return _0x518fb4(rr(0, 0) + "\n\n🏆 مجموع امتیازت: " + v(at(_0x400b05)), ar(0, 0));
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
        let _0x43294f = "😅 بیشتر تمرین کن!";
        if (_0x3ad528 >= 9) {
          _0x43294f = "🤩 نابغه‌ای!";
        } else if (_0x3ad528 >= 7) {
          _0x43294f = "👏 خیلی خوب بود!";
        } else if (_0x3ad528 >= 4) {
          _0x43294f = "😊 بد نبود!";
        }
        let _0xaea9cf = await H(_0x56cba2, _0x4a98fe);
        await _0x14e67d(_0x5732f2 ? "✅ درست!" : "❌ اشتباه");
        let _0x208928 = "🏁 <b>پایان کوئیز!</b>\n\nنتیجه: " + v(_0x3ad528) + " از " + v(ut.length) + "\n" + _0x43294f;
        _0x208928 += "\n\n🏆 مجموع امتیازت: " + v(at(_0xaea9cf)) + " از " + v(A) + "\n" + vt(at(_0xaea9cf), A);
        if (_0x33bf31 && _0x33bf31.saved && _0x33bf31.total >= A) {
          _0x208928 += "\n🎉 امتیازت کامل شد — کانفیگ رایگان باز شد!";
        }
        return _0x518fb4(_0x208928, {
          inline_keyboard: [[{
            text: "🔄 دوباره",
            callback_data: "g_quiz"
          }, {
            text: "🎁 دریافت کانفیگ",
            callback_data: "freecfg"
          }], [{
            text: "🏠 منو",
            callback_data: "menu"
          }]]
        });
      }
      await _0x14e67d(_0x5732f2 ? "✅ درست! " + (_0x33bf31 && _0x33bf31.saved ? "+" + v(_0x33bf31.add) + " امتیاز" : "") : "❌ اشتباه");
      let _0x19796a = _0x5732f2 ? "✅ <b>درست بود!</b> " + (_0x33bf31 && _0x33bf31.saved ? "🏆 +" + v(_0x33bf31.add) + " امتیاز (مجموع: " + v(_0x33bf31.total) + ")" : "") + "\n\n" : "❌ <b>اشتباه بود — جواب درست: " + Z(_0x2439f7.a[_0x2439f7.c]) + "</b>\n\n";
      return _0x518fb4(_0x19796a + rr(_0x2ac77e + 1, _0x3ad528), ar(_0x2ac77e + 1, _0x3ad528));
    }
    return _0x14e67d("");
  }
  let _0x72e873 = _0x23e886.replace(/[\u06F0-\u06F9]/g, function (_0x3ebb77) {
    return String.fromCharCode(_0x3ebb77.charCodeAt(0) - 1776 + 48);
  });
  if (_0x194ea0 && /^\d{1,3}$/.test(_0x72e873)) {
    let _0x42c3d5 = await st(_0x56cba2, Pt(_0x4a98fe), 1);
    if (_0x42c3d5.ok && _0x42c3d5.v && _0x42c3d5.v.t === "num" && Date.now() - (_0x42c3d5.v.at || 0) < 600000) {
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
        let _0x5d8644 = "🎉 <b>درست حدس زدی!</b>\nعدد من " + v(_0x12ceaa.n) + " بود — با " + v((_0x12ceaa.tries || 0) + 1) + " تلاش.";
        _0x5d8644 += pe(_0x5bd2a8);
        _0x5d8644 += "\n\nدوباره بازی کنی؟ 👇";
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
      return _0x4a7d5c("🔎 " + v(_0x1b4619) + " نه! عدد من <b>" + (_0x1b4619 < _0x12ceaa.n ? "بزرگ‌تر" : "کوچک‌تر") + "</b> است.\n(تلاش شماره " + v(_0x12ceaa.tries) + ")");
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
      return _0x4a7d5c("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let _0x98d45c = await Ua(_0x1594a5, _0x4a98fe);
    let _0x179592 = 0;
    let _0x31a37b = "";
    _0x98d45c.forEach(function (_0x5da2a9) {
      if (_0x5da2a9.ok) {
        _0x179592++;
        _0x31a37b += "✅ @" + _0x5da2a9.u + " — بررسی فعال" + (_0x5da2a9.member ? " — عضویت تو هم تأیید شد" : " — ⚠️ تو عضو این کانال نیستی!") + "\n";
      } else if (_0x5da2a9.nc) {
        _0x31a37b += "❌ @" + _0x5da2a9.u + " — ربات به کانال اضافه نشده (گیت همه را بلاک می‌کند)\n";
      } else {
        _0x31a37b += "⚠️ @" + _0x5da2a9.u + " — خطای بررسی: " + Z(String(_0x5da2a9.err || "").slice(0, 60)) + "\n";
      }
    });
    if (_0x179592 < O.length) {
      _0x31a37b = "🔗 کانال‌های آماده: " + v(_0x179592) + " از " + v(O.length) + "\n\n" + _0x31a37b + "\n" + Ha(_0x54ab14.tgBotUser || "MasterYousefBot");
    } else {
      _0x31a37b = "🎉 همه‌ی کانال‌ها متصل‌اند (" + v(_0x179592) + "/" + v(O.length) + ") — گیت فعال و سالم است\n\n" + _0x31a37b;
    }
    return _0x4a7d5c(_0x31a37b, _0x352bcf);
  }
  if (_0x23e886.indexOf("/status") === 0) {
    if (!_0x2c40b1) {
      return _0x4a7d5c("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let _0x3f9247 = await I(_0x56cba2, !0);
    let _0x497b00 = await Mt(_0x56cba2);
    let _0x551be5 = 0;
    Object.keys(_0x497b00.p || {}).forEach(function (_0x224bf0) {
      _0x551be5 += _0x497b00.p[_0x224bf0];
    });
    let _0x238a98 = 0;
    let _0xb69029 = 0;
    _0x3f9247.users.forEach(function (_0x3490bc) {
      if (_0x3490bc.enabled === false || _0x3490bc.expiry && Date.now() >= _0x3490bc.expiry) {
        _0xb69029++;
      } else {
        _0x238a98++;
      }
    });
    return _0x4a7d5c("📊 <b>وضعیت پنل MASTER YOUSEF</b>\n👥 کاربران: " + v(_0x3f9247.users.length) + " نفر (فعال: " + v(_0x238a98) + " — منقضی/خاموش: " + v(_0xb69029) + ")\n🟢 متصل الان: " + v(_0x551be5) + " نفر\n⚙️ نسخه: " + v(N) + "\n☁️ موتور: Cloudflare Workers", _0x352bcf);
  }
  if (_0x23e886.indexOf("/config") === 0) {
    if (!_0x2c40b1) {
      return _0x4a7d5c("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let _0x28100c = _0x23e886.split(/\s+/)[1] || "";
    let _0x4955d7 = (await I(_0x56cba2, !0)).users.find(function (_0x542b49) {
      return _0x542b49.name === _0x28100c;
    });
    if (_0x4955d7) {
      return _0x4a7d5c("📡 لینک اشتراک <b>" + Z(_0x4955d7.name) + "</b>:\n<code>" + _0x987ea0 + "/sub?token=" + _0x4955d7.subToken + "</code>", {
        inline_keyboard: [[{
          text: "📄 صفحه‌ی اشتراک",
          url: _0x987ea0 + "/sub?token=" + _0x4955d7.subToken + "&web=1"
        }]]
      });
    } else {
      return _0x4a7d5c("کاربری با نام <b>" + Z(_0x28100c) + "</b> پیدا نشد.\nمثال درست: <code>/config tst</code>");
    }
  }
  if (_0x23e886.indexOf("/help") === 0) {
    let _0x24e621 = "📖 <b>راهنمای ربات MASTER YOUSEF</b>\n\n";
    _0x24e621 += "/start — شروع و منوی اصلی\n/menu — منوی اصلی\n/score — امتیاز من\n\n";
    _0x24e621 += "🏆 امتیاز — با برد در هر بازی ۱ تا ۳ امتیاز شانسی می‌گیری\n";
    _0x24e621 += "🎁 کانفیگ رایگان " + V.label + " " + V.daysLabel + " — با " + v(A) + " امتیاز باز می‌شود (هر نفر یک‌بار)\n";
    _0x24e621 += "🎮 سرگرمی — ۹ بازی و سرگرمی\n";
    if (_0x2c40b1) {
      _0x24e621 += "\n<b>دستورهای مدیر:</b>\n/status — وضعیت پنل (کاربران، متصلین، نسخه)\n/config &lt;نام&gt; — لینک اشتراک یک کاربر\n/gate — وضعیت اتصال ربات به ۴ کانال\n";
    }
    _0x24e621 += "\n🆘 پشتیبانی: @" + Xt;
    return _0x4a7d5c(_0x24e621, _0x352bcf);
  }
  return _0x4a7d5c("🤔 پیامت را متوجه نشدم — از منوی زیر استفاده کن:", _0x352bcf);
}
var Wt = null;
function Fa() {
  Wt ||= crypto.subtle.digest("SHA-256", ft.encode(Ie)).then(function (_0x5c7f00) {
    return "\"" + _t(new Uint8Array(_0x5c7f00)).slice(0, 32) + "\"";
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
var __BASE = "";
var $a = async (_0x22d6aa, _0xeadb5d, _0x407d1d) => {
  try { __BASE = "https://" + String(_0xeadb5d.PUBLIC_URL || new URL(_0x22d6aa.url).host).replace(/^https?:\/\//, "").replace(/\/+$/, ""); } catch {}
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
        let _0x1256a2 = !1;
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
          ok: !0,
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
        ok: !0,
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
};
var nn = "54fd600a2b8704fd4aae2078b35756a6d5e9be97757d8f79aa7504b3bbbc0892";
var ur = null;
function Qa() {
  let _0x224273 = [];
  let _0x24f333 = function (_0x2fa166) {
    if (typeof _0x2fa166 == "string") {
      _0x224273.push(_0x2fa166);
    }
  };
  _0x24f333(typeof $a !== "undefined" ? $a : undefined);
  _0x24f333(typeof Qa !== "undefined" ? Qa : undefined);
  _0x24f333(typeof Xa !== "undefined" ? Xa : undefined);
  _0x24f333(typeof sr !== "undefined" ? sr : undefined);
  _0x24f333(typeof N !== "undefined" ? N : undefined);
  _0x24f333(typeof It !== "undefined" ? It : undefined);
  _0x24f333(typeof fr !== "undefined" ? fr : undefined);
  _0x24f333(typeof Yt !== "undefined" ? Yt : undefined);
  _0x24f333(typeof mt !== "undefined" ? mt : undefined);
  _0x24f333(typeof kt !== "undefined" ? kt : undefined);
  _0x24f333(typeof Ya !== "undefined" ? Ya : undefined);
  _0x24f333(typeof he !== "undefined" ? he : undefined);
  _0x24f333(typeof gr !== "undefined" ? gr : undefined);
  _0x24f333(typeof be !== "undefined" ? be : undefined);
  _0x24f333(typeof z !== "undefined" ? z : undefined);
  _0x24f333(typeof Zt !== "undefined" ? Zt : undefined);
  _0x24f333(typeof Jt !== "undefined" ? Jt : undefined);
  _0x24f333(typeof te !== "undefined" ? te : undefined);
  _0x24f333(typeof dt !== "undefined" ? dt : undefined);
  _0x24f333(typeof ft !== "undefined" ? ft : undefined);
  _0x24f333(typeof hr !== "undefined" ? hr : undefined);
  _0x24f333(typeof _t !== "undefined" ? _t : undefined);
  _0x24f333(typeof br !== "undefined" ? br : undefined);
  _0x24f333(typeof vr !== "undefined" ? vr : undefined);
  _0x24f333(typeof pt !== "undefined" ? pt : undefined);
  _0x24f333(typeof g !== "undefined" ? g : undefined);
  _0x24f333(typeof ve !== "undefined" ? ve : undefined);
  _0x24f333(typeof mr !== "undefined" ? mr : undefined);
  _0x24f333(typeof xr !== "undefined" ? xr : undefined);
  _0x24f333(typeof me !== "undefined" ? me : undefined);
  _0x24f333(typeof Y !== "undefined" ? Y : undefined);
  _0x24f333(typeof F !== "undefined" ? F : undefined);
  _0x24f333(typeof Nt !== "undefined" ? Nt : undefined);
  _0x24f333(typeof xe !== "undefined" ? xe : undefined);
  _0x24f333(typeof Ot !== "undefined" ? Ot : undefined);
  _0x24f333(typeof ee !== "undefined" ? ee : undefined);
  _0x24f333(typeof yr !== "undefined" ? yr : undefined);
  _0x24f333(typeof re !== "undefined" ? re : undefined);
  _0x24f333(typeof wr !== "undefined" ? wr : undefined);
  _0x24f333(typeof ye !== "undefined" ? ye : undefined);
  _0x24f333(typeof Bt !== "undefined" ? Bt : undefined);
  _0x24f333(typeof kr !== "undefined" ? kr : undefined);
  _0x24f333(typeof _r !== "undefined" ? _r : undefined);
  _0x24f333(typeof Cr !== "undefined" ? Cr : undefined);
  _0x24f333(typeof we !== "undefined" ? we : undefined);
  _0x24f333(typeof ke !== "undefined" ? ke : undefined);
  _0x24f333(typeof Sr !== "undefined" ? Sr : undefined);
  _0x24f333(typeof Mr !== "undefined" ? Mr : undefined);
  _0x24f333(typeof Tr !== "undefined" ? Tr : undefined);
  _0x24f333(typeof Lt !== "undefined" ? Lt : undefined);
  _0x24f333(typeof Vt !== "undefined" ? Vt : undefined);
  _0x24f333(typeof Br !== "undefined" ? Br : undefined);
  _0x24f333(typeof Q !== "undefined" ? Q : undefined);
  _0x24f333(typeof _e !== "undefined" ? _e : undefined);
  _0x24f333(typeof Ct !== "undefined" ? Ct : undefined);
  _0x24f333(typeof jt !== "undefined" ? jt : undefined);
  _0x24f333(typeof Lr !== "undefined" ? Lr : undefined);
  _0x24f333(typeof qr !== "undefined" ? qr : undefined);
  _0x24f333(typeof Ar !== "undefined" ? Ar : undefined);
  _0x24f333(typeof Er !== "undefined" ? Er : undefined);
  _0x24f333(typeof Pr !== "undefined" ? Pr : undefined);
  _0x24f333(typeof zr !== "undefined" ? zr : undefined);
  _0x24f333(typeof qt !== "undefined" ? qt : undefined);
  _0x24f333(typeof Ut !== "undefined" ? Ut : undefined);
  _0x24f333(typeof jr !== "undefined" ? jr : undefined);
  _0x24f333(typeof Ce !== "undefined" ? Ce : undefined);
  _0x24f333(typeof nt !== "undefined" ? nt : undefined);
  _0x24f333(typeof At !== "undefined" ? At : undefined);
  _0x24f333(typeof it !== "undefined" ? it : undefined);
  _0x24f333(typeof ne !== "undefined" ? ne : undefined);
  _0x24f333(typeof R !== "undefined" ? R : undefined);
  _0x24f333(typeof st !== "undefined" ? st : undefined);
  _0x24f333(typeof ie !== "undefined" ? ie : undefined);
  _0x24f333(typeof J !== "undefined" ? J : undefined);
  _0x24f333(typeof Rr !== "undefined" ? Rr : undefined);
  _0x24f333(typeof Dr !== "undefined" ? Dr : undefined);
  _0x24f333(typeof wt !== "undefined" ? wt : undefined);
  _0x24f333(typeof Ir !== "undefined" ? Ir : undefined);
  _0x24f333(typeof Nr !== "undefined" ? Nr : undefined);
  _0x24f333(typeof Or !== "undefined" ? Or : undefined);
  _0x24f333(typeof Se !== "undefined" ? Se : undefined);
  _0x24f333(typeof Ur !== "undefined" ? Ur : undefined);
  _0x24f333(typeof L !== "undefined" ? L : undefined);
  _0x24f333(typeof Me !== "undefined" ? Me : undefined);
  _0x24f333(typeof Hr !== "undefined" ? Hr : undefined);
  _0x24f333(typeof E !== "undefined" ? E : undefined);
  _0x24f333(typeof St !== "undefined" ? St : undefined);
  _0x24f333(typeof Gr !== "undefined" ? Gr : undefined);
  _0x24f333(typeof Et !== "undefined" ? Et : undefined);
  _0x24f333(typeof Vr !== "undefined" ? Vr : undefined);
  _0x24f333(typeof Kr !== "undefined" ? Kr : undefined);
  _0x24f333(typeof Te !== "undefined" ? Te : undefined);
  _0x24f333(typeof Fr !== "undefined" ? Fr : undefined);
  _0x24f333(typeof Be !== "undefined" ? Be : undefined);
  _0x24f333(typeof $r !== "undefined" ? $r : undefined);
  _0x24f333(typeof xt !== "undefined" ? xt : undefined);
  _0x24f333(typeof Le !== "undefined" ? Le : undefined);
  _0x24f333(typeof Qr !== "undefined" ? Qr : undefined);
  _0x24f333(typeof Xr !== "undefined" ? Xr : undefined);
  _0x24f333(typeof ot !== "undefined" ? ot : undefined);
  _0x24f333(typeof gt !== "undefined" ? gt : undefined);
  _0x24f333(typeof qe !== "undefined" ? qe : undefined);
  _0x24f333(typeof Wr !== "undefined" ? Wr : undefined);
  _0x24f333(typeof Yr !== "undefined" ? Yr : undefined);
  _0x24f333(typeof Zr !== "undefined" ? Zr : undefined);
  _0x24f333(typeof Jr !== "undefined" ? Jr : undefined);
  _0x24f333(typeof oe !== "undefined" ? oe : undefined);
  _0x24f333(typeof Ae !== "undefined" ? Ae : undefined);
  _0x24f333(typeof ta !== "undefined" ? ta : undefined);
  _0x24f333(typeof ea !== "undefined" ? ea : undefined);
  _0x24f333(typeof Kt !== "undefined" ? Kt : undefined);
  _0x24f333(typeof ht !== "undefined" ? ht : undefined);
  _0x24f333(typeof ra !== "undefined" ? ra : undefined);
  _0x24f333(typeof aa !== "undefined" ? aa : undefined);
  _0x24f333(typeof na !== "undefined" ? na : undefined);
  _0x24f333(typeof Ft !== "undefined" ? Ft : undefined);
  _0x24f333(typeof Mt !== "undefined" ? Mt : undefined);
  _0x24f333(typeof ia !== "undefined" ? ia : undefined);
  _0x24f333(typeof Ee !== "undefined" ? Ee : undefined);
  _0x24f333(typeof $t !== "undefined" ? $t : undefined);
  _0x24f333(typeof oa !== "undefined" ? oa : undefined);
  _0x24f333(typeof sa !== "undefined" ? sa : undefined);
  _0x24f333(typeof Pe !== "undefined" ? Pe : undefined);
  _0x24f333(typeof ca !== "undefined" ? ca : undefined);
  _0x24f333(typeof la !== "undefined" ? la : undefined);
  _0x24f333(typeof da !== "undefined" ? da : undefined);
  _0x24f333(typeof ze !== "undefined" ? ze : undefined);
  _0x24f333(typeof je !== "undefined" ? je : undefined);
  _0x24f333(typeof pa !== "undefined" ? pa : undefined);
  _0x24f333(typeof rt !== "undefined" ? rt : undefined);
  _0x24f333(typeof Z !== "undefined" ? Z : undefined);
  _0x24f333(typeof Re !== "undefined" ? Re : undefined);
  _0x24f333(typeof ua !== "undefined" ? ua : undefined);
  _0x24f333(typeof De !== "undefined" ? De : undefined);
  _0x24f333(typeof G !== "undefined" ? G : undefined);
  _0x24f333(typeof Ie !== "undefined" ? Ie : undefined);
  _0x24f333(typeof qrcode !== "undefined" ? qrcode : undefined);
  _0x24f333(typeof fa !== "undefined" ? fa : undefined);
  _0x24f333(typeof D !== "undefined" ? D : undefined);
  _0x24f333(typeof $ !== "undefined" ? $ : undefined);
  _0x24f333(typeof esc !== "undefined" ? esc : undefined);
  _0x24f333(typeof fmtB !== "undefined" ? fmtB : undefined);
  _0x24f333(typeof faN !== "undefined" ? faN : undefined);
  _0x24f333(typeof tT !== "undefined" ? tT : undefined);
  _0x24f333(typeof toast !== "undefined" ? toast : undefined);
  _0x24f333(typeof copy !== "undefined" ? copy : undefined);
  _0x24f333(typeof makeQr !== "undefined" ? makeQr : undefined);
  _0x24f333(typeof leftOf !== "undefined" ? leftOf : undefined);
  _0x24f333(typeof multi !== "undefined" ? multi : undefined);
  _0x24f333(typeof allLinks !== "undefined" ? allLinks : undefined);
  _0x24f333(typeof subUrl !== "undefined" ? subUrl : undefined);
  _0x24f333(typeof pingTest !== "undefined" ? pingTest : undefined);
  _0x24f333(typeof tickClock !== "undefined" ? tickClock : undefined);
  _0x24f333(typeof chips !== "undefined" ? chips : undefined);
  _0x24f333(typeof upd !== "undefined" ? upd : undefined);
  _0x24f333(typeof CD !== "undefined" ? CD : undefined);
  _0x24f333(typeof tickCd !== "undefined" ? tickCd : undefined);
  _0x24f333(typeof OPN !== "undefined" ? OPN : undefined);
  _0x24f333(typeof FPS !== "undefined" ? FPS : undefined);
  _0x24f333(typeof opFa !== "undefined" ? opFa : undefined);
  _0x24f333(typeof fpFa !== "undefined" ? fpFa : undefined);
  _0x24f333(typeof statusOf !== "undefined" ? statusOf : undefined);
  _0x24f333(typeof box !== "undefined" ? box : undefined);
  _0x24f333(typeof CIRC !== "undefined" ? CIRC : undefined);
  _0x24f333(typeof yt !== "undefined" ? yt : undefined);
  _0x24f333(typeof et !== "undefined" ? et : undefined);
  _0x24f333(typeof ga !== "undefined" ? ga : undefined);
  _0x24f333(typeof Ne !== "undefined" ? Ne : undefined);
  _0x24f333(typeof Oe !== "undefined" ? Oe : undefined);
  _0x24f333(typeof Ht !== "undefined" ? Ht : undefined);
  _0x24f333(typeof se !== "undefined" ? se : undefined);
  _0x24f333(typeof bt !== "undefined" ? bt : undefined);
  _0x24f333(typeof I !== "undefined" ? I : undefined);
  _0x24f333(typeof lt !== "undefined" ? lt : undefined);
  _0x24f333(typeof ce !== "undefined" ? ce : undefined);
  _0x24f333(typeof W !== "undefined" ? W : undefined);
  _0x24f333(typeof Ue !== "undefined" ? Ue : undefined);
  _0x24f333(typeof He !== "undefined" ? He : undefined);
  _0x24f333(typeof Ge !== "undefined" ? Ge : undefined);
  _0x24f333(typeof Gt !== "undefined" ? Gt : undefined);
  _0x24f333(typeof ha !== "undefined" ? ha : undefined);
  _0x24f333(typeof ba !== "undefined" ? ba : undefined);
  _0x24f333(typeof Qt !== "undefined" ? Qt : undefined);
  _0x24f333(typeof va !== "undefined" ? va : undefined);
  _0x24f333(typeof ma !== "undefined" ? ma : undefined);
  _0x24f333(typeof xa !== "undefined" ? xa : undefined);
  _0x24f333(typeof ya !== "undefined" ? ya : undefined);
  _0x24f333(typeof Ve !== "undefined" ? Ve : undefined);
  _0x24f333(typeof wa !== "undefined" ? wa : undefined);
  _0x24f333(typeof Ke !== "undefined" ? Ke : undefined);
  _0x24f333(typeof ka !== "undefined" ? ka : undefined);
  _0x24f333(typeof _a !== "undefined" ? _a : undefined);
  _0x24f333(typeof Fe !== "undefined" ? Fe : undefined);
  _0x24f333(typeof rn !== "undefined" ? rn : undefined);
  _0x24f333(typeof Ca !== "undefined" ? Ca : undefined);
  _0x24f333(typeof $e !== "undefined" ? $e : undefined);
  _0x24f333(typeof Qe !== "undefined" ? Qe : undefined);
  _0x24f333(typeof Sa !== "undefined" ? Sa : undefined);
  _0x24f333(typeof Ma !== "undefined" ? Ma : undefined);
  _0x24f333(typeof Ta !== "undefined" ? Ta : undefined);
  _0x24f333(typeof Ba !== "undefined" ? Ba : undefined);
  _0x24f333(typeof La !== "undefined" ? La : undefined);
  _0x24f333(typeof qa !== "undefined" ? qa : undefined);
  _0x24f333(typeof O !== "undefined" ? O : undefined);
  _0x24f333(typeof Xt !== "undefined" ? Xt : undefined);
  _0x24f333(typeof X !== "undefined" ? X : undefined);
  _0x24f333(typeof V !== "undefined" ? V : undefined);
  _0x24f333(typeof A !== "undefined" ? A : undefined);
  _0x24f333(typeof Xe !== "undefined" ? Xe : undefined);
  _0x24f333(typeof ut !== "undefined" ? ut : undefined);
  _0x24f333(typeof v !== "undefined" ? v : undefined);
  _0x24f333(typeof Aa !== "undefined" ? Aa : undefined);
  _0x24f333(typeof Ea !== "undefined" ? Ea : undefined);
  _0x24f333(typeof We !== "undefined" ? We : undefined);
  _0x24f333(typeof le !== "undefined" ? le : undefined);
  _0x24f333(typeof Pt !== "undefined" ? Pt : undefined);
  _0x24f333(typeof de !== "undefined" ? de : undefined);
  _0x24f333(typeof Pa !== "undefined" ? Pa : undefined);
  _0x24f333(typeof vt !== "undefined" ? vt : undefined);
  _0x24f333(typeof at !== "undefined" ? at : undefined);
  _0x24f333(typeof H !== "undefined" ? H : undefined);
  _0x24f333(typeof za !== "undefined" ? za : undefined);
  _0x24f333(typeof Dt !== "undefined" ? Dt : undefined);
  _0x24f333(typeof pe !== "undefined" ? pe : undefined);
  _0x24f333(typeof Ye !== "undefined" ? Ye : undefined);
  _0x24f333(typeof ja !== "undefined" ? ja : undefined);
  _0x24f333(typeof Ra !== "undefined" ? Ra : undefined);
  _0x24f333(typeof Ze !== "undefined" ? Ze : undefined);
  _0x24f333(typeof zt !== "undefined" ? zt : undefined);
  _0x24f333(typeof Da !== "undefined" ? Da : undefined);
  _0x24f333(typeof Je !== "undefined" ? Je : undefined);
  _0x24f333(typeof tr !== "undefined" ? tr : undefined);
  _0x24f333(typeof Ia !== "undefined" ? Ia : undefined);
  _0x24f333(typeof Na !== "undefined" ? Na : undefined);
  _0x24f333(typeof tt !== "undefined" ? tt : undefined);
  _0x24f333(typeof er !== "undefined" ? er : undefined);
  _0x24f333(typeof rr !== "undefined" ? rr : undefined);
  _0x24f333(typeof ar !== "undefined" ? ar : undefined);
  _0x24f333(typeof nr !== "undefined" ? nr : undefined);
  _0x24f333(typeof Oa !== "undefined" ? Oa : undefined);
  _0x24f333(typeof Ua !== "undefined" ? Ua : undefined);
  _0x24f333(typeof Ha !== "undefined" ? Ha : undefined);
  _0x24f333(typeof Ga !== "undefined" ? Ga : undefined);
  _0x24f333(typeof Va !== "undefined" ? Va : undefined);
  _0x24f333(typeof ir !== "undefined" ? ir : undefined);
  _0x24f333(typeof ct !== "undefined" ? ct : undefined);
  _0x24f333(typeof Ka !== "undefined" ? Ka : undefined);
  _0x24f333(typeof Wt !== "undefined" ? Wt : undefined);
  _0x24f333(typeof Fa !== "undefined" ? Fa : undefined);
  _0x24f333(typeof or !== "undefined" ? or : undefined);
  return _0x224273.join("");
}
// Upstream source-integrity lock removed: this build is customised (MASTER YOUSEF).
async function Xa() {
  return;
}
function sr() {
  ur ||= Xa();
  return ur;
}
sr().catch(function () {});
const _0x34845a = {
  fetch: $a
};
var sn = _0x34845a;
export default sn;
