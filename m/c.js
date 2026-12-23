const mangayomiSources = [{
    "id": 816914149,
    "name": "xChina \ud654\ubcf4",
    "lang": "ko",
    "baseUrl": "https://kr.xchina.co",
    "iconUrl": "https://example.invalid/xchina-photos/icon/xchina-photos.png",
    "version": "0.1.2",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "\ud55c\uad6d\uc5b4\ud310 kr.xchina.co\uc758 \uc131\uc778(NSFW) \ud654\ubcf4(\uc0ac\uc9c4 \uac24\ub7ec\ub9ac) \ud655\uc7a5\uc785\ub2c8\ub2e4. \ud45c\uc9c0\u00b7\uc0ac\uc9c4\uc740 img.xchina.io \uc5d0\uc11c \ubd88\ub7ec\uc624\uba70 \uc774\ubbf8\uc9c0 Accept \ud5e4\ub354\uac00 \ud544\uc694\ud574 getHeaders\uc5d0 \ub123\uc5b4 \ub450\uc5c8\uc2b5\ub2c8\ub2e4. 0.1.2\uc5d0\uc11c \uc5f4\ub9b0 HTML\uc744 \uc7a0\uae50 \uba54\ubaa8\ub9ac\uc5d0 \uce90\uc2dc\ud574 \uc0c1\uc138\u21921\ucabd\uc744 \ub2e4\uc2dc \ubc1b\uc9c0 \uc54a\uace0, \ud654\ubcf4\uc758 \uc5ec\ub7ec \ucabd(2\ucabd~)\uc744 \uc77c\ubc18 \uc5f0\uacb0\uc5d0\uc11c\ub294 3\uac1c\uc529 \ubcd1\ub82c\ub85c, WebView \ubaa8\ub4dc\uc5d0\uc11c\ub294 \ud55c \ubc88\uc758 WebView \uc548\uc5d0\uc11c \ubcd1\ub82c\ub85c \ubbf8\ub9ac \ubc1b\uc544 \ucabd \ub118\uae40\uc774 \ube68\ub77c\uc84c\uc2b5\ub2c8\ub2e4. \ubaa9\ub85d\u00b7\uc0c1\uc138 \uc694\uccad\uc774 HTTP 403(Cloudflare \ubd07 \uac80\uc0ac)\uc73c\ub85c \ub9c9\ud788\uba74 \uc571\uc758 WebView\ub85c \ud55c \ubc88 \ub354 \ubd88\ub7ec\uc635\ub2c8\ub2e4. WebView\ub294 cf_clearance \ucfe0\ud0a4\ub97c \uc800\uc7a5\ud558\uc9c0 \uc54a\uc73c\ubbc0\ub85c 403\uc774 \uacc4\uc18d\ub418\uba74 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub098 VPN\uc744 \uc0ac\uc6a9\ud558\uc138\uc694. \ud654\ubcf4 2\ucabd \uc774\ud6c4\ub294 \ubc29\ubb38\uc790 \ucfe0\ud0a4(_xcs\u00b7xc_gate\u00b7xc_vp)\uac00 \ud544\uc694\ud558\uba70, \uc0ac\uc9c4\uc774 \uc548 \ubcf4\uc774\uba74 \uc571\uc758 \ub124\ud2b8\uc6cc\ud06c \uc124\uc815\uc744 \ud655\uc778\ud558\uc138\uc694. \uc0ac\uc9c4\uc740 \uc0ac\uc774\ud2b8\uac00 \uc8fc\ub294 600px \ubbf8\ub9ac\ubcf4\uae30 WebP \ud558\ub098\ubfd0\uc774\ub77c \ub354 \uc791\uc740 \ud654\uc9c8\uc740 \uc5c6\uc2b5\ub2c8\ub2e4."
}];

// \uc778\uc571 \ucf54\ub4dc \ud3b8\uc9d1\uae30\ub85c \ub9cc\ub4e0 \uc18c\uc2a4\ub294 index.json \uba54\ud0c0\ub370\uc774\ud130(baseUrl \ub4f1)\uac00 \ube44\uc5b4 \uc788\uc744 \uc218 \uc788\uc5b4,
// \uadf8\ub7f4 \ub54c \uc4f0\ub294 \uae30\ubcf8 \uc8fc\uc18c\ub294 \ud30c\uc77c \uc704 \ud5e4\ub354\uc758 baseUrl \ud558\ub098\ub9cc \ub454\ub2e4.
const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// Chrome/158 \uc740 2026-12 \uae30\uc900 \ud604\uc7ac \uba54\uc774\uc800 \ubc84\uc804. \uc0ac\uc774\ud2b8\ub294 \ubaa8\ubc14\uc77c Chrome UA \ub85c 200 \uc744 \uc900\ub2e4.
const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";

// img.xchina.io(\ud45c\uc9c0\u00b7\uc0ac\uc9c4 CDN)\ub294 Accept \ud5e4\ub354\uac00 \uc5c6\uc73c\uba74 Cloudflare 403("Sorry, you have been blocked")\uc744 \uc900\ub2e4.
// 2026-12-23 \ud655\uc778: Accept: image/... \ub97c \ubd99\uc774\uba74 600x0.webp \ub97c 206 image/webp \ub85c \ub3cc\ub824\uc900\ub2e4.
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";

// \ube0c\ub77c\uc6b0\uc800\uc758 \uc77c\ubc18 \ubb38\uc11c \uc774\ub3d9\uacfc \uac19\uc740 \ud5e4\ub354 \uc870\ud569(\uc2a4\ud0ac \u00a78.3). Cloudflare \ubd07 \uac80\uc0ac\ub294
// \ube0c\ub77c\uc6b0\uc800 UA \ub97c \uc8fc\uc7a5\ud558\uba74\uc11c Sec-CH-UA\u00b7Sec-Fetch \uacc4\uc5f4\uc774 \ube60\uc9c4 \uc694\uccad\uc744 \uac70\ubd80\ud560 \uc218 \uc788\ub2e4.
// \uc774 \ud5e4\ub354\ub294 \uc6b0\ub9ac\uac00 HTML \ubb38\uc11c\ub97c fetch() \ud560 \ub54c\ub9cc \uc4f0\uace0, \uc571\uc774 \ud45c\uc9c0\u00b7\uc0ac\uc9c4\uc6a9\uc73c\ub85c \uc4f0\ub294
// getHeaders() \uc5d0\ub294 \uc774\ubbf8\uc9c0 Accept \ub97c \uadf8\ub300\ub85c \ub454\ub2e4(\uc544\ub798 getHeaders \uc8fc\uc11d \ucc38\uace0).
const ACCEPT_LANGUAGE = "ko-KR,ko;q=0.9,zh-TW;q=0.8,en;q=0.7";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
const SEC_CH_UA = "\"Not_A Brand\";v=\"24\", \"Chromium\";v=\"158\", \"Google Chrome\";v=\"158\"";

// Cloudflare \ucc4c\ub9b0\uc9c0/\ucc28\ub2e8 \ud398\uc774\uc9c0 \uc9c0\ubb38(\uc2a4\ud0ac \u00a78.2). \uc2e4\uc81c \ud398\uc774\uc9c0\uc5d0\ub3c4 \ubd07 \uc2a4\ud06c\ub9bd\ud2b8\uac00 \ub4e4\uc5b4\uac00\ubbc0\ub85c
// /cdn-cgi/challenge-platform/ \uacbd\ub85c\ub294 \ubcf4\uc9c0 \uc54a\ub294\ub2e4.
const CHALLENGE_RE = /cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare/i;

