const mangayomiSources = [{
    "id": 281403816,
    "name": "Kiutaku",
    "lang": "en",
    "baseUrl": "https://kiutaku.com",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/n.png",
    "version": "0.1.1",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "kiutaku.com(Kiutaku)의 성인(NSFW) 코스프레 사진 갤러리 확장입니다. 목록은 20개 단위(?start=)와 태그(/tag/<번호>), 검색(/?search=)을 쓰고, 상세는 ?page=N 쪽으로 나뉜 사진을 3개씩 병렬로 미리 받아 합칩니다. 사진은 mitaku.net 에서 불러옵니다. 2026-12-24 기준 mitaku.net 이 Cloudflare 관리 챌린지를 걸어(HTTP 403) 서버 라이브 확인은 못 했고, 사이트 HTML 구조로 작성했습니다. 앱에서 사진이 안 보이면 VPN이나 앱 설정의 출구 노드를 켜 주세요. 사이트 주소가 바뀌면 소스 설정의 '사이트 주소'를 바꿔 주세요. 소스 설정에 '기본 카테고리'(태그)와 '사용자 정의 카테고리'(태그 번호)를 두었고, 설치 시점 getSourcePreferences()는 정적 목록만 돌려줍니다. 0.1.1에서는 사진이 보이지 않던 문제를 고쳤습니다. 사진 호스트 mitaku.net 이 다른 사이트(kiutaku.com) 레퍼러가 붙은 이미지 요청을 Cloudflare hotlink 로 막아(2026-12-25 일본 출구 브라우저에서 확인: kiutaku.com 안의 이미지는 모두 로드 실패, mitaku.net 자체 페이지에서는 Referer https://mitaku.net/ 로 정상 로드) 표지·본문 사진의 Referer 를 https://mitaku.net/ 로 보냅니다. 그래도 이미지가 안 보이면 VPN 이나 앱 설정의 출구 노드를 켜 주세요."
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


// 사이트별 설정: Kiutaku (kiutaku.com — Xiuren 계열 코스프레 사진 갤러리, 이미지는 mitaku.net)
const ACCEPT_LANGUAGE = "en-US,en;q=0.9,ja;q=0.8";
const WEBVIEW_FALLBACK = false;
const SITE_TIMEOUT = 15;
// 0.1.1: 사진 호스트 mitaku.net 은 다른 사이트(kiutaku.com) 레퍼러가 붙은 이미지 요청을
// Cloudflare hotlink 로 막는다(2026-12-25 일본 출구 브라우저 확인: kiutaku.com 페이지 안의
// mitaku.net 이미지는 모두 로드 실패(naturalWidth 0, status 0), mitaku.net 자체 페이지에서는
// Referer https://mitaku.net/ 로 정상 로드, 주소를 직접 열 때(레퍼러 없음)도 정상).
// 앱은 표지·본문 이미지에 getHeaders(baseUrl) 결과를 쓰고 다운로드는 getPageList 의 페이지별
// 헤더를 쓰므로, 두 곳 모두 사진 호스트 레퍼러로 맞춘다.
const IMAGE_REFERER = "https://mitaku.net/";
const SITE_BASE_SUMMARY = "비워 두면 기본 주소(https://kiutaku.com)를 씁니다. 사진은 mitaku.net 에서 불러옵니다";
const SITE_BASE_HINT = "예: https://kiutaku.com";
const SITE_CUSTOM_SUMMARY = "쉼표로 구분한 태그 번호 (예: 516, 12). /tag/<번호> 목록을 씁니다";
const SITE_CUSTOM_HINT = "Kiutaku 태그 번호(예: 516, 12)를 쉼표(,)로 구분해 적으세요.";
const SITE_DEFAULT_CATEGORY = "";
// [필터 값, 표시 이름] — 2026-12-24 홈 태그 목록(/tag/<번호>) 기준.
const SITE_CATEGORIES = [
    ["", "최신 사진"],
    ["516", "Byoru"],
    ["1948", "BrownDust2"],
    ["2229", "Nekyndalia"],
    ["12", "Hatsune Miku"],
    ["13", "Vocaloid"],
    ["2077", "Rumipeach"],
    ["1109", "Harry Potter"],
    ["1395", "Tiny Asa"],
    ["2154", "Draco Malfoy"],
    ["1757", "Dandadan"],
    ["1758", "Momo Ayase"],
    ["2225", "Virtual Waifuwu"],
    ["88", "Fate / Grand Order"],
    ["159", "Shuten Douji"],
    ["677", "Umeko J"],
    ["38", "Tsunade"],
    ["899", "NIKKE"],
    ["1363", "King Angel"],
    ["77", "Potato Godzilla"],
    ["1607", "Zenless Zone Zero"],
    ["2023", "Yidhari"],
    ["59", "Hana Bunny"],
    ["110", "Black Widow"],
    ["111", "Marvel"],
    ["1556", "Cha Hae-In"],
    ["1557", "Solo Leveling"],
    ["2108", "KitsuneKiisses"],
    ["658", "Mushoku Tensei"],
    ["2228", "Eris Greyrat"],
    ["1723", "Wuthering Waves"],
    ["2061", "Lynae"],
    ["1857", "Machi 馬吉"],
    ["1801", "Miakanayuri"],
    ["2226", "Princess Fiona"],
    ["2227", "Shrek"],
    ["905", "Neppu ネップ"],
    ["1819", "Cinderella"],
    ["1305", "Honkai: Star Rail"],
    ["1553", "Black Swan"],
    ["100", "Ely"]
];

class DefaultExtension extends BaseExtension {
    // 표지·본문 이미지 요청에 쓰는 헤더. Referer 를 사진 호스트(mitaku.net)로 둬서 hotlink 차단을 피한다.
    getHeaders(url) {
        const headers = super.getHeaders(url);
        headers["Referer"] = IMAGE_REFERER;
        return headers;
    }

    // 다운로드는 페이지별 headers 가 우선하므로 여기서도 사진 호스트 레퍼러를 준다.
    async getPageList(url) {
        const pages = await super.getPageList(url);
        const headers = { "User-Agent": USER_AGENT, "Referer": IMAGE_REFERER, "Accept": IMAGE_ACCEPT };
        return pages.map(p => ({ url: p.url, headers: headers }));
    }

    detailPath(url) {
        const p = pathOf(url);
        const m = /^\/(\d+)(?:\?.*)?$/.exec(p);
        if (!m) return "";
        return "/" + m[1];
    }

    listPath(cat, page, kind) {
        const start = (page - 1) * 20;
        if (cat) return "/tag/" + encodeURIComponent(cat) + (page > 1 ? "?start=" + start : "");
        return page > 1 ? "/?start=" + start : "/";
    }

    searchPath(query, page) {
        const start = (page - 1) * 20;
        return "/?search=" + encodeURIComponent(query) + (page > 1 ? "&start=" + start : "");
    }

    nextExists(doc, pageUrl) {
        const m = /[?&]start=(\d+)/.exec(pageUrl);
        const cur = m ? Number(m[1]) : 0;
        const next = cur + 20;
        const re = new RegExp("[?&]start=" + next + "(?:&|$)");
        for (const a of doc.select("a[href]")) {
            if (re.test(attr(a, "href"))) return true;
        }
        return false;
    }

    parseListing(doc, pageUrl) {
        const list = [];
        for (const item of doc.select("div.items-row")) {
            const a = item.selectFirst(".item-thumb a[href]") || item.selectFirst("h2 a[href]") || item.selectFirst("a[href]");
            if (!a) continue;
            const href = attr(a, "href");
            const link = pathOf(href).replace(/[?#].*$/, "");
            if (!/^\/\d+$/.test(link)) continue;
            const img = item.selectFirst("img");
            let name = nodeText(item.selectFirst("h2 a")) || nodeText(item.selectFirst("h2"));
            if (!name && img) name = clean(attr(img, "alt"));
            if (!name) name = link;
            let imageUrl = "";
            if (img) {
                const raw = attr(img, "src") || attr(img, "data-src");
                try { imageUrl = raw ? absoluteUrl(raw, pageUrl) : ""; } catch (e) { imageUrl = ""; }
            }
            list.push({ name: name, link: link, imageUrl: imageUrl });
        }
        return { list: list, hasNext: list.length > 0 && this.nextExists(doc, pageUrl) };
    }

    contentPhotos(doc, pageUrl) {
        const out = [];
        for (const img of doc.select(".article-fulltext img")) {
            const raw = attr(img, "src") || attr(img, "data-src");
            if (!raw) continue;
            let abs;
            try { abs = absoluteUrl(raw, pageUrl); } catch (e) { continue; }
            if (/^https?:\/\//i.test(abs) && out.indexOf(abs) < 0) out.push(abs);
        }
        return out;
    }

    totalPages(doc, path) {
        let max = 1;
        const re = new RegExp("^" + path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\?page=(\\d+)$");
        for (const a of doc.select("a[href]")) {
            const m = re.exec(pathOf(attr(a, "href")));
            if (m) max = Math.max(max, Number(m[1]));
        }
        return max;
    }

    async parseGallery(doc, pageUrl, path) {
        let name = nodeText(doc.selectFirst("h1"));
        if (!name) name = nodeText(doc.selectFirst("h2"));
        if (!name) throw new Error("갤러리 제목을 찾을 수 없습니다.");
        const photos = this.contentPhotos(doc, pageUrl);
        const total = this.totalPages(doc, path);
        if (total > 1) {
            const max = Math.min(total, 30);
            const pages = [];
            for (let p = 2; p <= max; p++) pages.push(p);
            const results = await this.parallel(pages, async (p) => {
                const html = await this.fetchQuiet(path + "?page=" + p);
                if (!html) return [];
                return this.contentPhotos(new Document(html), this.urlOf(path + "?page=" + p));
            });
            for (const arr of results) for (const u of arr) if (photos.indexOf(u) < 0) photos.push(u);
        }
        const genre = [];
        for (const a of doc.select("a[href^='/tag/']")) {
            const t = nodeText(a);
            if (t && genre.indexOf(t) < 0) genre.push(t);
        }
        return { name: name, photos: photos, genre: genre };
    }
}
