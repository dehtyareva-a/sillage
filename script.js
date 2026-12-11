// Коллекция в порядке показа. Цена и объём принадлежат конкретному аромату.
const perfumes = [
  {
    id: "blanche",
    name: "Blanche",
    theme: {
      background: "#BEB3A5", glow: "#F2EEE6", text: "#463D34", title: "#887B6D",
      mid: "#D6CDBF", edge: "#B4A898", muted: "#41352C", rule: "#463D345C",
      shadow: "#392C205E", "button-surface": "#463D34", "button-text": "#FBF6ED",
    },
    translation: "Белая вуаль",
    image: "blanche.webp",
    notes: { top: "Белый мускус", heart: "Ирис", base: "Хлопок" },
    description: "Нежный аромат чистоты, лёгкости и невесомого прикосновения.",
    volume: 50,
    price: 7900,
  },
  {
    id: "santal",
    name: "Santal",
    theme: {
      background: "#755039", glow: "#8D6850", text: "#FFF0DB", title: "#E8C9A3",
      mid: "#79553D", edge: "#6A4632", muted: "#FFF0DB", rule: "#FFF0DB66",
      shadow: "#271508B8", "button-surface": "#FFF0DB", "button-text": "#462B1B",
    },
    translation: "Тёплый шёлк",
    image: "santal.webp",
    notes: { top: "Сандал", heart: "Ваниль", base: "Амбра" },
    description: "Мягкое древесное тепло, окутывающее словно дорогой шёлк.",
    volume: 50,
    price: 9400,
  },
  {
    id: "noir",
    name: "Noir",
    theme: {
      background: "#101012", glow: "#444447", text: "#E0DEDA", title: "#99999D",
      mid: "#232326", edge: "#09090B", muted: "#CBC9C7", rule: "#E0DEDA57",
      shadow: "#060607CD", "button-surface": "#E0DEDA", "button-text": "#101012",
    },
    translation: "После полуночи",
    image: "noir.webp",
    notes: { top: "Чёрный перец", heart: "Кожа", base: "Уд" },
    description: "Глубокий, загадочный аромат с выразительным тёмным характером.",
    volume: 50,
    price: 11200,
  },
  {
    id: "velours",
    name: "Velours",
    theme: {
      background: "#31121D", glow: "#98606B", text: "#F5EDE5", title: "rgb(227 192 195 / 78%)",
      mid: "#54202D", edge: "#220D15", muted: "#E3C0C3", rule: "rgb(227 192 195 / 32%)",
      shadow: "rgb(26 8 15 / 78%)", "button-surface": "#F5EDE5", "button-text": "#31121D",
    },
    translation: "Бархат",
    image: "velours.webp",
    notes: { top: "Вишня", heart: "Роза", base: "Пачули" },
    // Символы \n сохраняют утверждённые переносы VELOURS на широком экране.
    description: "Глубокий аромат,\nкоторый остаётся в памяти\nдольше слов.",
    volume: 50,
    price: 8900,
  },
  {
    id: "rosee",
    name: "Rosée",
    theme: {
      background: "#B27C8D", glow: "#F2D9DF", text: "#381522", title: "#FFF0F1",
      mid: "#CE9EAD", edge: "#C593A2", muted: "#391726", rule: "#64334666",
      shadow: "#5227396B", "button-surface": "#643346", "button-text": "#FFF0F1",
    },
    translation: "Утренняя роса",
    image: "rosee.webp",
    notes: { top: "Белый чай", heart: "Пион", base: "Роза" },
    description: "Невесомая свежесть цветов, пробуждающихся в утреннем свете.",
    volume: 50,
    price: 8200,
  },
  {
    id: "ambre",
    name: "Ambre",
    theme: {
      background: "#785024", glow: "#926838", text: "#FFF0D6", title: "#F0D5A5",
      mid: "#7E572B", edge: "#6B471F", muted: "#FFF0D6", rule: "#FFF0D666",
      shadow: "#2C1908BC", "button-surface": "#FFF0D6", "button-text": "#56340F",
    },
    translation: "Тёплое сияние",
    image: "ambre.webp",
    notes: { top: "Шафран", heart: "Амбра", base: "Бензоин" },
    description: "Золотистое тепло, раскрывающееся мягким чувственным шлейфом.",
    volume: 50,
    price: 10500,
  },
  {
    id: "brume",
    name: "Brume",
    theme: {
      background: "#526779", glow: "#657B8D", text: "#F2F7FC", title: "#DDE8EF",
      mid: "#556B7D", edge: "#465B6C", muted: "#F2F7FC", rule: "#DDE8EF70",
      shadow: "#132330BD", "button-surface": "#F2F7FC", "button-text": "#304858",
    },
    translation: "Дымка",
    image: "brume.webp",
    notes: { top: "Можжевельник", heart: "Озон", base: "Кедр" },
    description: "Прохладное дыхание воздуха и загадочная прозрачность утреннего тумана.",
    volume: 50,
    price: 7500,
  },
  {
    id: "figue",
    name: "Figue",
    theme: {
      background: "#414B2C", glow: "#5A6444", text: "#F1F1DC", title: "#D4D9BD",
      mid: "#485234", edge: "#384227", muted: "#EDEED9", rule: "#D4D9BD63",
      shadow: "#131A09BA", "button-surface": "#F1F1DC", "button-text": "#313C22",
    },
    translation: "Тихий сад",
    image: "figue.webp",
    notes: { top: "Зелёные листья", heart: "Инжир", base: "Ветивер" },
    description: "Аромат уединённого сада, наполненного зеленью и мягким солнечным теплом.",
    volume: 50,
    price: 8600,
  },
  {
    id: "cacao",
    name: "Cacao",
    theme: {
      background: "#281710", glow: "#947060", text: "#F3E2D4", title: "#C8AA98",
      mid: "#4D2E22", edge: "#1C0F0B", muted: "#E6CFC1", rule: "#F3E2D457",
      shadow: "#180C08BD", "button-surface": "#F3E2D4", "button-text": "#281710",
    },
    translation: "Горький шоколад",
    image: "cacao.webp",
    notes: { top: "Какао", heart: "Табак", base: "Бобы тонка" },
    description: "Насыщенный аромат тёмного шоколада с глубоким бархатистым шлейфом.",
    volume: 50,
    price: 9800,
  },
  {
    id: "lune",
    name: "Lune",
    theme: {
      background: "#62616B", glow: "#777683", text: "#FFFFFF", title: "#E5E3EC",
      mid: "#676671", edge: "#565560", muted: "#F8F7FC", rule: "#E5E3EC70",
      shadow: "#171721BD", "button-surface": "#F5F4F9", "button-text": "#3F3C4B",
    },
    translation: "Лунный свет",
    image: "lune.webp",
    notes: { top: "Лаванда", heart: "Фиалка", base: "Мускус" },
    description: "Тихий и невесомый аромат, сотканный из прохлады лунного света.",
    volume: 50,
    price: 10900,
  },
  {
    id: "minuit",
    name: "Minuit",
    theme: {
      background: "#0C162C", glow: "#435781", text: "#E2E9F5", title: "#ACBBD9",
      mid: "#1B2946", edge: "#080D1C", muted: "#D0DBEF", rule: "#ACBBD966",
      shadow: "#050B1DBD", "button-surface": "#E2E9F5", "button-text": "#13213C",
    },
    translation: "Полночь",
    image: "minuit.webp",
    notes: { top: "Бергамот", heart: "Ладан", base: "Кедр" },
    description: "Элегантный аромат ночного города, скрывающий глубину и загадочность.",
    volume: 50,
    price: 12500,
  },
  {
    id: "nacre",
    name: "Nacre",
    theme: {
      background: "#BDB3AF", glow: "#F3EBE8", text: "#4C3D37", title: "#91847C",
      mid: "#DFD2CE", edge: "#C0B0AA", muted: "#4D3D36", rule: "#62534D63",
      shadow: "#49353058", "button-surface": "#62534D", "button-text": "#F3EBE8",
    },
    translation: "Перламутр",
    image: "nacre.webp",
    notes: { top: "Нероли", heart: "Кашемир", base: "Белая амбра" },
    description: "Утончённая композиция с мягким сиянием и деликатным чувственным шлейфом.",
    volume: 50,
    price: 11800,
  },
];