// headless WebView(\uc2a4\ud0ac \u00a78.2)\ub85c \ud398\uc774\uc9c0\ub97c \ubc1b\ub294\ub2e4. \ucc4c\ub9b0\uc9c0\uac00 \uc0ac\ub77c\uc9c4 \ub4a4 WebView \uc548\uc5d0\uc11c
// \uac19\uc740 \uc8fc\uc18c\ub97c fetch \ud574 \uc11c\ubc84 \uc6d0\ubcf8 HTML \uc744 \ubc1b\uc544 \uc628\ub2e4(JS \uac00 \ubc14\uafb8\uae30 \uc804\uc758 \uc6d0\ubb38, \uac19\uc740 \ucfe0\ud0a4\u00b7\uc9c0\ubb38).
// onLoadStop \uc2dc\uc810\uc5d0 \ucc4c\ub9b0\uc9c0 \ud398\uc774\uc9c0\uac00 \uc544\uc9c1 \ub5a0 \uc788\uc73c\uba74 \ubc14\ub85c \ud3ec\uae30\ud558\uc9c0 \uc54a\uace0 200ms \uac04\uaca9\uc73c\ub85c
// \ubb3c\uc5b4\ubcf4\ub2e4\uac00(document.body \uc788\uace0 \ucc4c\ub9b0\uc9c0 \ud45c\uc2dc\uac00 \uc0ac\ub77c\uc9c0\uba74) \uace7\ubc14\ub85c fetch \ub85c \ub118\uc5b4\uac04\ub2e4.
const WEBVIEW_SCRIPT = "(function(){" +
    "function ready(){if(!document.body)return false;var t=document.title||\"\";" +
    "if(/sorry, you have been blocked|attention required/i.test(t))return true;" +
    "if(/just a moment|checking your browser|verifying you are human/i.test(t))return false;" +
    "if(document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return false;" +
    "return true;}" +
    "function send(){fetch(location.href,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text()})" +
    ".then(function(t){window.flutter_inappwebview.callHandler(\"setResponse\",t)})" +
    ".catch(function(){window.flutter_inappwebview.callHandler(\"setResponse\",document.documentElement.outerHTML)});}" +
    "var n=0;(function poll(){if(ready()||n>=60){send();return;}n++;setTimeout(poll,200);})();" +
    "})()";
// \ucd08. \ud55c \ud638\ucd9c \uc81c\ud55c 40\ucd08 \uc548\uc5d0\uc11c Client(15\ucd08) \ub2e4\uc74c\uc5d0 \ub4e4\uc5b4\uac00\ub3c4\ub85d \uc9e7\uac8c \uc7a1\ub294\ub2e4.
const WEBVIEW_TIMEOUT = 15;

// \uc9e7\uc740 HTML \uba54\ubaa8\ub9ac \uce90\uc2dc. \uc0c1\uc138(getDetail)\ub97c \uc5f4\uace0 \ubc14\ub85c 1\ucabd(getPageList)\uc744 \uc5f4 \ub54c\ucc98\ub7fc
// \uac19\uc740 \uc8fc\uc18c\ub97c \ub418\ud480\uc774\ud574 \ubc1b\uc9c0 \uc54a\uac8c \ud55c\ub2e4. \uc11c\ube44\uc2a4 \uc778\uc2a4\ud134\uc2a4\uac00 \uc720\uc9c0\ub418\ub294 \ub3d9\uc548\ub9cc \ub0a8\uace0 \ub2e4\uc2dc \ub9cc\ub4e4\uc5b4\uc9c0\uba74 \ube44\uc5b4 \uc788\ub2e4.
const HTML_CACHE_TTL = 120; // \ucd08
const HTML_CACHE_MAX = 8;   // \uc8fc\uc18c \uc218
// \ud654\ubcf4 \ucabd \ubaa9\ub85d \uce90\uc2dc. \uac19\uc740 \ud654\ubcf4\uc758 \ub2e4\ub978 \ucabd(2\ucabd~)\uc744 \ubbf8\ub9ac \ubc1b\uc544 \ub450\uace0 \uaebc\ub0b4 \uc4f4\ub2e4.
const GALLERY_TTL = 300;     // \ucd08
const GALLERY_MAX = 24;      // \ud55c \ubc88\uc5d0 \ubbf8\ub9ac \ubc1b\uc744 \uc218 \uc788\ub294 \ucd5c\ub300 \ucabd \uc218
const PREFETCH_CONCURRENCY = 3; // \ub3d9\uc2dc\uc5d0 \ubbf8\ub9ac \ubc1b\ub294 \ucabd \uc218
const PREFETCH_BUDGET = 12000;  // ms, \ucabd \ubbf8\ub9ac \ubc1b\uae30\uc5d0 \uc4f0\ub294 \uc804\uccb4 \uc2dc\uac04 \uc0c1\ud55c
const PREFETCH_TIMEOUT = 6;     // \ucd08, \ubbf8\ub9ac \ubc1b\uae30 \uc694\uccad \ud558\ub098\uc758 \uc0c1\ud55c(\ubcc4\ub3c4 Client)

// \ud654\ubcf4 \ubaa9\ub85d \ubd84\ub958. 2026-12-23 kr.xchina.co(/photos, /categories?type=photo) \ud655\uc778 \uae30\uc900.
// \uac12\uc740 [\ud544\ud130 \uac12, \ud45c\uc2dc \uc774\ub984, \ubaa9\ub85d \uae30\uc900 \uacbd\ub85c] \uc774\uace0, \ucabd \ubc88\ud638\ub294 \uacbd\ub85c \ub4a4\uc5d0 /N \uc73c\ub85c \ubd99\ub294\ub2e4
// (\uc608: /photos/new/2, /photo-series/6310ce9b90056/2, /photo-album/10/2).
const CATEGORIES = [
    ["latest", "\ucd5c\uc2e0 \ud654\ubcf4", "/photos/new"],
    ["album_10", "\uc568\ubc94 \u00b7 \uc6d0\ubcf8 \uc774\ubbf8\uc9c0 \ub2e4\uc6b4\ub85c\ub4dc \uc788\uc74c", "/photo-album/10"],
    ["album_11", "\uc568\ubc94 \u00b7 \ub3d9\uc601\uc0c1 \ud3ec\ud568", "/photo-album/11"],
    ["album_13", "\uc568\ubc94 \u00b7 \uc61b\ub0a0 \uae30\uc5b5", "/photo-album/13"],
    ["series_others", "\uc2a4\ud29c\ub514\uc624 \u00b7 \ub2e4\ub978 \uc0ac\uc9c4\ub4e4", "/photo-series/618e4909ea9b6"],
    ["series_cn", "\uc2a4\ud29c\ub514\uc624 \u00b7 \uc911\uad6d \uc2a4\ud29c\ub514\uc624", "/photo-series/665f65ec88e78"],
    ["series_xiuren", "\uc2a4\ud29c\ub514\uc624 \u00b7 Xiuren", "/photo-series/6660093348354"],
    ["series_tw", "\uc2a4\ud29c\ub514\uc624 \u00b7 \ub300\ub9cc \uc2a4\ud29c\ub514\uc624", "/photo-series/665f7c561767e"],
    ["series_etc", "\uc2a4\ud29c\ub514\uc624 \u00b7 \uae30\ud0c0", "/photo-series/665f66f97ec4d"],
    ["series_jp", "\uc2a4\ud29c\ub514\uc624 \u00b7 \uc77c\ubcf8 \uc2a4\ud29c\ub514\uc624", "/photo-series/665f65d784f88"],
    ["series_kr", "\uc2a4\ud29c\ub514\uc624 \u00b7 \ud55c\uad6d \uc2a4\ud29c\ub514\uc624", "/photo-series/665f6627c7295"],
    ["series_pans", "\uc2dc\ub9ac\uc988 \u00b7 PANS", "/photo-series/6310ce9b90056"],
    ["series_puremedia", "\uc2dc\ub9ac\uc988 \u00b7 Pure Media", "/photo-series/6224e755e21f4"],
    ["series_artgravia", "\uc2dc\ub9ac\uc988 \u00b7 ArtGravia", "/photo-series/60a4a953ca563"],
    ["series_jvid", "\uc2dc\ub9ac\uc988 \u00b7 JVID", "/photo-series/637b2029d2347"],
    ["series_litu", "\uc2dc\ub9ac\uc988 \u00b7 Litu1005", "/photo-series/5f1d784995865"],
    ["series_metcn", "\uc2dc\ub9ac\uc988 \u00b7 MetCN", "/photo-series/5f1dcdeaee582"],
    ["series_ai", "\uc2dc\ub9ac\uc988 \u00b7 AI \uc0ac\uc9c4", "/photo-series/6443d480eb757"],
    ["series_graphis", "\uc2dc\ub9ac\uc988 \u00b7 Graphis", "/photo-series/6450b47c9db0b"]
];

