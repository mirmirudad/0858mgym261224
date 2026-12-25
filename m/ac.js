// Hitomi (https://hitomi.la) — Mangayomi 확장 (0.1.0)
// 2026-12-26 사이트 확인(live, ltn.gold-usergeneratedcontent.net):
//  · 목록(nozomi): 25개 id/쪽, 4바이트 big-endian int32. Range 요청으로 한 쪽(100바이트)만 읽는다.
//      최신: <ltn>/index-<lang>.nozomi      발행순: <ltn>/date/published-<lang>.nozomi
//      인기: <ltn>/popular/<today|week|month|year>-<lang>.nozomi
//      종류: <ltn>/type/<doujinshi|manga|artistcg|gamecg|imageset|anime>-<lang>.nozomi
//      태그: <ltn>/tag/<female:big%20breasts|male:...|일반태그>-<lang>.nozomi
//      작가·그룹·시리즈·캐릭터: <ltn>/<artist|group|series|character>/<이름>-<lang>.nozomi (404 = 결과 없음)
//  · 검색: 단어는 <ltn>/galleriesindex/galleries.<version>.index 트리와 .data 블록에서
//      sha256(단어) 앞 4바이트로 찾는다. "태그분류:값" 꼴은 위 nozomi 목록과 교집합.
//  · 목록 카드: <ltn>/galleryblock/<id>.html (제목·링크·썸네일)
//  · 상세·사진: <ltn>/galleries/<id>.js 안 `var galleryinfo = {...};`
//      사진 주소: gg.js(오프셋·경로 접두어) + 파일 hash → https://w{1|2}.gold-usergeneratedcontent.net/<prefix>/<hash끝3자리 10진>/<hash>.webp
//      (AVIF: a{1|2}, 파일에 hasavif 가 있을 때) · 썸네일: https://{a|b}tn.gold-usergeneratedcontent.net/webpbigtn/<h끝1>/<h끝3~2>/<hash>.webp
//  · 제목이 "로마자/영어 | 한국어" 형태로 오면 한국어 제목을 먼저 보여준다.
const mangayomiSources = [{
    "id": 1236909907,
    "name": "Hitomi",
    "lang": "ko",
    "baseUrl": "https://hitomi.la",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/ac.png",
    "version": "0.1.0",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false
}];

const HITOMI_UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
const LTN = "https://ltn.gold-usergeneratedcontent.net";
const HITOMI_CDN = "gold-usergeneratedcontent.net";
const PAGE_SIZE = 25;
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";

// [값, 표시 이름] — 언어(nozomi 의 <lang>)
const LANGS = [
    ["all", "전체"],
    ["korean", "한국어"],
    ["japanese", "일본어"],
    ["english", "영어"],
    ["chinese", "중국어"],
    ["spanish", "스페인어"],
    ["french", "프랑스어"],
    ["german", "독일어"],
    ["italian", "이탈리아어"],
    ["portuguese", "포르투갈어"],
    ["russian", "러시아어"],
    ["ukrainian", "우크라이나어"],
    ["polish", "폴란드어"],
    ["czech", "체코어"],
    ["hungarian", "헝가리어"],
    ["turkish", "터키어"],
    ["arabic", "아랍어"],
    ["hindi", "힌디어"],
    ["indonesian", "인도네시아어"],
    ["vietnamese", "베트남어"],
    ["thai", "태국어"],
    ["esperanto", "에스페란토"],
    ["catalan", "카탈루냐어"],
    ["danish", "덴마크어"],
    ["estonian", "에스토니아어"],
    ["javanese", "자바어"],
    ["cebuano", "세부아노어"]
];
const LANG_NAMES = {
    korean: "한국어", japanese: "일본어", english: "영어", chinese: "중국어", spanish: "스페인어", french: "프랑스어",
    german: "독일어", italian: "이탈리아어", portuguese: "포르투갈어", russian: "러시아어", ukrainian: "우크라이나어",
    polish: "폴란드어", czech: "체코어", hungarian: "헝가리어", turkish: "터키어", arabic: "아랍어", hindi: "힌디어",
    indonesian: "인도네시아어", vietnamese: "베트남어", thai: "태국어", esperanto: "에스페란토", catalan: "카탈루냐어",
    danish: "덴마크어", estonian: "에스토니아어", javanese: "자바어", cebuano: "세부아노어"
};
// 종류(nozomi 의 <type>)
const TYPES = [
    ["", "전체"],
    ["doujinshi", "동인지"],
    ["manga", "만화"],
    ["artistcg", "아티스트 CG"],
    ["gamecg", "게임 CG"],
    ["imageset", "이미지셋"],
    ["anime", "애니"]
];
const TYPE_NAMES = { doujinshi: "동인지", manga: "만화", artistcg: "아티스트 CG", gamecg: "게임 CG", imageset: "이미지셋", anime: "애니" };
// 태그 분류(검색어 앞에 붙는 접두 namespace)
const CATEGORIES = [
    ["", "전체"],
    ["female", "여성 태그 (female:)"],
    ["male", "남성 태그 (male:)"],
    ["tag", "일반 태그 (tag:)"],
    ["artist", "작가 (artist:)"],
    ["group", "그룹 (group:)"],
    ["series", "시리즈 (series:)"],
    ["character", "캐릭터 (character:)"]
];
const CATEGORY_NAMES = {
    female: "여성 태그", male: "남성 태그", tag: "일반 태그", artist: "작가", group: "그룹", series: "시리즈", character: "캐릭터"
};
// 정렬(nozomi 목록 종류)
const SORTS = [
    ["index", "최신순 (추가순)"],
    ["published", "발행순"],
    ["today", "인기: 오늘"],
    ["week", "인기: 주간"],
    ["month", "인기: 월간"],
    ["year", "인기: 연간"]
];

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();

