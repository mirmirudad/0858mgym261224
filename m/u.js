const mangayomiSources = [{
    "id": 581168071,
    "name": "3600000 Beauty",
    "lang": "ja",
    "baseUrl": "https://3600000.xyz",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/u.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "3600000.xyz(3600000 Beauty, WordPress 사진집 갤러리)의 성인(NSFW) 사진 갤러리 확장입니다. 목록은 최신(/page/N/)과 분류(/category/<슬러그>/page/N/)를 쓰고, 상세 사진(reiobox.top 호스팅 WebP)을 순서대로 보여줍니다. 2026-12-24 기준 서버·브라우저에서 목록·상세는 정상이지만, 사이트 내 검색(?s=)과 태그 페이지는 서버 메모리 초과(PHP Fatal error)로 열리지 않아 검색어를 입력하면 안내 오류를 띄우고 검색 필터의 '분류'나 소스 설정의 '기본 카테고리'로 찾도록 했습니다. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 소스 설정에 '기본 카테고리'(분류)와 '사용자 정의 카테고리'(분류 슬러그)를 두었고, 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다. 0.1.1: 목록에 같은 사진집이 -2, -3… 접미사만 다른 게시물로 여러 번 재게시되어 같은 썸네일이 반복되던 문제를 고쳤습니다(한 쪽 안의 같은 표지·제목 중복 제거, 앞 쪽에서 이미 보여 준 표지는 다음 쪽에서 건너뜀, 중복만 있는 쪽은 자동으로 다음 쪽을 읽음). 또 원본 서버가 PHP 메모리 부족으로 빈 페이지·Fatal error를 내거나 Cloudflare 521(원본 서버 연결 거부)을 돌려줄 때 잠시 기다렸다가 캐시를 우회해 다시 받아 보고, 계속 실패하면 원인을 알려 주는 한국어 오류를 띄웁니다."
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


// 사이트별 설정: 3600000 Beauty (3600000.xyz — WordPress 사진집 갤러리, 사진은 reiobox.top·wakobox.top·karubox.top)
// 2026-12-24 확인: 사이트 내 검색(?s=…)과 태그 페이지는 WordPress 서버 메모리 초과(PHP Fatal error)로 열리지 않는다.
// 2026-12-26 0.1.1:
//  - 목록에 같은 사진집이 -2, -3… 접미사만 붙은 별도 게시물로 여러 번 재게시되어 같은 썸네일이 반복되던 문제를 고쳤다.
//    한 쪽 안의 같은 표지(또는 제목) 중복을 빼고, 앞 쪽에서 이미 보여 준 표지는 다음 쪽에서 건너뛴다. 중복만 있는 쪽은 자동으로 다음 쪽을 읽는다.
//  - 원본 서버가 PHP 메모리 부족(128MB)으로 빈 200 응답·Fatal error 페이지를 내보내거나, Cloudflare가 521(원본 서버 연결 거부)을
//    간헐적으로 돌려준다. 520~526·5xx·빈 본문·Fatal error는 잠시 기다렸다가(두 번째 시도부터 캐시 우회 쿼리) 다시 받아 보고,
//    계속 실패하면 원인을 알려 주는 한국어 오류를 띄운다.
const ACCEPT_LANGUAGE = "ja-JP,ja;q=0.9,en;q=0.7";
const WEBVIEW_FALLBACK = false;
const SITE_TIMEOUT = 15;
const SITE_BASE_SUMMARY = "비워 두면 기본 주소(https://3600000.xyz)를 씁니다";
const SITE_BASE_HINT = "예: https://3600000.xyz";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 분류 슬러그 (예: cosplay, gravure). /category/<슬러그> 목록을 씁니다";
const SITE_CUSTOM_HINT = "3600000 분류 슬러그(예: cosplay, gravure)를 쉼표(,)로 구분해 적으세요.";
const SITE_DEFAULT_CATEGORY = "";
// [필터 값, 표시 이름] — 2026-12-24 홈 분류(/category/<슬러그>) 기준.
const SITE_CATEGORIES = [
    ["", "최신 사진집"],
    ["gravure", "Gravure"],
    ["korea", "Korea"],
    ["cosplay", "Cosplay"],
    ["japan", "Japan"],
    ["thailand", "Thailand"],
    ["chinese", "Chinese"],
    ["china", "China"],
    ["aidol", "Aidol"],
    ["magazine", "Magazine"],
    ["photobook", "Photobook"],
    ["western", "Western"],
    ["uncategorized", "미분류"]
];

// 원본 서버가 잠깐 끊기거나 Cloudflare가 원본 오류를 돌려줄 때 다시 시도할 HTTP 상태.
// 520~526은 Cloudflare가 원본 서버를 불러내지 못했다는 뜻이다(521 = Web Server Is Down).
const RETRY_HTTP = [408, 425, 429, 500, 502, 503, 504, 520, 521, 522, 523, 524, 525, 526];
const FETCH_ATTEMPTS = 3;
// 이미 본 목록 표지 기록(쪽 넘김 중복 방지)을 유지하는 시간.
const SEEN_TTL = 45 * 60 * 1000;
const SEEN_MAX = 300;

class DefaultExtension extends BaseExtension {
    detailPath(url) {
        let p = pathOf(url);
        if (!p) return "";
        p = p.replace(/[?#].*$/, "");
        if (p === "/" || /^\/(category|tag|tags|page|author|wp-json|wp-content|feed)\//i.test(p)) return "";
        if (!p.endsWith("/")) p += "/";
        return p;
    }

    listPath(cat, page, kind) {
        if (cat) return "/category/" + encodeURIComponent(cat) + "/" + (page > 1 ? "page/" + page + "/" : "");
        return page > 1 ? "/page/" + page + "/" : "/";
    }

    searchPath(query, page) { return "/"; }

    // WordPress 검색이 서버 오류로 깨져 있어 검색어가 있으면 분류 필터를 쓰도록 안내한다.
    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("잘못된 쪽 번호입니다.");
        const q = clean(query).slice(0, 60);
        if (!q) return super.search(query, page, filters);
        throw new Error("이 사이트의 WordPress 검색(?s=)은 서버 메모리 오류로 열리지 않습니다. 검색어를 지우고 검색 필터의 '분류'나 소스 설정의 '기본 카테고리'에서 원하는 분류(예: gravure, cosplay, korea)를 골라 주세요.");
    }

    // ---------------------------------------------------------------- 원본 서버 오류 대응

    sleep(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    // Cloudflare 캐시에 깨진(빈) 응답이 남아 있을 때, 쿼리를 붙여 캐시를 건너뛰고 원본에서 다시 받는다.
    cacheBustUrl(url, attempt) {
        const sep = url.indexOf("?") >= 0 ? "&" : "?";
        return url + sep + "_z=" + Date.now().toString(36) + attempt;
    }

    // 페이지가 정상 HTML 이 아니라 빈 응답이거나 PHP Fatal error(메모리 초과 등)인지 본다.
    isBrokenBody(body) {
        const s = String(body === undefined || body === null ? "" : body);
        if (s.replace(/\s+/g, "").length < 400) return true;
        return /Allowed memory size|memory exhausted|Fatal error|<b>Fatal error<\/b>|wp-die-message/i.test(s);
    }

    async fetchHtml(pathOrUrl, opts) {
        opts = opts || {};
        const url = /^https?:\/\//i.test(pathOrUrl) ? encodeUrl(pathOrUrl) : this.urlOf(pathOrUrl);
        if (!opts.fresh) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        const headers = this.pageHeaders(opts.referer || (this.baseUrl + "/"));
        let lastStatus = 0;
        let lastBroken = 0; // 1 = 빈 응답, 2 = Fatal error/메모리 초과
        let networkFailed = false;

        for (let attempt = 0; attempt < FETCH_ATTEMPTS; attempt++) {
            const target = attempt === 0 ? url : this.cacheBustUrl(url, attempt);
            let res;
            try {
                res = await this.client.get(target, headers);
            } catch (e) {
                networkFailed = true;
                if (attempt < FETCH_ATTEMPTS - 1) { await this.sleep(900 + attempt * 800); continue; }
                break;
            }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            lastStatus = status;
            networkFailed = false;
            if (status >= 200 && status < 300) {
                if (CHALLENGE_RE.test(body)) throw new Error(this.blockedError(status));
                if (!this.isBrokenBody(body)) {
                    this.htmlCachePut(url, body);
                    return body;
                }
                lastBroken = /Allowed memory size|memory exhausted|Fatal error/i.test(body) ? 2 : 1;
                if (attempt < FETCH_ATTEMPTS - 1) { await this.sleep(900 + attempt * 800); continue; }
                break;
            }
            if (status === 404) throw new Error("페이지를 찾을 수 없습니다 (HTTP 404).");
            if (status === 403) throw new Error(this.blockedError(status));
            if (RETRY_HTTP.indexOf(status) < 0 || attempt === FETCH_ATTEMPTS - 1) break;
            await this.sleep(900 + attempt * 800);
        }

        if (lastBroken === 2) {
            throw new Error("3600000.xyz 서버가 메모리 부족(PHP Fatal error)으로 페이지를 내보내지 못했습니다. 사이트 원본 서버 문제라 잠시 뒤 다시 시도해 주세요.");
        }
        if (lastBroken === 1) {
            throw new Error("3600000.xyz 서버가 빈 페이지를 보냈습니다. 사이트 원본 서버가 일시적으로 불안정하니 잠시 뒤 다시 시도해 주세요.");
        }
        if (lastStatus === 521) {
            throw new Error("3600000.xyz 원본 서버가 응답하지 않습니다 (HTTP 521 · Cloudflare Web Server Is Down). 사이트 서버가 잠시 내려간 상태라 잠시 뒤 다시 시도해 주세요.");
        }
        if (lastStatus >= 500) {
            throw new Error("3600000.xyz 서버가 일시적으로 응답하지 않습니다 (HTTP " + lastStatus + "). 잠시 뒤 다시 시도해 주세요.");
        }
        if (networkFailed) throw new Error(this.connectionError());
        throw new Error("사이트 요청에 실패했습니다 (HTTP " + lastStatus + ").");
    }

    // ---------------------------------------------------------------- 목록 중복 정리

    // 같은 사진집이 -2, -3… 으로 재게시되어도 표지 파일 이름은 같다. 표지가 없으면 제목으로 비교한다.
    cardKey(card) {
        const img = String((card && card.imageUrl) || "").split("#")[0].split("?")[0];
        if (img && img.indexOf("blank") < 0 && img.indexOf("data:") !== 0) {
            const name = img.substring(img.lastIndexOf("/") + 1).toLowerCase();
            if (name) return "i:" + name;
            return "i:" + img.toLowerCase();
        }
        return "n:" + clean(card && card.name).toLowerCase();
    }

    // "/page/3/" → {base:"/", page:3}, "/category/cosplay/page/2/" → {base:"/category/cosplay", page:2}
    listingParts(path) {
        let p = String(path || "/").trim() || "/";
        if (p.charAt(0) !== "/") p = "/" + p;
        p = p.replace(/[?#].*$/, "");
        let page = 1;
        let base = p;
        const m = /^(.*?)\/?page\/(\d+)\/?$/.exec(p);
        if (m) {
            base = m[1] || "/";
            page = Number(m[2]) || 1;
        }
        base = base.replace(/\/+$/, "");
        if (!base) base = "/";
        return { base: base, page: page < 1 ? 1 : page };
    }

    listingPathFor(base, page) {
        if (base === "/") return page > 1 ? "/page/" + page + "/" : "/";
        return base + "/" + (page > 1 ? "page/" + page + "/" : "");
    }

    seenKey(base) {
        return "seen_" + String(base).replace(/[^a-zA-Z0-9]+/g, "_").slice(0, 80);
    }

    seenLoad(key) {
        const raw = this.prefString(key);
        if (!raw) return null;
        try {
            const data = JSON.parse(raw);
            if (!data || !data.keys || !data.keys.length) return null;
            if (data.t && Date.now() - data.t > SEEN_TTL) return null;
            return data;
        } catch (e) { return null; }
    }

    seenSave(key, page, keys) {
        const value = { t: Date.now(), page: page, keys: keys.slice(-SEEN_MAX) };
        this.setPrefString(key, JSON.stringify(value));
    }

    // 한 쪽 안의 같은 표지·제목 중복을 빼고, 앞 쪽들에서 이미 보여 준 표지는 건너뛴다.
    // 건너뛴 결과 새 카드가 하나도 없으면 다음 쪽을 이어서 읽는다(최대 3쪽 시도).
    async fetchListing(path) {
        const parts = this.listingParts(path);
        const skey = this.seenKey(parts.base);
        let page = parts.page;
        let seen = [];
        if (page > 1) {
            const prev = this.seenLoad(skey);
            if (prev) seen = prev.keys.slice();
        }
        const seenMap = {};
        for (const k of seen) seenMap[k] = true;

        let result = { list: [], hasNextPage: false };
        for (let tries = 0; tries < 3; tries++) {
            const p = this.listingPathFor(parts.base, page);
            const url = this.urlOf(p);
            const html = await this.fetchHtml(url);
            const doc = new Document(html);
            const res = this.parseListing(doc, url) || { list: [], hasNext: false };
            const cards = uniqueCards(res.list || []);
            const fresh = [];
            for (const c of cards) {
                const ck = this.cardKey(c);
                if (seenMap[ck]) continue;
                seenMap[ck] = true;
                seen.push(ck);
                fresh.push(c);
            }
            const hasNext = !!res.hasNext && cards.length > 0;
            this.seenSave(skey, page, seen);
            result = { list: fresh, hasNextPage: hasNext && fresh.length > 0 };
            if (fresh.length > 0 || !hasNext) break;
            page++;
        }
        return result;
    }

    // ---------------------------------------------------------------- HTML 해석

    nextExists(doc, pageUrl) {
        const m = /\/page\/(\d+)\//.exec(pageUrl);
        const next = (m ? Number(m[1]) : 1) + 1;
        const re = new RegExp("/page/" + next + "/");
        for (const a of doc.select("a[href]")) {
            if (re.test(attr(a, "href"))) return true;
        }
        return false;
    }

    cardImage(img) {
        let raw = attr(img, "file");
        if (!raw || raw.indexOf("blank") >= 0) raw = attr(img, "data-src");
        if (!raw || raw.indexOf("blank") >= 0) raw = attr(img, "src");
        if (!raw || raw.indexOf("blank") >= 0 || raw.indexOf("data:") === 0) return "";
        return raw;
    }

    parseListing(doc, pageUrl) {
        const list = [];
        for (const art of doc.select("article")) {
            const a = art.selectFirst(".entry-title a") || art.selectFirst("h2 a[rel='bookmark']");
            if (!a) continue;
            const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
            if (!link || link === "/") continue;
            let name = nodeText(a);
            const img = art.selectFirst("img");
            if (!name && img) name = clean(attr(img, "alt"));
            if (!name) name = link;
            let imageUrl = "";
            if (img) {
                const raw = this.cardImage(img);
                try { imageUrl = raw ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
            }
            list.push({ name: name, link: link, imageUrl: imageUrl });
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    async parseGallery(doc, pageUrl, path) {
        let name = nodeText(doc.selectFirst(".entry-title")) || nodeText(doc.selectFirst("h1"));
        if (!name) name = nodeText(doc.selectFirst("title")).replace(/\s*[–-]\s*3600000 Beauty.*$/i, "");
        if (!name) throw new Error("갤러리 제목을 찾을 수 없습니다.");
        const photos = [];
        for (const img of doc.select("img")) {
            const raw = this.cardImage(img);
            if (!raw) continue;
            if (raw.indexOf("gravatar") >= 0 || raw.indexOf("gravatar.com") >= 0) continue;
            if (!/\.(jpe?g|png|webp|gif|avif)(?:\?|$)/i.test(raw)) continue;
            let abs;
            try { abs = absoluteUrl(raw, pageUrl); } catch (e) { continue; }
            if (/^https?:\/\//i.test(abs) && photos.indexOf(abs) < 0) photos.push(abs);
        }
        const genre = [];
        for (const a of doc.select("a[href*='/category/']")) {
            const t = nodeText(a);
            if (t && genre.indexOf(t) < 0 && t.length <= 30) genre.push(t);
        }
        return { name: name, photos: photos, genre: genre };
    }
}
