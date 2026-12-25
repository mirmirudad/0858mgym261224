const mangayomiSources = [{
    "id": 525814659,
    "name": "HentaiClub",
    "lang": "zh-cn",
    "baseUrl": "https://www.hentaiclub.net",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/aa.png",
    "version": "0.1.0",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "www.hentaiclub.net(HentaiClub \u00b7 \u7ec5\u58eb\u4f1a\u6240, \uc911\uad6d\uc5b4 \uac04\uccb4)\uc758 \uc131\uc778(NSFW) \ucf54\uc2a4\ud504\ub808\u00b7\u5199\u771f \uc0ac\uc9c4 \uac24\ub7ec\ub9ac \ud655\uc7a5\uc785\ub2c8\ub2e4. \ubaa9\ub85d\uc740 \ucd5c\uc2e0(/, /page/N/), \ubd84\ub958 R-18(/sort/r18.html, /sort/r18-N.html)\u00b7R-15(/sort/r15.html, /sort/r15-N.html), \uc778\uae30 \ud0dc\uadf8(/tag/<\ud0dc\uadf8>/)\uc640 \uac80\uc0c9(/search/?q=)\uc744 \uc4f0\uace0, \uac24\ub7ec\ub9ac \uc0c1\uc138 \ud654\uba74\uc758 \uc0ac\uc9c4(article a.gallery-item, cdn.sshs.rip WebP \u2014 \ud655\uc778\ud55c \uc6d0\ubcf8 1440\u00d72160)\uc744 \ubc88\ud638 \uc21c\uc11c([1]\u2192\ub9c8\uc9c0\ub9c9)\ub300\ub85c \ubaa8\ub450 \ubcf4\uc5ec\uc90d\ub2c8\ub2e4(205\uc7a5\uc9dc\ub9ac \uac24\ub7ec\ub9ac\uae4c\uc9c0 \ud55c \ucabd HTML\uc5d0 \ub2e4 \ub4e4\uc5b4 \uc788\uc5b4 \ud55c \ubc88\uc5d0 \ubc1b\uc2b5\ub2c8\ub2e4). \uc0ac\uc9c4 CDN \uc740 \ub2e4\ub978 \uc0ac\uc774\ud2b8 Referer \ub97c 403 \uc73c\ub85c \ub9c9\uc9c0\ub9cc \uc774 \ud655\uc7a5\uc740 Referer https://www.hentaiclub.net/ \ub97c \ubcf4\ub0c5\ub2c8\ub2e4. 2026-12-25 \uae30\uc900 \uc11c\ubc84 curl \uc5d0\uc11c \ubaa9\ub85d\u00b7\ud0dc\uadf8\u00b7\uac80\uc0c9\u00b7\uc0c1\uc138 \ubaa8\ub450 HTTP 200 \uc774\uc5c8\uace0 Cloudflare \ucc4c\ub9b0\uc9c0\ub294 \uc5c6\uc5c8\uc2b5\ub2c8\ub2e4(\uadf8\ub798\ub3c4 403\u00b7\ucc4c\ub9b0\uc9c0\u00b7\ucc28\ub2e8 \ud398\uc774\uc9c0\uac00 \uc624\uba74 \uc571 WebView \ub85c \ud55c \ubc88 \ub354 \ubc1b\uc2b5\ub2c8\ub2e4). \uc0ac\uc774\ud2b8\uc5d0\ub294 \uc778\uae30 \uc21c\uc704 \ubaa9\ub85d\uc774 \uc5c6\uc5b4 \uc778\uae30 \ud0ed\uc740 \ucd5c\uc2e0 \ubaa9\ub85d\uacfc \uac19\uc2b5\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uba74 \uc18c\uc2a4 \uc124\uc815\uc758 '\uc0ac\uc774\ud2b8 \uc8fc\uc18c'\ub97c \ubc14\uafd4 \uc8fc\uc138\uc694. \uc18c\uc2a4 \uc124\uc815\uc5d0 '\uae30\ubcf8 \uce74\ud14c\uace0\ub9ac'(\ubd84\ub958\u00b7\uc778\uae30 \ud0dc\uadf8 15\uac1c)\uc640 '\uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac'(\uc27c\ud45c\ub85c \uad6c\ubd84\ud55c \ud0dc\uadf8 \uc774\ub984, tag:<\ud0dc\uadf8>, search:<\uac80\uc0c9\uc5b4>)\ub97c \ub450\uc5c8\uace0, \uc124\uce58 \uc2dc\uc810 getSourcePreferences()\ub294 \uc815\uc801 \ubaa9\ub85d\ub9cc \ub3cc\ub824\uc90d\ub2c8\ub2e4."
}];

const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// ---- \uacf5\ud1b5 \ub7f0\ud0c0\uc784 (extensions/batch13/common.js) ----------------------------
// \ubaa8\ub4e0 \uc0ac\uc774\ud2b8 \ud655\uc7a5\uc774 \uac19\uc740 \ubc29\uc2dd\uc73c\ub85c \ubaa9\ub85d\u00b7\uc0c1\uc138\u00b7\uc0ac\uc9c4\u00b7\uc124\uc815\uc744 \ucc98\ub9ac\ud558\ub3c4\ub85d \ubaa8\uc740 \uae30\ubc18 \ud074\ub798\uc2a4.

