const mangayomiSources = [{
    "id": 1051495263,
    "name": "JJGirls",
    "lang": "ja",
    "baseUrl": "https://jjgirls.com",
    "iconUrl": "https://example.invalid/jjgirls/icon/jjgirls.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "jjgirls.com(JJGirls, \uc77c\ubcf8 AV \uc0ac\uc9c4 \uc0ac\uc774\ud2b8)\uc758 \uc131\uc778(NSFW) \uc0ac\uc9c4 \uac24\ub7ec\ub9ac \ud655\uc7a5\uc785\ub2c8\ub2e4. \ubaa9\ub85d\uc740 /archive/<\ucabd> \uc544\uce74\uc774\ube0c\uc640 /match.php?model=<\uac80\uc0c9\uc5b4> \uac80\uc0c9\uc744 \uc4f0\uace0, \uac24\ub7ec\ub9ac \uc0c1\uc138\uc758 \uc6d0\ubcf8 JPG(\uc608: 851\u00d71220, \uac24\ub7ec\ub9ac\uc5d0 \ub530\ub77c 10~80\uc7a5)\ub97c \ud30c\uc77c \ubc88\ud638 \uc21c\uc11c\ub300\ub85c \ubcf4\uc5ec\uc90d\ub2c8\ub2e4. \uc0ac\uc774\ud2b8\uc5d0 \uc778\uae30 \ubaa9\ub85d\uc774 \ub530\ub85c \uc5c6\uc5b4 \uc778\uae30 \ud0ed\ub3c4 \ucd5c\uc2e0 \uc544\uce74\uc774\ube0c\ub97c \ubcf4\uc5ec\uc90d\ub2c8\ub2e4(0.1.1). 2026-12-24 \uae30\uc900 \ud655\uc7a5 \uc791\uc5c5 \uc11c\ubc84(\ubbf8\uad6d AWS)\uc5d0\uc11c\ub294 Cloudflare\uac00 \uc774 \ub124\ud2b8\uc6cc\ud06c(ASN)\ub97c \ub9c9\uc544(HTTP 403, error code 1005) \uc11c\ubc84 \ub77c\uc774\ube0c \ud655\uc778\uc744 \ubabb \ud588\uace0, \uc77c\ubcf8 \uacbd\uc720 \ube0c\ub77c\uc6b0\uc800\uc640 \uc544\uce74\uc774\ube0c \ucea1\ucc98\ub85c \uc2e4\uc81c \uad6c\uc870\ub97c \ud655\uc778\ud574 \uc791\uc131\ud588\uc2b5\ub2c8\ub2e4. \uc571\uc5d0\uc11c 403\u00b7\uc5f0\uacb0 \ub04a\uae40\uc774 \ub098\uba74 VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 '\ucd9c\uad6c \ub178\ub4dc'\ub97c \uc0ac\uc6a9\ud558\uc138\uc694. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uba74 \uc18c\uc2a4 \uc124\uc815\uc758 '\uc0ac\uc774\ud2b8 \uc8fc\uc18c'\ub97c \ubc14\uafd4 \uc8fc\uc138\uc694. 0.1.1\uc5d0\uc11c\ub294 \uc81c\ubaa9 h2\uac00 \uc5c6\ub294 TGP\u00b7\uc81c\ud734 \uac24\ub7ec\ub9ac(/cosplay/\u00b7/kogal/\u00b7/asian4you/\u00b7/xjapanese/\u00b7/idols69/\u00b7/jsexnetwork/\u00b7/photo/ \ub4f1)\ub3c4 <title>\uacfc \ud398\uc774\uc9c0 \uc548 \uc0ac\uc9c4 \ub9c1\ud06c\ub85c \uc5f4\ub3c4\ub85d \uace0\ucce4\uc2b5\ub2c8\ub2e4."
}];

const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// 2026-12 \uae30\uc900 \ubaa8\ubc14\uc77c Chrome UA.
const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
const ACCEPT_LANGUAGE = "ja-JP,ja;q=0.9,en;q=0.7";
const SEC_CH_UA = "\"Not_A Brand\";v=\"24\", \"Chromium\";v=\"158\", \"Google Chrome\";v=\"158\"";

