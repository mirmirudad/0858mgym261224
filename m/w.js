const mangayomiSources = [{
    "id": 648391507,
    "name": "YesPornPics",
    "lang": "en",
    "baseUrl": "https://yespornpics.com",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/w.png",
    "version": "0.1.2",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": true,
    "notes": "yespornpics.com(YesPornPics)의 성인(NSFW) 사진 갤러리 확장입니다. 목록은 최신(/)·다음 쪽(/sex/N), 태그·모델(/sex/<슬러그>/N)을 쓰고 검색어는 /sex/<슬러그> 로 찾습니다. 상세의 원본 사진(x.uuu.cam 호스팅 JPG)을 순서대로 보여줍니다. 2026-12-24 기준 서버 curl 은 Cloudflare error 1005(HTTP 403, 해외 호스팅 ASN 차단)로 막혔고 브라우저(일본 경유)로는 정상 열렸습니다. 403/챌린지면 앱 WebView 로 한 번 더 받으며, 계속 403이면 VPN 이나 앱 설정의 출구 노드를 켜 주세요. 0.1.1: Cloudflare 차단 페이지(error 1005 Access denied 등)를 게시물 페이지로 오인해 '갤러리 사진을 찾을 수 없습니다'로 실패하던 문제를 고쳤습니다. 차단 페이지를 알아보고 WebView 로 한 번 더 시도하며, 계속 막혀 있으면 VPN·출구 노드를 바꾸라는 안내 오류를 띄웁니다. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 소스 설정에 '기본 카테고리'(태그)와 '사용자 정의 카테고리'(태그·모델 슬러그)를 두었고, 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다. 0.1.2에서는 차단·확인 페이지 지문을 넓히고(Cloudflare 오류 코드 10xx, Just a moment 등 200 응답으로 오는 차단 페이지도 챌린지와 같이 WebView 로 재시도), 사진이 0장이면 WebView 로 한 번 더 받아 보며 사진 영역 선택자를 넓혔습니다. 그래도 사진이 없으면 오류 메시지에 HTTP 상태·주소·페이지 제목을 함께 표시해 원인을 알 수 있게 했습니다."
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


// 사이트별 설정: YesPornPics (yespornpics.com — 성인 사진 갤러리, 사진은 x.uuu.cam)
// 2026-12-24 서버(해외 호스팅 ASN) curl 은 Cloudflare error 1005(HTTP 403)로 막혔지만
// 브라우저(일본 출구)로는 정상 열렸다. 403/챌린지면 앱 WebView 로 한 번 더 받는다(WEBVIEW_FALLBACK).
const ACCEPT_LANGUAGE = "en-US,en;q=0.9";
const WEBVIEW_FALLBACK = true;
const SITE_TIMEOUT = 15;
const SITE_BASE_SUMMARY = "비워 두면 기본 주소(https://yespornpics.com)를 씁니다. 사진은 x.uuu.cam 에서 불러옵니다";
const SITE_BASE_HINT = "예: https://yespornpics.com";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 태그·모델 슬러그 (예: asian, satomi-usui). /sex/<슬러그> 목록을 씁니다";
const SITE_CUSTOM_HINT = "태그나 모델 슬러그(예: asian, latina, satomi-usui)를 쉼표(,)로 구분해 적으세요. tag:<슬러그> 형식도 됩니다";
const SITE_DEFAULT_CATEGORY = "";
// 0.1.1: Cloudflare 가 챌린지 대신 돌려주는 차단 페이지(error 1005 Access denied 등).
// common.js 의 챌린지 지문에는 걸리지 않아, 이걸 게시물 페이지로 착각해 "갤러리 사진을 찾을 수 없습니다"로 실패했다.
// 0.1.2: 차단·챌린지·안내 페이지 지문을 넓혔다(Cloudflare 오류 코드 10xx, Just a moment, JS 쿠키 요구 등).
const CF_BLOCK_RE = /used Cloudflare to restrict access|Access denied\s*\|\s*[^<]*Cloudflare|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare|error code:\s*10(?:05|10|12|14|15|20|21|22|23|24|25|27)|cf-error-details|Cloudflare Ray ID|Cloudflare to restrict access|Enable JavaScript and cookies to continue|Verify you are human|Checking your browser before accessing|Just a moment\.\.\.|id="challenge-(?:running|form|error-text)"|<title>\s*Please Wait\.{0,3}\s*\|\s*Cloudflare/i;
// [필터 값, 표시 이름] — 2026-12-24 yespornpics.com 태그(/sex/<슬러그>) 기준.
const SITE_CATEGORIES = [
    ["", "최신 사진"],
    ["tag:asian", "Asian"],
    ["tag:japanese", "Japanese"],
    ["tag:latina", "Latina"],
    ["tag:housewife", "Housewife"],
    ["tag:sexy", "Sexy"]
];

class DefaultExtension extends BaseExtension {
    detailPath(url) {
        const p = pathOf(url).replace(/[?#].*$/, "").replace(/\/+$/, "");
        const m = /^\/sex\/([^\/]+)$/.exec(p);
        if (!m) return "";
        if (/^\d+$/.test(m[1])) return "";
        return "/sex/" + m[1];
    }

    slugOf(raw) {
        let c = String(raw || "").trim();
        if (c.indexOf("tag:") === 0) c = c.slice(4).trim();
        return c.toLowerCase().replace(/\s+/g, "-").replace(/^\/+|\/+$/g, "");
    }

    listPath(cat, page, kind) {
        const slug = cat ? this.slugOf(cat) : "";
        if (!slug) return page > 1 ? "/sex/" + page : "/";
        const s = encodeURIComponent(slug);
        return page > 1 ? "/sex/" + s + "/" + page : "/sex/" + s;
    }

    searchPath(query, page) {
        const s = encodeURIComponent(this.slugOf(query));
        return page > 1 ? "/sex/" + s + "/" + page : "/sex/" + s;
    }

    nextExists(doc, pageUrl) {
        const p = pathOf(pageUrl).replace(/[?#].*$/, "").replace(/\/+$/, "");
        let nextPath;
        const m = /^\/sex\/(?:([^\/]+)\/)?(\d+)$/.exec(p);
        if (m) nextPath = "/sex/" + (m[1] ? m[1] + "/" : "") + (Number(m[2]) + 1);
        else if (/^\/sex\/[^\/]+$/.test(p)) nextPath = p + "/2";
        else nextPath = "/sex/2";
        for (const a of doc.select("a[href]")) {
            const href = pathOf(attr(a, "href")).replace(/[?#].*$/, "").replace(/\/+$/, "");
            if (href === nextPath) return true;
        }
        return false;
    }

    // Cloudflare 차단 페이지(error 1005 Access denied 등)인지 본다.
    isBlockedPage(html) {
        return !!html && CF_BLOCK_RE.test(String(html));
    }

    blockedError(status) {
        return "사이트가 Cloudflare 차단 페이지(Access denied · error 1005 등)를 돌려주었습니다(HTTP " + (status >= 400 ? status : 403) + "). 지금 쓰는 VPN이나 앱의 출구 노드가 막힌 것이니 다른 VPN·출구 노드로 바꿔 다시 시도해 주세요.";
    }

    blockedPageError() {
        return "사이트가 Cloudflare 차단 페이지(Access denied · error 1005 등)를 돌려주었습니다. 지금 쓰는 VPN이나 앱의 출구 노드가 막힌 것이니 다른 VPN·출구 노드로 바꿔 다시 시도해 주세요.";
    }

    // WebView 로 받은 HTML 이 차단 페이지면 빈 문자열로 돌려준다(common.js 가 차단으로 처리하게).
    async viaWebview(url) {
        const html = await super.viaWebview(url);
        if (!html || this.isBlockedPage(html)) return "";
        return html;
    }

    // 0.1.2: HTML 문서 요청. 응답 상태를 남겨 두고(_lastFetch), 200 으로 온 차단 페이지도
    // 챌린지와 같은 처리(WebView 재시도 → 계속 막히면 안내 오류)를 한다.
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
            if (html) { this.htmlCachePut(url, html); this._lastFetch = { status: 200, url: url, via: "webview" }; return html; }
        }
        for (let attempt = 0; attempt < 2; attempt++) {
            let res;
            try {
                res = await this.client.get(url, headers);
            } catch (e) {
                if (WEBVIEW_FALLBACK) {
                    const html = await this.viaWebview(url);
                    if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); this._lastFetch = { status: 200, url: url, via: "webview" }; return html; }
                }
                throw new Error(this.connectionError());
            }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            const challenged = CHALLENGE_RE.test(body) || this.isBlockedPage(body);
            if (status >= 200 && status < 300 && !challenged) {
                if (preferWebview) this.setPrefString("webview", "");
                this.htmlCachePut(url, body);
                this._lastFetch = { status: status, url: url };
                return body;
            }
            if ((status === 403 || challenged) && WEBVIEW_FALLBACK) {
                const html = await this.viaWebview(url);
                if (html) { this.setPrefString("webview", "1"); this.htmlCachePut(url, html); this._lastFetch = { status: 200, url: url, via: "webview" }; return html; }
            }
            if (status === 403 || challenged) throw new Error(this.blockedError(status));
            if (status === 404) throw new Error("갤러리를 찾을 수 없습니다 (HTTP 404).");
            if (![408, 429, 500, 502, 503, 504].includes(status) || attempt === 1)
                throw new Error("사이트 요청에 실패했습니다 (HTTP " + status + ").");
            await new Promise(r => setTimeout(r, 700));
        }
    }

    parseListing(doc, pageUrl) {
        const list = [];
        for (const a of doc.select("div.gallery a[href]")) {
            const link = pathOf(attr(a, "href")).replace(/[?#].*$/, "").replace(/\/+$/, "");
            const m = /^\/sex\/([^\/]+)$/.exec(link);
            if (!m || /^\d+$/.test(m[1])) continue;
            const img = a.selectFirst("img");
            let name = clean(attr(a, "title")).replace(/^yes!\s*/i, "");
            if (!name && img) name = clean(attr(img, "alt")).replace(/^yes!\s*/i, "");
            if (!name) name = m[1];
            let imageUrl = "";
            if (img) {
                const raw = attr(img, "src") || attr(img, "data-src");
                try { imageUrl = raw ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
            }
            list.push({ name: name, link: link, imageUrl: imageUrl });
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    pageTitle(doc) {
        return clean(nodeText(doc.selectFirst("title"))).slice(0, 120);
    }

    // 게시물 사진 주소 모으기. 기본은 div.jpeg a[href], 구조가 바뀌었으면 같은 페이지 안의
    // 사진 파일 링크·이미지(x.uuu.cam / /pics/ 경로)까지 넓혀 본다.
    photoUrls(doc, pageUrl) {
        const photos = [];
        const pushPhoto = function (raw) {
            if (!raw || !/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(raw)) return;
            let abs;
            try { abs = absoluteUrl(raw, pageUrl); } catch (e) { return; }
            if (/^https?:\/\//i.test(abs) && photos.indexOf(abs) < 0) photos.push(abs);
        };
        for (const a of doc.select("div.jpeg a[href]")) pushPhoto(attr(a, "href"));
        if (!photos.length) {
            for (const img of doc.select("div.jpeg img")) pushPhoto(attr(img, "data-src") || attr(img, "data-original") || attr(img, "src"));
        }
        if (!photos.length) {
            for (const a of doc.select("a[href]")) {
                const raw = attr(a, "href");
                if (/(?:x\.uuu\.cam|\/pics\/)/i.test(raw)) pushPhoto(raw);
            }
        }
        if (!photos.length) {
            for (const img of doc.select("img")) {
                const raw = attr(img, "data-src") || attr(img, "data-original") || attr(img, "src");
                if (/(?:x\.uuu\.cam|\/pics\/)/i.test(raw)) pushPhoto(raw);
            }
        }
        return photos;
    }

    async parseGallery(doc, pageUrl, path) {
        let photos = this.photoUrls(doc, pageUrl);
        let title = this.pageTitle(doc);
        if (!photos.length && WEBVIEW_FALLBACK) {
            // 0.1.2: 사진이 0장이면 WebView 로 한 번 더 실제 페이지를 받아 본다
            // (200 으로 온 안내·차단 페이지이거나 Client 응답이 다른 HTML 인 경우의 복구).
            try {
                const html = await this.viaWebview(pageUrl);
                if (html && !this.isBlockedPage(html)) {
                    const doc2 = new Document(html);
                    const photos2 = this.photoUrls(doc2, pageUrl);
                    if (photos2.length) { doc = doc2; photos = photos2; }
                    const t2 = this.pageTitle(doc2);
                    if (t2) title = t2;
                }
            } catch (e) { }
        }
        if (!photos.length) {
            const last = this._lastFetch || {};
            const info = [];
            if (last.status) info.push("HTTP " + last.status);
            info.push(pageUrl);
            if (title) info.push("제목 \"" + title + "\"");
            const sample = clean((doc && doc.selectFirst("h1") && nodeText(doc.selectFirst("h1"))) || "").slice(0, 60);
            if (sample) info.push("h1 \"" + sample + "\"");
            throw new Error("갤러리 사진을 찾을 수 없습니다 (" + info.join(" · ") + "). 게시물 화면(div.jpeg 사진 목록)이 없는 응답입니다 — Cloudflare 차단·안내 페이지이거나 사이트 화면 구조가 바뀐 경우입니다. VPN이나 앱의 출구 노드를 바꿔 다시 시도해 보세요.");
        }
        let name = "";
        const firstImg = doc.selectFirst("div.jpeg img");
        if (firstImg) name = clean(attr(firstImg, "alt")).replace(/\s*jpg\s*\d+\s*$/i, "");
        if (!name) name = nodeText(doc.selectFirst("h1"));
        if (!name) name = clean(path.replace(/^\/+|\/+$/g, "").replace(/-/g, " "));
        const genre = [];
        for (const a of doc.select("h6 a[href^='/sex/']")) {
            const t = nodeText(a);
            if (t && genre.indexOf(t) < 0 && t.length <= 30) genre.push(t);
        }
        return { name: name, photos: photos, genre: genre };
    }
}
