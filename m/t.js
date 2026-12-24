const mangayomiSources = [{
    "id": 172230004,
    "name": "CosplayRule34",
    "lang": "en",
    "baseUrl": "https://cosplayrule34.com",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/t.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "cosplayrule34.com(CosplayRule34)의 성인(NSFW) 코스프레·rule34 사진 갤러리 확장입니다. 목록은 최신(/?page=), 인기(/top), 분류(/category/<슬러그>)와 검색(/search/<검색어>)을 씁니다. 게시물 화면은 처음 2장만 HTML 에 있고 나머지는 스크롤할 때 사이트의 공개 API(/cms/load-more-photos.php)로 불러오므로, 0.1.1 은 같은 방법으로 남은 사진을 끝까지 받아 공개된 사진을 모두 번호순으로 보여줍니다(사이트에 파일이 없는 번호는 건너뜀). 2026-12-24 기준 Cloudflare 관리 챌린지가 간헐적으로 떠서(레퍼러 없는 하위 요청에서 HTTP 403) HTML 요청에 Referer 를 붙이고 403/챌린지면 앱 WebView 로 한 번 더 받습니다. 403이 계속되면 VPN 이나 앱 설정의 출구 노드를 켜 주세요. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 소스 설정에 '기본 카테고리'와 '사용자 정의 카테고리'(분류 슬러그)를 두었고, 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다."
}];

const DEFAULT_BASE = (mangayomiSources[0] && mangayomiSources[0].baseUrl) || "";

// ---- 공통 런타임 (extensions/batch13/common.js) ----------------------------
// 모든 사이트 확장이 같은 방식으로 목록·상세·사진·설정을 처리하도록 모은 기반 클래스.

const USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7";
const SEC_CH_UA = "\"Not_A Brand\";v=\"24\", \"Chromium\";v=\"158\", \"Google Chrome\";v=\"158\"";

// Cloudflare 챌린지/차단 페이지 지문. 실제 페이지에도 봇 스크립트가 들어가므로 /cdn-cgi/ 경로는 보지 않는다.
const CHALLENGE_RE = /cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare/i;

// headless WebView 로 챌린지가 지나간 페이지의 HTML 을 받는다.
const WEBVIEW_SCRIPT = "(function(){" +
    "function ready(){if(!document.body)return false;var t=document.title||\"\";" +
    "if(/sorry, you have been blocked|attention required/i.test(t))return true;" +
    "if(/just a moment|checking your browser|verifying you are human|しばらくお待ちください/i.test(t))return false;" +
    "if(document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return false;" +
    "return true;}" +
    "function send(){fetch(location.href,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text()})" +
    ".then(function(t){window.flutter_inappwebview.callHandler(\"setResponse\",t)})" +
    ".catch(function(){window.flutter_inappwebview.callHandler(\"setResponse\",document.documentElement.outerHTML)});}" +
    "var n=0;(function poll(){if(ready()||n>=60){send();return;}n++;setTimeout(poll,200);})();" +
    "})()";
const WEBVIEW_TIMEOUT = 15;

const HTML_CACHE_TTL = 120; // 초
const HTML_CACHE_MAX = 10;  // 주소 수
const PREFETCH_CONCURRENCY = 3; // 여러 쪽 갤러리 병렬 미리 받기 개수
const PREFETCH_BUDGET = 14000;  // ms
const PREFETCH_TIMEOUT = 8;     // 초 (쪽 하나)

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();
const nodeText = n => clean(n && n.text);
const attr = (n, k) => String((n && n.attr(k)) || "").trim();

// QuickJS 에 URL 클래스가 없으므로 예제 소스의 절대 URL 해석기를 쓴다.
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

// 이미 퍼센트 인코딩된 부분은 건드리지 않고, 비ASCII·공백만 인코딩해 요청 URL 로 만든다.
function encodeUrl(raw) {
    return String(raw || "").replace(/[\u0080-\uffff ]/g, c => encodeURIComponent(c)).replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
}

// 경로에서 쿼리·해시를 뗀 부분. 전체 URL 이면 origin 을 뗀 경로를 돌려준다.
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

// 사용자 정의 카테고리(custom_categories): 쉼표·줄바꿈·세미콜론 구분.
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

