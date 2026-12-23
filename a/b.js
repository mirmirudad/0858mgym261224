const mangayomiSources = [{
    "id": 966794602,
    "name": "xChina",
    "lang": "ko",
    "baseUrl": "https://kr.xchina.co",
    "iconUrl": "https://example.invalid/xchina/icon/xchina.png",
    "version": "0.1.2",
    "sourceCodeLanguage": 1,
    "itemType": 1,
    "isManga": false,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "\ud55c\uad6d\uc5b4\ud310 kr.xchina.co\uc758 \uc131\uc778(NSFW) \ub3d9\uc601\uc0c1 \ud655\uc7a5\uc785\ub2c8\ub2e4. \uc601\uc0c1\uc740 HLS(m3u8, AES-128) \uc2a4\ud2b8\ub9bc\uc774\uace0 \uc7ac\uc0dd\ud560 \ub54c \ud398\uc774\uc9c0 Referer\uc640 \ubaa8\ubc14\uc77c Chrome UA\uac00 \ud544\uc694\ud569\ub2c8\ub2e4. 0.1.2\uc5d0\uc11c \uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d\u00b7\ud0a4\u00b7\uc138\uadf8\uba3c\ud2b8 \uc694\uccad(Video.headers)\uc5d0 \ube0c\ub77c\uc6b0\uc800 \uc11c\ube0c\ub9ac\uc18c\uc2a4 \ud5e4\ub354(Sec-CH-UA*\u00b7Sec-Fetch-Dest: empty\u00b7Sec-Fetch-Mode: cors\u00b7Sec-Fetch-Site: same-origin\u00b7Origin)\ub97c \ucd94\uac00\ud588\uc2b5\ub2c8\ub2e4. \ubaa9\ub85d\u00b7\uc0c1\uc138 \uc694\uccad\uc774 HTTP 403(Cloudflare \ubd07 \uac80\uc0ac)\uc73c\ub85c \ub9c9\ud788\uba74 \uc571\uc758 WebView\ub85c \ud55c \ubc88 \ub354 \ubd88\ub7ec\uc635\ub2c8\ub2e4. WebView\ub294 cf_clearance \ucfe0\ud0a4\ub97c \uc800\uc7a5\ud558\uc9c0 \uc54a\uc73c\ubbc0\ub85c 403\uc774 \uacc4\uc18d\ub418\uba74 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub098 VPN\uc744 \uc0ac\uc6a9\ud558\uace0, 0.1.2\uc5d0\uc11c\ub3c4 Cloudflare\uac00 HLS \ud504\ub85d\uc2dc \uc694\uccad\uc744 \ub9c9\uc73c\uba74 \ucd9c\uad6c \ub178\ub4dc/VPN\uc774 \ud544\uc694\ud569\ub2c8\ub2e4. \ubaa9\ub85d\u00b7\uc601\uc0c1\uc774 \uc5f4\ub9ac\uc9c0 \uc54a\uc73c\uba74 \uc571\uc758 HLS \ud504\ub85d\uc2dc\uc640 \ub124\ud2b8\uc6cc\ud06c \uc124\uc815\uc744 \ud655\uc778\ud558\uc138\uc694."
}];

// \uc778\uc571 \ucf54\ub4dc \ud3b8\uc9d1\uae30\ub85c \ub9cc\ub4e0 \uc18c\uc2a4\ub294 index.json \uba54\ud0c0\ub370\uc774\ud130(baseUrl \ub4f1)\uac00 \ube44\uc5b4 \uc788\uc744 \uc218 \uc788\uc5b4,
// \uadf8\ub7f4 \ub54c \uc4f0\ub294 \uae30\ubcf8 \uc8fc\uc18c\ub294 \ud30c\uc77c \uc704 \ud5e4\ub354\uc758 baseUrl \ud558\ub098\ub9cc \ub454\ub2e4.
const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// Chrome/158 \uc740 2026-12 \uae30\uc900 \ud604\uc7ac \uba54\uc774\uc800 \ubc84\uc804. \uc0ac\uc774\ud2b8\ub294 \ubaa8\ubc14\uc77c Chrome UA \ub85c 200 \uc744 \uc900\ub2e4.
const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";

// \ube0c\ub77c\uc6b0\uc800\uc758 \uc77c\ubc18 \ubb38\uc11c \uc774\ub3d9\uacfc \uac19\uc740 \ud5e4\ub354 \uc870\ud569(\uc2a4\ud0ac \u00a78.3). Cloudflare \ubd07 \uac80\uc0ac\ub294
// \ube0c\ub77c\uc6b0\uc800 UA \ub97c \uc8fc\uc7a5\ud558\uba74\uc11c Sec-CH-UA\u00b7Sec-Fetch \uacc4\uc5f4\uc774 \ube60\uc9c4 \uc694\uccad\uc744 \uac70\ubd80\ud560 \uc218 \uc788\ub2e4.
const ACCEPT_LANGUAGE = "ko-KR,ko;q=0.9,zh-TW;q=0.8,en;q=0.7";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
const SEC_CH_UA = "\"Not_A Brand\";v=\"24\", \"Chromium\";v=\"158\", \"Google Chrome\";v=\"158\"";

