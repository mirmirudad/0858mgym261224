// Manakor (https://012.manakor.com) \u2014 Mangayomi \ud655\uc7a5 (0.1.0)
// 2026-12-26 \ub77c\uc774\ube0c \ud655\uc778(\ubbf8\uad6d \uc11c\ubc84 curl, 012.manakor.com):
//  \u00b7 \uc0ac\uc774\ud2b8: Laravel + Inertia(React). \ubaa8\ub4e0 \ud654\uba74\uc740 HTML \uc758 <div id="app" data-page="{...}"> \ub610\ub294
//    X-Inertia: true \u00b7 X-Inertia-Version: <version> \ud5e4\ub354\ub85c \ubc1b\ub294 application/json(X-Inertia)\uc73c\ub85c props \ub97c \uc900\ub2e4.
//  \u00b7 \uc8fc\uc18c: \ubc88\ud638 \uc11c\ube0c\ub3c4\uba54\uc778(012.manakor.com). 001~011.manakor.com \uc740 012 \ub85c 301, 013 \uc740 \uc544\uc9c1 DNS \uc5c6\uc74c.
//    manakor.com \u00b7 www.manakor.com \uc740 "\uc900\ube44 \uc911\uc785\ub2c8\ub2e4" \uc548\ub0b4 \ud398\uc774\uc9c0\ub9cc \uc788\ub2e4.
//  \u00b7 \ubaa9\ub85d(Series/Index): /?status=all|ongoing|completed&sort=updated|views|bookmarks&genre=<\ubc88\ud638>&page=N
//      props.series = {data:[24\uac1c], currentPage, lastPage, total}, props.genres = [{id,name} 331\uac1c]
//      \u203b page>1 \uc740 X-Inertia \ud5e4\ub354\uac00 \uc5c6\uc73c\uba74 302 \ub85c page \ub97c \ub5bc\uace0 \ubcf4\ub0b8\ub2e4 \u2192 X-Inertia \ud5e4\ub354\ub85c \ubc1b\uc544\uc57c \ud55c\ub2e4.
//      \u203b \ubc94\uc704 \ubc16 page \ub294 \ub9c8\uc9c0\ub9c9 \ucabd(\ub610\ub294 page \uc5c6\uc74c)\uc73c\ub85c 302 \ud55c\ub2e4.
//  \u00b7 \uac80\uc0c9(Search): /search?q=<\uac80\uc0c9\uc5b4>&page=N \u2192 props.results = {data, currentPage, lastPage, total}
//  \u00b7 \ub7ad\ud0b9(Ranking): /ranking?period=daily|weekly|monthly|all \u2192 props.items (50\uac1c, \ucabd \ub098\ub214 \uc5c6\uc74c)
//  \u00b7 \uc0c1\uc138(Series/Show): /<encodeURIComponent(slug)>?order=desc|asc
//      props.series{title,slug,coverUrl,genres,episodeCount,isCompleted,...}, props.episodes[{id,code,title,publishedAt,state}]
//  \u00b7 \ud654(Episodes/Show): /<encodeURIComponent(slug)>/<code> \u2192 props.images[{url:"/media/series_33/ep_454931/1.jpg",...}]
//  \u00b7 \ud45c\uc9c0\u00b7\uc0ac\uc9c4: \uacbd\ub85c \uadf8\ub300\ub85c \uc808\ub300 URL \ub85c. \uc0ac\uc9c4\uc740 Referer \uc5c6\uc774\ub3c4 200 image/jpeg.
//  \u00b7 \uc5c6\ub294 \uc791\ud488/\ud654\ub294 404 (\ud648\ud398\uc774\uc9c0\uc640 \uac19\uc740 "\ud398\uc774\uc9c0\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4" \uc548\ub0b4 \ub610\ub294 Inertia Error JSON).
const mangayomiSources = [{
    "id": 39235522,
    "name": "Manakor",
    "lang": "ko",
    "baseUrl": "https://012.manakor.com",
    "iconUrl": "https://mirmirudad.github.io/0858mgym261224/i/ad.png",
    "version": "0.1.0",
    "sourceCodeLanguage": 1,
    "itemType": 0,
    "isManga": true,
    "isNsfw": true,
    "hasCloudflare": false,
    "notes": "\ub9c8\ub098\ucf54(Manakor \u00b7 012.manakor.com) \uc77c\ubcf8\ub9cc\ud654 \ud655\uc7a5\uc785\ub2c8\ub2e4. \ubaa9\ub85d\uc740 /?sort=updated|views|bookmarks \u00b7 status=all|ongoing|completed \u00b7 genre=<\uc7a5\ub974 \ubc88\ud638> \u00b7 page=N(24\uc791\ud488/\ucabd), \uac80\uc0c9\uc740 /search?q=, \uc778\uae30 \uc21c\uc704\ub294 /ranking?period=daily|weekly|monthly|all(50\uc791\ud488)\uc774\uace0 \uc0ac\uc774\ud2b8\uc758 Inertia JSON(X-Inertia \ud5e4\ub354)\uc73c\ub85c \uc77d\uc2b5\ub2c8\ub2e4. \uc791\ud488 \uc0c1\uc138\ub294 /<\uc2ac\ub7ec\uadf8>, \ud654\ub294 /<\uc2ac\ub7ec\uadf8>/<\ucf54\ub4dc>, \uc0ac\uc9c4\uc740 /media/series_<\ubc88\ud638>/ep_<\ubc88\ud638>/<\ucabd>.jpg(JPG, Referer \ubd88\ud544\uc694)\uc785\ub2c8\ub2e4. \uac19\uc740 \ud654\uac00 \ub450 \ubc88 \uc62c\ub77c\uc628 \uc791\ud488(\uc608: 9-2\ud654 \ub450 \uac1c)\uc740 \ud654 \uad6c\ubd84\uc5d0 \uc5c5\ub85c\ub4dc \ub0a0\uc9dc\ub97c \ubd99\uc5ec \ub458 \ub2e4 \ub0a8\uae41\ub2c8\ub2e4. \ud544\ud130: \ubd84\ub958(\ucd5c\uc2e0 \uc5c5\ub370\uc774\ud2b8\u00b7\uc870\ud68c\uc218 \ub9ce\uc740 \uc21c\u00b7\ubd81\ub9c8\ud06c \ub9ce\uc740 \uc21c\u00b7\uc77c\uac04/\uc8fc\uac04/\uc6d4\uac04/\uc804\uccb4 \ub7ad\ud0b9+\uc0ac\uc6a9\uc790 \uc815\uc758)\u00b7\uc5f0\uc7ac \uc0c1\ud0dc(\uc804\uccb4\u00b7\uc5f0\uc7ac\uc911\u00b7\uc644\uacb0)\u00b7\uc7a5\ub974 331\uc885. \uc124\uc815: \uc0ac\uc774\ud2b8 \uc8fc\uc18c, \uae30\ubcf8 \uce74\ud14c\uace0\ub9ac, \uae30\ubcf8 \uc5f0\uc7ac \uc0c1\ud0dc, \uae30\ubcf8 \uc7a5\ub974, \uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac(\uc608: \uc7a5\ub974:\ud310\ud0c0\uc9c0+\uc0c1\ud0dc:\uc644\uacb0, \uac80\uc0c9:\uc804\uc0dd, \ub7ad\ud0b9:\uc8fc\uac04), \ud654 \ubaa9\ub85d \uc21c\uc11c. \uc774 \uc0ac\uc774\ud2b8\ub294 \ubc88\ud638 \uc8fc\uc18c\ub97c \uc4f0\uba70(2026-12-26: 012 \uc815\uc0c1, 001~011\uc740 012\ub85c \ub9ac\ub2e4\uc774\ub809\ud2b8, 013\uc740 \uc544\uc9c1 \uc5c6\uc74c) 012\uac00 \ub9c9\ud788\uac70\ub098 \uc548 \uc5f4\ub9ac\uba74 013\u00b7014\u2026 \ub2e4\uc74c \ubc88\ud638 \uc8fc\uc18c\ub97c \uc790\ub3d9\uc73c\ub85c \ucc3e\uc544 \uc131\uacf5\ud55c \uc8fc\uc18c\ub97c \uae30\uc5b5\ud569\ub2c8\ub2e4. \uc131\uc778 \uc7a5\ub974(\uc131\uc778\u00b719\u00b7\uc5d0\ub85c)\uac00 \ud3ec\ud568\ub418\uc5b4 NSFW\ub85c \ud45c\uc2dc\ud569\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uba74 \uc18c\uc2a4 \uc124\uc815\uc758 '\uc0ac\uc774\ud2b8 \uc8fc\uc18c'\ub97c \ubc14\uafd4 \uc8fc\uc138\uc694. \uc124\uce58 \uc2dc\uc810 getSourcePreferences()\ub294 \uc815\uc801 \ubaa9\ub85d\ub9cc \ub3cc\ub824\uc90d\ub2c8\ub2e4."
}];

const DEFAULT_ORIGIN = "https://012.manakor.com";
const UA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";
const DOCUMENT_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
const INERTIA_ACCEPT = "text/html, application/xhtml+xml";
const CLIENT_TIMEOUT = 15;
const PROBE_TIMEOUT = 5;
const MAX_PROBE = 5;
const PROBE_DEADLINE = 20000;
const CHALLENGE_RE = /cf-chl-|cf-turnstile|<title>\s*Just a moment|id="challenge-(?:running|form|error-text)"|Sorry, you have been blocked|Attention Required!\s*\|\s*Cloudflare/i;
const WEBVIEW_WAIT_MAX = 60; // \u00d7 250ms = 15\ucd08