const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
const SEC_CH_UA = "\"Not_A Brand\";v=\"24\", \"Chromium\";v=\"158\", \"Google Chrome\";v=\"158\"";

// Cloudflare \ucc4c\ub9b0\uc9c0/\ucc28\ub2e8 \ud398\uc774\uc9c0 \uc9c0\ubb38. \uc2e4\uc81c \ud398\uc774\uc9c0\uc5d0\ub3c4 \ubd07 \uc2a4\ud06c\ub9bd\ud2b8\uac00 \ub4e4\uc5b4\uac00\ubbc0\ub85c /cdn-cgi/ \uacbd\ub85c\ub294 \ubcf4\uc9c0 \uc54a\ub294\ub2e4.
const CHALLENGE_RE = /cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare/i;

// headless WebView \ub85c \ucc4c\ub9b0\uc9c0\uac00 \uc9c0\ub098\uac04 \ud398\uc774\uc9c0\uc758 HTML \uc744 \ubc1b\ub294\ub2e4.
const WEBVIEW_SCRIPT = "(function(){" +
    "function ready(){if(!document.body)return false;var t=document.title||\"\";" +
    "if(/sorry, you have been blocked|attention required/i.test(t))return true;" +
    "if(/just a moment|checking your browser|verifying you are human|\u3057\u3070\u3089\u304f\u304a\u5f85\u3061\u304f\u3060\u3055\u3044/i.test(t))return false;" +
    "if(document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return false;" +
    "return true;}" +
    "function send(){fetch(location.href,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text()})" +
    ".then(function(t){window.flutter_inappwebview.callHandler(\"setResponse\",t)})" +
    ".catch(function(){window.flutter_inappwebview.callHandler(\"setResponse\",document.documentElement.outerHTML)});}" +
    "var n=0;(function poll(){if(ready()||n>=60){send();return;}n++;setTimeout(poll,200);})();" +
    "})()";
const WEBVIEW_TIMEOUT = 15;

const HTML_CACHE_TTL = 120; // \ucd08
const HTML_CACHE_MAX = 10;  // \uc8fc\uc18c \uc218
const PREFETCH_CONCURRENCY = 3; // \uc5ec\ub7ec \ucabd \uac24\ub7ec\ub9ac \ubcd1\ub82c \ubbf8\ub9ac \ubc1b\uae30 \uac1c\uc218
const PREFETCH_BUDGET = 14000;  // ms
const PREFETCH_TIMEOUT = 8;     // \ucd08 (\ucabd \ud558\ub098)

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();
const nodeText = n => clean(n && n.text);
const attr = (n, k) => String((n && n.attr(k)) || "").trim();

// QuickJS \uc5d0 URL \ud074\ub798\uc2a4\uac00 \uc5c6\uc73c\ubbc0\ub85c \uc608\uc81c \uc18c\uc2a4\uc758 \uc808\ub300 URL \ud574\uc11d\uae30\ub97c \uc4f4\ub2e4.
function absoluteUrl(value, base) {
    value = String(value || "").trim();
    if (!value) return "";
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) {
        if (!/^https?:\/\//i.test(value)) return "";
        return value;
    }
    const match = /^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?/i.exec(base);
    if (!match) return "";
    if (value.startsWith("//")) return match[1] + ":" + value;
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
    if (!directory && value.endsWith("/") && resolved.length && resolved[resolved.length - 1] !== "") resolved.push("");
    return origin + (resolved.join("/") || "/") + parts[2];
}

// \uc774\ubbf8 \ud37c\uc13c\ud2b8 \uc778\ucf54\ub529\ub41c \ubd80\ubd84\uc740 \uac74\ub4dc\ub9ac\uc9c0 \uc54a\uace0, \ube44ASCII\u00b7\uacf5\ubc31\ub9cc \uc778\ucf54\ub529\ud574 \uc694\uccad URL \ub85c \ub9cc\ub4e0\ub2e4.
function encodeUrl(raw) {
    return String(raw || "").replace(/[\u0080-\uffff ]/g, c => encodeURIComponent(c)).replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
}

