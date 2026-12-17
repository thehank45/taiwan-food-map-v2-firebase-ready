const FALLBACK_FOOD_IMG =
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1400&q=85";

const FOOD = {
  "臺北市": {
    region: "north",
    food: "滷肉飯",
    bestTime: "全天候・巷弄日常",
    encore: "胡椒餅與傳統豆漿油條",
    desc: "醬香濃郁的滷肉搭配熱騰騰白飯，是台灣最具代表性的日常美味。",
    img: "images/taipei.jpg",
    tags: ["經典小吃", "巷弄日常"],
    tip: "走進傳統市場與巷弄小店，感受每家店獨有的家傳風味。"
  },
  "新北市": {
    region: "north",
    food: "淡水阿給",
    bestTime: "午後散步・老街時光",
    encore: "淡水魚丸湯與鐵蛋",
    desc: "油豆腐包入冬粉，以魚漿封口，再淋上甜辣醬，是淡水經典小吃。",
    img: "images/new-taipei.jpg",
    tags: ["淡水名物", "古早滋味"],
    tip: "到淡水老街散步，搭配魚丸湯一起品嚐。"
  },
  "基隆市": {
    region: "north",
    food: "營養三明治",
    bestTime: "傍晚到深夜・廟口夜市",
    encore: "泡泡冰與鼎邊趖",
    desc: "炸至金黃的麵包夾入火腿、滷蛋與小黃瓜，口感豐富。",
    img: "images/keelung.jpg",
    tags: ["夜市美食", "港都點心"],
    tip: "逛基隆廟口夜市，感受港都熱鬧的小吃文化。"
  },
  "桃園市": {
    region: "north",
    food: "大溪豆干",
    bestTime: "假日走春・老街下午茶",
    encore: "花生糖與客家湯圓",
    desc: "以滷汁慢煮入味，豆香與醬香交織，是大溪常見的在地風味。",
    img: "images/taoyuan.jpg",
    tags: ["在地伴手禮", "滷香豆製品"],
    tip: "走訪大溪老街，別忘了比較不同店家的滷味特色。"
  },
  "新竹市": {
    region: "north",
    food: "新竹米粉",
    bestTime: "午晚餐・風城暖食",
    encore: "手工新竹貢丸湯",
    desc: "米粉炒得乾爽有彈性，常搭配肉絲、香菇與蝦米。",
    img: "images/hisinchu-city.jpg",
    tags: ["米食代表", "香氣十足"],
    tip: "可搭配貢丸湯，體驗新竹經典組合。"
  },
  "新竹縣": {
    region: "north",
    food: "客家粄條",
    bestTime: "午餐・客庄聚落",
    encore: "東方美人茶與擂茶",
    desc: "滑嫩粄條搭配油蔥、肉燥與豆芽，是客庄常見的家常味。",
    img: "images/hisnchu.jpg",
    tags: ["客家料理", "米香滑順"],
    tip: "到客庄聚落尋找傳統市場裡的粄條老店。"
  },
  "苗栗縣": {
    region: "central",
    food: "客家米食",
    bestTime: "早午餐・山城小鎮",
    encore: "草莓點心與肚臍餅",
    desc: "粄條、菜包與各式米食展現客家飲食文化與惜食精神。",
    img: "images/miaoli.jpg",
    tags: ["客家風味", "米食文化"],
    tip: "可安排客庄小旅行，認識米食背後的生活文化。"
  },
  "臺中市": {
    region: "central",
    food: "太陽餅",
    bestTime: "午後茶點・伴手禮巡禮",
    encore: "珍珠奶茶與大麵羹",
    desc: "外皮層層酥鬆，內餡麥芽甜香，是台中知名伴手禮。",
    img: "images/taichung.jpg",
    tags: ["人氣伴手禮", "酥香甜點"],
    tip: "走訪市區糕餅老店，感受不同餅皮與內餡比例。"
  },
  "彰化縣": {
    region: "central",
    food: "彰化肉圓",
    bestTime: "午茶到晚餐・老街小吃",
    encore: "爌肉飯與鹿港牛舌餅",
    desc: "外皮Q彈，內餡常見豬肉與筍丁，搭配醬汁及蒜泥。",
    img: "images/chungha.jpg",
    tags: ["地方小吃", "外Q內香"],
    tip: "可比較油炸與清蒸等不同作法的口感差異。"
  },
  "南投縣": {
    region: "central",
    food: "竹山番薯包",
    bestTime: "山城旅途・點心補給",
    encore: "日月潭紅茶與梅子餐",
    desc: "以地瓜製作外皮，包入鹹香餡料，呈現山城農產特色。",
    img: "images/nataon.jpg",
    tags: ["山城點心", "農產入菜"],
    tip: "安排山城小旅行，品嚐以在地農產製作的點心。"
  },
  "雲林縣": {
    region: "central",
    food: "北港鴨肉飯",
    bestTime: "午餐・廟宇周邊",
    encore: "麻油雞與古坑咖啡",
    desc: "鴨肉切片鋪在白飯上，淋上香氣十足的醬汁。",
    img: "images/yunlin.jpg",
    tags: ["庶民美食", "鹹香下飯"],
    tip: "到北港朝天宮周邊走走，尋找在地老店。"
  },
  "嘉義市": {
    region: "south",
    food: "火雞肉飯",
    bestTime: "早午晚餐皆宜・桃城招牌",
    encore: "砂鍋魚頭與方塊酥",
    desc: "細嫩火雞肉絲搭配雞油香氣與醬汁，是嘉義代表性米食。",
    img: "images/chiayi-city.jpg",
    tags: ["嘉義招牌", "雞油香氣"],
    tip: "每家店的雞肉切法、油蔥與醬汁都有不同特色。"
  },
  "嘉義縣": {
    region: "south",
    food: "布袋海鮮",
    bestTime: "午晚餐・漁港海味",
    encore: "阿里山高山茶與愛玉",
    desc: "沿海漁港盛產魚蝦貝類，以新鮮海味呈現嘉義沿海風土。",
    img: "images/chiayi.jpg",
    tags: ["沿海鮮味", "漁港風土"],
    tip: "前往漁港周邊用餐，依季節選擇當令海鮮。"
  },
  "臺南市": {
    region: "south",
    food: "台南牛肉湯",
    bestTime: "清晨到上午・府城早餐",
    encore: "虱目魚粥與蝦捲",
    desc: "新鮮牛肉片以熱湯沖淋，湯頭清甜，常作為台南早餐。",
    img: "images/tainan.jpg",
    tags: ["府城早餐", "鮮甜湯品"],
    tip: "不少店家清晨營業，早起才能吃到最道地的早餐時光。"
  },
  "高雄市": {
    region: "south",
    food: "木瓜牛乳",
    bestTime: "午後到夜市・港都消暑",
    encore: "旗津海產與鹽埕米糕",
    desc: "新鮮木瓜與牛乳打成香濃飲品，是南台灣常見飲料。",
    img: "images/kaoshung.jpeg",
    tags: ["人氣飲品", "香濃滑順"],
    tip: "搭配夜市小吃或海港散步，是很有南台灣感覺的組合。"
  },
  "屏東縣": {
    region: "south",
    food: "萬巒豬腳",
    bestTime: "午晚餐・南國聚餐",
    encore: "東港黑鮪魚與綠豆蒜",
    desc: "豬腳滷至軟Q入味，搭配蒜蓉醬汁，風味濃厚。",
    img: "images/pingtung.jpg",
    tags: ["經典名菜", "膠質Q彈"],
    tip: "可搭配客家粄條或其他客庄料理。"
  },
  "澎湖縣": {
    region: "east",
    food: "仙人掌冰",
    bestTime: "豔陽午後・海島冰品",
    encore: "澎湖小卷米粉與黑糖糕",
    desc: "以澎湖仙人掌果實製作，色澤鮮豔，酸甜清爽。",
    img: "images/ponghu.jpg",
    tags: ["海島冰品", "消暑甜品"],
    tip: "搭配海岸景點與漁港行程，享受澎湖慢旅行。"
  },
  "宜蘭縣": {
    region: "east",
    food: "三星蔥油餅",
    bestTime: "下午茶・蘭陽旅途",
    encore: "糕渣與花生捲冰淇淋",
    desc: "使用三星蔥製作，餅皮煎得酥香，蔥味鮮明。",
    img: "images/yilan.jpg",
    tags: ["宜蘭小吃", "蔥香酥脆"],
    tip: "三星蔥是宜蘭代表農產，還能找到蔥油餅、蔥麵包等變化。"
  },
  "花蓮縣": {
    region: "east",
    food: "公正包子",
    bestTime: "下午到宵夜・市區散步",
    encore: "花蓮扁食與剝皮辣椒",
    desc: "小巧包子搭配蒜蓉醬油，是花蓮旅遊常見的經典小吃。",
    img: "images/hualian.jpg",
    tags: ["花蓮小吃", "皮薄多汁"],
    tip: "市區散步時可安排包子、扁食等在地小吃。"
  },
  "臺東縣": {
    region: "east",
    food: "池上便當",
    bestTime: "午餐・縱谷慢旅",
    encore: "釋迦冰品與東河包子",
    desc: "以優質米飯搭配排骨、滷蛋與配菜，展現縱谷米食特色。",
    img: "images/taiyung.jpg",
    tags: ["縱谷米食", "旅行便當"],
    tip: "搭配池上稻田與自行車路線，體驗慢活縱谷。"
  },
  "金門縣": {
    region: "east",
    food: "廣東粥",
    bestTime: "清晨到上午・戰地早餐",
    encore: "金門牛肉乾與貢糖",
    desc: "米粒熬煮至綿密細緻，搭配肉片、魚丸等配料。",
    img: "images/keemen.jpg",
    tags: ["戰地早餐", "綿密粥品"],
    tip: "到金門老街品嚐熱騰騰的廣東粥，感受悠閒早晨。"
  },
  "連江縣": {
    region: "east",
    food: "老酒麵線",
    bestTime: "微涼夜晚・暖心麵食",
    encore: "馬祖漢堡（繼光餅）與魚麵",
    desc: "以馬祖老酒入湯，搭配麵線與配料，香氣溫潤。",
    img: "images/liamnjiang.jpg",
    tags: ["馬祖風味", "酒香麵食"],
    tip: "品嚐馬祖料理時，也能認識在地釀酒與飲食文化。"
  }
};