const SORTS = [["updated", "\ucd5c\uc2e0 \uc5c5\ub370\uc774\ud2b8"], ["views", "\uc870\ud68c\uc218 \ub9ce\uc740 \uc21c"], ["bookmarks", "\ubd81\ub9c8\ud06c \ub9ce\uc740 \uc21c"]];
const STATUSES = [["all", "\uc804\uccb4"], ["ongoing", "\uc5f0\uc7ac\uc911"], ["completed", "\uc644\uacb0"]];
const RANK_PERIODS = [["daily", "\uc77c\uac04"], ["weekly", "\uc8fc\uac04"], ["monthly", "\uc6d4\uac04"], ["all", "\uc804\uccb4"]];
const CATEGORIES = [
    ["updated", "\ucd5c\uc2e0 \uc5c5\ub370\uc774\ud2b8"],
    ["views", "\uc870\ud68c\uc218 \ub9ce\uc740 \uc21c"],
    ["bookmarks", "\ubd81\ub9c8\ud06c \ub9ce\uc740 \uc21c"],
    ["ranking:daily", "\uc778\uae30 \ub7ad\ud0b9 \u00b7 \uc77c\uac04"],
    ["ranking:weekly", "\uc778\uae30 \ub7ad\ud0b9 \u00b7 \uc8fc\uac04"],
    ["ranking:monthly", "\uc778\uae30 \ub7ad\ud0b9 \u00b7 \uc6d4\uac04"],
    ["ranking:all", "\uc778\uae30 \ub7ad\ud0b9 \u00b7 \uc804\uccb4"]
];
const DEFAULT_CATEGORY = "views";

