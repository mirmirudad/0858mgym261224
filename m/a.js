const mangayomiSources = [{
    "id": 792057029,
    "name": "4KHD",
    "lang": "ko",
    "baseUrl": "https://www.4khd.com",
    "iconUrl": "https://example.invalid/4khd/icon/4khd.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "\uad6d\ub0b4 \ud1b5\uc2e0\uc0ac \ud68c\uc120\uc5d0\uc11c \ucc28\ub2e8\ub41c \uc774\ub825\uc774 \uc788\ub294 \uc0ac\uc774\ud2b8\uc785\ub2c8\ub2e4. \ubaa9\ub85d\uc774\ub098 \uc0ac\uc9c4\uc774 \uc548 \uc5f4\ub9ac\uba74 \uc571 \uc124\uc815\uc758 'SNI \ud30c\ud3b8\ud654'\ub97c \ucf1c\uac70\ub098 \uc774 \ud655\uc7a5\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \uace8\ub77c \ubcf4\uc138\uc694. 0.1.1\uc5d0\uc11c\ub294 \uc5f4\ub9b0 HTML\uc744 \uc7a0\uae50 \uba54\ubaa8\ub9ac\uc5d0 \uce90\uc2dc\ud574 \uc0c1\uc138\u21921\ucabd\uc744 \ub2e4\uc2dc \ubc1b\uc9c0 \uc54a\uace0, \uc5ec\ub7ec \ucabd \uac8c\uc2dc\ubb3c\uc758 \ub098\uba38\uc9c0 \ucabd\uc744 3\uac1c\uc529 \ubcd1\ub82c\ub85c \ubbf8\ub9ac \ubc1b\uc544 \ucabd \ub118\uae40\uc774 \ube68\ub77c\uc84c\uc2b5\ub2c8\ub2e4. \uc0ac\uc9c4 \ud654\uc9c8 \uc124\uc815(\ube60\ub974\uac8c 800px / \uc6d0\ubcf8 1300px)\uc744 \ucd94\uac00\ud574 \uae30\ubcf8\uc740 \ube60\ub974\uac8c\uc785\ub2c8\ub2e4. \uc0ac\uc9c4\uc740 pic.4khd.com(\u2192googleusercontent.com)\uc5d0\uc11c \ubd88\ub7ec\uc635\ub2c8\ub2e4."
}];

// \uc778\uc571 \ucf54\ub4dc \ud3b8\uc9d1\uae30\ub85c \ub9cc\ub4e0 \uc18c\uc2a4\ub294 index.json \uba54\ud0c0\ub370\uc774\ud130(baseUrl \ub4f1)\uac00 \ube44\uc5b4 \uc788\uc744 \uc218 \uc788\uc5b4,
// \uadf8\ub7f4 \ub54c \uc4f0\ub294 \uae30\ubcf8 \uc8fc\uc18c\ub294 \ud30c\uc77c \uc704 \ud5e4\ub354\uc758 baseUrl \ud558\ub098\ub9cc \ub454\ub2e4.
const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// Chrome/158 \uc740 2026-12 \uae30\uc900 \ud604\uc7ac \uba54\uc774\uc800 \ubc84\uc804. \uc774 \uc0ac\uc774\ud2b8\ub294 UA \ub97c \uad6c\ubd84\ud558\uc9c0 \uc54a\uc9c0\ub9cc \uc77c\uad00\ub418\uac8c \ubcf4\ub0b8\ub2e4.
const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";