const REGIONS = {
  north: { label: "北部", en: "NORTH", names: ["臺北市", "新北市", "基隆市", "桃園市", "新竹市", "新竹縣"] },
  central: { label: "中部", en: "CENTRAL", names: ["苗栗縣", "臺中市", "彰化縣", "南投縣", "雲林縣"] },
  south: { label: "南部", en: "SOUTH", names: ["嘉義市", "嘉義縣", "臺南市", "高雄市", "屏東縣"] },
  east: { label: "東部／離島", en: "EAST & ISLANDS", names: ["宜蘭縣", "花蓮縣", "臺東縣", "澎湖縣", "金門縣", "連江縣"] }
};

const ALIASES = {
  "台北市": "臺北市",
  "台中市": "臺中市",
  "台南市": "臺南市",
  "台東縣": "臺東縣",
  "臺北市": "臺北市",
  "臺中市": "臺中市",
  "臺南市": "臺南市",
  "臺東縣": "臺東縣",
  "新竹縣": "新竹縣",
  "嘉義市": "嘉義市",
  "嘉義縣": "嘉義縣",
  "宜蘭縣": "宜蘭縣",
  "花蓮縣": "花蓮縣",
  "屏東縣": "屏東縣",
  "澎湖縣": "澎湖縣",
  "金門縣": "金門縣",
  "連江縣": "連江縣",
  "基隆市": "基隆市",
  "桃園市": "桃園市",
  "新竹市": "新竹市",
  "苗栗縣": "苗栗縣",
  "彰化縣": "彰化縣",
  "南投縣": "南投縣",
  "雲林縣": "雲林縣",
  "高雄市": "高雄市",
  "新北市": "新北市"
};