// 2026-12-26 \uc0ac\uc774\ud2b8 \ud648(props.genres) \uc7a5\ub974 \ubaa9\ub85d [id, \uc774\ub984]
const GENRES = [
    [208, "\uba54\uce74\ub2c9"], [219, "\ud5cc\ud130"], [220, "\uc544\ud3ec\uce7c\ub9bd\uc2a4"], [221, "\uc9c1\uc5c5 \ub4dc\ub77c\ub9c8"],
    [222, "\ud574\uc591"], [223, "\uc774\uc138\uacc4\uc804\uc774"], [224, "\ucc29\uac01\ubb3c"], [225, "\ub2cc\uc790"],
    [226, "\uc624\ud1a0\ucf54\ub178\ucf54"], [218, "\ub2e4\ud06c\ud310\ud0c0\uc9c0"], [217, "\uc1fc\uae30"], [209, "\ud559\uc6d0\ubb3c"],
    [210, "\ud0c4\ud0c0\uc9c0"], [211, "\uc5ed\ud558\ub818"], [212, "\ucfe0\ud0b9 \ud310\ud0c0\uc9c0"], [213, "\uc0bc\uad6d\uc9c0"],
    [214, "\uc544\uc624\uae30\ub9ac \ub9c8\ucf54\ud1a0"], [215, "\ube14\ub799 \ucf54\ubbf8\ub514"], [216, "\uc18c\uc124"], [227, "\ud1f4\ub9c8"],
    [228, "\ub124\ucf54\ubd64 \ub124\ucf54"], [229, "\ud558\uc774 \ud310\ud0c0\uc9c0"], [240, "\ud658\uc0dd\ubb3c"], [241, "\uc2a4\ucf00\ubc18"],
    [242, "\ud558\ub818 \ucf54\ubbf8\ub514\ubb3c"], [243, "\uc880\ube44"], [244, "\uc11c\ubc14\uc774\ubc8c"], [245, "17\uff0c\ub4dc\ub77c\ub9c8"],
    [246, "173"], [247, "\ub9cc\ud654"], [239, "\ub300\uccb4\uc5ed\uc0ac"], [238, "\uc545\uc5ed \uc601\uc560\ubb3c"],
    [230, "\uc2a4\ud398\uc774\uc2a4 \uc624\ud398\ub77c"], [231, "\uc218\uba85"], [232, "\uace0\uc5b4"], [233, "\ubc94\uc8c4\ubb3c"],
    [234, "Mao Fujisaki"], [235, "\ub4dc\ub77c\ub9c8.\uc2a4\ud3ec\uce20"], [236, "\ubcf4\ucd94"], [237, "\uc634\ub2c8\ubc84\uc2a4"],
    [248, "\uc545\uc5ed\uc601\uc560"], [167, "\uc601\ud654"], [178, "\ubcf5\uc218\ubb3c"], [179, "\uc624\ud0c0\ucfe0"],
    [180, "\uc2dc\ub300\ubb3c"], [181, "\ud68c\uadc0"], [182, "\ucc29\uac01"], [183, "\uc77c\uc0c1\ubb3c"],
    [184, "TS\ubb3c"], [185, "\uc580\ub370\ub808"], [177, "\ubc30\ud2c0\ubb3c"], [176, "\uba3c\uce58\ud0a8"],
    [168, "\uc601\uc9c0"], [169, "\uc288\ud37c \ud788\uc5b4\ub85c"], [170, "\uc5f4\ud608"], [171, "\ud30c\ucda9\ub958"],
    [172, "\ud658\uc0dd"], [173, "\ubaac\ubb34\uc2a4"], [174, "\ub85c\uc6b0 \ud310\ud0c0\uc9c0"], [175, "\ucd94\ubc29\ubb3c"],
    [186, "\uc774\uc138\uacc4.\uc804\uc0dd"], [187, "\ub85c\ub4dc\ubc14\uc774\ud06c"], [188, "\uadfc\uce5c"], [199, "\uc774\uc138\uacc4 \uc804\uc0dd"],
    [200, "\ud504\ub85c\ub808\uc2ac\ub9c1"], [201, "\uba85\ub791"], [202, "\ub4f1\uc0b0"], [203, "TCG \uae30\ubc18 \ube44\uc77c\uc0c1\ubb3c"],
    [204, "\uc2a4\ud3ec\uc77c\ub7ec"], [205, "\ubbf8\uc2a4\ud14c\ub9ac"], [206, "\uc6a9\uc0ac\ubb3c \ube44\ud2c0\uae30"], [198, "\uc2a4\ud1a0\ub9ac"],
    [197, "\uc694\uc2dc\ub2e4 \uc720\uc6b0\ucf54"], [189, "\uc5ec\ud589"], [190, "\ub85c\ub4dc \ubb34\ube44"], [191, "\ubc15\ud569"],
    [192, "\uccad\ub144\ub9cc\ud654"], [193, "\uc0ac\uc774\ubc84\ud391\ud06c"], [194, "\uad70\uc0c1\uadf9"], [195, "\ud76c\uadf9"],
    [196, "\ub4dc\ub77c\ub9c8 \uc560\ub2c8\ud654"], [207, "\uacbd\ub9c8"], [249, "\ub7ec\ube0c \ucf54\ubbf8\ub514"], [291, "\uc288\ud37c \ub85c\ubd07"],
    [302, "\ub2e4\ud06c \uc11c\uc2a4\ud39c\uc2a4"], [303, "\ubc30\ub4e4"], [304, "\uad70\uc0ac \ud310\ud0c0\uc9c0"], [305, "\ub4dc\ub77c\ub9d8"],
    [306, "\ub4dc\ub77c\ub9c8.17"], [307, "\uc2a4\ud30c\uc774"], [308, "\ub2e8\ud3b8"], [309, "\uc561\uc158.\ud310\ud0c0\uc9c0"],
    [301, "\ud559\uc6d0 \ud310\ud0c0\uc9c0"], [300, "\ud559\uc6d0 \ub4dc\ub77c\ub9c8"], [292, "\uc2ec\ub9ac \ub4dc\ub77c\ub9c8"], [293, "\uc2a4\ud398\uc774\uc2a4"],
    [294, "\uc624\ud398\ub77c"], [295, "\uc0ac\uac74"], [296, "17\uff0c\uc21c\uc815"], [297, "\uc11c\ubc14\uc774\ubc8c \ud638\ub7ec"],
    [298, "\uacbd\uc81c"], [299, "\ud1f4\ub9c8 \uc561\uc158"], [310, "\ub7ec\ube0c\ucf54\ubbf8\ub514.\ub4dc\ub77c\ub9c8"], [311, "SF \ub4dc\ub77c\ub9c8"],
    [312, "\ub4dc\ub77c\ub9c8 \uc77c\uc0c1"], [323, "\uccad\ucd98 \ucf54\ubbf8\ub514"], [324, "full"], [325, "color"],
    [326, "\uc74c\uc2dd"], [327, "\uc2ec\ub9ac \uc11c\uc2a4\ud39c\uc2a4"], [328, "\uccad\ucd98\u00b7"], [329, "\uc694\uad34\u00b7\ud310\ud0c0\uc9c0"],
    [330, "\uc561\uc158 \ucf54\ubbf8\ub514"], [322, "\uc774\uc138\uacc4\u00b7\uc804\uc0dd \ud310\ud0c0\uc9c0"], [321, "\ub2e4\ud06c \ub4dc\ub77c\ub9c8"], [313, "\ud734\uba3c"],
    [314, "\ubc30\ud2c0\u00b7\uc561\uc158"], [315, "\uac1c\uadf8 \ucf54\ubbf8\ub514"], [316, "\uc2ec\ub9ac"], [317, "\uaca9\ud22c\uae30"],
    [318, "\uae08\uc735"], [319, "\uc0ac\ud68c \ub4dc\ub77c\ub9c8"], [320, "\uc131\uc7a5\ubb3c"], [331, "\uc800\uaca9 \uc561\uc158"],
    [250, "\uc5ec\ub3d9\uc0dd"], [261, "\ud790\ub9c1"], [262, "\ub7ec\ube0c\ucf54\ubbf8\ub514/\ud310\ud0c0\uc9c0"], [263, "\ub358\uc804"],
    [264, "\ub7ec\ube0c"], [265, "\uc21c"], [266, "\uc561\uc158/\ubbf8\uc2a4\ud130\ub9ac"], [267, "\ud734\uba3c \ud310\ud0c0\uc9c0"],
    [268, "\ud559\uc6d0 \ub85c\ub9e8\uc2a4"], [260, "\uad34\ub2f4"], [259, "\ub4dc\ub77c\ub9c8.\uc561\uc158"], [251, "\uc624\ub9ac\uc9c0\ub110"],
    [252, "\ud53d\uc2dc\ube0c"], [253, "\uc74c\uc591 \ud310\ud0c0\uc9c0"], [254, "\ube14\ub799\ucf54\ubbf8\ub514"], [255, "\uc5d0\uc138\uc774"],
    [256, "\ub85c\ub9e8\uc2a4 \ucf54\ubbf8\ub514"], [257, "\ub85c\ub9e8\uc2a4 \ud310\ud0c0\uc9c0"], [258, "\ub2e4\ud06c"], [269, "\ubc94\uc8c4 \uc2a4\ub9b4\ub7ec"],
    [270, "\uc77c\uc0c1\uac1c\uadf8"], [271, "\ubc31\ud569(GL)"], [282, "\uc774\uc138\uacc4 \ud310\ud0c0\uc9c0"], [283, "\ub9c8\ubc95"],
    [284, "\uccad\ucd98\ubb3c"], [285, "\ub2cc\uc790 \uc561\uc158"], [286, "SF/ \ubbf8\uc2a4\ud130\ub9ac \ud638\ub7ec"], [287, "\ud734\uba3c \ub4dc\ub77c\ub9c8"],
    [288, "\uac78\uc988 \ucf54\ubbf8\ub514"], [289, "\ub9ac\uc5bc\ub85c\ubd07"], [281, "\ud734\uba3c \ud638\ub7ec"], [280, "\uc288\ud37c\ud788\uc5b4\ub85c"],
    [272, "\uc815\ud1b5 \ud310\ud0c0\uc9c0"], [273, "\uccad\ub144 \ub9cc\ud654"], [274, "SF \ud310\ud0c0\uc9c0"], [275, "\uc11c\ube0c\uceec\ucc98 \ud328\ub7ec\ub514"],
    [276, "\ud559\uc6d0 \ub7ec\ube0c \ucf54\ubbf8\ub514"], [277, "\ud638\ub7ec \ud648 \ucf54\ubbf8\ub514"], [278, "\ub2e4\ud06c \ud310\ud0c0\uc9c0/\ube14\ub799 \ucf54\ubbf8\ub514"], [279, "\ud559\uc2b5\ub9cc\ud654"],
    [290, "\ubc34\ub4dc"], [166, "\ubc00\ub9ac\ud130\ub9ac"], [97, "\uc554\uc0b4"], [79, "anthology"],
    [78, "manga"], [77, "incest"], [76, "uncensored"], [75, "sc2025 summer"],
    [74, "multiple pairings"], [73, "mmf threesome"], [72, "group"], [71, "full color"],
    [70, "full censorship"], [69, "digital"], [68, "doujinshi"], [67, "\uc0dd\uc874"],
    [66, "ADV"], [65, "\uc5f0\uc560"], [80, "ffm threesome"], [81, "mtf threesome"],
    [96, "\uace8\ud504"], [95, "\uc57c\uad6c"], [94, "\uc774\ub2a5\ub825 \ubc30\ud2c0"], [93, "\uac00\uc871"],
    [92, "\uc5b4\ub4dc\ubca4\ucc98"], [91, "\uc18c\ub144\ub9cc\ud654"], [90, "\uc7ac\ub09c"], [89, "\uc560\ub2c8\uba54\uc774\uc158"],
    [88, "\uc774\uc138\uacc4 \uc804\uc774"], [87, "\uc77c\uc0c1+\uce58\uc720"], [86, "inseki"], [85, "\uc2dc\ub300\uadf9"],
    [84, "\uc774\u3163\uc138\uacc4"], [63, "\uc18c\ub140"], [82, "no penetration"], [64, "\uae30\uc0ac"],
    [62, "\uc5ed\uc0ac"], [44, "VRMMO"], [43, "TL"], [42, "\uc545\uc5ed \uc601\uc560"],
    [41, "\uce58\uc720"], [40, "\uacf5\ud3ec"], [39, "\ub4dc\ub77c\ub9c8.\uc2a4\ub9b4\ub7ec"], [38, "\uc624\ud53c\uc2a4"],
    [37, "\ud558\ub818"], [36, "\ucf54\ubbf8\ub514"], [35, "\uc804\uc774"], [34, "\ub77c\uc774\ud2b8\ub178\ubca8"],
    [33, "\ubc30\ud2c0"], [32, "\ub85c\ubd07"], [31, "\uc804\uc7c1"], [30, "\ucd95\uad6c"],
    [45, "\uc694\ub9ac"], [46, "\ub3c4\ubc15"], [61, "4\ucef7 \ub9cc\ud654"], [60, "\uccad\ucd98"],
    [59, "\ubcf5\uc218"], [58, "\uc778\uae30"], [57, "\ud48d\uc790"], [56, "\uc5b4\ubc18 \ud310\ud0c0\uc9c0"],
    [55, "\ubbf8\uc2a4\ud130\ub9ac"], [54, "\uc2a4\ubaa8"], [53, "\uc0ac\uadf9"], [52, "\ud788\uc5b4\ub85c"],
    [51, "\ub0b4\uc815"], [50, "\ucd94\ubc29"], [49, "\uc11c\uc2a4\ud39c\uc2a4"], [48, "\ubc94\uc8c4"],
    [47, "\ub290\uc640\ub974"], [83, "\uc18c\ub140\ub9cc\ud654"], [165, "\uc2ac\ub85c\uc6b0 \ub77c\uc774\ud504"], [147, "\uc544\uc774\ub3cc\ubb3c"],
    [146, "\uac70\ub300\ub85c\ubd07"], [145, "\ud0c0\uc784\uc2ac\ub9bd"], [144, "\ud3ec\uc2a4\ud2b8 \uc544\ud3ec\uce7c\ub9bd\uc2a4"], [143, "\ub3d9\uc871\ud3ec\uc2dd"],
    [142, "\ud615\uc81c\uc560"], [141, "\uc2e0\uc804\uae30"], [140, "\ube44\uc8fc\uc5bc \ub178\ubca8"], [139, "\ub9c8\ubc95\uc18c\ub140"],
    [138, "\uac8c\uc784\ube59\uc758"], [137, "\ub2e4\ud06c \ud310\ud0c0\uc9c0"], [136, "\uc624\uceec\ud2b8"], [135, "\ud310\ud2f0\uc9c0"],
    [134, "\uc544\uc774\ub3cc"], [133, "17.\ud310\ud0c0\uc9c0"], [148, "\uc885\uad50"], [149, "\ub370\uc2a4\uac8c\uc784"],
    [164, "\ub9c8\uc220"], [163, "\ub77c\ubcf4\ub12c"], [162, "\ub18d\uad6c"], [161, "\ubbf8\uc220"],
    [160, "\uc21c\uc815\ub9cc\ud654"], [159, "\ub9c8\ub140"], [158, "Yoshiki Tonogai"], [157, "\uadc0\ud658"],
    [156, "\u314d"], [155, "\ubbf8\uad81"], [154, "\ud0c1\uad6c"], [153, "\ub7ec\ube0c\ucf54\ubbf8\ub514 \ubbf8\uc220"],
    [152, "\ub85c\ub4dc\ubb34\ube44"], [151, "\ucd08\ub2a5\ub825"], [150, "\ubbf8\uc2a4\ud130\ub9ac \u00b7 \ud638\ub7ec \u00b7 \uc11c\uc2a4\ud39c\uc2a4 \u00b7 \uc2a4\ud3ec\uc77c\ub7ec"], [132, "\uad50\uc591"],
    [98, "\ud559\uc6d0 \ubc30\ud2c0"], [113, "UNKNOWN"], [112, "\ub2a5\ub825\uc790 \ubc30\ud2c0"], [111, "\uc0ac\uc774\uc5b8\uc2a4 \ud53d\uc158"],
    [110, "UNKOWN"], [109, "\ucf54\ubbf9"], [108, "\uc131\uc7a5"], [107, "\uc21c\uc815\u314d"],
    [106, "\uce74\uc0ac\uc774 \uc2e0"], [105, "\uc77c\uc0c1 \ucf54\ubbf8\ub514"], [104, "\ubaa8\ud5d8"], [103, "SF/\ud310\ud0c0\uc9c0"],
    [102, "\ud604\ub300"], [101, "\uccad\ucd98 \ub4dc\ub77c\ub9c8"], [100, "\uc774\ub2a5\ub825"], [99, "\ub77c\uc774\ud2b8 \ub178\ubca8"],
    [114, "\uc815\uce58"], [115, "\uc5d0\ub85c"], [116, "\uac00\uacf5\uc804\uae30"], [118, "\uace0\uc591\uc774"],
    [131, "SF \uc561\uc158"], [130, "\uaca9\ud22c"], [129, "\ud559\uad50\ud3ed\ub825"], [128, "\uccad\ub144"],
    [127, "\uccad\uc18c"], [126, "\ub8e8\ud504"], [125, "\ub124\ud1a0\ub77c\ub808"], [124, "\ubbf8\uc18c\uce74\uce20"],
    [123, "19"], [122, "\uae30\ud0c0"], [121, "\uac10\uc131"], [120, "\uc5ec\uc7a5"],
    [119, "\ub7ec\ube0c\uc2a4\ud1a0\ub9ac"], [117, "\uad70\uc0ac"], [1, "\uc21c\uc815"], [2, "\ud310\ud0c0\uc9c0"],
    [3, "\ub7ec\ube0c\ucf54\ubbf8\ub514"], [4, "\ub4dc\ub77c\ub9c8"], [5, "\uc131\uc778"], [6, "\ud559\uc6d0"],
    [7, "\ub77c\ub178\ubca8"], [8, "\uac1c\uadf8"], [9, "\uc561\uc158"], [10, "\ubc31\ud569"],
    [11, "\uc77c\uc0c1"], [12, "SF"], [13, "\uc774\uc138\uacc4"], [14, "\uc2a4\ub9b4\ub7ec"],
    [15, "\uc560\ub2c8\ud654"], [16, "\uc804\uc0dd"], [17, "\uc2a4\ud3ec\uce20"], [18, "TS"],
    [19, "\uc18c\ub144"], [20, "\uba39\ubc29"], [21, "\ubd95\ud0c1"], [22, "\uac8c\uc784"],
    [23, "\ud638\ub7ec"], [24, "\uc2dc\ub300"], [25, "\ub85c\ub9e8\uc2a4"], [26, "\ucd94\ub9ac"],
    [27, "\uc74c\uc545"], [28, "\ubb34\ud611"], [29, "BL"]
];

// ---- \ubb38\uc790\uc5f4\u00b7\uc8fc\uc18c \ub3c4\uc6b0\ubbf8 ----------------------------------------------------

function clean(s) {
    return String(s === undefined || s === null ? "" : s).replace(/\s+/g, " ").trim();
}

function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}

// \uc774\ubbf8 \ud37c\uc13c\ud2b8 \uc778\ucf54\ub529\ub41c \ubd80\ubd84\uc740 \uac74\ub4dc\ub9ac\uc9c0 \uc54a\uace0, \ube44ASCII\u00b7\uacf5\ubc31\ub9cc \uc778\ucf54\ub529\ud574 \uc694\uccad URL \ub85c \ub9cc\ub4e0\ub2e4.
function encodeUrl(raw) {
    return String(raw || "").replace(/[\u0080-\uffff ]/g, c => encodeURIComponent(c)).replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
}