// \uc0ac\uc774\ud2b8 \uc0c1\ub2e8 \uba54\ub274(popular / cosplay / album)\uc640 \uac19\uc740 \ubd84\ub958. 2026-12-23 \uc0ac\uc774\ud2b8 \ud655\uc778 \uae30\uc900.
// \uac12\uc740 \ubaa9\ub85d \uc8fc\uc18c /pages/<\uac12> \uc5d0 \uadf8\ub300\ub85c \ub4e4\uc5b4\uac04\ub2e4. \uccab \ud56d\ubaa9("all")\uc740 \ud648(\ucd5c\uadfc \uc5c5\ub370\uc774\ud2b8) \ubaa9\ub85d\uc774\ub2e4.
const CATEGORIES = [
    ["all", "\uc804\uccb4 (\ucd5c\uadfc \uc5c5\ub370\uc774\ud2b8)"],
    ["popular", "\uc778\uae30 (popular)"],
    ["cosplay", "\ucf54\uc2a4\ud50c\ub808\uc774 (cosplay)"],
    ["album", "\uc568\ubc94 (album)"]
];

// \uc6cc\ub4dc\ud504\ub808\uc2a4 \ucffc\ub9ac \ube14\ub85d\uc758 \ud398\uc774\uc9c0 \ub9e4\uae40 \ud30c\ub77c\ubbf8\ud130. 2026-12-23 \ud655\uc778: /?query-3-page=2, /pages/cosplay?query-3-page=2
const PAGER = "query-3-page";

// \uc9e7\uc740 HTML \uba54\ubaa8\ub9ac \uce90\uc2dc. \uc0c1\uc138(getDetail)\ub97c \uc5f4\uace0 \ubc14\ub85c 1\ucabd(getPageList)\uc744 \uc5f4 \ub54c\ucc98\ub7fc
// \uac19\uc740 \uc8fc\uc18c\ub97c \ub418\ud480\uc774\ud574 \ubc1b\uc9c0 \uc54a\uac8c \ud55c\ub2e4. \uc11c\ube44\uc2a4 \uc778\uc2a4\ud134\uc2a4\uac00 \uc720\uc9c0\ub418\ub294 \ub3d9\uc548\ub9cc \ub0a8\ub294\ub2e4.
const HTML_CACHE_TTL = 120; // \ucd08
const HTML_CACHE_MAX = 8;   // \uc8fc\uc18c \uc218
// \ucabd \ubaa9\ub85d \uce90\uc2dc. \uac19\uc740 \uac8c\uc2dc\ubb3c\uc758 \ub2e4\ub978 \ucabd(2\ucabd~)\uc744 \ubbf8\ub9ac \ubc1b\uc544 \ub450\uace0 \uaebc\ub0b4 \uc4f4\ub2e4.
const PAGE_CACHE_TTL = 300; // \ucd08
const GALLERY_MAX = 30;     // \ubbf8\ub9ac \ubc1b\uc744 \uc218 \uc788\ub294 \ucd5c\ub300 \ucabd \uc218
const PREFETCH_CONCURRENCY = 3;
const PREFETCH_BUDGET = 15000; // ms, \ucabd \ubbf8\ub9ac \ubc1b\uae30\uc5d0 \uc4f0\ub294 \uc804\uccb4 \uc2dc\uac04 \uc0c1\ud55c
const PREFETCH_TIMEOUT = 8;    // \ucd08, \ubbf8\ub9ac \ubc1b\uae30 \uc694\uccad \ud558\ub098\uc758 \uc0c1\ud55c(\ubcc4\ub3c4 Client)

// \uc0ac\uc9c4 \ud654\uc9c8 \uc124\uc815(image_quality: fast | original)\uc5d0 \ub530\ub77c \ubc14\uafd4 \ubd80\ub97c \ud06c\uae30 \uc9c0\uc2dc\uc5b4.
// \uc0ac\uc9c4 \uc8fc\uc18c\ub294 googleusercontent \ud615\uc2dd .../<\ud06c\uae30\uc9c0\uc2dc\uc5b4>/<\ud30c\uc77c\uba85> \uc774\uace0, pic.4khd.com \uc774
// \uac19\uc740 \uacbd\ub85c\uc758 \uc9c0\uc2dc\uc5b4\ub97c \uadf8\ub300\ub85c 301 \ub85c \ub118\uae34\ub2e4. 2026-12-23 \ub77c\uc774\ube0c \ud655\uc778:
//   w1300-rw(\uc6d0\ubcf8, 194KB, 1300x1949), w800-rw(93KB, 800x1200), w600-rw(61KB, 600x900)
//   \ubaa9\ub85d \uce74\ub4dc w1090-h1500-p-k-no-rw(145KB) \u2192 w400-h550-p-k-no-rw(26KB, 400x550)
const IMG_PAGE_FAST = "w800-rw";
const IMG_CARD_FAST = "w400-h550-p-k-no-rw";

