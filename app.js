const API = {
  met: {
    label: "The Met",
    searchUrl: "https://collectionapi.metmuseum.org/public/collection/v1/search",
    objectUrl: "https://collectionapi.metmuseum.org/public/collection/v1/objects/",
  },
  aic: {
    label: "Art Institute of Chicago",
    searchUrl: "https://api.artic.edu/api/v1/artworks/search",
    iiif: "https://www.artic.edu/iiif/2",
  },
  cma: {
    label: "Cleveland Museum of Art",
    searchUrl: "https://openaccess-api.clevelandart.org/api/artworks/",
  },
};

const REGION_CATALOG = [
  { id: "germany", label: "德意志地区", color: "#9f2f2d", aliases: ["german", "germany", "nuremberg", "augsburg", "berlin", "munich", "saxon", "frankfurt"] },
  { id: "netherlands", label: "低地国家", color: "#2f6f61", aliases: ["dutch", "holland", "netherlands", "flemish", "belgium", "antwerp", "leiden", "amsterdam", "haarlem"] },
  { id: "italy", label: "意大利", color: "#b07a2b", aliases: ["italy", "italian", "venice", "venetian", "florence", "mantua", "rome", "bologna", "parma"] },
  { id: "france", label: "法国", color: "#315f85", aliases: ["france", "french", "paris", "nancy", "lorraine", "lyon"] },
  { id: "spain", label: "西班牙", color: "#6e4d8b", aliases: ["spain", "spanish", "madrid", "valencia"] },
  { id: "britain", label: "英国", color: "#7f5b33", aliases: ["england", "britain", "british", "london", "scotland", "glasgow", "united kingdom"] },
  { id: "switzerland", label: "瑞士", color: "#5d7f8c", aliases: ["switzerland", "swiss", "basel", "zurich"] },
  { id: "nordic", label: "北欧", color: "#48758f", aliases: ["norway", "sweden", "finland", "danish", "copenhagen", "oslo", "stockholm", "helsinki"] },
  { id: "usa", label: "美国相关", color: "#8c6f2a", aliases: ["united states", "american", "new york", "philadelphia"] },
];

const PRINT_TERMS = [
  "print",
  "prints",
  "engraving",
  "engraved",
  "etching",
  "woodcut",
  "woodblock",
  "drypoint",
  "aquatint",
  "mezzotint",
  "lithograph",
  "burin",
  "intaglio",
  "chiaroscuro",
  "stipple",
];

const NON_PRINT_OBJECT_TERMS = ["textile", "fabric", "cotton", "silk", "ceramic", "glass", "furniture", "costume", "photograph", "poster"];
const QUICK_ARTISTS = ["Master E.S.", "Durer", "Mantegna", "Jacques Callot", "Rembrandt", "Goya", "Hogarth", "Piranesi", "Whistler"];
const CACHE_TTL = 12 * 60 * 60 * 1000;
const REQUEST_TIMEOUT = 7000;
const MAP_WIDTH = 720;
const MAP_HEIGHT = 420;
const NETWORK_WIDTH = 1440;
const NETWORK_HEIGHT = 560;

const ARTIST_ZH = {
  "Master E.S.": "E.S.大师",
  "Martin Schongauer": "马丁·雄高尔",
  "Israhel van Meckenem": "伊斯拉赫尔·范·梅克南",
  "Michael Wolgemut": "米夏埃尔·沃尔格穆特",
  "Albrecht Durer": "阿尔布雷希特·丢勒",
  "Hans Baldung": "汉斯·巴尔东",
  "Hans Burgkmair": "汉斯·布格迈尔",
  "Lucas Cranach the Elder": "老卢卡斯·克拉纳赫",
  "Albrecht Altdorfer": "阿尔布雷希特·阿尔特多费尔",
  "Sebald Beham": "塞巴尔德·贝哈姆",
  "Barthel Beham": "巴特尔·贝哈姆",
  "Georg Pencz": "格奥尔格·彭茨",
  "Heinrich Aldegrever": "海因里希·阿尔德格雷弗",
  "Virgil Solis": "维吉尔·索利斯",
  "Jost Amman": "约斯特·阿曼",
  "Hendrick Goltzius": "亨德里克·霍尔齐乌斯",
  "Jacob Matham": "雅各布·马塔姆",
  "Jan Saenredam": "扬·萨恩雷丹",
  "Dirck Volckertsz Coornhert": "迪尔克·科恩赫特",
  "Lucas van Leyden": "卢卡斯·范·莱顿",
  "Cornelis Cort": "科内利斯·科尔特",
  "Pieter Bruegel the Elder": "老彼得·勃鲁盖尔",
  "Hieronymus Cock": "希罗尼穆斯·科克",
  "Pieter van der Heyden": "彼得·范德海登",
  "Jan Sadeler I": "扬·萨德勒一世",
  "Aegidius Sadeler II": "埃吉迪乌斯·萨德勒二世",
  "Boetius Adams Bolswert": "博伊修斯·博尔斯韦特",
  "Schelte Adams Bolswert": "斯海尔特·博尔斯韦特",
  "Anthony van Dyck": "安东尼·凡·戴克",
  "Rembrandt van Rijn": "伦勃朗·范·莱因",
  "Jan Lievens": "扬·利文斯",
  "Hercules Seghers": "赫拉克勒斯·塞赫斯",
  "Ferdinand Bol": "费迪南德·博尔",
  "Govert Flinck": "霍弗特·弗林克",
  "Adriaen van Ostade": "阿德里安·范·奥斯塔德",
  "Jacob van Ruisdael": "雅各布·范·勒伊斯达尔",
  "Karel Dujardin": "卡雷尔·杜雅尔丹",
  "Nicolaes Berchem": "尼古拉斯·贝赫姆",
  "Anthonie Waterloo": "安东尼·瓦特洛",
  "Romeyn de Hooghe": "罗梅因·德霍赫",
  "Andrea Mantegna": "安德烈亚·曼特尼亚",
  "Antonio Pollaiuolo": "安东尼奥·波拉约洛",
  "Baccio Baldini": "巴乔·巴尔迪尼",
  "Nicoletto da Modena": "尼科莱托·达·摩德纳",
  "Marcantonio Raimondi": "马尔坎托尼奥·雷蒙迪",
  "Agostino Veneziano": "阿戈斯蒂诺·威尼斯亚诺",
  "Marco Dente": "马尔科·登特",
  "Giulio Bonasone": "朱利奥·博纳索内",
  "Enea Vico": "埃内亚·维科",
  "Giorgio Ghisi": "乔治奥·吉西",
  "Battista Franco": "巴蒂斯塔·弗兰科",
  "Giovanni Battista Fontana": "乔瓦尼·巴蒂斯塔·丰塔纳",
  "Federico Barocci": "费德里科·巴罗奇",
  "Annibale Carracci": "安尼巴莱·卡拉奇",
  "Agostino Carracci": "阿戈斯蒂诺·卡拉奇",
  "Guido Reni": "圭多·雷尼",
  "Stefano della Bella": "斯特凡诺·德拉贝拉",
  "Salvator Rosa": "萨尔瓦托·罗萨",
  "Giovanni Benedetto Castiglione": "乔瓦尼·贝内代托·卡斯蒂廖内",
  "Giovanni Battista Tiepolo": "乔瓦尼·巴蒂斯塔·提埃波罗",
  "Giovanni Domenico Tiepolo": "乔瓦尼·多梅尼科·提埃波罗",
  "Canaletto": "卡纳莱托",
  "Giovanni Battista Piranesi": "乔瓦尼·巴蒂斯塔·皮拉内西",
  "Francesco Piranesi": "弗朗切斯科·皮拉内西",
  "Giuseppe Vasi": "朱塞佩·瓦西",
  "Parmigianino": "帕尔米贾尼诺",
  "Jacques Callot": "雅克·卡洛",
  "Abraham Bosse": "亚伯拉罕·博斯",
  "Claude Mellan": "克洛德·梅兰",
  "Robert Nanteuil": "罗贝尔·南特伊",
  "Gerard Audran": "热拉尔·奥德朗",
  "Sebastien Leclerc": "塞巴斯蒂安·勒克莱尔",
  "Charles Meryon": "夏尔·梅里翁",
  "Felix Bracquemond": "费利克斯·布拉克蒙",
  "Edouard Manet": "爱德华·马奈",
  "Edgar Degas": "埃德加·德加",
  "Camille Pissarro": "卡米耶·毕沙罗",
  "Mary Cassatt": "玛丽·卡萨特",
  "Henri de Toulouse-Lautrec": "亨利·德·图卢兹-劳特累克",
  "Odilon Redon": "奥迪隆·雷东",
  "Rodolphe Bresdin": "鲁道夫·布雷丹",
  "Felicien Rops": "费利西安·罗普斯",
  "Honore Daumier": "奥诺雷·杜米埃",
  "Paul Gauguin": "保罗·高更",
  "Emile Bernard": "埃米尔·贝尔纳",
  "Francisco Goya": "弗朗西斯科·戈雅",
  "Jusepe de Ribera": "胡塞佩·德·里贝拉",
  "Mariano Fortuny": "马里亚诺·福尔图尼",
  "William Hogarth": "威廉·霍加斯",
  "Thomas Rowlandson": "托马斯·罗兰森",
  "James Gillray": "詹姆斯·吉尔雷",
  "George Cruikshank": "乔治·克鲁克香克",
  "William Blake": "威廉·布莱克",
  "James Basire": "詹姆斯·巴西尔",
  "John Martin": "约翰·马丁",
  "Samuel Palmer": "塞缪尔·帕尔默",
  "Francis Seymour Haden": "弗朗西斯·西摩·哈登",
  "James McNeill Whistler": "詹姆斯·惠斯勒",
  "David Young Cameron": "戴维·杨·卡梅伦",
  "Joseph Mallord William Turner": "约瑟夫·马洛德·威廉·透纳",
  "William Woollett": "威廉·伍利特",
  "John Sell Cotman": "约翰·塞尔·科特曼",
  "Urs Graf": "乌尔斯·格拉夫",
  "Hans Holbein the Younger": "小汉斯·霍尔拜因",
  "Matthaus Merian": "马特乌斯·梅里安",
  "Theodor de Bry": "西奥多·德布里",
  "Wenceslaus Hollar": "温塞斯劳斯·霍拉尔",
  "Daniel Chodowiecki": "丹尼尔·霍多维茨基",
  "Max Klinger": "马克斯·克林格",
  "Adolph Menzel": "阿道夫·门采尔",
  "Ludwig Richter": "路德维希·里希特",
  "Moritz von Schwind": "莫里茨·冯·施温德",
  "Franz von Stuck": "弗朗茨·冯·施图克",
  "Alfred Rethel": "阿尔弗雷德·雷特尔",
  "Alois Senefelder": "阿洛伊斯·塞内费尔德",
  "Johann Elias Ridinger": "约翰·埃利亚斯·里丁格",
  "Georg Philipp Rugendas": "格奥尔格·菲利普·鲁根达斯",
  "Maria Sibylla Merian": "玛丽亚·西比拉·梅里安",
  "Anna Maria van Schurman": "安娜·玛丽亚·范·舒尔曼",
  "Elisabetta Sirani": "伊丽莎白塔·西拉尼",
  "Diana Scultori": "黛安娜·斯库尔托里",
  "Claudine Bouzonnet-Stella": "克洛迪娜·布佐内-斯特拉",
  "Angelica Kauffman": "安杰莉卡·考夫曼",
  "Kathe Kollwitz": "凯绥·珂勒惠支",
  "Edvard Munch": "爱德华·蒙克",
  "Anders Zorn": "安德斯·佐恩",
  "Helene Schjerfbeck": "海伦娜·谢尔夫贝克",
  "Muirhead Bone": "缪尔黑德·博恩",
  "Joseph Pennell": "约瑟夫·彭内尔",
  "Childe Hassam": "蔡尔德·哈萨姆",
  "Winslow Homer": "温斯洛·霍默",
  "Thomas Moran": "托马斯·莫兰"
};

