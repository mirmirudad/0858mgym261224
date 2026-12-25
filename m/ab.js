// K-Hentai (https://k-hentai.org) — E-Hentai / Hitomi 미러 뷰어용 Mangayomi 확장 (0.1.0)
// 2026-12-26 사이트 확인(live):
//  · 목록·검색 API: GET /ajax/search?sort=id_desc|id_asc|popular|random&search=<질의>&categories=<1,2,...>&offset=<N>
//    → JSON 배열(최대 50개). 항목: id, title, title_jpn, category(1~11), thumb, thumb_extension, uploader, posted,
//      filecount, blocked, archived(0=미보관, 1=ExHentai 아카이브, 2=Hitomi 아카이브), tags[{tag:[분류,값]}], views …
//  · 갤러리 상세: GET /r/<id> HTML 안의 `const gallery = {...};` JSON
//    (files[].image.url = *.siam-cdn.net 서명 주소, ?expires=...)
//  · 썸네일: https://khentai-t.siam-cdn.net/<id/1e6>/<id%1e6/1e3>/<id%1e3>.<thumb_extension>
//  · 이 사이트는 해외 IP(데이터센터·VPN 등)에서 HTML 화면을 HTTP 451 "Unavailable For Legal Reasons"로 막고
//    한국 통신망에서만 연다(/ajax/search 는 열려 있음). 451 이면 원인을 알려 주는 한국어 오류를 띄운다.
//  · 제목이 "로마자/영어 | 한국어" 형태(E-Hentai 번역본 제목)로 오면 한국어 제목을 먼저 보여준다.
const mangayomiSources = [{
    "id": 354759920,
    "name": "K-Hentai",
    "lang": "ko",
    "baseUrl": "https://k-hentai.org",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/ab.png",
    "version": "0.1.0",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false
}];

const SRC_UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
const PAGE_SIZE = 50;
const OFFSET_LIMIT = 5000; // 사이트 serverConfig.offsetLimit
const THUMB_SERVER = "https://khentai-t.siam-cdn.net";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8";
const JSON_ACCEPT = "application/json, text/javascript, */*; q=0.01";
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";

// [값, 표시 이름] — 사이트 categoryIdToText 기준 (1~11)
const CATEGORIES = [
    ["", "전체"],
    ["1", "동인지"],
    ["2", "만화"],
    ["3", "아티스트 CG"],
    ["4", "게임 CG"],
    ["5", "웨스턴"],
    ["6", "이미지셋"],
    ["7", "건전"],
    ["8", "코스프레"],
    ["9", "아시아 Porn"],
    ["10", "기타"],
    ["11", "비공개"]
];
const CATEGORY_NAMES = { "1": "동인지", "2": "만화", "3": "아티스트 CG", "4": "게임 CG", "5": "웨스턴", "6": "이미지셋", "7": "건전", "8": "코스프레", "9": "아시아 Porn", "10": "기타", "11": "비공개" };
// 사이트 정렬 값: id_desc(최신순), popular(조회순), id_asc(오래된순), random(랜덤)
const SORTS = [
    ["id_desc", "최신순"],
    ["popular", "조회순"],
    ["id_asc", "오래된순"],
    ["random", "랜덤"]
];
// 사이트 태그 language:<값> — E-Hentai 언어 태그
const LANGS = [
    ["", "전체"],
    ["korean", "한국어"],
    ["japanese", "일본어"],
    ["english", "영어"],
    ["chinese", "중국어"],
    ["spanish", "스페인어"],
    ["russian", "러시아어"],
    ["french", "프랑스어"],
    ["german", "독일어"],
    ["thai", "태국어"],
    ["vietnamese", "베트남어"],
    ["indonesian", "인도네시아어"],
    ["portuguese", "포르투갈어"],
    ["italian", "이탈리아어"],
    ["polish", "폴란드어"],
    ["dutch", "네덜란드어"],
    ["czech", "체코어"],
    ["hungarian", "헝가리어"],
    ["arabic", "아랍어"],
    ["ukrainian", "우크라이나어"],
    ["turkish", "터키어"],
    ["hindi", "힌디어"],
    ["other", "기타"]
];
const LANG_NAMES = {
    korean: "한국어", japanese: "일본어", english: "영어", chinese: "중국어", spanish: "스페인어", russian: "러시아어",
    french: "프랑스어", german: "독일어", thai: "태국어", vietnamese: "베트남어", indonesian: "인도네시아어",
    portuguese: "포르투갈어", italian: "이탈리아어", polish: "폴란드어", dutch: "네덜란드어", czech: "체코어",
    hungarian: "헝가리어", arabic: "아랍어", ukrainian: "우크라이나어", turkish: "터키어", hindi: "힌디어",
    tagalog: "타갈로그어", kazakh: "카자흐어", catalan: "카탈루냐어", esperanto: "에스페란토", swedish: "스웨덴어",
    greek: "그리스어", romanian: "루마니아어", finnish: "핀란드어", norwegian: "노르웨이어", danish: "덴마크어",
    bulgarian: "불가리아어", hebrew: "히브리어", estonian: "에스토니아어", latin: "라틴어", translated: "번역됨", other: "기타"
};