function hasHangul(s) {
    return /[\uac00-\ud7a3\u1100-\u11ff\u3130-\u318f]/.test(String(s === undefined || s === null ? "" : s));
}

// "himitu no bosi soukann | 비밀의 모자상간" → "비밀의 모자상간 | himitu no bosi soukann"
function koreanFirstTitle(title, titleJpn) {
    const t = clean(title);
    const j = clean(titleJpn);
    const list = [t, j];
    for (const c of list) {
        if (!c) continue;
        const parts = c.split(/\s*[|｜]\s*/).filter(x => x !== "");
        if (parts.length > 1) {
            const kor = parts.filter(hasHangul);
            if (kor.length) {
                if (hasHangul(parts[0])) return c;
                const rest = parts.filter(x => !hasHangul(x));
                return kor.join(" | ") + (rest.length ? " | " + rest.join(" | ") : "");
            }
        }
    }
    if (hasHangul(t)) return t;
    if (hasHangul(j)) return j;
    return t || j || "";
}

function originalTitleLines(title, titleJpn, shown) {
    const out = [];
    const t = clean(title), j = clean(titleJpn);
    if (j && j !== shown) out.push("일본어 원제: " + j);
    if (t && t !== shown) out.push("원제: " + t);
    return out;
}

function encodePath(s) {
    return encodeURIComponent(String(s)).replace(/%3A/gi, ":");
}

// 앱은 charset 이 없는 응답(application/x-nozomi 등)을 바이트당 한 글자(Latin-1)로 넘긴다.
function bytesOf(str) {
    const s = String(str === undefined || str === null ? "" : str);
    const n = s.length;
    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) out[i] = s.charCodeAt(i) & 255;
    return out;
}

function readInt32(b, at) {
    return ((b[at] & 255) << 24 | (b[at + 1] & 255) << 16 | (b[at + 2] & 255) << 8 | (b[at + 3] & 255));
}
function readUint32(b, at) {
    return (((b[at] & 255) << 24 | (b[at + 1] & 255) << 16 | (b[at + 2] & 255) << 8 | (b[at + 3] & 255)) >>> 0);
}

function intsFromBytes(b) {
    const out = [];
    for (let i = 0; i + 4 <= b.length; i += 4) out.push(readInt32(b, i));
    return out;
}

function utf8Bytes(str) {
    const s = String(str === undefined || str === null ? "" : str);
    const out = [];
    for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i);
        if (c >= 0xD800 && c <= 0xDBFF && i + 1 < s.length) {
            const d = s.charCodeAt(i + 1);
            if (d >= 0xDC00 && d <= 0xDFFF) { c = 0x10000 + ((c - 0xD800) << 10) + (d - 0xDC00); i++; }
        }
        if (c < 0x80) out.push(c);
        else if (c < 0x800) out.push(0xC0 | (c >> 6), 0x80 | (c & 63));
        else if (c < 0x10000) out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
        else out.push(0xF0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return Uint8Array.from(out);
}

const SHA_K = [
    1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401,
    607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628,
    770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
    113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
    2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616,
    659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424,
    2428436474, 2756734187, 3204031479, 3329325298
];
function sha256(msg) {
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const h = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
    const len = msg.length;
    const padded = new Uint8Array(((len + 9 + 63) >> 6) << 6);
    padded.set(msg);
    padded[len] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setUint32(padded.length - 8, Math.floor(len / 536870912));
    dv.setUint32(padded.length - 4, (len * 8) >>> 0);
    const w = new Uint32Array(64);
    for (let off = 0; off < padded.length; off += 64) {
        for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, hh] = h;
        for (let i = 0; i < 64; i++) {
            const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + SHA_K[i] + w[i]) >>> 0;
            const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
            hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0;
        h[4] = (h[4] + e) >>> 0; h[5] = (h[5] + f) >>> 0; h[6] = (h[6] + g) >>> 0; h[7] = (h[7] + hh) >>> 0;
    }
    const out = new Uint8Array(32);
    const odv = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) odv.setUint32(i * 4, h[i]);
    return out;
}