const bottleDirectory = "assets/images/perfumes/optimized/";
const thumbnailDirectory = "assets/images/perfumes/thumbnails/";
const priceFormat = new Intl.NumberFormat("ru-RU");
const productsById = new Map(perfumes.map((perfume) => [perfume.id, perfume]));
const CART_STORAGE_KEY = "sillage-cart";
const FAVORITES_STORAGE_KEY = "sillage-favorites";
// Даже испорченные сохранения не должны выводить сумму за пределы точного счёта.
const CART_QUANTITY_LIMIT = Math.floor(Number.MAX_SAFE_INTEGER /
  (perfumes.length * Math.max(...perfumes.map((perfume) => perfume.price))));
const FLY_DURATION = 850;
const FLY_STEPS = 30;
const CART_ACCENT_DURATION = 300;
const AUTOPLAY_INTERVAL = 4200;
const BOTTLE_PREPARATION_TIMEOUT = 5000;
const BOTTLE_PRELOAD_TIMEOUT = 15000;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
// Та же граница, на которой CSS переводит экран в режим обычной прокрутки.
const scrollingLayout = window.matchMedia("(max-width: 800px), (max-height: 480px)");
const precisePointer = window.matchMedia("(any-pointer: fine)");
const parallaxPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const PARALLAX_SMOOTHING = 0.075;
const PARALLAX_FRAME_TIME = 1000 / 60;
const PARALLAX_REST_THRESHOLD = 0.001;
const PARALLAX_BOTTLE_X = 22;
const PARALLAX_BOTTLE_Y = 14;
const PARALLAX_BOTTLE_ROTATION = 2;
const PARALLAX_TITLE_X = 9;
const PARALLAX_TITLE_Y = 5;
const PARALLAX_SHADOW_X = 7;
const wheelThreshold = 70;
const wheelQuietTime = 180;
const wheelLinePixels = 16;
const swipeDistance = 60;
const swipeHorizontalRatio = 1.5;
const swipeVerticalSlop = 12;
const swipeClickWindow = 400;