// 목록 카드 배열에서 중복 링크를 없앤다.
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
            throw new Error("사이트 주소는 https://example.com 처럼 경로·쿼리·인증 정보 없는 http(s) 주소여야 합니다.");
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

    // 앱은 설치할 때와 표지·사진 요청에 getHeaders(baseUrl) 결과를 쓴다 → 이미지 Accept 를 여기 둔다.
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
        return "사이트에 연결하지 못했습니다. VPN이나 앱 설정의 출구 노드를 확인해 주세요.";
    }

    blockedError(status) {
        return "사이트가 요청을 거부했습니다 (HTTP " + (status >= 400 ? status : 403) + "). VPN이나 앱 설정의 출구 노드를 확인해 주세요.";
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

    // HTML 문서 요청. 403·Cloudflare 챌린지면 WEBVIEW_FALLBACK 사이트에 한해 WebView 로 한 번 더 받는다.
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
            if (status === 404) throw new Error("페이지를 찾을 수 없습니다 (HTTP 404).");
            if (![408, 429, 500, 502, 503, 504].includes(status) || attempt === 1)
                throw new Error("사이트 요청에 실패했습니다 (HTTP " + status + ").");
            await new Promise(r => setTimeout(r, 700));
        }
    }

    // 미리 받기 전용: Client 로만 짧게 시도, 실패하면 빈 문자열.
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

    // 목록: path 를 받아 카드 {name, link, imageUrl} + hasNextPage 를 돌려준다.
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

    // 설치 시점에도 앱이 설정 기본값을 얻으려고 이 함수를 부른다. 여기서 pref/SharedPreferences/categories() 를
    // 부르면 Glitch 에서 getSourcePreference → getSourcePreferences 무한 재귀(설치 실패)가 된다.
    // 따라서 이 함수는 정적 SITE_CATEGORIES 만 쓰는 순수 함수로 둔다.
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
                    title: "사이트 주소",
                    summary: SITE_BASE_SUMMARY,
                    value: "", dialogTitle: "사이트 주소",
                    dialogMessage: SITE_BASE_HINT
                }
            },
            {
                key: "default_category",
                listPreference: {
                    title: "기본 카테고리",
                    summary: "%s",
                    valueIndex: 0,
                    entries: entries,
                    entryValues: values
                }
            },
            {
                key: "custom_categories",
                editTextPreference: {
                    title: "사용자 정의 카테고리",
                    summary: SITE_CUSTOM_SUMMARY,
                    value: "",
                    dialogTitle: "사용자 정의 카테고리",
                    dialogMessage: SITE_CUSTOM_HINT
                }
            }
        ];
    }

    getFilterList() {
        return [
            { type_name: "HeaderFilter", name: "검색어를 입력하면 아래 분류는 무시됩니다." },
            {
                type_name: "SelectFilter", type: "category", name: "분류", state: 0,
                values: this.categories().map(c => ({ type_name: "SelectOption", name: c[1], value: c[0] }))
            }
        ];
    }

    // 상세 → 사진 목록. 같은 갤러리를 두 번 받지 않도록 메모리에 잠깐 담아 둔다.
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
        if (!data) throw new Error("갤러리 정보를 읽지 못했습니다.");
        this.galleryCachePut(path, data);
        return data;
    }

    async getDetail(url) {
        const path = this.detailPath(url);
        if (!path) throw new Error("잘못된 갤러리 주소입니다.");
        const data = await this.galleryData(path);
        const photos = data.photos || [];
        const chapters = [{
            name: photos.length ? "사진 " + photos.length + "장" : "전체 사진",
            url: path, dateUpload: null, scanlator: null
        }];
        const summary = [];
        if (photos.length) summary.push("사진: " + photos.length + "장");
        if (data.extra) summary.push(data.extra);
        if (data.description) summary.push(data.description);
        return {
            name: data.name || "제목 없음",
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
        if (!path) throw new Error("잘못된 갤러리 주소입니다.");
        const data = await this.galleryData(path);
        const photos = data.photos || [];
        if (!photos.length) throw new Error("이 갤러리에서 사진을 찾을 수 없습니다.");
        const pageUrl = this.urlOf(path);
        const headers = { "User-Agent": USER_AGENT, "Referer": pageUrl, "Accept": IMAGE_ACCEPT };
        return photos.map(u => ({ url: u, headers: headers }));
    }

    // 기본 detailPath: 사이트가 정규화하지 않으면 받은 주소의 경로를 그대로 쓴다.
    detailPath(url) {
        let p = String(url || "").trim();
        if (!p) return "";
        p = pathOf(p);
        return p || "";
    }

    // 제한된 동시 실행(기본 3개)으로 비동기 작업을 처리한다(쪽 미리 받기용).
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

    // 목록 경로를 만드는 기본 규칙. 사이트별로 덮어쓴다.
    listPath(cat, page, kind) { return "/"; }
    searchPath(query, page) { return "/"; }

    getPopular(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("잘못된 쪽 번호입니다.");
        const cat = this.defaultCategory();
        return this.fetchListing(this.listPath(cat, page, "popular"));
    }

    getLatestUpdates(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("잘못된 쪽 번호입니다.");
        const cat = this.defaultCategory();
        return this.fetchListing(this.listPath(cat, page, "latest"));
    }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("잘못된 쪽 번호입니다.");
        const q = clean(query).slice(0, 80);
        if (q) return this.fetchListing(this.searchPath(q, page));
        const cat = this.pickFilterCategory(filters) || this.defaultCategory();
        return this.fetchListing(this.listPath(cat, page, "latest"));
    }
}