const ARTISTS = (window.PRINTMAKER_DATA || []).map((row, index) => ({
  id: `artist-${index}`,
  name: row[0],
  years: row[1],
  regionId: row[2],
  city: row[3],
  country: row[4],
  x: row[5],
  y: row[6],
  school: row[7],
  influencedBy: row[8] ? row[8].split(";").filter(Boolean) : [],
  query: row[9] || `${row[0]} print`,
  avatar: `./assets/avatars/avatar-${index}.svg`,
  zh: ARTIST_ZH[row[0]] || "中文名待补",
}));

const state = {
  allItems: [],
  filteredItems: [],
  compareIds: new Set(),
  activeRegion: "",
  loading: false,
  viewer: null,
  sourceStatus: {},
  network: {
    scale: 1,
    x: 0,
    y: 0,
    dragging: false,
    moved: false,
    suppressClick: false,
    lastClientX: 0,
    lastClientY: 0,
  },
  mapView: {
    scale: 1,
    x: 0,
    y: 0,
    dragging: false,
    moved: false,
    suppressClick: false,
    lastClientX: 0,
    lastClientY: 0,
  },
  quiz: {
    questions: [],
    index: 0,
    score: 0,
    answered: false,
    current: null,
  },
};

const el = {};

document.addEventListener("DOMContentLoaded", () => {
  bindElements();
  populateFilters();
  renderArtistMap();
  renderNetwork();
  bindEvents();
  searchMuseums();
  refreshIcons();
});

function bindElements() {
  Object.assign(el, {
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    regionFilter: document.getElementById("regionFilter"),
    artistFilter: document.getElementById("artistFilter"),
    themeFilter: document.getElementById("themeFilter"),
    maxYearFilter: document.getElementById("maxYearFilter"),
    printsOnlyFilter: document.getElementById("printsOnlyFilter"),
    sourceFilters: [...document.querySelectorAll(".source-filter")],
    resetFilters: document.getElementById("resetFilters"),
    quickArtists: document.getElementById("quickArtists"),
    atlasTabs: [...document.querySelectorAll(".atlas-tab-btn")],
    atlasTabpages: [...document.querySelectorAll(".atlas-tabpage")],
    artistMap: document.getElementById("artistMap"),
    mapZoomOut: document.getElementById("mapZoomOut"),
    mapZoomReset: document.getElementById("mapZoomReset"),
    mapZoomIn: document.getElementById("mapZoomIn"),
    networkGraph: document.getElementById("networkGraph"),
    networkZoomOut: document.getElementById("networkZoomOut"),
    networkZoomReset: document.getElementById("networkZoomReset"),
    networkZoomIn: document.getElementById("networkZoomIn"),
    artistRoster: document.getElementById("artistRoster"),
    artistCount: document.getElementById("artistCount"),
    mapStatus: document.getElementById("mapStatus"),
    sourceStatus: document.getElementById("sourceStatus"),
    resultsGrid: document.getElementById("resultsGrid"),
    loadingState: document.getElementById("loadingState"),
    emptyState: document.getElementById("emptyState"),
    resultTitle: document.getElementById("resultTitle"),
    compareCount: document.getElementById("compareCount"),
    openCompare: document.getElementById("openCompare"),
    openQuiz: document.getElementById("openQuiz"),
    compareDialog: document.getElementById("compareDialog"),
    compareGrid: document.getElementById("compareGrid"),
    closeCompare: document.getElementById("closeCompare"),
    zoomDialog: document.getElementById("zoomDialog"),
    closeZoom: document.getElementById("closeZoom"),
    zoomTitle: document.getElementById("zoomTitle"),
    zoomMeta: document.getElementById("zoomMeta"),
    zoomViewer: document.getElementById("zoomViewer"),
    quizDialog: document.getElementById("quizDialog"),
    closeQuiz: document.getElementById("closeQuiz"),
    quizProgress: document.getElementById("quizProgress"),
    quizScore: document.getElementById("quizScore"),
    quizImage: document.getElementById("quizImage"),
    quizType: document.getElementById("quizType"),
    quizQuestion: document.getElementById("quizQuestion"),
    quizWorkMeta: document.getElementById("quizWorkMeta"),
    quizOptions: document.getElementById("quizOptions"),
    quizFeedback: document.getElementById("quizFeedback"),
    restartQuiz: document.getElementById("restartQuiz"),
    nextQuiz: document.getElementById("nextQuiz"),
    artistDialog: document.getElementById("artistDialog"),
    closeArtistDialog: document.getElementById("closeArtistDialog"),
    artistDialogTitle: document.getElementById("artistDialogTitle"),
    artistDetailAvatar: document.getElementById("artistDetailAvatar"),
    artistDetailMeta: document.getElementById("artistDetailMeta"),
    artistDetailBio: document.getElementById("artistDetailBio"),
    artistWorks: document.getElementById("artistWorks"),
    searchArtistWorks: document.getElementById("searchArtistWorks"),
    artistTooltip: document.getElementById("artistTooltip"),
  });
}