const travelPercent = 34;
const tiltDegrees = 7;
const exitTiming = { duration: 380, easing: "cubic-bezier(.45, 0, .55, 1)", fill: "both" };
const enterTiming = { duration: 820, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" };
const restingFrame = { transform: "translateX(0) rotate(0deg)", opacity: 1 };
const fadedShadow = 0.72;
const titleExitTiming = { duration: 320, easing: "cubic-bezier(.5, 0, .75, 0)", fill: "both" };
const titleEnterTiming = { duration: 820, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "both" };
const titleExitStagger = 16;
const titleEnterStagger = 34;
const letterAtRest = { transform: "translateY(0)" };
const letterBelowMask = { transform: "translateY(105%)" };
const titleSegmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter("fr", { granularity: "grapheme" })
  : null;
const infoExitTiming = { duration: 260, easing: "ease-in", fill: "both" };
const infoEnterTiming = { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" };
const infoTravel = 12;
const noteStagger = 40;
const infoAtRest = { transform: "translateY(0)", opacity: 1 };
const infoAbove = { transform: `translateY(${-infoTravel}px)`, opacity: 0 };
const infoBelow = { transform: `translateY(${infoTravel}px)`, opacity: 0 };

const INTRO_EASING = "cubic-bezier(.22, 1, .36, 1)";
const INTRO_LAYERS = {
  header: { delay: 0, duration: 650, y: -15 },
  bottle: { delay: 250, duration: 1100, y: 45, scale: 0.93 },
  shadow: { delay: 250, duration: 1100, y: 0 },
  info: { delay: 650, duration: 650, y: 16 },
  footer: { delay: 850, duration: 650, y: 15 },
};
const INTRO_TITLE_TIMING = { delay: 150, duration: 850, easing: titleEnterTiming.easing, fill: "backwards" };
const INTRO_TITLE_STAGGER = 45;
const INTRO_MOBILE_DISTANCE = 0.65;

const showcase = document.querySelector(".showcase");
const collection = document.querySelector(".collection");
const fragrance = document.querySelector(".fragrance");
const siteTitle = document.title;
const title = document.querySelector("#fragrance-title");
let bottle = document.querySelector(".fragrance__bottle");
const shadow = document.querySelector(".fragrance__shadow");
const translation = document.querySelector(".fragrance__translation .fragrance__info-value");
const description = document.querySelector(".fragrance__description");
const noteValues = [...document.querySelectorAll(".fragrance__notes .fragrance__info-value")];
const [topNote, heartNote, baseNote] = noteValues;
const volume = document.querySelector(".fragrance__volume");
const price = document.querySelector(".fragrance__price");
const fragranceNumber = document.querySelector("#fragrance-number");
const fragranceNumberText = document.querySelector("#fragrance-number-text");
const footerNumber = document.querySelector("#footer-number");
const footerNumberText = document.querySelector("#footer-number-text");
const perfumeTotal = document.querySelector("#perfume-total");
const status = document.querySelector("#perfume-status");
const autoplayButton = document.querySelector(".site-footer__autoplay");
const addCartButton = document.querySelector("#add-to-cart");
const cartButton = document.querySelector("#open-cart");
const cartCount = document.querySelector("#cart-count");
const favoritesButton = document.querySelector("#open-favorites");
const favoriteToggle = document.querySelector("#toggle-favorite");
const shopStatus = document.querySelector("#shop-status");
const shopDialog = document.querySelector("#shop-dialog");
const shopPanel = shopDialog.querySelector(".shop-panel");
const shopClose = shopDialog.querySelector(".shop-panel__close");
const shopTitle = shopDialog.querySelector("#shop-title");
const shopCount = shopDialog.querySelector("#shop-count");
const shopList = shopDialog.querySelector(".shop-panel__list");
const shopScroll = shopDialog.querySelector(".shop-panel__scroll");
const shopEmpty = shopDialog.querySelector(".shop-panel__empty");
const shopEmptyText = shopDialog.querySelector("#shop-empty-text");
const shopFooter = shopDialog.querySelector(".shop-panel__footer");
const shopTotal = shopDialog.querySelector("#shop-total");
const shopMessage = shopDialog.querySelector(".shop-panel__message");
const panelStatus = shopDialog.querySelector("#shop-panel-status");
const shopItemTemplate = document.querySelector("#shop-item");

const unsavedShopKeys = new Set();
let cart = restoreCart() ?? new Map();
let favorites = restoreFavorites() ?? new Set();
let shopMode = null;
let shopOpener = null;
let shopClosing = false;
let cartAccent = null;
const cartFlights = new Set();

const selector = document.querySelector(".selector");
const thumbnailViewport = document.querySelector(".selector__viewport");
const thumbnailList = document.querySelector(".selector__list");
const thumbnailTemplate = document.querySelector("#perfume-thumbnail");
const previousButton = document.querySelector("#perfume-prev");
const nextButton = document.querySelector("#perfume-next");

// Индексы начинаются с нуля: индекс 3 — четвёртая позиция в коллекции.
let currentIndex = 3;
let introActive = document.documentElement.dataset.intro === "pending";
let releaseIntroWait;
let introTitleMask;
const introAnimations = new Set();
const introEvents = new AbortController();
let isAnimating = false;
let transitionIndex = null;
let pendingSelection = null;
const activeAnimations = new Set();
let carouselFrame = 0;
let carouselWidth = 0;
let focusCarouselSelection = false;
let autoplayEnabled = false;
let floatingEnabled = true;
let autoplayTimer = null;
let autoplayDueAt = 0;
let autoplaySelection = null;
let wheelPixels = 0;
let wheelGestureLocked = false;
let wheelGestureBlocked = false;
let wheelGestureTimer = 0;
let swipeGesture = null;
let swipeClickGuard = null;
const parallax = {
  x: 0, y: 0,
  targetX: 0, targetY: 0,
  pointer: null, bounds: null,
  frame: 0, lastFrameTime: 0,
};

// Один элемент на аромат. Само создание элемента пока не отправляет запрос.
const bottleWidth = Number(bottle.getAttribute("width"));
const bottleHeight = Number(bottle.getAttribute("height"));
const bottleImages = perfumes.map((perfume, index) => {
  const image = index === currentIndex ? bottle : new Image(bottleWidth, bottleHeight);
  image.className = "fragrance__bottle";
  image.alt = `Флакон парфюмерной воды ${perfume.name}`;
  return image;
});

// Рядом с VELOURS сначала идут NOIR и ROSÉE, затем более далёкие позиции.
const bottlePreloadQueue = new Set(perfumes.map((_, index) => index)
  .filter((index) => index !== currentIndex)
  .sort((a, b) => Math.abs(a - currentIndex) - Math.abs(b - currentIndex)));
let bottlePreloadReady = false;
let bottlePreloadActive = null;

function preloadNextBottle() {
  if (!bottlePreloadReady || bottlePreloadActive || isAnimating || document.hidden) return;
  const [index] = bottlePreloadQueue;
  if (index === undefined) return;
  bottlePreloadQueue.delete(index);
  const image = bottleImages[index];
  bottlePreloadActive = image;
  image.fetchPriority = "low";
  function finish() {
    clearTimeout(timeout);
    image.removeEventListener("load", finish);
    image.removeEventListener("error", finish);
    bottlePreloadActive = null;
    preloadNextBottle();
  }
  image.addEventListener("load", finish);
  image.addEventListener("error", finish);
  const timeout = setTimeout(() => {
    // Если пользователь уже выбрал этот флакон, запрос принадлежит подготовке перехода.
    if (image.fetchPriority === "low") image.removeAttribute("src");
    finish();
  }, BOTTLE_PRELOAD_TIMEOUT);
  image.src = bottleDirectory + perfumes[index].image;
}

const thumbnails = perfumes.map((perfume, index) => {
  const item = thumbnailTemplate.content.firstElementChild.cloneNode(true);
  const button = item.querySelector("button");
  const image = item.querySelector("img");

  button.setAttribute("aria-label", `Выбрать аромат ${perfume.name} — ${perfume.translation}`);
  image.src = thumbnailDirectory + perfume.image;
  item.querySelector("span").textContent = perfume.name;
  button.addEventListener("click", () => {
    // Уже выделенная миниатюра не создаёт ещё один переход.
    if (index !== currentIndex) selectPerfume(index);
    else stopAutoplay();
  });

  return { item, button };
});

function syncCarouselVisibility(requestFocus = false) {
  const { left, right } = thumbnailViewport.getBoundingClientRect();
  const focused = document.activeElement;
  const selected = thumbnails[currentIndex];
  const hasCarouselFocus = selector.contains(focused) && !focused.disabled;
  if (requestFocus) focusCarouselSelection = true;
  else if (!hasCarouselFocus) focusCarouselSelection = false;

  let focusIsClipped = false;
  for (const { item, button } of thumbnails) {
    const bounds = item.getBoundingClientRect();
    // Учитываем дробные пиксели сетки. Частично скрытые кнопки тоже исключаем из Tab.
    const clipped = bounds.left < left - 0.5 || bounds.right > right + 0.5;
    if (clipped && button === focused) focusIsClipped = true;
    if (item.inert !== clipped) item.inert = clipped;
  }

  if (focusIsClipped) focusCarouselSelection = true;
  if (focusCarouselSelection && !selected.item.inert) {
    selected.button.focus({ preventScroll: true });
    focusCarouselSelection = false;
  } else if (focusIsClipped || (requestFocus && !hasCarouselFocus)) {
    // Если нужная миниатюра ещё едет к окну, оставляем фокус на доступной стрелке.
    const availableArrow = nextButton.disabled ? previousButton : nextButton;
    availableArrow.focus({ preventScroll: true });
  }
}

function followCarouselMotion() {
  carouselFrame = 0;
  syncCarouselVisibility();
  if (thumbnailList.getAnimations().some((animation) => animation.transitionProperty === "transform")) {
    carouselFrame = requestAnimationFrame(followCarouselMotion);
  }
}

function updateCarousel({ animate = true, moveFocus = false } = {}) {
  const viewport = thumbnailViewport.getBoundingClientRect();
  const items = thumbnails.map(({ item }) => item.getBoundingClientRect());
  const first = items[0];
  const selected = items[currentIndex];
  const maxOffset = Math.max(0, items.at(-1).right - first.left - viewport.width);
  const centeredOffset = selected.left - first.left + (selected.width - viewport.width) / 2;
  // Привязываем окно к границе позиции, чтобы даже при чётном числе колонок были видны целые миниатюры.
  const nearestStart = items.reduce((best, item) => {
    const start = item.left - first.left;
    return Math.abs(start - centeredOffset) < Math.abs(best - centeredOffset) ? start : best;
  }, 0);
  const offset = Math.min(maxOffset, Math.max(0, nearestStart));

  carouselWidth = viewport.width;
  thumbnailList.toggleAttribute("data-motion", animate);
  thumbnails.forEach(({ button }, index) => {
    if (index === currentIndex) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  thumbnailList.style.transform = `translateX(${-offset}px)`;

  cancelAnimationFrame(carouselFrame);
  syncCarouselVisibility(moveFocus);
  // Фокус и Tab следуют за фактически видимыми позициями, пока движется лента.
  carouselFrame = animate && !reducedMotion.matches ? requestAnimationFrame(followCarouselMotion) : 0;
}

// Имена оттенков совпадают с окончаниями переменных в CSS.
function applyTheme(theme) {
  const rootStyle = document.documentElement.style;
  for (const [role, color] of Object.entries(theme)) {
    rootStyle.setProperty(`--color-${role}`, color);
  }
}

function renderPerfume() {
  const perfume = perfumes[currentIndex];
  const number = String(currentIndex + 1).padStart(2, "0");

  translation.textContent = perfume.translation;
  topNote.textContent = perfume.notes.top;
  heartNote.textContent = perfume.notes.heart;
  baseNote.textContent = perfume.notes.base;
  volume.textContent = `${perfume.volume} мл`;
  price.textContent = formatShopPrice(perfume.price);

  description.replaceChildren();
  perfume.description.split("\n").forEach((line, index) => {
    // На телефоне CSS скрывает <br>, а пробел отделяет соседние части фразы.
    if (index > 0) description.append(document.createElement("br"));
    description.append(index === 0 ? line : " " + line);
  });

  fragranceNumber.textContent = number;
  footerNumber.textContent = number;
  perfumeTotal.textContent = perfumes.length;
  // Видимые цифры анимируются отдельно. Диктор получает полную фразу без aria-live.
  const ordinal = `Аромат ${currentIndex + 1} из ${perfumes.length}`;
  fragranceNumberText.textContent = `Коллекция, ${ordinal.toLowerCase()}`;
  footerNumberText.textContent = ordinal;

  // Стартовый аромат сохраняет заданный в HTML заголовок страницы.
  document.title = perfume.id === "velours" ? siteTitle : `SILLAGE — ${perfume.name.toUpperCase()}`;
  previousButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === perfumes.length - 1;
  updateProductControls();
}

function commitPerfume({ index, focusThumbnail, source }, nextBottle) {
  const focusedElement = document.activeElement;
  bottle.replaceWith(nextBottle);
  bottle = nextBottle;
  currentIndex = index;
  renderPerfume();

  // Переводим фокус при клавиатурном выборе или когда нажатая стрелка отключилась.
  const arrowDisabled = (focusedElement === previousButton && previousButton.disabled) ||
    (focusedElement === nextButton && nextButton.disabled);
  updateCarousel({ moveFocus: arrowDisabled || (focusThumbnail && selector.contains(focusedElement)) });

  // Диктор сообщает о ручном выборе, не прерывая чтение при каждом автопереходе.
  if (source !== "autoplay") {
    const perfume = perfumes[currentIndex];
    status.textContent = `Выбран аромат ${perfume.name} — ${perfume.translation}. ${currentIndex + 1} из ${perfumes.length}.`;
  }
}

async function prepareBottle(index, signal) {
  if (signal?.aborted) throw signal.reason;

  const image = bottleImages[index];
  bottlePreloadQueue.delete(index);
  image.fetchPriority = "high";
  // Уже запущенная фоновая загрузка использует тот же элемент и тот же URL.
  if (!image.getAttribute("src") || (image.complete && !image.naturalWidth)) {
    image.src = bottleDirectory + perfumes[index].image;
  }

  let timeout;
  let onAbort;
  let onImageSettled;
  const limit = new Promise((_, reject) => {
    onAbort = () => {
      reject(signal.reason);
      if (image === bottlePreloadActive) {
        // Отменённый автовыбор оставляет начатую фоновую загрузку в её слоте.
        image.fetchPriority = "low";
      } else if (image !== bottle && !image.complete) {
        image.removeAttribute("src");
      }
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    timeout = setTimeout(() => {
      reject(new Error("Истекло время подготовки изображения флакона"));
      // Сбрасываем источник просроченного флакона, освобождая этот элемент от запроса.
      // При следующем ручном выборе путь восстановится. Видимый флакон сохраняем.
      if (image !== bottle) image.removeAttribute("src");
    }, BOTTLE_PREPARATION_TIMEOUT);
  });

  try {
    if (typeof image.decode === "function") {
      await Promise.race([image.decode(), limit]);
    } else if (!image.complete) {
      // В браузере без decode() оба события подчиняются тому же ограничению.
      const loaded = new Promise((resolve) => {
        onImageSettled = resolve;
        image.addEventListener("load", onImageSettled);
        image.addEventListener("error", onImageSettled);
      });
      await Promise.race([loaded, limit]);
    }
    if (!image.naturalWidth) throw new Error("Не удалось загрузить изображение флакона");
    return image;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", onAbort);
    if (onImageSettled) {
      image.removeEventListener("load", onImageSettled);
      image.removeEventListener("error", onImageSettled);
    }
  }
}

async function playMotion(element, frames, timing) {
  const animation = element.animate(frames, timing);
  activeAnimations.add(animation);
  return animation.finished;
}

function splitTitleLetters(heading) {
  const word = heading.firstChild;
  const segments = titleSegmenter
    ? Array.from(titleSegmenter.segment(word.data), ({ segment }) => segment)
    : Array.from(word.data);
  const range = document.createRange();
  const headingLeft = heading.getBoundingClientRect().left;
  const fontSize = parseFloat(getComputedStyle(heading).fontSize);
  const mask = document.createElement("span");
  mask.className = "fragrance__title-mask";
  mask.setAttribute("aria-hidden", "true");

  // Измеряем позиции в набранном цельном слове, чтобы учесть межбуквенные пары.
  let offset = 0;
  const letters = segments.map((segment) => {
    range.setStart(word, offset);
    offset += segment.length;
    range.setEnd(word, offset);
    const left = (range.getBoundingClientRect().left - headingLeft) / fontSize;
    const letter = document.createElement("span");
    letter.className = "fragrance__title-letter";
    letter.style.setProperty("--letter-offset", `${left}em`);
    letter.textContent = segment;
    mask.append(letter);
    return letter;
  });

  // Экранный диктор продолжает читать исходное слово. Маска видна только во время движения.
  heading.append(mask);
  heading.dataset.titleMotion = "";
  return letters;
}

function playTitleLetters(letters, frames, timing, stagger, play = playMotion) {
  return Promise.all(letters.map((letter, index) =>
    play(letter, frames, { ...timing, delay: (timing.delay ?? 0) + index * stagger })
  ));
}

function finishIntro() {
  if (!introActive) return;
  introActive = false;
  introEvents.abort();
  releaseIntroWait?.();
  releaseIntroWait = undefined;
  introAnimations.forEach((animation) => animation.cancel());
  introAnimations.clear();
  if (introTitleMask) {
    introTitleMask.remove();
    introTitleMask = undefined;
    delete title.dataset.titleMotion;
  }
  delete document.documentElement.dataset.intro;
  showcase.dataset.motionReady = "";
  if (autoplayEnabled) {
    autoplayDueAt = performance.now() + AUTOPLAY_INTERVAL;
    scheduleAutoplay();
  }
}

function loadIntroFonts() {
  if (!document.fonts?.load) return [];
  // Загружаем три семейства сцены. Глобальный fonts.ready может ждать остальную страницу.
  return [title, description, selector].map((element) => {
    const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(element);
    return document.fonts.load(`${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`, element.textContent);
  });
}

async function playIntro() {
  if (!introActive) return;
  const root = document.documentElement;
  // Если ранняя страховка сняла скрытие, не прячем уже показанную страницу повторно.
  const pending = new MutationObserver(() => {
    if (!root.hasAttribute("data-intro")) finishIntro();
  });
  pending.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
  try {
    if (root.dataset.intro !== "pending" || reducedMotion.matches || document.hidden) return;
    const interrupted = new Promise((resolve) => { releaseIntroWait = resolve; });
    await Promise.race([Promise.all([prepareBottle(currentIndex, introEvents.signal), ...loadIntroFonts()]), interrupted]);
    if (!introActive || root.dataset.intro !== "pending" || reducedMotion.matches || document.hidden) return;

    const start = document.timeline.currentTime;
    async function play(element, frames, timing) {
      const animation = element.animate(frames, timing);
      introAnimations.add(animation);
      if (start !== null) animation.startTime = start;
      return animation.finished;
    }

    const letters = splitTitleLetters(title);
    introTitleMask = letters[0].parentElement;
    const effects = [playTitleLetters(
      letters, [letterBelowMask, letterAtRest], INTRO_TITLE_TIMING, INTRO_TITLE_STAGGER, play
    )];
    const distance = scrollingLayout.matches ? INTRO_MOBILE_DISTANCE : 1;
    for (const element of showcase.querySelectorAll("[data-intro]:not([data-intro='title'])")) {
      const { delay, duration, y, scale = 1 } = INTRO_LAYERS[element.dataset.intro];
      effects.push(play(element, [
        { transform: `translateY(${y * distance}px) scale(${scale})`, opacity: 0 },
        { transform: "translateY(0) scale(1)", opacity: 1 },
      ], { delay, duration, easing: INTRO_EASING, fill: "backwards" }));
    }

    // WAAPI уже держит стартовые кадры во время задержек. Снимаем раннее CSS-скрытие.
    root.dataset.intro = "playing";
    await Promise.all(effects);
  } catch {
    // При сбое показываем обычную страницу, очищая только эффекты вступления.
  } finally {
    pending.disconnect();
    finishIntro();
  }
}

async function animateTitle(nextName, signal) {
  await playTitleLetters(
    splitTitleLetters(title), [letterAtRest, letterBelowMask], titleExitTiming, titleExitStagger
  );
  if (signal.aborted || reducedMotion.matches) return;

  title.textContent = nextName;
  // fill: both держит буквы под маской даже до истечения их задержки.
  await playTitleLetters(
    splitTitleLetters(title), [letterBelowMask, letterAtRest], titleEnterTiming, titleEnterStagger
  );
}

function playInformation(fields, frames, timing, stagger = 0) {
  return Promise.all([
    ...fields.map((field) => playMotion(field, frames, timing)),
    ...noteValues.map((note, index) => playMotion(note, frames, { ...timing, delay: index * stagger })),
  ]);
}

async function animateBottle(selection, nextBottle, signal) {
  const { index, source } = selection;
  const currentPerfume = perfumes[currentIndex];
  const nextPerfume = perfumes[index];
  const informationFields = [translation, description, fragranceNumber, footerNumber];
  // Цена и объём остаются неподвижными, если у выбранных ароматов они совпадают.
  if (currentPerfume.price !== nextPerfume.price) informationFields.push(price);
  if (currentPerfume.volume !== nextPerfume.volume) informationFields.push(volume);

  const dir = source === "autoplay" || index > currentIndex ? 1 : -1;
  const outgoingFrame = {
    transform: `translateX(${-dir * travelPercent}%) rotate(${-dir * tiltDegrees}deg)`,
    opacity: 0,
  };
  const incomingFrame = {
    transform: `translateX(${dir * travelPercent}%) rotate(${dir * tiltDegrees}deg)`,
    opacity: 0,
  };

  showcase.dataset.infoMotion = "";
  await Promise.all([
    playMotion(bottle, [restingFrame, outgoingFrame], exitTiming),
    playMotion(shadow, [{ opacity: 1 }, { opacity: fadedShadow }], exitTiming),
    playInformation(informationFields, [infoAtRest, infoAbove], infoExitTiming),
  ]);
  if (signal.aborted || (source === "autoplay" && document.hidden)) return;

  // fill удерживает старый текст скрытым между 260 мс и заменой PNG на 380 мс.
  commitPerfume(selection, nextBottle);
  if (!reducedMotion.matches) {
    await Promise.all([
      playMotion(bottle, [incomingFrame, restingFrame], enterTiming),
      playMotion(shadow, [{ opacity: fadedShadow }, { opacity: 1 }], enterTiming),
      playInformation(informationFields, [infoBelow, infoAtRest], infoEnterTiming, noteStagger),
    ]);
  }
}

async function animatePerfume(selection, nextBottle) {
  const { index } = selection;
  const perfume = perfumes[index];
  // Тема, буквы и флакон начинают меняться в одном переходе.
  document.documentElement.dataset.themeReady = "";
  applyTheme(perfume.theme);
  if (reducedMotion.matches || typeof bottle.animate !== "function") {
    title.textContent = perfume.name;
    commitPerfume(selection, nextBottle);
    return;
  }

  const transition = selection.controller ?? new AbortController();
  const motions = [
    animateBottle(selection, nextBottle, transition.signal),
    animateTitle(perfume.name, transition.signal),
  ];
  try {
    // Каждая часть переходит к появлению в свой момент. Очередь ждёт обе части.
    await Promise.all(motions);
  } catch {
    const interrupted = transition.signal.aborted;
    transition.abort();
    activeAnimations.forEach((animation) => animation.cancel());
    await Promise.allSettled(motions);
    if (!interrupted && currentIndex !== index && (selection.source !== "autoplay" || !document.hidden)) {
      commitPerfume(selection, nextBottle);
    }
  } finally {
    // Если автопереход отменён до замены, восстанавливаем выбранный аромат.
    const displayedPerfume = perfumes[currentIndex];
    if (currentIndex !== index) applyTheme(displayedPerfume.theme);
    title.textContent = displayedPerfume.name;
    delete title.dataset.titleMotion;
    activeAnimations.forEach((animation) => animation.cancel());
    activeAnimations.clear();
    delete showcase.dataset.infoMotion;
  }
}

async function processSelections(automaticSelection = null) {
  isAnimating = true;
  updateProductControls();
  try {
    while (automaticSelection || pendingSelection) {
      const selection = automaticSelection ?? pendingSelection;
      automaticSelection = null;
      pendingSelection = null;
      if (selection.index === currentIndex) continue;

      const automatic = selection.source === "autoplay";
      // Ручной шаг во время автопоказа отсчитывается от видимого товара.
      transitionIndex = automatic ? null : selection.index;
      await prepareSelection(selection);
      if (automatic) autoplaySelection = null;
    }
  } finally {
    autoplaySelection = null;
    isAnimating = false;
    transitionIndex = null;
    updateProductControls();
    scheduleAutoplay();
    preloadNextBottle();
  }
}

async function prepareSelection(selection) {
  let nextBottle;
  try {
    nextBottle = await prepareBottle(selection.index, selection.controller?.signal);
  } catch {
    if (!selection.controller?.signal.aborted && !pendingSelection && !shopDialog.open) {
      status.textContent = `Не удалось загрузить флакон ${perfumes[selection.index].name}. Попробуйте выбрать аромат ещё раз.`;
      // Без смены индекса автопоказ снова выбрал бы тот же недоступный флакон.
      if (selection.source === "autoplay") stopAutoplay();
    }
    return;
  }
  // Пока изображение готовилось, пользователь мог изменить выбор или открыть панель.
  if (pendingSelection || shopDialog.open) return;
  if (selection.source === "autoplay") {
    if (selection.controller.signal.aborted || !canAutoplay()) return;
    autoplayDueAt = performance.now() + AUTOPLAY_INTERVAL;
  }
  await animatePerfume(selection, nextBottle);
}

function selectPerfume(index, { focusThumbnail = false, source = "manual" } = {}) {
  if (shopDialog.open) return;
  if (source === "manual") {
    stopAutoplay();
    finishIntro();
  }
  if (index < 0 || index >= perfumes.length || (!isAnimating && index === currentIndex)) return;

  const selection = { index, focusThumbnail, source };
  if (source === "autoplay") {
    if (isAnimating || pendingSelection || !canAutoplay()) return;
    selection.controller = new AbortController();
    autoplaySelection = selection;
    void processSelections(selection);
    return;
  }

  // Один слот для ручного выбора. Автопоказ в эту очередь не попадает.
  pendingSelection = selection;
  if (!isAnimating) void processSelections();
}

function stepPerfume(direction, focusThumbnail = false) {
  // Быстрые нажатия считают шаги от последнего запроса даже до смены флакона.
  const from = pendingSelection?.index ?? transitionIndex ?? currentIndex;
  selectPerfume(from + direction, { focusThumbnail });
}

function updateMotionControls() {
  const reduced = reducedMotion.matches;
  const moving = floatingEnabled && !reduced;
  showcase.toggleAttribute("data-motion-paused", !floatingEnabled || document.hidden);
  autoplayButton.toggleAttribute("data-playing", moving);
  autoplayButton.disabled = reduced;

  let label = "Запустить автопоказ и парение";
  if (reduced) label = "Автоматическое движение отключено настройкой уменьшенного движения";
  else if (moving) label = autoplayEnabled ? "Приостановить автопоказ и парение" : "Приостановить парение";
  autoplayButton.setAttribute("aria-label", label);
}

function clearAutoplayTimer() {
  clearTimeout(autoplayTimer);
  autoplayTimer = null;
}

function cancelUncommittedAutoplay() {
  if (!autoplaySelection || currentIndex === autoplaySelection.index) return;
  autoplaySelection.controller.abort();
  activeAnimations.forEach((animation) => animation.cancel());
}

function canAutoplay() {
  return autoplayEnabled && !introActive && !document.hidden && !reducedMotion.matches && !shopDialog.open &&
    !collection.contains(document.activeElement);
}

function scheduleAutoplay() {
  clearAutoplayTimer();
  if (!canAutoplay() || isAnimating || pendingSelection) return;

  autoplayTimer = setTimeout(() => {
    autoplayTimer = null;
    if (!canAutoplay() || isAnimating || pendingSelection) return;

    // Запасной срок на случай сбоя загрузки. Успешный переход отсчитывается от его начала.
    autoplayDueAt = performance.now() + AUTOPLAY_INTERVAL;
    selectPerfume((currentIndex + 1) % perfumes.length, { source: "autoplay" });
  }, Math.max(0, autoplayDueAt - performance.now()));
}

function startAutoplay() {
  if (reducedMotion.matches) return;
  autoplayEnabled = true;
  autoplayDueAt = performance.now() + AUTOPLAY_INTERVAL;
  updateMotionControls();
  scheduleAutoplay();
}

function stopAutoplay() {
  autoplayEnabled = false;
  clearAutoplayTimer();
  cancelUncommittedAutoplay();
  updateMotionControls();
}

function resetWheelGesture() {
  clearTimeout(wheelGestureTimer);
  wheelGestureTimer = 0;
  wheelPixels = 0;
  wheelGestureLocked = false;
  wheelGestureBlocked = false;
}

function extendWheelGesture() {
  clearTimeout(wheelGestureTimer);
  wheelGestureTimer = setTimeout(resetWheelGesture, wheelQuietTime);
}

function isNestedScrollArea(target) {
  for (let element = target; element instanceof Element && element !== collection; element = element.parentElement) {
    const overflowsY = element.scrollHeight > element.clientHeight;
    const overflowsX = element.scrollWidth > element.clientWidth;
    if (!overflowsY && !overflowsX) continue;

    const { overflowY, overflowX } = getComputedStyle(element);
    const scrollable = /^(auto|scroll|overlay)$/;
    if ((overflowsY && scrollable.test(overflowY)) || (overflowsX && scrollable.test(overflowX))) {
      return true;
    }
  }
  return false;
}

function handleCollectionWheel(event) {
  if (shopDialog.open || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (scrollingLayout.matches || !precisePointer.matches) return;

  const page = document.scrollingElement;
  if (page.scrollHeight > page.clientHeight || isNestedScrollArea(event.target)) return;

  // Сначала читаем режим: браузер может учитывать обращение к нему при выдаче дельт.
  const { deltaMode, deltaX, deltaY } = event;
  if (Math.abs(deltaY) <= Math.abs(deltaX)) return;

  if (!wheelGestureTimer) extendWheelGesture();
  // Жест, начавшийся во время анимации, пропускаем целиком, вместе с его инерцией.
  if (isAnimating) wheelGestureBlocked = true;

  const direction = Math.sign(deltaY);
  const nextIndex = currentIndex + direction;
  const withinCollection = nextIndex >= 0 && nextIndex < perfumes.length;
  if (withinCollection && event.cancelable) event.preventDefault();
  if (wheelGestureLocked) return;

  let pixels = deltaY;
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) pixels *= wheelLinePixels;
  if (deltaMode === WheelEvent.DOM_DELTA_PAGE) pixels *= page.clientHeight;

  if (Math.sign(wheelPixels) !== direction) wheelPixels = 0;
  wheelPixels += pixels;
  if (Math.abs(wheelPixels) < wheelThreshold) return;

  wheelGestureLocked = true;
  if (!withinCollection || wheelGestureBlocked) stopAutoplay();
  else selectPerfume(nextIndex);
}

// Слушаем продолжение уже начатой серии даже за пределами коллекции.
// Этот обработчик только продлевает таймер и не отменяет обычную прокрутку.
document.addEventListener("wheel", (event) => {
  if (wheelGestureTimer && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    extendWheelGesture();
  }
}, { capture: true, passive: true });

collection.addEventListener("wheel", handleCollectionWheel, { passive: false });
scrollingLayout.addEventListener("change", resetWheelGesture);
precisePointer.addEventListener("change", resetWheelGesture);

function startSwipe(event) {
  if (shopDialog.open || event.pointerType !== "touch" || !event.isPrimary || event.button !== 0) return;

  const control = event.target.closest("button, a, input, select, textarea, summary, [contenteditable]");
  // На миниатюре разрешены и обычное нажатие, и свайп. Остальные кнопки не захватываем.
  if (control && !control.matches(".selector__pick")) return;

  swipeGesture = { id: event.pointerId, startX: event.clientX, startY: event.clientY };
}

function moveSwipe(event) {
  if (event.pointerId !== swipeGesture?.id) return;

  const deltaX = event.clientX - swipeGesture.startX;
  const deltaY = event.clientY - swipeGesture.startY;
  // Если палец явно ушёл по вертикали, этот жест остаётся прокруткой страницы.
  if (Math.abs(deltaY) >= swipeVerticalSlop && Math.abs(deltaY) > Math.abs(deltaX)) {
    swipeGesture = null;
  }
}

function endSwipe(event) {
  if (event.pointerId !== swipeGesture?.id) return;

  const deltaX = event.clientX - swipeGesture.startX;
  const deltaY = event.clientY - swipeGesture.startY;
  swipeGesture = null;
  if (Math.abs(deltaX) < swipeDistance || Math.abs(deltaX) < Math.abs(deltaY) * swipeHorizontalRatio) return;

  // Даже у края коллекции свайп не превращается в нажатие на миниатюру.
  swipeClickGuard = { id: event.pointerId, until: performance.now() + swipeClickWindow };
  stepPerfume(deltaX < 0 ? 1 : -1);
}

function cancelSwipe(event) {
  if (event.pointerId === swipeGesture?.id) swipeGesture = null;
}

function suppressSwipeClick(event) {
  if (!swipeClickGuard || performance.now() > swipeClickGuard.until || event.detail === 0) return;
  if (event.pointerType && event.pointerType !== "touch") return;
  if (event.pointerId > 0 && event.pointerId !== swipeClickGuard.id) return;

  swipeClickGuard = null;
  event.preventDefault();
  event.stopPropagation();
}

function canParallax() {
  return !introActive && parallaxPointer.matches && !scrollingLayout.matches && !reducedMotion.matches &&
    !document.hidden && !shopDialog.open;
}

function paintParallax() {
  const { x, y } = parallax;
  const style = fragrance.style;
  if (x === 0 && y === 0) {
    // В покое обёртки возвращаются к transform: none, как в исходном макете.
    style.removeProperty("--parallax-bottle");
    style.removeProperty("--parallax-title");
    style.removeProperty("--parallax-shadow");
    return;
  }

  style.setProperty("--parallax-bottle",
    `translate3d(${x * PARALLAX_BOTTLE_X}px, ${y * PARALLAX_BOTTLE_Y}px, 0) rotate(${x * PARALLAX_BOTTLE_ROTATION}deg)`);
  style.setProperty("--parallax-title",
    `translate3d(${-x * PARALLAX_TITLE_X}px, ${-y * PARALLAX_TITLE_Y}px, 0)`);
  style.setProperty("--parallax-shadow", `translateX(${x * PARALLAX_SHADOW_X}px)`);
}

function lerpParallax(current, target, amount) {
  const next = current + (target - current) * amount;
  return Math.abs(target - next) <= PARALLAX_REST_THRESHOLD ? target : next;
}

function advanceParallax(timestamp) {
  // Пересчитываем долю сближения для фактического времени между кадрами.
  const elapsed = Math.max(0, timestamp - parallax.lastFrameTime);
  const amount = 1 - (1 - PARALLAX_SMOOTHING) ** (elapsed / PARALLAX_FRAME_TIME);
  parallax.lastFrameTime = timestamp;
  parallax.x = lerpParallax(parallax.x, parallax.targetX, amount);
  parallax.y = lerpParallax(parallax.y, parallax.targetY, amount);
  paintParallax();

  const moving = parallax.x !== parallax.targetX || parallax.y !== parallax.targetY;
  parallax.frame = moving ? requestAnimationFrame(advanceParallax) : 0;
}

function scheduleParallax() {
  if (parallax.frame || (parallax.x === parallax.targetX && parallax.y === parallax.targetY)) return;
  parallax.lastFrameTime = performance.now();
  parallax.frame = requestAnimationFrame(advanceParallax);
}

function centerParallax() {
  parallax.pointer = null;
  parallax.targetX = 0;
  parallax.targetY = 0;
  scheduleParallax();
}

function resetParallax() {
  cancelAnimationFrame(parallax.frame);
  parallax.frame = 0;
  parallax.x = parallax.y = parallax.targetX = parallax.targetY = 0;
  parallax.pointer = parallax.bounds = null;
  paintParallax();
}

function updateParallaxTarget() {
  const { x, y } = parallax.pointer;
  // Измеряем неподвижную композицию, а не движущийся флакон. Кадры используют только числа.
  const bounds = parallax.bounds ??= fragrance.getBoundingClientRect();
  if (!bounds.width || !bounds.height || x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) {
    centerParallax();
    return;
  }

  parallax.targetX = Math.max(-1, Math.min(1, 2 * (x - bounds.left) / bounds.width - 1));
  parallax.targetY = Math.max(-1, Math.min(1, 2 * (y - bounds.top) / bounds.height - 1));
  scheduleParallax();
}

fragrance.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || !canParallax()) {
    if (parallax.pointer || parallax.frame) resetParallax();
    return;
  }

  parallax.pointer = { x: event.clientX, y: event.clientY };
  updateParallaxTarget();
}, { passive: true });

fragrance.addEventListener("pointerleave", centerParallax);
window.addEventListener("blur", centerParallax);
window.addEventListener("resize", () => {
  parallax.bounds = null;
  if (!canParallax()) resetParallax();
  else if (parallax.pointer) updateParallaxTarget();
});
parallaxPointer.addEventListener("change", resetParallax);
scrollingLayout.addEventListener("change", resetParallax);

// Второй палец может появиться за пределами области свайпа. Отменяем распознавание,
// сохраняя события браузера для pinch-zoom. Новое касание также снимает защиту от старого клика.
document.addEventListener("pointerdown", (event) => {
  swipeClickGuard = null;
  if (event.pointerType !== "mouse" && (parallax.pointer || parallax.frame)) resetParallax();
  if (event.pointerType === "touch" && swipeGesture && event.pointerId !== swipeGesture.id) {
    swipeGesture = null;
  }
}, { passive: true, capture: true });

for (const area of [fragrance, thumbnailViewport]) {
  area.addEventListener("pointerdown", startSwipe, { passive: true });
  area.addEventListener("pointermove", moveSwipe, { passive: true });
  area.addEventListener("pointerup", endSwipe, { passive: true });
  area.addEventListener("pointercancel", cancelSwipe, { passive: true });
  area.addEventListener("click", suppressSwipeClick, { capture: true });
}

function formatShopPrice(amount) {
  return `${priceFormat.format(amount)}\u00a0₽`;
}

function readShopStorage(key) {
  // Если сохранение не удалось, не затираем изменения в памяти старой копией.
  if (unsavedShopKeys.has(key)) return undefined;
  let value;
  try {
    value = localStorage.getItem(key);
  } catch {
    return undefined;
  }
  try {
    return JSON.parse(value);
  } catch {
    // Повреждённый JSON обрабатываем так же, как отсутствующий ключ.
    return null;
  }
}

function writeShopStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    unsavedShopKeys.delete(key);
  } catch {
    // При запрете хранения покупки остаются в памяти до закрытия страницы.
    unsavedShopKeys.add(key);
  }
}