const $ = (id) => document.getElementById(id);

let activeRegion = "north";
let selectedCounty = "臺北市";
let map = null;
let geoLayer = null;
let featureByCounty = {};
let isSpinningRandom = false;

const MAIN_ISLAND_CENTER = [23.68, 120.92];
const MAIN_ISLAND_ZOOM = 8;

const regionColor = {
  north: "#d58a62",
  central: "#d8b16d",
  south: "#bb7153",
  east: "#75917c"
};

// ===== 日／夜間模式 =====
let manualOverride = null;
let lastPeriodKey = null;

function isNightSchedule(date = new Date()) {
  const hour = date.getHours();
  return hour >= 18 || hour < 6;
}

function getPeriodKey(date = new Date()) {
  const hour = date.getHours();
  const isNight = isNightSchedule(date);
  const d = new Date(date);
  if (!isNight) {
    return `day-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }
  if (hour < 6) {
    d.setDate(d.getDate() - 1);
  }
  return `night-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function isNightActive() {
  return manualOverride !== null ? manualOverride : isNightSchedule();
}

function getThemeStatusText() {
  const night = isNightActive();
  const autoNight = isNightSchedule();
  if (manualOverride !== null) {
    return `手動：${night ? "深色" : "日間"}`;
  }
  return autoNight ? "自動：夜間深色" : "自動：日間";
}

function getThemeTooltipText() {
  const night = isNightActive();
  const autoNight = isNightSchedule();
  if (manualOverride !== null) {
    return `目前為手動鎖定中（${night ? "深色" : "日間"}）；跨 18:00 或 06:00 時段將自動依排程切換（18:00–06:00 深色）`;
  }
  return `目前依時段自動切換中（${autoNight ? "18:00–06:00 深色" : "06:00–18:00 日間"}）；點擊可手動切換`;
}

function updateThemeButtonUI() {
  const btn = $("theme-toggle-btn") || document.querySelector("[data-theme-toggle]");
  const badge = $("theme-mode-badge");
  const statusText = getThemeStatusText();
  const tooltipText = getThemeTooltipText();
  const night = isNightActive();

  if (badge) {
    badge.textContent = statusText;
    badge.title = tooltipText;
  }

  if (!btn) return;
  btn.textContent = night ? "☀ 日間模式" : "☾ 深色模式";
  btn.title = tooltipText;
  btn.setAttribute("aria-pressed", String(night));
}

function applyThemeState(forceRefreshStyle = false) {
  const periodKey = getPeriodKey();
  if (periodKey !== lastPeriodKey) {
    lastPeriodKey = periodKey;
    manualOverride = null;
  }

  const night = isNightActive();
  const changed = document.body.classList.toggle("night-mode", night);
  updateThemeButtonUI();

  if ((changed || forceRefreshStyle) && geoLayer) {
    geoLayer.setStyle(styleFeature);
  }
}

function toggleDarkMode() {
  manualOverride = !isNightActive();
  applyThemeState(true);
}

function ensureThemeToggleButton() {
  let wrapper = $("theme-control");
  let btn = $("theme-toggle-btn") || document.querySelector("[data-theme-toggle]");
  let badge = $("theme-mode-badge");

  if (!wrapper) {
    const topbar = document.querySelector(".topbar");
    if (topbar) {
      wrapper = document.createElement("div");
      wrapper.id = "theme-control";
      wrapper.className = "theme-control";

      badge = document.createElement("span");
      badge.id = "theme-mode-badge";
      badge.className = "theme-mode-badge";

      if (!btn) {
        btn = document.createElement("button");
        btn.id = "theme-toggle-btn";
        btn.type = "button";
      }

      wrapper.append(badge, btn);
      const cta = topbar.querySelector(".nav-cta");
      if (cta) {
        topbar.insertBefore(wrapper, cta);
      } else {
        topbar.appendChild(wrapper);
      }
    }
  }

  if (btn && !btn.dataset.themeBound) {
    btn.dataset.themeBound = "1";
    btn.addEventListener("click", toggleDarkMode);
  }
  updateThemeButtonUI();
}

// ===== 隨機抽美食（今天吃什麼？） =====
function triggerRandomFood(scrollToFood = true) {
  if (isSpinningRandom) return;
  const counties = Object.keys(FOOD);
  if (!counties.length) return;

  isSpinningRandom = true;
  const heroBtn = $("random-food-btn");
  const mapBtn = $("map-random-btn");
  heroBtn?.classList.add("spinning");

  let ticks = 0;
  const maxTicks = 7;
  const interval = setInterval(() => {
    const candidate = counties[Math.floor(Math.random() * counties.length)];
    selectCounty(candidate, false);
    ticks += 1;

    if (ticks >= maxTicks) {
      clearInterval(interval);
      let finalCounty = counties[Math.floor(Math.random() * counties.length)];
      if (counties.length > 1 && finalCounty === selectedCounty) {
        finalCounty = counties[(counties.indexOf(finalCounty) + 1) % counties.length];
      }
      selectCounty(finalCounty, true);

      const card = $("food-feature-card");
      if (card) {
        card.classList.remove("reveal-pop");
        void card.offsetWidth;
        card.classList.add("reveal-pop");
      }

      heroBtn?.classList.remove("spinning");
      if (mapBtn) mapBtn.textContent = "🎲 隨機抽味";
      isSpinningRandom = false;

      if (scrollToFood) {
        $("food")?.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, 65);
}

$("random-food-btn")?.addEventListener("click", () => triggerRandomFood(true));
$("map-random-btn")?.addEventListener("click", () => triggerRandomFood(false));

// ===== 口袋名單收藏（localStorage） =====
const SAVED_STORAGE_KEY = "island_food_saved_counties_v1";
let savedCounties = loadSavedCounties();
let searchQuery = "";
let activeFilterTag = "ALL";

function getFoodieRank(count) {
  if (count >= 22) return "👑 全台美食制霸王";
  if (count >= 12) return "🔥 島嶼尋味老饕";
  if (count >= 5) return "🧭 山海吃貨旅人";
  if (count >= 1) return "🍜 味蕾探險家";
  return "🏅 尋味新手";
}

function loadSavedCounties() {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeCounty).filter((name, idx, arr) => FOOD[name] && arr.indexOf(name) === idx);
  } catch (e) {
    console.warn("讀取收藏清單失敗：", e);
    return [];
  }
}

function persistSavedCounties() {
  try {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedCounties));
  } catch (e) {
    console.warn("儲存收藏清單失敗：", e);
  }
}

function isCountySaved(name) {
  return savedCounties.includes(normalizeCounty(name));
}

function toggleSaveCounty(name) {
  const normalized = normalizeCounty(name);
  if (!FOOD[normalized]) return;
  if (isCountySaved(normalized)) {
    savedCounties = savedCounties.filter((item) => item !== normalized);
  } else {
    savedCounties = [normalized, ...savedCounties];
  }
  persistSavedCounties();
  updateBookmarkButtonUI();
  renderSavedPanel();
  renderDirectory();
}

function updateBookmarkButtonUI() {
  const btn = $("bookmark-food-btn");
  if (!btn) return;
  const saved = isCountySaved(selectedCounty);
  btn.classList.toggle("saved", saved);
  btn.setAttribute("aria-pressed", String(saved));
  btn.textContent = saved ? "★ 已在口袋名單" : "☆ 加入口袋名單";
}

function focusSavedCounty(name) {
  const normalized = normalizeCounty(name);
  if (!FOOD[normalized]) return;
  selectCounty(normalized, true);
  if (map && featureByCounty[normalized]) {
    const layer = featureByCounty[normalized];
    map.fitBounds(layer.getBounds(), { padding: [25, 25], maxZoom: 9 });
  }
  $("food")?.scrollIntoView({ behavior: "smooth" });
}

function renderSavedPanel() {
  const totalCounties = Object.keys(FOOD).length || 22;
  const countEl = $("saved-count");
  const navPill = $("nav-saved-count");
  const rankEl = $("foodie-rank-badge");
  const fillEl = $("saved-progress-fill");
  const hintEl = $("saved-panel-hint");
  const clearBtn = $("clear-saved-btn");
  const chipsEl = $("saved-chips");

  countEl && (countEl.textContent = String(savedCounties.length));
  navPill && (navPill.textContent = String(savedCounties.length));
  rankEl && (rankEl.textContent = getFoodieRank(savedCounties.length));

  if (fillEl) {
    const pct = Math.min(100, Math.round((savedCounties.length / totalCounties) * 100));
    fillEl.style.width = `${pct}%`;
  }

  if (!chipsEl) return;

  if (hintEl) {
    hintEl.textContent =
      savedCounties.length > 0
        ? "點擊縣市標籤可跳轉地圖與美食卡片，按 × 可移除"
        : "點擊美食卡片的「加入口袋名單」即可收藏";
  }
  if (clearBtn) {
    clearBtn.style.display = savedCounties.length > 0 ? "inline-block" : "none";
  }

  chipsEl.innerHTML = "";
  savedCounties.forEach((name) => {
    const d = FOOD[name];
    if (!d) return;
    const chip = document.createElement("div");
    chip.className = "saved-chip";
    chip.title = `查看 ${name.replace("臺", "台")}・${d.food}`;
    chip.onclick = () => focusSavedCounty(name);

    const label = document.createElement("span");
    label.textContent = `★ ${name.replace("臺", "台")}・${d.food}`;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "chip-remove";
    removeBtn.setAttribute("aria-label", `移除 ${name}`);
    removeBtn.textContent = "×";
    removeBtn.onclick = (e) => {
      e.stopPropagation();
      toggleSaveCounty(name);
    };

    chip.append(label, removeBtn);
    chipsEl.appendChild(chip);
  });
}

function getAllFoodTags() {
  const set = new Set();
  Object.values(FOOD).forEach((item) => {
    (item.tags || []).forEach((t) => set.add(t));
  });
  return Array.from(set);
}

function renderFilterTags() {
  const container = $("directory-filter-tags");
  if (!container) return;
  container.innerHTML = "";

  const tags = ["ALL", ...getAllFoodTags()];
  tags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-tag-btn" + (activeFilterTag === tag ? " active" : "");
    btn.textContent = tag === "ALL" ? "全部標籤" : `#${tag}`;
    btn.onclick = () => {
      activeFilterTag = tag;
      renderFilterTags();
      renderDirectory();
    };
    container.appendChild(btn);
  });
}