// QuickJS \uc5d0 URL \ud074\ub798\uc2a4\uac00 \uc5c6\uc73c\ubbc0\ub85c \uc608\uc81c \uc18c\uc2a4\uc758 \uc808\ub300 URL \ud574\uc11d\uae30\ub97c \uc4f4\ub2e4.
function absUrl(value, base) {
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

function decodeEntities(s) {
    return String(s)
        .replace(/&quot;|&#34;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
}

// Inertia JSON \uc751\ub2f5 \ub610\ub294 HTML \uc758 data-page \uc18d\uc131\uc5d0\uc11c \ud398\uc774\uc9c0(props) \uac1d\uccb4\ub97c \uaebc\ub0b8\ub2e4.
function parsePageBody(body) {
    const text = String(body === undefined || body === null ? "" : body).trim();
    if (!text) return null;
    if (text.charAt(0) === "{") {
        try {
            const j = JSON.parse(text);
            if (j && j.props && typeof j.props === "object") return j;
        } catch (e) { }
    }
    const m = /data-page="([^"]*)"/.exec(text) || /data-page='([^']*)'/.exec(text);
    if (m) {
        try {
            const j = JSON.parse(decodeEntities(m[1]));
            if (j && j.props && typeof j.props === "object") return j;
        } catch (e) { }
    }
    return null;
}

function headerOf(res, name) {
    const h = res && res.headers;
    if (!h) return "";
    const want = String(name).toLowerCase();
    for (const k of Object.keys(h)) if (String(k).toLowerCase() === want) return String(h[k] === undefined || h[k] === null ? "" : h[k]);
    return "";
}

function seriesLink(slug) { return "/" + encodeURIComponent(String(slug || "")); }
function chapterLink(slug, code) { return "/" + encodeURIComponent(String(slug || "")) + "/" + encodeURIComponent(String(code || "")); }

// \uce74\ub4dc/\ud654 \ub9c1\ud06c\uc5d0\uc11c \uc2ac\ub7ec\uadf8\uc640 \ud654 \ucf54\ub4dc\ub97c \uaebc\ub0b8\ub2e4. (\uc608: "/%ED%83%80.../qpzfuxe0" \u2192 {slug, code})
function linkInfo(link) {
    let v = String(link === undefined || link === null ? "" : link).trim();
    const m = /^https?:\/\/[^/?#]+([^?#]*)/i.exec(v);
    if (m) v = m[1] || "/";
    v = v.split("#")[0].split("?")[0];
    const parts = v.split("/").filter(s => s !== "");
    if (!parts.length) return { slug: "", code: "" };
    let slug = parts[0], code = parts.length > 1 ? parts[1] : "";
    try { slug = decodeURIComponent(slug); } catch (e) { }
    try { code = decodeURIComponent(code); } catch (e) { }
    return { slug: slug, code: code };
}

function uniqueCards(list) {
    const out = [], seen = {};
    for (const c of list) {
        if (!c || !c.link || seen[c.link]) continue;
        seen[c.link] = 1;
        out.push(c);
    }
    return out;
}

function mkErr(message, kind) {
    const e = new Error(message);
    try { e.kind = kind || ""; } catch (x) { }
    return e;
}

function isManakorNotFound(body) {
    const s = String(body || "");
    return /\ud398\uc774\uc9c0\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4/.test(s) || /\ub9c8\ub098\ucf54\(Manakor\)/.test(s) || /"component"\s*:\s*"Error"/.test(s);
}

function parseDateMs(v) {
    const s = String(v === undefined || v === null ? "" : v).trim();
    if (!s) return 0;
    const t = Date.parse(s);
    return isNaN(t) ? 0 : t;
}

function formatKst(ms) {
    const d = new Date(Number(ms) + 9 * 3600 * 1000);
    const p = n => (n < 10 ? "0" : "") + n;
    return d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()) + " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes());
}

function dateLabelOf(ms) {
    const n = Number(ms);
    if (!(n > 0)) return "\uc7ac\uc5c5\ub85c\ub4dc";
    return formatKst(n).slice(0, 10);
}

// \ud654 \uc81c\ubaa9 \uc55e\uc5d0 \ubd99\uc740 \uc791\ud488 \uc81c\ubaa9\uc744 \ub5bc\uc5b4 "1\ud654", "9-4\ud654" \ucc98\ub7fc \ubcf4\uc5ec\uc900\ub2e4. (\uc81c\ubaa9\uc774 \ub450 \ubc88 \ubd99\uc740 \ud654\ub3c4 \ubc18\ubcf5\ud574\uc11c \ub5c0\ub2e4)
function stripSeriesTitle(epTitle, seriesTitle) {
    const raw = clean(epTitle);
    const st = clean(seriesTitle);
    if (!raw) return "";
    let out = raw;
    for (let n = 0; n < 5 && st; n++) {
        if (out.toLowerCase().indexOf(st.toLowerCase()) !== 0) break;
        const rest = out.slice(st.length).replace(/^[\s\-\u2013\u2014:|\u00b7~,]+/, "").trim();
        if (!rest) break;
        out = rest;
    }
    return out || raw;
}

// \uac19\uc740 \ud654\uac00 \ub450 \ubc88 \uc62c\ub77c\uc628 \uacbd\uc6b0(\uac19\uc740 \uc81c\ubaa9) \uc571\uc774 \ud558\ub098\ub97c \ubc84\ub9ac\ubbc0\ub85c, \uc5c5\ub85c\ub4dc \ub0a0\uc9dc\ub97c \ud654 \uad6c\ubd84(scanlator)\uc73c\ub85c \uc900\ub2e4.
function markDuplicateUploads(chapters) {
    const groups = {};
    for (const c of chapters) {
        const k = String(c.name);
        if (!groups[k]) groups[k] = [];
        groups[k].push(c);
    }
    for (const k of Object.keys(groups)) {
        const list = groups[k];
        if (list.length < 2) continue;
        const used = {};
        for (const c of list) {
            let label = dateLabelOf(c.dateUpload);
            if (used[label]) { used[label]++; label = label + " #" + used[label]; } else used[label] = 1;
            c.scanlator = label;
        }
    }
}

// \uc571\uc758 ChapterRecognition.chapterIdentityKey \ub97c \uadf8\ub300\ub85c \uc62e\uae34 \uac83. (references/player.md \u00a79.6)
function chapterIdentityKey(chapter, title) {
    const name = String(chapter.name).toLowerCase().split(String(title || "").toLowerCase()).join("").trim()
        .replace(/[,-]/g, ".").replace(/\s(?=extra|special|omake)/g, "");
    const sm = /\b(?:staffel|season|saison|temporada|s|t)\s*([0-9]+)/.exec(name);
    const season = Number(sm ? sm[1] : 0);
    const em = /\b(?:folge|episode|episodio|ep\.?)\s*([0-9]+(?:\.[0-9]+)?)/.exec(name);
    let ep = Number(em ? em[1] : NaN);
    if (isNaN(ep)) {
        const rest = name.replace(/\b(?:v|ver|vol|version|volume|season|staffel|saison|temporada|s|t)[^a-z]?[0-9]+/g, "");
        const m = /ch\. *([0-9]+)(\.[0-9]+)?(\.?[a-z]+)?/.exec(rest) || /([0-9]+)(\.[0-9]+)?(\.?[a-z]+)?/.exec(rest);
        if (!m) return null;
        const alpha = (m[3] || "").replace(".", "");
        const letter = alpha.charCodeAt(0) - 96;
        ep = Number(m[1]) + (m[2] ? Number(m[2])
            : alpha.indexOf("extra") >= 0 ? 0.99 : alpha.indexOf("omake") >= 0 ? 0.98 : alpha.indexOf("special") >= 0 ? 0.97
                : alpha.length === 1 && letter < 10 ? letter / 10 : 0);
    }
    if (!(ep > 0)) return null;
    const scan = chapter.scanlator === undefined || chapter.scanlator === null ? "" : chapter.scanlator;
    return season + "::" + ep + "::" + scan;
}

// \uc11c\ub85c \ub2e4\ub978 \ud654\uac00 \uac19\uc740 \ubc88\ud638\ub85c \uc77d\ud788\uba74(\uc608: "35\ud654" \uc640 "35~36\ud654") \uc0ac\uc774\ud2b8 \uc21c\uc11c \ubc88\ud638\ub97c \uc55e\uc5d0 \ubd99\uc778\ub2e4.
function numberAmbiguousChapters(chapters, title) {
    const seen = {};
    let collides = false;
    for (const c of chapters) {
        const key = chapterIdentityKey(c, title || "");
        if (key === null) continue;
        if (seen[key]) { collides = true; break; }
        seen[key] = 1;
    }
    if (collides) {
        for (let i = 0; i < chapters.length; i++) chapters[i].name = (chapters.length - i) + " - " + chapters[i].name;
    }
    return chapters;
}