function restoreCart() {
  const saved = readShopStorage(CART_STORAGE_KEY);
  if (saved === undefined) return undefined;
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return new Map();
  return new Map(Object.entries(saved).filter(([id, quantity]) =>
    productsById.has(id) && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= CART_QUANTITY_LIMIT
  ));
}

function restoreFavorites() {
  const saved = readShopStorage(FAVORITES_STORAGE_KEY);
  if (saved === undefined) return undefined;
  return new Set(Array.isArray(saved) ? saved.filter((id) => productsById.has(id)) : []);
}

function cartSummary() {
  let count = 0;
  let total = 0;
  for (const [id, quantity] of cart) {
    count += quantity;
    total += productsById.get(id).price * quantity;
  }
  return { count, total };
}

function announceShop(message) {
  const region = shopDialog.open ? panelStatus : shopStatus;
  region.textContent = message;
}

function updateProductControls() {
  const perfume = perfumes[currentIndex];
  favoriteToggle.setAttribute("aria-label", `Избранное — ${perfume.name.toUpperCase()}`);
  favoriteToggle.setAttribute("aria-pressed", String(favorites.has(perfume.id)));
  // Сохраняем фокус на кнопках, пока флакон и текст меняются в разное время.
  addCartButton.setAttribute("aria-disabled", String(isAnimating));
  favoriteToggle.setAttribute("aria-disabled", String(isAnimating));
}