function regionOf(name) {
  return FOOD[name]?.region || Object.keys(REGIONS).find((r) => REGIONS[r].names.includes(name)) || "east";
}

function normalizeCounty(raw) {
  let s = String(raw || "").replace(/\s/g, "");
  s = s
    .replace(/^台北市$/, "臺北市")
    .replace(/^台中市$/, "臺中市")
    .replace(/^台南市$/, "臺南市")
    .replace(/^台東縣$/, "臺東縣");
  return ALIASES[s] || s;
}

function selectRegion(region) {
  activeRegion = region;
  document.querySelectorAll(".region-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.region === region);
  });
  if ($("region-title")) {
    $("region-title").textContent = REGIONS[region].label + "縣市";
  }
  renderCountyButtons();
  const first = REGIONS[region].names[0];
  selectCounty(first, false);
  if (map) highlightRegion();
}

function renderCountyButtons() {
  const list = $("county-list");
  if (!list) return;
  list.innerHTML = "";
  REGIONS[activeRegion].names.forEach((name) => {
    const b = document.createElement("button");
    b.className = "county-btn" + (name === selectedCounty ? " active" : "");
    b.textContent = name.replace("臺", "台");
    b.onclick = () => selectCounty(name, true);
    list.appendChild(b);
  });
}

function selectCounty(name, fromClick = true) {
  name = normalizeCounty(name);
  if (!FOOD[name]) return;
  selectedCounty = name;
  activeRegion = regionOf(name);
  document.querySelectorAll(".region-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.region === activeRegion);
  });
  if ($("region-title")) {
    $("region-title").textContent = REGIONS[activeRegion].label + "縣市";
  }
  renderCountyButtons();
  renderFood();
  if (map && fromClick && featureByCounty[name]) {
    const layer = featureByCounty[name];
    map.fitBounds(layer.getBounds(), { padding: [20, 20], maxZoom: 9 });
  }
  if (geoLayer) geoLayer.setStyle(styleFeature);
}