// Cloudflare \ucc4c\ub9b0\uc9c0/\ucc28\ub2e8 \ud398\uc774\uc9c0 \uc9c0\ubb38(\uc2a4\ud0ac \u00a78.2). \uc2e4\uc81c \ud398\uc774\uc9c0\uc5d0\ub3c4 \ubd07 \uc2a4\ud06c\ub9bd\ud2b8\uac00 \ub4e4\uc5b4\uac00\ubbc0\ub85c
// /cdn-cgi/challenge-platform/ \uacbd\ub85c\ub294 \ubcf4\uc9c0 \uc54a\ub294\ub2e4.
const CHALLENGE_RE = /cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare/i;

// headless WebView(\uc2a4\ud0ac \u00a78.2)\ub85c \ud398\uc774\uc9c0\ub97c \ubc1b\ub294\ub2e4. \ucc4c\ub9b0\uc9c0\uac00 \uc0ac\ub77c\uc9c4 \ub4a4 WebView \uc548\uc5d0\uc11c
// \uac19\uc740 \uc8fc\uc18c\ub97c fetch \ud574 \uc11c\ubc84 \uc6d0\ubcf8 HTML \uc744 \ubc1b\uc544 \uc628\ub2e4(JS \uac00 \ubc14\uafb8\uae30 \uc804\uc758 \uc6d0\ubb38, \uac19\uc740 \ucfe0\ud0a4\u00b7\uc9c0\ubb38).
const WEBVIEW_SCRIPT = "(function(){" +
    "if(/just a moment/i.test(document.title)||document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return;" +
    "fetch(location.href,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text()})" +
    ".then(function(t){window.flutter_inappwebview.callHandler(\"setResponse\",t)})" +
    ".catch(function(){window.flutter_inappwebview.callHandler(\"setResponse\",document.documentElement.outerHTML)})" +
    "})()";
// \ucd08. \ud55c \ud638\ucd9c \uc81c\ud55c 40\ucd08 \uc548\uc5d0\uc11c Client(15\ucd08) \ub2e4\uc74c\uc5d0 \ub4e4\uc5b4\uac00\ub3c4\ub85d \uc9e7\uac8c \uc7a1\ub294\ub2e4.
const WEBVIEW_TIMEOUT = 15;

// \uc0ac\uc774\ud2b8 \ubd84\ub958\u00b7\ud0dc\uadf8 \uce69\uacfc \uac19\uc740 \ubaa9\ub85d. 2026-12-23 kr.xchina.co \ud655\uc778 \uae30\uc900.
// \uac12\uc740 [\ud544\ud130 \uac12, \ud45c\uc2dc \uc774\ub984, \ubaa9\ub85d \uae30\uc900 \uacbd\ub85c] \uc774\uace0, \ucabd \ubc88\ud638\ub294 \uacbd\ub85c \ub4a4\uc5d0 /N \uc73c\ub85c \ubd99\ub294\ub2e4
// (\uc608: /video-category/jav/2, /video-tag/sub/2, /videos/new/2). ?page=N \uc740 \uba39\uc9c0 \uc54a\ub294\ub2e4.
const CATEGORIES = [
    ["latest", "\ucd5c\uc2e0 \uc601\uc0c1", "/videos/new"],
    ["jav", "\uc77c\ubcf8AV", "/video-category/jav"],
    ["cn", "\uc911\uad6d", "/video-category/cn"],
    ["movie", "\uc601\ud654", "/video-category/movie"],
    ["ai", "AI \uc601\uc0c1", "/video-category/ai"],
    ["other", "\uae30\ud0c0", "/video-category/other"],
    ["tag_sub", "\ud0dc\uadf8 \u00b7 \uc911\uad6d\uc5b4 \uc790\ub9c9", "/video-tag/sub"],
    ["tag_reduced", "\ud0dc\uadf8 \u00b7 \ubaa8\uc790\uc774\ud06c \uac10\uc18c", "/video-tag/reduced"],
    ["tag_leak", "\ud0dc\uadf8 \u00b7 \ubb34\uc218\uc815 \uc720\ucd9c", "/video-tag/leak"],
    ["tag_vertical", "\ud0dc\uadf8 \u00b7 \uc138\ub85c", "/video-tag/vertical"]
];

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