// \uacbd\ub85c\uc5d0\uc11c \ucffc\ub9ac\u00b7\ud574\uc2dc\ub97c \ub5c0 \ubd80\ubd84. \uc804\uccb4 URL \uc774\uba74 origin \uc744 \ub5c0 \uacbd\ub85c\ub97c \ub3cc\ub824\uc900\ub2e4.
function pathOf(href) {
    let v = String(href || "").trim();
    if (!v) return "";
    if (/^https?:\/\//i.test(v)) {
        const m = /^https?:\/\/[^\/?#]+([^#]*)/i.exec(v);
        v = m ? (m[1] || "/") : "";
    }
    v = v.split("#")[0];
    return v;
}

// \uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac(custom_categories): \uc27c\ud45c\u00b7\uc904\ubc14\uafc8\u00b7\uc138\ubbf8\ucf5c\ub860 \uad6c\ubd84.
function parseCustomValues(raw) {
    const out = [];
    const parts = String(raw === undefined || raw === null ? "" : raw).split(/[,\uff0c;\n\r]+/);
    for (const part of parts) {
        let s = clean(part);
        if (!s) continue;
        s = s.replace(/^https?:\/\/[^\/\s]+/i, "");
        s = s.split("?")[0].split("#")[0];
        s = s.replace(/^\/+|\/+$/g, "");
        if (!s || s.length > 80) continue;
        try { s = decodeURIComponent(s); } catch (e) { }
        s = clean(s);
        if (!s) continue;
        let dup = false;
        for (const x of out) if (x.toLowerCase() === s.toLowerCase()) { dup = true; break; }
        if (!dup) out.push(s);
    }
    return out;
}

// \ubaa9\ub85d \uce74\ub4dc \ubc30\uc5f4\uc5d0\uc11c \uc911\ubcf5 \ub9c1\ud06c\ub97c \uc5c6\uc564\ub2e4.
function uniqueCards(list) {
    const out = [], seen = {};
    for (const it of list) {
        if (!it || !it.link || seen[it.link]) continue;
        seen[it.link] = true;
        out.push(it);
    }
    return out;
}

class BaseExtension extends MProvider {
    get supportsLatest() { return true; }

    get client() { return this._client || (this._client = new Client({ timeout: SITE_TIMEOUT || 15 })); }
    get prefetchClient() { return this._pf || (this._pf = new Client({ timeout: PREFETCH_TIMEOUT })); }

    urlOf(path) { return encodeUrl(absoluteUrl(path, this.baseUrl + "/")); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }
    prefString(key) { try { return String(new SharedPreferences().getString(key, "") || ""); } catch (e) { return ""; } }
    setPrefString(key, value) { try { new SharedPreferences().setString(key, value); } catch (e) { } }

    get baseUrl() {
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://example.com \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.");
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
        const headers = {
            "User-Agent": USER_AGENT,
            "Referer": (!origin || origin === this.source.baseUrl ? this.baseUrl : origin) + "/",
            "Accept": IMAGE_ACCEPT
        };
        if (typeof IMAGE_REFERER_FULL === "string" && IMAGE_REFERER_FULL) headers["Referer"] = IMAGE_REFERER_FULL;
        return headers;
    }

    pageHeaders(referer) {
        return {
            "User-Agent": USER_AGENT,
            "Referer": referer || (this.baseUrl + "/"),
            "Accept": DOCUMENT_ACCEPT,
            "Accept-Language": ACCEPT_LANGUAGE || "en-US,en;q=0.9",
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

    blockedError(status) {
        return "\uc0ac\uc774\ud2b8\uac00 \uc694\uccad\uc744 \uac70\ubd80\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + (status >= 400 ? status : 403) + "). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.";
    }

    async viaWebview(url) {
        if (typeof evaluateJavascriptViaWebview !== "function") return "";
        let html = "";
        try {
            html = await evaluateJavascriptViaWebview(url, {}, [WEBVIEW_SCRIPT], WEBVIEW_TIMEOUT);
        } catch (e) {
            return "";
        }
        html = String(html === undefined || html === null ? "" : html);
        if (!html || CHALLENGE_RE.test(html)) return "";
        return html;
    }

    // HTML \ubb38\uc11c \uc694\uccad. 403\u00b7Cloudflare \ucc4c\ub9b0\uc9c0\uba74 WEBVIEW_FALLBACK \uc0ac\uc774\ud2b8\uc5d0 \ud55c\ud574 WebView \ub85c \ud55c \ubc88 \ub354 \ubc1b\ub294\ub2e4.
    async fetchHtml(pathOrUrl, opts) {
        opts = opts || {};
        const url = /^https?:\/\//i.test(pathOrUrl) ? encodeUrl(pathOrUrl) : this.urlOf(pathOrUrl);
        if (!opts.fresh) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        const headers = this.pageHeaders(opts.referer || (this.baseUrl + "/"));
        const preferWebview = WEBVIEW_FALLBACK && this.prefString("webview") === "1";
        if (preferWebview) {
            const html = await this.viaWebview(url);
            if (html) { this.htmlCachePut(url, html); return html; }
        }
        for (let attempt = 0; attempt < 2; attempt++) {
            let res;
            try {
                res = await this.client.get(url, headers);
            } catch (e) {
                if (WEBVIEW_FALLBACK) {
                    const html = await this.viaWebview(url);
                    if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); return html; }
                }
                throw new Error(this.connectionError());
            }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            const challenged = CHALLENGE_RE.test(body);
            if (status >= 200 && status < 300 && !challenged) {
                if (preferWebview) this.setPrefString("webview", "");
                this.htmlCachePut(url, body);
                return body;
            }
            if ((status === 403 || challenged) && WEBVIEW_FALLBACK) {
                const html = await this.viaWebview(url);
                if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); return html; }
            }
            if (status === 403 || challenged) throw new Error(this.blockedError(status));
            if (status === 404) throw new Error("\ud398\uc774\uc9c0\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4 (HTTP 404).");
            if (![408, 429, 500, 502, 503, 504].includes(status) || attempt === 1)
                throw new Error("\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + ").");
            await new Promise(r => setTimeout(r, 700));
        }
    }

    // \ubbf8\ub9ac \ubc1b\uae30 \uc804\uc6a9: Client \ub85c\ub9cc \uc9e7\uac8c \uc2dc\ub3c4, \uc2e4\ud328\ud558\uba74 \ube48 \ubb38\uc790\uc5f4.
    async fetchQuiet(pathOrUrl) {
        const url = /^https?:\/\//i.test(pathOrUrl) ? encodeUrl(pathOrUrl) : this.urlOf(pathOrUrl);
        const hit = this.htmlCacheGet(url);
        if (hit !== null) return hit;
        try {
            const res = await this.prefetchClient.get(url, this.pageHeaders());
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            if (status >= 200 && status < 300 && !CHALLENGE_RE.test(body)) {
                this.htmlCachePut(url, body);
                return body;
            }
        } catch (e) { }
        return "";
    }

    // \ubaa9\ub85d: path \ub97c \ubc1b\uc544 \uce74\ub4dc {name, link, imageUrl} + hasNextPage \ub97c \ub3cc\ub824\uc900\ub2e4.
    async fetchListing(path) {
        const url = this.urlOf(path);
        const html = await this.fetchHtml(url);
        const doc = new Document(html);
        const res = this.parseListing(doc, url) || { list: [], hasNext: false };
        const list = uniqueCards(res.list || []);
        return { list: list, hasNextPage: !!res.hasNext && list.length > 0 };
    }

    pickFilterCategory(filters) {
        let category = "";
        for (const f of (filters || [])) {
            if (!f || f.type !== "category") continue;
            const opt = f.values && f.values[f.state];
            category = (opt && opt.value) || "";
        }
        return this.normalizeCategory(category);
    }

    async listingOrEmpty(path) {
        try {
            return await this.fetchListing(path);
        } catch (e) {
            throw e;
        }
    }

    customCategories() {
        const out = [];
        for (const s of parseCustomValues(this.pref("custom_categories"))) {
            const key = s.toLowerCase();
            let builtin = false;
            for (const c of SITE_CATEGORIES) if (String(c[0]).toLowerCase() === key) { builtin = true; break; }
            if (builtin) continue;
            if (out.length >= 40) break;
            out.push([s, s]);
        }
        return out;
    }

    categories() { return SITE_CATEGORIES.concat(this.customCategories()); }

    normalizeCategory(value) {
        const key = clean(value).toLowerCase();
        if (!key) return "";
        for (const c of this.categories()) if (String(c[0]).toLowerCase() === key) return c[0];
        return "";
    }

    defaultCategory() {
        const v = this.normalizeCategory(this.pref("default_category"));
        return v || SITE_DEFAULT_CATEGORY || "";
    }

    // \uc124\uce58 \uc2dc\uc810\uc5d0\ub3c4 \uc571\uc774 \uc124\uc815 \uae30\ubcf8\uac12\uc744 \uc5bb\uc73c\ub824\uace0 \uc774 \ud568\uc218\ub97c \ubd80\ub978\ub2e4. \uc5ec\uae30\uc11c pref/SharedPreferences/categories() \ub97c
    // \ubd80\ub974\uba74 Glitch \uc5d0\uc11c getSourcePreference \u2192 getSourcePreferences \ubb34\ud55c \uc7ac\uadc0(\uc124\uce58 \uc2e4\ud328)\uac00 \ub41c\ub2e4.
    // \ub530\ub77c\uc11c \uc774 \ud568\uc218\ub294 \uc815\uc801 SITE_CATEGORIES \ub9cc \uc4f0\ub294 \uc21c\uc218 \ud568\uc218\ub85c \ub454\ub2e4.
    getSourcePreferences() {
        const values = [], entries = [];
        for (const c of SITE_CATEGORIES) {
            const key = String(c[0]).toLowerCase();
            let dup = false;
            for (const v of values) if (v.toLowerCase() === key) { dup = true; break; }
            if (dup) continue;
            values.push(String(c[0]));
            entries.push(c[1]);
        }
        return [
            {
                key: "base_url",
                editTextPreference: {
                    title: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                    summary: SITE_BASE_SUMMARY,
                    value: "", dialogTitle: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                    dialogMessage: SITE_BASE_HINT
                }
            },
            {
                key: "default_category",
                listPreference: {
                    title: "\uae30\ubcf8 \uce74\ud14c\uace0\ub9ac",
                    summary: "%s",
                    valueIndex: 0,
                    entries: entries,
                    entryValues: values
                }
            },
            {
                key: "custom_categories",
                editTextPreference: {
                    title: "\uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac",
                    summary: SITE_CUSTOM_SUMMARY,
                    value: "",
                    dialogTitle: "\uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac",
                    dialogMessage: SITE_CUSTOM_HINT
                }
            }
        ];
    }

    getFilterList() {
        return [
            { type_name: "HeaderFilter", name: "\uac80\uc0c9\uc5b4\ub97c \uc785\ub825\ud558\uba74 \uc544\ub798 \ubd84\ub958\ub294 \ubb34\uc2dc\ub429\ub2c8\ub2e4." },
            {
                type_name: "SelectFilter", type: "category", name: "\ubd84\ub958", state: 0,
                values: this.categories().map(c => ({ type_name: "SelectOption", name: c[1], value: c[0] }))
            }
        ];
    }

    // \uc0c1\uc138 \u2192 \uc0ac\uc9c4 \ubaa9\ub85d. \uac19\uc740 \uac24\ub7ec\ub9ac\ub97c \ub450 \ubc88 \ubc1b\uc9c0 \uc54a\ub3c4\ub85d \uba54\ubaa8\ub9ac\uc5d0 \uc7a0\uae50 \ub2f4\uc544 \ub454\ub2e4.
    galleryCacheGet(path) {
        const m = this._galleryCache;
        if (!m) return null;
        const e = m[path];
        if (!e) return null;
        if (Date.now() - e.t > 180000) { delete m[path]; return null; }
        return e.data;
    }
    galleryCachePut(path, data) {
        const m = this._galleryCache || (this._galleryCache = {});
        const keys = Object.keys(m);
        if (!(path in m) && keys.length >= 8) delete m[keys[0]];
        m[path] = { data: data, t: Date.now() };
    }

    async galleryData(path) {
        const cached = this.galleryCacheGet(path);
        if (cached) return cached;
        const pageUrl = this.urlOf(path);
        const html = await this.fetchHtml(pageUrl);
        const doc = new Document(html);
        const data = await this.parseGallery(doc, pageUrl, path);
        if (!data) throw new Error("\uac24\ub7ec\ub9ac \uc815\ubcf4\ub97c \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
        this.galleryCachePut(path, data);
        return data;
    }

    async getDetail(url) {
        const path = this.detailPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \uac24\ub7ec\ub9ac \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const data = await this.galleryData(path);
        const photos = data.photos || [];
        const chapters = [{
            name: photos.length ? "\uc0ac\uc9c4 " + photos.length + "\uc7a5" : "\uc804\uccb4 \uc0ac\uc9c4",
            url: path, dateUpload: null, scanlator: null
        }];
        const summary = [];
        if (photos.length) summary.push("\uc0ac\uc9c4: " + photos.length + "\uc7a5");
        if (data.extra) summary.push(data.extra);
        if (data.description) summary.push(data.description);
        return {
            name: data.name || "\uc81c\ubaa9 \uc5c6\uc74c",
            link: path,
            imageUrl: photos.length ? photos[0] : (data.imageUrl || ""),
            description: summary.join("\n"),
            author: data.author || "",
            artist: data.artist || data.author || "",
            genre: data.genre || [],
            status: 1,
            chapters: chapters
        };
    }

    async getPageList(url) {
        const path = this.detailPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \uac24\ub7ec\ub9ac \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const data = await this.galleryData(path);
        const photos = data.photos || [];
        if (!photos.length) throw new Error("\uc774 \uac24\ub7ec\ub9ac\uc5d0\uc11c \uc0ac\uc9c4\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const pageUrl = this.urlOf(path);
        const headers = { "User-Agent": USER_AGENT, "Referer": pageUrl, "Accept": IMAGE_ACCEPT };
        return photos.map(u => ({ url: u, headers: headers }));
    }

    // \uae30\ubcf8 detailPath: \uc0ac\uc774\ud2b8\uac00 \uc815\uaddc\ud654\ud558\uc9c0 \uc54a\uc73c\uba74 \ubc1b\uc740 \uc8fc\uc18c\uc758 \uacbd\ub85c\ub97c \uadf8\ub300\ub85c \uc4f4\ub2e4.
    detailPath(url) {
        let p = String(url || "").trim();
        if (!p) return "";
        p = pathOf(p);
        return p || "";
    }

    // \uc81c\ud55c\ub41c \ub3d9\uc2dc \uc2e4\ud589(\uae30\ubcf8 3\uac1c)\uc73c\ub85c \ube44\ub3d9\uae30 \uc791\uc5c5\uc744 \ucc98\ub9ac\ud55c\ub2e4(\ucabd \ubbf8\ub9ac \ubc1b\uae30\uc6a9).
    async parallel(items, fn) {
        const out = [];
        let next = 0;
        const started = Date.now();
        const worker = async () => {
            while (next < items.length) {
                if (Date.now() - started > PREFETCH_BUDGET) return;
                const i = next++;
                try { const v = await fn(items[i], i); if (v !== undefined && v !== null) out.push({ i: i, v: v }); } catch (e) { }
            }
        };
        const ws = [];
        for (let i = 0; i < Math.min(PREFETCH_CONCURRENCY, items.length); i++) ws.push(worker());
        for (const w of ws) await w;
        out.sort((a, b) => a.i - b.i);
        return out.map(x => x.v);
    }

    // \ubaa9\ub85d \uacbd\ub85c\ub97c \ub9cc\ub4dc\ub294 \uae30\ubcf8 \uaddc\uce59. \uc0ac\uc774\ud2b8\ubcc4\ub85c \ub36e\uc5b4\uc4f4\ub2e4.
    listPath(cat, page, kind) { return "/"; }
    searchPath(query, page) { return "/"; }

    getPopular(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const cat = this.defaultCategory();
        return this.fetchListing(this.listPath(cat, page, "popular"));
    }

    getLatestUpdates(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const cat = this.defaultCategory();
        return this.fetchListing(this.listPath(cat, page, "latest"));
    }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const q = clean(query).slice(0, 80);
        if (q) return this.fetchListing(this.searchPath(q, page));
        const cat = this.pickFilterCategory(filters) || this.defaultCategory();
        return this.fetchListing(this.listPath(cat, page, "latest"));
    }
}


