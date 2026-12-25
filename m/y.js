const mangayomiSources = [{
    "id": 2122956931,
    "name": "Xasiat",
    "lang": "en",
    "baseUrl": "https://www.xasiat.ws",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/y.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "Xasiat(아시아 사진 앨범 갤러리)의 성인(NSFW) 사진 앨범 확장입니다. 목록은 최신 앨범(/albums/, /albums/N/), 분류(/albums/categories/<슬러그>/), 모델(/albums/models/<슬러그>/), 태그(/albums/tags/<슬러그>/)와 검색(/search/?q= 의 앨범 카드)을 씁니다. 앨범 상세 화면(div.images a.item)에 전체 사진이 들어 있고, 사진 주소는 <사이트 주소>/get_image/2/<해시>/sources/...jpg/?i-acctoken=... 게이트웨이(원본, 확인 4644×6963)입니다. 썸네일(pic.xascdn.li/contents/albums/main/200x150/...)만 공개라 원본은 이 게이트웨이 주소로만 받을 수 있습니다. 0.1.1: 2026-12-26 확인 결과 한국 통신망(Cloudflare 서울 엣지)에서는 www.xasiat.com 이 한국 정부의 법적 요청에 따른 차단(HTTP 451 Unavailable For Legal Reasons)을 돌려주지만, 공식 도메인 목록(www.xasiat.net)에 안내된 공식 미러 www.xasiat.ws 는 같은 내용을 Cloudflare 챌린지 없이 HTTP 200 으로 주고 사진 게이트웨이도 정상입니다. 그래서 기본 주소를 공식 미러(www.xasiat.ws)로 바꾸고, 문서 요청이 451·403(챌린지)·차단·연결 실패면 공식 호스트(www.xasiat.ws ↔ www.xasiat.com → www.xasiat.net 의 공식 도메인 목록)를 차례로 바꿔 시도해 성공한 호스트를 기억합니다. 403/챌린지면 앱 WebView 로 최대 30초까지 기다려 한 번 더 받고, 451 법적 차단이면 같은 IP 의 WebView 도 막히므로 안내 오류를 바로 띄웁니다. 한국에서도 계속 451 이면 VPN 이나 앱 설정의 출구 노드를 해외로 바꿔 주세요. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다."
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


// 사이트별 설정: Xasiat (아시아 사진 앨범 갤러리 — 공식 주소 www.xasiat.com, 공식 미러 www.xasiat.ws)
// 2026-12-24 기준 서버 curl 은 Cloudflare 관리 챌린지(HTTP 403 "Just a moment...")를 주지만 JP 브라우저로는 열렸다.
// 2026-12-26 확인: 한국 통신망(Cloudflare 서울 엣지)에서는 www.xasiat.com 이 한국 정부의 법적 요청에 따른
//   차단(HTTP 451 "Unavailable For Legal Reasons")을 돌려준다(국내 접속 점검 사이트에서도 CF 451 로 기록).
//   공식 도메인 목록(www.xasiat.net)에 안내된 공식 미러 www.xasiat.ws 는 같은 내용을 Cloudflare 챌린지 없이
//   HTTP 200 으로 주고, 사진 게이트웨이(/get_image/...)도 200 으로 준다(2026-12-26 서버 curl 확인).
// 그래서 기본 주소를 공식 미러로 두고, 문서 요청이 451·403(챌린지)·차단·연결 실패면 공식 호스트를 차례로
// 바꿔 시도해 성공한 호스트를 기억한다. (소스 설정의 '사이트 주소'를 넣으면 그 주소를 가장 먼저 쓴다.)
// HTML 요청이 403/챌린지면 앱 WebView 로 한 번 더 받는다(WEBVIEW_FALLBACK).
// 사진 원본은 <성공한 호스트>/get_image/2/<hash>/sources/...jpg/?i-acctoken=... 게이트웨이 주소로 받는다.
// (썸네일 pic.xascdn.li/contents/albums/main/200x150/... 은 공개지만 200x150 뿐이고,
//  pic.xascdn.li/contents/albums/sources/... 원본 경로는 403 핫링크 차단이라 쓸 수 없다.)
const ACCEPT_LANGUAGE = "en-US,en;q=0.9";
const WEBVIEW_FALLBACK = true;
const SITE_TIMEOUT = 15;
const SITE_MAIN = "https://www.xasiat.com";
const SITE_MIRROR = "https://www.xasiat.ws";
const SITE_DOMAINS = "https://www.xasiat.net/";
// 앱의 확장 호출 제한은 40초. 한 번의 문서 요청(호스트 재시도 + WebView)에 쓸 수 있는 예산.
const XA_WEBVIEW_TIMEOUT = 36;
const XA_TOTAL_BUDGET = 36;
const SITE_BASE_SUMMARY = "비워 두면 공식 미러(www.xasiat.ws)를 쓰고, 막히면 공식 주소를 차례로 시도합니다";
const SITE_BASE_HINT = "예: https://www.xasiat.ws";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 카테고리·모델·태그 (예: cosplay, model:pyo-eunji, tag:photobook). /albums/<종류>/<슬러그>/ 목록";
const SITE_CUSTOM_HINT = "카테고리 슬러그(예: cosplay, korea), model:<모델 슬러그>, tag:<태그 슬러그> 형식으로 쉼표(,)로 구분해 적으세요.";
const SITE_DEFAULT_CATEGORY = "";
// [필터 값, 표시 이름] — 2026-12-24 /albums/ · /albums/categories/ 기준.
const SITE_CATEGORIES = [
    ["", "최신 앨범"],
    ["cosplay", "Cosplay"],
    ["gravure-idols", "Gravure Idols"],
    ["jav", "JAV & AV Models"],
    ["jav-uncensored", "JAV Uncensored"],
    ["korea", "South Korea"],
    ["china-taiwan", "China & Taiwan"],
    ["jav-amateur", "JAV Amateur"],
    ["southeast-asia", "Southeast Asia"],
    ["amateur3", "Amateur"],
    ["western-girls", "Western Girls"]
];
// Cloudflare 가 챌린지 대신 돌려주는 차단 페이지(error 1005 Access denied 등).
const CF_BLOCK_RE = /used Cloudflare to restrict access|Access denied\s*\|\s*[^<]*Cloudflare|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare|error code:\s*10(?:05|10|12|14|15|20|27)|cf-error-details/i;
// Cloudflare 가 한국 정부의 법적 요청으로 돌려주는 451 차단 페이지.
// (한국어 화면: "한국 정부의 법적 법령에 따라 ... 접근 제한 조치를 취하였습니다", 영어 화면: "Unavailable For Legal Reasons")
const CF_LEGAL_RE = /Unavailable For Legal Reasons|한국 정부의 법적 법령|한국 내에 위치한 Cloudflare 서버|접근 제한 조치를 취하였습니다|CF-Block-Reason/i;
// 앱 WebView 로 페이지를 받는 스크립트. 챌린지 화면(영어·한국어·일본어 제목, #challenge-* 요소)이면
// 통과할 때까지 최대 30초(120×250ms) 기다린 뒤, 같은 origin 으로 fetch 해서 결과 HTML 을 돌려준다.
const WEBVIEW_SCRIPT_LONG = "(function(){" +
    "function waiting(){var t=document.title||\"\";" +
    "if(/sorry, you have been blocked|attention required|unavailable for legal reasons/i.test(t))return false;" +
    "if(/just a moment|checking your browser|verifying you are human|잠시만 기다려|하나만 더 확인|しばらくお待ちください|セキュリティ検証|セキュリティ確認/i.test(t))return true;" +
    "if(document.querySelector(\"#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text\"))return true;" +
    "return false;}" +
    "function send(){fetch(location.href,{credentials:\"include\",cache:\"no-store\"}).then(function(r){return r.text()})" +
    ".then(function(t){window.flutter_inappwebview.callHandler(\"setResponse\",t)})" +
    ".catch(function(){window.flutter_inappwebview.callHandler(\"setResponse\",document.documentElement.outerHTML)});}" +
    "var n=0;var max=120;(function poll(){if(!document.body||!waiting()||n>=max){send();return;}n++;setTimeout(poll,250);})();" +
    "})()";

class DefaultExtension extends BaseExtension {
    // 성공한 사이트 주소(호스트). 비어 있으면 설정→소스 주소 기본값 순서.
    get baseUrl() {
        if (this._activeBase) return this._activeBase;
        const url = (this.pref("base_url") || this.source.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(url))
            throw new Error("사이트 주소는 https://example.com 처럼 경로·쿼리·인증 정보 없는 http(s) 주소여야 합니다.");
        return url;
    }

    validBase(raw) {
        const b = String(raw === undefined || raw === null ? "" : raw).trim().replace(/\/+$/, "");
        return /^https?:\/\/[^\/\s?#@]+$/i.test(b) ? b : "";
    }

    // 문서 요청을 시도할 사이트 주소 목록. ① 이번에 성공한 주소 ② 설정의 사이트 주소 ③ 소스 기본 주소
    // ④ 공식 미러 ⑤ 메인 주소 ⑥ 공식 도메인 목록에서 찾은 주소.
    candidateBases() {
        const out = [];
        const add = (b) => { b = this.validBase(b); if (b && out.indexOf(b) < 0) out.push(b); };
        add(this._activeBase);
        add(this.pref("base_url"));
        add(this.source.baseUrl);
        add(SITE_MIRROR);
        add(SITE_MAIN);
        for (const b of (this._extraBases || [])) add(b);
        return out;
    }

    // 받은 주소에서 경로+쿼리만 뽑는다. (호스트를 바꿔 같은 경로를 다시 요청하기 위해)
    relOf(pathOrUrl) {
        const s = String(pathOrUrl === undefined || pathOrUrl === null ? "" : pathOrUrl).trim();
        if (!/^https?:\/\//i.test(s)) return s;
        return pathOf(s) || "/";
    }

    urlOn(base, rel) {
        return encodeUrl(absoluteUrl(rel, base + "/"));
    }

    headerOf(res, name) {
        const h = res && res.headers;
        if (!h) return "";
        const want = String(name).toLowerCase();
        for (const k of Object.keys(h)) {
            if (String(k).toLowerCase() === want) return String(h[k] === undefined || h[k] === null ? "" : h[k]);
        }
        return "";
    }

    isLegalPage(html) { return !!html && CF_LEGAL_RE.test(String(html)); }
    isChallengePage(html) { return !!html && CHALLENGE_RE.test(String(html)); }
    isBlockedPage(html) { return !!html && CF_BLOCK_RE.test(String(html)); }

    // 차단·챌린지·법적 차단 페이지가 아닌 실제 문서인지.
    isUsablePage(html) {
        return !!html && !this.isLegalPage(html) && !this.isBlockedPage(html) && !this.isChallengePage(html);
    }

    xaErr(code, message) {
        const e = new Error(message);
        e.xaCode = code;
        return e;
    }

    legalError() {
        return "한국 통신망에서는 이 사이트가 Cloudflare 서울 서버의 법적 차단(HTTP 451, 한국 정부 요청)에 막혀 있습니다. 공식 미러까지 모두 막혀 있으니 VPN이나 앱 설정의 출구 노드를 해외(일본 등)로 바꿔 다시 시도해 주세요. 공식 주소 목록은 https://www.xasiat.net/ 에서 볼 수 있고, 소스 설정의 '사이트 주소'에 새 공식 주소를 넣어도 됩니다.";
    }

    blockedError(status) {
        return "사이트가 Cloudflare 확인·차단 페이지를 돌려주었습니다(HTTP " + (status >= 400 ? status : 403) + "). VPN이나 앱 설정의 출구 노드를 바꿔 다시 시도해 주세요. 앱에 Cloudflare 확인(WebView) 버튼이 뜨면 그것으로 통과할 수 있습니다.";
    }

    // WebView 에 남은 시간(초). TOTAL_BUDGET 을 넘기지 않게 한다.
    wvSeconds(started) {
        const left = XA_TOTAL_BUDGET * 1000 - (Date.now() - started);
        const s = Math.floor(left / 1000) - 1;
        return Math.max(0, Math.min(XA_WEBVIEW_TIMEOUT, s));
    }

    async viaWebview(url, seconds) {
        if (typeof evaluateJavascriptViaWebview !== "function") return "";
        const time = seconds === undefined ? XA_WEBVIEW_TIMEOUT : Number(seconds);
        if (!time || time < 5) return "";
        let html = "";
        try {
            html = await evaluateJavascriptViaWebview(url, {}, [WEBVIEW_SCRIPT_LONG], time);
        } catch (e) {
            return "";
        }
        html = String(html === undefined || html === null ? "" : html);
        if (!this.isUsablePage(html)) return "";
        return html;
    }

    // 한 호스트에 문서 하나를 요청한다. 403·챌린지면 앱 WebView 로 한 번 더 받는다.
    async requestOn(base, rel, opts, state, started) {
        const url = this.urlOn(base, rel);
        if (!(opts && opts.fresh)) {
            const hit = this.htmlCacheGet(url);
            if (hit !== null) return hit;
        }
        const headers = this.pageHeaders(base + "/");
        const preferWebview = WEBVIEW_FALLBACK && this.prefString("webview") === "1";
        if (preferWebview) {
            const wv = await this.viaWebview(url, this.wvSeconds(started));
            if (wv) { this.htmlCachePut(url, wv); return wv; }
        }
        let res;
        try {
            res = await this.client.get(url, headers);
        } catch (e) {
            if (WEBVIEW_FALLBACK) {
                const wv = await this.viaWebview(url, this.wvSeconds(started));
                if (wv) { this.setPrefString("webview", "1"); this.htmlCachePut(url, wv); return wv; }
            }
            throw this.xaErr("connection", this.connectionError());
        }
        const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
        const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
        const headerChallenge = this.headerOf(res, "cf-mitigated").toLowerCase().indexOf("challenge") === 0;
        if (status >= 200 && status < 300 && !headerChallenge && this.isUsablePage(body)) {
            if (preferWebview) this.setPrefString("webview", "");
            this.htmlCachePut(url, body);
            return body;
        }
        // 한국 정부 요청에 따른 Cloudflare 451 차단 — 같은 IP 의 WebView 도 막히므로 WebView 는 쓰지 않는다.
        if (status === 451 || this.isLegalPage(body)) {
            state.legal = true;
            throw this.xaErr("legal", this.legalError());
        }
        const challenged = status === 403 || headerChallenge || this.isChallengePage(body);
        if (challenged && WEBVIEW_FALLBACK) {
            const wv = await this.viaWebview(url, this.wvSeconds(started));
            if (wv) { this.setPrefString("webview", "1"); this.htmlCachePut(url, wv); return wv; }
        }
        if (challenged) {
            state.blocked = true;
            state.status = status >= 400 ? status : 403;
            throw this.xaErr("blocked", this.blockedError(state.status));
        }
        if (status === 404) throw this.xaErr("404", "페이지를 찾을 수 없습니다 (HTTP 404).");
        throw this.xaErr("http", "사이트 요청에 실패했습니다 (HTTP " + status + ").");
    }

    // 공식 도메인 목록(www.xasiat.net)에서 아직 안 해 본 공식 호스트를 찾는다.
    async discoverBases(tried) {
        const out = [];
        try {
            const res = await this.client.get(SITE_DOMAINS, {
                "User-Agent": USER_AGENT,
                "Accept": DOCUMENT_ACCEPT,
                "Accept-Language": ACCEPT_LANGUAGE
            });
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            if (status < 200 || status >= 300 || !this.isUsablePage(body)) return out;
            const re = /https?:\/\/(?:www\.)?xasiat\.[a-z]{2,10}/gi;
            let m;
            while ((m = re.exec(body))) {
                const b = this.validBase(m[0].replace(/^http:\/\//i, "https://"));
                if (!b || /xasiat\.net$/i.test(b) || tried[b] || out.indexOf(b) >= 0) continue;
                out.push(b);
                if (out.length >= 3) break;
            }
        } catch (e) { }
        return out;
    }

    // 문서 HTML 요청. 성공한 호스트를 기억하고, 막히면 공식 호스트를 차례로 바꿔 시도한다.
    async fetchHtml(pathOrUrl, opts) {
        opts = opts || {};
        const rel = this.relOf(pathOrUrl);
        const started = Date.now();
        const state = { legal: false, blocked: false, status: 0 };
        let lastError = null;
        const tried = {};
        const attemptOn = async (base) => {
            const before = this._activeBase;
            this._activeBase = base;
            try {
                const html = await this.requestOn(base, rel, opts, state, started);
                this._activeBase = base;
                return html;
            } catch (e) {
                this._activeBase = before;
                lastError = e;
                throw e;
            }
        };
        for (const base of this.candidateBases()) {
            tried[base] = true;
            try {
                return await attemptOn(base);
            } catch (e) {
                if (e && e.xaCode === "404") throw e;
            }
        }
        // 가진 주소가 모두 막혔으면 공식 도메인 목록에서 새 공식 주소를 찾아 한 번 더 시도한다.
        const more = await this.discoverBases(tried);
        if (more.length) {
            this._extraBases = (this._extraBases || []).concat(more);
            for (const base of more) {
                tried[base] = true;
                try {
                    return await attemptOn(base);
                } catch (e) {
                    if (e && e.xaCode === "404") throw e;
                }
            }
        }
        if (state.legal) throw this.xaErr("legal", this.legalError());
        if (state.blocked) throw this.xaErr("blocked", this.blockedError(state.status));
        if (lastError) throw lastError;
        throw this.xaErr("connection", this.connectionError());
    }

    // 앨범 주소: /albums/<번호>/<슬러그>/ 또는 /albums/<번호>/ — 쿼리·해시·언어 접두(/ja/...)는 떼고 경로를 쓴다.
    detailPath(url) {
        let p = pathOf(url).replace(/[?#].*$/, "");
        const m = /\/albums\/(\d+)(?:\/[^\/]+)?\/?$/.exec(p);
        if (!m) return "";
        p = p.slice(p.indexOf("/albums/"));
        if (p.charAt(p.length - 1) !== "/") p += "/";
        return p;
    }

    slugOf(raw) {
        return String(raw || "").trim().toLowerCase().replace(/\s+/g, "-").replace(/^\/+|\/+$/g, "");
    }

    // 카테고리 값: "" → 최신 앨범, "model:<슬러그>", "tag:<슬러그>", "category:<슬러그>", 그 밖의 슬러그 → 카테고리.
    listPath(cat, page, kind) {
        const sfx = page > 1 ? page + "/" : "";
        const c = String(cat || "").trim();
        if (!c) return "/albums/" + sfx;
        let kindPath = "categories";
        let slug = c;
        if (c.indexOf("model:") === 0) { kindPath = "models"; slug = c.slice(6); }
        else if (c.indexOf("tag:") === 0) { kindPath = "tags"; slug = c.slice(4); }
        else if (c.indexOf("category:") === 0) { kindPath = "categories"; slug = c.slice(9); }
        slug = this.slugOf(slug);
        if (!/^[a-z0-9_-]+$/.test(slug)) return "/albums/" + sfx;
        return "/albums/" + kindPath + "/" + encodeURIComponent(slug) + "/" + sfx;
    }

    // 검색은 비디오·앨범 결과가 섞인 페이지다. 앨범 카드(div.list-albums div.item)만 읽고 첫 쪽만 보여준다.
    searchPath(query, page) {
        return "/search/?q=" + encodeURIComponent(query);
    }

    nextPathFor(pageUrl) {
        const p = pathOf(pageUrl).replace(/[?#].*$/, "");
        if (p === "/albums/") return "/albums/2/";
        let m = /^\/albums\/(\d+)\/$/.exec(p);
        if (m) return "/albums/" + (Number(m[1]) + 1) + "/";
        m = /^(\/albums\/(?:categories|models|tags)\/[^\/]+)\/(?:(\d+)\/)?$/.exec(p);
        if (m) return m[1] + "/" + ((m[2] ? Number(m[2]) : 1) + 1) + "/";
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
        const seen = {};
        for (const a of doc.select("div.list-albums div.item a[href]")) {
            const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "");
            const m = /^\/albums\/(\d+)(?:\/[^\/]+)?\/?$/.exec(link);
            if (!m) continue;
            const norm = link.charAt(link.length - 1) === "/" ? link : link + "/";
            if (seen[norm]) continue;
            seen[norm] = true;
            const img = a.selectFirst("img");
            let name = clean(attr(a, "title"));
            if (!name && img) name = clean(attr(img, "alt"));
            if (!name) name = nodeText(a) || norm;
            let imageUrl = "";
            if (img) {
                const raw = attr(img, "data-original") || attr(img, "data-src") || attr(img, "src");
                try { imageUrl = raw && raw.indexOf("data:") !== 0 ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
            }
            list.push({ name: name, link: norm, imageUrl: imageUrl });
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    parseGallery(doc, pageUrl, path) {
        const name = nodeText(doc.selectFirst("h1")) || nodeText(doc.selectFirst("h2"));
        if (!name) throw new Error("앨범 제목을 찾을 수 없습니다.");
        const photos = [];
        const pushPhoto = (raw) => {
            if (!raw) return;
            let abs;
            try { abs = absoluteUrl(String(raw).trim(), pageUrl); } catch (e) { return; }
            if (/^https?:\/\//i.test(abs) && photos.indexOf(abs) < 0) photos.push(abs);
        };
        // 앨범 화면의 사진 목록: div.images > a.item[href] (get_image 게이트웨이 = 원본) > img.thumb(썸네일)
        for (const a of doc.select("div.images a.item[href], div.images a[href][data-fancybox-type]")) {
            pushPhoto(attr(a, "href"));
        }
        if (!photos.length) {
            for (const a of doc.select("div.images a[href]")) {
                const href = attr(a, "href");
                if (!/get_image|\/sources\//i.test(href)) continue;
                pushPhoto(href);
            }
        }
        if (!photos.length) throw new Error("이 앨범에서 사진을 찾을 수 없습니다. 사진이 없는 페이지이거나 사이트 화면 구조가 바뀐 경우입니다.");
        const genre = [];
        for (const a of doc.select("a[href*='/albums/tags/'], a[href*='/albums/models/'], a[href*='/albums/categories/']")) {
            const href = attr(a, "href");
            const t = nodeText(a);
            if (!t || t.length > 40) continue;
            if (href.indexOf("/albums/tags/") < 0 && href.indexOf("/albums/models/") < 0) continue;
            if (genre.indexOf(t) < 0) genre.push(t);
        }
        return { name: name, photos: photos, genre: genre };
    }
}