function updateCartDisplay() {
  const summary = cartSummary();
  cartCount.textContent = summary.count;
  if (shopMode === "cart") renderShopPanel();
  return summary;
}

function changeCartQuantity(id, delta) {
  // Считаем прибавление от актуального количества даже до прихода события storage.
  cart = restoreCart() ?? cart;
  const quantity = delta === null ? 0 : (cart.get(id) ?? 0) + delta;
  if (!Number.isSafeInteger(quantity) || quantity > CART_QUANTITY_LIMIT) {
    updateCartDisplay();
    return false;
  }
  if (quantity > 0) cart.set(id, quantity);
  else cart.delete(id);

  writeShopStorage(CART_STORAGE_KEY, Object.fromEntries(cart));
  const { count, total } = updateCartDisplay();
  announceShop(`В корзине ${count} шт. Итого ${formatShopPrice(total)}.`);
  return true;
}

function updateFavoritesDisplay() {
  updateProductControls();
  if (shopMode === "favorites") renderShopPanel();
}

function changeFavorite(id, selected) {
  favorites = restoreFavorites() ?? favorites;
  const shouldAdd = selected ?? !favorites.has(id);
  if (shouldAdd) favorites.add(id);
  else favorites.delete(id);
  writeShopStorage(FAVORITES_STORAGE_KEY, [...favorites]);
  updateFavoritesDisplay();
  const name = productsById.get(id).name;
  announceShop(shouldAdd ? `Аромат ${name} добавлен в избранное.` : `Аромат ${name} удалён из избранного.`);
}