function populateFilters() {
  REGION_CATALOG.forEach((region) => {
    const option = document.createElement("option");
    option.value = region.id;
    option.textContent = region.label;
    el.regionFilter.appendChild(option);
  });

  QUICK_ARTISTS.forEach((artist) => {
    const button = document.createElement("button");
    button.className = "quick-btn";
    button.type = "button";
    button.textContent = artist;
    button.addEventListener("click", () => runArtistSearch(artist));
    el.quickArtists.appendChild(button);
  });

  el.artistCount.textContent = `${ARTISTS.length} 位`;
}

function bindEvents() {
  el.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchMuseums();
  });

  [el.regionFilter, el.artistFilter, el.themeFilter, el.maxYearFilter, el.printsOnlyFilter].forEach((control) => {
    control.addEventListener("input", applyFilters);
  });

  el.sourceFilters.forEach((box) => {
    box.addEventListener("input", () => {
      searchMuseums();
    });
  });

  el.resetFilters.addEventListener("click", () => {
    state.activeRegion = "";
    el.regionFilter.value = "";
    el.artistFilter.value = "";
    el.themeFilter.value = "";
    el.maxYearFilter.value = "1900";
    el.printsOnlyFilter.checked = true;
    el.sourceFilters.forEach((box) => {
      box.checked = box.value === "cma";
    });
    applyFilters();
  });

  el.openCompare.addEventListener("click", openCompare);
  el.openQuiz.addEventListener("click", openQuiz);
  el.closeCompare.addEventListener("click", () => el.compareDialog.close());
  el.closeQuiz.addEventListener("click", () => el.quizDialog.close());
  el.closeArtistDialog.addEventListener("click", () => el.artistDialog.close());
  el.restartQuiz.addEventListener("click", startQuiz);
  el.nextQuiz.addEventListener("click", nextQuizQuestion);
  el.closeZoom.addEventListener("click", () => el.zoomDialog.close());
  el.zoomDialog.addEventListener("close", destroyViewer);
  el.atlasTabs.forEach((tab) => tab.addEventListener("click", () => switchAtlasTab(tab.dataset.atlasTab)));
  el.mapZoomOut.addEventListener("click", () => zoomMap(0.82));
  el.mapZoomIn.addEventListener("click", () => zoomMap(1.22));
  el.mapZoomReset.addEventListener("click", resetMapView);
  el.networkZoomOut.addEventListener("click", () => zoomNetwork(0.82));
  el.networkZoomIn.addEventListener("click", () => zoomNetwork(1.22));
  el.networkZoomReset.addEventListener("click", resetNetworkView);
}

function runArtistSearch(query) {
  el.searchInput.value = query;
  el.artistFilter.value = "";
  searchMuseums();
}

async function searchMuseums() {
  const query = normalizeSearch(el.searchInput.value);
  const selectedSources = el.sourceFilters.filter((box) => box.checked).map((box) => box.value);
  state.allItems = [];
  state.sourceStatus = Object.fromEntries(selectedSources.map((source) => [source, "loading"]));
  setLoading(true);
  renderSourceStatus();
  applyFilters();

  if (!selectedSources.length) {
    setLoading(false);
    return;
  }

  await Promise.allSettled(
    selectedSources.map(async (source) => {
      try {
        const items = await getCachedSource(source, query);
        state.allItems = dedupeItems([...state.allItems, ...items])
          .filter((item) => item.imageSmall || item.imageLarge || item.fallbackImage)
          .sort((a, b) => (a.yearStart || 9999) - (b.yearStart || 9999));
        state.sourceStatus[source] = "done";
      } catch (error) {
        state.sourceStatus[source] = "fail";
        console.warn(error);
      }
      renderSourceStatus();
      applyFilters();
    }),
  );

  setLoading(false);
  applyFilters();
}

async function getCachedSource(source, query) {
  const key = `print-site-cache:${source}:${query.toLowerCase()}`;
  try {
    const cached = JSON.parse(localStorage.getItem(key) || "null");
    if (cached && Date.now() - cached.time < CACHE_TTL) return cached.items;
  } catch {
    localStorage.removeItem(key);
  }

  const fetcher = { met: fetchMet, aic: fetchAic, cma: fetchCma }[source];
  const items = await fetcher(query);
  localStorage.setItem(key, JSON.stringify({ time: Date.now(), items }));
  return items;
}

function normalizeSearch(value) {
  const term = value.trim() || "Rembrandt";
  return /\b(print|prints|etching|engraving|woodcut|drypoint|aquatint|lithograph)\b/i.test(term) ? term : `${term} print`;
}

async function fetchMet(query) {
  const url = new URL(API.met.searchUrl);
  url.searchParams.set("departmentId", "9");
  url.searchParams.set("hasImages", "true");
  url.searchParams.set("q", query);
  const search = await fetchJson(url);
  const ids = (search.objectIDs || []).slice(0, 8);
  const objects = await Promise.allSettled(ids.map((id) => fetchJson(`${API.met.objectUrl}${id}`)));
  return objects
    .map((item) => (item.status === "fulfilled" ? item.value : null))
    .filter(Boolean)
    .map(normalizeMet)
    .filter(Boolean);
}

async function fetchAic(query) {
  const url = new URL(API.aic.searchUrl);
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "24");
  url.searchParams.set(
    "fields",
    [
      "id",
      "title",
      "artist_display",
      "date_display",
      "date_start",
      "date_end",
      "place_of_origin",
      "thumbnail",
      "image_id",
      "medium_display",
      "classification_title",
      "subject_titles",
      "style_titles",
      "term_titles",
      "is_public_domain",
      "dimensions",
      "credit_line",
    ].join(","),
  );
  const json = await fetchJson(url);
  return (json.data || []).map(normalizeAic).filter(Boolean);
}

