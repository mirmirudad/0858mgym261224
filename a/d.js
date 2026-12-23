const mangayomiSources = [{
    "id": 146891072,
    "name": "RouVideo",
    "lang": "zh-tw",
    "baseUrl": "https://rou.video",
    "iconUrl": "https://example.invalid/rou/icon/rou.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 1,
    "isManga": false,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "\u8089\u8996\u983b(rou.video, \uc911\uad6d\uc5b4 \ubc88\uccb4) \uc131\uc778(NSFW) \ub3d9\uc601\uc0c1 \ud655\uc7a5\uc785\ub2c8\ub2e4. \ub458\ub7ec\ubcf4\uae30\u00b7\uac80\uc0c9\u00b7\uc0c1\uc138\u00b7\uc5d0\ud53c\uc18c\ub4dc \ubaa9\ub85d\uc740 \ub3d9\uc791\ud569\ub2c8\ub2e4. \ubaa9\ub85d\u00b7\uc0c1\uc138 \uc694\uccad\uc774 HTTP 403(Cloudflare \ubd07 \uac80\uc0ac)\uc73c\ub85c \ub9c9\ud788\uba74 \uc571\uc758 WebView\ub85c \ud55c \ubc88 \ub354 \ubd88\ub7ec\uc635\ub2c8\ub2e4. WebView\ub294 cf_clearance \ucfe0\ud0a4\ub97c \uc800\uc7a5\ud558\uc9c0 \uc54a\uc73c\ubbc0\ub85c 403\uc774 \uacc4\uc18d\ub418\uba74 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub098 VPN\uc744 \uc0ac\uc6a9\ud558\uace0, \uc601\uc0c1\u00b7\uc7ac\uc0dd \ubaa9\ub85d \uc694\uccad\ub3c4 \uac19\uc740 \uc774\uc720\ub85c \ub9c9\ud788\uba74 \ucd9c\uad6c \ub178\ub4dc/VPN\uc774 \ud544\uc694\ud569\ub2c8\ub2e4. \uc601\uc0c1\uc740 \uc11c\ubc84\uac00 \uc7ac\uc0dd \ubaa9\ub85d\uacfc \uc138\uadf8\uba3c\ud2b8\ub97c PNG \ud30c\uc77c(roUd \uccad\ud06c)\ub85c \uac10\uc2f8 \uc81c\uacf5\ud558\uace0 \uc0ac\uc774\ud2b8 \uc790\uccb4 \ud50c\ub808\uc774\uc5b4(Shaka)\uac00 \ud480\uc5b4\uc11c \uc7ac\uc0dd\ud558\ub294 \ubc29\uc2dd\uc774\ub77c, \ud45c\uc900 m3u8/MP4 \uc8fc\uc18c\uac00 \uc5c6\uace0 Mangayomi \uc571\uc758 HLS \ud504\ub85d\uc2dc/\ud50c\ub808\uc774\uc5b4\uc5d0\uc11c\ub294 \uc7ac\uc0dd\ub418\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4. \uc2a4\ud2b8\ub9bc \uc8fc\uc18c\ub294 \uc11c\uba85 \ud1a0\ud070(\uc57d 21\uc2dc\uac04)\uc774 \ubd99\uc740 \uc784\uc2dc \uc8fc\uc18c\uc785\ub2c8\ub2e4."
}];

// \uc778\uc571 \ucf54\ub4dc \ud3b8\uc9d1\uae30\ub85c \ub9cc\ub4e0 \uc18c\uc2a4\ub294 index.json \uba54\ud0c0\ub370\uc774\ud130(baseUrl \ub4f1)\uac00 \ube44\uc5b4 \uc788\uc744 \uc218 \uc788\uc5b4,
// \uadf8\ub7f4 \ub54c \uc4f0\ub294 \uae30\ubcf8 \uc8fc\uc18c\ub294 \ud30c\uc77c \uc704 \ud5e4\ub354\uc758 baseUrl \ud558\ub098\ub9cc \ub454\ub2e4.
const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// \uc0ac\uc774\ud2b8\ub294 \ubaa8\ubc14\uc77c Chrome UA \ub85c 200 \uc744 \uc900\ub2e4. Chrome/158 \uc740 2026-12 \uae30\uc900 \ud604\uc7ac \uba54\uc774\uc800 \ubc84\uc804.
const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";

// \ube0c\ub77c\uc6b0\uc800\uc758 \uc77c\ubc18 \ubb38\uc11c \uc774\ub3d9\uacfc \uac19\uc740 \ud5e4\ub354 \uc870\ud569(\uc2a4\ud0ac \u00a78.3). Cloudflare \ubd07 \uac80\uc0ac\ub294
// \ube0c\ub77c\uc6b0\uc800 UA \ub97c \uc8fc\uc7a5\ud558\uba74\uc11c Sec-CH-UA\u00b7Sec-Fetch \uacc4\uc5f4\uc774 \ube60\uc9c4 \uc694\uccad\uc744 \uac70\ubd80\ud560 \uc218 \uc788\ub2e4.
const ACCEPT_LANGUAGE = "ko-KR,ko;q=0.9,zh-TW;q=0.8,en;q=0.7";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
const SEC_CH_UA = "\"Not_A Brand\";v=\"24\", \"Chromium\";v=\"158\", \"Google Chrome\";v=\"158\"";