window.addEventListener("storage", (event) => {
  try {
    if (event.storageArea !== localStorage) return;
  } catch {
    return;
  }

  // null означает clear(). Читаем последнее состояние, даже если пришло старое событие.
  if (event.key === CART_STORAGE_KEY || event.key === null) {
    const savedCart = restoreCart();
    if (savedCart) {
      cart = savedCart;
      updateCartDisplay();
    }
  }
  if (event.key === FAVORITES_STORAGE_KEY || event.key === null) {
    const savedFavorites = restoreFavorites();
    if (savedFavorites) {
      favorites = savedFavorites;
      updateFavoritesDisplay();
    }
  }
});

function renderShopPanel() {
  const inCart = shopMode === "cart";
  const { count, total } = cartSummary();
  const entries = inCart ? [...cart] : [...favorites].map((id) => [id, 1]);
  const focused = document.activeElement;
  const previousRow = shopList.contains(focused) ? focused.closest(".shop-item") : null;
  const previousIndex = [...shopList.children].indexOf(previousRow);

  shopTitle.textContent = inCart ? "Корзина" : "Избранное";
  shopCount.textContent = `${inCart ? count : favorites.size} шт.`;
  shopEmpty.hidden = entries.length > 0;
  shopEmptyText.textContent = inCart ? "Ваша корзина пока пуста" : "В избранном пока ничего нет";
  shopFooter.hidden = !inCart || cart.size === 0;
  shopTotal.textContent = formatShopPrice(total);
  shopMessage.textContent = "";

  const rows = entries.map(([id, quantity]) => {
    const perfume = productsById.get(id);
    const row = shopItemTemplate.content.firstElementChild.cloneNode(true);
    row.dataset.perfumeId = id;
    row.querySelector(".shop-item__image").src = thumbnailDirectory + perfume.image;
    row.querySelector(".shop-item__name").textContent = perfume.name;
    row.querySelector(".shop-item__translation").textContent = perfume.translation;
    row.querySelector(".shop-item__unit").textContent = `${perfume.volume} мл · ${formatShopPrice(perfume.price)}`;
    row.querySelector(".shop-item__quantity").hidden = !inCart;
    row.querySelector(".shop-item__value").textContent = quantity;
    const subtotal = row.querySelector(".shop-item__subtotal");
    subtotal.hidden = !inCart;
    subtotal.textContent = formatShopPrice(perfume.price * quantity);

    const actions = [
      ["decrease", "Уменьшить количество"],
      ["increase", "Увеличить количество"],
      ["add", "Добавить в корзину"],
      ["remove", inCart ? "Удалить из корзины" : "Удалить из избранного"],
    ];
    for (const [action, label] of actions) {
      const button = row.querySelector(`[data-shop-action="${action}"]`);
      button.setAttribute("aria-label", `${label} — ${perfume.name}`);
      if (action === "add") button.hidden = inCart;
      if (action === "increase") button.disabled = quantity >= CART_QUANTITY_LIMIT;
    }
    return row;
  });
  shopList.replaceChildren(...rows);

  // После обновления списка оставляем клавиатурный фокус на той же операции, если она доступна.
  if (previousRow) {
    const row = rows.find((item) => item.dataset.perfumeId === previousRow.dataset.perfumeId) ??
      rows[Math.min(previousIndex, rows.length - 1)];
    const action = row?.querySelector(`[data-shop-action="${focused.dataset.shopAction}"]:enabled`);
    const target = action ?? row?.querySelector('[data-shop-action="remove"]') ??
      shopEmpty.querySelector("button");
    target.focus({ preventScroll: true });
  } else if (shopFooter.hidden && shopFooter.contains(focused)) {
    shopEmpty.querySelector("button").focus({ preventScroll: true });
  } else if (shopEmpty.hidden && shopEmpty.contains(focused)) {
    shopScroll.focus({ preventScroll: true });
  }
}