// 사이트별 설정: CosplayRule34 (cosplayrule34.com — 코스프레·rule34 유출 사진 갤러리)
// 2026-12-24 기준 홈·목록·상세는 HTTP 200 이지만 Cloudflare 관리 챌린지가 간헐적으로 뜬다.
// HTML 요청은 Referer 를 붙이고, 403/챌린지면 앱 WebView 로 한 번 더 받는다(WEBVIEW_FALLBACK).
const ACCEPT_LANGUAGE = "en-US,en;q=0.9";
const WEBVIEW_FALLBACK = true;
const SITE_TIMEOUT = 15;
const SITE_BASE_SUMMARY = "비워 두면 기본 주소(https://cosplayrule34.com)를 씁니다";
const SITE_BASE_HINT = "예: https://cosplayrule34.com";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 분류 슬러그 (예: cosplay, asian). /category/<슬러그> 목록을 씁니다";
const SITE_CUSTOM_HINT = "CosplayRule34 분류 슬러그(예: cosplay, asian)를 쉼표(,)로 구분해 적으세요.";
const SITE_DEFAULT_CATEGORY = "";
// [필터 값, 표시 이름] — 2026-12-24 홈 분류(/category/<슬러그>) 기준.
const SITE_CATEGORIES = [
    ["", "최신 사진"],
    ["cosplay", "Cosplay"],
    ["asian", "Asian"],
    ["thots", "Onlyfans"],
    ["tiktok", "TikTok"],
    ["art", "Art"],
    ["celebs", "Celebs"],
    ["erotic", "Erotic"],
    ["tattoo", "Tattoo"],
    ["dark", "Dark"],
    ["fitness", "Fitness"],
    ["porno", "Porno"],
    ["amateur", "Amateur"]
];

class DefaultExtension extends BaseExtension {
    detailPath(url) {
        const p = pathOf(url);
        const m = /^\/post\/(\d+)(?:\?.*)?$/.exec(p);
        return m ? "/post/" + m[1] : "";
    }

    listPath(cat, page, kind) {
        if (cat) return "/category/" + encodeURIComponent(cat) + "?page=" + page;
        if (kind === "popular") return page > 1 ? "/top?page=" + page : "/top";
        return "/?page=" + page;
    }

    searchPath(query, page) {
        return "/search/" + encodeURIComponent(query) + (page > 1 ? "?page=" + page : "");
    }

    nextExists(doc, pageUrl) {
        const m = /[?&]page=(\d+)/.exec(pageUrl);
        const next = (m ? Number(m[1]) : 1) + 1;
        const re = new RegExp("[?&]page=" + next + "(?:&|$)");
        for (const a of doc.select("a[href]")) {
            if (re.test(attr(a, "href"))) return true;
        }
        return false;
    }