function renderFood() {
  const d = FOOD[selectedCounty];
  if (!d) return;
  const tags = Array.isArray(d.tags) && d.tags.length ? d.tags : ["在地風味", "特色美食"];

  if ($("selected-county")) $("selected-county").textContent = selectedCounty.replace("臺", "台");
  if ($("food-region")) $("food-region").textContent = REGIONS[d.region].en + " · " + REGIONS[d.region].label;
  if ($("food-best-time")) $("food-best-time").textContent = "BEST TIME · " + (d.bestTime || "在地日常");
  if ($("food-name")) $("food-name").textContent = selectedCounty.replace("臺", "台") + "・" + d.food;
  if ($("food-description")) $("food-description").textContent = d.desc;
  if ($("food-encore-text")) $("food-encore-text").textContent = d.encore || "在地私房點心";
  if ($("food-image")) {
    const imgEl = $("food-image");
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = FALLBACK_FOOD_IMG;
    };
    imgEl.src = d.img || FALLBACK_FOOD_IMG;
    imgEl.alt = selectedCounty + d.food;
  }
  if ($("food-tag1")) $("food-tag1").textContent = tags[0] || "在地風味";
  if ($("food-tag2")) $("food-tag2").textContent = tags[1] || tags[0] || "特色美食";
  if ($("food-tip")) $("food-tip").textContent = d.tip;
  const all = Object.keys(FOOD);
  const idx = all.indexOf(selectedCounty);
  if ($("food-counter")) {
    $("food-counter").innerHTML = String(idx + 1).padStart(2, "0") + " <span>/ 22</span>";
  }
  updateBookmarkButtonUI();
}

function stepCounty(dir) {
  const names = REGIONS[activeRegion].names;
  const i = names.indexOf(selectedCounty);
  selectCounty(names[(i + dir + names.length) % names.length], true);
}

$("prev-county")?.addEventListener("click", () => stepCounty(-1));
$("next-county")?.addEventListener("click", () => stepCounty(1));
$("bookmark-food-btn")?.addEventListener("click", () => toggleSaveCounty(selectedCounty));
$("clear-saved-btn")?.addEventListener("click", () => {
  if (!savedCounties.length) return;
  if (confirm("確定要清空所有已收藏的口袋名單嗎？")) {
    savedCounties = [];
    persistSavedCounties();
    updateBookmarkButtonUI();
    renderSavedPanel();
    renderDirectory();
  }
});
$("food-search-input")?.addEventListener("input", (e) => {
  searchQuery = String(e.target.value || "").trim().toLowerCase();
  renderDirectory();
});

document.querySelectorAll(".region-pill").forEach((b) => {
  b.onclick = () => selectRegion(b.dataset.region);
});

function renderDirectory() {
  const grid = $("directory-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const q = searchQuery;
  let matchedCount = 0;

  Object.entries(REGIONS).forEach(([region, data]) => {
    data.names.forEach((name) => {
      const d = FOOD[name];
      if (!d) return;

      const matchesTag = activeFilterTag === "ALL" || (d.tags || []).includes(activeFilterTag);
      const searchableText = [
        name,
        name.replace("臺", "台"),
        d.food,
        d.encore || "",
        d.bestTime || "",
        d.desc,
        d.tip,
        ...(d.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || searchableText.includes(q);

      if (!matchesTag || !matchesQuery) return;
      matchedCount += 1;

      const saved = isCountySaved(name);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "directory-card";
      b.innerHTML = `<span><strong>${name.replace("臺", "台")}</strong><small>${d.food}</small></span><span class="directory-card-meta"><span class="card-star-btn" title="${saved ? "取消收藏" : "加入口袋名單"}">${saved ? "★" : "☆"}</span><span class="card-arrow">↗</span></span>`;

      const starEl = b.querySelector(".card-star-btn");
      starEl?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        toggleSaveCounty(name);
      });

      b.onclick = () => {
        selectCounty(name, true);
        $("food")?.scrollIntoView({ behavior: "smooth" });
      };
      grid.appendChild(b);
    });
  });

  if (matchedCount === 0) {
    const empty = document.createElement("div");
    empty.className = "directory-empty";
    empty.textContent = "找不到符合條件的縣市或美食，試試其他關鍵字或切換標籤。";
    grid.appendChild(empty);
  }
}

renderSavedPanel();
renderFilterTags();
renderDirectory();
selectRegion("north");
ensureThemeToggleButton();
applyThemeState(false);
setInterval(() => applyThemeState(false), 60 * 1000);

// 真正縣市界線 GeoJSON
const GEOJSON_URL = "https://geo.maderaojen.me/datasets/tw-counties/releases/v1/2026-08-07.1/data.geojson";

function featureName(f) {
  const p = f.properties || {};
  return normalizeCounty(
    p.COUNTYNAME ||
      p.countyname ||
      p.name ||
      p.NAME_1 ||
      p.NAME ||
      p.COUNTY ||
      p.county ||
      p.countyName ||
      p.縣市名 ||
      p.縣市名稱
  );
}

function styleFeature(feature) {
  const name = featureName(feature);
  const region = regionOf(name);
  const chosen = name === selectedCounty;
  const night = isNightActive();
  return {
    color: chosen ? (night ? "#f3cb8b" : "#18332f") : night ? "#2b423b" : "#fffefa",
    weight: chosen ? 3 : 1.4,
    opacity: 1,
    fillColor: regionColor[region] || "#b8c4b6",
    fillOpacity: chosen ? 0.92 : night ? 0.58 : 0.68
  };
}

function onEachFeature(feature, layer) {
  const name = featureName(feature);
  if (FOOD[name]) {
    const item = FOOD[name];
    featureByCounty[name] = layer;
    layer.bindTooltip(
      `<strong>${name.replace("臺", "台")}</strong>・${item.food}<br><span style="font-size:11px;opacity:.85;">同場加映：${item.encore || "在地私房點心"}</span>`,
      { sticky: true, direction: "top" }
    );
    layer.on({
      click: () => selectCounty(name, false),
      mouseover: (e) => e.target.setStyle({ weight: 2.8, fillOpacity: 0.95 }),
      mouseout: (e) => geoLayer && geoLayer.resetStyle(e.target)
    });
  }
}

function resetMapZoom() {
  if (map) {
    map.setView(MAIN_ISLAND_CENTER, MAIN_ISLAND_ZOOM);
  }
}

function focusCountyOnMap(name) {
  const normalized = normalizeCounty(name);
  selectCounty(normalized, false);

  if (map && featureByCounty[normalized]) {
    const layer = featureByCounty[normalized];
    map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: 10 });
  }
}

