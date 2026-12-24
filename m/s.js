const mangayomiSources = [{
    "id": 369527889,
    "name": "Hentai Cosplay",
    "lang": "en",
    "baseUrl": "https://hentai-cosplay-xxx.com",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/s.png",
    "version": "0.1.3",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "hentai-cosplay-xxx.com(Hentai Cosplay)의 성인(NSFW) 코스프레 사진 갤러리 확장입니다. 목록은 최신(/search/), 인기(/ranking/, /ranking-download/, /ranking-like), 사용자 정의 tag:<태그> 목록과 검색(/search/keyword/<검색어>/)을 쓰고, 상세의 원본 사진(static*.hentai-cosplay-xxx.com)을 순서대로 보여줍니다. 0.1.1: 목록 선택자를 넓히고, Cloudflare 확인·차단 등으로 목록을 받지 못했을 때 빈 목록 대신 이유를 알려주는 오류를 띄웁니다. 2026-12-24 기준 서버 curl 에서 Cloudflare 관리 챌린지(HTTP 403)가 떴고 실제 브라우저(일본 경유)로는 정상 열렸습니다. 목록·상세 요청이 403/챌린지면 앱 WebView 로 한 번 더 받습니다. 사진 CDN 도 Cloudflare 챌린지를 걸면 앱에서 사진이 보이지 않으니 VPN 이나 앱 설정의 출구 노드를 켜 주세요. 0.1.2: 최신 목록 HTML 의 추가 ul#image-list 블록(사이드바 위젯 빈 자리 템플릿 /image/side-recent-1/ 등)이 가짜 카드로 끼어들어, 그 카드를 누르면 Page not found 페이지에서 '사진을 찾을 수 없습니다' 오류가 나던 문제를 고쳤습니다(본 목록 첫 ul#image-list 만 읽고 side- 주소는 건너뜀). 사이트 머리글 h1(Hentai Cosplay)을 게시물 제목으로 오인하지 않고, 사진이 없는 페이지는 이유를 분명히 알려줍니다. 0.1.3에서는 목록에서 /image/ 게시물 링크가 가장 많은 ul#image-list 를 본 목록으로 고르고, 게시물 제목이 h2·h1 에 없으면 <title> 에서 사이트 이름을 떼어 읽으며, 본문 사진 선택자를 넓혔습니다. 빈 자리 표시 카드(/image/side-recent-N/)나 삭제된 게시물 주소를 열면 목록을 새로고침하라는 안내를 띄웁니다. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다."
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


// 사이트별 설정: Hentai Cosplay (hentai-cosplay-xxx.com — 코스프레 사진 갤러리)
// 2026-12-24 기준 서버 curl 은 Cloudflare 관리 챌린지(HTTP 403)를 주지만 실제 브라우저로는 정상 열린다.
// HTML 요청은 Client → 403/챌린지면 앱 WebView 로 한 번 더 받는다(WEBVIEW_FALLBACK).
const ACCEPT_LANGUAGE = "en-US,en;q=0.9,ja;q=0.6";
const WEBVIEW_FALLBACK = true;
const SITE_TIMEOUT = 15;
const SITE_BASE_SUMMARY = "비워 두면 기본 주소(https://hentai-cosplay-xxx.com)를 씁니다";
const SITE_BASE_HINT = "예: https://hentai-cosplay-xxx.com";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 태그·검색어 (예: tag:Cosplay, keyword:Byoru). 태그는 /search/tag/<태그> 목록";
const SITE_CUSTOM_HINT = "tag:<태그> 또는 keyword:<검색어> 형식으로 쉼표(,)로 구분해 적으세요. 예: tag:Cosplay, keyword:enako";
const SITE_DEFAULT_CATEGORY = "";
// [필터 값, 표시 이름]
const SITE_CATEGORIES = [
    ["", "최신 이미지"],
    ["ranking", "인기 게시물"],
    ["ranking-download", "다운로드 랭킹"],
    ["ranking-like", "좋아요 랭킹"]
];

class DefaultExtension extends BaseExtension {
    detailPath(url) {
        const p = pathOf(url);
        if (!/^\/image\/[^\/?#]+\/?/i.test(p)) return "";
        let out = p.replace(/[?#].*$/, "");
        if (out.charAt(out.length - 1) !== "/") out += "/";
        return out;
    }

    pageSuffix(page) {
        return page > 1 ? "page/" + page + "/" : "";
    }

    listPath(cat, page, kind) {
        if (!cat) {
            const base = kind === "popular" ? "/ranking/" : "/search/";
            return base + this.pageSuffix(page);
        }
        if (cat === "ranking" || cat === "ranking-download" || cat === "ranking-like")
            return "/" + cat + "/" + this.pageSuffix(page);
        if (cat.indexOf("tag:") === 0)
            return "/search/tag/" + encodeURIComponent(cat.slice(4).trim()) + "/" + this.pageSuffix(page);
        const kw = cat.indexOf("keyword:") === 0 ? cat.slice(8).trim() : cat;
        return "/search/keyword/" + encodeURIComponent(kw) + "/" + this.pageSuffix(page);
    }

    searchPath(query, page) {
        return "/search/keyword/" + encodeURIComponent(query) + "/" + this.pageSuffix(page);
    }

    nextExists(doc, pageUrl) {
        const m = /\/page\/(\d+)\//.exec(pageUrl);
        const next = (m ? Number(m[1]) : 1) + 1;
        const re = new RegExp("/page/" + next + "/");
        for (const a of doc.select("a[href]")) {
            if (re.test(attr(a, "href"))) return true;
        }
        return false;
    }

    emptyListError() {
        return "Hentai Cosplay 목록을 받지 못했습니다. Cloudflare 확인 페이지이거나 사이트가 차단한 상태입니다. VPN이나 앱 설정의 출구 노드를 켜고 다시 시도해 주세요 (HTTP 403).";
    }

    parseListing(doc, pageUrl) {
        const list = [];
        const seen = {};
        const add = function (link, name, imageUrl) {
            if (!link || seen[link]) return;
            // 0.1.2: 페이지 아래 사이드바 위젯(최근 본 글·인기 등)은 서버 HTML 에 빈 자리 표시 템플릿 카드
            // (/image/side-recent-1/ 등)를 두고 JS 로 채운다. 그대로 두면 목록에 가짜 카드가 끼어들어
            // 눌렀을 때 'Page not found' 페이지가 열리고 사진을 찾지 못한다.
            if (link.indexOf("/image/side-") === 0) return;
            seen[link] = true;
            list.push({ name: name || link, link: link, imageUrl: imageUrl || "" });
        };
        // 0.1.2: 이 사이트는 ul#image-list 블록을 여러 개 둔다(본 목록 + 사이드바 목록).
        // 0.1.3: 첫 번째 블록을 그대로 믿지 않고, /image/ 게시물 링크(빈 자리 카드 /image/side-* 제외)가
        // 가장 많은 ul#image-list 를 본 목록으로 고른다.
        const lists = doc.select("ul#image-list");
        let rows = [];
        if (lists.length) {
            let best = null, bestN = 0;
            for (const ul of lists) {
                let n = 0;
                for (const a of ul.select("a[href]")) {
                    const l = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
                    if (l.indexOf("/image/") === 0 && l.indexOf("/image/side-") !== 0) n++;
                }
                if (n > bestN) { bestN = n; best = ul; }
            }
            rows = best ? best.select("li") : [];
        }
        const items = rows.length ? rows : doc.select(".image-list-item");
        for (const it of items) {
            const a = it.selectFirst(".image-list-item-image a[href]") || it.selectFirst(".image-list-item-title a[href]") || it.selectFirst("a[href]");
            if (!a) continue;
            const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
            if (link.indexOf("/image/") !== 0) continue;
            const img = it.selectFirst("img");
            let name = nodeText(it.selectFirst(".image-list-item-title a")) || nodeText(it.selectFirst(".image-list-item-title"));
            if (!name && img) name = clean(attr(img, "alt"));
            let imageUrl = "";
            if (img) {
                const raw = attr(img, "data-src") || attr(img, "src");
                try { imageUrl = raw ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
            }
            add(link, name, imageUrl);
        }
        // 목록 틀이 바뀐 경우: 페이지 안의 /image/ 게시물 링크를 모두 모아 카드로 만든다.
        if (!list.length) {
            for (const a of doc.select("a[href*='/image/']")) {
                const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
                if (link.indexOf("/image/") !== 0) continue;
                const img = a.selectFirst("img");
                let name = nodeText(a);
                if (!name && img) name = clean(attr(img, "alt"));
                let imageUrl = "";
                if (img) {
                    const raw = attr(img, "data-src") || attr(img, "src");
                    try { imageUrl = raw ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
                }
                add(link, name, imageUrl);
            }
        }
        // 목록 화면이 아닌 HTML(Cloudflare 확인 페이지·차단 페이지·빈 응답)이면
        // 빈 목록을 조용히 돌려주지 않고 이유를 알려준다.
        if (!list.length) {
            const hasShell = doc.select("ul#image-list, #image-list, .image-list-item").length > 0;
            const hasLinks = doc.select("a[href]").length > 6;
            if (!hasShell || !hasLinks) throw new Error(this.emptyListError());
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    // 게시물 제목. 사이트 머리글의 h1("Hentai Cosplay")과 'Page not found' 안내는 게시물 제목이 아니다.
    galleryTitle(doc) {
        const h2 = nodeText(doc.selectFirst("h2"));
        if (h2) return h2;
        const h1s = doc.select("h1");
        for (const h of h1s) {
            const t = nodeText(h);
            if (!t) continue;
            if (/^hentai\s*cosplay$/i.test(t)) continue;
            if (t.toLowerCase().indexOf("not found") >= 0) return "";
            return t;
        }
        // 0.1.3: h2·h1 이 없는 레이아웃이면 <title> 에서 사이트 이름을 떼어 쓴다.
        // (Page not found 페이지의 <title> 은 "(1) New Message!" 처럼 게시물 제목이 아니다.)
        const title = clean(nodeText(doc.selectFirst("title"))).replace(/\s*-\s*Hentai Cosplay\s*$/i, "");
        if (!title) return "";
        if (/not found/i.test(title)) return "";
        if (/^(?:\d+\s*)?(?:new message|just a moment|attention required|access denied|please wait)/i.test(title)) return "";
        if (/^hentai\s*cosplay$/i.test(title)) return "";
        return title;
    }

    async parseGallery(doc, pageUrl, path) {
        const name = this.galleryTitle(doc);
        if (!name) {
            if (/^\/image\/side-/i.test(path)) {
                throw new Error("게시물을 찾지 못했습니다. 이 주소(" + path + ")는 사이트의 빈 자리 표시 카드(Page not found 페이지)입니다. 이전 목록에 남아 있던 카드일 수 있으니 목록을 새로고침한 뒤 실제 게시물을 다시 열어 주세요.");
            }
            throw new Error("게시물을 찾지 못했습니다. 삭제되었거나 잘못된 주소(Page not found)입니다. (주소 " + path + ")");
        }
        const photos = [];
        const pushPhoto = function (raw) {
            if (!raw) return;
            let abs;
            try { abs = absoluteUrl(raw, pageUrl); } catch (e) { return; }
            if (/^https?:\/\//i.test(abs) && photos.indexOf(abs) < 0) photos.push(abs);
        };
        const box = "#display_image_detail, [data-modal-gallery-image-container]";
        for (const a of doc.select("#display_image_detail a[data-modal-gallery-image-item], [data-modal-gallery-image-container] a[data-modal-gallery-image-item]")) {
            pushPhoto(attr(a, "href"));
        }
        if (!photos.length) {
            for (const a of doc.select("#display_image_detail a[href], [data-modal-gallery-image-container] a[href]")) {
                const raw = attr(a, "href");
                if (!/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(raw)) continue;
                pushPhoto(raw);
            }
        }
        if (!photos.length) {
            for (const img of doc.select("#display_image_detail img, [data-modal-gallery-image-container] img")) {
                const raw = attr(img, "data-src") || attr(img, "data-original") || attr(img, "src");
                if (!/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(raw)) continue;
                pushPhoto(raw);
            }
        }
        // 0.1.3: 화면 구조가 다른 게시물을 위한 넓은 폴백 — 본문 영역의 사진 링크·이미지.
        if (!photos.length) {
            for (const a of doc.select("a[data-modal-gallery-image-item][href]")) pushPhoto(attr(a, "href"));
        }
        if (!photos.length) {
            for (const a of doc.select(".article-fulltext a[href], main a[href]")) {
                const raw = attr(a, "href");
                if (/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(raw)) pushPhoto(raw);
            }
        }
        if (!photos.length) {
            for (const img of doc.select(".article-fulltext img, main img")) {
                const raw = attr(img, "data-src") || attr(img, "data-original") || attr(img, "src");
                if (!/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(raw)) continue;
                pushPhoto(raw);
            }
        }
        // 넓은 폴백에서 사이드바 추천 사진 등이 섞이면 첫 사진과 같은 업로드 폴더만 남긴다.
        if (photos.length > 1) {
            const first = photos[0];
            const dir = first.slice(0, first.lastIndexOf("/") + 1);
            const same = photos.filter(u => u.indexOf(dir) === 0);
            if (same.length && same.length < photos.length) {
                photos.length = 0;
                for (const u of same) photos.push(u);
            }
        }
        if (!photos.length) throw new Error("이 게시물에서 사진을 찾지 못했습니다. 사진이 없는 페이지이거나 사이트 화면 구조가 바뀐 경우입니다.");
        const genre = [];
        for (const a of doc.select("a[href^='/search/tag/']")) {
            const t = nodeText(a);
            if (t && genre.indexOf(t) < 0 && t.length <= 40) genre.push(t);
        }
        return { name: name, photos: photos, genre: genre };
    }
}