const clean = s => String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();

function hasHangul(s) {
    return /[\uac00-\ud7a3\u1100-\u11ff\u3130-\u318f]/.test(String(s === undefined || s === null ? "" : s));
}

// "himitu no bosi soukann | 비밀의 모자상간" → "비밀의 모자상간 | himitu no bosi soukann"
// ("|" 앞이 로마자/영어이고 뒤가 한국어 제목인 E-Hentai 번역본 제목에서 한국어 제목을 먼저 보여준다.)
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

// 상세 설명에 넣을 원제(표시 이름과 다를 때만)
function originalTitleLines(title, titleJpn, shown) {
    const out = [];
    const t = clean(title), j = clean(titleJpn);
    if (j && j !== shown) out.push("일본어 원제: " + j);
    if (t && t !== shown) out.push("원제: " + t);
    return out;
}

function pageNumberOf(url) {
    const s = String(url === undefined || url === null ? "" : url).trim();
    const m = /(?:^|\/)r\/(\d+)\/?(?:[?#]|$)/.exec(s) || /^(\d+)$/.exec(s);
    if (!m) throw new Error("K-Hentai 갤러리 주소가 아닙니다.");
    return m[1];
}

// `const gallery = {...};` 안의 JSON 객체를 괄호 짝을 맞춰 꺼낸다.
function parseGalleryJson(html) {
    const text = String(html === undefined || html === null ? "" : html);
    let at = text.indexOf("const gallery");
    if (at < 0) at = text.indexOf("var gallery");
    if (at < 0) at = text.indexOf("window.gallery");
    if (at < 0) return null;
    const eq = text.indexOf("=", at);
    if (eq < 0) return null;
    let i = eq + 1;
    while (i < text.length && /\s/.test(text.charAt(i))) i++;
    if (text.charAt(i) !== "{") return null;
    const start = i;
    let depth = 0, inStr = false, esc = false;
    for (; i < text.length; i++) {
        const ch = text.charAt(i);
        if (inStr) {
            if (esc) esc = false;
            else if (ch === "\\") esc = true;
            else if (ch === "\"") inStr = false;
            continue;
        }
        if (ch === "\"") { inStr = true; continue; }
        if (ch === "{") depth++;
        else if (ch === "}") {
            depth--;
            if (depth === 0) {
                try { return JSON.parse(text.slice(start, i + 1)); } catch (e) { return null; }
            }
        }
    }
    return null;
}

function formatKst(ms) {
    if (!(ms > 0)) return "";
    try {
        const d = new Date(ms + 9 * 3600 * 1000);
        const p = n => (n < 10 ? "0" : "") + n;
        return d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()) + " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes());
    } catch (e) { return ""; }
}

function chosen(filters, type) {
    for (const f of (filters || [])) {
        if (!f || f.type !== type || !f.values) continue;
        const opt = f.values[f.state];
        if (opt) return String(opt.value === undefined || opt.value === null ? "" : opt.value);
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

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }
    get client() { return this._client || (this._client = new Client({ timeout: 25, connectTimeout: 10 })); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }

    get baseUrl() {
        const raw = this.pref("base_url").replace(/\/+$/, "");
        if (!raw) return this.source.baseUrl;
        if (!/^https?:\/\/[^\/\s?#@]+$/i.test(raw))
            throw new Error("사이트 주소는 https://k-hentai.org 처럼 경로·쿼리 없는 http(s) 주소로 입력해 주세요.");
        return raw;
    }

    // 표지·사진 요청 헤더 (앱은 설치할 때 getHeaders(baseUrl) 결과만 쓴다)
    getHeaders(url) {
        let base = "";
        try { base = this.baseUrl; } catch (e) { base = this.source.baseUrl; }
        return { "User-Agent": SRC_UA, "Referer": base + "/", "Accept": IMAGE_ACCEPT };
    }

    // 설치 시점에도 앱이 기본값을 읽으려고 부른다 → this.pref/SharedPreferences 를 절대 부르지 않는 순수 정적 목록.
    getSourcePreferences() {
        const catEntries = CATEGORIES.map(c => c[1]);
        const catValues = CATEGORIES.map(c => c[0]);
        const langEntries = LANGS.map(c => c[1]);
        const langValues = LANGS.map(c => c[0]);
        const sortEntries = SORTS.map(c => c[1]);
        const sortValues = SORTS.map(c => c[0]);
        return [
            {
                key: "base_url",
                editTextPreference: {
                    title: "사이트 주소",
                    summary: "비워 두면 기본 주소(https://k-hentai.org)를 씁니다",
                    value: "", dialogTitle: "사이트 주소",
                    dialogMessage: "예: https://k-hentai.org"
                }
            },
            {
                key: "default_category",
                listPreference: {
                    title: "기본 카테고리",
                    summary: "%s",
                    valueIndex: 0,
                    entries: catEntries,
                    entryValues: catValues
                }
            },
            {
                key: "default_language",
                listPreference: {
                    title: "기본 언어",
                    summary: "%s",
                    valueIndex: 0,
                    entries: langEntries,
                    entryValues: langValues
                }
            },
            {
                key: "default_sort",
                listPreference: {
                    title: "기본 정렬",
                    summary: "%s",
                    valueIndex: 0,
                    entries: sortEntries,
                    entryValues: sortValues
                }
            },
            {
                key: "custom_categories",
                editTextPreference: {
                    title: "사용자 정의 카테고리",
                    summary: "쉼표로 구분한 검색식 (예: language:korean female:big_breasts, artist:futaba)",
                    value: "", dialogTitle: "사용자 정의 카테고리",
                    dialogMessage: "분류(1~11)에 없는 태그 조합을 검색식으로 적어 분류 목록에 추가합니다. 쉼표(,)로 구분하세요. 예: language:korean female:big_breasts, language:japanese"
                }
            }
        ];
    }

    // 사용자가 설정한 '사용자 정의 카테고리' — 각각 검색식 항목("q:<검색식>")으로 분류 목록에 추가한다.
    customCategories() {
        const out = [];
        const seen = {};
        for (const raw of splitCustom(this.pref("custom_categories"))) {
            const key = raw.toLowerCase();
            if (seen[key]) continue;
            if (/^\d+$/.test(raw) && CATEGORY_NAMES[raw]) continue; // 기본 분류(1~11)와 중복
            seen[key] = 1;
            out.push(["q:" + raw, raw]);
            if (out.length >= 30) break;
        }
        return out;
    }

    defaultCategory() {
        const v = this.pref("default_category");
        return CATEGORY_NAMES[v] ? v : "";
    }
    defaultLanguage() {
        const v = this.pref("default_language");
        for (const l of LANGS) if (l[0] === v) return v === "" ? "" : v;
        return "";
    }
    defaultSort() {
        const v = this.pref("default_sort");
        for (const s of SORTS) if (s[0] === v) return v;
        return "id_desc";
    }
    defaultSearchToken() {
        const lang = this.defaultLanguage();
        return lang ? "language:" + lang : "";
    }

    getFilterList() {
        const cats = [{ type_name: "SelectOption", name: "전체", value: "" }];
        for (const c of CATEGORIES) if (c[0] !== "") cats.push({ type_name: "SelectOption", name: c[1], value: c[0] });
        for (const c of this.customCategories()) cats.push({ type_name: "SelectOption", name: c[1], value: c[0] });
        let catState = 0;
        const dc = this.defaultCategory();
        for (let i = 0; i < cats.length; i++) if (cats[i].value === dc) { catState = i; break; }
        let langState = 0;
        const dl = this.defaultLanguage();
        for (let i = 0; i < LANGS.length; i++) if (LANGS[i][0] === dl) { langState = i; break; }
        let sortState = 0;
        const ds = this.pref("default_sort");
        for (let i = 0; i < SORTS.length; i++) if (SORTS[i][0] === ds) { sortState = i; break; }
        return [
            { type_name: "SelectFilter", type: "sort", name: "정렬", state: sortState, values: SORTS.map(s => ({ type_name: "SelectOption", name: s[1], value: s[0] })) },
            { type_name: "SelectFilter", type: "category", name: "분류", state: catState, values: cats },
            { type_name: "SelectFilter", type: "language", name: "언어", state: langState, values: LANGS.map(l => ({ type_name: "SelectOption", name: l[1], value: l[0] })) }
        ];
    }

    legalError() {
        return "K-Hentai(k-hentai.org)가 지금 접속한 네트워크에서 페이지를 HTTP 451(Unavailable For Legal Reasons)로 막고 있습니다. 이 사이트의 갤러리 화면은 한국 통신망에서만 열립니다. VPN이나 앱 설정의 출구 노드를 끄고 한국 IP로 다시 시도해 주세요.";
    }

    checkStatus(status, body) {
        const text = String(body === undefined || body === null ? "" : body);
        if (status === 451 || /Unavailable For Legal Reasons/i.test(text)) throw new Error(this.legalError());
        if (status >= 200 && status < 300) return;
        if (status === 404) throw new Error("K-Hentai 페이지를 찾을 수 없습니다 (HTTP 404). 갤러리가 삭제되었거나 주소가 바뀐 경우입니다.");
        if (status === 429) throw new Error("K-Hentai 요청이 너무 잦습니다 (HTTP 429). 잠시 뒤 다시 시도해 주세요.");
        throw new Error("K-Hentai 요청에 실패했습니다 (HTTP " + status + ").");
    }

    thumbnail(g) {
        const id = Number(g && g.id);
        const ext = /^[a-z0-9]+$/i.test(String((g && g.thumb_extension) || "")) ? String(g.thumb_extension) : "";
        if (Number.isSafeInteger(id) && id > 0 && ext)
            return THUMB_SERVER + "/" + Math.floor(id / 1000000) + "/" + Math.floor((id % 1000000) / 1000) + "/" + (id % 1000) + "." + ext;
        return String((g && (g.thumb || g.thumbnail)) || "");
    }

    normalizeCategory(value) {
        const s = String(value === undefined || value === null ? "" : value).trim();
        if (!s) return "";
        const parts = s.split(",");
        const out = [];
        for (const p of parts) {
            const k = p.trim();
            if (!CATEGORY_NAMES[k]) continue;
            if (out.indexOf(k) < 0) out.push(k);
        }
        return out.join(",");
    }

    async listing(page, opts) {
        opts = opts || {};
        if (!Number.isInteger(page) || page < 1) throw new Error("올바른 페이지 번호가 아닙니다.");
        const offset = PAGE_SIZE * (page - 1);
        if (offset > OFFSET_LIMIT) return { list: [], hasNextPage: false };
        const params = [];
        const add = (k, v) => { if (v !== undefined && v !== null && String(v) !== "") params.push(k + "=" + encodeURIComponent(String(v))); };
        add("sort", opts.sort || "id_desc");
        add("search", opts.search || "");
        add("categories", opts.categories || "");
        if (offset > 0) add("offset", offset);
        const url = this.baseUrl + "/ajax/search?" + params.join("&");
        const res = await this.client.get(url, {
            "User-Agent": SRC_UA,
            "Accept": JSON_ACCEPT,
            "Referer": this.baseUrl + "/",
            "X-Requested-With": "XMLHttpRequest"
        });
        const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
        const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
        this.checkStatus(status, body);
        let data;
        try { data = JSON.parse(body); } catch (e) {
            throw new Error("K-Hentai 목록 형식이 올바르지 않습니다. 잠시 후 다시 시도해 주세요.");
        }
        if (!Array.isArray(data)) throw new Error("K-Hentai 목록 형식이 올바르지 않습니다.");
        const list = [];
        const seen = {};
        for (const g of data) {
            if (!g || typeof g !== "object") continue;
            if (Number(g.blocked) > 0) continue;
            if (!(Number(g.archived) > 0)) continue; // 아카이브된(실제로 읽을 수 있는) 갤러리만
            const id = String(g.id === undefined || g.id === null ? "" : g.id);
            if (!/^\d+$/.test(id) || seen[id]) continue;
            const name = koreanFirstTitle(g.title, g.title_jpn);
            if (!name) continue;
            seen[id] = 1;
            list.push({ name: name, link: "/r/" + id, imageUrl: this.thumbnail(g) });
        }
        return { list: list, hasNextPage: data.length >= PAGE_SIZE && offset + PAGE_SIZE <= OFFSET_LIMIT };
    }

    getPopular(page) {
        return this.listing(page, { sort: "popular", search: this.defaultSearchToken(), categories: this.defaultCategory() });
    }

    getLatestUpdates(page) {
        return this.listing(page, { sort: this.defaultSort(), search: this.defaultSearchToken(), categories: this.defaultCategory() });
    }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("올바른 페이지 번호가 아닙니다.");
        const q = clean(query).slice(0, 200);
        const sortV = chosen(filters, "sort");
        const sort = sortV || this.defaultSort();
        const catV = chosen(filters, "category");
        const cat = catV === null ? this.defaultCategory() : catV;
        const langV = chosen(filters, "language");
        const lang = langV === null ? this.defaultLanguage() : langV;
        let search = q;
        let categories = "";
        if (cat && cat.indexOf("q:") === 0) {
            const token = clean(cat.slice(2));
            if (token) search = (search + " " + token).trim();
        } else if (cat) {
            categories = this.normalizeCategory(cat);
        }
        if (lang) search = (search + " language:" + lang).trim();
        return this.listing(page, { sort: sort, search: search, categories: categories });
    }

    async gallery(id) {
        const cache = this._galleryCache || (this._galleryCache = {});
        const hit = cache[id];
        if (hit && Date.now() - hit.at < 60000) return hit.data;
        const url = this.baseUrl + "/r/" + id;
        const res = await this.client.get(url, {
            "User-Agent": SRC_UA,
            "Accept": DOCUMENT_ACCEPT,
            "Referer": this.baseUrl + "/"
        });
        const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
        const html = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
        this.checkStatus(status, html);
        const data = parseGalleryJson(html);
        if (!data) {
            if (/Unavailable For Legal Reasons/i.test(html)) throw new Error(this.legalError());
            throw new Error("K-Hentai 갤러리 정보를 찾지 못했습니다. 삭제되었거나 사이트 화면 구조가 바뀐 경우입니다.");
        }
        cache[id] = { at: Date.now(), data: data };
        return data;
    }

    async getDetail(url) {
        const id = pageNumberOf(url);
        const g = await this.gallery(id);
        this._detailCache = { id: id, at: Date.now(), data: g };
        const tags = Array.isArray(g.tags) ? g.tags : [];
        const byKind = kind => tags.filter(t => Array.isArray(t && t.tag) && t.tag.length >= 2 && String(t.tag[0]) === kind)
            .map(t => String(t.tag[1]).replace(/_/g, " "));
        const artists = byKind("artist");
        const groups = byKind("group");
        const title = clean(g.title), titleJpn = clean(g.title_jpn);
        const name = koreanFirstTitle(title, titleJpn) || ("갤러리 " + id);
        const lines = originalTitleLines(title, titleJpn, name);
        const cat = CATEGORY_NAMES[String(g.category)];
        if (cat) lines.push("분류: " + cat);
        if (Number(g.filecount) > 0) lines.push("쪽수: " + g.filecount + "장");
        if (g.uploader) lines.push("업로더: " + g.uploader);
        const posted = Number(g.posted);
        const postedText = formatKst(posted * 1000);
        if (postedText) lines.push("등록: " + postedText);
        const langs = byKind("language");
        if (langs.length) lines.push("언어: " + langs.map(l => LANG_NAMES[l] || l).join(", "));
        const parodies = byKind("parody");
        if (parodies.length) lines.push("패러디: " + parodies.join(", "));
        const characters = byKind("character");
        if (characters.length) lines.push("캐릭터: " + characters.join(", "));
        if (Number(g.views) > 0) lines.push("조회수: " + g.views);
        const genre = [];
        for (const t of tags) {
            if (!Array.isArray(t && t.tag) || t.tag.length < 2) continue;
            const kind = String(t.tag[0]);
            if (["artist", "group", "language", "parody", "character"].indexOf(kind) >= 0) continue;
            const item = kind + ": " + String(t.tag[1]).replace(/_/g, " ");
            if (genre.indexOf(item) < 0) genre.push(item);
        }
        const chapterName = Number(g.filecount) > 0 ? ("전체 " + g.filecount + "장") : "전체 보기";
        return {
            name: name,
            link: "/r/" + id,
            imageUrl: this.thumbnail(g),
            description: lines.join("\n"),
            author: artists.concat(groups).join(", "),
            artist: artists.join(", "),
            genre: genre,
            status: 1,
            chapters: [{
                name: chapterName,
                url: "/r/" + id,
                dateUpload: Number.isFinite(posted) && posted > 0 ? String(posted * 1000) : null,
                scanlator: null
            }]
        };
    }

    async getPageList(url) {
        const id = pageNumberOf(url);
        const cached = this._detailCache;
        const g = (cached && cached.id === id && Date.now() - cached.at < 60000) ? cached.data : await this.gallery(id);
        const files = Array.isArray(g.files) ? g.files : [];
        const headers = { "User-Agent": SRC_UA, "Referer": this.baseUrl + "/", "Accept": IMAGE_ACCEPT };
        const pages = [];
        for (const f of files) {
            const u = f && f.image && f.image.url ? String(f.image.url) : "";
            if (!/^https?:\/\//i.test(u)) continue;
            pages.push({ url: u, headers: headers });
        }
        if (!pages.length) throw new Error("이 갤러리에서 이미지를 찾지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
        return pages;
    }
}