$("reset-map-btn")?.addEventListener("click", () => {
  resetMapZoom();
});

document.querySelectorAll("[data-jump-county]").forEach((btn) => {
  btn.addEventListener("click", () => {
    focusCountyOnMap(btn.dataset.jumpCounty);
  });
});

async function initMap() {
  if (!$("taiwan-map")) return;
  if (!window.L) {
    $("taiwan-map").innerHTML = '<div class="map-loading">地圖套件載入失敗，請確認網路連線。</div>';
    return;
  }
  map = L.map("taiwan-map", {
    scrollWheelZoom: true,
    zoomControl: true,
    attributionControl: true
  }).setView(MAIN_ISLAND_CENTER, MAIN_ISLAND_ZOOM);
  map.attributionControl.setPrefix(false);

  try {
    const res = await fetch(GEOJSON_URL);
    if (!res.ok) throw new Error("GeoJSON HTTP " + res.status);
    const data = await res.json();
    geoLayer = L.geoJSON(data, { style: styleFeature, onEachFeature }).addTo(map);

    resetMapZoom();
    map.invalidateSize();

    if (!Object.keys(featureByCounty).length) {
      console.warn("GeoJSON 已載入，但縣市名稱欄位未成功對應，請檢查 properties 欄位。");
    }
  } catch (err) {
    console.error(err);
    $("taiwan-map").insertAdjacentHTML(
      "beforeend",
      '<div class="map-loading">縣市地圖載入失敗。請確認網路連線，或稍後重新整理。</div>'
    );
  }
}

function highlightRegion() {
  if (geoLayer) geoLayer.setStyle(styleFeature);
}

initMap();

// ===== Firebase Realtime Database 聊天室 + 管理員清空功能 =====
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDCyw8YIEPfWmLH9L_4dEBRT2v9EnTuZc8",
  authDomain: "taiwan-web-29cfa.firebaseapp.com",
  databaseURL: "https://taiwan-web-29cfa-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "taiwan-web-29cfa",
  appId: "1:328575753627:web:6574930f9ac8ff8676953e"
};

const ADMIN_UID = "3F8kCpausPWGAJa4DNJV2lCgex52";

const messagesEl = $("chat-messages");
let db = null;
let auth = null;
let isAdmin = false;

function showMessage(name, message, time = Date.now()) {
  if (!messagesEl) return;
  const div = document.createElement("div");
  div.className = "chat-message";
  const strong = document.createElement("strong");
  strong.textContent = name;
  const t = document.createElement("time");
  t.textContent = new Date(time).toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" });
  strong.append(" ", t);
  const p = document.createElement("p");
  p.textContent = message;
  div.append(strong, p);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function renderMessages(snapshot) {
  if (!messagesEl) return;
  messagesEl.innerHTML = "";
  const data = snapshot.val();
  if (!data) return;

  const items = Object.values(data)
    .filter((m) => m?.name && m?.message)
    .sort((a, b) => (Number(a.timestamp) || 0) - (Number(b.timestamp) || 0))
    .slice(-80);

  items.forEach((m) => showMessage(m.name, m.message, m.timestamp || Date.now()));
}

function updateAdminUI(user) {
  const loginBtn = $("admin-login-btn");
  const logoutBtn = $("admin-logout-btn");
  const clearBtn = $("clear-chat-btn");
  const statusEl = $("admin-status");

  if (!loginBtn || !logoutBtn || !clearBtn || !statusEl) return;

  isAdmin = Boolean(user && ADMIN_UID && user.uid === ADMIN_UID);

  if (user) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    clearBtn.style.display = isAdmin ? "inline-block" : "none";
    statusEl.textContent = isAdmin
      ? `管理員已登入（${user.email}）`
      : `已登入（${user.email}，非管理員）`;
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    clearBtn.style.display = "none";
    statusEl.textContent = "";
  }
}

const configReady = FIREBASE_CONFIG.apiKey.startsWith("AIza") && FIREBASE_CONFIG.appId.startsWith("1:");