    parseListing(doc, pageUrl) {
        const list = [];
        for (const it of doc.select("div.grid-item")) {
            const a = it.selectFirst("a[href^='/post/']");
            if (!a) continue;
            const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
            if (!/^\/post\/\d+$/.test(link)) continue;
            let name = nodeText(a);
            if (!name) name = link;
            let imageUrl = "";
            const style = attr(it, "style");
            const m = /background-image:\s*url\((['"]?)([^)'"]+)\1\)/i.exec(style);
            if (m) {
                try { imageUrl = absoluteUrl(m[2], pageUrl); } catch (e) { imageUrl = ""; }
            }
            list.push({ name: name, link: link, imageUrl: imageUrl });
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    // 페이지 스크립트의 const/let 이름 = 값; 에서 값을 읽는다.
    scriptConst(doc, name) {
        const re = new RegExp("(?:const|let|var)\\s+" + name + "\\s*=\\s*([^;\\n]+);");
        for (const sc of doc.select("script")) {
            const m = re.exec(String(sc.text || ""));
            if (m) return m[1].trim();
        }
        return "";
    }

    jsScalar(raw) {
        const s = String(raw || "").trim();
        if ((s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') || (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'")) {
            return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
        }
        return s;
    }

    photoIndex(url) {
        const m = /(\d+)\.[A-Za-z0-9]+(?:[?#].*)?$/.exec(String(url || ""));
        return m ? Number(m[1]) : 0;
    }

    // 사이트는 처음 2장만 HTML 에 넣고 나머지는 스크롤할 때 /cms/load-more-photos.php 로
    // 불러온다(로그인 불필요, 페이지 스크립트에 적힌 공개 값 그대로 POST). 같은 방법으로
    // 남은 사진을 끝까지 받아 모든 공개 사진을 보여준다.
    async loadRemainingPhotos(doc, pageUrl, photos) {
        const albumRaw = this.scriptConst(doc, "albumId");
        const ownerRaw = this.scriptConst(doc, "ownerId");
        const totalRaw = this.scriptConst(doc, "totalPhotos");
        const initialRaw = this.scriptConst(doc, "initialPhotos");
        const perRaw = this.scriptConst(doc, "photosPerLoad");
        const dlRaw = this.scriptConst(doc, "download");
        const dlIdRaw = this.scriptConst(doc, "downloadId");
        const titleRaw = this.scriptConst(doc, "title");
        if (!albumRaw || !totalRaw) return;
        const total = Math.min(Number(totalRaw) || 0, 300);
        const perLoad = Number(perRaw) > 0 ? Number(perRaw) : 10;
        const initial = Number(initialRaw) > 0 ? Number(initialRaw) : photos.length;
        let counter = Number(this.scriptConst(doc, "counter")) || 3;
        let offset = initial;
        for (let guard = 0; guard < 30 && offset < total; guard++) {
            const limit = Math.min(perLoad, total - offset);
            let res;
            try {
                res = await this.client.post(this.urlOf("/cms/load-more-photos.php"), {
                    "User-Agent": USER_AGENT,
                    "Accept": "application/json, text/plain, */*",
                    "Content-Type": "application/json",
                    "Referer": pageUrl,
                    "Origin": this.baseUrl,
                    "Accept-Language": ACCEPT_LANGUAGE
                }, {
                    album_id: this.jsScalar(albumRaw),
                    owner_id: this.jsScalar(ownerRaw),
                    download: Number(dlRaw) || 0,
                    download_id: Number(dlIdRaw) || 0,
                    offset: offset,
                    limit: limit,
                    title: this.jsScalar(titleRaw),
                    counter: counter
                });
            } catch (e) { break; }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            if (status < 200 || status >= 300) break;
            let data;
            try { data = JSON.parse(String((res && res.body) || "")); } catch (e) { break; }
            const arr = (data && data.photos) || [];
            if (!arr.length) break;
            for (const p of arr) {
                if (p && typeof p.counter === "number" && p.counter) counter = p.counter;
                const html = String((p && p.html) || "");
                if (html.indexOf("photo-item") < 0) continue;
                const d = new Document(html);
                for (const a of d.select("a[data-fancybox='gallery'][href]")) {
                    const abs = absoluteUrl(attr(a, "href"), pageUrl);
                    if (/^https?:\/\//i.test(abs) && photos.indexOf(abs) < 0) photos.push(abs);
                }
            }
            offset += arr.length;
            if (arr.length < limit) break;
        }
    }

    async parseGallery(doc, pageUrl, path) {
        const h1 = nodeText(doc.selectFirst("h1"));
        let name = "";
        let total = 0;
        // 페이지 안 스크립트의 const title = "..." 에 앨범 제목이 들어 있다.
        for (const sc of doc.select("script")) {
            const m = /(?:const|let)\s+title\s*=\s*"([^"]+)"/.exec(String(sc.text || ""));
            if (m && m[1]) { name = clean(m[1]); break; }
        }
        const tm = /(\d+)\s+leaked photos?/i.exec(h1);
        if (tm) total = Number(tm[1]);
        if (!name) {
            for (const img of doc.select("#photo-container img, .photo-item img")) {
                const alt = clean(attr(img, "alt")).replace(/\s*-\s*\d+$/, "");
                if (alt) { name = alt; break; }
            }
        }
        if (!name) name = h1.replace(/^Model\s+/i, "").replace(/\s*[-–]\s*\d+\s+leaked photos?.*$/i, "").trim();
        if (!name) throw new Error("갤러리 제목을 찾을 수 없습니다.");
        const photos = [];
        for (const a of doc.select("#photo-container a[data-fancybox='gallery'], .photo-item a[data-fancybox='gallery']")) {
            const raw = attr(a, "href");
            if (!raw) continue;
            const abs = absoluteUrl(raw, pageUrl);
            if (/^https?:\/\//i.test(abs) && photos.indexOf(abs) < 0) photos.push(abs);
        }
        if (photos.length) await this.loadRemainingPhotos(doc, pageUrl, photos);
        photos.sort((a, b) => this.photoIndex(a) - this.photoIndex(b));
        const genre = [];
        for (const a of doc.select("a[href^='/cosplay/'], a[href^='/fandom/']")) {
            const t = nodeText(a);
            if (t && genre.indexOf(t) < 0 && t.length <= 40) genre.push(t);
        }
        let extra = "";
        if (total && photos.length && total > photos.length)
            extra = "공개 사진 " + photos.length + "장 (사이트 표기 " + total + "장)";
        else if (total && photos.length >= total)
            extra = "전체 " + total + "장";
        return { name: name, photos: photos, genre: genre, extra: extra };
    }
}