function openShop(mode, opener) {
  if (shopDialog.open) return;
  stopAutoplay();
  pendingSelection = null;
  swipeGesture = null;
  resetWheelGesture();
  resetParallax();
  shopMode = mode;
  shopOpener = opener;
  panelStatus.textContent = "";
  renderShopPanel();
  shopDialog.showModal();
  shopScroll.scrollTop = 0;
  // Сначала браузер фиксирует положение за экраном, затем включает переход.
  shopPanel.getBoundingClientRect();
  shopDialog.dataset.visible = "";
  shopClose.focus({ preventScroll: true });
}

async function closeShop() {
  if (!shopDialog.open || shopClosing) return;
  shopClosing = true;
  delete shopDialog.dataset.visible;
  await Promise.allSettled(shopPanel.getAnimations().map((animation) => animation.finished));
  shopDialog.close();
  shopMode = null;
  shopClosing = false;
  shopOpener?.focus({ preventScroll: true });
  shopOpener = null;
}

// Квадратичная кривая соединяет два центра через поднятую контрольную точку.
function bezierCoordinate(start, control, end, t) {
  const remaining = 1 - t;
  return remaining ** 2 * start + 2 * remaining * t * control + t ** 2 * end;
}

function accentCart() {
  cartAccent?.cancel();
  try {
    const motion = cartButton.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.12)" },
      { transform: "scale(1)" },
    ], { duration: CART_ACCENT_DURATION, easing: "ease-in-out" });
    cartAccent = motion;
    const release = () => {
      if (cartAccent === motion) cartAccent = null;
    };
    void motion.finished.then(release, release);
  } catch {
    // Данные корзины уже обновлены, акцент только визуальный.
  }
}