async function fetchCma(query) {
  const url = new URL(API.cma.searchUrl);
  url.searchParams.set("q", query);
  url.searchParams.set("type", "Print");
  url.searchParams.set("has_image", "1");
  url.searchParams.set("limit", "24");
  const json = await fetchJson(url);
  return (json.data || []).map(normalizeCma).filter(Boolean);
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

function normalizeMet(item) {
  const text = [item.objectName, item.classification, item.medium, item.department, item.title].join(" ");
  if (!item.primaryImageSmall || !isBefore1900(item.objectBeginDate, item.objectEndDate)) return null;
  const region = inferRegion([item.country, item.culture, item.artistNationality, item.region, item.city].join(" "));
  return {
    id: `met:${item.objectID}`,
    source: "met",
    sourceLabel: API.met.label,
    title: item.title || "Untitled",
    artist: item.artistDisplayName || "Unknown artist",
    dateLabel: item.objectDate || formatYearRange(item.objectBeginDate, item.objectEndDate),
    yearStart: toYear(item.objectBeginDate),
    yearEnd: toYear(item.objectEndDate),
    medium: item.medium || item.objectName || "",
    classification: item.classification || item.objectName || "",
    themes: (item.tags || []).map((tag) => tag.term).filter(Boolean),
    regionId: region.id,
    regionLabel: region.label,
    country: item.country || item.artistNationality || item.culture || "",
    dimensions: item.dimensions || "",
    credit: item.creditLine || "",
    imageSmall: item.primaryImageSmall,
    imageLarge: item.primaryImage || item.primaryImageSmall,
    objectUrl: item.objectURL,
    isPrint: isPrintLike(text),
  };
}

function normalizeAic(item) {
  if (!item.image_id || item.is_public_domain === false || !isBefore1900(item.date_start, item.date_end)) return null;
  const text = [item.classification_title, item.medium_display, item.term_titles?.join(" ")].join(" ");
  const region = inferRegion(`${item.place_of_origin || ""} ${item.artist_display || ""}`);
  const imageBase = `${API.aic.iiif}/${item.image_id}`;
  const lqip = item.thumbnail?.lqip || "";
  return {
    id: `aic:${item.id}`,
    source: "aic",
    sourceLabel: API.aic.label,
    title: item.title || "Untitled",
    artist: cleanArtist(item.artist_display),
    dateLabel: item.date_display || formatYearRange(item.date_start, item.date_end),
    yearStart: toYear(item.date_start),
    yearEnd: toYear(item.date_end),
    medium: item.medium_display || "",
    classification: item.classification_title || "",
    themes: [...(item.subject_titles || []), ...(item.style_titles || []), ...(item.term_titles || [])].filter(Boolean),
    regionId: region.id,
    regionLabel: region.label,
    country: item.place_of_origin || "",
    dimensions: item.dimensions || "",
    credit: item.credit_line || "",
    imageSmall: lqip || `${imageBase}/full/400,/0/default.jpg`,
    imageLarge: `${imageBase}/full/1400,/0/default.jpg`,
    fallbackImage: lqip,
    iiifInfo: `${imageBase}/info.json`,
    objectUrl: `https://www.artic.edu/artworks/${item.id}`,
    isPrint: isPrintLike(text),
  };
}

function normalizeCma(item) {
  if (!item.images?.web?.url || !isBefore1900(item.creation_date_earliest, item.creation_date_latest)) return null;
  const artist = item.creators?.map((creator) => creator.description || creator.name_in_original_language).filter(Boolean).join("; ");
  const region = inferRegion([artist, item.culture?.join(" "), item.tombstone].join(" "));
  return {
    id: `cma:${item.id}`,
    source: "cma",
    sourceLabel: API.cma.label,
    title: item.title || "Untitled",
    artist: artist || "Unknown artist",
    dateLabel: item.creation_date || item.date_text || formatYearRange(item.creation_date_earliest, item.creation_date_latest),
    yearStart: toYear(item.creation_date_earliest),
    yearEnd: toYear(item.creation_date_latest),
    medium: item.technique || item.collection || "",
    classification: item.type || item.department || "",
    themes: [item.collection, item.department, ...(item.culture || [])].filter(Boolean),
    regionId: region.id,
    regionLabel: region.label,
    country: item.culture?.join(", ") || "",
    dimensions: item.measurements || "",
    credit: item.creditline || "",
    imageSmall: item.images.web.url,
    imageLarge: item.images.print?.url || item.images.web.url,
    objectUrl: item.url,
    isPrint: true,
  };
}

function applyFilters() {
  const maxYear = Number(el.maxYearFilter.value || 1900);
  const artistNeedle = el.artistFilter.value.trim().toLowerCase();
  const themeNeedle = el.themeFilter.value.trim().toLowerCase();
  const selectedRegion = el.regionFilter.value || state.activeRegion;
  state.activeRegion = selectedRegion;
  el.regionFilter.value = selectedRegion;

  state.filteredItems = state.allItems.filter((item) => {
    if (selectedRegion && item.regionId !== selectedRegion) return false;
    if (el.printsOnlyFilter.checked && !item.isPrint) return false;
    if ((item.yearStart || item.yearEnd || 9999) > maxYear) return false;
    if (artistNeedle && !item.artist.toLowerCase().includes(artistNeedle)) return false;
    if (themeNeedle && !searchBlob(item).includes(themeNeedle)) return false;
    return true;
  });

  renderResults();
  renderArtistMap();
  updateCompareCount();
}

function renderSourceStatus() {
  const entries = Object.entries(state.sourceStatus);
  el.sourceStatus.innerHTML = entries
    .map(([source, status]) => `<span class="source-chip ${status}">${API[source].label}: ${statusLabel(status)}</span>`)
    .join("");
}

function statusLabel(status) {
  return { loading: "加载中", done: "完成", fail: "失败" }[status] || status;
}

function renderResults() {
  el.resultsGrid.innerHTML = "";
  el.resultTitle.textContent = `${state.filteredItems.length} 件版画`;
  const isLoadingOnly = state.loading && !state.allItems.length;
  el.loadingState.hidden = !isLoadingOnly;
  el.emptyState.hidden = isLoadingOnly || state.filteredItems.length > 0;
  el.resultsGrid.hidden = isLoadingOnly || state.filteredItems.length === 0;

  const fragment = document.createDocumentFragment();
  state.filteredItems.forEach((item) => fragment.appendChild(createCard(item)));
  el.resultsGrid.appendChild(fragment);
  refreshIcons();
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "print-card";
  card.innerHTML = `
    <div class="thumb-wrap">
      <img src="${escapeAttr(item.imageSmall || item.fallbackImage || "")}" alt="${escapeAttr(item.title)}" loading="lazy">
      <div class="image-fallback" hidden>图片暂不可用，请打开馆藏原始记录查看。</div>
    </div>
    <div class="card-body">
      <div class="tag-row">
        <span class="source-pill ${item.source}">${escapeHtml(item.sourceLabel)}</span>
        <span class="year-pill">${escapeHtml(item.dateLabel || "Unknown date")}</span>
      </div>
      <h3 class="card-title">${escapeHtml(item.title)}</h3>
      <p class="meta-line">${escapeHtml(item.artist)}</p>
      <p class="meta-line">${escapeHtml(item.regionLabel)} · ${escapeHtml(item.medium || item.classification || "未标明技法")}</p>
      <div class="card-actions">
        <button class="text-btn zoom-action" type="button"><i data-lucide="scan-search"></i><span>细节放大</span></button>
        <button class="text-btn compare-action ${state.compareIds.has(item.id) ? "active" : ""}" type="button">
          <i data-lucide="copy-plus"></i><span>${state.compareIds.has(item.id) ? "已加入" : "比较"}</span>
        </button>
      </div>
      <a class="meta-line" href="${escapeAttr(item.objectUrl)}" target="_blank" rel="noreferrer">馆藏原始记录</a>
    </div>
  `;
  const image = card.querySelector("img");
  const fallback = card.querySelector(".image-fallback");
  image.addEventListener("error", () => {
    if (item.fallbackImage && image.src !== item.fallbackImage) {
      image.src = item.fallbackImage;
      return;
    }
    image.hidden = true;
    fallback.hidden = false;
  });
  card.querySelector(".zoom-action").addEventListener("click", () => openZoom(item));
  card.querySelector(".compare-action").addEventListener("click", () => toggleCompare(item.id));
  return card;
}

function renderArtistMap() {
  const regionCounts = countBy(ARTISTS, "regionId");
  const active = REGION_CATALOG.find((region) => region.id === state.activeRegion);
  el.mapStatus.textContent = active ? active.label : "全部地域";

  const regionBubbles = REGION_CATALOG.map((region) => {
    const members = ARTISTS.filter((artist) => artist.regionId === region.id);
    if (!members.length) return "";
    const cx = average(members.map((artist) => artist.x));
    const cy = average(members.map((artist) => artist.y));
    const r = Math.min(34, 13 + regionCounts[region.id] * 0.45);
    const opacity = !state.activeRegion || state.activeRegion === region.id ? 0.72 : 0.22;
    return `<g data-region="${region.id}" class="region-hit">
      <circle class="region-bubble" cx="${cx}" cy="${cy}" r="${r}" fill="${region.color}" opacity="${opacity}"></circle>
      <text class="map-label" x="${cx}" y="${cy + 4}" text-anchor="middle">${regionCounts[region.id]}</text>
      <title>${region.label}: ${regionCounts[region.id]} 位版画家</title>
    </g>`;
  }).join("");

  const dots = ARTISTS.map((artist) => {
    const region = getRegion(artist.regionId);
    const visible = !state.activeRegion || state.activeRegion === artist.regionId;
    return `<circle class="artist-dot" data-artist="${artist.id}" cx="${artist.x}" cy="${artist.y}" r="${visible ? 4.2 : 2.2}" fill="${region.color}" opacity="${visible ? 0.92 : 0.24}">
      <title>${escapeHtml(artist.name)} · ${artist.city}</title>
    </circle>`;
  }).join("");

  el.artistMap.innerHTML = `
    <svg viewBox="0 0 720 420" role="img" aria-label="欧洲版画家归属地地图">
      <g id="mapViewport">
      ${vintageEuropeMapLayer()}
      ${regionBubbles}
      ${dots}
      <text class="map-label" x="300" y="28">点击地域气泡筛选；点击小点检索版画家代表作</text>
      </g>
    </svg>
  `;

  el.artistMap.querySelectorAll(".region-hit").forEach((node) => {
    node.addEventListener("click", () => {
      if (state.mapView.suppressClick) return;
      const regionId = node.dataset.region;
      state.activeRegion = state.activeRegion === regionId ? "" : regionId;
      el.regionFilter.value = state.activeRegion;
      applyFilters();
    });
  });
  el.artistMap.querySelectorAll(".artist-dot").forEach((node) => {
    node.addEventListener("click", () => {
      if (state.mapView.suppressClick) return;
      const artist = ARTISTS.find((item) => item.id === node.dataset.artist);
      if (artist) runArtistSearch(artist.query);
    });
  });
  bindMapPanZoom();
  updateMapTransform();
}

function vintageEuropeMapLayer() {
  return `
    <defs>
      <radialGradient id="inlinePaper" cx="50%" cy="45%" r="82%">
        <stop offset="0" stop-color="#f8edcf"></stop>
        <stop offset="0.72" stop-color="#e4c795"></stop>
        <stop offset="1" stop-color="#bf9356"></stop>
      </radialGradient>
      <pattern id="inlineGrid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M60 0H0V60" fill="none" stroke="#9c7441" stroke-width="0.6" opacity="0.22"></path>
        <path d="M0 0L60 60M60 0L0 60" fill="none" stroke="#9c7441" stroke-width="0.45" opacity="0.12"></path>
      </pattern>
    </defs>
    <rect width="720" height="420" fill="url(#inlinePaper)"></rect>
    <rect width="720" height="420" fill="url(#inlineGrid)"></rect>
    <rect x="16" y="16" width="688" height="388" rx="10" fill="none" stroke="#79562d" stroke-width="2" opacity=".55"></rect>
    <g opacity=".98">
      <path d="M154 120l30-42 56 18 38-18 68 26 44 34 78-12 86 28 42 48-24 48 38 74-76 34-76-38-56 36-78-42-54 20-62-38-38-62-58-42-42-58z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M350 190l60 26 34 50-8 76-42-20-26-64z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M190 246l62 10 44 50-44 58-62-36z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M192 90l50 26-14 52-58 12-36-42z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M118 86l36 12-18 34-42-10z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M504 52l54 10 44 34-28 52-64-18-28-42z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M578 52l32 14 22 28-28 24-28-24z" fill="#efe0b9" stroke="#5f4226" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>
      <path d="M142 128l44-54 54 18 40-18 74 26 38 30 76-10 90 28 48 52" fill="none" stroke="#a77b43" stroke-width="1.2" stroke-dasharray="4 5" opacity=".7"></path>
      <path d="M320 122c34 24 44 50 40 76-2 20 20 42 58 54" fill="none" stroke="#657f86" stroke-width="1.5" opacity=".62"></path>
      <path d="M390 132c-12 34-8 66 12 94 18 26 20 56 6 88" fill="none" stroke="#657f86" stroke-width="1.5" opacity=".62"></path>
      <path d="M280 150c24 28 28 56 14 84-10 22-2 42 24 70" fill="none" stroke="#657f86" stroke-width="1.5" opacity=".62"></path>
      <path d="M156 148C248 92 356 92 468 132" fill="none" stroke="#775530" stroke-width=".9" stroke-dasharray="5 6" opacity=".5"></path>
      <path d="M206 320C286 234 390 210 546 238" fill="none" stroke="#775530" stroke-width=".9" stroke-dasharray="5 6" opacity=".5"></path>
      <path d="M258 126C344 186 400 238 426 330" fill="none" stroke="#775530" stroke-width=".9" stroke-dasharray="5 6" opacity=".5"></path>
      <text class="map-label" x="340" y="174" font-size="16">GERMANIA</text>
      <text class="map-label" x="285" y="145" font-size="16">BELGICA</text>
      <text class="map-label" x="394" y="270" font-size="16">ITALIA</text>
      <text class="map-label" x="246" y="214" font-size="16">GALLIA</text>
      <text class="map-label" x="188" y="304" font-size="16">HISPANIA</text>
      <text class="map-label" x="146" y="148" font-size="16">BRITANNIA</text>
      <text class="map-label" x="502" y="98" font-size="16">SCANDIA</text>
      <text class="map-label" x="46" y="44" font-size="11">Europa Antiqua</text>
      <text class="map-label" x="440" y="390" font-size="11">Mare Internum</text>
    </g>
  `;
}

function switchAtlasTab(name) {
  el.atlasTabs.forEach((tab) => {
    const active = tab.dataset.atlasTab === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  el.atlasTabpages.forEach((page) => {
    const active = page.dataset.tabpage === name;
    page.classList.toggle("active", active);
    page.hidden = !active;
  });
  refreshIcons();
}

function bindMapPanZoom() {
  el.artistMap.onwheel = (event) => {
    event.preventDefault();
    zoomMap(event.deltaY > 0 ? 0.88 : 1.14);
  };

  el.artistMap.onpointerdown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    state.mapView.dragging = true;
    state.mapView.moved = false;
    state.mapView.lastClientX = event.clientX;
    state.mapView.lastClientY = event.clientY;
    el.artistMap.classList.add("is-panning");
    el.artistMap.setPointerCapture(event.pointerId);
  };

  el.artistMap.onpointermove = (event) => {
    if (!state.mapView.dragging) return;
    const rect = el.artistMap.getBoundingClientRect();
    const dx = (event.clientX - state.mapView.lastClientX) * (MAP_WIDTH / rect.width);
    const dy = (event.clientY - state.mapView.lastClientY) * (MAP_HEIGHT / rect.height);
    if (Math.abs(dx) + Math.abs(dy) > 0.8) state.mapView.moved = true;
    state.mapView.x += dx;
    state.mapView.y += dy;
    state.mapView.lastClientX = event.clientX;
    state.mapView.lastClientY = event.clientY;
    updateMapTransform();
  };

  el.artistMap.onpointerup = (event) => endMapDrag(event);
  el.artistMap.onpointercancel = (event) => endMapDrag(event);
}

function endMapDrag(event) {
  if (!state.mapView.dragging) return;
  state.mapView.dragging = false;
  el.artistMap.classList.remove("is-panning");
  try {
    el.artistMap.releasePointerCapture(event.pointerId);
  } catch {
    // Pointer capture may already be released by the browser.
  }
  if (state.mapView.moved) {
    state.mapView.suppressClick = true;
    setTimeout(() => {
      state.mapView.suppressClick = false;
    }, 120);
  }
}

function zoomMap(factor) {
  const oldScale = state.mapView.scale;
  const nextScale = clamp(oldScale * factor, 0.75, 4);
  const centerX = MAP_WIDTH / 2;
  const centerY = MAP_HEIGHT / 2;
  state.mapView.x = centerX - (centerX - state.mapView.x) * (nextScale / oldScale);
  state.mapView.y = centerY - (centerY - state.mapView.y) * (nextScale / oldScale);
  state.mapView.scale = nextScale;
  updateMapTransform();
}

function resetMapView() {
  state.mapView.scale = 1;
  state.mapView.x = 0;
  state.mapView.y = 0;
  updateMapTransform();
}

function updateMapTransform() {
  const viewport = el.artistMap.querySelector("#mapViewport");
  if (!viewport) return;
  viewport.setAttribute("transform", `matrix(${state.mapView.scale} 0 0 ${state.mapView.scale} ${state.mapView.x} ${state.mapView.y})`);
}

function renderNetwork() {
  const lanes = Object.fromEntries(REGION_CATALOG.map((region, index) => [region.id, 76 + index * 48]));
  const byName = new Map(ARTISTS.map((artist) => [artist.name, artist]));
  const minYear = 1420;
  const maxYear = 1900;
  const pointById = new Map();

  REGION_CATALOG.forEach((region) => {
    ARTISTS
      .filter((artist) => artist.regionId === region.id)
      .sort((a, b) => (toYear(a.years) || 1600) - (toYear(b.years) || 1600))
      .forEach((artist, index) => {
        const year = toYear(artist.years) || 1600;
        const x = 90 + ((year - minYear) / (maxYear - minYear)) * (NETWORK_WIDTH - 180);
        const y = (lanes[artist.regionId] || 480) + ((index % 5) - 2) * 9;
        pointById.set(artist.id, { x, y });
      });
  });

  const point = (artist) => pointById.get(artist.id) || { x: NETWORK_WIDTH / 2, y: NETWORK_HEIGHT / 2 };
  const links = ARTISTS.flatMap((artist) =>
    artist.influencedBy
      .map((name) => byName.get(name))
      .filter(Boolean)
      .map((source) => ({ source, target: artist })),
  );

  const linkSvg = links
    .map(({ source, target }) => {
      const a = point(source);
      const b = point(target);
      const mid = (a.x + b.x) / 2;
      return `<path class="network-line" d="M${a.x},${a.y} C${mid},${a.y} ${mid},${b.y} ${b.x},${b.y}"></path>`;
    })
    .join("");

  const nodeSvg = ARTISTS.map((artist) => {
    const p = point(artist);
    const region = getRegion(artist.regionId);
    const label = compactName(artist.name);
    return `<g data-artist="${artist.id}" class="network-hit">
      <rect class="network-name-node" x="${p.x - 42}" y="${p.y - 14}" width="84" height="28" rx="5" fill="${region.color}"></rect>
      <text class="network-name-latin" x="${p.x}" y="${p.y - 2}" text-anchor="middle">${escapeHtml(label)}</text>
      <text class="network-name-zh" x="${p.x}" y="${p.y + 10}" text-anchor="middle">${escapeHtml(shortZh(artist.zh))}</text>
      <title>${escapeHtml(displayArtistName(artist))} · ${artist.school}</title>
    </g>`;
  }).join("");

  const laneLabels = REGION_CATALOG.map((region) => `<text class="network-label" x="8" y="${(lanes[region.id] || 0) + 4}">${region.label}</text>`).join("");

  el.networkGraph.innerHTML = `
    <svg viewBox="0 0 ${NETWORK_WIDTH} ${NETWORK_HEIGHT}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="西方版画家关系网络">
      <g id="networkViewport">
        ${laneLabels}
        <line x1="90" y1="520" x2="1350" y2="520" stroke="#cbbda6" vector-effect="non-scaling-stroke"></line>
        <text class="network-label" x="90" y="545">1420</text>
        <text class="network-label" x="702" y="545">1660</text>
        <text class="network-label" x="1318" y="545">1900</text>
        ${linkSvg}
        ${nodeSvg}
      </g>
    </svg>
  `;

  el.artistRoster.innerHTML = ARTISTS.map((artist) => {
    const region = getRegion(artist.regionId);
    return `<button class="artist-card" type="button" data-artist="${artist.id}">
      <span class="avatar-frame" style="border-color:${region.color}">
        <img class="avatar-img" src="${artist.avatar}" alt="${escapeAttr(artist.name)}">
      </span>
      <span><strong>${escapeHtml(displayArtistName(artist))}</strong><span>${escapeHtml(artist.years)} · ${escapeHtml(region.label)}</span></span>
    </button>`;
  }).join("");

  [...el.networkGraph.querySelectorAll(".network-hit"), ...el.artistRoster.querySelectorAll(".artist-card")].forEach((node) => {
    node.addEventListener("click", () => {
      if (state.network.suppressClick) return;
      const artist = ARTISTS.find((item) => item.id === node.dataset.artist);
      if (artist) openArtistDetail(artist);
    });
    node.addEventListener("mouseenter", (event) => {
      const artist = ARTISTS.find((item) => item.id === node.dataset.artist);
      if (artist) showArtistTooltip(artist, event);
    });
    node.addEventListener("mousemove", moveArtistTooltip);
    node.addEventListener("mouseleave", hideArtistTooltip);
  });

  bindNetworkPanZoom();
  updateNetworkTransform();
}

function bindNetworkPanZoom() {
  el.networkGraph.onwheel = (event) => {
    event.preventDefault();
    zoomNetwork(event.deltaY > 0 ? 0.88 : 1.14);
  };

  el.networkGraph.onpointerdown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    state.network.dragging = true;
    state.network.moved = false;
    state.network.lastClientX = event.clientX;
    state.network.lastClientY = event.clientY;
    el.networkGraph.classList.add("is-panning");
    el.networkGraph.setPointerCapture(event.pointerId);
  };

  el.networkGraph.onpointermove = (event) => {
    if (!state.network.dragging) return;
    const rect = el.networkGraph.getBoundingClientRect();
    const dx = (event.clientX - state.network.lastClientX) * (NETWORK_WIDTH / rect.width);
    const dy = (event.clientY - state.network.lastClientY) * (NETWORK_HEIGHT / rect.height);
    if (Math.abs(dx) + Math.abs(dy) > 0.8) {
      state.network.moved = true;
    }
    state.network.x += dx;
    state.network.y += dy;
    state.network.lastClientX = event.clientX;
    state.network.lastClientY = event.clientY;
    updateNetworkTransform();
  };

  el.networkGraph.onpointerup = (event) => endNetworkDrag(event);
  el.networkGraph.onpointercancel = (event) => endNetworkDrag(event);
}

function endNetworkDrag(event) {
  if (!state.network.dragging) return;
  state.network.dragging = false;
  el.networkGraph.classList.remove("is-panning");
  try {
    el.networkGraph.releasePointerCapture(event.pointerId);
  } catch {
    // Pointer capture may already be released by the browser.
  }
  if (state.network.moved) {
    state.network.suppressClick = true;
    setTimeout(() => {
      state.network.suppressClick = false;
    }, 120);
  }
}

function zoomNetwork(factor) {
  const oldScale = state.network.scale;
  const nextScale = clamp(oldScale * factor, 0.75, 4);
  const centerX = NETWORK_WIDTH / 2;
  const centerY = NETWORK_HEIGHT / 2;
  state.network.x = centerX - (centerX - state.network.x) * (nextScale / oldScale);
  state.network.y = centerY - (centerY - state.network.y) * (nextScale / oldScale);
  state.network.scale = nextScale;
  updateNetworkTransform();
}

function resetNetworkView() {
  state.network.scale = 1;
  state.network.x = 0;
  state.network.y = 0;
  updateNetworkTransform();
}

function updateNetworkTransform() {
  const viewport = el.networkGraph.querySelector("#networkViewport");
  if (!viewport) return;
  viewport.setAttribute("transform", `matrix(${state.network.scale} 0 0 ${state.network.scale} ${state.network.x} ${state.network.y})`);
}

function openArtistDetail(artist) {
  const region = getRegion(artist.regionId);
  const works = representativeWorksForArtist(artist);
  el.artistDialogTitle.textContent = displayArtistName(artist);
  el.artistDetailAvatar.innerHTML = `
    <strong>${escapeHtml(compactName(artist.name))}</strong>
    <span>${escapeHtml(artist.zh)}</span>
  `;
  el.artistDetailMeta.textContent = `${artist.years} · ${region.label} · ${artist.city} · ${artist.school}`;
  el.artistDetailBio.textContent = artistBio(artist);
  el.artistWorks.innerHTML = works.length
    ? works.map((item) => `
      <article class="artist-work-card">
        <img src="${escapeAttr(item.imageSmall || item.fallbackImage || "")}" alt="${escapeAttr(item.title)}">
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.dateLabel || "年代未明")} · ${escapeHtml(item.sourceLabel)}</span>
        </div>
      </article>
    `).join("")
    : `<p class="meta-line">当前结果中还没有匹配作品。点击“检索代表作”会自动以 ${escapeHtml(artist.query)} 搜索馆藏。</p>`;
  el.searchArtistWorks.onclick = () => {
    el.artistDialog.close();
    runArtistSearch(artist.query);
  };
  if (!el.artistDialog.open) el.artistDialog.showModal();
  refreshIcons();
}

function representativeWorksForArtist(artist) {
  const name = artist.name.toLowerCase();
  const zh = artist.zh.toLowerCase();
  return state.allItems
    .filter((item) => {
      const blob = `${item.artist} ${item.title}`.toLowerCase();
      return blob.includes(name) || blob.includes(zh);
    })
    .slice(0, 6);
}

function artistBio(artist) {
  const region = getRegion(artist.regionId);
  const influences = artist.influencedBy.length
    ? `其传承线索可上溯至 ${artist.influencedBy.map((name) => ARTIST_ZH[name] || name).join("、")}。`
    : "其在该地区早期版画传统中具有独立位置。";
  return `${displayArtistName(artist)}，${artist.years}，主要活跃于${artist.city}，属于${region.label}版画传统中的“${artist.school}”脉络。${influences}在收藏鉴赏中，可重点观察其线条组织、明暗层次、题材选择和与同时代工作坊/出版网络的关系。`;
}

function showArtistTooltip(artist, event) {
  el.artistTooltip.innerHTML = `
    <strong>${escapeHtml(displayArtistName(artist))}</strong>
    <span>${escapeHtml(artist.years)} · ${escapeHtml(getRegion(artist.regionId).label)}</span>
    <p>${escapeHtml(artistBio(artist))}</p>
  `;
  el.artistTooltip.hidden = false;
  moveArtistTooltip(event);
}

function moveArtistTooltip(event) {
  if (el.artistTooltip.hidden) return;
  const pad = 14;
  const x = Math.min(event.clientX + pad, window.innerWidth - 320);
  const y = Math.min(event.clientY + pad, window.innerHeight - 180);
  el.artistTooltip.style.left = `${Math.max(10, x)}px`;
  el.artistTooltip.style.top = `${Math.max(10, y)}px`;
}

function hideArtistTooltip() {
  el.artistTooltip.hidden = true;
}

function toggleCompare(id) {
  if (state.compareIds.has(id)) {
    state.compareIds.delete(id);
  } else {
    if (state.compareIds.size >= 4) state.compareIds.delete([...state.compareIds][0]);
    state.compareIds.add(id);
  }
  renderResults();
  updateCompareCount();
}

function updateCompareCount() {
  el.compareCount.textContent = state.compareIds.size;
}

function openCompare() {
  const items = [...state.compareIds].map((id) => state.allItems.find((item) => item.id === id)).filter(Boolean);
  el.compareGrid.innerHTML = items.length
    ? items.map(createCompareItem).join("")
    : `<div class="compare-item"><div></div><div class="compare-body"><h3>尚未选择作品</h3><p class="meta-line">在检索结果中点击“比较”，最多可并排查看 4 件版画。</p></div></div>`;
  el.compareGrid.querySelectorAll(".remove-action").forEach((button) => {
    button.addEventListener("click", () => {
      state.compareIds.delete(button.dataset.id);
      openCompare();
      renderResults();
      updateCompareCount();
    });
  });
  if (!el.compareDialog.open) {
    el.compareDialog.showModal();
  }
  refreshIcons();
}

function openQuiz() {
  if (!el.quizDialog.open) {
    el.quizDialog.showModal();
  }
  startQuiz();
}

function startQuiz() {
  const pool = getQuizPool();
  state.quiz.score = 0;
  state.quiz.index = 0;
  state.quiz.answered = false;
  state.quiz.questions = buildQuizQuestions(pool);
  renderQuizQuestion();
}

function getQuizPool() {
  return (state.filteredItems.length ? state.filteredItems : state.allItems)
    .filter((item) => (item.imageSmall || item.fallbackImage) && (primaryArtistName(item) || toYear(item.yearStart || item.yearEnd)));
}

function buildQuizQuestions(pool) {
  if (pool.length < 4) return [];
  const shuffled = shuffle([...pool]).slice(0, Math.min(10, pool.length));
  return shuffled.map((item, index) => {
    const askAuthor = index % 2 === 0 || !toYear(item.yearStart || item.yearEnd);
    return askAuthor ? buildAuthorQuestion(item, pool) : buildYearQuestion(item);
  });
}

function buildAuthorQuestion(item, pool) {
  const answer = primaryArtistName(item);
  const distractors = unique([
    ...pool.map(primaryArtistName),
    ...ARTISTS.map((artist) => artist.name),
  ].filter((name) => name && name !== answer));
  const options = shuffle([answer, ...shuffle(distractors).slice(0, 3)]).slice(0, 4);
  return {
    type: "author",
    item,
    answer,
    options,
    prompt: "这件版画的作者是谁？",
  };
}

function buildYearQuestion(item) {
  const year = toYear(item.yearStart || item.yearEnd) || 1600;
  const answer = formatYearChoice(year);
  const offsets = shuffle([-80, -60, -40, -25, 25, 40, 60, 80]);
  const options = shuffle([answer, ...offsets.map((offset) => formatYearChoice(clamp(year + offset, 1420, 1900))).slice(0, 3)]);
  return {
    type: "year",
    item,
    answer,
    options,
    prompt: "这件版画大约创作于哪一年？",
  };
}

function renderQuizQuestion() {
  const total = state.quiz.questions.length;
  el.quizOptions.innerHTML = "";
  el.quizFeedback.hidden = true;
  setNextQuizLabel("下一题");

  if (!total) {
    el.quizProgress.textContent = "暂无题目";
    el.quizScore.textContent = "0 / 100";
    el.quizImage.removeAttribute("src");
    el.quizType.textContent = "Quiz";
    el.quizQuestion.textContent = "当前可用版画不足，先检索并加载至少 4 件作品。";
    el.quizWorkMeta.textContent = "";
    el.nextQuiz.disabled = true;
    return;
  }

  el.nextQuiz.disabled = true;
  state.quiz.answered = false;
  const question = state.quiz.questions[state.quiz.index];
  state.quiz.current = question;
  const item = question.item;
  el.quizProgress.textContent = `第 ${state.quiz.index + 1} / ${total} 题`;
  el.quizScore.textContent = `${state.quiz.score} / 100`;
  el.quizType.textContent = question.type === "author" ? "Guess the Artist" : "Guess the Year";
  el.quizQuestion.textContent = question.prompt;
  el.quizWorkMeta.textContent = `${item.title} · ${item.sourceLabel}`;
  el.quizImage.src = item.imageSmall || item.fallbackImage || "";

  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => answerQuiz(option, button));
    el.quizOptions.appendChild(button);
  });
}