// \uc601\uc0c1 \uc8fc\uc18c(https://kr.xchina.co/video/<id> \ub610\ub294 ?p=N \uc774 \ubd99\uc740 \uc8fc\uc18c)\uc5d0\uc11c \uc0ac\uc774\ud2b8 \uae30\uc900 \uacbd\ub85c\ub9cc \ubf51\ub294\ub2e4.
// \uc0c1\ub300 \uacbd\ub85c(/video/<id>)\ub85c \ub3cc\ub824\uc918\uc57c \uc0ac\uc6a9\uc790\uac00 \uc0ac\uc774\ud2b8 \uc8fc\uc18c \uc124\uc815\uc744 \ubc14\uafe8\uc744 \ub54c\ub3c4 \uac19\uc740 \uacbd\ub85c\ub85c \uc694\uccad\ud55c\ub2e4.
function videoPath(href) {
    const v = String(href || "").trim();
    const m = /(?:^|\/)video\/([0-9a-zA-Z_-]+)(?:[\/?#]|$)/.exec(v);
    if (!m) return "";
    return "/video/" + m[1];
}

// \ud45c\uc9c0\ucc98\ub7fc \uc2e4\ud328\ud574\ub3c4 \ub418\ub294 \uc774\ubbf8\uc9c0: \uc798\ubabb\ub41c \uc8fc\uc18c\ub294 \ube48 \ubb38\uc790\uc5f4\ub85c.
// \ud45c\uc9c0\ub294 https://r2.xchina.download/cover/<id>.webp \uc808\ub300 \uc8fc\uc18c\ub2e4.
function resolveImage(raw, base) {
    const v = String(raw || "").trim();
    if (!v) return "";
    try { return absoluteUrl(v, base); } catch (e) { return ""; }
}

// JSON-LD duration("PT66M50S") \uc744 "66:50" / "1:02:03" \uc73c\ub85c.
function formatDuration(value) {
    const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(String(value || "").trim());
    if (!m) return "";
    const h = Number(m[1] || 0), mi = Number(m[2] || 0), s = Number(m[3] || 0);
    if (!h && !mi && !s) return "";
    const ss = String(s).padStart(2, "0");
    if (h) return h + ":" + String(mi).padStart(2, "0") + ":" + ss;
    return mi + ":" + ss;
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }

    // \ucd08 \ub2e8\uc704. \uc9c0\uc815\ud558\uc9c0 \uc54a\uc73c\uba74 \uc751\ub2f5\uc774 \uba48\ucdc4\uc744 \ub54c \uc571\uc758 \ud638\ucd9c \uc81c\ud55c 40\ucd08\ub97c \ub2e4 \uc368 \ubc84\ub9b0\ub2e4.
    get client() { return this._client || (this._client = new Client({ timeout: 15 })); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    get baseUrl() {
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://kr.xchina.co \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.");
        return url;
    }

    getHeaders(url) {
        // \uc571\uc740 \uba54\ud0c0\ub370\uc774\ud130\uc758 baseUrl \ub85c \uc774 \uba54\uc11c\ub4dc\ub97c \ubd80\ub978\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c \uc124\uc815\uc774 \uc774\uaca8\uc57c \ud55c\ub2e4.
        const m = /^https?:\/\/[^\/?#]+/i.exec(url || "");
        const origin = m ? m[0] : "";
        return this.browserHeaders((!origin || origin === this.source.baseUrl ? this.baseUrl : origin) + "/");
    }

    browserHeaders(referer) {
        return {
            "User-Agent": USER_AGENT,
            "Referer": referer,
            "Accept": DOCUMENT_ACCEPT,
            "Accept-Language": ACCEPT_LANGUAGE,
            "Upgrade-Insecure-Requests": "1",
            "Sec-CH-UA": SEC_CH_UA,
            "Sec-CH-UA-Mobile": "?1",
            "Sec-CH-UA-Platform": "\"Android\"",
            "Sec-Fetch-Dest": "document",
            "Sec-Fetch-Mode": "navigate",
            "Sec-Fetch-Site": "none",
            "Sec-Fetch-User": "?1"
        };
    }

    // HLS \uc7ac\uc0dd \ubaa9\ub85d\u00b7\ubcc0\ud615\u00b7\ud0a4\u00b7\uc138\uadf8\uba3c\ud2b8(CDN)\uc6a9 \ud5e4\ub354. \uc2e4\uc81c \ud398\uc774\uc9c0 \ud50c\ub808\uc774\uc5b4\uc758 fetch/XHR \uc11c\ube0c\ub9ac\uc18c\uc2a4
    // \uc694\uccad\uacfc \uac19\uc740 \uc870\ud569\uc774\ub2e4(\ubb38\uc11c \uc774\ub3d9\uc6a9\uc778 Sec-Fetch-User\u00b7Upgrade-Insecure-Requests \ub294 \ube60\uc9c0\uace0
    // Sec-Fetch-Dest: empty / Mode: cors \uac00 \ub4e4\uc5b4\uac04\ub2e4).
    // Cloudflare \ub97c \uac70\uce58\ub294 \uacf3\uc740 kr.xchina.co(\uc7ac\uc0dd \ubaa9\ub85d\u00b7\ud0a4)\ubfd0\uc774\uace0 cdn.xchina.download \uc138\uadf8\uba3c\ud2b8\ub294
    // nginx \ub77c, \uac19\uc740 \ucd9c\ucc98 \uc694\uccad \uae30\uc900\uc73c\ub85c Referer \ub294 \uc601\uc0c1 \ud398\uc774\uc9c0 URL, Sec-Fetch-Site \ub294 same-origin.
    hlsHeaders(pageUrl) {
        return {
            "User-Agent": USER_AGENT,
            "Referer": pageUrl,
            "Origin": this.baseUrl,
            "Accept": "*/*",
            "Accept-Language": ACCEPT_LANGUAGE,
            "Sec-CH-UA": SEC_CH_UA,
            "Sec-CH-UA-Mobile": "?1",
            "Sec-CH-UA-Platform": "\"Android\"",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-origin"
        };
    }

    // \uc2a4\ud0ac \u00a78.2: Cloudflare \ucc4c\ub9b0\uc9c0\uac00 \uc0ac\ub77c\uc9c4 \ud398\uc774\uc9c0\uc758 HTML \uc744 headless WebView \ub85c \ubc1b\ub294\ub2e4.
    // \ube0c\ub9ac\uc9c0\uac00 \uc5c6\ub294 \uc571\uc774\uac70\ub098 \uc2e4\ud328\u00b7\ucc28\ub2e8 \ud398\uc774\uc9c0\uba74 "" \uc744 \ub3cc\ub824\uc900\ub2e4.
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

    prefString(key) {
        try { return String(new SharedPreferences().getString(key, "") || ""); } catch (e) { return ""; }
    }

    setPrefString(key, value) {
        try { new SharedPreferences().setString(key, value); } catch (e) { }
    }

    cloudflareError(status) {
        const code = status >= 400 ? status : 403;
        return "\uc0ac\uc774\ud2b8\uac00 Cloudflare\ub85c \uc694\uccad\uc744 \uac70\ubd80\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + code + "). \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub098 VPN\uc744 \ud655\uc778\ud574 \uc8fc\uc138\uc694.";
    }

    getSourcePreferences() {
        return [{
            key: "base_url",
            editTextPreference: {
                title: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                summary: "\ube44\uc6cc \ub450\uba74 \uae30\ubcf8 \uc8fc\uc18c(https://kr.xchina.co)\ub97c \uc501\ub2c8\ub2e4",
                value: "", dialogTitle: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                dialogMessage: "\uc608: https://kr.xchina.co"
            }
        }];
    }

    // \ub2e8\uacc4\ubcc4 \uc694\uccad: \u2460 \ube0c\ub77c\uc6b0\uc800\uc640 \uac19\uc740 \ud5e4\ub354\ub85c Client \u2192 \u2461 403/\ucc4c\ub9b0\uc9c0\uba74 headless WebView.
    // WebView \ub85c \ud55c \ubc88 \uc131\uacf5\ud558\uba74 "webview" \ub97c 1 \ub85c \uae30\uc5b5\ud574 \ub2e4\uc74c\ubd80\ud130 WebView \ub97c \uba3c\uc800 \uc4f4\ub2e4.
    // (Glitch WebView \ube0c\ub9ac\uc9c0\ub294 \ucfe0\ud0a4\ub97c \uc800\uc7a5\ud558\uc9c0 \uc54a\uc73c\ubbc0\ub85c HTML \ubb38\uc11c \uc694\uccad\uc5d0\ub9cc \uc4f4\ub2e4.)
    async fetch(path, headers = this.getHeaders()) {
        const url = absoluteUrl(path, this.baseUrl + "/");
        const preferWebview = this.prefString("webview") === "1";
        if (preferWebview) {
            const html = await this.viaWebview(url);
            if (html) return html;
        }
        for (let attempt = 0; attempt < 2; attempt++) {
            let res;
            try {
                res = await this.client.get(url, headers);
            } catch (e) {
                // \uc804\uc1a1 \uc624\ub958(\uc5f0\uacb0 \ub9ac\uc14b\u00b7\uc2dc\uac04 \ucd08\uacfc)\ub3c4 WebView \ub85c \ud55c \ubc88 \uc2dc\ub3c4\ud55c\ub2e4.
                const html = await this.viaWebview(url);
                if (html) { this.setPrefString("webview", "1"); return html; }
                throw e;
            }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            const challenged = CHALLENGE_RE.test(body);
            if (status >= 200 && status < 300 && !challenged) {
                if (preferWebview) this.setPrefString("webview", "");
                return body;
            }
            if (status === 403 || challenged) {
                // Cloudflare \uc758 \ubd07 \uac80\uc0ac \uac70\ubd80. \uc7ac\uc2dc\ub3c4\ud574\ub3c4 \uac19\uc740 \uc751\ub2f5\uc774\ub77c WebView \ub85c \ud55c \ubc88 \ub118\uaca8 \ubcf8\ub2e4.
                const html = await this.viaWebview(url);
                if (html) { this.setPrefString("webview", "1"); return html; }
                throw new Error(this.cloudflareError(status));
            }
            if (![408, 500, 502, 503, 504].includes(status) || attempt === 1) {
                if (status === 503) {
                    const html = await this.viaWebview(url);
                    if (html) { this.setPrefString("webview", "1"); return html; }
                }
                throw new Error("\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + ").");
            }
            await new Promise(r => setTimeout(r, 1000));
        }
    }

    // \uc0c1\uc138 \ud398\uc774\uc9c0\uc758 JSON-LD \ub294 <script> \uc548\uc5d0 \uc788\uc5b4\uc11c, \uc2a4\ud06c\ub9bd\ud2b8\ub97c \uc9c0\uc6b0\uc9c0 \uc54a\uace0 \uadf8\ub300\ub85c \ud30c\uc2f1\ud55c\ub2e4.
    async doc(path) {
        const html = await this.fetch(path);
        return new Document(html);
    }

    // \ubaa9\ub85d \uce74\ub4dc: a.group.block > (img[alt=\uc81c\ubaa9, src=\ud45c\uc9c0], span \uc81c\ubaa9, span \ubaa8\ub378\u00b7\ub0a0\uc9dc).
    // \uce74\ub4dc \uc548\uc5d0 \uc81c\ubaa9\uacfc img alt \uac00 \uac19\uc740 \uac12\uc774\ub77c alt \ub97c \uba3c\uc800 \uc77d\uace0, \uc5c6\uc73c\uba74 \uc81c\ubaa9 span \uc744 \uc4f4\ub2e4.
    cards(root) {
        const list = [], seen = new Set();
        for (const a of root.select("a.group.block")) {
            const link = videoPath(attr(a, "href"));
            if (!link || seen.has(link)) continue;
            const img = a.selectFirst("img");
            const titleSpan = a.selectFirst("span.line-clamp-2");
            let name = clean(img ? attr(img, "alt") : "");
            if (!name) name = nodeText(titleSpan);
            if (!name) continue;
            seen.add(link);
            const raw = img ? (attr(img, "src") || attr(img, "data-src")) : "";
            list.push({ name, link, imageUrl: resolveImage(raw, this.baseUrl + "/") });
        }
        return list;
    }

    // \ubaa9\ub85d\u00b7\uac80\uc0c9 \ud398\uc774\uc9c0 \uc704\ucabd\uc758 \ud398\uc774\uc9c0 \uc774\ub3d9 \ud3fc\uc774 \ud604\uc7ac \ucabd/\uc804\uccb4 \ucabd\uc744 \uc54c\ub824 \uc900\ub2e4.
    //   <form data-page-jump data-current="1" data-total="200">
    // \ud3fc\uc774 \uc5c6\uc73c\uba74 [data-page-next] \ub098 rel="next" \ub9c1\ud06c\ub85c \ud310\ub2e8\ud55c\ub2e4.
    hasNext(doc, page) {
        for (const f of doc.select("form")) {
            const cur = Number(attr(f, "data-current"));
            const total = Number(attr(f, "data-total"));
            if (cur > 0 && total > 0) return cur < total;
        }
        if (attr(doc.selectFirst("a[data-page-next]"), "href") !== "") return true;
        const next = doc.selectFirst("a[rel='next']");
        if (next && attr(next, "href")) return true;
        return false;
    }

    // \uce74\ub4dc\uac00 \uc5c6\uc744 \ub54c: \uc9c4\uc9dc \ube48 \uacb0\uacfc\uc778\uc9c0, \uc8fc\uc18c\uac00 \ubc14\ub010 \uc548\ub0b4 \ud398\uc774\uc9c0\uc778\uc9c0 \uac00\ub978\ub2e4.
    // \ubaa9\ub85d \ud398\uc774\uc9c0\uc5d0\ub294 \ubd84\ub958 \uce69(/video-category/jav), \uac80\uc0c9 \ud398\uc774\uc9c0\uc5d0\ub294 \uac80\uc0c9 \ud3fc(/search)\uc774 \uc788\ub2e4.
    frameOk(doc, isSearch) {
        if (isSearch) {
            for (const f of doc.select("form")) if (attr(f, "action") === "/search") return true;
            return clean(doc.selectFirst("h1").text).indexOf("\uac80\uc0c9\uc5b4") >= 0;
        }
        return attr(doc.selectFirst("a[href='/video-category/jav']"), "href") !== ""
            || attr(doc.selectFirst("a[data-page-next]"), "href") !== "";
    }

    categoryPath(category, page) {
        const key = category || "latest";
        let base = "";
        for (const c of CATEGORIES) if (c[0] === key) base = c[2];
        if (!base) throw new Error("\uc54c \uc218 \uc5c6\ub294 \ubd84\ub958\uc785\ub2c8\ub2e4.");
        return page > 1 ? base + "/" + page : base;
    }

    searchPath(q, page) {
        const base = "/search?q=" + encodeURIComponent(q) + "&type=video";
        return page > 1 ? base + "&page=" + page : base;
    }

    listing(path, page, isSearch) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        return this.doc(path).then(doc => {
            const list = this.cards(doc);
            if (!list.length && !this.frameOk(doc, isSearch))
                throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
            return { list, hasNextPage: list.length > 0 && this.hasNext(doc, page) };
        });
    }

    // \uc778\uae30: /videos \ud398\uc774\uc9c0\uc758 "\uc694\uc998 \uc778\uae30" \uc139\uc158 12\uac1c. \uc0ac\uc774\ud2b8\uc5d0 \uc778\uae30 \ubaa9\ub85d\uc758 \ub2e4\uc74c \ucabd\uc740 \uc5c6\ub2e4.
    getPopular(page) {
        if (!Number.isInteger(page) || page < 1) return Promise.reject(new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4."));
        if (page > 1) return Promise.resolve({ list: [], hasNextPage: false });
        return this.doc("/videos").then(doc => {
            let list = [];
            for (const sec of doc.select("section")) {
                const h = sec.selectFirst("h2");
                if (h && clean(h.text) === "\uc694\uc998 \uc778\uae30") { list = this.cards(sec); break; }
            }
            if (!list.length) throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
            return { list, hasNextPage: false };
        });
    }

    getLatestUpdates(page) { return this.listing(this.categoryPath("latest", page), page, false); }

    search(query, page, filters) {
        const q = String(query || "").trim().slice(0, 100);
        if (q) return this.listing(this.searchPath(q, page), page, true);
        let category = "latest";
        for (const f of (filters || [])) {
            if (f && f.type === "category") {
                const opt = f.values && f.values[f.state];
                category = (opt && opt.value) || "latest";
            }
        }
        return this.listing(this.categoryPath(category, page), page, false);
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

    // \uc0c1\uc138 \ud398\uc774\uc9c0\uc758 JSON-LD(VideoObject) \ub97c \ucc3e\uc544 \ub3cc\ub824\uc900\ub2e4. \uc5c6\uc73c\uba74 null.
    videoObject(doc) {
        for (const s of doc.select("script")) {
            if (attr(s, "type") !== "application/ld+json") continue;
            const raw = String(s.text || "").trim();
            if (!raw) continue;
            try {
                const parsed = JSON.parse(raw);
                const arr = Array.isArray(parsed) ? parsed : [parsed];
                for (const x of arr) if (x && x["@type"] === "VideoObject") return x;
            } catch (e) { /* JSON-LD \uac00 \uc544\ub2c8\uba74 \ub118\uc5b4\uac04\ub2e4 */ }
        }
        return null;
    }

    async getDetail(url) {
        const path = videoPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \uc601\uc0c1 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const doc = await this.doc(path);
        const pageUrl = absoluteUrl(path, this.baseUrl + "/");

        // h1: "\uc81c\ubaa9 <span class=...>\ud488\ubc88</span>" \u2014 span \uc758 \ud488\ubc88\uc744 \ub5bc\uc5b4 \uc81c\ubaa9\ub9cc \ub0a8\uae34\ub2e4.
        const h1 = doc.selectFirst("h1");
        const spanEl = h1.selectFirst("span");
        const code = clean(spanEl ? spanEl.text : "");
        let name = clean(h1.text);
        if (code && name.endsWith(code)) name = clean(name.slice(0, name.length - code.length));
        const ld = this.videoObject(doc);
        if (!name && ld && ld.name) name = clean(ld.name);
        if (!name) throw new Error("\uc601\uc0c1 \uc81c\ubaa9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");

        // \ud50c\ub808\uc774\uc5b4: <div id="video-player" data-src="/hls/<id>/master.m3u8">
        const hlsSrc = attr(doc.selectFirst("#video-player"), "data-src");
        if (!hlsSrc) throw new Error("\uc601\uc0c1 \uc8fc\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");

        let imageUrl = "";
        for (const m of doc.select("meta")) {
            if (attr(m, "property") === "og:image" || attr(m, "name") === "og:image") { imageUrl = attr(m, "content"); break; }
        }
        if (!imageUrl && ld && ld.thumbnailUrl) imageUrl = String(ld.thumbnailUrl);
        imageUrl = resolveImage(imageUrl, pageUrl);

        const uploadDate = ld && ld.uploadDate ? String(ld.uploadDate) : "";
        const parsedDate = uploadDate ? Date.parse(uploadDate) : NaN;
        const dateUpload = isFinite(parsedDate) ? String(parsedDate) : null;
        const dateText = uploadDate.slice(0, 10);

        let duration = ld && ld.duration ? formatDuration(String(ld.duration)) : "";
        if (!duration) {
            const m = /\uc7ac\uc0dd\s*\uc2dc\uac04\s*(\d+(?::\d+)+)/.exec(clean(doc.text));
            if (m) duration = m[1];
        }

        // \ubd84\ub958\u00b7\uc2dc\ub9ac\uc988\u00b7\ud0dc\uadf8 \ub9c1\ud06c\uc640 \ubaa8\ub378 \ub9c1\ud06c\ub97c \ud55c \ubc88\uc5d0 \ud6d1\ub294\ub2e4.
        // (\uc0c1\uc138 \ud398\uc774\uc9c0\uc758 \ud0dc\uadf8\u00b7\ubaa8\ub378\u00b7\uc2dc\ub9ac\uc988\ub294 \ubaa8\ub450 <main> \uc548 \uce74\ub4dc/\ud0d0\uc0c9\uc904\uc758 a \ud0dc\uadf8\ub85c\ub9cc \ub098\uc628\ub2e4.)
        const genre = [], seenGenre = new Set();
        const addGenre = g => { const v = clean(g); if (v && !seenGenre.has(v)) { seenGenre.add(v); genre.push(v); } };
        const models = [], seenModel = new Set();
        for (const a of doc.select("a")) {
            const href = attr(a, "href");
            if (href.startsWith("/video-tag/")) addGenre(a.text);
            else if (href.startsWith("/video-category/") || href.startsWith("/video-series/")) addGenre(a.text);
            else if (href.startsWith("/model/")) {
                const mn = clean(a.text);
                if (mn && !seenModel.has(mn)) { seenModel.add(mn); models.push(mn); }
            }
        }

        let author = models.join(", ");
        if (ld && ld.actor) {
            const actors = Array.isArray(ld.actor) ? ld.actor : [ld.actor];
            const names = [];
            for (const x of actors) {
                const n = clean(typeof x === "string" ? x : (x && x.name));
                if (n && names.indexOf(n) < 0) names.push(n);
            }
            if (names.length) author = names.join(", ");
        }

        // \ud68c\ucc28: \ub77c\uc774\ube0c \ub2e4\uc2dc\ubcf4\uae30\ucc98\ub7fc \uae34 \uc601\uc0c1\uc740 #xv-parts \ubc84\ud2bc\uc774 "1\ubd80 01:02, 2\ubd80 01:02, \u2026" \ub85c \ub098\ub25c\ub2e4.
        // \uac01 \ubc84\ud2bc\uc758 data-src \uac00 \uadf8 \ubd80\uc758 master.m3u8 \uc774\uace0, \uc5c6\uc73c\uba74 #video-player \ud558\ub098\uac00 \uc804\ubd80\ub2e4.
        const chapters = [];
        const box = doc.selectFirst("#xv-parts");
        const partButtons = [];
        if (box) {
            for (const b of box.select("button")) if (attr(b, "data-src")) partButtons.push(b);
        }
        if (partButtons.length) {
            for (let i = 0; i < partButtons.length; i++) {
                const label = clean(partButtons[i].text) || ((i + 1) + "\ubd80");
                chapters.push({ name: label, url: path + "?p=" + (i + 1), dateUpload: dateUpload, scanlator: null });
            }
        } else {
            chapters.push({ name: "\ubcf8\ud3b8", url: path, dateUpload: dateUpload, scanlator: null });
        }

        const summary = [];
        if (code) summary.push("\ud488\ubc88: " + code);
        if (duration) summary.push("\uc7ac\uc0dd \uc2dc\uac04: " + duration);
        if (dateText) summary.push("\uac8c\uc2dc\uc77c: " + dateText);
        if (author) summary.push("\ubaa8\ub378: " + author);
        if (genre.length) summary.push("\ubd84\ub958: " + genre.join(" \u203a "));
        if (partButtons.length > 1) summary.push("\ucd1d " + partButtons.length + "\ubd80");

        return {
            name,
            link: path,
            imageUrl,
            description: summary.join("\n"),
            author,
            artist: "",
            genre,
            status: 1,
            chapters
        };
    }

    // \uc7ac\uc0dd \ubaa9\ub85d(master.m3u8)\uc744 \ubc1b\uc544 \ud654\uc9c8 \uc774\ub984\uc744 \ub9cc\ub4e0\ub2e4. \uc2e4\ud328\ud558\uba74 \uc601\uc0c1 \uc8fc\uc18c \uc624\ub958\ub85c \ub358\uc9c4\ub2e4.
    async readMaster(masterUrl, headers) {
        const res = await this.client.get(masterUrl, headers);
        if (res.statusCode < 200 || res.statusCode >= 300)
            throw new Error("\uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d\uc744 \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + res.statusCode + ").");
        const body = String(res.body || "");
        if (body.indexOf("#EXTM3U") < 0) throw new Error("\uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d\uc774 \uc544\ub2d9\ub2c8\ub2e4.");
        const heights = [];
        for (const line of body.split(/\r?\n/)) {
            if (line.indexOf("#EXT-X-STREAM-INF") < 0) continue;
            const m = /RESOLUTION=\d+x(\d+)/.exec(line);
            if (m && heights.indexOf(m[1]) < 0) heights.push(m[1]);
        }
        return heights.length === 1 ? heights[0] + "p (HLS)" : "\uc790\ub3d9 (HLS)";
    }

    // \uc601\uc0c1: <div id="video-player" data-src="/hls/<id>/master.m3u8"> (\ubd80\ubd84 \uc601\uc0c1\uc740 ?p=N \ubc84\ud2bc).
    // master.m3u8 \uc740 #EXT-X-STREAM-INF \ud55c \uc904\uacfc "index.m3u8?n=<\ud1a0\ud070>" \uc0c1\ub300 \uc8fc\uc18c\ub9cc \ub2f4\uace0,
    // \ubcc0\ud615 \uc7ac\uc0dd \ubaa9\ub85d\uc5d0\ub294 AES-128 \ud0a4(/hls/key/... \uc0c1\ub300 \uacbd\ub85c)\uc640 cdn.xchina.download \uc758 \uc138\uadf8\uba3c\ud2b8\uac00 \ub4e4\uc5b4 \uc788\ub2e4.
    // \uc8fc\uc18c\uac00 .m3u8 \ub85c \ub05d\ub098\uba74 \uc571(Glitch 0.9.580)\uc774 Video.headers \ub97c \ubd99\uc5ec HLS \ud504\ub85d\uc2dc\ub85c \uac10\uc2f8 \uc900\ub2e4.
    async getVideoList(url) {
        const path = videoPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \uc601\uc0c1 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const pm = /[?&]p=(\d+)/.exec(String(url || ""));
        const part = pm ? Number(pm[1]) : 1;
        const doc = await this.doc(path);
        const pageUrl = absoluteUrl(path, this.baseUrl + "/");
        // HLS \uc7ac\uc0dd \ubaa9\ub85d\u00b7\ud0a4\u00b7\uc138\uadf8\uba3c\ud2b8(CDN)\uc6a9 \ud5e4\ub354. \ube0c\ub77c\uc6b0\uc800 \uc11c\ube0c\ub9ac\uc18c\uc2a4 \uc694\uccad\uacfc \uac19\uc740 Sec-Fetch-*\u00b7Sec-CH-UA*.
        const headers = this.hlsHeaders(pageUrl);

        let src = "";
        const box = doc.selectFirst("#xv-parts");
        const parts = [];
        if (box) {
            for (const b of box.select("button")) {
                const s = attr(b, "data-src");
                if (s) parts.push(s);
            }
        }
        if (parts.length) {
            if (!Number.isInteger(part) || part < 1 || part > parts.length)
                throw new Error("\ud574\ub2f9 \ubd80\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4 (1~" + parts.length + "\ubd80).");
            src = parts[part - 1];
        } else {
            src = attr(doc.selectFirst("#video-player"), "data-src");
        }
        if (!src) throw new Error("\uc601\uc0c1 \uc8fc\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");

        const master = absoluteUrl(src, pageUrl);
        const quality = await this.readMaster(master, headers);
        return [{ url: master, originalUrl: master, quality: quality, headers: headers }];
    }
}