// \ud654\ubcf4 \ud0dc\uadf8(/photos/tag/<\uac12>). 2026-12-23 /categories?type=photo \uc758 "\ud654\ubcf4 \ud0dc\uadf8" \ubaa9\ub85d \uc21c\uc11c \uadf8\ub300\ub85c.
const TAGS = [
    ["pussy-visible", "\ubcf4\uc9c0 \ub178\ucd9c"],
    ["interaction", "\uc0c1\ud638\uc791\uc6a9"],
    ["sex", "\uc139\uc2a4"],
    ["exposure", "\ub178\ucd9c\ud50c\ub808\uc774"],
    ["stockings", "\uc2a4\ud0c0\ud0b9"],
    ["lingerie", "\ub780\uc81c\ub9ac"],
    ["props", "\uc18c\ud488"],
    ["shaved", "\ubb34\ubaa8"],
    ["bondage", "\ubcf8\ub514\uc9c0"],
    ["lesbian", "\ub808\uc988"],
    ["cosplay", "\ucf54\uc2a4\ud504\ub808"],
    ["maid", "\uba54\uc774\ub4dc"],
    ["jk", "\uad50\ubcf5"],
    ["ol", "\uc624\ud53c\uc2a4\ub8e9"],
    ["ancient", "\uace0\uc804\uc758\uc0c1"],
    ["nurse", "\uac04\ud638\uc0ac"],
    ["police", "\uacbd\ucc30\ubcf5"],
    ["bunny-girl", "\ubc14\ub2c8\uac78"],
    ["air-hostess", "\uc2b9\ubb34\uc6d0"],
    ["teacher", "\uc120\uc0dd\ub2d8"],
    ["one-piece-swimsuit", "\uc6d0\ud53c\uc2a4\uc218\uc601\ubcf5"],
    ["fishnet", "\ub9dd\uc0ac\uc2a4\ud0c0\ud0b9"],
    ["garter", "\uac00\ud130\ubca8\ud2b8"],
    ["pantyhose", "\ud32c\ud2f0\uc2a4\ud0c0\ud0b9"],
    ["white-stockings", "\ud654\uc774\ud2b8\uc2a4\ud0c0\ud0b9"],
    ["black-stockings", "\ube14\ub799\uc2a4\ud0c0\ud0b9"],
    ["color-stockings", "\uceec\ub7ec\uc2a4\ud0c0\ud0b9"],
    ["high-heels", "\ud558\uc774\ud790"],
    ["outdoor", "\uc57c\uc678"],
    ["bathroom", "\uc695\uc2e4"],
    ["car", "\ucc28\uc548"],
    ["classroom", "\uad50\uc2e4"],
    ["wedding-dress", "\uc6e8\ub529\ub4dc\ub808\uc2a4"],
    ["bikini", "\ube44\ud0a4\ub2c8"],
    ["cheongsam", "\uce58\ud30c\uc624"],
    ["spreading", "\ubcf4\uc9c0 \ubc8c\ub9ac\uae30"],
    ["peeing", "\uc18c\ubcc0"]
];

// \uc0ac\uc774\ud2b8\uac00 \uccab \ubc29\ubb38\uc790 \uc138\uc158\uc5d0 \ub0b4\ub824 \uc8fc\ub294 \ucfe0\ud0a4\ub4e4. \ud654\ubcf4 N\ucabd(/photo/<id>/N)\uc740 \uc774 \ucfe0\ud0a4\ub4e4\uc774 \uc5c6\uc73c\uba74
// 302 \ub85c ?go=\u2026 \uc548\ub0b4 \ud398\uc774\uc9c0(1\ucabd \ub0b4\uc6a9)\ub97c \uc8fc\uae30 \ub54c\ubb38\uc5d0, \ubc1b\uc740 \uac12\uc744 \uac1c\uc778 \uc800\uc7a5\uc18c\uc5d0 \uae30\uc5b5\ud574 \ub450\uace0 \ub2e4\uc2dc \ubcf4\ub0b8\ub2e4.
// 2026-12-23 17:51 KST \ud655\uc778: _xcs \ub9cc\uc73c\ub85c\ub294 2\ucabd\uc774 302 \uc774\uace0 xc_vp \uae4c\uc9c0 \ud568\uaed8 \ubcf4\ub0b4\uc57c 200 \uc774 \ub41c\ub2e4.
// \uac12\uc774 \uc751\ub2f5\ub9c8\ub2e4 \ubc14\ub00c\ubbc0\ub85c Set-Cookie \uac00 \uc62c \ub54c\ub9c8\ub2e4 \uac31\uc2e0\ud55c\ub2e4. \uc0ac\uc774\ud2b8 \ucfe0\ud0a4 3\uac1c\ub9cc \ub2e4\ub8ec\ub2e4.
const XCS_KEY = "xcs";
const COOKIE_NAMES = ["_xcs", "xc_gate", "xc_vp"];
function cookiePrefKey(name) { return name === "_xcs" ? XCS_KEY : name; }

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