// Cloudflare \ucc4c\ub9b0\uc9c0/\ucc28\ub2e8 \ud398\uc774\uc9c0 \uc9c0\ubb38(\uc2a4\ud0ac \u00a78.2). \uc2e4\uc81c \ud398\uc774\uc9c0\uc5d0\ub3c4 \ubd07 \uc2a4\ud06c\ub9bd\ud2b8\uac00 \ub4e4\uc5b4\uac00\ubbc0\ub85c
// /cdn-cgi/challenge-platform/ \uacbd\ub85c\ub294 \ubcf4\uc9c0 \uc54a\ub294\ub2e4.
const CHALLENGE_RE = /cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare/i;

// headless WebView(\uc2a4\ud0ac \u00a78.2)\ub85c \ud398\uc774\uc9c0\ub97c \ubc1b\ub294\ub2e4. \ub300\ubd80\ubd84\uc758 \uc0ac\uc774\ud2b8\ub294 outerHTML \uc774\uba74 \ucda9\ubd84\ud558\uc9c0\ub9cc,
// rou.video \ub294 SSR \ud398\uc774\ub85c\ub4dc \uc2a4\ud06c\ub9bd\ud2b8(data-tsr-stream-part)\uac00 \uc2e4\ud589 \uc9c1\ud6c4 DOM \uc5d0\uc11c \uc2a4\uc2a4\ub85c \uc9c0\uc6cc\uc9c0\ubbc0\ub85c,
// WebView \uc548\uc5d0\uc11c \uac19\uc740 \uc8fc\uc18c\ub97c \ub2e4\uc2dc fetch \ud574 \uc11c\ubc84\uac00 \ubcf4\ub0b8 \uc6d0\ubcf8 HTML(TSR \uc2a4\ud2b8\ub9bc \ud3ec\ud568)\uc744 \ubc1b\uc544 \uc628\ub2e4.
const WEBVIEW_SCRIPT = "(function(){" +
    "if(/just a moment/i.test(document.title)||document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return;" +
    "fetch(location.href,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text()})" +
    ".then(function(t){window.flutter_inappwebview.callHandler(\"setResponse\",t)})" +
    ".catch(function(){window.flutter_inappwebview.callHandler(\"setResponse\",document.documentElement.outerHTML)})" +
    "})()";
// \ucd08. \ud55c \ud638\ucd9c \uc81c\ud55c 40\ucd08 \uc548\uc5d0\uc11c Client(15\ucd08) \ub2e4\uc74c\uc5d0 \ub4e4\uc5b4\uac00\ub3c4\ub85d \uc9e7\uac8c \uc7a1\ub294\ub2e4.
const WEBVIEW_TIMEOUT = 15;

// \ub458\ub7ec\ubcf4\uae30 \ubd84\ub958. \uac12\uc740 [\ud544\ud130 \uac12, \ud45c\uc2dc \uc774\ub984].
// \ubaa9\ub85d\uc740 2026-12-23 https://rou.video/cat \ud398\uc774\ub85c\ub4dc(taxonomy.cats / taxonomy.genre)\uc640
// \uac80\uc0c9 \ud654\uba74\uc758 \ud0dc\uadf8 \ubaa9\ub85d\uc744 \uae30\uc900\uc73c\ub85c \uc0bc\uc558\ub2e4. \uc0ac\uc774\ud2b8 \ubd84\ub958\uac00 \ubc14\ub00c\uba74 \uc5ec\uae30\ub9cc \uace0\uce58\uba74 \ub41c\ub2e4.
const TAGS = ["\u81ea\u62cd\u6d41\u51fa", "\u570b\u7522AV", "\u63a2\u82b1", "\u65e5\u672c", "\u9ebb\u8c46\u50b3\u5a92", "OnlyFans", "AI\u77ed\u5287", "\u4e2d\u6587\u5b57\u5e55", "\u5de8\u4e73", "\u4eba\u59bb"];
const SECTIONS = [
    ["all_latest", "\uc804\uccb4 \uc601\uc0c1 \u00b7 \ucd5c\uc2e0\uc21c"],
    ["all_popular", "\uc804\uccb4 \uc601\uc0c1 \u00b7 \uc7ac\uc0dd\uc218\uc21c"],
    ["all_liked", "\uc804\uccb4 \uc601\uc0c1 \u00b7 \uc88b\uc544\uc694\uc21c"],
    ["series_updated", "\u5287\u96c6 \u00b7 \ucd5c\uc2e0 \uc5c5\ub370\uc774\ud2b8"],
    ["series_hot", "\u5287\u96c6 \u00b7 \uc7ac\uc0dd\uc218\uc21c"],
    ["series_likes", "\u5287\u96c6 \u00b7 \uc88b\uc544\uc694\uc21c"]
].concat(TAGS.map(t => ["tag:" + t, "\ud0dc\uadf8 \u00b7 " + t]));

// \uac80\uc0c9 \ud654\uba74\uc758 \ud0dc\uadf8 \ud544\ud130(t \ud30c\ub77c\ubbf8\ud130) \ud6c4\ubcf4. 2026-12-23 /assets/search-*.js \uae30\uc900.
const SEARCH_TAGS = ["\u570b\u7522AV", "\u63a2\u82b1", "\u81ea\u62cd\u6d41\u51fa", "OnlyFans", "\u65e5\u672c", "\u9ebb\u8c46\u50b3\u5a92"];

// \uac80\uc0c9 \uc815\ub82c(sort \ud30c\ub77c\ubbf8\ud130). \ube48 \uac12\uc740 \uad00\ub828\ub3c4\ub77c\uc11c "relevance" \ub85c \ub450\uace0 URL \uc5d0\uc11c\ub294 \ube80\ub2e4.
const SORTS = [
    ["relevance", "\uad00\ub828\ub3c4"],
    ["createdAt:desc", "\ucd5c\uc2e0 \ubc1c\ud589"],
    ["viewCount:desc", "\ucd5c\ub2e4 \uc7ac\uc0dd"],
    ["likeCount:desc", "\ucd5c\ub2e4 \uc88b\uc544\uc694"]
];