function answerQuiz(option, button) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;
  const question = state.quiz.current;
  const correct = option === question.answer;
  if (correct) state.quiz.score += 10;

  [...el.quizOptions.querySelectorAll(".quiz-option")].forEach((node) => {
    node.disabled = true;
    if (node.textContent === question.answer) node.classList.add("correct");
  });
  if (!correct) button.classList.add("wrong");

  el.quizScore.textContent = `${state.quiz.score} / 100`;
  el.quizFeedback.hidden = false;
  el.quizFeedback.textContent = correct
    ? `答对了，+10 分。`
    : `答错了。正确答案是：${question.answer}`;
  el.nextQuiz.disabled = false;
  if (state.quiz.index === state.quiz.questions.length - 1) {
    setNextQuizLabel("查看成绩");
  }
}

function nextQuizQuestion() {
  if (!state.quiz.questions.length) return;
  if (!state.quiz.answered) return;
  if (state.quiz.index >= state.quiz.questions.length - 1) {
    renderQuizFinal();
    return;
  }
  state.quiz.index += 1;
  renderQuizQuestion();
}

function renderQuizFinal() {
  el.quizProgress.textContent = "挑战完成";
  el.quizScore.textContent = `${state.quiz.score} / 100`;
  el.quizType.textContent = "Final Score";
  el.quizQuestion.textContent = `最终得分：${state.quiz.score} 分`;
  el.quizWorkMeta.textContent = state.quiz.score >= 80 ? "眼力很好，已经有成熟藏家直觉。" : "可以继续刷题熟悉版画家风格与年代。";
  el.quizImage.removeAttribute("src");
  el.quizOptions.innerHTML = "";
  el.quizFeedback.hidden = true;
  el.nextQuiz.disabled = true;
  setNextQuizLabel("已完成");
}