function compareBytes(a, b) {
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) {
        if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
    }
    return 0;
}

// 인덱스 노드(464바이트): 키 개수, [길이+바이트]*, 데이터 개수, [offset(int64)+length(int32)]*, 하위 노드 오프셋 17개(int64)
function parseIndexNode(b) {
    let a = 0;
    const n = () => { const v = readInt32(b, a); a += 4; return v; };
    const s64 = () => { const hi = readUint32(b, a), lo = readUint32(b, a + 4); a += 8; return hi * 4294967296 + lo; };
    const kc = n();
    const keys = [];
    for (let i = 0; i < kc && a < b.length; i++) {
        const len = n();
        keys.push(b.subarray(a, a + len));
        a += len;
    }
    const dc = n();
    const datas = [];
    for (let i = 0; i < dc; i++) {
        const offset = s64();
        const length = n();
        datas.push({ offset: offset, length: length });
    }
    const subs = [];
    for (let i = 0; i < 17; i++) subs.push(s64());
    return { keys: keys, datas: datas, subs: subs };
}

function galleryId(url) {
    const s = String(url === undefined || url === null ? "" : url).split(/[?#]/)[0];
    const m = /-(\d+)\.html?$/i.exec(s) || /\/galleries\/(\d+)\.js$/i.exec(s) || /(\d+)(?:\.(?:html|js))?\/?$/.exec(s);
    if (!m) throw new Error("Hitomi 갤러리 주소가 아닙니다.");
    return m[1];
}

function imageId(hash) {
    const m = /(..)(.)$/.exec(String(hash || ""));
    if (!m) throw new Error("Hitomi 이미지 해시가 비정상입니다.");
    return parseInt(m[2] + m[1], 16);
}

function hitomiDateMs(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(?:\.\d+)?([+-]\d{2})/.exec(String(s || ""));
    if (!m) return 0;
    const t = Date.parse(m[1] + "-" + m[2] + "-" + m[3] + "T" + m[4] + ":" + m[5] + ":" + m[6] + m[7] + ":00");
    return isNaN(t) ? 0 : t;
}

function pick(filters, type) {
    for (const f of (filters || [])) {
        if (!f || f.type !== type || !Array.isArray(f.values) || !f.values.length) continue;
        const opt = f.values[f.state || 0];
        if (!opt) continue;
        return opt.value === undefined || opt.value === null ? "" : String(opt.value);
    }
    return null;
}

function splitCustom(raw) {
    const out = [];
    for (const part of String(raw === undefined || raw === null ? "" : raw).split(/[,\n\r;]+/)) {
        const s = clean(part);
        if (s && out.indexOf(s) < 0) out.push(s);
    }
    return out;
}

function titleCase(s) {
    return String(s === undefined || s === null ? "" : s).replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
}

function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }
    get client() { return this._client || (this._client = new Client({ timeout: 30, connectTimeout: 10 })); }
    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    get baseUrl() { return this.source.baseUrl || "https://hitomi.la"; }

    getHeaders(url) {
        return { "User-Agent": HITOMI_UA, "Referer": "https://hitomi.la/", "Accept": IMAGE_ACCEPT };
    }

    defaultLanguage() {
        const v = this.pref("default_language");
        for (const l of LANGS) if (l[0] === v) return v;
        return "korean";
    }
    defaultType() {
        const v = this.pref("default_type");
        for (const t of TYPES) if (t[0] === v) return v;
        return "";
    }
    defaultCategory() {
        const v = this.pref("default_category");
        for (const c of CATEGORIES) if (c[0] === v) return v;
        return "";
    }
    defaultSort() {
        const v = this.pref("default_sort");
        for (const s of SORTS) if (s[0] === v) return v;
        return "index";
    }
    imageFormat() { return this.pref("image_format") === "avif" ? "avif" : "webp"; }

    // 사용자 정의 카테고리: 쉼표로 구분한 히토미 검색식 — 분류 필터에 "q:<검색식>" 항목으로 추가된다.
    customCategories() {
        const out = [];
        const seen = {};
        for (const raw of splitCustom(this.pref("custom_categories"))) {
            const key = raw.toLowerCase();
            if (seen[key]) continue;
            seen[key] = 1;
            out.push(["q:" + raw, raw]);
            if (out.length >= 30) break;
        }
        return out;
    }

    // 설치 시점에도 앱이 기본값을 읽으려고 부른다 → SharedPreferences 를 절대 부르지 않는 순수 정적 목록.
    getSourcePreferences() {
        return [
            {
                key: "default_language",
                listPreference: {
                    title: "기본 언어",
                    summary: "%s",
                    valueIndex: 1,
                    entries: LANGS.map(l => l[1]),
                    entryValues: LANGS.map(l => l[0])
                }
            },
            {
                key: "default_type",
                listPreference: {
                    title: "기본 종류 (카테고리)",
                    summary: "%s",
                    valueIndex: 0,
                    entries: TYPES.map(t => t[1]),
                    entryValues: TYPES.map(t => t[0])
                }
            },
            {
                key: "default_category",
                listPreference: {
                    title: "기본 태그 분류",
                    summary: "%s",
                    valueIndex: 0,
                    entries: CATEGORIES.map(c => c[1]),
                    entryValues: CATEGORIES.map(c => c[0])
                }
            },
            {
                key: "default_sort",
                listPreference: {
                    title: "기본 정렬",
                    summary: "%s",
                    valueIndex: 0,
                    entries: SORTS.map(s => s[1]),
                    entryValues: SORTS.map(s => s[0])
                }
            },
            {
                key: "custom_categories",
                editTextPreference: {
                    title: "사용자 정의 카테고리 (검색식)",
                    summary: "쉼표로 구분한 검색식 (예: female:big_breasts, language:korean artist:purintai)",
                    value: "",
                    dialogTitle: "사용자 정의 카테고리",
                    dialogMessage: "히토미 검색식을 쉼표(,)로 구분해 적으면 태그 분류 필터 목록에 추가됩니다. 예: female:big_breasts, language:japanese type:doujinshi, artist:hatakeyama_tohya"
                }
            },
            {
                key: "image_format",
                listPreference: {
                    title: "이미지 형식",
                    summary: "%s",
                    valueIndex: 0,
                    entries: ["WebP (호환)", "AVIF (저용량)"],
                    entryValues: ["webp", "avif"]
                }
            }
        ];
    }

    getFilterList() {
        const cats = CATEGORIES.map(c => ({ type_name: "SelectOption", name: c[1], value: c[0] }));
        for (const c of this.customCategories()) cats.push({ type_name: "SelectOption", name: c[1], value: c[0] });
        const stateOf = (pairs, value) => {
            for (let i = 0; i < pairs.length; i++) if (pairs[i][0] === value) return i;
            return 0;
        };
        return [
            {
                type_name: "SelectFilter", type: "sort", name: "정렬", state: stateOf(SORTS, this.defaultSort()),
                values: SORTS.map(s => ({ type_name: "SelectOption", name: s[1], value: s[0] }))
            },
            {
                type_name: "SelectFilter", type: "language", name: "언어", state: stateOf(LANGS, this.defaultLanguage()),
                values: LANGS.map(l => ({ type_name: "SelectOption", name: l[1], value: l[0] }))
            },
            {
                type_name: "SelectFilter", type: "type", name: "종류 (카테고리)", state: stateOf(TYPES, this.defaultType()),
                values: TYPES.map(t => ({ type_name: "SelectOption", name: t[1], value: t[0] }))
            },
            { type_name: "SelectFilter", type: "category", name: "태그 분류", state: stateOf(CATEGORIES, this.defaultCategory()), values: cats }
        ];
    }

    async fetchRes(url, extra) {
        const headers = Object.assign({ "User-Agent": HITOMI_UA, "Referer": "https://hitomi.la/" }, extra || {});
        let lastErr = null;
        for (let attempt = 0; attempt < 3; attempt++) {
            if (attempt > 0) await sleep(400 * attempt);
            try {
                const res = await this.client.get(url, headers);
                const code = res && typeof res.statusCode === "number" ? res.statusCode : 0;
                if (code === 404 || code === 416) return res;
                if (code >= 200 && code < 300) return res;
                lastErr = new Error("Hitomi 요청에 실패했습니다 (HTTP " + code + ").");
            } catch (e) { lastErr = e; }
        }
        throw lastErr || new Error("Hitomi 요청에 실패했습니다.");
    }

    headerOf(res, name) {
        const h = res && res.headers;
        if (!h) return "";
        const want = String(name).toLowerCase();
        for (const k of Object.keys(h)) if (String(k).toLowerCase() === want) return String(h[k] === undefined || h[k] === null ? "" : h[k]);
        return "";
    }

    // ---------- nozomi 목록 ----------
    nozomiUrl(area, tag, lang) {
        const file = encodePath(tag + "-" + lang + ".nozomi");
        return area ? (LTN + "/" + encodePath(area) + "/" + file) : (LTN + "/" + file);
    }

    sortTarget(sort) {
        if (sort === "published") return { area: "date", tag: "published" };
        if (sort === "today" || sort === "week" || sort === "month" || sort === "year") return { area: "popular", tag: sort };
        return { area: null, tag: "index" };
    }

    async nozomiPage(area, tag, lang, page) {
        const url = this.nozomiUrl(area, tag, lang);
        const start = PAGE_SIZE * (page - 1) * 4;
        const end = start + PAGE_SIZE * 4 - 1;
        const res = await this.fetchRes(url, { "Range": "bytes=" + start + "-" + end, "Accept": "*/*" });
        if (res.statusCode === 416) return { ids: [], hasNext: false };
        if (res.statusCode === 404) return { ids: [], hasNext: false };
        let bytes = bytesOf(res.body);
        if (res.statusCode === 200 && bytes.length > PAGE_SIZE * 4) bytes = bytes.subarray(start, Math.min(bytes.length, end + 1));
        const ids = intsFromBytes(bytes);
        const cr = this.headerOf(res, "content-range");
        let total = 0;
        if (cr) { const m = /\/(\d+)\s*$/.exec(cr); if (m) total = Number(m[1]); }
        const hasNext = total > 0 ? (end + 1 < total) : (ids.length === PAGE_SIZE);
        return { ids: ids, hasNext: hasNext };
    }

    async nozomiAll(area, tag, lang) {
        const url = this.nozomiUrl(area, tag, lang);
        const res = await this.fetchRes(url, { "Accept": "*/*" });
        if (res.statusCode === 404 || res.statusCode === 416) return null;
        return intsFromBytes(bytesOf(res.body));
    }

    // ---------- 검색 인덱스(galleriesindex) ----------
    async indexVersion() {
        if (this._ver && Date.now() - this._verAt < 600000) return this._ver;
        const res = await this.fetchRes(LTN + "/galleriesindex/version?_=" + Date.now(), { "Accept": "*/*" });
        if (res.statusCode !== 200) throw new Error("Hitomi 검색 인덱스를 불러오지 못했습니다 (HTTP " + res.statusCode + ").");
        this._ver = String(res.body || "").trim();
        this._verAt = Date.now();
        this._nodes = {};
        return this._ver;
    }

    async indexNode(offset) {
        const ver = await this.indexVersion();
        const cache = this._nodes || (this._nodes = {});
        if (cache[offset]) return cache[offset];
        const res = await this.fetchRes(LTN + "/galleriesindex/galleries." + ver + ".index", { "Range": "bytes=" + offset + "-" + (offset + 463), "Accept": "*/*" });
        if (res.statusCode === 404 || res.statusCode === 416) return null;
        const bytes = bytesOf(res.body);
        if (bytes.length < 12) return null;
        const node = parseIndexNode(bytes);
        cache[offset] = node;
        return node;
    }

    async indexIds(data) {
        if (!data || data.length < 4) return [];
        const ver = await this.indexVersion();
        const res = await this.fetchRes(LTN + "/galleriesindex/galleries." + ver + ".data", { "Range": "bytes=" + data.offset + "-" + (data.offset + data.length - 1), "Accept": "*/*" });
        if (res.statusCode === 404 || res.statusCode === 416) return [];
        const bytes = bytesOf(res.body);
        if (bytes.length < 4) return [];
        const count = readInt32(bytes, 0);
        if (!(count > 0) || count > 5000000) return [];
        const out = [];
        for (let i = 0; i < count && 8 + i * 4 <= bytes.length; i++) out.push(readInt32(bytes, 4 + i * 4));
        return out;
    }

    async wordIds(word) {
        const w = clean(word).toLowerCase();
        if (!w) return [];
        const key = sha256(utf8Bytes(w)).subarray(0, 4);
        let node = await this.indexNode(0);
        let guard = 0;
        while (node && guard++ < 12) {
            if (!node.keys.length) return [];
            let idx = node.keys.length;
            let exact = false;
            for (let i = 0; i < node.keys.length; i++) {
                const c = compareBytes(key, node.keys[i]);
                if (c <= 0) { idx = i; exact = (c === 0); break; }
            }
            if (exact) return await this.indexIds(node.datas[idx]);
            if (idx >= node.keys.length || !node.subs[idx]) return [];
            node = await this.indexNode(node.subs[idx]);
        }
        return [];
    }

    // 한 검색어 → 갤러리 id 목록 (실패/없음 = 빈 배열)
    async idsForTerm(text, lang) {
        const raw = clean(text).toLowerCase();
        if (!raw) return [];
        const idx = raw.indexOf(":");
        if (idx > 0) {
            const ns = raw.slice(0, idx).trim();
            const val = raw.slice(idx + 1).replace(/_/g, " ").trim();
            if (!val) return [];
            if (ns === "language") {
                const ids = await this.nozomiAll(null, "index", val);
                return ids || [];
            }
            if (ns === "female" || ns === "male") {
                let ids = await this.nozomiAll("tag", ns + ":" + val, lang);
                if (ids === null && lang !== "all") ids = await this.nozomiAll("tag", ns + ":" + val, "all");
                return ids || [];
            }
            if (ns === "type" || ns === "artist" || ns === "group" || ns === "series" || ns === "character" || ns === "tag") {
                let ids = await this.nozomiAll(ns, val, lang);
                if (ids === null && lang !== "all") ids = await this.nozomiAll(ns, val, "all");
                if (ids === null && ns === "artist") {
                    ids = await this.nozomiAll("group", val, lang);
                    if (ids === null && lang !== "all") ids = await this.nozomiAll("group", val, "all");
                }
                return ids || [];
            }
        }
        return await this.wordIds(raw.replace(/_/g, " "));
    }

    buildTerms(query, cat, type, lang) {
        const terms = [];
        const words = clean(query).toLowerCase().split(/\s+/).filter(Boolean);
        let extra = [];
        if (cat && cat.indexOf("q:") === 0) extra = clean(cat.slice(2)).toLowerCase().split(/\s+/).filter(Boolean);
        const prefix = cat && cat.indexOf("q:") !== 0 ? cat : "";
        for (const w of words.concat(extra)) {
            let neg = false;
            let t = w;
            if (t.length > 1 && t.charAt(0) === "-") { neg = true; t = t.slice(1); }
            if (t.indexOf(":") < 0 && prefix) t = prefix + ":" + t;
            if (t) terms.push({ neg: neg, text: t });
        }
        if (type && !terms.some(x => /^type:/i.test(x.text))) terms.push({ neg: false, text: "type:" + type });
        const hasLangTerm = terms.some(x => x.text === "language" || /^language:/i.test(x.text));
        if (lang && lang !== "all" && !hasLangTerm) terms.push({ neg: false, text: "language:" + lang });
        return terms;
    }

    async searchIds(terms, lang) {
        const pos = terms.filter(t => !t.neg).map(t => t.text);
        const neg = terms.filter(t => t.neg).map(t => t.text);
        let set = null;
        for (const text of pos) {
            const ids = await this.idsForTerm(text, lang);
            const s = new Set();
            for (const id of ids) s.add(id);
            if (set === null) set = s;
            else {
                const next = new Set();
                for (const id of set) if (s.has(id)) next.add(id);
                set = next;
            }
            if (set.size === 0) break;
        }
        for (const text of neg) {
            if (!set || set.size === 0) break;
            const ids = await this.idsForTerm(text, lang);
            for (const id of ids) set.delete(id);
        }
        return set ? Array.from(set) : [];
    }

    // ---------- 카드 ----------
    async pool(items, limit, worker) {
        const out = new Array(items.length);
        let next = 0;
        const runners = [];
        for (let r = 0; r < Math.min(limit, items.length); r++) {
            runners.push((async () => {
                while (true) {
                    const i = next++;
                    if (i >= items.length) return;
                    out[i] = await worker(items[i], i);
                }
            })());
        }
        await Promise.all(runners);
        return out;
    }

    async blockCard(id) {
        const res = await this.fetchRes(LTN + "/galleryblock/" + id + ".html", { "Accept": DOCUMENT_ACCEPT });
        if (res.statusCode === 404) return null;
        const doc = new Document(String(res.body || ""));
        const linkEl = doc.selectFirst("a.lillie");
        const href = linkEl.attr("href");
        const title = clean(doc.selectFirst("h1.lillie a").text) || clean(doc.selectFirst("h1").text);
        let thumb = doc.selectFirst("img.lazyload").attr("data-src");
        if (!thumb) {
            const srcset = doc.selectFirst("source.picturelazyload").attr("data-srcset");
            if (srcset) thumb = clean(srcset.split(",")[0].split(/\s+/)[0]);
        }
        if (thumb.indexOf("//") === 0) thumb = "https:" + thumb;
        const name = koreanFirstTitle(title, "") || ("갤러리 " + id);
        return { name: name, link: href || ("/galleries/" + id + ".html"), imageUrl: thumb };
    }

    async cards(ids, hasNext) {
        if (!ids.length) return { list: [], hasNextPage: false };
        const cards = await this.pool(ids, 6, async id => {
            try { return await this.blockCard(id); } catch (e) { return null; }
        });
        const list = cards.filter(x => x && x.name);
        return { list: list, hasNextPage: !!hasNext && list.length > 0 };
    }

    // ---------- 목록 ----------
    async browse(sort, lang, page) {
        const target = this.sortTarget(sort);
        const r = await this.nozomiPage(target.area, target.tag, lang, page);
        return await this.cards(r.ids, r.hasNext);
    }

    async browseWithDefaults(sort, page) {
        const lang = this.defaultLanguage() || "korean";
        const type = this.defaultType();
        const cat = this.defaultCategory();
        if (!type && !cat) return await this.browse(sort, lang, page);
        const filters = [
            { type: "sort", state: 0, values: [{ value: sort }] },
            { type: "language", state: 0, values: [{ value: lang }] },
            { type: "type", state: 0, values: [{ value: type }] },
            { type: "category", state: 0, values: [{ value: cat }] }
        ];
        return await this.search("", page, filters);
    }

    getLatestUpdates(page) {
        if (!Number.isInteger(page) || page < 1) return Promise.reject(new Error("올바른 페이지 번호가 아닙니다."));
        return this.browseWithDefaults("index", page);
    }

    getPopular(page) {
        if (!Number.isInteger(page) || page < 1) return Promise.reject(new Error("올바른 페이지 번호가 아닙니다."));
        return this.browseWithDefaults("today", page);
    }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("올바른 페이지 번호가 아닙니다.");
        const sortV = pick(filters, "sort");
        const sort = sortV === null || sortV === "" ? this.defaultSort() : sortV;
        const langV = pick(filters, "language");
        const lang = langV === null ? this.defaultLanguage() : (langV || "korean");
        const typeV = pick(filters, "type");
        const type = typeV === null ? this.defaultType() : typeV;
        const catV = pick(filters, "category");
        const cat = catV === null ? this.defaultCategory() : catV;

        const terms = this.buildTerms(query, cat, type, lang);
        if (!terms.length) return await this.browse(sort, lang, page);

        const ids = await this.searchIds(terms, lang);
        let ordered;
        if (sort === "index" || lang === "all") {
            ordered = ids.slice().sort((a, b) => b - a);
        } else {
            // 인기·발행순: 정렬 목록 순서를 유지하며 교집합
            const target = this.sortTarget(sort);
            const sortIds = await this.nozomiAll(target.area, target.tag, lang);
            if (sortIds && sortIds.length) {
                const keep = new Set(ids);
                ordered = sortIds.filter(x => keep.has(x));
            } else {
                ordered = ids.slice().sort((a, b) => b - a);
            }
        }
        const from = PAGE_SIZE * (page - 1);
        const pageIds = ordered.slice(from, from + PAGE_SIZE);
        return await this.cards(pageIds, ordered.length > from + PAGE_SIZE);
    }

    // ---------- 상세 ----------
    async gg() {
        if (this._gg && Date.now() - this._ggAt < 60000) return this._gg;
        const res = await this.fetchRes(LTN + "/gg.js?_=" + Date.now(), { "Accept": "*/*" });
        if (res.statusCode !== 200) throw new Error("Hitomi gg.js 를 불러오지 못했습니다 (HTTP " + res.statusCode + ").");
        const text = String(res.body || "");
        const def = /var o = (\d)/.exec(text);
        const cs = /o = (\d); break;/.exec(text);
        const prefix = /b: '(.+?)'/.exec(text);
        if (!def || !cs || !prefix) throw new Error("Hitomi gg.js 형식이 바뀌었습니다.");
        const cases = {};
        const re = /case (\d+):/g;
        let m;
        while ((m = re.exec(text)) !== null) cases[m[1]] = 1;
        this._gg = { defaultOffset: Number(def[1]), caseOffset: Number(cs[1]), cases: cases, prefix: prefix[1] };
        this._ggAt = Date.now();
        return this._gg;
    }

    hashOffset(gg, hash) {
        const g = imageId(hash);
        return gg.cases[String(g)] ? gg.caseOffset : gg.defaultOffset;
    }

    imageUrl(gg, file, format) {
        const hash = String(file.hash || "");
        const g = imageId(hash);
        const off = gg.cases[String(g)] ? gg.caseOffset : gg.defaultOffset;
        const useAvif = format === "avif" && Number(file.hasavif) && !/\.(?:gif|webp)$/i.test(String(file.name || ""));
        const ext = useAvif ? "avif" : "webp";
        return "https://" + (useAvif ? "a" : "w") + (off + 1) + "." + HITOMI_CDN + "/" + gg.prefix + g + "/" + hash + "." + ext;
    }

    thumbnail(gg, hash) {
        const h = String(hash || "");
        const off = this.hashOffset(gg, h);
        return "https://" + String.fromCharCode(97 + off) + "tn." + HITOMI_CDN + "/webpbigtn/" + h.slice(-1) + "/" + h.slice(-3, -1) + "/" + h + ".webp";
    }

    async gallery(id) {
        const cache = this._gal || (this._gal = new Map());
        const hit = cache.get(String(id));
        if (hit && Date.now() - hit.at < 300000) return hit.info;
        const res = await this.fetchRes(LTN + "/galleries/" + id + ".js", { "Accept": "*/*" });
        if (res.statusCode === 404) throw new Error("Hitomi 갤러리를 찾을 수 없습니다. 삭제되었거나 주소가 바뀐 경우입니다.");
        const text = String(res.body || "");
        const at = text.indexOf("var galleryinfo = ");
        if (at < 0) throw new Error("Hitomi 갤러리 정보 형식이 바뀌었습니다.");
        let info;
        try {
            info = JSON.parse(text.slice(at + 18).trim().replace(/;\s*$/, ""));
        } catch (e) {
            throw new Error("Hitomi 갤러리 정보를 읽지 못했습니다.");
        }
        if (!Array.isArray(info.files) || !info.files.length) throw new Error("이 갤러리에서 이미지를 찾지 못했습니다.");
        if (cache.size >= 60) cache.delete(cache.keys().next().value);
        cache.set(String(id), { at: Date.now(), info: info });
        return info;
    }

    nameList(arr, key) {
        const out = [];
        for (const item of (arr || [])) {
            if (!item) continue;
            const v = clean(typeof item === "string" ? item : (item[key] || item.name || ""));
            if (v && out.indexOf(v) < 0) out.push(titleCase(v));
        }
        return out;
    }

    detailCard(info, gg, id) {
        const title = clean(info.title);
        const jpn = clean(info.japanese_title);
        const name = koreanFirstTitle(title, jpn) || ("갤러리 " + id);
        const artists = this.nameList(info.artists, "artist");
        const groups = this.nameList(info.groups, "group");
        const series = this.nameList(info.parodys, "parody");
        const chars = this.nameList(info.characters, "character");
        const tags = [];
        for (const t of (info.tags || [])) {
            if (!t || !t.tag) continue;
            let s = titleCase(String(t.tag));
            if (String(t.female) === "1") s += " ♀";
            else if (String(t.male) === "1") s += " ♂";
            tags.push(s);
        }
        const lines = originalTitleLines(title, jpn, name);
        if (series.length) lines.push("시리즈: " + series.join(", "));
        if (chars.length) lines.push("캐릭터: " + chars.join(", "));
        lines.push("종류: " + (TYPE_NAMES[info.type] || info.type || "-"));
        if (info.language) {
            const ln = LANG_NAMES[info.language] || info.language;
            const local = clean(info.language_localname);
            lines.push("언어: " + ln + (local && local !== ln ? " (" + local + ")" : ""));
        }
        const files = Array.isArray(info.files) ? info.files : [];
        lines.push("쪽수: " + files.length + "장");
        const posted = hitomiDateMs(info.date);
        if (posted > 0) {
            const d = new Date(posted + 9 * 3600 * 1000);
            const p = n => (n < 10 ? "0" : "") + n;
            lines.push("등록: " + d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()) + " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) + " (KST)");
        }
        const cover = files.length ? this.thumbnail(gg, files[0].hash) : "";
        const link = info.galleryurl || ("/galleries/" + id + ".html");
        return {
            name: name,
            link: link,
            imageUrl: cover,
            description: lines.join("\n"),
            author: artists.concat(groups).join(", "),
            artist: artists.join(", "),
            genre: tags,
            status: 1,
            chapters: [{
                name: (TYPE_NAMES[info.type] || info.type || "갤러리") + " · " + files.length + "장",
                url: link,
                scanlator: info.type || null,
                dateUpload: posted > 0 ? String(posted) : null
            }]
        };
    }

    async getDetail(url) {
        const id = galleryId(url);
        const info = await this.gallery(id);
        const gg = await this.gg();
        return this.detailCard(info, gg, id);
    }

    async getPageList(url) {
        const id = galleryId(url);
        const info = await this.gallery(id);
        const gg = await this.gg();
        const headers = { "User-Agent": HITOMI_UA, "Referer": "https://hitomi.la/reader/" + id + ".html", "Accept": IMAGE_ACCEPT };
        const fmt = this.imageFormat();
        const pages = [];
        for (const f of (info.files || [])) {
            if (!f || !f.hash) continue;
            pages.push({ url: this.imageUrl(gg, f, fmt), headers: headers });
        }
        if (!pages.length) throw new Error("이 갤러리에서 이미지를 찾지 못했습니다.");
        return pages;
    }
}
