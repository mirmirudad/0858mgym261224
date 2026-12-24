const mangayomiSources = [{
    "id": 193521506,
    "name": "Meijuntu",
    "lang": "zh-tw",
    "baseUrl": "https://meijuntu.com",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/q.png",
    "version": "0.1.3",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "meijuntu.com(俊美圖)의 성인(NSFW) 사진집 갤러리 확장입니다. 목록은 최신(/beauty/index-N.html), 熱門排行(/beauty/hot-N.html), 街拍(/street/), 帥哥(/handsome/), 사용자 정의 카테고리의 모델 슬러그(/model/<슬러그>.html)를 쓰고, 검색은 /search/?q= 가 넘어가는 모델 페이지를 읽습니다. 사진집 상세는 페이지당 사진 1장이고 파일 이름이 번호순(.../0001.webp …)이라, 첫 쪽과 마지막 쪽만 확인해 전체 사진 주소를 만들고(규칙이 다르면 남은 쪽을 모두 받음) 전 사진을 보여줍니다. 0.1.2: 街拍(/street/) 상세(.news-body, data-original)의 여러 장 사진을 읽고, 오래된 사진집에서 쪽 HTML을 5개씩 빠르게 받다가 사이트의 요청 제한(10초에 약 19~20번, HTTP 429)에 걸려 19장에서 멈추던 문제를 고쳤습니다(쪽 요청 0.65초 간격 + 429 시 Retry-After 뒤 재시도, 첫 두 쪽이 해시 파일명인 사진집 규칙 추가). 0.1.3: 쪽마다 파일명이 해시인 큰 사진집(예: 131쪽)을 0.65초 간격으로 한 번에 받으면 약 87초가 걸려 앱의 호출 제한 시간(40초)에 걸려 타임아웃 오류가 나던 문제를 고쳤습니다. 규칙을 추정할 수 없는 큰 사진집은 15쪽 이하 편(챕터)으로 나눠 각 편을 약 10초 안에 받고, 번호 규칙 사진집은 지금처럼 작품 하나에 한 편으로 전체 사진을 만듭니다. 사진은 s.wujituku.com·i.wujituku.com 에서 불러옵니다. 2026-12-24 기준 서버·브라우저에서 정상 동작을 확인했습니다. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다."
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


// 사이트별 설정: Meijuntu 俊美圖 (meijuntu.com — 중국 사진집 갤러리, 사진은 wujituku.com)
const ACCEPT_LANGUAGE = "zh-TW,zh;q=0.9,en;q=0.7";
const WEBVIEW_FALLBACK = false;
const SITE_TIMEOUT = 15;
const SITE_BASE_SUMMARY = "비워 두면 기본 주소(https://meijuntu.com)를 씁니다";
const SITE_BASE_HINT = "예: https://meijuntu.com";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 모델 슬러그 (예: zhizhibooty). /model/<슬러그>.html 목록을 씁니다";
const SITE_CUSTOM_HINT = "Meijuntu 모델 슬러그(예: zhizhibooty) 또는 model:<슬러그> 형식으로 쉼표(,)로 구분해 적으세요.";
const SITE_DEFAULT_CATEGORY = "";
// [필터 값, 표시 이름] — 2026-12-24 사이트 목록(/beauty/, /street/, /handsome/) 기준.
const SITE_CATEGORIES = [
    ["", "최신 사진집"],
    ["hot", "熱門排行"],
    ["street", "街拍美女"],
    ["handsome", "帥哥寫真"]
];
// 2026-12-24 실측: meijuntu.com HTML 쪽은 10초 안에 약 19~20번을 넘게 받으면
// Cloudflare 429(error code: 1015, Retry-After: 10)로 막는다.
// 그래서 쪽 HTML 요청은 0.65초 간격(약 15번/10초)으로만 보내고, 429가 오면 기다렸다 다시 보낸다.
const PAGE_MIN_INTERVAL_MS = 650;
const PAGE_RETRY_WAIT_MS = 10000;
const PAGE_MAX_TRIES = 5;
const PAGE_CONCURRENCY = 3;
const MAX_ALBUM_PAGES = 1000;
// 0.1.3: Mangayomi Glitch 는 확장 호출 하나(getDetail·getPageList)가 40초를 넘으면
// isolate 를 끊고 TimeoutException("타임아웃 에러")을 낸다(isolate_pool_glitch.dart requestTimeout=40s).
// 쪽마다 HTML 을 받아야 하는 사진집(해시 파일명 등 규칙을 추정할 수 없는 사진집)이 클 때
// 0.65초 간격으로 한 번에 다 받으면 131쪽 ≈ 87초가 걸려 반드시 시간 초과가 난다.
// 그래서 그런 사진집은 15쪽 이하짜리 편(챕터)으로 나눈다: 14×0.65초 + 요청 ≈ 10초 < 40초.
// 15쪽은 0.65초 간격에서도 10초에 16번 이하라 Cloudflare 한도(약 19~20번/10초) 안에 든다.
const CHAPTER_MAX_PAGES = 15;
// 같은 실행(워커) 안에서 getDetail → getPageList 로 이어질 때 다시 받지 않도록 잠깐 담아 둔다.
const HEAD_CACHE_TTL = 180000;
const HEAD_CACHE_MAX = 16;
const PAGE_HTML_CACHE_TTL = 120000;
const PAGE_HTML_CACHE_MAX = 48;
const PHOTO_CACHE_TTL = 180000;
const PHOTO_CACHE_MAX = 16;

class DefaultExtension extends BaseExtension {
    detailPath(url) {
        let p = pathOf(url);
        if (!p) return "";
        p = p.replace(/[?#].*$/, "");
        if (!/\.html$/i.test(p)) return "";
        return p;
    }

    listPath(cat, page, kind) {
        if (!cat) {
            if (kind === "popular") return "/beauty/hot-" + page + ".html";
            return page > 1 ? "/beauty/index-" + page + ".html" : "/beauty/index.html";
        }
        if (cat === "hot") return "/beauty/hot-" + page + ".html";
        if (cat === "street") return page > 1 ? "/street/index-" + page + ".html" : "/street/index.html";
        if (cat === "handsome") return page > 1 ? "/handsome/index-" + page + ".html" : "/handsome/index.html";
        let slug = cat.indexOf("model:") === 0 ? cat.slice(6).trim() : cat;
        if (/^[A-Za-z0-9_-]+$/.test(slug)) return page > 1 ? "/model/" + encodeURIComponent(slug) + "-" + page + ".html" : "/model/" + encodeURIComponent(slug) + ".html";
        return "/" + slug.replace(/^\/+/, "");
    }

    searchPath(query, page) {
        return "/search/?q=" + encodeURIComponent(query);
    }

    // 현재 목록 주소에서 다음 쪽 파일 이름을 만든다(index-2.html / hot-3.html / slug-2.html).
    nextPathFor(pageUrl) {
        let p = pathOf(pageUrl).replace(/[?#].*$/, "");
        let m = /^(.*\/)index(?:-(\d+))?\.html$/.exec(p);
        if (m) return m[1] + "index-" + ((m[2] ? Number(m[2]) : 1) + 1) + ".html";
        m = /^(.*\/)hot-(\d+)\.html$/.exec(p);
        if (m) return m[1] + "hot-" + (Number(m[2]) + 1) + ".html";
        m = /^(.*\/[^\/]+)-(\d+)\.html$/.exec(p);
        if (m) return m[1] + "-" + (Number(m[2]) + 1) + ".html";
        m = /^(.*\/model\/[^\/]+)\.html$/.exec(p);
        if (m) return m[1] + "-2.html";
        return "";
    }

    nextExists(doc, pageUrl) {
        const next = this.nextPathFor(pageUrl);
        if (!next) return false;
        for (const a of doc.select("a[href]")) {
            if (pathOf(attr(a, "href")).replace(/[?#].*$/, "") === next) return true;
        }
        return false;
    }

    parseListing(doc, pageUrl) {
        const list = [];
        for (const a of doc.select(".pic-list a[href$='.html'], .pic-list a[href]")) {
            const href = attr(a, "href");
            const link = pathOf(href).replace(/[?#].*$/, "");
            if (!/^\/(beauty|street|handsome|model)\/[^\/]+\.html$/.test(link)) continue;
            if (link.indexOf("/beauty/hot-") === 0 || link.indexOf("/beauty/index") === 0) continue;
            const img = a.selectFirst("img");
            let name = nodeText(a.selectFirst("p"));
            if (!name && img) name = clean(attr(img, "alt"));
            if (!name) name = link;
            let imageUrl = "";
            if (img) {
                const raw = attr(img, "data-src") || attr(img, "src");
                try { imageUrl = raw && raw.indexOf("loading") < 0 ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
            }
            list.push({ name: name, link: link, imageUrl: imageUrl });
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    // 사이트 HTML 요청은 0.65초 간격으로만 보낸다(429 방지). 모든 fetchHtml 호출이 이 간격을 지킨다.
    // 생명주기: 앱 런타임(flutter_qjs)은 QuickJS 전역에 setTimeout 을 심고(JavaScriptRuntime.init →
    // _setupSetTimeout) Mangayomi Glitch 의 JavascriptRuntimeGlitch 가 'SetTimeout' 채널을 Dart Timer 로
    // 처리한다. setTimeout 이 없는 런타임이라도 동작하도록, 그런 경우엔 짧게 자리에서 기다린다.
    sleep(ms) {
        const wait = Math.max(0, ms);
        if (typeof setTimeout === "function") return new Promise(r => setTimeout(r, wait));
        const end = Date.now() + wait;
        while (Date.now() < end) { }
        return Promise.resolve();
    }

    async waitForSlot() {
        const now = Date.now();
        const at = Math.max(now, this._nextSlotAt || 0);
        this._nextSlotAt = at + PAGE_MIN_INTERVAL_MS;
        if (at > now) await this.sleep(at - now);
    }

    async fetchHtml(pathOrUrl, opts) {
        const url = /^https?:\/\//i.test(pathOrUrl) ? encodeUrl(pathOrUrl) : this.urlOf(pathOrUrl);
        if (!(opts && opts.fresh)) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        await this.waitForSlot();
        try {
            return await super.fetchHtml(pathOrUrl, opts);
        } catch (e) {
            const msg = String((e && e.message) || e);
            if (msg.indexOf("HTTP 429") < 0) throw e;
            // 다른 앱/기기와 같은 IP 로 거의 동시에 요청해 429 가 오면 10초 뒤 한 번 더 시도한다.
            this._nextSlotAt = Math.max(this._nextSlotAt || 0, Date.now() + PAGE_RETRY_WAIT_MS + 250);
            await this.sleep(PAGE_RETRY_WAIT_MS + 250);
            await this.waitForSlot();
            return super.fetchHtml(pathOrUrl, opts);
        }
    }

    // 쪽 HTML 캐시(같은 워커 안에서 verifyDerived·다음 편 요청이 같은 쪽을 다시 받지 않게).
    pageHtmlGet(url) {
        const m = this._pageHtml;
        const e = m && m[url];
        if (!e) return null;
        if (Date.now() - e.t > PAGE_HTML_CACHE_TTL) { delete m[url]; return null; }
        e.t = Date.now();
        return e.h;
    }

    pageHtmlPut(url, html) {
        const m = this._pageHtml || (this._pageHtml = {});
        const keys = Object.keys(m);
        if (!(url in m) && keys.length >= PAGE_HTML_CACHE_MAX) {
            let old = keys[0], oldT = m[old].t;
            for (const k of keys) if (m[k].t < oldT) { old = k; oldT = m[k].t; }
            delete m[old];
        }
        m[url] = { h: html, t: Date.now() };
    }

    // 쪽 HTML 한 장을 받는다. 429(Cloudflare 1015)면 Retry-After(보통 10초)만큼 기다렸다 다시 보낸다.
    // 끝내 못 받으면 빈 문자열.
    async fetchPage(pathOrUrl) {
        const url = /^https?:\/\//i.test(pathOrUrl) ? encodeUrl(pathOrUrl) : this.urlOf(pathOrUrl);
        const hit = this.pageHtmlGet(url);
        if (hit !== null) return hit;
        for (let attempt = 0; attempt < PAGE_MAX_TRIES; attempt++) {
            await this.waitForSlot();
            let res = null;
            try { res = await this.prefetchClient.get(url, this.pageHeaders()); } catch (e) { res = null; }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            if (status >= 200 && status < 300 && body && !CHALLENGE_RE.test(body)) {
                this.pageHtmlPut(url, body);
                return body;
            }
            if (status === 404) return "";
            let wait = 800 * (attempt + 1);
            if (status === 429 || /error code:\s*1015/i.test(body)) {
                wait = PAGE_RETRY_WAIT_MS;
                const h = res && res.headers ? res.headers : {};
                const ra = Number(h["retry-after"] || h["Retry-After"] || h["Retry-after"] || 0);
                if (ra > 0 && ra <= 120) wait = ra * 1000;
            }
            this._nextSlotAt = Math.max(this._nextSlotAt || 0, Date.now() + wait + 250);
            if (attempt < PAGE_MAX_TRIES - 1) await this.sleep(wait + 250);
        }
        return "";
    }

    // 검색은 /search/?q= 가 모델 페이지(/model/<슬러그>.html)로 넘어가므로 그 페이지의 사진집 목록을 읽는다.
    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("잘못된 쪽 번호입니다.");
        const q = clean(query).slice(0, 60);
        if (!q) return super.search(query, page, filters);
        const url = this.urlOf(this.searchPath(q, page));
        const body = await this.fetchPage(url);
        if (!body) throw new Error("사이트 요청에 실패했습니다.");
        const doc = new Document(body);
        const parsed = this.parseListing(doc, url);
        const list = uniqueCards(parsed.list);
        return { list: list, hasNextPage: false };
    }

    // 사진집 안 사진: 사진집 상세(.pictures)와 街拍(/street/) 상세(.news-body) 두 가지 화면이 있다.
    // 街拍은 한 쪽에 여러 장이고, lazy 이미지는 data-original 을 쓴다(placeholder 는 loading.gif).
    albumPhotos(doc, pageUrl) {
        const out = [];
        for (const img of doc.select(".pictures img, .content .pictures img, .news-body img")) {
            const raw = attr(img, "data-lazy-src") || attr(img, "data-src") || attr(img, "data-original") || attr(img, "src");
            if (!raw) continue;
            let abs;
            try { abs = absoluteUrl(raw, pageUrl); } catch (e) { continue; }
            if (/^https?:\/\//i.test(abs) && abs.indexOf("wujituku.com") >= 0 && out.indexOf(abs) < 0) out.push(abs);
        }
        return out;
    }

    totalPages(doc, path) {
        const base = path.replace(/\.html$/i, "");
        let max = 1;
        const re = new RegExp("^" + base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "-(\\d+)\\.html$");
        for (const a of doc.select("a[href]")) {
            const m = re.exec(pathOf(attr(a, "href")).replace(/[?#].*$/, ""));
            if (m) max = Math.max(max, Number(m[1]));
        }
        return max;
    }

    // 사진 주소(.../99711/0001.webp)에서 번호 부분을 뽑는다.
    numberedPhoto(url) {
        const m = /^(.*\/)(\d+)\.([A-Za-z0-9]+)$/.exec(String(url || "").replace(/[?#].*$/, ""));
        return m ? { prefix: m[1], digits: m[2].length, num: Number(m[2]), ext: m[3] } : null;
    }

    coverPhoto(url) {
        const m = /^(.*\/)cover\.([A-Za-z0-9]+)$/i.exec(String(url || "").replace(/[?#].*$/, ""));
        return m ? m[0] : "";
    }

    // 사이트는 쪽당 사진 1장이고 파일 이름이 .../0001.webp, .../0002.webp 처럼 번호순이다(한 쪽은 cover.webp).
    // 첫 쪽(1페이지)과 마지막 쪽 HTML 만 확인해 번호 규칙이 쪽 수와 맞으면 100쪽이 넘는
    // 사진집도 HTML 페이지를 하나하나 받지 않고 전체 주소를 만든다. 규칙이 안 맞으면 null.
    derivePhotos(first, lastPhotos, total) {
        if (first.length !== 1 || lastPhotos.length !== 1) return null;
        const f = first[0], l = lastPhotos[0];
        if (f === l) return null;
        const fCover = this.coverPhoto(f), lCover = this.coverPhoto(l);
        const fNum = this.numberedPhoto(f), lNum = this.numberedPhoto(l);
        let cover = "", firstIsCover = false, max = 0;
        if (fCover && lNum) {
            if (fCover.replace(/cover\.[A-Za-z0-9]+$/i, "") !== lNum.prefix) return null;
            cover = fCover; firstIsCover = true; max = lNum.num;
            if (max !== total - 1) return null;
        } else if (fNum && lCover) {
            if (lCover.replace(/cover\.[A-Za-z0-9]+$/i, "") !== fNum.prefix) return null;
            if (fNum.num !== 1) return null;
            cover = lCover; firstIsCover = false; max = total - 1;
        } else if (fNum && lNum) {
            if (fNum.prefix !== lNum.prefix || fNum.ext !== lNum.ext) return null;
            if (fNum.num !== 1) return null;
            max = lNum.num;
            if (max !== total) return null;
        } else return null;
        const np = fNum || lNum;
        const out = [];
        if (firstIsCover) out.push(cover);
        for (let n = 1; n <= max; n++) {
            let s = String(n);
            while (s.length < np.digits) s = "0" + s;
            out.push(np.prefix + s + "." + np.ext);
        }
        if (cover && !firstIsCover) out.push(cover);
        return out.length === total ? out : null;
    }

    // 쪽 번호 → 사진 주소 규칙이 실제 쪽에서도 맞는지 확인한다(중간에 번호가 빠진 사진집에서 없는 파일 주소를 만들지 않도록).
    async pagePhoto(base, n) {
        try {
            const pp = base + "-" + n + ".html";
            const html = await this.fetchPage(pp);
            if (!html) return "";
            const photos = this.albumPhotos(new Document(html), this.urlOf(pp));
            return photos.length === 1 ? photos[0] : "";
        } catch (e) { return ""; }
    }

    async verifyDerived(base, derived, total) {
        const mid = Math.floor((total + 1) / 2);
        const pages = [];
        for (const p of [2, mid, total - 1]) {
            if (p >= 2 && p <= total - 1 && pages.indexOf(p) < 0) pages.push(p);
        }
        for (const p of pages) {
            const got = await this.pagePhoto(base, p);
            if (!got) continue; // 일시적으로 못 받은 쪽은 판정하지 않는다(규칙 자체는 첫·끝 쪽으로 이미 맞춰 봤다).
            if (got !== derived[p - 1]) return false;
        }
        return true;
    }

    // 첫 1~2쪽이 해시 이름 사진(예: .../ec7f1de….webp)이고 3쪽부터 "쪽 번호 = 파일 번호"인 사진집용 규칙.
    // 마지막 쪽 파일 번호가 쪽 수와 같을 때만, 2·3쪽을 실제로 받아 규칙을 확인한 뒤 전체 주소를 만든다.
    async deriveLoosePrefix(base, first, lastPhotos, total) {
        if (total < 6 || first.length !== 1 || lastPhotos.length !== 1) return null;
        const f = first[0], l = lastPhotos[0];
        const lNum = this.numberedPhoto(l);
        if (!lNum || lNum.num !== total) return null;
        if (this.numberedPhoto(f) || this.coverPhoto(f)) return null;
        const dir = f.replace(/[^\/]+$/, "");
        if (lNum.prefix !== dir) return null;
        const out = [f];
        let start = 0;
        for (let p = 2; p <= 3 && p < total; p++) {
            const u = await this.pagePhoto(base, p);
            if (!u) return null;
            const n = this.numberedPhoto(u);
            if (n) {
                if (n.prefix !== lNum.prefix || n.ext !== lNum.ext || n.digits !== lNum.digits || n.num !== p) return null;
                start = p;
                break;
            }
            if (this.coverPhoto(u) || u.replace(/[^\/]+$/, "") !== dir || out.indexOf(u) >= 0) return null;
            out.push(u);
        }
        if (!start) return null;
        for (let n = start; n <= total; n++) {
            let s = String(n);
            while (s.length < lNum.digits) s = "0" + s;
            out.push(lNum.prefix + s + "." + lNum.ext);
        }
        return out.length === total ? out : null;
    }

    // 남은 쪽을 0.65초 간격(사이트 429 한도 안)으로 병렬 3개까지 받아 합친다.
    async fetchAllPages(base, from, to, concurrency) {
        const count = to - from + 1;
        if (count <= 0) return [];
        const results = new Array(count);
        let next = from;
        const worker = async () => {
            while (next <= to) {
                const p = next++;
                const pp = base + "-" + p + ".html";
                let photos = [];
                try {
                    const html = await this.fetchPage(pp);
                    if (html) photos = this.albumPhotos(new Document(html), this.urlOf(pp));
                } catch (e) { photos = []; }
                results[p - from] = photos;
            }
        };
        const ws = [];
        const n = Math.min(concurrency || PAGE_CONCURRENCY, count);
        for (let i = 0; i < n; i++) ws.push(worker());
        for (const w of ws) await w;
        const out = [];
        for (const arr of results) if (arr) for (const u of arr) if (out.indexOf(u) < 0) out.push(u);
        return out;
    }

    // 첫 쪽(제목·첫 사진·전체 쪽 수·태그)만 읽는다. 1요청 + 0.65초 간격.
    async albumHead(path) {
        const now = Date.now();
        const m = this._headCache;
        const hit = m && m[path];
        if (hit && now - hit.t < HEAD_CACHE_TTL) return hit;
        const pageUrl = this.urlOf(path);
        const html = await this.fetchHtml(pageUrl);
        if (!html) throw new Error("사진집 페이지를 받지 못했습니다.");
        const doc = new Document(html);
        const name = nodeText(doc.selectFirst("h1")) || nodeText(doc.selectFirst("h2"));
        if (!name) throw new Error("사진집 제목을 찾을 수 없습니다.");
        const first = this.albumPhotos(doc, pageUrl);
        let total = this.totalPages(doc, path);
        if (total > MAX_ALBUM_PAGES) total = MAX_ALBUM_PAGES;
        if (!(total >= 1)) total = 1;
        const genre = [];
        for (const a of doc.select(".tags a, .relation_tags > a, a[href^='/tags/']")) {
            const t = nodeText(a);
            if (t && genre.indexOf(t) < 0 && t.length <= 30) genre.push(t);
        }
        const head = { name: name, first: first, total: total, genre: genre, path: path, t: now };
        const cache = this._headCache || (this._headCache = {});
        const keys = Object.keys(cache);
        if (!(path in cache) && keys.length >= HEAD_CACHE_MAX) {
            let old = keys[0], oldT = cache[old].t;
            for (const k of keys) if (cache[k].t < oldT) { old = k; oldT = cache[k].t; }
            delete cache[old];
        }
        cache[path] = head;
        return head;
    }

    // 첫 쪽·마지막 쪽(+필요하면 2·3쪽)만으로 전체 사진 주소를 만들 수 있는지 시도한다.
    // 만들 수 있으면 쪽 HTML 을 거의 받지 않아 빠르다(보통 4~7요청 ≈ 4초). 안 되면 null.
    async derivedPlan(path, head) {
        if (head.total <= 1) return null;
        const base = path.replace(/\.html$/i, "");
        const lastUrl = base + "-" + head.total + ".html";
        let lastPhotos = [];
        try {
            const html = await this.fetchPage(lastUrl);
            if (html) lastPhotos = this.albumPhotos(new Document(html), this.urlOf(lastUrl));
        } catch (e) { lastPhotos = []; }
        let derived = this.derivePhotos(head.first, lastPhotos, head.total);
        if (!derived) derived = await this.deriveLoosePrefix(base, head.first, lastPhotos, head.total);
        if (derived && !(await this.verifyDerived(base, derived, head.total))) derived = null;
        return derived ? derived : null;
    }

    // 편(챕터) 주소에 붙인 쪽 범위를 읽는다: <사진집.html>?mj=1-15
    partRange(url) {
        const m = /[?&]mj=(\d+)-(\d+)(?:&|#|$)/.exec(String(url || ""));
        if (!m) return null;
        const from = Number(m[1]), to = Number(m[2]);
        if (!(from >= 1) || !(to >= from) || to - from + 1 > CHAPTER_MAX_PAGES) return null;
        return { from: from, to: to };
    }

    // 편 개수·범위: 131쪽 → 9편(15쪽씩 8편 + 11쪽 1편), 16쪽 → 2편(8+8)
    chapterRanges(total) {
        const n = Math.max(1, Math.ceil(total / CHAPTER_MAX_PAGES));
        const size = Math.ceil(total / n);
        const out = [];
        for (let from = 1, i = 1; from <= total; from += size, i++) {
            out.push({ index: i, count: n, from: from, to: Math.min(total, from + size - 1) });
        }
        return out;
    }

    chapterEntry(name, url) {
        return { name: name, url: url, dateUpload: null, scanlator: null };
    }

    // from..to 쪽의 사진을 모은다. 첫 쪽(1)은 albumHead 의 첫 사진을 쓰고, 2쪽부터 받는다.
    async rangePhotos(path, from, to) {
        const base = path.replace(/\.html$/i, "");
        const out = [];
        let start = from;
        if (from <= 1) {
            const head = await this.albumHead(path);
            for (const u of head.first) if (out.indexOf(u) < 0) out.push(u);
            start = 2;
        }
        if (start <= to) {
            const rest = await this.fetchAllPages(base, start, to, PAGE_CONCURRENCY);
            for (const u of rest) if (out.indexOf(u) < 0) out.push(u);
        }
        return out;
    }

    toPageList(photos, path) {
        const pageUrl = this.urlOf(path);
        const headers = { "User-Agent": USER_AGENT, "Referer": pageUrl, "Accept": IMAGE_ACCEPT };
        return photos.map(u => ({ url: u, headers: headers }));
    }

    // 편별 사진 목록 캐시(편이 여러 개인 사진집도 다시 열 때 바로 보여 준다). common 의 것보다 많이(16편) 담는다.
    photoCacheGet(key) {
        const m = this._photoCache;
        const e = m && m[key];
        if (!e) return null;
        if (Date.now() - e.t > PHOTO_CACHE_TTL) { delete m[key]; return null; }
        e.t = Date.now();
        return e.photos;
    }

    photoCachePut(key, photos) {
        const m = this._photoCache || (this._photoCache = {});
        const keys = Object.keys(m);
        if (!(key in m) && keys.length >= PHOTO_CACHE_MAX) {
            let old = keys[0], oldT = m[old].t;
            for (const k of keys) if (m[k].t < oldT) { old = k; oldT = m[k].t; }
            delete m[old];
        }
        m[key] = { photos: photos, t: Date.now() };
    }

    async getDetail(url) {
        const path = this.detailPath(url);
        if (!path) throw new Error("잘못된 갤러리 주소입니다.");
        const head = await this.albumHead(path);
        const chapters = [];
        const summary = [];
        let cover = head.first[0] || "";

        if (head.total <= 1) {
            chapters.push(this.chapterEntry("사진 " + head.first.length + "장", path));
            summary.push("사진: " + head.first.length + "장");
            if (head.first.length) this.photoCachePut(path, head.first.slice());
        } else {
            const derived = await this.derivedPlan(path, head);
            if (derived) {
                cover = derived[0] || cover;
                chapters.push(this.chapterEntry("사진 " + derived.length + "장", path));
                summary.push("사진: " + derived.length + "장");
                this.photoCachePut(path, derived);
            } else if (head.total <= CHAPTER_MAX_PAGES) {
                chapters.push(this.chapterEntry("전체 보기 (" + head.total + "쪽)", path));
                summary.push("전체 " + head.total + "쪽");
            } else {
                const ranges = this.chapterRanges(head.total);
                for (const r of ranges) {
                    const name = r.from + "~" + r.to + "쪽 (" + r.index + "/" + r.count + ")";
                    chapters.push(this.chapterEntry(name, path + "?mj=" + r.from + "-" + r.to));
                }
                summary.push("전체 " + head.total + "쪽 · " + chapters.length + "편");
                summary.push("한 번에 너무 많은 쪽을 받으면 앱의 응답 시간 제한에 걸리므로 " + CHAPTER_MAX_PAGES + "쪽 이하씩 " + chapters.length + "편으로 나눴습니다. 편 번호 순서대로 열면 전체 사진을 볼 수 있습니다.");
            }
        }

        return {
            name: head.name || "제목 없음",
            link: path,
            imageUrl: cover,
            description: summary.join("\n"),
            author: "",
            artist: "",
            genre: head.genre || [],
            status: 1,
            chapters: chapters
        };
    }

    async getPageList(url) {
        const raw = String(url || "");
        const range = this.partRange(raw);
        const path = this.detailPath(raw);
        if (!path) throw new Error("잘못된 갤러리 주소입니다.");
        const key = range ? path + "?mj=" + range.from + "-" + range.to : path;
        const cached = this.photoCacheGet(key);
        if (cached && cached.length) return this.toPageList(cached, path);

        let photos = [];
        if (range) {
            photos = await this.rangePhotos(path, range.from, range.to);
        } else {
            const head = await this.albumHead(path);
            if (head.total <= 1) {
                photos = head.first.slice();
            } else {
                const derived = await this.derivedPlan(path, head);
                if (derived) photos = derived;
                else if (head.total <= CHAPTER_MAX_PAGES) photos = await this.rangePhotos(path, 1, head.total);
                else throw new Error("이 사진집은 전체 " + head.total + "쪽이라 " + CHAPTER_MAX_PAGES + "쪽씩 여러 편으로 나뉘어 있습니다. 작품 정보를 새로고침한 뒤 편을 선택해 주세요.");
            }
        }
        if (!photos.length) throw new Error("이 갤러리에서 사진을 찾을 수 없습니다.");
        this.photoCachePut(key, photos);
        return this.toPageList(photos, path);
    }
}