function imageOrderNumber(url) {
    const m = /([0-9]+)\.[A-Za-z0-9]{2,5}(?:[?#].*)?$/.exec(String(url || ""));
    return m ? parseInt(m[1], 10) : -1;
}

// \uc0ac\uc9c4 \uc8fc\uc18c \ub05d \ubc88\ud638(1.jpg, 2.jpg \u2026 10.jpg) \uae30\uc900\uc73c\ub85c \uc815\ub82c\ud55c\ub2e4. \ubc88\ud638\uac00 \uc5c6\uac70\ub098 \uacb9\uce58\uba74 \uc0ac\uc774\ud2b8 \uc21c\uc11c \uc720\uc9c0.
function sortImagePages(pages) {
    if (pages.length < 2) return;
    const nums = [], set = {};
    for (const p of pages) {
        const n = imageOrderNumber(p.url);
        if (!(n > 0) || set[n]) return;
        set[n] = 1;
        nums.push(n);
    }
    const order = pages.map((p, i) => ({ p: p, n: nums[i], i: i }));
    order.sort((a, b) => a.n - b.n || a.i - b.i);
    for (let i = 0; i < pages.length; i++) pages[i] = order[i].p;
}

// ---- \ubd84\ub958\u00b7\uc7a5\ub974 \ub3c4\uc6b0\ubbf8 ------------------------------------------------------

function parseCustomValues(raw) {
    const out = [];
    const parts = String(raw === undefined || raw === null ? "" : raw).split(/[,\uff0c;\n\r]+/);
    for (const part of parts) {
        let s = clean(part);
        if (!s) continue;
        s = s.replace(/^https?:\/\/[^/\s]+/i, "");
        s = s.split("?")[0].split("#")[0];
        if (!s || s.length > 80) continue;
        let dup = false;
        for (const x of out) if (x.toLowerCase() === s.toLowerCase()) { dup = true; break; }
        if (!dup) out.push(s);
    }
    return out;
}

function isCustomKey(k) { return String(k || "").indexOf("custom:") === 0; }
function isRankingKey(k) { return /^ranking:(daily|weekly|monthly|all)$/.test(String(k || "")); }
function periodOfKey(k) { return String(k || "").split(":")[1]; }
function isSortKey(k) { for (const s of SORTS) if (s[0] === k) return true; return false; }
function isStatusValue(v) { for (const s of STATUSES) if (s[0] === v) return true; return false; }
function isKnownCategoryKey(k) { return isSortKey(k) || isRankingKey(k) || isCustomKey(k); }

function normalizeSortValue(v) {
    const s = String(v || "").trim().toLowerCase();
    if (s === "updated" || s === "update" || s === "\uc5c5\ub370\uc774\ud2b8" || s === "\ucd5c\uc2e0" || s === "\ucd5c\uc2e0\uc21c") return "updated";
    if (s === "views" || s === "view" || s === "\uc870\ud68c" || s === "\uc870\ud68c\uc218") return "views";
    if (s === "bookmarks" || s === "bookmark" || s === "\ubd81\ub9c8\ud06c") return "bookmarks";
    return "";
}
function normalizeStatusValue(v) {
    const s = String(v || "").trim().toLowerCase();
    if (s === "all" || s === "\uc804\uccb4") return "all";
    if (s === "ongoing" || s === "\uc5f0\uc7ac\uc911" || s === "\uc5f0\uc7ac") return "ongoing";
    if (s === "completed" || s === "complete" || s === "\uc644\uacb0") return "completed";
    return "";
}
function normalizePeriodValue(v) {
    const s = String(v || "").trim().toLowerCase();
    if (s === "daily" || s === "\uc77c\uac04") return "daily";
    if (s === "weekly" || s === "\uc8fc\uac04") return "weekly";
    if (s === "monthly" || s === "\uc6d4\uac04") return "monthly";
    if (s === "all" || s === "\uc804\uccb4") return "all";
    return "";
}
function genreNameById(id) {
    const v = String(id === undefined || id === null ? "" : id).trim();
    for (const g of GENRES) if (String(g[0]) === v) return g[1];
    return "";
}
function genreIdByName(name) {
    const n = clean(name).toLowerCase();
    if (!n) return "";
    for (const g of GENRES) if (String(g[1]).toLowerCase() === n) return String(g[0]);
    return "";
}
function resolveGenreValue(v) {
    const s = clean(v);
    if (/^[0-9]+$/.test(s)) return genreNameById(s) ? s : "";
    return genreIdByName(s);
}

// \uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac \uc2dd: "\uc7a5\ub974:\ud310\ud0c0\uc9c0+\uc0c1\ud0dc:\uc644\uacb0", "genre:208", "\uac80\uc0c9:\uc804\uc0dd", "\ub7ad\ud0b9:\uc8fc\uac04", "sort:views"
function parseCustomExpr(raw) {
    const out = {};
    for (const token of String(raw || "").split(/[\s+&]+/)) {
        if (!token) continue;
        const idx = token.indexOf(":");
        if (idx < 0) continue;
        const k = token.slice(0, idx).trim().toLowerCase();
        const v = token.slice(idx + 1).trim();
        if (!v) continue;
        if (k === "q" || k === "search" || k === "keyword" || k === "\uac80\uc0c9" || k === "\uac80\uc0c9\uc5b4") out.q = v;
        else if (k === "sort" || k === "\uc815\ub82c") { const s = normalizeSortValue(v); if (s) out.sort = s; }
        else if (k === "status" || k === "\uc0c1\ud0dc") { const s = normalizeStatusValue(v); if (s) out.status = s; }
        else if (k === "genre" || k === "g" || k === "\uc7a5\ub974") { const g = resolveGenreValue(v); if (g) out.genre = g; }
        else if (k === "rank" || k === "ranking" || k === "\ub7ad\ud0b9") { const p = normalizePeriodValue(v); if (p) out.ranking = p; }
    }
    return out;
}

class DefaultExtension extends MProvider {
    get supportsLatest() { return true; }

    get client() { return this._client || (this._client = new Client({ timeout: CLIENT_TIMEOUT, connectTimeout: 8 })); }
    get probeClient() { return this._probeClient || (this._probeClient = new Client({ timeout: PROBE_TIMEOUT, connectTimeout: 4 })); }

    pref(key) { try { return String(new SharedPreferences().get(key) || "").trim(); } catch (e) { return ""; } }
    prefString(key) { try { return String(new SharedPreferences().getString(key, "") || ""); } catch (e) { return ""; } }
    setPrefString(key, value) { try { new SharedPreferences().setString(key, value); } catch (e) { } }

    // ---- \uc8fc\uc18c(\ubc88\ud638 \uc11c\ube0c\ub3c4\uba54\uc778) --------------------------------------------------

    validOrigin(raw) {
        const b = String(raw === undefined || raw === null ? "" : raw).trim().replace(/\/+$/, "");
        return /^https?:\/\/[^/\s?#@]+$/i.test(b) ? b : "";
    }
    userOrigin() { return this.validOrigin(this.pref("base_url")); }
    invalidUserOrigin() { const raw = this.pref("base_url"); return !!raw && !this.validOrigin(raw); }
    storedOrigin() { return this.validOrigin(this.prefString("auto_origin")); }
    defaultOrigin() { return this.validOrigin(this.source && this.source.baseUrl) || DEFAULT_ORIGIN; }

    get baseUrl() {
        return this.userOrigin() || this.validOrigin(this._origin) || this.storedOrigin() || this.defaultOrigin();
    }

    numberedOrigin(origin) {
        const m = /^https?:\/\/(\d{1,4})\.manakor\.com$/i.exec(String(origin || "").replace(/\/+$/, ""));
        return m ? { num: parseInt(m[1], 10), width: Math.max(3, m[1].length) } : null;
    }
    padNum(n, width) {
        let s = String(n);
        while (s.length < width) s = "0" + s;
        return s;
    }

    // \ub2e4\uc74c \ubc88\ud638 \uc8fc\uc18c(013, 014 \u2026)\uac00 \uc0b4\uc544 \uc788\ub294\uc9c0 \ud648\ud398\uc774\uc9c0(props.component === "Series/Index")\ub85c \ud655\uc778\ud55c\ub2e4.
    async probeOrigin(origin) {
        try {
            const res = await this.probeClient.get(origin + "/", this.pageHeaders(origin));
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            if (status !== 200) return false;
            const page = parsePageBody(res.body);
            return !!(page && page.component === "Series/Index" && page.props && page.props.series);
        } catch (e) { return false; }
    }

    // \uae30\uc5b5\ud574 \ub454 \uc8fc\uc18c\ub97c \uc9c0\uc6b0\uace0 \ud604\uc7ac \ubc88\ud638 + 1 \u2026 +MAX_PROBE \ub97c \ucc28\ub840\ub85c \ucc3e\ub294\ub2e4. \ucc3e\uc740 \uc8fc\uc18c\ub294 \ubb38\uc790\uc5f4 \uc800\uc7a5\uc18c\uc5d0 \uae30\uc5b5\ud55c\ub2e4.
    async recoverOrigin(startedAt) {
        if (this.userOrigin()) return "";
        this.setPrefString("auto_origin", "");
        const bases = [];
        const addBase = (b) => { b = this.validOrigin(b); if (b && bases.indexOf(b) < 0) bases.push(b); };
        addBase(this._origin); addBase(this.storedOrigin()); addBase(this.defaultOrigin());
        const cands = [], seen = {};
        for (const b of bases) {
            const info = this.numberedOrigin(b);
            if (!info) continue;
            for (let k = 1; k <= MAX_PROBE; k++) {
                const c = "https://" + this.padNum(info.num + k, info.width) + ".manakor.com";
                if (bases.indexOf(c) >= 0 || seen[c]) continue;
                seen[c] = 1;
                cands.push(c);
            }
        }
        for (const c of cands) {
            if (Date.now() - startedAt > PROBE_DEADLINE) break;
            if (await this.probeOrigin(c)) {
                this.setPrefString("auto_origin", c);
                this._origin = c;
                this._ver = ""; this._verOrigin = ""; this._verAt = 0;
                return c;
            }
        }
        return "";
    }

    // ---- Inertia \ubc84\uc804 ----------------------------------------------------------

    rememberVersion(origin, ver) {
        const v = String(ver || "");
        if (!v) return;
        this._ver = v; this._verOrigin = origin; this._verAt = Date.now();
        this._homePageVer = v;
        this.setPrefString("inertia_ver", v);
    }

    async versionFor(origin, force) {
        if (!force && this._ver && this._verOrigin === origin && Date.now() - this._verAt < 1800000) return this._ver;
        if (!force) {
            const stored = this.prefString("inertia_ver");
            if (stored && /^[0-9a-zA-Z]{6,80}$/.test(stored)) {
                this._ver = stored; this._verOrigin = origin; this._verAt = Date.now();
                return stored;
            }
        }
        return await this.fetchVersion(origin);
    }

    // HTML \ud648\ud398\uc774\uc9c0\uc758 data-page \uc5d0\uc11c Inertia version \uc744 \uc77d\ub294\ub2e4.
    async fetchVersion(origin) {
        let res;
        try { res = await this.client.get(origin + "/", this.pageHeaders(origin)); }
        catch (e) { throw mkErr("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uc5d0 \uc5f0\uacb0\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.", "NETWORK"); }
        const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
        const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
        if (status === 200) {
            const page = parsePageBody(body);
            if (page && page.version) {
                this.rememberVersion(origin, String(page.version));
                // \ud648 HTML \uc740 \uae30\ubcf8 \ubaa9\ub85d 1\ucabd \uadf8\ub300\ub85c\uc774\ubbc0\ub85c, \uac19\uc740 \uc8fc\uc18c("/") \uc694\uccad\uc774\uba74 \ub2e4\uc2dc \ubc1b\uc9c0 \uc54a\uace0 \uc4f4\ub2e4.
                if (page.component === "Series/Index" && page.props && page.props.series) {
                    this._homePage = page; this._homePageOrigin = origin; this._homePageAt = Date.now();
                }
                return this._ver;
            }
        }
        if (status === 451) throw mkErr("\uc774 \uc0ac\uc774\ud2b8\ub294 \uc774 \ub124\ud2b8\uc6cc\ud06c\uc5d0\uc11c \ubc95\uc801\uc73c\ub85c \ucc28\ub2e8\ub418\uc5c8\uc2b5\ub2c8\ub2e4 (HTTP 451). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ubc14\uafd4 \uc8fc\uc138\uc694.", "LEGAL");
        if (status === 403 || CHALLENGE_RE.test(body)) throw mkErr("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uac00 \uc694\uccad\uc744 \uac70\ubd80\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + "). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.", "BLOCKED");
        throw mkErr("\ub9c8\ub098\ucf54 \ud398\uc774\uc9c0\ub97c \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + ").", "PARSE");
    }

    // ---- \uc694\uccad \ud5e4\ub354 -------------------------------------------------------------

    pageHeaders(origin, referer) {
        return {
            "User-Agent": UA,
            "Accept": DOCUMENT_ACCEPT,
            "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
            "Referer": referer || (origin + "/")
        };
    }

    inertiaHeaders(origin, ver) {
        return {
            "User-Agent": UA,
            "Accept": INERTIA_ACCEPT,
            "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
            "Referer": origin + "/",
            "X-Inertia": "true",
            "X-Inertia-Version": String(ver || ""),
            "X-Requested-With": "XMLHttpRequest"
        };
    }

    // \uc571\uc740 \uc124\uce58\ud560 \ub54c\uc640 \ud45c\uc9c0\u00b7\uc0ac\uc9c4 \uc694\uccad\uc5d0 getHeaders(baseUrl) \uacb0\uacfc\ub97c \uc4f4\ub2e4.
    getHeaders(url) {
        let origin = "";
        try { origin = this.baseUrl; } catch (e) { origin = ""; }
        if (!origin) origin = DEFAULT_ORIGIN;
        const m = /^https?:\/\/[^/?#]+/i.exec(String(url || ""));
        const ref = (m && !/manakor\.com/i.test(m[0])) ? m[0] : origin;
        return { "User-Agent": UA, "Referer": ref + "/", "Accept": IMAGE_ACCEPT };
    }

    // ---- Cloudflare \ucc4c\ub9b0\uc9c0\uba74 \uc571 WebView \ub85c \ud55c \ubc88 \ub354 ---------------------------------

    webviewScript(targetUrl, headers, maxWait) {
        let h = "{}";
        try { h = JSON.stringify(headers || {}); } catch (e) { h = "{}"; }
        return "(function(){" +
            "function waiting(){var t=document.title||'';" +
            "if(/sorry, you have been blocked|attention required|unavailable for legal reasons/i.test(t))return false;" +
            "if(/just a moment|checking your browser|verifying you are human/i.test(t))return true;" +
            "if(document.querySelector('#challenge-running, #cf-chl-widget, .cf-turnstile, #challenge-form, #challenge-error-text'))return true;" +
            "return false;}" +
            "function send(){fetch(" + JSON.stringify(String(targetUrl)) + ",{credentials:'include',cache:'no-store',headers:" + h + "})" +
            ".then(function(r){return r.text()})" +
            ".then(function(t){window.flutter_inappwebview.callHandler('setResponse',t)})" +
            ".catch(function(){window.flutter_inappwebview.callHandler('setResponse','')});}" +
            "var n=0;var max=" + String(maxWait) + ";" +
            "(function poll(){if(!document.body||!waiting()||n>=max){send();return;}n++;setTimeout(poll,250);})();" +
            "})()";
    }

    async viaWebview(url, headers) {
        if (typeof evaluateJavascriptViaWebview !== "function") return "";
        try {
            const script = this.webviewScript(url, headers, WEBVIEW_WAIT_MAX);
            let body = await evaluateJavascriptViaWebview(url, { "User-Agent": UA }, [script], 20);
            body = String(body === undefined || body === null ? "" : body);
            if (!body || CHALLENGE_RE.test(body)) return "";
            return body;
        } catch (e) { return ""; }
    }

    // ---- \ud398\uc774\uc9c0 \uc694\uccad -----------------------------------------------------------

    // \ud55c \uc8fc\uc18c\uc5d0\uc11c \uc694\uccad(\uc7ac\uc2dc\ub3c4\u00b7409 \ubc84\uc804 \uac31\uc2e0\u00b7403 WebView \ud3ec\ud568)\uc744 \ub05d\ub0b8\ub2e4.
    async requestWithRetry(origin, pathQuery, opts, startedAt) {
        const url = origin + pathQuery;
        let attempt = 0, refreshed = 0, wvTried = false;
        while (true) {
            attempt++;
            let res;
            try {
                if (opts.inertia) {
                    const ver = await this.versionFor(origin, false);
                    // \ud648 HTML \uc744 \ubc29\uae08 \ubc84\uc804 \ud655\uc778\uc6a9\uc73c\ub85c \ubc1b\uc558\ub2e4\uba74, \uac19\uc740 \uae30\ubcf8 \ubaa9\ub85d("/")\uc740 \uadf8\ub300\ub85c \uc4f4\ub2e4.
                    if (attempt === 1 && pathQuery === "/" && this._homePage && this._homePageOrigin === origin
                        && this._homePageAt && Date.now() - this._homePageAt < 60000 && this._homePageVer === ver) {
                        return { page: this._homePage, origin: origin };
                    }
                    res = await this.client.get(url, this.inertiaHeaders(origin, ver));
                } else {
                    res = await this.client.get(url, this.pageHeaders(origin));
                }
            } catch (e) {
                if (e && e.kind) throw e; // fetchVersion \uc758 kind \uc624\ub958(NETWORK/LEGAL/BLOCKED/PARSE)\ub294 \uadf8\ub300\ub85c
                throw mkErr("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uc5d0 \uc5f0\uacb0\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.", "NETWORK");
            }
            const status = res && typeof res.statusCode === "number" ? res.statusCode : 0;
            const body = res && res.body !== undefined && res.body !== null ? String(res.body) : "";
            if (status >= 200 && status < 300) {
                const page = parsePageBody(body);
                if (page) {
                    if (page.version) this.rememberVersion(origin, String(page.version));
                    return { page: page, origin: origin };
                }
                if (/\uc900\ube44\s*\uc911\uc785\ub2c8\ub2e4/.test(body)) throw mkErr("\ub9c8\ub098\ucf54 \uc8fc\uc18c\uac00 '\uc900\ube44 \uc911\uc785\ub2c8\ub2e4' \uc548\ub0b4 \ud398\uc774\uc9c0\ub85c \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4.", "WRONG_HOST");
                throw mkErr("\ub9c8\ub098\ucf54 \ud398\uc774\uc9c0\ub97c \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc0ac\uc774\ud2b8 \ud615\uc2dd\uc774 \ubc14\ub00c\uc5c8\uc744 \uc218 \uc788\uc2b5\ub2c8\ub2e4.", "PARSE");
            }
            if (status === 409 && opts.inertia && refreshed < 2) {
                refreshed++;
                await this.fetchVersion(origin);
                continue;
            }
            if (status === 404) {
                if (isManakorNotFound(body)) throw mkErr(opts.notFoundMessage || "\ud398\uc774\uc9c0\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.", "NOT_FOUND");
                throw mkErr("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uac00 \uc544\ub2cc \uc751\ub2f5\uc744 \ubc1b\uc558\uc2b5\ub2c8\ub2e4 (HTTP 404).", "WRONG_HOST");
            }
            if (status === 451) throw mkErr("\uc774 \uc0ac\uc774\ud2b8\ub294 \uc774 \ub124\ud2b8\uc6cc\ud06c\uc5d0\uc11c \ubc95\uc801\uc73c\ub85c \ucc28\ub2e8\ub418\uc5c8\uc2b5\ub2c8\ub2e4 (HTTP 451). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ubc14\uafd4 \uc8fc\uc138\uc694.", "LEGAL");
            if (status === 403 || CHALLENGE_RE.test(body)) {
                if (!wvTried && !opts.noWebview && Date.now() - startedAt < 14000 && typeof evaluateJavascriptViaWebview === "function") {
                    wvTried = true;
                    let headers = this.pageHeaders(origin);
                    if (opts.inertia) { try { headers = this.inertiaHeaders(origin, await this.versionFor(origin, false)); } catch (e) { } }
                    const wv = await this.viaWebview(url, headers);
                    const page = wv ? parsePageBody(wv) : null;
                    if (page) {
                        if (page.version) this.rememberVersion(origin, String(page.version));
                        return { page: page, origin: origin };
                    }
                }
                throw mkErr("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uac00 \uc694\uccad\uc744 \uac70\ubd80\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + (status >= 400 ? status : 403) + "). VPN\uc774\ub098 \uc571 \uc124\uc815\uc758 \ucd9c\uad6c \ub178\ub4dc\ub97c \ud655\uc778\ud574 \uc8fc\uc138\uc694.", "BLOCKED");
            }
            if (status >= 500) {
                if (attempt < 2) { await sleep(600); continue; }
                throw mkErr("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uc5d0 \uc77c\uc2dc\uc801\uc778 \uc624\ub958\uac00 \uc788\uc2b5\ub2c8\ub2e4 (HTTP " + status + "). \uc7a0\uc2dc \ub4a4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.", "SERVER");
            }
            throw mkErr("\ub9c8\ub098\ucf54 \uc694\uccad\uc5d0 \uc2e4\ud328\ud588\uc2b5\ub2c8\ub2e4 (HTTP " + status + ").", "SERVER");
        }
    }

    finalError(e) {
        if (!e) return new Error("\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uc5d0 \uc5f0\uacb0\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc7a0\uc2dc \ub4a4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");
        if (e.kind === "NOT_FOUND" || e.kind === "LEGAL" || e.kind === "BLOCKED") return e;
        const base = e.message || "\ub9c8\ub098\ucf54 \uc0ac\uc774\ud2b8\uc5d0 \uc5f0\uacb0\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.";
        return new Error(base + " \uc0ac\uc774\ud2b8 \uc8fc\uc18c\uac00 \ubc14\ub00c\uc5c8\uc73c\uba74 \uc18c\uc2a4 \uc124\uc815\uc758 '\uc0ac\uc774\ud2b8 \uc8fc\uc18c'\ub97c \ubc14\uafd4 \uc8fc\uc138\uc694.");
    }

    // \ubaa8\ub4e0 \uc694\uccad\uc758 \ucd9c\uc785\uad6c. \uc2e4\ud328\ud558\uba74 \ub2e4\uc74c \ubc88\ud638 \uc8fc\uc18c\ub97c \ucc3e\uc544 \ud55c \ubc88 \ub354 \uc2dc\ub3c4\ud55c\ub2e4.
    async fetchPage(pathQuery, opts) {
        opts = opts || {};
        const startedAt = Date.now();
        if (this.invalidUserOrigin()) throw mkErr("\uc0ac\uc774\ud2b8 \uc8fc\uc18c\ub294 https://012.manakor.com \ucc98\ub7fc \uacbd\ub85c\u00b7\ucffc\ub9ac\u00b7\uc778\uc99d \uc815\ubcf4 \uc5c6\ub294 http(s) \uc8fc\uc18c\uc5ec\uc57c \ud569\ub2c8\ub2e4.", "BAD_URL");
        const user = this.userOrigin();
        const tried = {};
        const candidates = [];
        const add = (o) => { o = this.validOrigin(o); if (o) candidates.push(o); };
        if (user) add(user);
        else { add(this._origin); add(this.storedOrigin()); add(this.defaultOrigin()); }
        let lastErr = null;
        for (const origin of candidates) {
            if (tried[origin]) continue;
            tried[origin] = 1;
            try {
                const r = await this.requestWithRetry(origin, pathQuery, opts, startedAt);
                if (!user) this._origin = origin;
                return r;
            } catch (e) {
                if (e && (e.kind === "NOT_FOUND" || e.kind === "BAD_URL")) throw e;
                lastErr = e;
            }
        }
        if (!user) {
            const found = await this.recoverOrigin(startedAt);
            if (found && !tried[found]) {
                tried[found] = 1;
                try {
                    const r = await this.requestWithRetry(found, pathQuery, opts, startedAt);
                    this._origin = found;
                    return r;
                } catch (e) {
                    if (e && (e.kind === "NOT_FOUND" || e.kind === "BAD_URL")) throw e;
                    lastErr = e;
                }
            }
        }
        throw this.finalError(lastErr);
    }

    // ---- \uc124\uc815\u00b7\ud544\ud130 -------------------------------------------------------------

    customCategories() {
        const out = [];
        for (const raw of parseCustomValues(this.pref("custom_categories"))) {
            const key = "custom:" + raw;
            let dup = false;
            for (const c of out) if (c[0] === key) { dup = true; break; }
            if (dup) continue;
            out.push([key, raw]);
            if (out.length >= 30) break;
        }
        return out;
    }
    categories() { return CATEGORIES.concat(this.customCategories()); }

    defaultCategory() {
        const v = this.pref("default_category");
        for (const c of this.categories()) if (c[0] === v) return c[0];
        return DEFAULT_CATEGORY;
    }
    defaultStatus() {
        const v = this.pref("default_status");
        return isStatusValue(v) ? v : "all";
    }
    defaultGenre() {
        const id = String(this.pref("default_genre") || "").replace(/[^0-9]/g, "");
        return genreNameById(id) ? id : "";
    }
    chapterOrder() { return this.pref("chapter_order") === "asc" ? "asc" : "desc"; }

    // \uc124\uce58 \uc2dc\uc810\uc5d0\ub3c4 \uc571\uc774 \uae30\ubcf8\uac12\uc744 \uc77d\uc73c\ub824\uace0 \ubd80\ub978\ub2e4 \u2192 SharedPreferences \ub97c \uc808\ub300 \ubd80\ub974\uc9c0 \uc54a\ub294 \uc21c\uc218 \uc815\uc801 \ubaa9\ub85d.
    getSourcePreferences() {
        const catEntries = [], catValues = [];
        for (const c of CATEGORIES) { catEntries.push(c[1]); catValues.push(c[0]); }
        const genreEntries = ["\uc7a5\ub974 \uc804\uccb4"], genreValues = [""];
        for (const g of GENRES) { genreEntries.push(g[1]); genreValues.push(String(g[0])); }
        return [
            {
                key: "base_url",
                editTextPreference: {
                    title: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                    summary: "\ube44\uc6cc \ub450\uba74 012.manakor.com\uc744 \uc4f0\uace0, \ub9c9\ud788\uba74 \ub2e4\uc74c \ubc88\ud638(013, 014\u2026)\ub97c \ucc3e\uc2b5\ub2c8\ub2e4",
                    value: "",
                    dialogTitle: "\uc0ac\uc774\ud2b8 \uc8fc\uc18c",
                    dialogMessage: "\uc608: https://012.manakor.com (\uc9c1\uc811 \ub123\uc73c\uba74 \uc790\ub3d9 \ubc88\ud638 \ud0d0\uc0c9 \ub300\uc2e0 \uadf8 \uc8fc\uc18c\ub9cc \uc501\ub2c8\ub2e4)"
                }
            },
            {
                key: "default_category",
                listPreference: {
                    title: "\uae30\ubcf8 \uce74\ud14c\uace0\ub9ac",
                    summary: "%s",
                    valueIndex: 1,
                    entries: catEntries,
                    entryValues: catValues
                }
            },
            {
                key: "default_status",
                listPreference: {
                    title: "\uae30\ubcf8 \uc5f0\uc7ac \uc0c1\ud0dc",
                    summary: "%s",
                    valueIndex: 0,
                    entries: STATUSES.map(s => s[1]),
                    entryValues: STATUSES.map(s => s[0])
                }
            },
            {
                key: "default_genre",
                listPreference: {
                    title: "\uae30\ubcf8 \uc7a5\ub974",
                    summary: "%s",
                    valueIndex: 0,
                    entries: genreEntries,
                    entryValues: genreValues
                }
            },
            {
                key: "custom_categories",
                editTextPreference: {
                    title: "\uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac",
                    summary: "\uc27c\ud45c\ub85c \uad6c\ubd84 (\uc608: \uc7a5\ub974:\ud310\ud0c0\uc9c0+\uc0c1\ud0dc:\uc644\uacb0, \uac80\uc0c9:\uc804\uc0dd, \ub7ad\ud0b9:\uc8fc\uac04)",
                    value: "",
                    dialogTitle: "\uc0ac\uc6a9\uc790 \uc815\uc758 \uce74\ud14c\uace0\ub9ac",
                    dialogMessage: "\uc27c\ud45c(,)\ub85c \uad6c\ubd84\ud574 \uc801\uc73c\uc138\uc694. \uc608: \uc7a5\ub974:\ud310\ud0c0\uc9c0 / genre:208 / \uc0c1\ud0dc:\uc644\uacb0 / sort:views / \uac80\uc0c9:\uc804\uc0dd / \ub7ad\ud0b9:\uc8fc\uac04. \uc5ec\ub7ec \uc870\uac74\uc740 + \ub85c \uc787\uc2b5\ub2c8\ub2e4: \uc7a5\ub974:\ud310\ud0c0\uc9c0+\uc0c1\ud0dc:\uc644\uacb0"
                }
            },
            {
                key: "chapter_order",
                listPreference: {
                    title: "\ud654 \ubaa9\ub85d \uc21c\uc11c",
                    summary: "%s",
                    valueIndex: 0,
                    entries: ["\ucd5c\uc2e0\ud654 \uba3c\uc800 (\uc0ac\uc774\ud2b8 \uae30\ubcf8)", "1\ud654\ubd80\ud130 (\uc624\ub984\ucc28\uc21c)"],
                    entryValues: ["desc", "asc"]
                }
            }
        ];
    }

    getFilterList() {
        const cats = this.categories();
        const catValues = cats.map(c => ({ type_name: "SelectOption", name: c[1], value: c[0] }));
        const statusValues = STATUSES.map(s => ({ type_name: "SelectOption", name: s[1], value: s[0] }));
        const genreValues = [{ type_name: "SelectOption", name: "\uc7a5\ub974 \uc804\uccb4", value: "" }]
            .concat(GENRES.map(g => ({ type_name: "SelectOption", name: g[1], value: String(g[0]) })));
        const dc = this.defaultCategory();
        let catState = 0;
        for (let i = 0; i < cats.length; i++) if (cats[i][0] === dc) { catState = i; break; }
        const ds = this.defaultStatus();
        let stState = 0;
        for (let i = 0; i < STATUSES.length; i++) if (STATUSES[i][0] === ds) { stState = i; break; }
        const dg = this.defaultGenre();
        let gState = 0;
        if (dg) for (let i = 0; i < GENRES.length; i++) if (String(GENRES[i][0]) === dg) { gState = i + 1; break; }
        return [
            { type_name: "HeaderFilter", name: "\uac80\uc0c9\uc5b4\ub97c \uc785\ub825\ud558\uba74 \uc544\ub798 \ubd84\ub958\u00b7\uc5f0\uc7ac \uc0c1\ud0dc\u00b7\uc7a5\ub974\ub294 \ubb34\uc2dc\ub429\ub2c8\ub2e4." },
            { type_name: "SelectFilter", type: "category", name: "\ubd84\ub958", state: catState, values: catValues },
            { type_name: "SelectFilter", type: "status", name: "\uc5f0\uc7ac \uc0c1\ud0dc", state: stState, values: statusValues },
            { type_name: "SelectFilter", type: "genre", name: "\uc7a5\ub974", state: gState, values: genreValues }
        ];
    }

    pickFilterValue(filters, type) {
        for (const f of (filters || [])) {
            if (!f || f.type !== type) continue;
            const opt = f.values && f.values[f.state];
            if (opt && opt.value !== undefined && opt.value !== null) return String(opt.value);
        }
        return null;
    }

    // ---- \ubaa9\ub85d -----------------------------------------------------------------

    buildListQuery(sort, status, genre, page) {
        const parts = [];
        if (status && status !== "all") parts.push("status=" + encodeURIComponent(status));
        if (sort && sort !== "updated") parts.push("sort=" + encodeURIComponent(sort));
        if (genre) parts.push("genre=" + encodeURIComponent(String(genre)));
        if (page && page > 1) parts.push("page=" + String(page));
        return parts.length ? "/?" + parts.join("&") : "/";
    }

    cardOf(item, origin) {
        if (!item || typeof item !== "object") return null;
        const slug = clean(item.slug);
        if (!slug) return null;
        const cover = item.coverUrl ? absUrl(String(item.coverUrl), origin + "/") : "";
        return { name: clean(item.title) || "\uc81c\ubaa9 \uc5c6\uc74c", link: seriesLink(slug), imageUrl: cover };
    }

    async listingPage(sort, status, genre, page) {
        const path = this.buildListQuery(sort, status, genre, page);
        const r = await this.fetchPage(path, { inertia: true, notFoundMessage: "\uc791\ud488 \ubaa9\ub85d\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4." });
        const p = (r.page && r.page.props) || {};
        const series = p.series || {};
        const items = Array.isArray(series.data) ? series.data : [];
        const list = uniqueCards(items.map(it => this.cardOf(it, r.origin)));
        const current = Number(series.currentPage) || 0;
        const last = Number(series.lastPage) || 0;
        const hasNext = list.length > 0 && current === page && last > current;
        return { list: list, hasNextPage: hasNext };
    }

    async rankingPage(period, page) {
        const per = normalizePeriodValue(period) || "daily";
        if (page > 1) return { list: [], hasNextPage: false };
        const r = await this.fetchPage("/ranking?period=" + encodeURIComponent(per), { inertia: true });
        const p = (r.page && r.page.props) || {};
        const items = Array.isArray(p.items) ? p.items : [];
        const list = uniqueCards(items.map(it => this.cardOf(it, r.origin)));
        return { list: list, hasNextPage: false };
    }

    async searchPage(q, page) {
        let path = "/search?q=" + encodeURIComponent(q);
        if (page > 1) path = "/search?page=" + String(page) + "&q=" + encodeURIComponent(q);
        const r = await this.fetchPage(path, { inertia: true });
        const p = (r.page && r.page.props) || {};
        const results = p.results || {};
        const items = Array.isArray(results.data) ? results.data : [];
        const list = uniqueCards(items.map(it => this.cardOf(it, r.origin)));
        const current = Number(results.currentPage) || 0;
        const last = Number(results.lastPage) || 0;
        const hasNext = list.length > 0 && current === page && last > current;
        return { list: list, hasNextPage: hasNext };
    }

    async browseCategory(cat, status, genre, page) {
        if (isRankingKey(cat)) return await this.rankingPage(periodOfKey(cat), page);
        if (isCustomKey(cat)) {
            const expr = parseCustomExpr(cat.slice(7));
            if (expr.q) return await this.searchPage(expr.q, page);
            if (expr.ranking) return await this.rankingPage(expr.ranking, page);
            const sort = expr.sort || "updated";
            const st = expr.status || status;
            const g = expr.genre !== undefined ? expr.genre : genre;
            return await this.listingPage(sort, st, g, page);
        }
        const sort = isSortKey(cat) ? cat : "updated";
        return await this.listingPage(sort, status, genre, page);
    }

    async getPopular(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc62c\ubc14\ub978 \ud398\uc774\uc9c0 \ubc88\ud638\uac00 \uc544\ub2d9\ub2c8\ub2e4.");
        return await this.browseCategory(this.defaultCategory(), this.defaultStatus(), this.defaultGenre(), page);
    }

    async getLatestUpdates(page) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc62c\ubc14\ub978 \ud398\uc774\uc9c0 \ubc88\ud638\uac00 \uc544\ub2d9\ub2c8\ub2e4.");
        return await this.listingPage("updated", this.defaultStatus(), this.defaultGenre(), page);
    }

    async search(query, page, filters) {
        if (!Number.isInteger(page) || page < 1) throw new Error("\uc62c\ubc14\ub978 \ud398\uc774\uc9c0 \ubc88\ud638\uac00 \uc544\ub2d9\ub2c8\ub2e4.");
        const q = clean(query).slice(0, 100);
        if (q) return await this.searchPage(q, page);
        const catRaw = this.pickFilterValue(filters, "category");
        const cat = catRaw !== null && isKnownCategoryKey(catRaw) ? catRaw : this.defaultCategory();
        const stRaw = this.pickFilterValue(filters, "status");
        const status = stRaw !== null && isStatusValue(stRaw) ? stRaw : this.defaultStatus();
        const gRaw = this.pickFilterValue(filters, "genre");
        let genre = this.defaultGenre();
        if (gRaw !== null) genre = gRaw === "" ? "" : (genreNameById(gRaw) ? gRaw : genre);
        return await this.browseCategory(cat, status, genre, page);
    }

    // ---- \uc0c1\uc138 -----------------------------------------------------------------

    async getDetail(url) {
        const info = linkInfo(url);
        if (!info.slug) throw new Error("\uc798\ubabb\ub41c \uc791\ud488 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        let path = "/" + encodeURIComponent(info.slug);
        if (this.chapterOrder() === "asc") path += "?order=asc";
        const r = await this.fetchPage(path, { inertia: true, notFoundMessage: "\uc791\ud488\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4. \uc0ad\uc81c\ub418\uc5c8\uac70\ub098 \uc8fc\uc18c\uac00 \ubc14\ub010 \uc791\ud488\uc785\ub2c8\ub2e4." });
        const p = (r.page && r.page.props) || {};
        const s = p.series;
        if (!s || !s.slug) throw new Error("\uc791\ud488 \uc815\ubcf4\ub97c \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.");
        const origin = r.origin;
        const title = clean(s.title) || "\uc81c\ubaa9 \uc5c6\uc74c";
        const genres = [];
        for (const g of (s.genres || [])) {
            const v = clean(g);
            if (v && genres.indexOf(v) < 0) genres.push(v);
        }
        const eps = Array.isArray(p.episodes) ? p.episodes : [];
        const chapters = [];
        for (const ep of eps) {
            if (!ep || !ep.code) continue;
            if (ep.state === "\uc0ad\uc81c\ub428") continue;
            const name = clean(stripSeriesTitle(ep.title, s.title)) || clean(ep.title) || String(ep.code);
            const ms = parseDateMs(ep.publishedAt);
            chapters.push({
                name: name,
                url: chapterLink(s.slug, ep.code),
                dateUpload: ms > 0 ? String(ms) : null,
                scanlator: null
            });
        }
        markDuplicateUploads(chapters);
        numberAmbiguousChapters(chapters, title);

        const lines = [];
        if (s.description) lines.push(clean(s.description));
        if (s.editionLabel) lines.push("\ud310\ubcf8: " + clean(s.editionLabel));
        if (genres.length) lines.push("\uc7a5\ub974: " + genres.join(" \u00b7 "));
        const stats = [];
        if (s.ratingCount) stats.push("\ud3c9\uc810 " + Number(s.ratingAvg).toFixed(2) + " (" + s.ratingCount + "\uba85)");
        if (s.bookmarkCount !== undefined && s.bookmarkCount !== null) stats.push("\ubd81\ub9c8\ud06c " + s.bookmarkCount);
        if (s.viewCount !== undefined && s.viewCount !== null) stats.push("\uc870\ud68c " + s.viewCount);
        if (stats.length) lines.push(stats.join(" \u00b7 "));
        if (s.episodeCount !== undefined && s.episodeCount !== null) lines.push("\ud654\uc218: " + s.episodeCount + "\ud654");
        lines.push("\uc0c1\ud0dc: " + (s.isCompleted ? "\uc644\uacb0" : "\uc5f0\uc7ac\uc911") + (s.isUp ? " \u00b7 UP" : "") + (s.isUntranslated ? " \u00b7 \ubbf8\ubc88\uc5ed" : ""));
        const lu = parseDateMs(s.lastUpdatedAt);
        if (lu > 0) lines.push("\ucd5c\uadfc \uc5c5\ub370\uc774\ud2b8: " + formatKst(lu) + " (KST)");
        if (s.isMerged) lines.push("\ub2e4\ub978 \uc791\ud488\uc73c\ub85c \ud569\uccd0\uc9c4 \uc791\ud488\uc785\ub2c8\ub2e4.");
        if (s.isHidden) lines.push("\ube44\uacf5\uac1c \uc791\ud488\uc785\ub2c8\ub2e4.");

        return {
            name: title,
            link: seriesLink(s.slug),
            imageUrl: s.coverUrl ? absUrl(String(s.coverUrl), origin + "/") : "",
            description: lines.join("\n"),
            author: "",
            artist: "",
            genre: genres,
            status: s.isCompleted ? 1 : 0,
            chapters: chapters
        };
    }

    // ---- \ud654 \uc0ac\uc9c4 ---------------------------------------------------------------

    async getPageList(url) {
        const info = linkInfo(url);
        if (!info.slug || !info.code) throw new Error("\uc798\ubabb\ub41c \ud654 \uc8fc\uc18c\uc785\ub2c8\ub2e4.");
        const path = "/" + encodeURIComponent(info.slug) + "/" + encodeURIComponent(info.code);
        const r = await this.fetchPage(path, { inertia: true, notFoundMessage: "\ud654\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4. \uc0ad\uc81c\ub418\uc5c8\uac70\ub098 \uc8fc\uc18c\uac00 \ubc14\ub010 \ud654\uc785\ub2c8\ub2e4." });
        const p = (r.page && r.page.props) || {};
        const imgs = Array.isArray(p.images) ? p.images : [];
        const headers = { "User-Agent": UA, "Referer": r.origin + path, "Accept": IMAGE_ACCEPT };
        const pages = [];
        for (const im of imgs) {
            if (!im || !im.url) continue;
            const u = absUrl(String(im.url), r.origin + "/");
            if (!/^https?:\/\//i.test(u)) continue;
            pages.push({ url: u, headers: headers });
        }
        sortImagePages(pages);
        if (!pages.length) throw new Error("\uc774 \ud654\uc5d0\uc11c \uc774\ubbf8\uc9c0\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc7a0\uc2dc \ub4a4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.");
        return pages;
    }
}