function setNextQuizLabel(label) {
  const span = el.nextQuiz.querySelector("span");
  if (span) span.textContent = label;
}

function primaryArtistName(item) {
  return String(item.artist || "")
    .split(";")[0]
    .split("\n")[0]
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\bafter\b|\bfollower of\b|\battributed to\b/gi, "")
    .trim() || "Unknown artist";
}

function formatYearChoice(year) {
  return `c. ${Math.round(year / 5) * 5}`;
}

function unique(values) {
  return [...new Set(values)];
}

function shuffle(values) {
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

function createCompareItem(item) {
  return `
    <article class="compare-item">
      <img src="${escapeAttr(item.imageSmall || item.fallbackImage || "")}" alt="${escapeAttr(item.title)}">
      <div class="compare-body">
        <h3>${escapeHtml(item.title)}</h3>
        ${compareField("作家", item.artist)}
        ${compareField("年代", item.dateLabel)}
        ${compareField("地域", item.regionLabel)}
        ${compareField("技法/媒材", item.medium)}
        ${compareField("尺寸", item.dimensions)}
        ${compareField("来源", item.sourceLabel)}
        <button class="text-btn remove-action" data-id="${escapeAttr(item.id)}" type="button"><i data-lucide="x"></i><span>移出比较</span></button>
      </div>
    </article>
  `;
}

function compareField(label, value) {
  return `<div class="compare-field"><b>${escapeHtml(label)}</b><span>${escapeHtml(value || "未标明")}</span></div>`;
}

function openZoom(item) {
  el.zoomTitle.textContent = item.title;
  el.zoomMeta.textContent = `${item.artist} · ${item.dateLabel || "Unknown date"} · ${item.medium || item.classification || ""}`;
  el.zoomDialog.showModal();
  requestAnimationFrame(() => {
    destroyViewer();
    const tileSources = item.source === "aic" && item.fallbackImage
      ? { type: "image", url: item.fallbackImage }
      : item.iiifInfo || { type: "image", url: item.imageLarge || item.imageSmall };
    state.viewer = OpenSeadragon({
      id: "zoomViewer",
      prefixUrl: "https://cdn.jsdelivr.net/npm/openseadragon@5.0.1/build/openseadragon/images/",
      showNavigator: true,
      navigatorPosition: "BOTTOM_RIGHT",
      maxZoomPixelRatio: 2.4,
      tileSources,
    });
  });
}

function destroyViewer() {
  if (state.viewer) {
    state.viewer.destroy();
    state.viewer = null;
  }
  el.zoomViewer.innerHTML = "";
}

function setLoading(isLoading) {
  state.loading = isLoading;
  el.loadingState.hidden = !isLoading || state.allItems.length > 0;
}

function dedupeItems(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = `${item.source}:${item.title.toLowerCase()}:${item.artist.toLowerCase()}:${item.yearStart || ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function inferRegion(text) {
  const normalized = String(text || "").toLowerCase();
  const matched = REGION_CATALOG.find((region) => region.aliases.some((alias) => normalized.includes(alias)));
  return matched || { id: "", label: "地域未明" };
}

function isPrintLike(text) {
  const normalized = String(text || "").toLowerCase();
  const hasPrintTerm = PRINT_TERMS.some((term) => new RegExp(`\\b${term}\\b`, "i").test(normalized));
  const hasObjectMismatch = NON_PRINT_OBJECT_TERMS.some((term) => new RegExp(`\\b${term}\\b`, "i").test(normalized));
  return hasPrintTerm && !hasObjectMismatch;
}

function isBefore1900(start, end) {
  const year = toYear(start) || toYear(end);
  return !year || year <= 1900;
}

function toYear(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") return value || null;
  const match = String(value).match(/\d{3,4}/);
  return match ? Number(match[0]) : null;
}

function formatYearRange(start, end) {
  const first = toYear(start);
  const last = toYear(end);
  if (first && last && first !== last) return `${first}-${last}`;
  return String(first || last || "Unknown date");
}

function cleanArtist(value) {
  if (!value) return "Unknown artist";
  return value.split("\n")[0] || value;
}

function searchBlob(item) {
  return [item.title, item.artist, item.medium, item.classification, item.regionLabel, item.country, item.themes.join(" ")]
    .join(" ")
    .toLowerCase();
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    acc[item[key]] = (acc[item[key]] || 0) + 1;
    return acc;
  }, {});
}

function average(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getRegion(id) {
  return REGION_CATALOG.find((region) => region.id === id) || { id: "", label: "地域未明", color: "#777" };
}

function displayArtistName(artist) {
  return `${artist.name}（${artist.zh}）`;
}

function compactName(name) {
  const cleaned = name
    .replace("Giovanni Battista", "G.B.")
    .replace("Giovanni Domenico", "G.D.")
    .replace("James McNeill", "J.M.")
    .replace("Francisco", "F.")
    .replace("William", "W.")
    .replace("Albrecht", "A.")
    .replace("Hendrick", "H.")
    .replace("Rembrandt van Rijn", "Rembrandt");
  if (cleaned.length <= 15) return cleaned;
  const parts = cleaned.split(/\s+/);
  return parts.length > 1 ? `${parts[0][0]}. ${parts.at(-1)}` : cleaned.slice(0, 14);
}

function shortZh(value) {
  return value.length > 7 ? `${value.slice(0, 6)}…` : value;
}

function initials(name) {
  return name
    .replace(/\bc\.?\b/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}