// \uc0ac\uc774\ud2b8\ubcc4 \uc124\uc815: HentaiClub (www.hentaiclub.net \u2014 \u7ec5\u58eb\u4f1a\u6240, \uc911\uad6d\uc5b4 \uac04\uccb4 \uc131\uc778 \ucf54\uc2a4\ud504\ub808\u00b7\u5199\u771f \uc0ac\uc9c4 \uac24\ub7ec\ub9ac)
// 2026-12-25 \uae30\uc900 \uc11c\ubc84 curl \uc5d0\uc11c \ubaa9\ub85d(\ucd5c\uc2e0\u00b7R-18\u00b7R-15\u00b7\ud0dc\uadf8\u00b7\uac80\uc0c9)\u00b7\uc0c1\uc138 \ubaa8\ub450 HTTP 200. Cloudflare \ub4a4\uc5d0 \uc788\uc9c0\ub9cc \ucc4c\ub9b0\uc9c0\ub294 \uc5c6\uc5c8\ub2e4.
// \uc0ac\uc9c4\uc740 cdn.sshs.rip (nginx) \uc774 \uc8fc\uace0, \ub2e4\ub978 \uc0ac\uc774\ud2b8 Referer \ub85c \uc694\uccad\ud558\uba74 403 \ud56b\ub9c1\ud06c \ucc28\ub2e8\uc774\ub2e4
// (Referer https://www.hentaiclub.net/ \u00b7 \uc0c1\uc138 \ud398\uc774\uc9c0 \uc8fc\uc18c \u00b7 Referer \uc5c6\uc74c \ubaa8\ub450 200 \ud655\uc778).
// \ud639\uc2dc Cloudflare \ucc4c\ub9b0\uc9c0\u00b7\ucc28\ub2e8(HTTP 403, error 1005 \ub4f1)\uc774 \ub728\uba74 \uc571 WebView \ub85c \ud55c \ubc88 \ub354 \ubc1b\ub294\ub2e4(WEBVIEW_FALLBACK).
const ACCEPT_LANGUAGE = "zh-CN,zh;q=0.9,ja;q=0.6,en;q=0.5";
const WEBVIEW_FALLBACK = true;
const SITE_TIMEOUT = 15;
const SITE_BASE_SUMMARY = "\ube44\uc6cc \ub450\uba74 \uae30\ubcf8 \uc8fc\uc18c(https://www.hentaiclub.net)\ub97c \uc501\ub2c8\ub2e4";
const SITE_BASE_HINT = "\uc608: https://www.hentaiclub.net";
const SITE_CUSTOM_SUMMARY = "\uc27c\ud45c\ub85c \uad6c\ubd84\ud55c \ud0dc\uadf8\u00b7\uac80\uc0c9\uc5b4 (\uc608: \u8822\u6cab\u6cab, tag:\u685c\u6843\u55b5, search:\u857e\u4e1d). \ud0dc\uadf8\ub294 /tag/<\ud0dc\uadf8>/ \ubaa9\ub85d";
const SITE_CUSTOM_HINT = "\ud0dc\uadf8 \uc774\ub984(\uc608: \u8822\u6cab\u6cab, \u685c\u6843\u55b5) \ub610\ub294 tag:<\ud0dc\uadf8> \ub294 \ud0dc\uadf8 \ubaa9\ub85d, search:<\uac80\uc0c9\uc5b4> \ub294 \uac80\uc0c9 \ubaa9\ub85d\uc785\ub2c8\ub2e4. \uc27c\ud45c(,)\ub85c \uad6c\ubd84\ud574 \uc801\uc73c\uc138\uc694.";
const SITE_DEFAULT_CATEGORY = "";
// [\ud544\ud130 \uac12, \ud45c\uc2dc \uc774\ub984] \u2014 2026-12-25 /sort/r18.html \u00b7 /sort/r15.html \u00b7 /tagshow.html \uc778\uae30 \ud0dc\uadf8(\uae00 \uc218 \uc0c1\uc704 15\uac1c) \uae30\uc900.
const SITE_CATEGORIES = [
    ["", "\ucd5c\uc2e0 \uc804\uccb4"],
    ["r18", "R-18"],
    ["r15", "R-15"],
    ["tag:\u8822\u6cab\u6cab", "\u8822\u6cab\u6cab"],
    ["tag:\u661f\u4e4b\u8fdf\u8fdf", "\u661f\u4e4b\u8fdf\u8fdf"],
    ["tag:\u68ee\u841d\u8d22\u56e2", "\u68ee\u841d\u8d22\u56e2"],
    ["tag:\u3044\u304f\u307f", "\u3044\u304f\u307f"],
    ["tag:\u685c\u6843\u55b5", "\u685c\u6843\u55b5"],
    ["tag:\u6c34\u6dfcAqua", "\u6c34\u6dfcAqua"],
    ["tag:\u54ac\u4e00\u53e3\u5154\u5a18", "\u54ac\u4e00\u53e3\u5154\u5a18"],
    ["tag:\u75af\u732bss", "\u75af\u732bss"],
    ["tag:\u971c\u6708shimo", "\u971c\u6708shimo"],
    ["tag:\u65e5\u5948\u5a07", "\u65e5\u5948\u5a07"],
    ["tag:Byoru", "Byoru"],
    ["tag:\u5e03\u4e01\u5927\u6cd5", "\u5e03\u4e01\u5927\u6cd5"],
    ["tag:\u5c0f\u4ed3\u5343\u4ee3w", "\u5c0f\u4ed3\u5343\u4ee3w"],
    ["tag:PotatoGodzilla", "PotatoGodzilla"],
    ["tag:UmekoJ", "UmekoJ"]
];
// Cloudflare \uac00 \ucc4c\ub9b0\uc9c0 \ub300\uc2e0 \ub3cc\ub824\uc8fc\ub294 \ucc28\ub2e8 \ud398\uc774\uc9c0(error 1005 Access denied \ub4f1).
const CF_BLOCK_RE = /used Cloudflare to restrict access|Access denied\s*\|\s*[^<]*Cloudflare|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare|error code:\s*10(?:05|10|12|14|15|20|27)|cf-error-details/i;