// \ud654\ubcf4 \uc8fc\uc18c(/photo/<id> \ub610\ub294 /photo/<id>/<\ucabd>)\uc5d0\uc11c \ud654\ubcf4 id \ub9cc \ubf51\ub294\ub2e4.
// \uc0c1\ub300 \uacbd\ub85c(/photo/<id>)\ub85c \ub3cc\ub824\uc918\uc57c \uc0ac\uc6a9\uc790\uac00 \uc0ac\uc774\ud2b8 \uc8fc\uc18c \uc124\uc815\uc744 \ubc14\uafe8\uc744 \ub54c\ub3c4 \uac19\uc740 \uacbd\ub85c\ub85c \uc694\uccad\ud55c\ub2e4.
function photoId(href) {
    const v = String(href || "").trim();
    const m = /(?:^|\/)photo\/([0-9a-zA-Z_-]+)(?:[\/?#]|$)/.exec(v);
    if (!m) return "";
    return m[1];
}

function photoPath(href) {
    const id = photoId(href);
    return id ? "/photo/" + id : "";
}

// \ud654\ubcf4 \uc8fc\uc18c\uc758 \ucabd \ubc88\ud638(\uc5c6\uc73c\uba74 1\ucabd).
function photoPage(href) {
    const v = String(href || "").trim();
    const m = /\/photo\/[0-9a-zA-Z_-]+\/(\d+)(?:[\/?#]|$)/.exec(v);
    return m ? Number(m[1]) : 1;
}

// \ud45c\uc9c0\ucc98\ub7fc \uc2e4\ud328\ud574\ub3c4 \ub418\ub294 \uc774\ubbf8\uc9c0: \uc798\ubabb\ub41c \uc8fc\uc18c\ub294 \ube48 \ubb38\uc790\uc5f4\ub85c.
function resolveImage(raw, base) {
    const v = String(raw || "").trim();
    if (!v) return "";
    try { return absoluteUrl(v, base); } catch (e) { return ""; }
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }

    // \ucd08 \ub2e8\uc704. \uc9c0\uc815\ud558\uc9c0 \uc54a\uc73c\uba74 \uc751\ub2f5\uc774 \uba48\ucdc4\uc744 \ub54c \uc571\uc758 \ud638\ucd9c \uc81c\ud55c 40\ucd08\ub97c \ub2e4 \uc368 \ubc84\ub9b0\ub2e4.
    get client() { return this._client || (this._client = new Client({ timeout: 15 })); }

    // \ucabd \ubbf8\ub9ac \ubc1b\uae30 \uc804\uc6a9 \uc9e7\uc740 \ud0c0\uc784\uc544\uc6c3 Client(\uc751\ub2f5\uc774 \uba48\ucdc4\uc744 \ub54c 40\ucd08 \uc608\uc0b0\uc744 \uc7a1\uc544\uba39\uc9c0 \uc54a\ub3c4\ub85d).
    get prefetchClient() { return this._prefetchClient || (this._prefetchClient = new Client({ timeout: PREFETCH_TIMEOUT })); }

    urlOf(path) {
        return absoluteUrl(path, this.baseUrl + "/");
    }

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

    htmlCacheDrop(url) {
        if (this._htmlCache) delete this._htmlCache[url];
    }

    // --- \ud654\ubcf4 \ucabd \ubaa9\ub85d \uce90\uc2dc -------------------------------------------------
    galleryGet(path, pageNo) {
        const g = this._gallery && this._gallery[path];
        if (!g) return null;
        if (Date.now() - g.t > GALLERY_TTL * 1000) { delete this._gallery[path]; return null; }
        const list = g.pages[pageNo];
        return list && list.length ? list : null;
    }

    galleryStore(path, total, pages) {
        const g = this._gallery || (this._gallery = {});
        let cur = g[path];
        if (!cur || Date.now() - cur.t > GALLERY_TTL * 1000) cur = { pages: {} };
        for (const k of Object.keys(pages || {})) {
            if (pages[k] && pages[k].length) cur.pages[k] = pages[k];
        }
        if (total) cur.total = total;
        cur.t = Date.now();
        g[path] = cur;
    }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    get baseUrl() {
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://kr.xchina.co \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.");
        return url;
    }

    getHeaders(url) {
        // \uc571\uc740 \uc124\uce58\ud560 \ub54c\uc640 \ud45c\uc9c0\u00b7\uc0ac\uc9c4\uc744 \ubd88\ub7ec\uc62c \ub54c \uc774 \uba54\uc11c\ub4dc\ub97c baseUrl \ub85c \ubd80\ub978\ub2e4.
        // \uadf8\ub798\uc11c \uc5ec\uae30\uc5d0\ub294 \uc774\ubbf8\uc9c0 CDN(img.xchina.io)\uc774 \uc694\uad6c\ud558\ub294 image Accept \ub97c \ubc18\ub4dc\uc2dc
        // \ub0a8\uaca8 \ub454\ub2e4. HTML \ubb38\uc11c \uc694\uccad\uc6a9 \ube0c\ub77c\uc6b0\uc800 \ubb38\uc11c \ud5e4\ub354\ub294 \uc544\ub798 pageHeaders() \uc5d0\uc11c \ub530\ub85c
        // \ubd99\uc778\ub2e4(\uc5ec\uae30\uc5d0 document Accept\u00b7Sec-Fetch \ub97c \ub123\uc73c\uba74 \ud45c\uc9c0\u00b7\uc0ac\uc9c4\uc774 403 \uc774 \ub41c\ub2e4).
        const m = /^https?:\/\/[^\/?#]+/i.exec(url || "");
        const origin = m ? m[0] : "";
        return {
            "User-Agent": USER_AGENT,
            "Referer": (!origin || origin === this.source.baseUrl ? this.baseUrl : origin) + "/",
            "Accept": IMAGE_ACCEPT
        };
    }

    prefString(key) {
        try { return String(new SharedPreferences().getString(key, "") || ""); } catch (e) { return ""; }
    }

    setPrefString(key, value) {
        try { new SharedPreferences().setString(key, value); } catch (e) { }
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

    // --- \ubc29\ubb38\uc790 \ucfe0\ud0a4(_xcs\u00b7xc_gate\u00b7xc_vp) -----------------------------------

    cookieMap() {
        if (this._cookies) return this._cookies;
        const m = {};
        for (const name of COOKIE_NAMES) {
            try {
                const v = String(new SharedPreferences().getString(cookiePrefKey(name), "") || "").trim();
                if (v) m[name] = v;
            } catch (e) { }
        }
        this._cookies = m;
        this._xcs = m["_xcs"] || "";
        return m;
    }

    cookieHeader() {
        const m = this.cookieMap();
        const parts = [];
        for (const name of COOKIE_NAMES) if (m[name]) parts.push(name + "=" + m[name]);
        return parts.join("; ");
    }

    // \uc751\ub2f5\uc758 Set-Cookie \uc5d0\uc11c \uc704 3\uac1c \ucfe0\ud0a4 \uac12\ub9cc \uaebc\ub0b4 \uae30\uc5b5\ud55c\ub2e4. \ub2e4\ub978 \ucfe0\ud0a4\u00b7\ub2e4\ub978 \ud638\uc2a4\ud2b8\uc5d0\ub294 \uc4f0\uc9c0 \uc54a\ub294\ub2e4.
    captureCookies(res) {
        const headers = res && res.headers;
        if (!headers) return;
        let raw = "";
        for (const k of Object.keys(headers)) {
            if (String(k).toLowerCase() !== "set-cookie") continue;
            const v = headers[k];
            raw += (Array.isArray(v) ? v.join("\n") : String(v || "")) + "\n";
        }
        if (!raw) return;
        const m = this.cookieMap();
        for (const name of COOKIE_NAMES) {
            const re = new RegExp("(?:^|[;\\s,])" + name + "=([^;,\\s]+)");
            const hit = re.exec(raw);
            if (!hit) continue;
            const v = hit[1];
            if (!v || v === m[name]) continue;
            m[name] = v;
            try { new SharedPreferences().setString(cookiePrefKey(name), v); } catch (e) { /* \uc800\uc7a5\uc744 \ubabb \ud558\uba74 \uc774\ubc88 \uc2e4\ud589\uc5d0\uc11c\ub9cc \uae30\uc5b5\ud55c\ub2e4 */ }
        }
        this._xcs = m["_xcs"] || "";
    }

    // HTML \ubb38\uc11c(\ubaa9\ub85d\u00b7\uc0c1\uc138\u00b7\ucabd) \uc694\uccad\uc6a9. \ube0c\ub77c\uc6b0\uc800\uc758 \uc77c\ubc18 \ubb38\uc11c \uc774\ub3d9\uacfc \uac19\uc740 \ud5e4\ub354 \uc870\ud569\uc5d0
    // \uc0ac\uc774\ud2b8\uac00 \ub0b4\ub824 \uc900 \ubc29\ubb38\uc790 \ucfe0\ud0a4\ub97c \ud568\uaed8 \ubcf4\ub0b8\ub2e4. \uc774\ubbf8\uc9c0 Accept \ub294 \ub123\uc9c0 \uc54a\ub294\ub2e4.
    pageHeaders() {
        const h = {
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
            "Sec-Fetch-Site": "none",
            "Sec-Fetch-User": "?1"
        };
        const c = this.cookieHeader();
        if (c) h["Cookie"] = c;
        return h;
    }

    // \ub2e8\uacc4\ubcc4 \uc694\uccad: \u2460 \ube0c\ub77c\uc6b0\uc800\uc640 \uac19\uc740 \ud5e4\ub354\ub85c Client \u2192 \u2461 403/\ucc4c\ub9b0\uc9c0\uba74 headless WebView.
    // WebView \ub85c \ud55c \ubc88 \uc131\uacf5\ud558\uba74 "webview" \ub97c 1 \ub85c \uae30\uc5b5\ud574 \ub2e4\uc74c\ubd80\ud130 WebView \ub97c \uba3c\uc800 \uc4f4\ub2e4.
    // (Glitch WebView \ube0c\ub9ac\uc9c0\ub294 \ucfe0\ud0a4\ub97c \uc800\uc7a5\ud558\uc9c0 \uc54a\uc73c\ubbc0\ub85c HTML \ubb38\uc11c \uc694\uccad\uc5d0\ub9cc \uc4f4\ub2e4.)
    // fresh=true \uba74 \uce90\uc2dc\ub97c \uac74\ub108\ub6f0\uace0 \uc0c8\ub85c \ubc1b\ub294\ub2e4(\uac8c\uc774\ud2b8 \ud398\uc774\uc9c0\ub97c \ubc1b\uc558\uc744 \ub54c).
    async fetch(path, fresh) {
        const url = absoluteUrl(path, this.baseUrl + "/");
        if (!fresh) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        const headers = this.pageHeaders();
        const preferWebview = this.prefString("webview") === "1";
        if (preferWebview) {
            const html = await this.viaWebview(url);
            if (html) { this.htmlCachePut(url, html); return html; }
        }
        for (let attempt = 0; attempt < 2; attempt++) {
            let res;
            try {
                res = await this.client.get(url, headers);
            } catch (e) {
                // \uc804\uc1a1 \uc624\ub958(\uc5f0\uacb0 \ub9ac\uc14b\u00b7\uc2dc\uac04 \ucd08\uacfc)\ub3c4 WebView \ub85c \ud55c \ubc88 \uc2dc\ub3c4\ud55c\ub2e4.
                const html = await this.viaWebview(url);
                if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); return html; }
                throw e;
            }
            this.captureCookies(res);
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            const challenged = CHALLENGE_RE.test(body);
            if (status >= 200 && status < 300 && !challenged) {
                if (preferWebview) this.setPrefString("webview", "");
                this.htmlCachePut(url, body);
                return body;
            }
            if (status === 403 || challenged) {
                // Cloudflare \uc758 \ubd07 \uac80\uc0ac \uac70\ubd80. \uc7ac\uc2dc\ub3c4\ud574\ub3c4 \uac19\uc740 \uc751\ub2f5\uc774\ub77c WebView \ub85c \ud55c \ubc88 \ub118\uaca8 \ubcf8\ub2e4.
                const html = await this.viaWebview(url);
                if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); return html; }
                throw new Error(this.cloudflareError(status));
            }
            if (![408, 500, 502, 503, 504].includes(status) || attempt === 1) {
                if (status === 503) {
                    const html = await this.viaWebview(url);
                    if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); return html; }
                }
                throw new Error("\uc0ac\uc774\ud2b8 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + ").");
            }
            await new Promise(r => setTimeout(r, 1000));
        }
    }

    // \ubbf8\ub9ac \ubc1b\uae30 \uc804\uc6a9: Client \ub85c\ub9cc \uc9e7\uac8c \uc2dc\ub3c4\ud558\uace0 WebView \ub85c \ub118\uc5b4\uac00\uc9c0 \uc54a\ub294\ub2e4.
    // \uc2e4\ud328\ud558\uba74 \ube48 \ubb38\uc790\uc5f4\uc744 \ub3cc\ub824\uc8fc\uace0, \uadf8 \ucabd\uc740 \uc2e4\uc81c\ub85c \uc5f4 \ub54c \ubcf4\ud1b5 \uacbd\ub85c\ub85c \ub2e4\uc2dc \ubc1b\ub294\ub2e4.
    async fetchClientOnly(path) {
        const url = this.urlOf(path);
        const hit = this.htmlCacheGet(url);
        if (hit !== null) return hit;
        try {
            const res = await this.prefetchClient.get(url, this.pageHeaders());
            this.captureCookies(res);
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            if (status >= 200 && status < 300 && !CHALLENGE_RE.test(body)) {
                this.htmlCachePut(url, body);
                return body;
            }
        } catch (e) { /* \ubbf8\ub9ac \ubc1b\uae30 \uc2e4\ud328\ub294 \ubb34\uc2dc\ud55c\ub2e4 */ }
        return "";
    }

    async doc(path) {
        return new Document(await this.fetch(path));
    }

    // \ud398\uc774\uc9c0 \uc774\ub3d9 \ud3fc\uc774 \uc54c\ub824 \uc8fc\ub294 "\uc9c0\uae08 \ucabd" \ubc88\ud638. \uc5c6\uc73c\uba74 0.
    pageCurrent(doc) {
        for (const f of doc.select("[data-page-jump]")) {
            const cur = Number(attr(f, "data-current"));
            if (cur > 0) return cur;
        }
        return 0;
    }

    // \ud654\ubcf4 N\ucabd(N>1)\uc744 \ubc1b\ub294\ub2e4. \ucc98\uc74c \uc628 \ubc29\ubb38\uc790\uc5d0\uac8c\ub294 \uc11c\ubc84\uac00 302(?go=\u2026)\ub85c 1\ucabd \uc548\ub0b4 \ud398\uc774\uc9c0\ub97c \uc8fc\uace0
    // \ubc29\ubb38\uc790 \ucfe0\ud0a4\ub294 \uc751\ub2f5 Set-Cookie \ub85c\ub9cc \uc8fc\ubbc0\ub85c, 1\ucabd(/photo/<id>)\uc744 \ud55c \ubc88 \ubc1b\uc544 \ucfe0\ud0a4\ub97c \ubc1b\uc740 \ub4a4 \ub2e4\uc2dc \uc694\uccad\ud55c\ub2e4.
    async page(path, expectedPage) {
        const pageNo = expectedPage || 1;
        let doc = new Document(await this.fetch(path));
        if (pageNo > 1 && this.pageCurrent(doc) !== pageNo) {
            const id = photoId(path);
            // \uac8c\uc774\ud2b8(1\ucabd) \uc548\ub0b4 \ud398\uc774\uc9c0\ub294 \uc774 \uc8fc\uc18c\ub85c \uce90\uc2dc\ud558\uc9c0 \uc54a\ub294\ub2e4.
            this.htmlCacheDrop(this.urlOf(path));
            if (id) await this.fetch("/photo/" + id);
            doc = new Document(await this.fetch(path, true));
            if (this.pageCurrent(doc) !== pageNo)
                throw new Error("\ud654\ubcf4 " + pageNo + "\ucabd\uc744 \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
        }
        return doc;
    }

    // [data-page-jump] \uc758 data-total(\ud654\ubcf4 \uc804\uccb4 \ucabd \uc218)\uc758 \ucd5c\ub313\uac12. \uc5c6\uc73c\uba74 0.
    pageTotal(doc) {
        let total = 0;
        for (const f of doc.select("[data-page-jump]")) {
            const t = Number(attr(f, "data-total"));
            if (t > total) total = t;
        }
        return total;
    }

    // \ubaa9\ub85d \uce74\ub4dc: a.group.block > (\ud45c\uc9c0 img, \uc81c\ubaa9 span.block.truncate, \ubaa8\ub378\u00b7\ud0dc\uadf8 span).
    // \uad11\uace0 \uce78\uc740 a.group.block \uc774 \uc544\ub2c8\ub77c \uc7a1\ud788\uc9c0 \uc54a\ub294\ub2e4.
    cards(root) {
        const list = [], seen = new Set();
        for (const a of root.select("a.group.block")) {
            const link = photoPath(attr(a, "href"));
            if (!link || seen.has(link)) continue;
            const img = a.selectFirst("img");
            let name = nodeText(a.selectFirst("span.block.truncate"));
            if (!name && img) name = clean(attr(img, "alt"));
            if (!name) continue;
            seen.add(link);
            const raw = img ? (attr(img, "src") || attr(img, "data-src")) : "";
            list.push({ name: name, link: link, imageUrl: resolveImage(raw, this.baseUrl + "/") });
        }
        return list;
    }

    // \ubaa9\ub85d\u00b7\uc0c1\uc138 \uc704\ucabd\uc758 \ud398\uc774\uc9c0 \uc774\ub3d9 \ud3fc\uc774 \ud604\uc7ac \ucabd/\uc804\uccb4 \ucabd\uc744 \uc54c\ub824 \uc900\ub2e4.
    //   <form data-page-jump data-current="1" data-total="200">
    // (\uc0c1\uc138\uc758 data-total \uc740 \ud654\ubcf4 \ucabd \uc218, \ubaa9\ub85d\uc758 data-total \uc740 \ubaa9\ub85d \ucabd \uc218\ub2e4.)
    hasNext(doc, page) {
        let found = false;
        for (const f of doc.select("[data-page-jump]")) {
            const cur = Number(attr(f, "data-current"));
            const total = Number(attr(f, "data-total"));
            if (cur > 0 && total > 0) {
                found = true;
                if (cur < total) return true;
            }
        }
        if (found) return false;
        if (attr(doc.selectFirst("a[data-page-next]"), "href") !== "") return true;
        const next = doc.selectFirst("a[rel='next']");
        if (next && attr(next, "href")) return true;
        return false;
    }

    // \uce74\ub4dc\uac00 \uc5c6\uc744 \ub54c: \uc9c4\uc9dc \ube48 \uacb0\uacfc\uc778\uc9c0, \uc8fc\uc18c\uac00 \ubc14\ub010 \uc548\ub0b4 \ud398\uc774\uc9c0\uc778\uc9c0 \uac00\ub978\ub2e4.
    frameOk(doc, isSearch) {
        if (isSearch) return nodeText(doc.selectFirst("h1")).indexOf("\uac80\uc0c9") >= 0;
        if (doc.select("[data-page-jump]").length) return true;
        if (attr(doc.selectFirst("a[data-page-next]"), "href") !== "") return true;
        return attr(doc.selectFirst("a[href='/photos/new']"), "href") !== "";
    }

    categoryPath(category, page) {
        const key = category || "latest";
        let base = "";
        for (const c of CATEGORIES) if (c[0] === key) base = c[2];
        if (!base) throw new Error("\uc54c \uc218 \uc5c6\ub294 \ubd84\ub958\uc785\ub2c8\ub2e4.");
        return page > 1 ? base + "/" + page : base;
    }

    tagPath(tag, page) {
        let ok = false;
        for (const t of TAGS) if (t[0] === tag) ok = true;
        if (!ok) throw new Error("\uc54c \uc218 \uc5c6\ub294 \ud0dc\uadf8\uc785\ub2c8\ub2e4.");
        const base = "/photos/tag/" + tag;
        return page > 1 ? base + "/" + page : base;
    }

    searchPath(q, page) {
        const base = "/search?q=" + encodeURIComponent(q) + "&type=photo";
        return page > 1 ? base + "&page=" + page : base;
    }

    listing(path, page, isSearch) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4.");
        return this.doc(path).then(doc => {
            const list = this.cards(doc);
            if (!list.length && !this.frameOk(doc, isSearch))
                throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
            return { list: list, hasNextPage: list.length > 0 && this.hasNext(doc, page) };
        });
    }

    // \uc778\uae30: /photos \uccab \ud654\uba74\uc758 "\uc624\ub298\uc758 \uc778\uae30" \uc139\uc158 12\uac1c. \uc0ac\uc774\ud2b8\uc5d0 \uc774 \uc139\uc158\uc758 \ub2e4\uc74c \ucabd\uc740 \uc5c6\ub2e4.
    getPopular(page) {
        if (!Number.isInteger(page) || page < 1) return Promise.reject(new Error("\uc798\ubabb\ub41c \ucabd \ubc88\ud638\uc785\ub2c8\ub2e4."));
        if (page > 1) return Promise.resolve({ list: [], hasNextPage: false });
        return this.doc("/photos").then(doc => {
            let list = [];
            for (const sec of doc.select("section")) {
                const h = sec.selectFirst("h2");
                if (h && clean(h.text) === "\uc624\ub298\uc758 \uc778\uae30") { list = this.cards(sec); break; }
            }
            if (!list.length) throw new Error("\uc608\uc0c1\uacfc \ub2e4\ub978 \ud398\uc774\uc9c0\uc785\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694.");
            return { list: list, hasNextPage: false };
        });
    }

    getLatestUpdates(page) { return this.listing(this.categoryPath("latest", page), page, false); }

    search(query, page, filters) {
        const q = String(query || "").trim().slice(0, 100);
        if (q) return this.listing(this.searchPath(q, page), page, true);
        let category = "latest", tag = "";
        for (const f of (filters || [])) {
            if (!f) continue;
            if (f.type === "category") {
                const opt = f.values && f.values[f.state];
                category = (opt && opt.value) || "latest";
            } else if (f.type === "tag") {
                const opt = f.values && f.values[f.state];
                tag = (opt && opt.value) || "";
            }
        }
        if (tag) return this.listing(this.tagPath(tag, page), page, false);
        return this.listing(this.categoryPath(category, page), page, false);
    }

    getFilterList() {
        const tagValues = [{ type_name: "SelectOption", name: "\uc120\ud0dd \uc548 \ud568", value: "" }];
        for (const t of TAGS) tagValues.push({ type_name: "SelectOption", name: t[1], value: t[0] });
        return [
            { type_name: "HeaderFilter", name: "\uac80\uc0c9\uc5b4\ub97c \uc785\ub825\ud558\uba74 \uc544\ub798 \ud544\ud130\ub294 \ubb34\uc2dc\ub429\ub2c8\ub2e4." },
            {
                type_name: "SelectFilter", type: "category", name: "\ubd84\ub958", state: 0,
                values: CATEGORIES.map(c => ({ type_name: "SelectOption", name: c[1], value: c[0] }))
            },
            {
                type_name: "SelectFilter", type: "tag", name: "\ud0dc\uadf8", state: 0,
                values: tagValues
            }
        ];
    }

    // \uc0c1\uc138: \uc81c\ubaa9(h1), \ubaa8\ub378\u00b7\uc2dc\ub9ac\uc988\u00b7\ud0dc\uadf8 \ub9c1\ud06c, \uc0ac\uc9c4 \uc218(\uc608: "20P + 1V"), \uac8c\uc2dc\uc77c([YYYY-MM-DD]),
    // \ub3d9\uc601\uc0c1 \ud3ec\ud568 \uc5ec\ubd80(data-inline-videos), \ucabd \ub098\ub214(data-page-jump \uc758 data-total).
    async getDetail(url) {
        const path = photoPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \ud654\ubcf4 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const doc = await this.page(path, 1);
        // selectFirst \ub294 \ubabb \ucc3e\uc73c\uba74 \ube48 \uaecd\ub370\uae30 Element \ub97c \uc8fc\ubbc0\ub85c class \uc18d\uc131\uc73c\ub85c \ucc3e\uc558\ub294\uc9c0 \uac00\ub978\ub2e4.
        const hd = doc.selectFirst("header.card");
        if (attr(hd, "class").indexOf("card") < 0) throw new Error("\ud654\ubcf4 \uc815\ubcf4\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const name = nodeText(hd.selectFirst("h1"));
        if (!name) throw new Error("\ud654\ubcf4 \uc81c\ubaa9\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");
        const pageUrl = absoluteUrl(path, this.baseUrl + "/");

        let imageUrl = "";
        for (const m of doc.select("meta")) {
            if (attr(m, "property") === "og:image" || attr(m, "name") === "og:image") { imageUrl = attr(m, "content"); break; }
        }
        if (!imageUrl) {
            for (const a of doc.select("a")) {
                if (attr(a, "href").indexOf("photoShow.html") < 0) continue;
                const img = a.selectFirst("img");
                const src = img ? attr(img, "src") : "";
                if (src) { imageUrl = src; break; }
            }
        }
        imageUrl = resolveImage(imageUrl, pageUrl);

        // \ud5e4\ub354 \uce74\ub4dc \uc548\uc758 \ub9c1\ud06c\ub9cc \ubcf8\ub2e4(\uc0ac\uc774\ud2b8 \uba54\ub274\uc5d0\ub3c4 /photo-series/ \ub9c1\ud06c\uac00 \uc788\uc5b4\uc11c).
        const models = [], series = [], tags = [];
        for (const a of hd.select("a[href^='/model/']")) addUnique(models, nodeText(a));
        for (const a of hd.select("a[href^='/photo-series/']")) {
            if (attr(a, "href").indexOf("?") >= 0) continue; // "?filter=1" \uac19\uc740 \ubcc0\ud615 \uce69\uc740 \ube80\ub2e4
            addUnique(series, nodeText(a));
        }
        for (const a of hd.select("a[href^='/photos/tag/']")) addUnique(tags, nodeText(a).replace(/^#+/, ""));

        const headerText = clean(hd.text);
        const dateMatch = /\[(\d{4}-\d{2}-\d{2})\]/.exec(headerText);
        const dateText = dateMatch ? dateMatch[1] : "";

        // \uc0ac\uc9c4 \uc218 \ud45c\uc2dc: "20P + 1V", "208P" \uac19\uc740 \uce69.
        let count = "";
        for (const sp of hd.select("span")) {
            const t = clean(sp.text);
            if (/^\d+P(\s*\+\s*\d+V)?$/.test(t)) { count = t; break; }
        }

        // \ubcf8\ubb38\uc5d0 \ubc15\ud78c \ub3d9\uc601\uc0c1(\uc608: "20P + 1V"): <div data-inline-videos="[{&quot;src&quot;:&quot;\u2026mp4&quot;,\u2026}]">
        let videos = 0;
        for (const v of doc.select("[data-inline-videos]")) {
            const raw = attr(v, "data-inline-videos");
            if (!raw || raw === "[]") continue;
            const hits = raw.match(/\.mp4/g);
            videos += hits ? hits.length : 1;
        }

        // \ud654\ubcf4 \ucabd \ub098\ub214: 24\uc7a5\uc529 /photo/<id>/2, /photo/<id>/3 \u2026 (\ucabd\ub9c8\ub2e4 "N\ucabd" \ucc55\ud130 \ud558\ub098).
        let total = 0;
        for (const f of doc.select("[data-page-jump]")) {
            const t = Number(attr(f, "data-total"));
            if (t > total) total = t;
        }
        const chapters = [];
        if (total > 1) {
            for (let n = 1; n <= total; n++)
                chapters.push({ name: n + "\ucabd", url: n === 1 ? path : path + "/" + n, dateUpload: null, scanlator: null });
        } else {
            chapters.push({ name: "1\ucabd", url: path, dateUpload: null, scanlator: null });
        }

        const author = models.join(", ");
        const genre = [];
        for (const s of series) addUnique(genre, s);
        for (const t of tags) addUnique(genre, t);

        const summary = [];
        if (series.length) summary.push("\ubd84\ub958: " + series.join(" \u203a "));
        if (author) summary.push("\ubaa8\ub378: " + author);
        if (count) summary.push("\uc0ac\uc9c4: " + count);
        if (dateText) summary.push("\uac8c\uc2dc\uc77c: " + dateText);
        if (tags.length) summary.push("\ud0dc\uadf8: " + tags.join(", "));
        if (videos) summary.push("\ub3d9\uc601\uc0c1: " + videos + "\uac1c");
        if (chapters.length > 1) summary.push("\ucd1d " + chapters.length + "\ucabd");

        return {
            name: name,
            link: path,
            imageUrl: imageUrl,
            description: summary.join("\n"),
            author: author,
            artist: "",
            genre: genre,
            status: 1,
            chapters: chapters
        };
    }

    // \ud654\ubcf4 \ud55c \ucabd\uc758 \uc0ac\uc9c4\ub4e4. \uac24\ub7ec\ub9ac \uce78\uc740 a[href*="photoShow.html"] > img \uc774\uace0
    // \uc0ac\uc9c4\uc740 https://img.xchina.io/photos/<id>/<\ubc88\ud638>_600x0.webp (600px \ud3ed \ubbf8\ub9ac\ubcf4\uae30)\uc774\ub2e4.
    // 2026-12-23 \ud655\uc778: \uc6d0\ubcf8 \ud06c\uae30 URL \uaddc\uce59(00001.webp, _0x0, _1800x0, _1200x0 \ub4f1)\uc740 \uc5c6\uac70\ub098 \uc774\ubbf8\uc9c0\uac00 \uc544\ub2c8\uc5b4\uc11c
    // \ud398\uc774\uc9c0\uac00 \uc2e4\uc81c\ub85c \uc8fc\ub294 600x0.webp \uc8fc\uc18c\ub97c \uadf8\ub300\ub85c \uc4f4\ub2e4(\ub354 \uc791\uc740 \ud654\uc9c8 \ubcc0\ud615\ub3c4 \uc5c6\ub2e4).
    pageListFromDoc(doc, pageUrl) {
        const srcs = [];
        for (const a of doc.select("a")) {
            if (attr(a, "href").indexOf("photoShow.html") < 0) continue;
            for (const img of a.select("img")) {
                let src = attr(img, "src");
                if (!src || /^(data|blob):/i.test(src)) src = attr(img, "data-src");
                srcs.push(src);
            }
        }
        return this.pageListFromSrcs(srcs, pageUrl);
    }

    // \uc0ac\uc9c4 \uc8fc\uc18c \ubb38\uc790\uc5f4 \ubaa9\ub85d(HTML \ub610\ub294 WebView \uc548\uc5d0\uc11c \ubf51\uc740 \uac83)\uc744 {url, headers} \ub85c \ubc14\uafbc\ub2e4.
    pageListFromSrcs(srcs, pageUrl) {
        const headers = { "User-Agent": USER_AGENT, "Referer": pageUrl, "Accept": IMAGE_ACCEPT };
        const pages = [], seen = new Set();
        for (const raw of (srcs || [])) {
            const src = String(raw || "").trim();
            if (!src || /^(data|blob):/i.test(src)) continue;
            if (src.indexOf("/photos/") < 0) continue;
            let abs;
            try { abs = absoluteUrl(src, pageUrl); } catch (e) { continue; }
            if (seen.has(abs)) continue;
            seen.add(abs);
            pages.push({ url: abs, headers: headers });
        }
        return pages;
    }

    // \ud55c \ubc88\uc758 WebView \uc548\uc5d0\uc11c 1\ucabd HTML(\ucfe0\ud0a4 \ud655\ubcf4) \u2192 \ub0a8\uc740 \ucabd 2..N \uc744 in-page fetch \ub85c 3\uac1c\uc529
    // \ubcd1\ub82c\ub85c \ubc1b\uc544 \uc0ac\uc9c4 \uc8fc\uc18c\ub9cc \ubaa8\uc544 \ub3cc\ub824\uc900\ub2e4. \ucabd\ub9c8\ub2e4 WebView \ub97c \uc0c8\ub85c \ub744\uc6b0\uc9c0 \uc54a\ub294\ub2e4.
    galleryScript(path) {
        return "(function(){" +
            "if(window.__xcpGallery)return;window.__xcpGallery=1;" +
            "var P=" + JSON.stringify(path) + ",LIMIT=" + GALLERY_MAX + ";" +
            "var BAD=/cf-chl-|cf-turnstile|<title>\\s*Just a moment|id=\"challenge-(?:running|form|error-text)\"|Sorry, you have been blocked|Attention Required!\\s*\\|\\s*Cloudflare/i;" +
            "function done(v){try{window.flutter_inappwebview.callHandler(\"setResponse\",JSON.stringify(v));}catch(e){}}" +
            "function ready(){if(!document.body)return false;var t=document.title||\"\";" +
            "if(/sorry, you have been blocked|attention required/i.test(t))return true;" +
            "if(/just a moment|checking your browser|verifying you are human/i.test(t))return false;" +
            "if(document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return false;" +
            "return true;}" +
            "function parse(h){try{return new DOMParser().parseFromString(h,\"text/html\");}catch(e){return null;}}" +
            "function maxAttr(d,a){var t=0,fs=d?d.querySelectorAll(\"[data-page-jump]\"):[];for(var i=0;i<fs.length;i++){var v=parseInt(fs[i].getAttribute(a)||\"0\",10);if(v>t)t=v;}return t;}" +
            "function cur(d){var fs=d?d.querySelectorAll(\"[data-page-jump]\"):[];for(var i=0;i<fs.length;i++){var v=parseInt(fs[i].getAttribute(\"data-current\")||\"0\",10);if(v>0)return v;}return 0;}" +
            "function grab(d){var out=[],seen={};if(!d)return out;var as=d.querySelectorAll(\"a\");for(var i=0;i<as.length;i++){var a=as[i];var href=a.getAttribute(\"href\")||\"\";if(href.indexOf(\"photoShow.html\")<0)continue;var im=a.querySelectorAll(\"img\");for(var j=0;j<im.length;j++){var s=im[j].getAttribute(\"src\")||\"\";if(!s||/^(data|blob):/i.test(s))s=im[j].getAttribute(\"data-src\")||\"\";if(!s||/^(data|blob):/i.test(s)||s.indexOf(\"/photos/\")<0)continue;if(seen[s])continue;seen[s]=1;out.push(s);}}return out;}" +
            "function get(u){return fetch(u,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text();});}" +
            "function run(){" +
              "get(P).then(function(h1){" +
                "if(BAD.test(h1)){done({ok:false,blocked:true});return null;}" +
                "var d1=parse(h1),all=maxAttr(d1,\"data-total\"),T=all>LIMIT?LIMIT:all;if(T<1)T=1;" +
                "var pages={},g1=grab(d1);if(g1.length)pages[\"1\"]=g1;" +
                "var list=[];for(var n=2;n<=T;n++)list.push(n);" +
                "var left=list.length;" +
                "function finish(){done({ok:true,total:all||T,pages:pages});}" +
                "if(!left){finish();return;}" +
                "function next(){if(!list.length)return;var n=list.shift();" +
                  "get(P+\"/\"+n).then(function(h){if(!BAD.test(h)){var d=parse(h);if(cur(d)===n){var g=grab(d);if(g.length)pages[String(n)]=g;}}}).catch(function(){}).then(function(){left--;if(left<=0)finish();else next();});}" +
                "for(var w=0;w<3&&w<left;w++)next();" +
              "}).catch(function(){done({ok:false,error:\"fetch\"});});" +
            "}" +
            "var t=0;(function poll(){if(ready()||t>=60){run();return;}t++;setTimeout(poll,200);})();" +
            "})()";
    }

    // WebView \ud55c \ubc88\uc73c\ub85c \ud654\ubcf4 \uc804\uccb4 \ucabd\uc758 \uc0ac\uc9c4 \uc8fc\uc18c\ub97c \ubc1b\uc544 \uc628\ub2e4. \uc2e4\ud328\ud558\uba74 null.
    async viaWebviewGallery(path) {
        if (typeof evaluateJavascriptViaWebview !== "function") return null;
        let raw = "";
        try {
            raw = await evaluateJavascriptViaWebview(this.urlOf(path), {}, [this.galleryScript(path)], WEBVIEW_TIMEOUT);
        } catch (e) {
            return null;
        }
        raw = String(raw === undefined || raw === null ? "" : raw).trim();
        if (!raw || raw.charAt(0) !== "{") return null;
        let out = null;
        try { out = JSON.parse(raw); } catch (e) { return null; }
        if (!out || out.ok !== true || !out.pages) return null;
        return out;
    }

    async getPageList(url) {
        const path = photoPath(url);
        if (!path) throw new Error("\uc798\ubabb\ub41c \ud654\ubcf4 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const part = photoPage(url);
        const cached = this.galleryGet(path, part);
        if (cached) return cached;
        const started = Date.now();
        const full = part > 1 ? path + "/" + part : path;
        const pageUrl = absoluteUrl(full, this.baseUrl + "/");

        // 1) \ubc29\uae08 \ubc1b\uc544 \ub454 \uac19\uc740 \ucabd HTML \uc774 \uc788\uc73c\uba74 \uadf8\ub300\ub85c \uc4f4\ub2e4(\uc0c1\uc138 \u2192 1\ucabd\uc774\uba74 \uc694\uccad 0\ud68c).
        const cachedHtml = this.htmlCacheGet(pageUrl);
        if (cachedHtml) {
            const doc = new Document(cachedHtml);
            const cur = this.pageCurrent(doc);
            if (cur === part || (part === 1 && cur === 0)) {
                const list = this.pageListFromDoc(doc, pageUrl);
                if (list.length) {
                    const total = this.pageTotal(doc);
                    this.galleryStore(path, total, { [part]: list });
                    await this.maybePrefetchGallery(path, total, part, started);
                    return list;
                }
            }
        }

        // 2) WebView \ubaa8\ub4dc: \ud654\ubcf4 \uc804\uccb4 \ucabd\uc744 \ud55c \ubc88\uc758 WebView \uc548\uc5d0\uc11c \ubcd1\ub82c\ub85c \ubc1b\ub294\ub2e4(\ucabd\ub9c8\ub2e4 WebView \uc2dc\uc791 X).
        if (this.prefString("webview") === "1") {
            const batch = await this.viaWebviewGallery(path);
            if (batch) {
                const pages = {};
                for (const key of Object.keys(batch.pages)) {
                    const n = Number(key);
                    if (!(n > 0) || !batch.pages[key] || !batch.pages[key].length) continue;
                    const pUrl = absoluteUrl(n > 1 ? path + "/" + n : path, this.baseUrl + "/");
                    const list = this.pageListFromSrcs(batch.pages[key], pUrl);
                    if (list.length) pages[n] = list;
                }
                this.galleryStore(path, Number(batch.total) || 0, pages);
                if (pages[part] && pages[part].length) return pages[part];
            }
        }

        // 3) \uc694\uccad\ud55c \ucabd\uc744 \ud3c9\uc18c \uacbd\ub85c\ub85c \ubc1b\ub294\ub2e4(\uac8c\uc774\ud2b8\u00b7\ubc29\ubb38\uc790 \ucfe0\ud0a4 \ucc98\ub9ac \ud3ec\ud568).
        const doc = await this.page(full, part);
        const pages = this.pageListFromDoc(doc, pageUrl);
        if (!pages.length) throw new Error("\uc774 \ucabd\uc5d0\uc11c \uc0ac\uc9c4\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.");

        const total = this.pageTotal(doc);
        this.galleryStore(path, total, { [part]: pages });
        await this.maybePrefetchGallery(path, total, part, started);
        return pages;
    }

    // \ud654\ubcf4\uc758 \ub2e4\ub978 \ucabd\uc744 \ubcd1\ub82c\ub85c \ubbf8\ub9ac \ubc1b\uc544 \ub454\ub2e4. \uc774\ubbf8 \uc694\uccad\uc744 \uc624\ub798 \uc4f4 \ub4a4\uc774\uac70\ub098
    // WebView \ubaa8\ub4dc\uc774\uba74 \uac74\ub108\ub6f4\ub2e4(WebView \ubaa8\ub4dc\ub294 \uc704 \ubc30\uce58\uac00 \ud55c \ubc88\uc5d0 \ubc1b\ub294\ub2e4).
    async maybePrefetchGallery(path, total, havePart, started) {
        if (total <= 1 || total > GALLERY_MAX) return;
        if (this.prefString("webview") === "1") return;
        if (Date.now() - started >= PREFETCH_BUDGET) return;
        await this.prefetchGalleryPages(path, total, havePart);
    }

    // \ud654\ubcf4\uc758 \uc544\uc9c1 \uc5c6\ub294 \ucabd\ub4e4\uc744 Client \ub9cc\uc73c\ub85c 3\uac1c\uc529 \ubcd1\ub82c\ub85c \ubbf8\ub9ac \ubc1b\ub294\ub2e4(WebView \ud3f4\ubc31 \uc5c6\uc74c).
    async prefetchGalleryPages(path, total, havePart) {
        const targets = [];
        for (let n = 1; n <= total; n++) {
            if (n === havePart) continue;
            if (this.galleryGet(path, n)) continue;
            targets.push(n);
        }
        if (!targets.length) return;
        const deadline = Date.now() + PREFETCH_BUDGET;
        const found = {};
        let next = 0;
        const self = this;
        async function worker() {
            while (next < targets.length) {
                if (Date.now() > deadline) return;
                const n = targets[next++];
                const fp = n > 1 ? path + "/" + n : path;
                const html = await self.fetchClientOnly(fp);
                if (!html) continue;
                const doc = new Document(html);
                if (self.pageCurrent(doc) !== n) continue; // \uac8c\uc774\ud2b8 \uc548\ub0b4 \ub4f1\uc740 \ubc84\ub9b0\ub2e4
                const list = self.pageListFromDoc(doc, self.urlOf(fp));
                if (list.length) found[n] = list;
            }
        }
        const workers = [];
        for (let i = 0; i < Math.min(PREFETCH_CONCURRENCY, targets.length); i++) workers.push(worker());
        await Promise.all(workers);
        this.galleryStore(path, total, found);
    }
}