// \uc544\uce74\uc774\ube0c \ub9c8\uc9c0\ub9c9 \ucabd(\uc0ac\uc774\ud2b8 \ud398\uc774\uc9c0 \ub9e4\uae40\uc758 Last \ub9c1\ud06c = /archive/99).
const ARCHIVE_LAST = 99;

// \uc9e7\uc740 HTML \uba54\ubaa8\ub9ac \uce90\uc2dc: \uc0c1\uc138(getDetail) \u2192 \uc77d\uae30(getPageList)\uc5d0\uc11c \uac19\uc740 \ud398\uc774\uc9c0\ub97c \ub2e4\uc2dc \ubc1b\uc9c0 \uc54a\ub294\ub2e4.
const HTML_CACHE_TTL = 120; // \ucd08
const HTML_CACHE_MAX = 8;   // \uc8fc\uc18c \uc218

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();
const nodeText = n => clean(n && n.text);
const attr = (n, k) => String((n && n.attr(k)) || "").trim();

function addUnique(arr, value) {
    const v = clean(value);
    if (v && arr.indexOf(v) < 0) arr.push(v);
}

// QuickJS \uc5d0\ub294 URL \uc804\uc5ed \uac1d\uccb4\uac00 \uc5c6\ub2e4. \uc608\uc81c \uc18c\uc2a4\uc758 \uc808\ub300 URL \ud574\uc11d\uae30\ub97c \uadf8\ub300\ub85c \uc4f4\ub2e4.
function absoluteUrl(value, base) {
    value = String(value || "").trim();
    if (!value) return "";
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) {
        if (!/^https?:\/\/[^/?#\s]+/i.test(value)) throw new Error("\uc9c0\uc6d0\ud558\uc9c0 \uc54a\ub294 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        return value;
    }
    const match = /^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?/i.exec(base);
    if (!match) throw new Error("\uc798\ubabb\ub41c \uae30\ubcf8 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
    if (value.startsWith("//")) return absoluteUrl(match[1] + ":" + value, base);
    const origin = match[1] + "://" + match[2];
    const path = match[3] || "/";
    if (value.startsWith("#")) return origin + path + (match[4] || "") + value;
    if (value.startsWith("?")) return origin + path + value;
    const parts = /^([^?#]*)([\s\S]*)$/.exec(value);
    const segments = (parts[1].startsWith("/") ? parts[1] : path.slice(0, path.lastIndexOf("/") + 1) + parts[1]).split("/");
    const resolved = [];
    for (const part of segments) {
        if (part === "..") { if (resolved.length > 1) resolved.pop(); }
        else if (part !== ".") resolved.push(part);
    }
    const directory = /(?:^|\/)(?:\.|\.\.)$/.test(parts[1]);
    return origin + (resolved.join("/") || "/") + (directory && resolved.length > 1 ? "/" : "") + parts[2];
}

function normalizePath(p) {
    let s = String(p || "").trim();
    if (!s) return "";
    const q = s.indexOf("?");
    if (q >= 0) s = s.slice(0, q);
    const h = s.indexOf("#");
    if (h >= 0) s = s.slice(0, h);
    if (!s.startsWith("/")) s = "/" + s;
    if (!s.endsWith("/") && !/\.[a-z0-9]{2,5}$/i.test(s)) s += "/";
    return s;
}

// \ubaa9\ub85d\uc758 \uac24\ub7ec\ub9ac \ub9c1\ud06c\ub294 /gallery/<id>/<\uc774\ub984>/<\uc2e4\uc81c \uc8fc\uc18c> \uaf34\uc774\ub2e4(\uc608:
// /gallery/542655/\u5ca1\u5d0e\u7f8e\u9234/https://jjgirls.com/japanese/misuzu-okazaki/3/).
// jjgirls.com \uc548\uc758 \uc2e4\uc81c \uacbd\ub85c\ub9cc \uaebc\ub0b4 \uc0c1\ub300 \uacbd\ub85c\ub85c \ub3cc\ub824\uc8fc\uace0, \ub2e4\ub978 \uc0ac\uc774\ud2b8(javtube \ub4f1)\ub85c \uac00\ub294 \ub9c1\ud06c\ub294 \uac74\ub108\ub6f4\ub2e4.
function galleryPath(href) {
    const raw = String(href || "").trim();
    if (!raw) return "";
    let target = "";
    const m = /\/gallery\/\d+\/[^/]*\/(https?:\/\/[^\s?#]+)/i.exec(raw);
    if (m) target = m[1];
    else if (/^https?:\/\//i.test(raw)) target = raw;
    else return normalizePath(raw);
    const t = /^https?:\/\/(?:www\.)?jjgirls\.com(\/[^\s?#]*)/i.exec(target);
    if (!t) return "";
    return normalizePath(t[1]);
}

// \uac24\ub7ec\ub9ac \uacbd\ub85c\uc758 \ub05d \ubc88\ud638(\uc608: /japanese/misuzu-okazaki/3/ \u2192 3). \uc5c6\uc73c\uba74 0.
function galleryNo(path) {
    const m = /\/(\d+)\/$/.exec(String(path || ""));
    return m ? Number(m[1]) : 0;
}

// \ud30c\uc77c \uc774\ub984 \ub05d \ubc88\ud638(\uc0ac\uc9c4 \uc21c\uc11c). \uc608: misuzu-okazaki-12.jpg \u2192 12, japanhdv_01.jpg \u2192 1, 01.jpg \u2192 1
function photoNo(url) {
    const m = /(?:^|[\/_-])(\d+)\.(?:jpe?g|png|webp)(?:\?|#|$)/i.exec(String(url || ""));
    return m ? Number(m[1]) : 0;
}

// <title> \uc5d0\uc11c \uc0ac\uc774\ud2b8 \uaf2c\ub9ac\ud45c(" @ JJGirls AV Girls" \ub4f1)\ub97c \ub5bc\uace0 \uc81c\ubaa9\ub9cc \uaebc\ub0b8\ub2e4.
function documentTitle(doc) {
    const t = doc.selectFirst("title");
    let s = clean(t ? nodeText(t) : "");
    if (!s) return "";
    const at = s.lastIndexOf(" @ ");
    if (at > 0) s = clean(s.slice(0, at));
    s = clean(s.replace(/\s*\|\s*JJGirls.*$/i, ""));
    return s;
}

// \uc0ac\uc774\ud2b8 \uacf5\ud1b5 \uba38\ub9ac\ub9d0(\ud658\uc601\ubb38\u00b7\uc544\uce74\uc774\ube0c \uc548\ub0b4 \ub4f1)\uc740 \uc81c\ubaa9\uc73c\ub85c \uc4f0\uc9c0 \uc54a\ub294\ub2e4.
const GENERIC_HEADING_RE = /^[:\uff1a]|welcome to|JJGirls (Hot|Pure)|The Finest Japanese|^Hot Japanese AV Girls|^JJGirls\b/i;

function headingTitle(doc) {
    for (const tag of ["h1", "h2", "h3", "h4"]) {
        for (const h of doc.select(tag)) {
            const t = clean(nodeText(h));
            if (!t || t.length < 2 || t.length > 140) continue;
            if (GENERIC_HEADING_RE.test(t)) continue;
            return t;
        }
    }
    return "";
}

function slugName(s) {
    return clean(String(s || "").replace(/[-_]+/g, " ").replace(/\b([a-z])/g, (m, c) => c.toUpperCase()));
}

// \uacbd\ub85c\uc5d0\uc11c \ubaa8\ub378 \uc2ac\ub7ec\uadf8\ub97c \uaebc\ub0b8\ub2e4(\uc81c\ubaa9 h2\uac00 \uc5c6\ub294 TGP \uac24\ub7ec\ub9ac\uc6a9).
// /japanese/<\ubaa8\ub378>/<\ubc88\ud638>/, /cosplay/<\ubaa8\ub378>/<\ubc88\ud638>/, /uncensored/<\uc0ac\uc774\ud2b8>/<\ubaa8\ub378>/<\ubc88\ud638>/, /photo/<\uc0ac\uc774\ud2b8>/<\ubaa8\ub378>/<..>/
function modelFromPath(path) {
    const segs = String(path || "").split("?")[0].split("#")[0].split("/").filter(Boolean);
    if (segs.length < 2) return "";
    const cat = segs[0];
    let raw = (cat === "uncensored" || cat === "photo") ? (segs[2] || "") : (segs[1] || "");
    if (!raw || /^\d+$/.test(raw)) return "";
    try { raw = decodeURIComponent(raw); } catch (e) {}
    return slugName(raw);
}

// \uacbd\ub85c\ub9cc \ub0a8\uc558\uc744 \ub54c\uc758 \uc784\uc2dc \uc81c\ubaa9: "\ubaa8\ub378 \uc774\ub984 \ubc88\ud638" (\uc608: /cosplay/manami/1/ \u2192 "Manami 1").
function pathTitle(path) {
    const segs = String(path || "").split("?")[0].split("#")[0].split("/").filter(Boolean);
    if (!segs.length) return "";
    const model = modelFromPath(path);
    const last = segs[segs.length - 1];
    if (model && /^\d+$/.test(last)) return model + " " + last;
    if (model) return model;
    return slugName(last);
}

// \uc0ac\uc9c4 \ud56d\ubaa9 \uc815\ub9ac: \uc774 \uac24\ub7ec\ub9ac \ud3f4\ub354\uc758 \uc0ac\uc9c4\ub9cc \uace0\ub974\uace0 \ubc88\ud638\uc21c(\ubc88\ud638\uac00 \uc5c6\uc73c\uba74 DOM \uc21c\uc11c)\uc73c\ub85c \uc815\ub82c\ud55c\ub2e4.
function finishPhotoItems(items, pageUrl, keepAllIfOwnEmpty) {
    const baseEnd = pageUrl.endsWith("/") ? pageUrl : pageUrl + "/";
    const baseMatch = /^(https?:\/\/[^\/]+)(\/.*)$/i.exec(baseEnd);
    const basePath = baseMatch ? baseMatch[2] : "";
    const baseSegs = basePath.split("/").filter(Boolean);
    // \uc774 \uac24\ub7ec\ub9ac \ud3f4\ub354\uc758 \uc8fc\uc18c\uba74 \uc0ac\uc774\ud2b8 \uc8fc\uc18c(baseUrl) \uae30\uc900\uc73c\ub85c \ub9de\ucd98\ub2e4(\uc0c1\ub300\u00b7\uc808\ub300 \ub9c1\ud06c \ubaa8\ub450 \uac19\uc740 \uc8fc\uc18c\ub85c).
    // \uc0ac\uc774\ud2b8\uac00 \uac00\ub054 \uccab \uacbd\ub85c \uc870\uac01\uc744 \uc798\ubabb \uc801\ub294\ub2e4(\uc608: /japanese/ayumi-iwasa/27/ \ud398\uc774\uc9c0\uc758 /japaneses/... \ub9c1\ud06c).
    // \uac19\uc740 \uac24\ub7ec\ub9ac\uc758 \ucca0\uc790 \uc624\ud0c0 \ub9c1\ud06c\ub3c4 \ud398\uc774\uc9c0 \uc8fc\uc18c \uae30\uc900\uc73c\ub85c \uace0\uccd0 \uc900\ub2e4.
    const repair = (u) => {
        const um = /^(https?:\/\/[^\/]+)(\/.*)$/i.exec(u);
        if (!um || !baseMatch) return "";
        const uPath = um[2];
        if (uPath.indexOf(basePath) === 0) return baseEnd + uPath.slice(basePath.length);
        if (baseSegs.length < 2) return "";
        const uSegs = uPath.split("/").filter(Boolean);
        if (uSegs.length <= baseSegs.length) return "";
        for (let i = 1; i < baseSegs.length; i++) if (uSegs[i] !== baseSegs[i]) return "";
        return baseEnd + uSegs.slice(baseSegs.length).join("/");
    };
    const own = [];
    const used = new Set();
    for (const x of items) {
        const fixed = repair(x.url);
        if (!fixed || used.has(fixed)) continue;
        used.add(fixed);
        own.push({ url: fixed, no: photoNo(fixed), idx: x.idx });
    }
    const use = own.length ? own : (keepAllIfOwnEmpty ? items : []);
    use.sort((x, y) => {
        if (x.no && y.no && x.no !== y.no) return x.no - y.no;
        if (x.no && !y.no) return -1;
        if (!x.no && y.no) return 1;
        return x.idx - y.idx;
    });
    return use.map(x => x.url);
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }

    get client() { return this._client || (this._client = new Client({ timeout: 15 })); }

    urlOf(path) { return absoluteUrl(path, this.baseUrl + "/"); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    get baseUrl() {
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://jjgirls.com \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.");
        return url;
    }

    htmlCacheGet(url) {
        const m = this._htmlCache;
        if (!m) return null;
        const e = m[url];
        if (!e) return null;
        if (Date.now() - e.t > HTML_CACHE_TTL * 1000) { delete m[url]; return null; }
        return e.h;
    }

    htmlCachePut(url, html) {
        const m = this._htmlCache || (this._htmlCache = {});
        const keys = Object.keys(m);
        if (!(url in m) && keys.length >= HTML_CACHE_MAX) {
            let old = keys[0], oldT = m[old].t;
            for (const k of keys) if (m[k].t < oldT) { old = k; oldT = m[k].t; }
            delete m[old];
        }
        m[url] = { h: html, t: Date.now() };
    }

    // \uc571\uc740 \uc124\uce58\ud560 \ub54c\uc640 \ud45c\uc9c0\u00b7\uc0ac\uc9c4 \uc694\uccad\uc5d0 getHeaders(baseUrl) \uacb0\uacfc\ub97c \uc4f4\ub2e4 \u2192 \uc774\ubbf8\uc9c0 Accept \ub97c \uc5ec\uae30 \ub454\ub2e4.
    getHeaders(url) {
        const m = /^https?:\/\/[^\/?#]+/i.exec(url || "");
        const origin = m ? m[0] : "";
        return {
            "User-Agent": USER_AGENT,
            "Referer": (!origin || origin === this.source.baseUrl ? this.baseUrl : origin) + "/",
            "Accept": IMAGE_ACCEPT
        };
    }

    pageHeaders() {
        return {
            "User-Agent": USER_AGENT,
            "Referer": this.baseUrl + "/",
            "Accept": DOCUMENT_ACCEPT,
            "Accept-Language": ACCEPT_LANGUAGE,
            "Upgrade-Insecure-Requests": "1",
            "Sec-CH-UA": SEC_CH_UA,
            "Sec-CH-UA-Mobile": "?1",
            "Sec-CH-UA-Platform": "\"Android\"",
            "Sec-Fetch-Dest": "document",
            "Sec-Fetch-Mode": "navigate",
            "Sec-Fetch-Site": "same-origin",
            "Sec-Fetch-User": "?1"
        };
    }

    connectionError() {
        return "\uc0ac\uc774\ud2b8\uc5d0 \uc5f0\uacb0\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.";
    }

    blockedError(status, body) {
        if (/error code:?\s*1005/i.test(body || ""))
            return "Cloudflare\uac00 \uc774 \ub124\ud2b8\uc6cc\ud06c\uc758 \uc811\uc18d\uc744 \ub9c9\uc558\uc2b5\ub2c8\ub2e4 (error code 1005). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ucf1c \uc8fc\uc138\uc694.";
        return "\uc0ac\uc774\ud2b8\uac00 \uc694\uccad\uc744 \uac70\ubd80\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + "). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.";
    }

    getSourcePreferences() {
        return [{
            key: "base_url",
            editTextPreference: {
                title: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                summary: "\ube44\uc6cc \ub450\uba74 \uae30\ubcf8 \uc8fc\uc18c(https://jjgirls.com)\ub97c \uc501\ub2c8\ub2e4",
                value: "", dialogTitle: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                dialogMessage: "\uc608: https://jjgirls.com"
            }
        }];
    }

    async fetchHtml(path, fresh) {
        const url = this.urlOf(path);
        if (!fresh) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        for (let attempt = 0; attempt < 2; attempt++) {
            let res;
            try {
                res = await this.client.get(url, this.pageHeaders());
            } catch (e) {
                throw new Error(this.connectionError());
            }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            if (status >= 200 && status < 300) {
                if (/error code:?\s*1005/i.test(body)) throw new Error(this.blockedError(403, body));
                this.htmlCachePut(url, body);
                return body;
            }
            if (status === 403) throw new Error(this.blockedError(403, body));
            if (status === 404) throw new Error("\uac24\ub7ec\ub9ac\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4 (HTTP 404).");
            if (![408, 500, 502, 503, 504].includes(status) || attempt === 1)
                throw new Error("\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + ").");
            await new Promise(r => setTimeout(r, 800));
        }
    }

    // \ubaa9\ub85d \uce74\ub4dc: div.p160222 > a[href="/gallery/\u2026"] > img(thumb) + \ubaa8\ub378 \uc774\ub984
    cards(root) {
        const list = [], seen = new Set();
        let anchors = root.select("div.p160222 a");
        if (!anchors.length) anchors = root.select("a[href*='/gallery/']");
        for (const a of anchors) {
            const rawHref = attr(a, "href");
            if (!rawHref) continue;
            const link = galleryPath(rawHref);
            if (!link || seen.has(link)) continue;
            const img = a.selectFirst("img");
            let name = nodeText(a);
            if (!name && img) name = clean(attr(img, "alt"));
            if (!name) continue;
            const no = galleryNo(link);
            if (no > 0 && link.indexOf("/japanese/") === 0) name = name + " (" + no + ")";
            seen.add(link);
            const raw = img ? (attr(img, "src") || attr(img, "data-src")) : "";
            let imageUrl = "";
            try { imageUrl = raw ? absoluteUrl(raw, this.baseUrl + "/") : ""; } catch (e) { imageUrl = ""; }
            list.push({ name: name, link: link, imageUrl: imageUrl });
        }
        return list;
    }

    archiveHasNext(doc, page) {
        if (page >= ARCHIVE_LAST) return false;
        const want = "/archive/" + (page + 1);
        for (const a of doc.select("a")) {
            if (attr(a, "href") === want) return true;
        }
        for (const a of doc.select("a")) {
            if (nodeText(a) === "Next" && attr(a, "href")) return true;
        }
        return false;
    }

    searchHasNext(doc, page) {
        for (const a of doc.select("a")) {
            const h = attr(a, "href");
            const m = /[?&]page=(\d+)/.exec(h);
            if (m && Number(m[1]) === page + 1) return true;
        }
        for (const a of doc.select("a")) {
            if (nodeText(a) === "Next" && attr(a, "href")) return true;
        }
        return false;
    }

    async archiveListing(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        if (page > ARCHIVE_LAST) return { list: [], hasNextPage: false };
        const doc = new Document(await this.fetchHtml("/archive/" + page));
        const list = this.cards(doc);
        if (!list.length && !doc.select("a[href='/archive/1']").length && !doc.select("a[href='/archive/" + page + "']").length)
            throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
        return { list: list, hasNextPage: list.length > 0 && this.archiveHasNext(doc, page) };
    }

    // \uc0ac\uc774\ud2b8\uc5d0 \ubcc4\ub3c4 \uc778\uae30 \ubaa9\ub85d\uc774 \uc5c6\uc5b4 \ucd5c\uc2e0 \uc544\uce74\uc774\ube0c\ub97c \uadf8\ub300\ub85c \uc4f4\ub2e4.
    getPopular(page) { return this.archiveListing(page); }

    getLatestUpdates(page) { return this.archiveListing(page); }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const q = clean(query).slice(0, 60);
        if (!q) return this.archiveListing(page);
        let path = "/match.php?model=" + encodeURIComponent(q);
        if (page > 1) path += "&page=" + page;
        const doc = new Document(await this.fetchHtml(path));
        const list = this.cards(doc);
        return { list: list, hasNextPage: list.length > 0 && this.searchHasNext(doc, page) };
    }

    // \uac24\ub7ec\ub9ac \ubcf8\ubb38 \uc0ac\uc9c4 \uc8fc\uc18c(\uc6d0\ubcf8 JPG). \ud398\uc774\uc9c0\uc5d0\ub294 \ubc88\ud638\uac00 \ub4a4\uc11e\uc5ec \uc788\uc5b4 \ud30c\uc77c \ub05d \ubc88\ud638\ub85c \uc815\ub82c\ud55c\ub2e4.
    photoUrls(doc, pageUrl) {
        const items = [];
        const seen = new Set();
        let idx = 0;
        const add = (raw) => {
            const v = String(raw || "").trim();
            if (!v || /^(data|blob):/i.test(v)) return;
            if (!/\.(jpe?g|png|webp)(\?|#|$)/i.test(v)) return;
            if (/\/templates\/|\/graphics\//i.test(v)) return;
            let abs;
            try { abs = absoluteUrl(v, pageUrl); } catch (e) { return; }
            if (!/^https?:\/\//i.test(abs)) return;
            if (seen.has(abs)) return;
            seen.add(abs);
            items.push({ url: abs, no: photoNo(abs), idx: idx++ });
        };
        // 1) jjgirls \ubcf8\ubb38 \uac24\ub7ec\ub9ac: div.p160222 \uc548\uc758 \uc0ac\uc9c4 \ub9c1\ud06c(\uc6d0\ubcf8)
        if (doc.select("div.p160222").length) {
            for (const a of doc.select("div.p160222 a")) add(attr(a, "href"));
            if (!items.length) for (const img of doc.select("div.p160222 img")) add(attr(img, "src") || attr(img, "data-src"));
            if (items.length) return finishPhotoItems(items, pageUrl, true);
        }
        // 2) TGP\u00b7\uc81c\ud734 \uac24\ub7ec\ub9ac: \ubcf8\ubb38 \ube14\ub85d \uc5c6\uc774 \ud398\uc774\uc9c0 \uc548\uc758 \uc0ac\uc9c4 \ub9c1\ud06c\ub9cc \uc788\ub294 \uacbd\uc6b0
        //    (/cosplay/\u00b7/kogal/\u00b7/asian4you/\u00b7/xjapanese/\u00b7/idols69/\u00b7/jsexnetwork/\u00b7/photo/ \ub4f1)
        for (const a of doc.select("a")) add(attr(a, "href"));
        if (items.length) return finishPhotoItems(items, pageUrl, false);
        // 3) \uc0ac\uc9c4 \ub9c1\ud06c \uc5c6\uc774 img \ud0dc\uadf8\ub9cc \uc788\ub294 \uacbd\uc6b0
        for (const img of doc.select("img")) add(attr(img, "src") || attr(img, "data-src"));
        return finishPhotoItems(items, pageUrl, false);
    }

    findTitleBlock(doc) {
        const h2s = doc.select("h2");
        for (const h of h2s) {
            for (const a of h.select("a")) {
                if (attr(a, "href").indexOf("/model/") >= 0) return h;
            }
        }
        for (const h of h2s) {
            if (/gallery/i.test(nodeText(h))) return h;
        }
        return null;
    }

    titleInfo(hd) {
        const info = { en: "", jp: "", label: "", tags: [] };
        if (!hd) return info;
        for (const a of hd.select("a")) {
            if (attr(a, "href").indexOf("/model/") >= 0) { info.en = nodeText(a); break; }
        }
        const iEl = hd.selectFirst("i");
        if (iEl) {
            const a = iEl.selectFirst("a");
            info.jp = nodeText(a) || nodeText(iEl);
        }
        const uEl = hd.selectFirst("u");
        if (uEl) info.label = nodeText(uEl);
        for (const em of hd.select("em")) {
            for (const a of em.select("a")) addUnique(info.tags, nodeText(a));
        }
        return info;
    }

    async getDetail(url) {
        const path = normalizePath(String(url || "").indexOf("jjgirls.com") >= 0 ? (/^https?:\/\/[^\/]+(.+)$/i.exec(String(url)) || ["", ""])[1] : url);
        if (!path || path.indexOf("/gallery/") === 0) throw new Error("\uc798\ubabb\ub41c \uac24\ub7ec\ub9ac \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const pageUrl = this.urlOf(path);
        const html = await this.fetchHtml(path);
        const doc = new Document(html);
        const photos = this.photoUrls(doc, pageUrl);
        const hd = this.findTitleBlock(doc);
        // h2 \uc81c\ubaa9 \ube14\ub85d\ub3c4 \uc5c6\uace0 \uc0ac\uc9c4\ub3c4 \uc5c6\ub294 \ud398\uc774\uc9c0(\ub9ac\ub2e4\uc774\ub809\ud2b8\u00b7\ucc28\ub2e8\u00b7404 \ubcf8\ubb38 \ub4f1)\ub9cc \uc2e4\ud328\ub85c \ubcf8\ub2e4.
        if (!hd && !photos.length) throw new Error("\uac24\ub7ec\ub9ac \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const info = this.titleInfo(hd);
        const en = info.en;
        const jp = info.jp;
        const label = info.label;
        const tags = info.tags;
        let name = "";
        if (jp && en) name = jp + " / " + en;
        else name = jp || en;
        if (!name && hd) name = nodeText(hd);
        if (label) name = name ? name + " \u2014 " + label : label;
        if (!name) name = documentTitle(doc) || headingTitle(doc) || pathTitle(path);
        if (!name) throw new Error("\uac24\ub7ec\ub9ac \uc81c\ubaa9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");

        const model = en || jp || modelFromPath(path);
        const imageUrl = photos.length ? photos[0] : "";

        const chapters = [{
            name: photos.length ? "\uc0ac\uc9c4 " + photos.length + "\uc7a5" : "\uc804\uccb4 \uc0ac\uc9c4",
            url: path, dateUpload: null, scanlator: null
        }];

        const summary = [];
        if (en) summary.push("\ubaa8\ub378: " + (jp ? jp + " (" + en + ")" : en));
        else if (jp) summary.push("\ubaa8\ub378: " + jp);
        else if (model) summary.push("\ubaa8\ub378: " + model);
        if (label) summary.push("\uac24\ub7ec\ub9ac: " + label);
        if (tags.length) summary.push("\ud0dc\uadf8: " + tags.join(", "));
        if (photos.length) summary.push("\uc0ac\uc9c4: " + photos.length + "\uc7a5");

        return {
            name: name,
            link: path,
            imageUrl: imageUrl,
            description: summary.join("\n"),
            author: en || jp || model,
            artist: jp,
            genre: tags,
            status: 1,
            chapters: chapters
        };
    }

    async getPageList(url) {
        let path = String(url || "");
        if (/^https?:\/\//i.test(path)) path = (/^https?:\/\/[^\/]+(.+)$/i.exec(path) || ["", ""])[1] || "";
        path = normalizePath(path);
        if (!path) throw new Error("\uc798\ubabb\ub41c \uac24\ub7ec\ub9ac \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const pageUrl = this.urlOf(path);
        const html = await this.fetchHtml(path);
        const doc = new Document(html);
        const photos = this.photoUrls(doc, pageUrl);
        if (!photos.length) throw new Error("\uc774 \uac24\ub7ec\ub9ac\uc5d0\uc11c \uc0ac\uc9c4\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const headers = { "User-Agent": USER_AGENT, "Referer": pageUrl, "Accept": IMAGE_ACCEPT };
        return photos.map(u => ({ url: u, headers: headers }));
    }
}