class DefaultExtension extends BaseExtension {
    // \uac24\ub7ec\ub9ac \uc8fc\uc18c: /r18/<\ubc88\ud638>.html \ub610\ub294 /r15/<\ubc88\ud638>.html (\ucffc\ub9ac\u00b7\ud574\uc2dc\u00b7\uc804\uccb4 URL \uc758 \ud638\uc2a4\ud2b8\ub294 \ub5bc\uace0 \uacbd\ub85c\ub9cc \uc4f4\ub2e4).
    detailPath(url) {
        const p = pathOf(url).replace(/[?#].*$/, "");
        return /^\/(?:r18|r15)\/\d+\.html$/.test(p) ? p : "";
    }

    // \ubd84\ub958 \uac12: "" \u2192 \ucd5c\uc2e0 \uc804\uccb4(/, /page/N/), "r18"\u00b7"r15" \u2192 \uc815\ub82c \ubaa9\ub85d(/sort/r18.html, /sort/r18-N.html),
    // "tag:<\ud0dc\uadf8>" \ub610\ub294 \ud0dc\uadf8 \uc774\ub984 \u2192 \ud0dc\uadf8 \ubaa9\ub85d(/tag/<\ud0dc\uadf8>/, /tag/<\ud0dc\uadf8>/N/), "search:<\uac80\uc0c9\uc5b4>" \u2192 \uac80\uc0c9 \ubaa9\ub85d.
    listPath(cat, page, kind) {
        const c = String(cat || "").trim();
        if (!c) return page > 1 ? "/page/" + page + "/" : "/";
        if (c === "r18" || c === "r15")
            return page > 1 ? "/sort/" + c + "-" + page + ".html" : "/sort/" + c + ".html";
        if (c.indexOf("search:") === 0) return this.searchPath(c.slice(7).trim(), page);
        const tag = clean(c.indexOf("tag:") === 0 ? c.slice(4) : c);
        if (!tag) return page > 1 ? "/page/" + page + "/" : "/";
        return "/tag/" + encodeURIComponent(tag) + "/" + (page > 1 ? page + "/" : "");
    }

    searchPath(query, page) {
        return "/search/?q=" + encodeURIComponent(clean(query)) + (page > 1 ? "&page=" + page : "");
    }

    parseListing(doc, pageUrl) {
        const list = [];
        const seen = {};
        let items = doc.select("#masonry.tiles > div.item");
        if (!items.length) items = doc.select("div.item");
        for (const it of items) {
            const a = it.selectFirst("a.tile[href]") || it.selectFirst(".item-title a[href]");
            if (!a) continue;
            const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
            if (!/^\/(?:r18|r15)\/\d+\.html$/.test(link)) continue;
            if (seen[link]) continue;
            seen[link] = true;
            const img = it.selectFirst("img.item-img") || it.selectFirst("img");
            let name = nodeText(it.selectFirst("span.item-link-text")) || nodeText(a);
            if (!name && img) name = clean(attr(img, "alt"));
            let imageUrl = "";
            if (img) {
                const raw = attr(img, "data-original") || attr(img, "data-src") || attr(img, "src");
                // \uc9c0\uc5f0 \ub85c\ub529 \uc790\ub9ac \ud45c\uc2dc(/static/thumbnail.gif)\ub294 \ud45c\uc9c0\ub85c \uc4f0\uc9c0 \uc54a\ub294\ub2e4.
                if (raw && raw.indexOf("data:") !== 0 && raw.indexOf("/static/thumbnail.gif") !== 0) {
                    try { imageUrl = absoluteUrl(raw, pageUrl); } catch (e) { imageUrl = ""; }
                }
            }
            list.push({ name: name || link, link: link, imageUrl: imageUrl });
        }
        const hasNext = list.length > 0 && !!doc.selectFirst("nav.paging a[rel=next]");
        return { list: list, hasNext: hasNext };
    }

    // Cloudflare \ucc28\ub2e8 \ud398\uc774\uc9c0(error 1005 \ub4f1)\uc778\uc9c0 \ubcf8\ub2e4.
    isBlockedPage(html) {
        return !!html && CF_BLOCK_RE.test(String(html));
    }

    blockedError(status) {
        return "\uc0ac\uc774\ud2b8\uac00 Cloudflare \ucc28\ub2e8 \ud398\uc774\uc9c0\ub97c \ub3cc\ub824\uc8fc\uc5c8\uc2b5\ub2c8\ub2e4(HTTP " + (status >= 400 ? status : 403) + "). \uc9c0\uae08 \uc4f0\ub294 VPN\uc774\ub098 \uc571\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ubc14\uafd4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.";
    }

    async viaWebview(url) {
        const html = await super.viaWebview(url);
        if (!html || this.isBlockedPage(html)) return "";
        return html;
    }

    async fetchHtml(pathOrUrl, opts) {
        const html = await super.fetchHtml(pathOrUrl, opts);
        if (!this.isBlockedPage(html)) return html;
        const url = /^https?:\/\//i.test(pathOrUrl) ? encodeUrl(pathOrUrl) : this.urlOf(pathOrUrl);
        const via = await this.viaWebview(url);
        if (via) { this.htmlCachePut(url, via); return via; }
        throw new Error(this.blockedError(403));
    }

    parseGallery(doc, pageUrl, path) {
        let name = nodeText(doc.selectFirst("h1.post-info-text"));
        if (!name) name = nodeText(doc.selectFirst("title")).replace(/\s*[-\u2013\u2014|]\s*\u7ec5\u58eb\u4f1a\u6240\s*$/, "");
        if (!name) throw new Error("\uac24\ub7ec\ub9ac \uc81c\ubaa9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const photos = [];
        const push = (raw) => {
            const v = String(raw || "").trim();
            if (!v || v.indexOf("data:") === 0) return;
            let abs;
            try { abs = absoluteUrl(v, pageUrl); } catch (e) { return; }
            if (!/^https?:\/\//i.test(abs)) return;
            if (photos.indexOf(abs) < 0) photos.push(abs);
        };
        // \uac24\ub7ec\ub9ac \ud654\uba74\uc758 \uc0ac\uc9c4: article \uc548 a.gallery-item[href] (\uc6d0\ubcf8 WebP \uc8fc\uc18c). \ud398\uc774\uc9c0\ub2f9 \uc0ac\uc9c4\uc774 \ubaa8\ub450 \ub4e4\uc5b4 \uc788\ub2e4.
        for (const a of doc.select("article a.gallery-item[href]")) push(attr(a, "href"));
        if (!photos.length) {
            for (const img of doc.select("article img.post-item-img[data-original]")) push(attr(img, "data-original"));
        }
        if (!photos.length) throw new Error("\uc774 \uac24\ub7ec\ub9ac\uc5d0\uc11c \uc0ac\uc9c4\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4. \uc0ac\uc9c4\uc774 \uc5c6\ub294 \ud398\uc774\uc9c0\uc774\uac70\ub098 \uc0ac\uc774\ud2b8 \ud654\uba74 \uad6c\uc870\uac00 \ubc14\ub010 \uacbd\uc6b0\uc785\ub2c8\ub2e4.");
        const genre = [];
        for (const a of doc.select("article a.tag-link[href], article .post-tags a[href]")) {
            if (attr(a, "href").indexOf("/tag/") < 0) continue;
            const t = nodeText(a);
            if (!t || t.length > 60) continue;
            if (genre.indexOf(t) < 0) genre.push(t);
        }
        const extra = path.indexOf("/r18/") === 0 ? "\ubd84\ub958: R-18" : (path.indexOf("/r15/") === 0 ? "\ubd84\ub958: R-15" : "");
        return { name: name, photos: photos, genre: genre, extra: extra };
    }
}