if (configReady && window.firebase) {
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    db = firebase.database();

    db.ref("island-food-chat/messages")
      .limitToLast(80)
      .on(
        "value",
        (snap) => renderMessages(snap),
        (err) => {
          if ($("chat-status")) $("chat-status").textContent = "資料庫讀取失敗";
          console.error(err);
        }
      );

    if (typeof firebase.auth === "function") {
      auth = firebase.auth();
      auth.onAuthStateChanged((user) => updateAdminUI(user));

      $("admin-login-btn")?.addEventListener("click", async () => {
        const email = prompt("請輸入管理員 Email：");
        if (!email) return;
        const password = prompt("請輸入管理員密碼：");
        if (!password) return;

        try {
          await auth.signInWithEmailAndPassword(email.trim(), password);
        } catch (err) {
          alert("登入失敗，請檢查管理員帳號或密碼。");
          console.error(err);
        }
      });

      $("admin-logout-btn")?.addEventListener("click", async () => {
        try {
          await auth.signOut();
        } catch (err) {
          console.error(err);
        }
      });
    } else {
      console.warn("尚未載入 Firebase Authentication SDK，管理員登入功能無法啟用。");
    }

    $("clear-chat-btn")?.addEventListener("click", async () => {
      if (!isAdmin || !auth?.currentUser) {
        alert("只有管理員可以清空聊天室。");
        return;
      }
      if (!confirm("確定要清空所有聊天室訊息嗎？此動作無法復原。")) return;

      try {
        await db.ref("island-food-chat/messages").remove();
        alert("聊天室已清空。");
      } catch (err) {
        alert("清空失敗：請確認 Firebase Realtime Database 安全性規則是否允許此管理員刪除資料。");
        console.error(err);
      }
    });
  } catch (e) {
    if ($("chat-status")) $("chat-status").textContent = "Firebase 初始化失敗";
    console.error(e);
  }
} else {
  if ($("chat-status")) $("chat-status").textContent = "等待填入 Firebase Web App 設定";
}

$("chat-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = $("chat-name")?.value.trim();
  const message = $("chat-input")?.value.trim();
  if (!name || !message) return;

  if (!db) {
    alert("請先完成 Firebase Realtime Database 安全規則，並確認目前網頁使用正確的 Firebase 專案設定。");
    return;
  }

  try {
    await db.ref("island-food-chat/messages").push({
      name,
      message,
      timestamp: firebase.database.ServerValue.TIMESTAMP
    });
    if ($("chat-input")) $("chat-input").value = "";
  } catch (err) {
    alert("傳送失敗，請檢查 Firebase 設定與資料庫安全規則。");
    console.error(err);
  }
});

// ========================================
// 幫我尋找美食
// ========================================
document.addEventListener("click", function (event) {
  const button = event.target.closest("#recommend-btn");
  if (!button) return;

  const select = document.getElementById("taste-select");
  const result = document.getElementById("recommend-result");

  if (!select || !result) {
    alert("找不到推薦區塊，請檢查 HTML 的 ID。");
    return;
  }

  const choice = select.value;

  function getCategory(data) {
    const text = [
      data.food || "",
      data.encore || "",
      data.desc || ""
    ].join(" ");

    if (/冰|餅|糕|糖|奶茶|甜|飲品/.test(text)) {
      return "sweet";
    }
    if (/湯|粥|羹|麵線/.test(text)) {
      return "soup";
    }
    if (/飯|便當|米粉|粄條/.test(text)) {
      return "rice";
    }
    return "snack";
  }

  const foods = Object.entries(FOOD).filter(([, data]) => {
    return choice === "all" || getCategory(data) === choice;
  });

  if (foods.length === 0) {
    result.textContent = "目前沒有符合條件的美食！";
    return;
  }

  const [county, data] = foods[Math.floor(Math.random() * foods.length)];
  result.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = county.replace("臺", "台") + "・" + data.food;

  const description = document.createElement("p");
  description.textContent = data.desc || "探索這道在地美食！";

  const tip = document.createElement("p");
  tip.textContent = "推薦搭配：" + (data.encore || "在地特色小吃");

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.textContent = "查看這道美食 →";

  openButton.addEventListener("click", function () {
    selectCounty(county, true);
    document.getElementById("food")?.scrollIntoView({ behavior: "smooth" });
  });

  result.append(title, description, tip, openButton);
});