async function flyToCart(imageUrl, source) {
  if (reducedMotion.matches || document.hidden || !imageUrl || !source.width || !source.height) return;
  const destination = cartButton.getBoundingClientRect();
  const from = { x: source.left + source.width / 2, y: source.top + source.height / 2 };
  const to = { x: destination.left + destination.width / 2, y: destination.top + destination.height / 2 };
  const control = {
    x: (from.x + to.x) / 2,
    y: Math.max(0, Math.min(from.y, to.y) - Math.min(140, Math.abs(to.x - from.x) * 0.3 + 30)),
  };
  const endScale = Math.min(0.2, 36 / Math.max(source.width, source.height));
  const frames = Array.from({ length: FLY_STEPS + 1 }, (_, step) => {
    const t = step / FLY_STEPS;
    const x = bezierCoordinate(from.x, control.x, to.x, t) - from.x;
    const y = bezierCoordinate(from.y, control.y, to.y, t) - from.y;
    const scale = 1 + (endScale - 1) * t;
    return { transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`, opacity: 1 - 0.7 * t };
  });

  const layer = document.createElement("div");
  layer.className = "shop-flight";
  layer.setAttribute("aria-hidden", "true");
  const copy = document.createElement("img");
  copy.alt = "";
  copy.src = imageUrl;
  Object.assign(copy.style, {
    left: `${source.left}px`, top: `${source.top}px`,
    width: `${source.width}px`, height: `${source.height}px`,
  });
  layer.append(copy);
  // Полёт из избранного должен быть виден поверх top layer диалога.
  (shopDialog.open ? shopDialog : document.body).append(layer);

  let motion;
  let arrived = false;
  try {
    motion = copy.animate(frames, { duration: FLY_DURATION, easing: "cubic-bezier(.4, 0, .2, 1)" });
    cartFlights.add(motion);
    await motion.finished;
    arrived = true;
  } catch {
    // Добавление не зависит от того, удалось ли проиграть декоративный полёт.
  } finally {
    cartFlights.delete(motion);
    layer.remove();
  }
  if (arrived && !reducedMotion.matches && !document.hidden) accentCart();
}

function addToCart(perfume, image) {
  stopAutoplay();
  // Фиксируем координаты до обновления счётчика или перерисовки списка.
  const source = image.getBoundingClientRect();
  const imageUrl = image.naturalWidth ? image.currentSrc : "";
  if (changeCartQuantity(perfume.id, 1)) void flyToCart(imageUrl, source);
}

cartButton.addEventListener("click", () => openShop("cart", cartButton));
favoritesButton.addEventListener("click", () => openShop("favorites", favoritesButton));
addCartButton.addEventListener("click", () => {
  if (shopDialog.open) return;
  if (isAnimating) {
    stopAutoplay();
    return;
  }
  addToCart(perfumes[currentIndex], bottle);
});
favoriteToggle.addEventListener("click", () => {
  stopAutoplay();
  if (isAnimating || shopDialog.open) return;
  changeFavorite(perfumes[currentIndex].id);
});

shopClose.addEventListener("click", closeShop);
shopDialog.querySelector("[data-shop-close]").addEventListener("click", closeShop);
shopDialog.querySelector(".shop-dialog__shade").addEventListener("click", closeShop);
shopDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  void closeShop();
});
shopDialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const controls = [...shopPanel.querySelectorAll('button:enabled, [tabindex="0"]')]
    .filter((element) => element.getClientRects().length);
  const first = controls[0];
  const last = controls.at(-1);
  if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});
shopDialog.querySelector(".shop-panel__checkout").addEventListener("click", () => {
  shopMessage.textContent = "SILLAGE — демонстрационный проект. Оформление заказа недоступно";
});
shopList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-shop-action]");
  if (!button || shopClosing) return;
  const row = button.closest(".shop-item");
  const { perfumeId } = row.dataset;
  switch (button.dataset.shopAction) {
    case "increase": changeCartQuantity(perfumeId, 1); break;
    case "decrease": changeCartQuantity(perfumeId, -1); break;
    case "remove":
      if (shopMode === "cart") changeCartQuantity(perfumeId, null);
      else changeFavorite(perfumeId, false);
      break;
    case "add": addToCart(productsById.get(perfumeId), row.querySelector(".shop-item__image")); break;
  }
});

autoplayButton.addEventListener("click", () => {
  // Ручной выбор останавливает автопоказ, а явная пауза останавливает оба эффекта.
  floatingEnabled = !floatingEnabled;
  if (!floatingEnabled) stopAutoplay();
  else startAutoplay();
});

collection.addEventListener("focusin", stopAutoplay);
for (const control of [cartButton, favoritesButton, addCartButton, favoriteToggle]) {
  control.addEventListener("pointerdown", stopAutoplay);
  control.addEventListener("focusin", stopAutoplay);
}

document.addEventListener("visibilitychange", () => {
  updateMotionControls();
  if (document.hidden) {
    finishIntro();
    cartFlights.forEach((animation) => animation.cancel());
    resetParallax();
    clearAutoplayTimer();
    cancelUncommittedAutoplay();
  } else if (autoplayEnabled) {
    autoplayDueAt = performance.now() + AUTOPLAY_INTERVAL;
    scheduleAutoplay();
  }
  preloadNextBottle();
});

previousButton.addEventListener("click", () => stepPerfume(-1));
nextButton.addEventListener("click", () => stepPerfume(1));

// Tab, Enter и Пробел работают у обычных кнопок. Стрелки клавиатуры — внутри селектора.
selector.addEventListener("keydown", (event) => {
  if (shopDialog.open || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

  event.preventDefault();
  const direction = event.key === "ArrowLeft" ? -1 : 1;
  stepPerfume(direction, true);
});

// Если настройка изменилась в ходе движения, сразу заканчиваем текущую фазу.
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) {
    finishIntro();
    cartFlights.forEach((animation) => animation.cancel());
    cartAccent?.cancel();
    resetParallax();
    stopAutoplay();
    activeAnimations.forEach((animation) => animation.finish());
  } else {
    updateMotionControls();
  }
});

thumbnailList.dataset.interactive = "";
thumbnailList.style.setProperty("--selector-count", thumbnails.length);
thumbnailList.replaceChildren(...thumbnails.map(({ item }) => item));
applyTheme(perfumes[currentIndex].theme);
title.textContent = perfumes[currentIndex].name;
renderPerfume();
updateCarousel({ animate: false });
cartCount.textContent = cartSummary().count;
for (const button of [cartButton, favoritesButton, addCartButton, favoriteToggle]) button.disabled = false;

// При изменении ширины сразу пересчитываем ленту из новых размеров сетки.
const carouselResize = new ResizeObserver(() => {
  if (thumbnailViewport.getBoundingClientRect().width !== carouselWidth) {
    updateCarousel({ animate: false });
  }
});
carouselResize.observe(thumbnailViewport);

autoplayButton.hidden = false;
if (introActive) {
  // Захват завершает вступление до того, как прежний обработчик получит то же действие.
  for (const type of ["pointerdown", "keydown", "focusin", "click", "wheel"]) {
    document.addEventListener(type, finishIntro, { capture: true, passive: true, signal: introEvents.signal });
  }
} else {
  showcase.dataset.motionReady = "";
}
updateMotionControls();
startAutoplay();
void playIntro().then(() => {
  // Фоновые флаконы стартуют после вступления и загрузки ресурсов первого экрана.
  function startBottlePreload() {
    bottlePreloadReady = true;
    preloadNextBottle();
  }
  if (document.readyState === "complete") startBottlePreload();
  else window.addEventListener("load", startBottlePreload, { once: true });
});