// googleusercontent \uacc4\uc5f4(pic.4khd.com \ud3ec\ud568) \uc8fc\uc18c\uc758 \ud06c\uae30 \uc9c0\uc2dc\uc5b4\ub9cc \ubc14\uafbc\ub2e4. \ud615\uc2dd\uc774 \ub2e4\ub974\uba74 \uadf8\ub300\ub85c \ub3cc\ub824\uc900\ub2e4.
function resizeGoogleImage(url, size) {
    const v = String(url || "");
    const m = /^(https?:\/\/)([^/]+)(\/.*\/)([^/]+)\/([^/?#]+)([?#]\S*)?$/i.exec(v);
    if (!m) return v;
    const host = m[2].toLowerCase();
    if (!/(?:^|\.)(?:pic\.4khd\.com|googleusercontent\.com)$/.test(host)) return v;
    if (!/^(?:s\d+|w\d+|h\d+)(?:-[a-z0-9]+)*$/i.test(m[4])) return v;
    if (m[4] === size) return v;
    return m[1] + m[2] + m[3] + size + "/" + m[5] + (m[6] || "");
}

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();
const nodeText = n => clean(n && n.text);
const text = (n, sel) => (sel ? nodeText(n && n.selectFirst(sel)) : nodeText(n));
const attr = (n, k) => String((n && n.attr(k)) || "").trim();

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

// \uac8c\uc2dc\ubb3c \uc8fc\uc18c(https://www.4khd.com/content/22/<slug>.html[/N])\uc5d0\uc11c \uc0ac\uc774\ud2b8 \uae30\uc900 \uacbd\ub85c\ub9cc \ubf51\ub294\ub2e4.
// \uc0c1\ub300 \uacbd\ub85c(/content/...)\ub85c \ub3cc\ub824\uc918\uc57c \uc0ac\uc6a9\uc790\uac00 \uc0ac\uc774\ud2b8 \uc8fc\uc18c \uc124\uc815\uc744 \ubc14\uafe8\uc744 \ub54c\ub3c4 \uac19\uc740 \uacbd\ub85c\ub85c \uc694\uccad\ud55c\ub2e4.
function postPath(href) {
    const v = String(href || "").trim();
    const m = /(?:^|\/)(content\/.+\.html)(?:\/(\d+))?\/?(?:[?#].*)?$/i.exec(v);
    if (!m) return "";
    if (m[2] && m[2] !== "1") return "/" + m[1] + "/" + m[2];
    return "/" + m[1];
}

// i0.wp.com(WordPress.com \uc774\ubbf8\uc9c0 CDN)\uc740 \uce90\uc2dc\uc5d0 \uc5c6\ub294 \uc774\ubbf8\uc9c0\uc5d0 429 \ub97c \uc790\uc8fc \ub3cc\ub824\uc900\ub2e4(2026-12-23: 8\uc7a5 \uc911 5\uc7a5).
// \uc0ac\uc774\ud2b8\uac00 \ud568\uaed8 \uc4f0\ub294 \uc6d0\ubcf8 \ud638\uc2a4\ud2b8 pic.4khd.com \uc740 googleusercontent.com \uc73c\ub85c 301 \ub118\uae30\uba70 \uc548\uc815\uc801\uc73c\ub85c \uc751\ub2f5\ud574(12/12)
// \uadf8 \uacbd\ub85c\ub85c \ubc14\uafd4 \ub3cc\ub824\uc900\ub2e4.
function originalImage(value) {
    const v = String(value || "").trim();
    const m = /^(?:https?:)?\/\/i\d\.wp\.com\/pic\.4khd\.com\/([^?#]+)/i.exec(v);
    if (m) return "https://pic.4khd.com/" + m[1];
    const p = /^(?:https?:)?\/\/pic\.4khd\.com\/([^?#]+)/i.exec(v);
    if (p) return "https://pic.4khd.com/" + p[1];
    return v;
}

// \ud45c\uc9c0\ucc98\ub7fc \uc2e4\ud328\ud574\ub3c4 \ub418\ub294 \uc774\ubbf8\uc9c0: \uc798\ubabb\ub41c \uc8fc\uc18c\ub294 \ube48 \ubb38\uc790\uc5f4\ub85c.
function resolveImage(raw, base) {
    const v = originalImage(raw);
    if (!v) return "";
    try { return absoluteUrl(v, base); } catch (e) { return ""; }
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }

    // \ucd08 \ub2e8\uc704. \uc9c0\uc815\ud558\uc9c0 \uc54a\uc73c\uba74 \uc751\ub2f5\uc774 \uba48\ucdc4\uc744 \ub54c \uc571\uc758 \ud638\ucd9c \uc81c\ud55c 40\ucd08\ub97c \ub2e4 \uc368 \ubc84\ub9b0\ub2e4.
    // 0.1.1: \ub290\ub9b0 \uc751\ub2f5\uc5d0 15\ucd08\ub97c \uae30\ub2e4\ub9ac\uc9c0 \uc54a\ub3c4\ub85d 10\ucd08\ub85c \uc904\uc778\ub2e4(5xx \ud55c \ubc88 \uc7ac\uc2dc\ub3c4\ub294 \uadf8\ub300\ub85c).
    get client() { return this._client || (this._client = new Client({ timeout: 10 })); }

    // \ucabd \ubbf8\ub9ac \ubc1b\uae30 \uc804\uc6a9 \uc9e7\uc740 \ud0c0\uc784\uc544\uc6c3 Client.
    get prefetchClient() { return this._prefetchClient || (this._prefetchClient = new Client({ timeout: PREFETCH_TIMEOUT })); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    // \uc0ac\uc9c4 \ud654\uc9c8: fast(\uae30\ubcf8, 800px) \ub610\ub294 original(\uc0ac\uc774\ud2b8\uac00 \uc8fc\ub294 1300px \uadf8\ub300\ub85c).
    get imageQuality() { return this.pref("image_quality") === "original" ? "original" : "fast"; }

    urlOf(path) { return absoluteUrl(path, this.baseUrl + "/"); }

    // --- \uc9e7\uc740 HTML \uba54\ubaa8\ub9ac \uce90\uc2dc ------------------------------------------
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

    // --- \ucabd \ubaa9\ub85d \uce90\uc2dc(\uac8c\uc2dc\ubb3c \ucabd \uacbd\ub85c \u2192 \uc0ac\uc9c4 URL \ubc30\uc5f4) -------------------
    // \ud654\uc9c8 \uc124\uc815\uc774 \ubc14\ub00c\uba74 \ub2e4\ub978 \ud0a4\ub97c \uc4f0\uac8c \ud574\uc11c \uc608\uc804 \ud654\uc9c8 \uc8fc\uc18c\uac00 \uc11e\uc774\uc9c0 \uc54a\uac8c \ud55c\ub2e4.
    pageCacheKey(path) { return this.imageQuality + "|" + path; }

    pageCacheGet(path) {
        const m = this._pages;
        if (!m) return null;
        const key = this.pageCacheKey(path);
        const e = m[key];
        if (!e) return null;
        if (Date.now() - e.t > PAGE_CACHE_TTL * 1000) { delete m[key]; return null; }
        return e.list;
    }

    pageCacheSet(path, list) {
        const m = this._pages || (this._pages = {});
        m[this.pageCacheKey(path)] = { list: list, t: Date.now() };
    }

    get baseUrl() {
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://www.4khd.com \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.");
        return url;
    }

    getHeaders(url) {
        // \uc571\uc740 \uba54\ud0c0\ub370\uc774\ud130\uc758 baseUrl \ub85c \uc774 \uba54\uc11c\ub4dc\ub97c \ubd80\ub978\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c \uc124\uc815\uc774 \uc774\uaca8\uc57c \ud55c\ub2e4.
        const m = /^https?:\/\/[^\/?#]+/i.exec(url || "");
        const origin = m ? m[0] : "";
        return { "User-Agent": USER_AGENT, Referer: (!origin || origin === this.source.baseUrl ? this.baseUrl : origin) + "/" };
    }

    getSourcePreferences() {
        return [{
            key: "base_url",
            editTextPreference: {
                title: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                summary: "\ube44\uc6cc \ub450\uba74 \uae30\ubcf8 \uc8fc\uc18c(https://www.4khd.com)\ub97c \uc501\ub2c8\ub2e4",
                value: "", dialogTitle: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                dialogMessage: "\uc608: https://www.4khd.com"
            }
        }, {
            key: "image_quality",
            listPreference: {
                title: "\uc0ac\uc9c4 \ud654\uc9c8",
                summary: "%s",
                valueIndex: 0,
                entries: ["\ube60\ub974\uac8c (\uc911\uac04 \ud654\uc9c8 \u00b7 800px)", "\uc6d0\ubcf8 \ud654\uc9c8 (1300px)"],
                entryValues: ["fast", "original"]
            }
        }];
    }

    // \uc0ac\uc9c4 \ud654\uc9c8 \uc124\uc815\uc744 \uc801\uc6a9\ud55c \ucabd \uc0ac\uc9c4 \uc8fc\uc18c.
    pageImageUrl(raw, base) {
        const url = resolveImage(raw, base);
        if (!url || this.imageQuality === "original") return url;
        return resizeGoogleImage(url, IMG_PAGE_FAST);
    }

    // \ubaa9\ub85d \uce74\ub4dc \ud45c\uc9c0: \ube60\ub974\uac8c \ubaa8\ub4dc\uc5d0\uc11c\ub294 \uce74\ub4dc \ud06c\uae30\uc5d0 \ub9de\uac8c \ub354 \uc791\uac8c \ubc1b\ub294\ub2e4.
    cardImageUrl(raw, base) {
        const url = resolveImage(raw, base);
        if (!url || this.imageQuality === "original") return url;
        return resizeGoogleImage(url, IMG_CARD_FAST);
    }

    async fetch(path, fresh) {
        const url = this.urlOf(path);
        if (!fresh) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        const headers = this.getHeaders();
        for (let attempt = 0; attempt < 2; attempt++) {
            const res = await this.client.get(url, headers);
            if (res.statusCode >= 200 && res.statusCode < 300) {
                this.htmlCachePut(url, res.body);
                return res.body;
            }
            if (![408, 500, 502, 503, 504].includes(res.statusCode) || attempt === 1)
                throw new Error("\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + res.statusCode + ").");
            await new Promise(r => setTimeout(r, 1000));
        }
    }

    // \ubbf8\ub9ac \ubc1b\uae30 \uc804\uc6a9: \uc9e7\uc740 \ud0c0\uc784\uc544\uc6c3 Client \ub85c\ub9cc \uc2dc\ub3c4\ud55c\ub2e4(\uc2e4\ud328\ud55c \ucabd\uc740 \uc5f4 \ub54c \ub2e4\uc2dc \ubc1b\ub294\ub2e4).
    async fetchClientOnly(path) {
        const url = this.urlOf(path);
        const hit = this.htmlCacheGet(url);
        if (hit !== null) return hit;
        try {
            const res = await this.prefetchClient.get(url, this.getHeaders());
            if (res.statusCode >= 200 && res.statusCode < 300) {
                this.htmlCachePut(url, res.body);
                return res.body;
            }
        } catch (e) { /* \ubbf8\ub9ac \ubc1b\uae30 \uc2e4\ud328\ub294 \ubb34\uc2dc\ud55c\ub2e4 */ }
        return "";
    }

    bodyOf(html) {
        return new Document(html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")).body;
    }

    async doc(path) {
        return this.bodyOf(await this.fetch(path));
    }

    // \ubaa9\ub85d \ud654\uba74\uc758 \uce74\ub4dc: ul.wp-block-post-template > li.wp-block-post
    // \uc81c\ubaa9\uc740 h2.wp-block-post-title \uc548\uc758 a (\ubaa8\ubc14\uc77c/\ub370\uc2a4\ud06c\ud1b1\uc6a9\uc73c\ub85c \uac19\uc740 \uce74\ub4dc\uc5d0 \ub450 \ubc8c\uc774 \uc788\uc5b4 \uccab \ubc88\uc9f8\ub9cc \uc77d\ub294\ub2e4).
    cards(doc) {
        const list = [], seen = new Set();
        for (const card of doc.select("li.wp-block-post")) {
            const a = card.selectFirst("h2.wp-block-post-title a");
            const link = postPath(attr(a, "href"));
            if (!link || seen.has(link)) continue;
            const name = nodeText(a);
            if (!name) continue;
            seen.add(link);
            const img = card.selectFirst("figure.wp-block-post-featured-image img");
            const raw = img ? (attr(img, "src") || attr(img, "data-src")) : "";
            list.push({ name, link, imageUrl: this.cardImageUrl(raw, this.baseUrl + "/") });
        }
        return list;
    }

    // \ud398\uc774\uc9c0 \ub9e4\uae40 \ubc14\uc5d0 \uc9c0\uae08 \ucabd\ubcf4\ub2e4 \ud070 \ubc88\ud638\ub85c \uac00\ub294 \ub9c1\ud06c\uac00 \uc788\uc73c\uba74 \ub2e4\uc74c \ucabd\uc774 \uc788\ub2e4.
    // \ubaa9\ub85d(/pages/*, \ud648)\uc740 ?query-3-page=N, \uac80\uc0c9\uc740 /search/<q>/page/N \ub9c1\ud06c\ub97c \uc4f4\ub2e4.
    hasNext(doc, page) {
        for (const a of doc.select("nav.wp-block-query-pagination a.page-numbers")) {
            const href = attr(a, "href");
            const m = /[?&](?:amp;)?query-3-page=(\d+)/.exec(href) || /\/page\/(\d+)(?:[/?#]|$)/.exec(href);
            if (m && Number(m[1]) > page) return true;
        }
        return false;
    }

    categoryPath(category, page) {
        let base = "/";
        if (category && category !== "all") {
            let known = false;
            for (const c of CATEGORIES) { if (c[0] === category) known = true; }
            if (!known) throw new Error("\uc54c \uc218 \uc5c6\ub294 \ubd84\ub958\uc785\ub2c8\ub2e4.");
            base = "/pages/" + category;
        }
        return page > 1 ? base + "?query-3-page=" + page : base;
    }

    searchPath(q, page) {
        const base = "/search/" + encodeURIComponent(q);
        return page > 1 ? base + "/page/" + page : base;
    }

    listing(path, page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        return this.doc(path).then(doc => {
            const list = this.cards(doc);
            // \uce74\ub4dc\uac00 \ud558\ub098\ub3c4 \uc5c6\uc744 \ub54c: \ube48 \uac80\uc0c9 \uacb0\uacfc\uc778\uc9c0, \uc8fc\uc18c\uac00 \ubc14\ub010 \uc548\ub0b4 \ud398\uc774\uc9c0\uc778\uc9c0 \uac00\ub978\ub2e4.
            if (!list.length && !attr(doc.selectFirst("a[href='/pages/popular']"), "href"))
                throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
            return { list, hasNextPage: list.length > 0 && this.hasNext(doc, page) };
        });
    }

    getPopular(page) { return this.listing(this.categoryPath("popular", page), page); }
    getLatestUpdates(page) { return this.listing(this.categoryPath("all", page), page); }

    search(query, page, filters) {
        const q = String(query || "").trim();
        if (q) return this.listing(this.searchPath(q, page), page);
        let category = "all";
        for (const f of (filters || [])) {
            if (f && f.type === "category") {
                const opt = f.values && f.values[f.state];
                category = (opt && opt.value) || "all";
            }
        }
        return this.listing(this.categoryPath(category, page), page);
    }

    getFilterList() {
        return [
            { type_name: "HeaderFilter", name: "\uac80\uc0c9\uc5b4\ub97c \uc785\ub825\ud558\uba74 \uc544\ub798 \ubd84\ub958 \ud544\ud130\ub294 \ubb34\uc2dc\ub429\ub2c8\ub2e4." },
            {
                type_name: "SelectFilter", type: "category", name: "\ubd84\ub958", state: 0,
                values: CATEGORIES.map(c => ({ type_name: "SelectOption", name: c[1], value: c[0] }))
            }
        ];
    }

    async getDetail(url) {
        const path = postPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \uc568\ubc94 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const doc = await this.doc(path);
        const name = text(doc, ".wp-block-post-title");
        if (!name) throw new Error("\uc568\ubc94 \uc81c\ubaa9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const entry = doc.selectFirst(".entry-content");
        if (!entry || !entry.select("img").length) throw new Error("\uc568\ubc94 \ub0b4\uc6a9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const pageUrl = absoluteUrl(path, this.baseUrl + "/");

        const first = entry.selectFirst("img");
        const imageUrl = this.pageImageUrl(first ? (attr(first, "src") || attr(first, "data-src")) : "", pageUrl);

        const rows = this.chaptersOf(entry, path);
        const chapters = [];
        if (!rows.length) {
            chapters.push({ name: "1\ucabd", url: path, dateUpload: null, scanlator: null });
        } else {
            for (const r of rows) chapters.push({ name: r.num + "\ucabd", url: r.url, dateUpload: null, scanlator: null });
        }

        // \uc81c\ubaa9 \ub05d\uc758 [\uc6a9\ub7c9-\uc0ac\uc9c4\uc218] \uc5d0\uc11c \uc0ac\uc9c4 \uc218\ub97c \uc77d\uc5b4 \uac04\ub2e8\ud55c \uc548\ub0b4\ub97c \ub9cc\ub4e0\ub2e4.
        const photos = /(\d+)\s*photos/i.exec(name);
        const summary = [];
        if (photos) summary.push("\uc0ac\uc9c4 " + photos[1] + "\uc7a5");
        if (chapters.length > 1) summary.push("\ucd1d " + chapters.length + "\ucabd");

        return {
            name,
            link: path,
            imageUrl,
            description: summary.join(" \u00b7 "),
            author: "",
            artist: "",
            genre: [],
            status: 1,
            chapters
        };
    }

    // \ud558\uc704 \ucabd: div.page-link-box > ul.page-links > li (\ud604\uc7ac \ucabd\uc740 span, \ub2e4\ub978 \ucabd\uc740 a.page-numbers)
    chaptersOf(entry, path) {
        const rows = [], seenNum = new Set();
        for (const li of entry.select("ul.page-links li")) {
            const m = /\d+/.exec(nodeText(li));
            if (!m) continue;
            const num = Number(m[0]);
            if (seenNum.has(num)) continue;
            const a = li.selectFirst("a.page-numbers");
            const href = attr(a, "href");
            let chPath = href ? postPath(href) : "";
            if (!chPath) {
                if (href) continue; // \ud574\uc11d\ud560 \uc218 \uc5c6\ub294 \ub9c1\ud06c\ub294 \ubc84\ub9b0\ub2e4
                chPath = path;      // \ud604\uc7ac \ucabd(\uc575\ucee4 \uc5c6\uc74c)\uc740 \uc774 \ubb38\uc11c\uc758 \uc8fc\uc18c
            }
            seenNum.add(num);
            rows.push({ num, url: chPath });
        }
        rows.sort((x, y) => x.num - y.num);
        return rows;
    }

    // \ud55c \ucabd\uc758 \uc0ac\uc9c4 URL \ubaa9\ub85d(\ud654\uc9c8 \uc124\uc815 \uc801\uc6a9).
    pageListFromEntry(entry, pageUrl) {
        const pages = [];
        for (const img of entry.select("img")) {
            let src = attr(img, "src");
            if (!src || /^(data|blob):/i.test(src)) src = attr(img, "data-src");
            if (!src || /^(data|blob):/i.test(src)) continue; // \uc790\ub9ac\ud45c\uc2dc\uc6a9 \uc774\ubbf8\uc9c0\ub294 \ucabd\uc774 \uc544\ub2c8\ub2e4
            let abs;
            try { abs = absoluteUrl(originalImage(src), pageUrl); } catch (e) { continue; }
            pages.push(this.imageQuality === "original" ? abs : resizeGoogleImage(abs, IMG_PAGE_FAST));
        }
        return pages;
    }

    async getPageList(url) {
        const path = postPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \ucabd \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const cached = this.pageCacheGet(path);
        if (cached) return cached;
        const started = Date.now();
        const doc = await this.doc(path);
        const entry = doc.selectFirst(".entry-content");
        if (!entry) throw new Error("\uc568\ubc94 \ub0b4\uc6a9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const pageUrl = this.urlOf(path);
        const pages = this.pageListFromEntry(entry, pageUrl);
        if (!pages.length) throw new Error("\uc774 \ucabd\uc5d0\uc11c \uc0ac\uc9c4\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        this.pageCacheSet(path, pages);
        // \uc774 \uac8c\uc2dc\ubb3c\uc774 \uc5ec\ub7ec \ucabd\uc774\uba74 \ub098\uba38\uc9c0 \ucabd(2..N)\uc744 3\uac1c\uc529 \ubcd1\ub82c\ub85c \ubbf8\ub9ac \ubc1b\uc544 \ub454\ub2e4.
        const rows = this.chaptersOf(entry, path);
        const others = rows.filter(r => r.url !== path).map(r => r.url);
        if (others.length && others.length <= GALLERY_MAX && Date.now() - started < PREFETCH_BUDGET) {
            await this.prefetchPages(others, started);
        }
        return pages;
    }

    // \uc544\uc9c1 \uc5c6\ub294 \ucabd\ub4e4\uc744 \ubbf8\ub9ac \ubc1b\uc544 \ucabd \ubaa9\ub85d \uce90\uc2dc\uc5d0 \ub123\uc5b4 \ub454\ub2e4(\uc2e4\ud328\ud55c \ucabd\uc740 \uc2e4\uc81c\ub85c \uc5f4 \ub54c \ub2e4\uc2dc \ubc1b\ub294\ub2e4).
    async prefetchPages(paths, started) {
        const deadline = started + PREFETCH_BUDGET;
        const self = this;
        let next = 0;
        async function worker() {
            while (next < paths.length) {
                if (Date.now() > deadline) return;
                const p = paths[next++];
                if (self.pageCacheGet(p)) continue;
                const html = await self.fetchClientOnly(p);
                if (!html) continue;
                const en = self.bodyOf(html).selectFirst(".entry-content");
                if (!en) continue;
                const list = self.pageListFromEntry(en, self.urlOf(p));
                if (list.length) self.pageCacheSet(p, list);
            }
        }
        const workers = [];
        for (let i = 0; i < Math.min(PREFETCH_CONCURRENCY, paths.length); i++) workers.push(worker());
        await Promise.all(workers);
    }
}