/* =====================================
   TAIWAN FOOD GAMES
   美食猜猜樂 / 記憶翻牌 / 美食扭蛋
===================================== */
(function () {
  "use strict";

  const modal = document.getElementById("game-modal");
  const openBtn = document.getElementById("open-games-btn");
  const closeBtn = document.getElementById("close-games-btn");

  if (!modal || !openBtn || !closeBtn) {
    console.warn("美食遊戲 HTML 元件不存在，請先加入遊戲 HTML。");
    return;
  }

  const $ = (id) => document.getElementById(id);

  let quizScore = 0;
  let currentAnswer = "";
  let quizAnswered = false;

  let memoryCards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let memoryLocked = false;

  const foodEmojis = ["🍜", "🥟", "🍡", "🍚", "🍰", "🧋"];
  const GACHA_IDLE_ICON = "🔮";

  function getFoodData() {
    if (typeof FOOD === "undefined" || !FOOD) return [];

    return Object.entries(FOOD)
      .map(([county, data]) => {
        if (typeof data === "string") {
          return {
            county,
            food: data,
            encore: "",
            tip: "",
            img: ""
          };
        }

        data = data || {};

        return {
          county,
          food: Array.isArray(data.food)
            ? data.food.join("、")
            : (data.food || data.name || "在地特色美食"),
          encore: data.encore || "",
          tip: data.tip || "",
          img: data.img || ""
        };
      })
      .filter((item) => item.county);
  }

  function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  openBtn.addEventListener("click", () => {
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", closeGame);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeGame();
  });

  function closeGame() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeGame();
  });

  document.querySelectorAll(".game-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".game-tab").forEach((item) => {
        item.classList.remove("active");
      });

      document.querySelectorAll(".game-content").forEach((item) => {
        item.classList.remove("active");
      });

      tab.classList.add("active");
      const target = $("game-" + tab.dataset.game);

      if (target) target.classList.add("active");
    });
  });

  // =====================================
  // 1. 縣市美食猜猜樂
  // =====================================
  function startQuiz() {
    const data = getFoodData();

    if (data.length < 4) {
      $("quiz-question").textContent = "目前美食資料不足，無法開始遊戲。";
      $("quiz-hint").textContent = "請確認 FOOD 資料是否正常載入。";
      $("quiz-options").innerHTML = "";
      return;
    }

    quizAnswered = false;

    const answer = randomItem(data);
    currentAnswer = answer.county;

    const clue = answer.encore || answer.tip || answer.food;

    $("quiz-question").textContent = "以下提示最有可能是哪個縣市？";
    $("quiz-hint").textContent = "💡 " + clue;
    $("quiz-score").textContent = "得分：" + quizScore;
    $("quiz-feedback").textContent = "";

    const wrongAnswers = data
      .filter((item) => item.county !== currentAnswer)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const options = [answer, ...wrongAnswers].sort(() => Math.random() - 0.5);

    $("quiz-options").innerHTML = "";

    options.forEach((item) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.textContent = item.county;

      button.addEventListener("click", () => {
        answerQuiz(button, item.county);
      });

      $("quiz-options").appendChild(button);
    });

    $("quiz-next").textContent = "下一題";
  }

  function answerQuiz(button, selected) {
    if (quizAnswered) return;

    quizAnswered = true;

    const buttons = $("quiz-options").querySelectorAll("button");

    buttons.forEach((item) => {
      item.disabled = true;

      if (item.textContent === currentAnswer) {
        item.classList.add("correct");
      }
    });

    if (selected === currentAnswer) {
      quizScore += 10;
      $("quiz-feedback").textContent = "🎉 答對了！獲得 10 分！";
      $("quiz-feedback").style.color = "#36834d";

      try {
        if (typeof toggleSaveCounty === "function") {
          if (typeof isCountySaved !== "function" || !isCountySaved(currentAnswer)) {
            toggleSaveCounty(currentAnswer);
          }
        }
      } catch (error) {
        console.warn("收藏縣市功能未能執行：", error);
      }
    } else {
      button.classList.add("wrong");
      $("quiz-feedback").textContent = "再接再厲！正確答案是「" + currentAnswer + "」";
      $("quiz-feedback").style.color = "#bd5555";
    }

    $("quiz-score").textContent = "得分：" + quizScore;
  }

  $("quiz-next").addEventListener("click", startQuiz);

  // =====================================
  // 2. 美食記憶翻牌
  // =====================================
  function startMemory() {
    const grid = $("memory-grid");

    const cards = [...foodEmojis, ...foodEmojis]
      .map((emoji, index) => ({
        emoji,
        id: index
      }))
      .sort(() => Math.random() - 0.5);

    memoryCards = cards;
    flippedCards = [];
    matchedPairs = 0;
    memoryLocked = false;

    $("memory-count").textContent = "配對：0 / 6";
    grid.innerHTML = "";

    cards.forEach((card, index) => {
      const button = document.createElement("button");

      button.className = "memory-card";
      button.textContent = "❓";
      button.dataset.index = index;

      button.addEventListener("click", () => {
        flipCard(button, card);
      });

      grid.appendChild(button);
    });
  }

  function flipCard(button, card) {
    if (
      memoryLocked ||
      button.classList.contains("flipped") ||
      button.classList.contains("matched")
    ) return;

    button.textContent = card.emoji;
    button.classList.add("flipped");

    flippedCards.push({ button, card });

    if (flippedCards.length === 2) {
      memoryLocked = true;

      const [first, second] = flippedCards;

      if (first.card.emoji === second.card.emoji) {
        first.button.classList.add("matched");
        second.button.classList.add("matched");

        first.button.classList.remove("flipped");
        second.button.classList.remove("flipped");

        matchedPairs++;

        $("memory-count").textContent = "配對：" + matchedPairs + " / 6";

        flippedCards = [];
        memoryLocked = false;

        if (matchedPairs === 6) {
          setTimeout(() => {
            alert("🎉 恭喜！你完成所有美食配對！");
          }, 300);
        }
      } else {
        setTimeout(() => {
          first.button.textContent = "❓";
          second.button.textContent = "❓";

          first.button.classList.remove("flipped");
          second.button.classList.remove("flipped");

          flippedCards = [];
          memoryLocked = false;
        }, 850);
      }
    }
  }

  $("memory-restart").addEventListener("click", startMemory);

  // =====================================
  // 3. 今日美食扭蛋
  // =====================================
  function getFoodEmojiByItem(item) {
    const text = `${item.food} ${item.encore || ""}`;
    if (/冰|餅|糕|糖|奶茶|牛乳|甜|豆花/.test(text)) return "🧋";
    if (/湯|粥|羹|麵線/.test(text)) return "🍲";
    if (/飯|便當|米粉|粄條|肉圓|豬腳/.test(text)) return "🍚";
    if (/包子|阿給|三明治|蔥油餅|豆干/.test(text)) return "🥟";
    return "🍜";
  }

  function renderGachaResult(ball, item) {
    const displayCounty = item.county.replace("臺", "台");
    const emoji = getFoodEmojiByItem(item);

    ball.innerHTML = "";
    if (item.img) {
      const img = document.createElement("img");
      img.src = item.img;
      img.alt = `${displayCounty}・${item.food}`;
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "cover";
      img.style.borderRadius = "50%";
      img.onerror = () => {
        ball.innerHTML = "";
        ball.textContent = emoji;
      };
      ball.appendChild(img);
    } else {
      ball.textContent = emoji;
    }
  }

  $("gacha-spin").addEventListener("click", () => {
    const data = getFoodData();

    if (!data.length) {
      $("gacha-name").textContent = "找不到美食資料！";
      return;
    }

    const button = $("gacha-spin");
    const ball = $("gacha-result");

    button.disabled = true;
    ball.innerHTML = "";
    ball.textContent = GACHA_IDLE_ICON;
    ball.classList.add("spinning");

    $("gacha-name").textContent = "正在尋找今日美食……";
    $("gacha-county").textContent = "";

    setTimeout(() => {
      const result = randomItem(data);
      const displayCounty = result.county.replace("臺", "台");

      ball.classList.remove("spinning");
      renderGachaResult(ball, result);

      $("gacha-name").textContent = `${displayCounty}・${result.food}`;
      $("gacha-county").textContent = "📍 推薦縣市：" + displayCounty;

      if (typeof selectCounty === "function") {
        selectCounty(result.county, false);
      }

      button.disabled = false;
      button.textContent = "再抽一次";
      button.dataset.county = result.county;
    }, 1000);
  });

  startMemory();
})();