// \uac80\uc0c9 \uacb0\uacfc \uc885\ub958(tab \ud30c\ub77c\ubbf8\ud130). video \ub294 \uae30\ubcf8\uac12\uc774\ub77c URL \uc5d0\uc11c \ube80\ub2e4.
const KINDS = [
    ["video", "\uc601\uc0c1"],
    ["series", "\u5287\u96c6"]
];

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();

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

// \ud45c\uc9c0\ucc98\ub7fc \uc2e4\ud328\ud574\ub3c4 \ub418\ub294 \uc774\ubbf8\uc9c0: \uc798\ubabb\ub41c \uc8fc\uc18c\ub294 \ube48 \ubb38\uc790\uc5f4\ub85c.
function resolveImage(raw, base) {
    const v = String(raw || "").trim();
    if (!v) return "";
    try { return absoluteUrl(v, base); } catch (e) { return ""; }
}

// \uc8fc\uc18c\uc5d0\uc11c \uc791\ud488 \uacbd\ub85c\ub9cc \ubf51\ub294\ub2e4. \uc0c1\ub300 \uacbd\ub85c(/v/<id>, /s/<id>)\ub85c \ub3cc\ub824\uc918\uc57c
// \uc0ac\uc6a9\uc790\uac00 \uc0ac\uc774\ud2b8 \uc8fc\uc18c \uc124\uc815\uc744 \ubc14\uafe8\uc744 \ub54c\ub3c4 \uac19\uc740 \uacbd\ub85c\ub85c \uc694\uccad\ud55c\ub2e4.
function videoId(href) {
    const m = /^(?:https?:\/\/[^\/]+)?\/v\/([0-9A-Za-z_-]+)(?:[\/?#]|$)/i.exec(String(href || "").trim());
    return m ? m[1] : "";
}
function seriesId(href) {
    const m = /^(?:https?:\/\/[^\/]+)?\/s\/([0-9A-Za-z_-]+)(?:[\/?#]|$)/i.exec(String(href || "").trim());
    return m ? m[1] : "";
}

function buildUrl(path, params) {
    const q = [];
    for (const k of Object.keys(params)) {
        const v = params[k];
        if (v === undefined || v === null || v === "") continue;
        q.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(v)));
    }
    return q.length ? path + "?" + q.join("&") : path;
}

// ---------------------------------------------------------------- TSR \ud398\uc774\ub85c\ub4dc
// rou.video \ub294 TanStack Start SSR \ud398\uc774\uc9c0\ub85c, \ub370\uc774\ud130\uac00
//   <script data-tsr-stream-part>$_TSR.router=($R=>$R[0]={...manifest,matches:[...]})($R["tsr"])</script>
// \uc548\uc5d0 JS \uac1d\uccb4 \ub9ac\ud130\ub7f4\ub85c \uc9c1\ub82c\ud654\ub418\uc5b4 \uc788\ub2e4. eval \ub85c \uc0ac\uc774\ud2b8 \ucf54\ub4dc\ub97c \uc2e4\ud589\ud558\uc9c0 \uc54a\ub3c4\ub85d,
// \uc774 \ub9ac\ud130\ub7f4\uc5d0 \uc2e4\uc81c\ub85c \uc4f0\uc774\ub294 \ubb38\ubc95(\uac1d\uccb4\u00b7\ubc30\uc5f4\u00b7\ubb38\uc790\uc5f4\u00b7\uc22b\uc790\u00b7!0/!1\u00b7$R[n] \ucc38\uc870\uc640 \ub300\uc785)\ub9cc \uc77d\ub294 \uc791\uc740 \ud30c\uc11c\ub97c \ub454\ub2e4.
function parseTsrRouter(src) {
    const R = [];
    const n = src.length;
    let i = src.indexOf("$R[0]=");
    if (i < 0) throw new Error("tsr root missing");
    function fail() { throw new Error("tsr parse error"); }
    function skipSpace() {
        while (i < n) {
            const c = src.charCodeAt(i);
            if (c === 32 || c === 9 || c === 10 || c === 13) i++; else break;
        }
    }
    function readString() {
        i++; // \uc5ec\ub294 \ub530\uc634\ud45c
        let out = "";
        while (i < n) {
            const c = src.charCodeAt(i);
            if (c === 92) { // \uc5ed\uc2ac\ub798\uc2dc \uc774\uc2a4\ucf00\uc774\ud504
                const e = src.charAt(i + 1);
                i += 2;
                if (e === "\"") out += "\"";
                else if (e === "\\") out += "\\";
                else if (e === "/") out += "/";
                else if (e === "n") out += "\n";
                else if (e === "r") out += "\r";
                else if (e === "t") out += "\t";
                else if (e === "b") out += "\b";
                else if (e === "f") out += "\f";
                else if (e === "u" || e === "x") {
                    const len = e === "u" ? 4 : 2;
                    const hex = src.substr(i, len);
                    i += len;
                    const code = parseInt(hex, 16);
                    if (!isFinite(code)) fail();
                    out += String.fromCharCode(code);
                } else out += e;
            } else if (c === 34) { // \ub2eb\ub294 \ub530\uc634\ud45c
                i++;
                return out;
            } else {
                out += src.charAt(i);
                i++;
            }
        }
        fail();
    }
    function readNumber() {
        const m = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(src.substr(i, 40));
        if (!m) fail();
        i += m[0].length;
        return Number(m[0]);
    }
    function readIdent() {
        const m = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(src.substr(i, 64));
        if (!m) return null;
        i += m[0].length;
        return m[0];
    }
    function readKey() {
        skipSpace();
        const ch = src.charAt(i);
        if (ch === "\"") return readString();
        if (ch >= "0" && ch <= "9") return String(readNumber());
        const id = readIdent();
        if (id === null) fail();
        return id;
    }
    function readValue() {
        skipSpace();
        const ch = src.charAt(i);
        if (ch === "{") return readObject();
        if (ch === "[") return readArray();
        if (ch === "\"") return readString();
        if (ch === "-" || (ch >= "0" && ch <= "9")) return readNumber();
        if (ch === "!") { // !0 \u2192 true, !1 \u2192 false
            const c = src.charAt(i + 1);
            if (c !== "0" && c !== "1") fail();
            i += 2;
            return c === "0";
        }
        if (ch === "$") { // $R[n]=\uac12 (\ubc30\uc5f4 tsr \uc5d0 \ub300\uc785) \ub610\ub294 $R[n] \ucc38\uc870
            const m = /^\$R\[(\d+)\]/.exec(src.substr(i, 24));
            if (!m) fail();
            i += m[0].length;
            const idx = Number(m[1]);
            skipSpace();
            if (src.charAt(i) === "=") {
                i++;
                const v = readValue();
                R[idx] = v;
                return v;
            }
            if (!(idx in R)) fail();
            return R[idx];
        }
        if (/[A-Za-z]/.test(ch)) {
            const id = readIdent();
            if (id === "true") return true;
            if (id === "false") return false;
            if (id === "null") return null;
            if (id === "undefined") return undefined;
            fail();
        }
        fail();
    }
    function readObject() {
        const obj = {};
        i++; // {
        skipSpace();
        if (src.charAt(i) === "}") { i++; return obj; }
        while (i < n) {
            const key = readKey();
            skipSpace();
            if (src.charAt(i) !== ":") fail();
            i++;
            const val = readValue();
            if (key !== "__proto__") obj[key] = val;
            skipSpace();
            const c = src.charAt(i);
            if (c === ",") {
                i++;
                skipSpace();
                if (src.charAt(i) === "}") { i++; return obj; }
                continue;
            }
            if (c === "}") { i++; return obj; }
            fail();
        }
        fail();
    }
    function readArray() {
        const arr = [];
        i++; // [
        skipSpace();
        if (src.charAt(i) === "]") { i++; return arr; }
        while (i < n) {
            arr.push(readValue());
            skipSpace();
            const c = src.charAt(i);
            if (c === ",") {
                i++;
                skipSpace();
                if (src.charAt(i) === "]") { i++; return arr; }
                continue;
            }
            if (c === "]") { i++; return arr; }
            fail();
        }
        fail();
    }
    readValue(); // $R[0]={...} \ub97c \uc77d\uc5b4 R[0] \uc5d0 \ub123\ub294\ub2e4
    if (!R[0]) fail();
    return R[0];
}

// HTML \uc5d0\uc11c router \uc2a4\ud2b8\ub9bc \uc2a4\ud06c\ub9bd\ud2b8\ub97c \ucc3e\uc544 root.matches \uc911 \ud398\uc774\uc9c0 \ub85c\ub354 \ub370\uc774\ud130(l)\ub97c \uaebc\ub0b8\ub2e4.
function pageData(html) {
    const text = String(html || "");
    const re = /<script[^>]*data-tsr-stream-part[^>]*>([\s\S]*?)<\/script>/g;
    let m, part = "";
    while ((m = re.exec(text)) !== null) {
        if (m[1].indexOf("$_TSR.router=") >= 0) { part = m[1]; break; }
    }
    if (!part) return null;
    const a = part.indexOf("$_TSR.router=");
    const b = part.indexOf("($R[\"tsr\"])", a);
    if (b < 0) return null;
    const src = part.slice(a + "$_TSR.router=".length, b);
    let root = null;
    try { root = parseTsrRouter(src); } catch (e) { return null; }
    const matches = root && root.matches;
    if (!Array.isArray(matches)) return null;
    let data = null;
    for (const match of matches) {
        if (!match || match.i === "__root__#") continue;
        if (match.l && typeof match.l === "object" && !Array.isArray(match.l)) data = match.l;
    }
    return data;
}

// \uc0c1\uc138 \ud398\uc774\uc9c0\uc758 ev \ub294 \uc0ac\uc774\ud2b8 \ud50c\ub808\uc774\uc5b4\uac00
//   atob(d).split("").map(c => String.fromCharCode(c.charCodeAt(0) - k)).join("") \u2192 JSON.parse
// \ub85c \ud47c\ub2e4. QuickJS \uc5d0\ub294 atob \uc774 \uc5c6\uc5b4 base64 \ud574\ub3c5\uc744 \uc9c1\uc811 \ud55c\ub2e4.
function base64Decode(s) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const text = String(s || "").replace(/[^A-Za-z0-9+/=]/g, "");
    let out = "";
    let buffer = 0, bits = 0;
    for (let i = 0; i < text.length; i++) {
        const c = text.charAt(i);
        if (c === "=") break;
        const v = chars.indexOf(c);
        if (v < 0) continue;
        buffer = (buffer << 6) | v;
        bits += 6;
        if (bits >= 8) {
            bits -= 8;
            out += String.fromCharCode((buffer >> bits) & 0xff);
            buffer &= (1 << bits) - 1;
        }
    }
    return out;
}

function decodeEv(ev) {
    if (!ev || typeof ev.d !== "string" || typeof ev.k !== "number" || !isFinite(ev.k)) return null;
    const raw = base64Decode(ev.d);
    if (!raw) return null;
    let out = "";
    for (let i = 0; i < raw.length; i++) {
        out += String.fromCharCode((raw.charCodeAt(i) - ev.k) & 0xff);
    }
    return JSON.parse(out);
}

function headerValue(headers, name) {
    if (!headers) return "";
    const want = String(name).toLowerCase();
    for (const k of Object.keys(headers)) {
        if (String(k).toLowerCase() !== want) continue;
        const v = headers[k];
        if (Array.isArray(v)) return String(v[0] || "");
        return String(v === undefined || v === null ? "" : v);
    }
    return "";
}

function isoToMs(value) {
    const raw = clean(value);
    if (!raw) return null;
    const t = Date.parse(raw);
    return isFinite(t) ? String(t) : null;
}

function formatCount(value) {
    const n = Number(value);
    if (!isFinite(n) || n < 0) return "";
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// \ucd08 \ub2e8\uc704 \uc7ac\uc0dd \uc2dc\uac04 \u2192 "13:31" / "1:02:03"
function formatDuration(value) {
    const n = Number(value);
    if (!isFinite(n) || n <= 0) return "";
    const total = Math.round(n);
    const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
    const ss = String(s).padStart(2, "0");
    if (h > 0) return h + ":" + String(m).padStart(2, "0") + ":" + ss;
    return m + ":" + ss;
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }

    // \ucd08 \ub2e8\uc704. \uc9c0\uc815\ud558\uc9c0 \uc54a\uc73c\uba74 \uc751\ub2f5\uc774 \uba48\ucdc4\uc744 \ub54c \uc571\uc758 \ud638\ucd9c \uc81c\ud55c 40\ucd08\ub97c \ub2e4 \uc368 \ubc84\ub9b0\ub2e4.
    get client() { return this._client || (this._client = new Client({ timeout: 15 })); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    get baseUrl() {
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://rou.video \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.");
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
                summary: "\ube44\uc6cc \ub450\uba74 \uae30\ubcf8 \uc8fc\uc18c(https://rou.video)\ub97c \uc501\ub2c8\ub2e4",
                value: "", dialogTitle: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                dialogMessage: "\uc608: https://rou.video"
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

    // \ud398\uc774\uc9c0 HTML \uc744 \ubc1b\uc544 SSR \ud398\uc774\ub85c\ub4dc\uc758 \ub85c\ub354 \ub370\uc774\ud130\ub97c \ub3cc\ub824\uc900\ub2e4.
    async page(path) {
        const html = await this.fetch(path);
        const data = pageData(html);
        if (!data) throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
        return data;
    }

    videoCard(v) {
        if (!v || !v.id || !clean(v.name)) return null;
        return {
            name: clean(v.name),
            link: "/v/" + String(v.id),
            imageUrl: resolveImage(v.coverImageUrl, this.baseUrl + "/")
        };
    }

    seriesCard(s) {
        if (!s || !s.id || !clean(s.name)) return null;
        return {
            name: clean(s.name),
            link: "/s/" + String(s.id),
            imageUrl: resolveImage(s.coverImageUrl, this.baseUrl + "/")
        };
    }

    // \ubaa9\ub85d \ud398\uc774\ub85c\ub4dc \u2192 \uce74\ub4dc \ubaa9\ub85d.
    //   \uc601\uc0c1 \ubaa9\ub85d: { videos:[...], pageNum, totalPage }
    //   \uac80\uc0c9(\uc601\uc0c1): { videos, seriesList, pageNum, totalPage }
    //  \u5287\u96c6 \ubaa9\ub85d: { list:[...], pageNum, totalPage }
    //   \uac80\uc0c9(\u5287\u96c6): { seriesList, pageNum, totalPage }
    listing(data, kind) {
        let items;
        if (kind === "series") items = Array.isArray(data.seriesList) ? data.seriesList : (Array.isArray(data.list) ? data.list : null);
        else items = Array.isArray(data.videos) ? data.videos : (Array.isArray(data.list) ? data.list : null);
        if (!items) throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
        const list = [], seen = new Set();
        for (const raw of items) {
            const card = kind === "series" ? this.seriesCard(raw) : this.videoCard(raw);
            if (!card || seen.has(card.link)) continue;
            seen.add(card.link);
            list.push(card);
        }
        const pageNum = Number(data.pageNum), totalPage = Number(data.totalPage);
        const hasNextPage = list.length > 0 && isFinite(pageNum) && isFinite(totalPage) && pageNum < totalPage;
        return { list, hasNextPage };
    }

    sectionRequest(section, page) {
        const key = section || "all_latest";
        const p = page > 1 ? page : "";
        if (key === "all_latest") return buildUrl("/v", { page: p });
        if (key === "all_popular") return buildUrl("/v", { order: "viewCount", page: p });
        if (key === "all_liked") return buildUrl("/v", { order: "likeCount", page: p });
        if (key === "series_updated") return buildUrl("/series", { page: p });
        if (key === "series_hot") return buildUrl("/series", { s: "hot", page: p });
        if (key === "series_likes") return buildUrl("/series", { s: "likes", page: p });
        if (key.indexOf("tag:") === 0) {
            const tag = key.slice(4);
            if (TAGS.indexOf(tag) >= 0) return buildUrl("/t/" + encodeURIComponent(tag), { page: p });
        }
        throw new Error("\uc54c \uc218 \uc5c6\ub294 \ubd84\ub958\uc785\ub2c8\ub2e4.");
    }

    searchRequest(q, page, opts) {
        const params = { q: q };
        if (opts.sort && opts.sort !== "relevance") params.sort = opts.sort;
        if (opts.tag) params.t = opts.tag;
        if (opts.kind === "series") params.tab = "series";
        if (page > 1) params.page = page;
        return buildUrl("/search", params);
    }

    // \uc778\uae30: \uc804\uccb4 \uc601\uc0c1(\u8996\u983b\u5eab)\uc744 \uc7ac\uc0dd\uc218\uc21c\uc73c\ub85c \ubcf8\ub2e4.
    async getPopular(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const data = await this.page(this.sectionRequest("all_popular", page));
        return this.listing(data, "video");
    }

    // \ucd5c\uc2e0: \uc804\uccb4 \uc601\uc0c1(\u8996\u983b\u5eab) \ucd5c\uc2e0 \ubc1c\ud589\uc21c.
    async getLatestUpdates(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const data = await this.page(this.sectionRequest("all_latest", page));
        return this.listing(data, "video");
    }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        const q = String(query || "").trim().slice(0, 100);
        const chosen = {};
        for (const f of (filters || [])) {
            if (!f || typeof f.type !== "string") continue;
            const opt = Array.isArray(f.values) ? f.values[f.state] : null;
            chosen[f.type] = (opt && typeof opt === "object" && opt.value !== undefined) ? String(opt.value) : "";
        }
        if (q) {
            const sort = SORTS.some(s => s[0] === chosen.sort) ? chosen.sort : "relevance";
            const tag = SEARCH_TAGS.indexOf(chosen.tag) >= 0 ? chosen.tag : "";
            const kind = chosen.kind === "series" ? "series" : "video";
            const data = await this.page(this.searchRequest(q, page, { sort, tag, kind }));
            return this.listing(data, kind);
        }
        const section = chosen.section || "all_latest";
        const path = this.sectionRequest(section, page);
        const kind = section.indexOf("series_") === 0 ? "series" : "video";
        const data = await this.page(path);
        return this.listing(data, kind);
    }

    getFilterList() {
        return [
            { type_name: "HeaderFilter", name: "\uac80\uc0c9\uc5b4\ub97c \uc785\ub825\ud558\uba74 '\ub458\ub7ec\ubcf4\uae30'\ub294 \ubb34\uc2dc\ub418\uace0, '\ud0dc\uadf8'\u00b7'\uc815\ub82c'\u00b7'\uc885\ub958'\ub9cc \uc801\uc6a9\ub429\ub2c8\ub2e4." },
            {
                type_name: "SelectFilter", type: "section", name: "\ub458\ub7ec\ubcf4\uae30 (\uac80\uc0c9\uc5b4 \uc5c6\uc744 \ub54c)", state: 0,
                values: SECTIONS.map(s => ({ type_name: "SelectOption", name: s[1], value: s[0] }))
            },
            {
                type_name: "SelectFilter", type: "tag", name: "\ud0dc\uadf8 (\uac80\uc0c9 \uc2dc)", state: 0,
                values: [["all", "\uc804\uccb4 \ud0dc\uadf8"]].concat(SEARCH_TAGS.map(t => [t, t]))
                    .map(t => ({ type_name: "SelectOption", name: t[1], value: t[0] }))
            },
            {
                type_name: "SelectFilter", type: "sort", name: "\uc815\ub82c (\uac80\uc0c9 \uc2dc)", state: 0,
                values: SORTS.map(s => ({ type_name: "SelectOption", name: s[1], value: s[0] }))
            },
            {
                type_name: "SelectFilter", type: "kind", name: "\uc885\ub958 (\uac80\uc0c9 \uc2dc)", state: 0,
                values: KINDS.map(k => ({ type_name: "SelectOption", name: k[1], value: k[0] }))
            }
        ];
    }

    async getDetail(url) {
        const sId = seriesId(url);
        if (sId) {
            const sdata = await this.page("/s/" + sId);
            const series = sdata && sdata.series;
            if (!series || !series.id) throw new Error("\u5287\u96c6 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
            const episodes = Array.isArray(sdata.episodes) ? sdata.episodes : [];
            return this.buildSeriesDetail(series, episodes);
        }
        const vId = videoId(url);
        if (!vId) throw new Error("\uc798\ubabb\ub41c \uc791\ud488 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const data = await this.page("/v/" + vId);
        const video = data.video;
        if (!video || !video.id) throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const episodes = Array.isArray(data.episodes) ? data.episodes : [];
        let series = data.series && data.series.id ? data.series : null;
        if (video.seriesId) {
            // \ud68c\ucc28\uac00 \uc788\ub294 \uc791\ud488\uc740 \uc2dc\ub9ac\uc988 \ud558\ub098\ub85c \ubb36\uc5b4 \ubcf4\uc5ec \uc900\ub2e4. \uc2dc\ub9ac\uc988 \uc0c1\uc138(/s/<id>)\uc5d0\ub294
            // \uc124\uba85\u00b7\ud68c\ucc28 \ubaa9\ub85d\uc774 \ub2e4 \uc788\uc73c\ubbc0\ub85c \ud55c \ubc88 \ubc1b\uc544\uc640\uc11c \uadf8\uac83\uc73c\ub85c \ub9cc\ub4e0\ub2e4(\uc0c1\uc138 \ud398\uc774\ub85c\ub4dc\uc758
            // series \uc5d0\ub294 \uc124\uba85\uc774 \ube60\uc838 \uc788\ub2e4). \uc2e4\ud328\ud558\uba74 \uc544\ub798\uc758 \uc0c1\uc138 \ud398\uc774\ub85c\ub4dc\ub85c \ub300\uc2e0\ud55c\ub2e4.
            try {
                const sdata = await this.page("/s/" + video.seriesId);
                if (sdata && sdata.series && sdata.series.id) {
                    const sEps = Array.isArray(sdata.episodes) ? sdata.episodes : [];
                    if (sEps.length) return this.buildSeriesDetail(sdata.series, sEps);
                }
            } catch (e) { /* \uc2dc\ub9ac\uc988 \ud398\uc774\uc9c0\ub97c \ubabb \ubc1b\uc73c\uba74 \uc0c1\uc138 \ud398\uc774\ub85c\ub4dc\ub85c \ub9cc\ub4e0\ub2e4 */ }
        }
        if (episodes.length && video.seriesId) {
            if (!series) {
                series = {
                    id: video.seriesId, name: video.name, status: "", coverImageUrl: video.coverImageUrl,
                    tags: video.tags, description: video.description, epLabel: "", totalEpisodes: episodes.length
                };
            }
            return this.buildSeriesDetail(series, episodes);
        }
        return this.buildVideoDetail(video);
    }

    buildSeriesDetail(series, episodes) {
        const name = clean(series.name) || "\uc81c\ubaa9 \uc5c6\uc74c";
        const tags = Array.isArray(series.tags) ? series.tags.map(clean).filter(Boolean) : [];
        const lines = [];
        if (clean(series.description)) lines.push(clean(series.description));
        if (clean(series.epLabel)) lines.push("\ud68c\ucc28: " + clean(series.epLabel));
        else if (series.totalEpisodes) lines.push("\ud68c\ucc28: " + series.totalEpisodes + "\ud654");
        if (tags.length) lines.push("\ud0dc\uadf8: " + tags.join(", "));
        if (series.viewCount !== undefined && series.viewCount !== null) lines.push("\uc870\ud68c\uc218: " + formatCount(series.viewCount));
        const chapters = [], seen = new Set();
        for (const ep of episodes) {
            if (!ep || !ep.id) continue;
            const epUrl = "/v/" + String(ep.id);
            if (seen.has(epUrl)) continue;
            seen.add(epUrl);
            let epName = clean(ep.name);
            if (!epName) epName = ep.episode !== undefined && ep.episode !== null ? "\uc81c " + ep.episode + "\ud654" : "\uc5d0\ud53c\uc18c\ub4dc";
            if (!/\d/.test(epName) && ep.episode !== undefined && ep.episode !== null) epName = "\uc81c " + ep.episode + "\ud654 \u00b7 " + epName;
            chapters.push({ name: epName, url: epUrl, dateUpload: isoToMs(ep.createdAt), scanlator: null });
        }
        if (!chapters.length) throw new Error("\uc5d0\ud53c\uc18c\ub4dc \ubaa9\ub85d\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
        return {
            name,
            link: "/s/" + String(series.id),
            imageUrl: resolveImage(series.coverImageUrl, this.baseUrl + "/"),
            description: lines.join("\n"),
            author: clean(series.publisher || ""),
            artist: "",
            genre: tags,
            status: clean(series.status) === "COMPLETED" ? 1 : 0,
            chapters
        };
    }

    buildVideoDetail(video) {
        const name = clean(video.name);
        if (!name) throw new Error("\uc791\ud488 \uc81c\ubaa9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const tags = Array.isArray(video.tags) ? video.tags.map(clean).filter(Boolean) : [];
        const lines = [];
        const desc = clean(video.description);
        if (desc && desc !== name) lines.push(desc);
        if (clean(video.vid)) lines.push("\ud488\ubc88: " + clean(video.vid));
        const duration = formatDuration(video.duration);
        if (duration) lines.push("\uc7ac\uc0dd \uc2dc\uac04: " + duration);
        if (clean(video.createdAt)) lines.push("\uac8c\uc2dc\uc77c: " + clean(video.createdAt).slice(0, 10));
        if (video.viewCount !== undefined && video.viewCount !== null) lines.push("\uc870\ud68c\uc218: " + formatCount(video.viewCount));
        if (tags.length) lines.push("\ud0dc\uadf8: " + tags.join(", "));
        const url = "/v/" + String(video.id);
        return {
            name,
            link: url,
            imageUrl: resolveImage(video.coverImageUrl, this.baseUrl + "/"),
            description: lines.join("\n"),
            author: clean(video.publisher || ""),
            artist: "",
            genre: tags,
            status: 1,
            chapters: [{ name: "\ubcf8\ud3b8", url, dateUpload: isoToMs(video.createdAt), scanlator: null }]
        };
    }

    // \uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d.
    // \uc0c1\uc138 \ud398\uc774\uc9c0\uc758 ev \ub97c \ud480\uba74 videoUrl("/api/hls/<id>")\uc774 \ub098\uc628\ub2e4. \uc774 \uc8fc\uc18c\ub294 302 \ub85c
    //   https://<cdn>/hls/<id>/<id>-<\ud654\uc9c8>/index.png?v=6&exp=<\ub9cc\ub8cc>&auth=<\uc11c\uba85>
    // \ub85c \ubcf4\ub0b8\ub2e4. \uc11c\uba85 \ud1a0\ud070\uc740 \uc57d 21\uc2dc\uac04\uc9dc\ub9ac \uc784\uc2dc\uac12\uc774\ub77c \uc7ac\uc0dd\ud560 \ub54c\ub9c8\ub2e4 \uc0c8\ub85c \ubc1b\uc544\uc57c \ud55c\ub2e4.
    //
    // \uc8fc\uc758: \uadf8 index.png \ub294 PNG \ud30c\uc77c \uc548 roUd \uccad\ud06c\uc5d0 deflate \uc555\ucd95\ub41c #EXTM3U \uc7ac\uc0dd \ubaa9\ub85d\uc774\uace0,
    // \uc138\uadf8\uba3c\ud2b8(C-000.png)\ub3c4 PNG \uc548 roUd \uccad\ud06c\uc5d0 MPEG-TS \uc6d0\ubcf8\uc744 \ub123\uc740 \ub798\ud551\uc774\ub2e4(\uc554\ud638\ud654 \ud0a4 \uc5c6\uc74c).
    // \uc0ac\uc774\ud2b8 \uc790\uccb4 \ud50c\ub808\uc774\uc5b4(Shaka)\uac00 \uc751\ub2f5 \ud544\ud130\ub85c PNG \ub97c \ud480\uc5b4 \uc7ac\uc0dd\ud558\ubbc0\ub85c, \uc774 \uc8fc\uc18c\uc640 \ud5e4\ub354\ub97c
    // \uadf8\ub300\ub85c \ub3cc\ub824\uc8fc\ub418 Mangayomi \uc571\uc758 HLS \ud504\ub85d\uc2dc/\ud50c\ub808\uc774\uc5b4\ub294 \uc774 \ub798\ud551\uc744 \ud480\uc9c0 \ubabb\ud55c\ub2e4.
    async getVideoList(url) {
        const id = videoId(url);
        if (!id) throw new Error("\uc798\ubabb\ub41c \uc601\uc0c1 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const path = "/v/" + id;
        const pageUrl = absoluteUrl(path, this.baseUrl + "/");
        // \uc7ac\uc0dd \ubaa9\ub85d\u00b7\uc138\uadf8\uba3c\ud2b8(CDN)\uc6a9 \ud5e4\ub354. \ubb38\uc11c \uc774\ub3d9\uc6a9 Sec-Fetch-* \ub294 \ub123\uc9c0 \uc54a\ub294\ub2e4.
        const headers = { "User-Agent": USER_AGENT, Referer: pageUrl };
        const apiHeaders = {
            "User-Agent": USER_AGENT,
            "Referer": pageUrl,
            "Accept": "*/*",
            "Accept-Language": ACCEPT_LANGUAGE,
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-origin"
        };
        const data = await this.page(path);
        const video = data.video;
        if (!video || !video.id) throw new Error("\uc601\uc0c1 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");

        let streamPath = "";
        if (data.ev) {
            let ev = null;
            try { ev = decodeEv(data.ev); } catch (e) { ev = null; }
            if (!ev) throw new Error("\uc601\uc0c1 \uc8fc\uc18c\ub97c \ud574\uc11d\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
            if (typeof ev.videoUrl === "string") streamPath = ev.videoUrl.trim();
        }
        if (!streamPath) throw new Error("\uc601\uc0c1 \uc8fc\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
        // \uc0ac\uc774\ud2b8\uac00 \uc900 videoUrl \uc740 \uc0ac\uc774\ud2b8 \uae30\uc900 \uc0c1\ub300 \uacbd\ub85c(/api/hls/<id>)\ub2e4. \ub2e4\ub978 \ud638\uc2a4\ud2b8 \uc8fc\uc18c\ub294 \ubc1b\uc9c0 \uc54a\ub294\ub2e4.
        if (streamPath.charAt(0) !== "/" || streamPath.charAt(1) === "/")
            throw new Error("\uc601\uc0c1 \uc8fc\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
        const apiUrl = absoluteUrl(streamPath, this.baseUrl + "/");

        // 302 \uc758 Location \uc744 \ub370\uc774\ud130\ub85c \uc77d\uc73c\ub824\uace0 \ub9ac\ub2e4\uc774\ub809\ud2b8\ub97c \ub048\ub2e4.
        const probe = new Client({ timeout: 15, followRedirects: false });
        const res = await probe.get(apiUrl, apiHeaders);
        let streamUrl = "";
        if (res.statusCode >= 300 && res.statusCode < 400) {
            const loc = headerValue(res.headers, "location");
            if (!loc) throw new Error("\uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d \uc8fc\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + res.statusCode + ").");
            const abs = absoluteUrl(loc, apiUrl);
            if (!/^https:\/\//i.test(abs)) throw new Error("\uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d \uc8fc\uc18c\uac00 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.");
            streamUrl = abs;
        } else if (res.statusCode >= 200 && res.statusCode < 300) {
            streamUrl = apiUrl;
        } else {
            throw new Error("\uc601\uc0c1 \uc7ac\uc0dd \ubaa9\ub85d\uc744 \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + res.statusCode + ").");
        }

        // \ud654\uc9c8: \uc7ac\uc0dd \ubaa9\ub85d \uacbd\ub85c\uc758 "-<\ub192\uc774>/index.*" \uc5d0\uc11c \uc77d\ub294\ub2e4(\uc608: 1080).
        let quality = "\uc790\ub3d9 (HLS\u00b7PNG \ub798\ud551)";
        const qm = /-(\d{2,4})\/index\.[A-Za-z0-9]+(?:[?#]|$)/.exec(streamUrl);
        if (qm) quality = qm[1] + "p (HLS\u00b7PNG \ub798\ud551)";

        return [{ url: streamUrl, originalUrl: streamUrl, quality, headers }];
    }
}
