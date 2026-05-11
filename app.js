const STORAGE_KEY = "wwii-exhibit-events-v1";
const SETTINGS_KEY = "wwii-exhibit-settings-v1";
const LOGIN_KEY = "wwii-exhibit-curator";
const DEFAULT_HERO_BACKGROUND = "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1800&q=80";

const defaultSettings = {
  heroEyebrow: "An annotated museum exhibit",
  heroTitle: "World War II: Turning Points, 1939-1945",
  heroSummary: "Move through the war as a gallery visitor: read the visible annotation cards, open each date for artifacts and sources, and use the controls to advance through the story.",
  heroChecklistNote: "Images, video/audio links, and sources supported",
  heroBackground: ""
};

const seedEvents = [
  {
    id: "poland-invasion",
    date: "1939-09-01",
    title: "Germany invades Poland",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Bundesarchiv_Bild_183-S55480%2C_Polen%2C_Parade_vor_Adolf_Hitler.jpg",
    source: "https://encyclopedia.ushmm.org/content/en/article/world-war-ii-key-dates",
    annotation: "Nazi Germany attacked Poland from the west, using fast-moving aircraft, armor, and infantry. The invasion is widely treated as the beginning of World War II in Europe.",
    significance: "The attack shattered the European balance of power and showed that appeasement had failed. Britain and France had promised to defend Poland, so a regional invasion quickly became a wider European war."
  },
  {
    id: "war-declarations",
    date: "1939-09-03",
    title: "Britain and France declare war",
    category: "Diplomacy",
    image: "",
    source: "https://www.iwm.org.uk/history/how-europe-went-to-war-in-1939",
    annotation: "After Germany ignored demands to withdraw from Poland, Britain and France declared war on Germany.",
    significance: "The declarations turned the invasion of Poland into a major European war. They also revealed how treaty commitments and alliances could pull nations into a conflict once aggression crossed a line."
  },
  {
    id: "western-offensive",
    date: "1940-05-10",
    title: "Germany attacks Western Europe",
    category: "Europe",
    image: "",
    source: "https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe",
    annotation: "German forces launched attacks against the Netherlands, Belgium, Luxembourg, and France.",
    significance: "The offensive bypassed many Allied expectations and moved with stunning speed. It placed Western Europe under direct threat and led to the rapid defeat of France."
  },
  {
    id: "dunkirk",
    date: "1940-05-26",
    title: "Evacuation at Dunkirk begins",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/British_troops_line_up_on_the_beach_at_Dunkirk.jpg",
    source: "https://www.iwm.org.uk/history/what-you-need-to-know-about-the-dunkirk-evacuations",
    annotation: "Allied troops trapped near Dunkirk were evacuated across the English Channel in Operation Dynamo.",
    significance: "Dunkirk saved hundreds of thousands of Allied soldiers who could fight again later. It was not a victory in the usual sense, but it kept Britain in the war at a critical moment."
  },
  {
    id: "france-armistice",
    date: "1940-06-22",
    title: "France signs armistice with Germany",
    category: "Europe",
    image: "",
    source: "https://www.nationalww2museum.org/war/articles/fall-france-1940",
    annotation: "France agreed to an armistice after the German army overwhelmed French and British defenses.",
    significance: "The fall of France left Britain standing largely alone against Nazi Germany in Western Europe. It also divided France between occupation, collaboration, and resistance."
  },
  {
    id: "battle-britain",
    date: "1940-07-10",
    title: "Battle of Britain begins",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Supermarine_Spitfire_Mk_XVI_NR.jpg",
    source: "https://www.iwm.org.uk/history/8-things-you-need-to-know-about-the-battle-of-britain",
    annotation: "German air attacks targeted British air defenses, cities, and ports in an effort to force Britain out of the war or prepare for invasion.",
    significance: "Britain's survival mattered because it preserved an Allied base in Western Europe. The battle also showed the importance of radar, aircraft production, pilots, and civilian endurance."
  },
  {
    id: "tripartite-pact",
    date: "1940-09-27",
    title: "Axis powers formalize alliance",
    category: "Diplomacy",
    image: "",
    source: "https://www.nationalww2museum.org/war/articles/tripartite-pact",
    annotation: "Germany, Italy, and Japan signed the Tripartite Pact, strengthening the Axis alliance.",
    significance: "The pact connected wars in Europe and Asia more tightly. It warned that a conflict with one Axis power could widen into a global confrontation."
  },
  {
    id: "barbarossa",
    date: "1941-06-22",
    title: "Germany invades the Soviet Union",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Operation_Barbarossa_collage.jpg",
    source: "https://encyclopedia.ushmm.org/content/en/article/invasion-of-the-soviet-union-june-1941",
    annotation: "Operation Barbarossa opened a massive Eastern Front when Germany attacked the Soviet Union.",
    significance: "The invasion transformed the war's scale and brutality. Germany now fought a long land war against the Soviet Union, and the Eastern Front became central to the defeat of Nazi Germany."
  },
  {
    id: "atlantic-charter",
    date: "1941-08-14",
    title: "Atlantic Charter announced",
    category: "Diplomacy",
    image: "",
    source: "https://www.archives.gov/milestone-documents/atlantic-charter",
    annotation: "Franklin D. Roosevelt and Winston Churchill announced shared principles for the postwar world.",
    significance: "Although the United States had not yet entered the war, the charter showed growing cooperation with Britain. Its ideas later influenced the United Nations and postwar international order."
  },
  {
    id: "pearl-harbor",
    date: "1941-12-07",
    title: "Japan attacks Pearl Harbor",
    category: "Pacific",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/09/The_USS_Arizona_%28BB-39%29_burning_after_the_Japanese_attack_on_Pearl_Harbor_-_NARA_195617_-_Edit.jpg",
    source: "https://www.archives.gov/publications/prologue/2001/winter/crafting-day-of-infamy-speech",
    annotation: "Japanese aircraft attacked the U.S. naval base at Pearl Harbor, Hawaii, killing thousands and damaging much of the Pacific Fleet.",
    significance: "The attack brought the United States directly into World War II. It also shifted the war into a truly global conflict involving Europe, Asia, the Pacific, and the American home front."
  },
  {
    id: "us-war",
    date: "1941-12-08",
    title: "United States declares war on Japan",
    category: "Home Front",
    image: "",
    source: "https://www.archives.gov/milestone-documents/joint-address-to-congress-leading-to-a-declaration-of-war-against-japan",
    annotation: "President Roosevelt addressed Congress, and the United States declared war on Japan one day after Pearl Harbor.",
    significance: "American entry brought enormous industrial, military, and economic power into the Allied cause. It also changed everyday life in the United States through mobilization, rationing, and military service."
  },
  {
    id: "wannsee",
    date: "1942-01-20",
    title: "Wannsee Conference",
    category: "Holocaust",
    image: "",
    source: "https://encyclopedia.ushmm.org/content/en/article/wannsee-conference-and-the-final-solution",
    annotation: "Nazi officials met near Berlin to coordinate the so-called Final Solution, the systematic murder of Europe's Jews.",
    significance: "The conference is a chilling example of genocide becoming state bureaucracy. It helps explain how the Holocaust was organized across occupied Europe."
  },
  {
    id: "executive-order-9066",
    date: "1942-02-19",
    title: "Executive Order 9066",
    category: "Home Front",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Posted_Japanese_American_Exclusion_Order.jpg",
    source: "https://www.archives.gov/milestone-documents/executive-order-9066",
    annotation: "President Roosevelt signed an order that led to the forced removal and incarceration of Japanese Americans.",
    significance: "The order shows how fear and prejudice can violate civil liberties during wartime. It remains one of the most important home-front lessons of World War II."
  },
  {
    id: "midway",
    date: "1942-06-04",
    title: "Battle of Midway begins",
    category: "Pacific",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Burning_Japanese_aircraft_carrier_Hiryu.jpg",
    source: "https://www.nationalww2museum.org/war/articles/battle-midway",
    annotation: "U.S. naval forces defeated a Japanese carrier attack near Midway Atoll.",
    significance: "Midway was a major turning point in the Pacific. Japan lost key aircraft carriers and experienced pilots, while the United States gained momentum after months of setbacks."
  },
  {
    id: "stalingrad",
    date: "1942-08-23",
    title: "Battle of Stalingrad begins",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Bundesarchiv_Bild_183-J17815%2C_Russland%2C_Kampf_um_Stalingrad%2C_Luftangriff.jpg",
    source: "https://www.nationalww2museum.org/war/articles/battle-stalingrad",
    annotation: "German and Soviet forces fought for Stalingrad in one of the war's most destructive battles.",
    significance: "The Soviet victory stopped Germany's advance in the east and destroyed a major German army. It became a psychological and military turning point in Europe."
  },
  {
    id: "guadalcanal",
    date: "1942-08-07",
    title: "Guadalcanal campaign begins",
    category: "Pacific",
    image: "",
    source: "https://www.nationalww2museum.org/war/articles/guadalcanal-campaign",
    annotation: "U.S. Marines landed on Guadalcanal in the Solomon Islands, beginning a long campaign against Japanese forces.",
    significance: "Guadalcanal marked the first major Allied offensive in the Pacific. Control of the island protected supply routes and helped begin the island-hopping campaign."
  },
  {
    id: "casablanca",
    date: "1943-01-14",
    title: "Casablanca Conference opens",
    category: "Diplomacy",
    image: "",
    source: "https://history.state.gov/milestones/1937-1945/casablanca",
    annotation: "Allied leaders met in Morocco and announced a demand for the unconditional surrender of Axis powers.",
    significance: "The conference clarified Allied war aims and strategy. It helped coordinate pressure on Germany and Italy while the Pacific war continued."
  },
  {
    id: "italy-surrender",
    date: "1943-09-08",
    title: "Italy surrenders to the Allies",
    category: "Europe",
    image: "",
    source: "https://www.nationalww2museum.org/war/articles/italian-campaign",
    annotation: "Italy's government announced an armistice with the Allies after Mussolini fell from power.",
    significance: "Italy's surrender weakened the Axis, but German troops continued fighting in Italy. The campaign tied down German forces and opened another front in Europe."
  },
  {
    id: "d-day",
    date: "1944-06-06",
    title: "D-Day landings in Normandy",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg",
    source: "https://www.archives.gov/education/lessons/d-day",
    media: "https://www.youtube.com/embed/XPd8MF2rAK4",
    annotation: "Allied troops landed on beaches in Normandy, France, beginning the liberation of Western Europe.",
    significance: "D-Day opened a western front against Nazi Germany. Its success required planning, weather forecasting, deception, air and naval support, and enormous courage from soldiers crossing the Channel."
  },
  {
    id: "paris-liberated",
    date: "1944-08-25",
    title: "Paris is liberated",
    category: "Europe",
    image: "",
    source: "https://www.nationalww2museum.org/war/articles/liberation-paris",
    annotation: "Allied and French forces liberated Paris after years of German occupation.",
    significance: "The liberation was a symbolic and strategic victory. It showed Nazi control in Western Europe collapsing after Normandy."
  },
  {
    id: "bulge",
    date: "1944-12-16",
    title: "Battle of the Bulge begins",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/06/Battle_of_the_Bulge_-_Members_of_101st_Airborne.jpg",
    source: "https://www.nationalww2museum.org/war/articles/battle-bulge",
    annotation: "Germany launched a surprise offensive through the Ardennes in a final attempt to split Allied forces.",
    significance: "The battle delayed the Allied advance but failed to reverse Germany's decline. It became the largest battle fought by the U.S. Army in World War II."
  },
  {
    id: "auschwitz-liberated",
    date: "1945-01-27",
    title: "Auschwitz is liberated",
    category: "Holocaust",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Auschwitz_I_entrance_gate_2007.jpg",
    source: "https://encyclopedia.ushmm.org/content/en/article/liberation-of-nazi-camps",
    annotation: "Soviet forces liberated Auschwitz, revealing evidence of Nazi mass murder to the world.",
    significance: "Liberation exposed the scale of the Holocaust and left survivors needing urgent care. It remains central to remembrance, testimony, and the responsibility to confront genocide."
  },
  {
    id: "iwo-jima",
    date: "1945-02-19",
    title: "Battle of Iwo Jima begins",
    category: "Pacific",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/WW2_Iwo_Jima_flag_raising.jpg",
    source: "https://www.nationalww2museum.org/war/articles/battle-iwo-jima",
    annotation: "U.S. Marines landed on Iwo Jima, a heavily defended island needed for air operations in the Pacific.",
    significance: "The battle showed how costly the final stages of the Pacific war could be. The famous flag-raising image became an enduring symbol, but the campaign was brutal and deadly."
  },
  {
    id: "ve-day",
    date: "1945-05-08",
    title: "Victory in Europe Day",
    category: "Europe",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/VE_Day_Celebrations_in_London%2C_8_May_1945_D24587.jpg",
    source: "https://www.nationalww2museum.org/war/articles/v-e-day",
    annotation: "Allied nations celebrated Germany's surrender and the end of the war in Europe.",
    significance: "V-E Day ended the European war, but it did not end World War II. Fighting continued in the Pacific, and Europe faced the enormous task of rebuilding after occupation, bombing, and genocide."
  },
  {
    id: "hiroshima",
    date: "1945-08-06",
    title: "Atomic bomb dropped on Hiroshima",
    category: "Pacific",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Atomic_cloud_over_Hiroshima.jpg",
    source: "https://www.trumanlibrary.gov/education/presidential-inquiries/decision-drop-atomic-bomb",
    annotation: "The United States dropped an atomic bomb on Hiroshima, Japan.",
    significance: "The bombing introduced nuclear weapons into warfare and killed tens of thousands of people. It remains one of the most debated decisions in modern history."
  },
  {
    id: "nagasaki",
    date: "1945-08-09",
    title: "Atomic bomb dropped on Nagasaki",
    category: "Pacific",
    image: "",
    source: "https://www.trumanlibrary.gov/education/presidential-inquiries/decision-drop-atomic-bomb",
    annotation: "A second atomic bomb was dropped on Nagasaki three days after Hiroshima.",
    significance: "Nagasaki intensified pressure on Japan to surrender and deepened the moral debate over nuclear warfare. It also shaped the postwar nuclear age."
  },
  {
    id: "vj-day",
    date: "1945-09-02",
    title: "Japan formally surrenders",
    category: "Pacific",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Japanese_instrument_of_surrender_-_USS_Missouri%2C_September_2%2C_1945.jpg",
    source: "https://www.nationalww2museum.org/war/articles/v-j-day",
    annotation: "Japan formally surrendered aboard the USS Missouri in Tokyo Bay, ending World War II.",
    significance: "The surrender ended the deadliest war in history. It also began a new era of occupation, reconstruction, war-crimes trials, the United Nations, and Cold War rivalry."
  }
];

let events = loadEvents();
let settings = loadSettings();
let activeIndex = 0;
let activeImageIndex = 0;
let filter = "all";
let editingEventId = null;

const timelineList = document.querySelector("#timelineList");
const template = document.querySelector("#timelineItemTemplate");
const hero = document.querySelector(".hero");
const heroEyebrow = document.querySelector("#heroEyebrow");
const pageTitle = document.querySelector("#pageTitle");
const heroSummary = document.querySelector("#heroSummary");
const heroChecklistNote = document.querySelector("#heroChecklistNote");
const currentStop = document.querySelector("#currentStop");
const eventCount = document.querySelector("#eventCount");
const annotationCount = document.querySelector("#annotationCount");
const sourceDomainCount = document.querySelector("#sourceDomainCount");
const categoryFilter = document.querySelector("#categoryFilter");
const eventDialog = document.querySelector("#eventDialog");
const editorDialog = document.querySelector("#editorDialog");
const ambientAudio = document.querySelector("#ambientAudio");
const audioPlayPause = document.querySelector("#audioPlayPause");
const audioRestart = document.querySelector("#audioRestart");
const audioLoop = document.querySelector("#audioLoop");

function loadEvents() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [...seedEvents].sort(byDate);
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...seedEvents].sort(byDate);
  } catch {
    return [...seedEvents].sort(byDate);
  }
}

function loadSettings() {
  const saved = localStorage.getItem(SETTINGS_KEY);
  if (!saved) return { ...defaultSettings };
  try {
    return { ...defaultSettings, ...JSON.parse(saved) };
  } catch {
    return { ...defaultSettings };
  }
}

function saveEvents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

async function loadPublishedProject() {
  if (localStorage.getItem(STORAGE_KEY) || localStorage.getItem(SETTINGS_KEY)) return;
  try {
    const response = await fetch("project-data.json", { cache: "no-store" });
    if (!response.ok) return;
    const project = await response.json();
    if (Array.isArray(project.events)) events = project.events;
    if (project.settings) settings = { ...defaultSettings, ...project.settings };
  } catch {
    // No publish file is fine; the bundled starter data will be used.
  }
}

function renderSettings() {
  const background = settings.heroBackground || DEFAULT_HERO_BACKGROUND;
  heroEyebrow.textContent = settings.heroEyebrow;
  pageTitle.textContent = settings.heroTitle;
  heroSummary.textContent = settings.heroSummary;
  heroChecklistNote.textContent = settings.heroChecklistNote;
  hero.style.backgroundImage = `linear-gradient(90deg, rgba(22, 18, 15, 0.96), rgba(22, 18, 15, 0.73), rgba(22, 18, 15, 0.5)), url("${background}")`;
  document.title = `${settings.heroTitle} | Annotated Timeline`;
  fillHeroForm();
}

function fillHeroForm() {
  document.querySelector("#heroEyebrowInput").value = settings.heroEyebrow;
  document.querySelector("#heroTitleInput").value = settings.heroTitle;
  document.querySelector("#heroSummaryInput").value = settings.heroSummary;
  document.querySelector("#heroChecklistInput").value = settings.heroChecklistNote;
  document.querySelector("#heroBackgroundInput").value = settings.heroBackground || "";
}

function byDate(a, b) {
  return a.date.localeCompare(b.date);
}

function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function filteredEvents() {
  return events.filter((event) => filter === "all" || event.category === filter);
}

function renderCategoryFilter() {
  const usedCategories = [...new Set(events.map((event) => event.category).filter(Boolean))].sort();
  if (filter !== "all" && !usedCategories.includes(filter)) filter = "all";
  categoryFilter.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All theaters";
  categoryFilter.append(allOption);
  usedCategories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
  categoryFilter.value = filter;
}

function fallbackPoster(event) {
  const label = encodeURIComponent(`${formatDate(event.date)}\n${event.title}`);
  return `linear-gradient(135deg, rgba(32,24,17,.84), rgba(82,96,61,.72)), url("https://dummyimage.com/900x1200/5c3f2a/faf4e5&text=${label}")`;
}

function renderTimeline() {
  renderCategoryFilter();
  const list = filteredEvents();
  timelineList.replaceChildren();
  list.forEach((event, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = event.id;
    const [thumbnail] = getEventImages(event);
    const thumb = node.querySelector(".event-thumb");
    if (thumbnail) {
      thumb.classList.remove("hidden");
      thumb.style.backgroundImage = `url("${thumbnail}")`;
      thumb.style.backgroundPosition = getThumbPosition(event);
      thumb.addEventListener("click", () => openEvent(index));
    }
    node.querySelector("time").dateTime = event.date;
    node.querySelector("time").textContent = formatDate(event.date);
    node.querySelector(".category-pill").textContent = event.category;
    node.querySelector("h3").textContent = event.title;
    node.querySelector("p").textContent = event.annotation;
    node.querySelector(".date-pin").addEventListener("click", () => openEvent(index));
    node.querySelector(".read-more").addEventListener("click", () => openEvent(index));
    timelineList.append(node);
  });

  if (activeIndex >= list.length) activeIndex = Math.max(0, list.length - 1);
  updateCounts();
  setActive(activeIndex, false);
}

function updateCounts() {
  const annotated = events.filter((event) => event.annotation).length;
  const domains = new Set(events.flatMap(getEventSources).map(getPrimaryDomain).filter(Boolean));
  eventCount.textContent = `${events.length} historical dates`;
  annotationCount.textContent = `${annotated} annotated entries`;
  sourceDomainCount.textContent = `${domains.size} unique source ${domains.size === 1 ? "domain" : "domains"}`;
}

function setActive(index, scroll = true) {
  const list = filteredEvents();
  if (!list.length) return;
  activeIndex = Math.max(0, Math.min(index, list.length - 1));
  document.querySelectorAll(".timeline-item").forEach((item, itemIndex) => {
    item.classList.toggle("active-stop", itemIndex === activeIndex);
  });
  currentStop.textContent = `${formatDate(list[activeIndex].date)} - ${list[activeIndex].title}`;
  if (scroll) {
    document.querySelectorAll(".timeline-item")[activeIndex]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function openEvent(index = activeIndex) {
  const list = filteredEvents();
  if (!list.length) return;
  setActive(index, false);
  const event = list[activeIndex];
  document.querySelector("#dialogDate").textContent = `${formatDate(event.date)} / ${event.category}`;
  document.querySelector("#dialogTitle").textContent = event.title;
  document.querySelector("#dialogAnnotation").textContent = event.annotation;
  const significance = event.significance?.trim() || "";
  document.querySelector("#significanceBlock").classList.toggle("hidden", !significance);
  document.querySelector("#dialogSignificance").textContent = significance;
  renderDialogSources(event);
  activeImageIndex = 0;
  renderDialogImages(event);

  renderMediaEmbed(event.media);
  if (!eventDialog.open) eventDialog.showModal();
}

function simplifyUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Open source";
  }
}

function getPrimaryDomain(url) {
  try {
    const parts = new URL(url).hostname.replace(/^www\./, "").split(".");
    if (parts.length <= 2) return parts.join(".");
    const secondLevelTlds = new Set(["co", "com", "edu", "gov", "org", "net", "ac"]);
    const keepThree = parts.at(-1).length === 2 && secondLevelTlds.has(parts.at(-2));
    return parts.slice(keepThree ? -3 : -2).join(".");
  } catch {
    return "";
  }
}

function getEventSources(event) {
  if (Array.isArray(event.sources) && event.sources.filter(Boolean).length) return event.sources.filter(Boolean);
  return event.source ? [event.source] : [];
}

function getEventImages(event) {
  if (Array.isArray(event.images) && event.images.filter(Boolean).length) return event.images.filter(Boolean);
  return event.image ? [event.image] : [];
}

function getThumbPosition(event) {
  const x = Number.isFinite(Number(event.thumbFocusX)) ? Number(event.thumbFocusX) : 50;
  const y = Number.isFinite(Number(event.thumbFocusY)) ? Number(event.thumbFocusY) : 50;
  return `${x}% ${y}%`;
}

function renderDialogImages(event) {
  const media = document.querySelector("#dialogMedia");
  media.replaceChildren();
  const images = getEventImages(event);
  if (!images.length) {
    media.style.backgroundImage = fallbackPoster(event);
    return;
  }

  activeImageIndex = Math.max(0, Math.min(activeImageIndex, images.length - 1));
  media.style.backgroundImage = `linear-gradient(rgba(20,16,12,.16), rgba(20,16,12,.44)), url("${images[activeImageIndex]}")`;
  if (images.length < 2) return;

  const controls = document.createElement("div");
  controls.className = "slideshow-controls";
  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "slide-arrow slide-arrow-prev";
  previous.textContent = "‹";
  previous.setAttribute("aria-label", "Previous image");
  const status = document.createElement("span");
  status.className = "slide-status";
  status.textContent = `${activeImageIndex + 1} / ${images.length}`;
  const next = document.createElement("button");
  next.type = "button";
  next.className = "slide-arrow slide-arrow-next";
  next.textContent = "›";
  next.setAttribute("aria-label", "Next image");
  previous.addEventListener("click", () => {
    activeImageIndex = activeImageIndex === 0 ? images.length - 1 : activeImageIndex - 1;
    renderDialogImages(event);
  });
  next.addEventListener("click", () => {
    activeImageIndex = activeImageIndex === images.length - 1 ? 0 : activeImageIndex + 1;
    renderDialogImages(event);
  });
  controls.append(status);
  media.append(previous, next, controls);
}

function renderDialogSources(event) {
  const sourceList = document.querySelector("#dialogSources");
  sourceList.replaceChildren();
  const sources = getEventSources(event);
  if (!sources.length) {
    const empty = document.createElement("li");
    empty.textContent = "No source added";
    sourceList.append(empty);
    return;
  }
  sources.forEach((url) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = simplifyUrl(url);
    item.append(link);
    sourceList.append(item);
  });
}

function renderMediaEmbed(url) {
  const host = document.querySelector("#dialogMediaEmbed");
  host.replaceChildren();
  if (!url) return;

  if (url.includes("youtube.com/embed") || url.includes("player.vimeo.com")) {
    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = "Timeline media";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    host.append(iframe);
    return;
  }

  const isAudio = /\.(mp3|ogg|wav)(\?|$)/i.test(url);
  const element = document.createElement(isAudio ? "audio" : "video");
  element.src = url;
  element.controls = true;
  if (!isAudio) element.playsInline = true;
  host.append(element);
}

function step(delta, open = false) {
  const next = activeIndex + delta;
  const max = filteredEvents().length - 1;
  setActive(next > max ? 0 : next < 0 ? max : next);
  if (open) openEvent(activeIndex);
}

function renderEditList() {
  const editList = document.querySelector("#editList");
  editList.replaceChildren();
  events.forEach((event, index) => {
    const row = document.createElement("div");
    row.className = "edit-row";
    row.draggable = true;
    row.dataset.id = event.id;
    row.classList.toggle("editing", event.id === editingEventId);
    const handle = document.createElement("span");
    handle.className = "drag-handle";
    handle.textContent = "Move";
    const date = document.createElement("time");
    date.dateTime = event.date;
    date.textContent = formatDate(event.date);
    const title = document.createElement("strong");
    title.textContent = event.title;
    const actions = document.createElement("div");
    actions.className = "edit-row-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "edit-button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => startEditing(event.id));
    const up = document.createElement("button");
    up.type = "button";
    up.className = "move-button";
    up.textContent = "Up";
    up.disabled = index === 0;
    up.addEventListener("click", () => moveEvent(event.id, -1));
    const down = document.createElement("button");
    down.type = "button";
    down.className = "move-button";
    down.textContent = "Down";
    down.disabled = index === events.length - 1;
    down.addEventListener("click", () => moveEvent(event.id, 1));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      if (!confirm(`Delete "${event.title}"?`)) return;
      events = events.filter((item) => item.id !== event.id);
      if (editingEventId === event.id) clearEditorForm();
      saveEvents();
      renderTimeline();
      renderEditList();
    });
    row.addEventListener("dragstart", (dragEvent) => {
      dragEvent.dataTransfer.setData("text/plain", event.id);
      row.classList.add("dragging");
    });
    row.addEventListener("dragend", () => row.classList.remove("dragging"));
    row.addEventListener("dragover", (dragEvent) => dragEvent.preventDefault());
    row.addEventListener("drop", (dropEvent) => {
      dropEvent.preventDefault();
      const draggedId = dropEvent.dataTransfer.getData("text/plain");
      moveEventBefore(draggedId, event.id);
    });
    row.append(handle, date, title);
    actions.append(edit, up, down, remove);
    row.append(actions);
    editList.append(row);
  });
}

function moveEvent(id, delta) {
  const index = events.findIndex((event) => event.id === id);
  const nextIndex = index + delta;
  if (index < 0 || nextIndex < 0 || nextIndex >= events.length) return;
  const reordered = [...events];
  const [event] = reordered.splice(index, 1);
  reordered.splice(nextIndex, 0, event);
  events = reordered;
  saveEvents();
  renderTimeline();
  renderEditList();
}

function moveEventBefore(draggedId, targetId) {
  if (!draggedId || draggedId === targetId) return;
  const dragged = events.find((event) => event.id === draggedId);
  if (!dragged) return;
  const withoutDragged = events.filter((event) => event.id !== draggedId);
  const targetIndex = withoutDragged.findIndex((event) => event.id === targetId);
  withoutDragged.splice(targetIndex, 0, dragged);
  events = withoutDragged;
  saveEvents();
  renderTimeline();
  renderEditList();
}

function eventFromForm(id) {
  const images = [...document.querySelectorAll(".image-input")]
    .map((input) => input.value.trim())
    .filter(Boolean);
  const sources = [...document.querySelectorAll(".source-input")]
    .map((input) => input.value.trim())
    .filter(Boolean);
  return {
    id,
    date: document.querySelector("#eventDate").value,
    title: document.querySelector("#eventTitle").value.trim(),
    category: document.querySelector("#eventCategory").value,
    image: images[0] || "",
    images,
    thumbFocusX: Number(document.querySelector("#thumbFocusX").value),
    thumbFocusY: Number(document.querySelector("#thumbFocusY").value),
    media: document.querySelector("#eventMedia").value.trim(),
    source: sources[0] || "",
    sources,
    annotation: document.querySelector("#eventAnnotation").value.trim(),
    significance: document.querySelector("#eventSignificance").value.trim()
  };
}

function updateThumbPreview() {
  const preview = document.querySelector("#thumbPreview");
  const [image] = [...document.querySelectorAll(".image-input")]
    .map((input) => input.value.trim())
    .filter(Boolean);
  if (!image) {
    preview.classList.add("empty");
    preview.style.backgroundImage = "";
    preview.textContent = "Add an image to preview the timeline crop.";
    return;
  }
  preview.classList.remove("empty");
  preview.textContent = "";
  preview.style.backgroundImage = `url("${image}")`;
  preview.style.backgroundPosition = `${document.querySelector("#thumbFocusX").value}% ${document.querySelector("#thumbFocusY").value}%`;
}

function createImageField(value = "", removable = true) {
  const row = document.createElement("div");
  row.className = "image-field-row";
  const input = document.createElement("input");
  input.className = "image-input";
  input.type = "url";
  input.placeholder = "https://...";
  input.value = value;
  input.addEventListener("input", updateThumbPreview);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "image-remove";
  remove.textContent = "Remove";
  remove.disabled = !removable;
  remove.addEventListener("click", () => {
    row.remove();
    updateThumbPreview();
  });
  row.append(input, remove);
  return row;
}

function renderImageInputs(images = [""]) {
  const imageFields = document.querySelector("#imageFields");
  imageFields.replaceChildren();
  const normalized = images.length ? images : [""];
  normalized.forEach((image, index) => {
    imageFields.append(createImageField(image, index > 0));
  });
}

function createSourceField(value = "", removable = true) {
  const row = document.createElement("div");
  row.className = "source-field-row";
  const input = document.createElement("input");
  input.className = "source-input";
  input.type = "url";
  input.placeholder = "https://...";
  input.value = value;
  if (!removable) input.required = true;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "source-remove";
  remove.textContent = "Remove";
  remove.disabled = !removable;
  remove.addEventListener("click", () => row.remove());
  row.append(input, remove);
  return row;
}

function renderSourceInputs(sources = [""]) {
  const sourceFields = document.querySelector("#sourceFields");
  sourceFields.replaceChildren();
  const normalized = sources.length ? sources : [""];
  normalized.forEach((source, index) => {
    sourceFields.append(createSourceField(source, index > 0));
  });
}

function fillEditorForm(event) {
  document.querySelector("#eventDate").value = event.date;
  document.querySelector("#eventTitle").value = event.title;
  document.querySelector("#eventCategory").value = event.category;
  renderImageInputs(getEventImages(event));
  document.querySelector("#thumbFocusX").value = Number.isFinite(Number(event.thumbFocusX)) ? event.thumbFocusX : 50;
  document.querySelector("#thumbFocusY").value = Number.isFinite(Number(event.thumbFocusY)) ? event.thumbFocusY : 50;
  updateThumbPreview();
  document.querySelector("#eventMedia").value = event.media || "";
  renderSourceInputs(getEventSources(event));
  document.querySelector("#eventAnnotation").value = event.annotation;
  document.querySelector("#eventSignificance").value = event.significance;
}

function setEditorMode(mode) {
  const isEditing = mode === "edit";
  document.querySelector("#editorModeTitle").textContent = isEditing ? "Edit event" : "Add an event";
  document.querySelector("#saveEventButton").textContent = isEditing ? "Update Event" : "Save Event";
  document.querySelector("#eventWorkspace").classList.remove("hidden");
}

function startEditing(id) {
  const event = events.find((item) => item.id === id);
  if (!event) return;
  editingEventId = id;
  fillEditorForm(event);
  setEditorMode("edit");
  renderEditList();
  document.querySelector("#eventWorkspace").scrollIntoView({ behavior: "smooth", block: "start" });
}

function clearEditorForm() {
  editingEventId = null;
  document.querySelector("#eventForm").reset();
  renderImageInputs();
  document.querySelector("#thumbFocusX").value = 50;
  document.querySelector("#thumbFocusY").value = 50;
  updateThumbPreview();
  renderSourceInputs();
  setEditorMode("add");
  document.querySelector("#eventWorkspace").classList.add("hidden");
}

function startNewEvent() {
  editingEventId = null;
  document.querySelector("#eventForm").reset();
  renderImageInputs();
  document.querySelector("#thumbFocusX").value = 50;
  document.querySelector("#thumbFocusY").value = 50;
  updateThumbPreview();
  renderSourceInputs();
  setEditorMode("add");
  renderEditList();
  document.querySelector("#eventWorkspace").scrollIntoView({ behavior: "smooth", block: "start" });
}

function unlockEditor() {
  document.querySelector("#loginView").classList.add("hidden");
  document.querySelector("#editorView").classList.remove("hidden");
  renderEditList();
}

function downloadJson() {
  const project = {
    settings,
    events
  };
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "project-data.json";
  link.click();
  URL.revokeObjectURL(url);
}

function buildDocText() {
  const lines = [
    settings.heroTitle,
    settings.heroEyebrow,
    "",
    settings.heroSummary,
    "",
    "Annotated Timeline",
    ""
  ];

  events.forEach((event, index) => {
    lines.push(`${index + 1}. ${formatDate(event.date)} - ${event.title}`);
    lines.push(`Category: ${event.category}`);
    lines.push(`Description: ${event.annotation || ""}`);
    if (event.significance?.trim()) {
      lines.push(`Significance: ${event.significance.trim()}`);
    }

    const sources = getEventSources(event);
    if (sources.length) {
      lines.push("Sources:");
      sources.forEach((source) => lines.push(`- ${source}`));
    }

    lines.push("");
  });

  return lines.join("\n");
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelector("#prevEvent").addEventListener("click", () => step(-1));
document.querySelector("#nextEvent").addEventListener("click", () => step(1));
document.querySelector("#dialogPrev").addEventListener("click", () => step(-1, true));
document.querySelector("#dialogNext").addEventListener("click", () => step(1, true));
document.querySelector("#closeDialog").addEventListener("click", () => eventDialog.close());
document.querySelector("#startTour").addEventListener("click", () => openEvent(0));

categoryFilter.addEventListener("change", (event) => {
  filter = event.target.value;
  activeIndex = 0;
  renderTimeline();
});

function updateAudioButtons() {
  const isPlaying = !ambientAudio.paused;
  audioPlayPause.querySelector("span").textContent = isPlaying ? "⏸" : "▶";
  audioPlayPause.title = isPlaying ? "Pause music" : "Play music";
  audioPlayPause.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  audioPlayPause.classList.toggle("active", isPlaying);
  audioLoop.classList.toggle("active", ambientAudio.loop);
  audioLoop.title = ambientAudio.loop ? "Loop music on" : "Loop music off";
  audioLoop.setAttribute("aria-label", ambientAudio.loop ? "Loop music on" : "Loop music off");
  audioLoop.setAttribute("aria-pressed", String(ambientAudio.loop));
}

async function playAmbientAudio() {
  ambientAudio.volume = 0.18;
  try {
    await ambientAudio.play();
  } catch {
    alert("Add your MP3 at audio/boogie-woogie.mp3, then refresh the page.");
  }
  updateAudioButtons();
}

audioPlayPause.addEventListener("click", async () => {
  if (ambientAudio.paused) {
    await playAmbientAudio();
  } else {
    ambientAudio.pause();
    updateAudioButtons();
  }
});

audioRestart.addEventListener("click", async () => {
  ambientAudio.currentTime = 0;
  await playAmbientAudio();
});

audioLoop.addEventListener("click", () => {
  ambientAudio.loop = !ambientAudio.loop;
  updateAudioButtons();
});

ambientAudio.addEventListener("play", updateAudioButtons);
ambientAudio.addEventListener("pause", updateAudioButtons);
ambientAudio.addEventListener("ended", updateAudioButtons);

document.querySelector("#openEditor").addEventListener("click", () => {
  if (sessionStorage.getItem(LOGIN_KEY) === "true") unlockEditor();
  editorDialog.showModal();
});

document.querySelector("#closeEditor").addEventListener("click", () => editorDialog.close());

document.querySelector("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.querySelector("#username").value.trim();
  const password = document.querySelector("#password").value;
  if (username === "Sophia" && password === "8388") {
    sessionStorage.setItem(LOGIN_KEY, "true");
    unlockEditor();
  } else {
    alert("The username or password was not correct.");
  }
});

document.querySelector("#heroForm").addEventListener("submit", (event) => {
  event.preventDefault();
  settings = {
    heroEyebrow: document.querySelector("#heroEyebrowInput").value.trim(),
    heroTitle: document.querySelector("#heroTitleInput").value.trim(),
    heroSummary: document.querySelector("#heroSummaryInput").value.trim(),
    heroChecklistNote: document.querySelector("#heroChecklistInput").value.trim(),
    heroBackground: document.querySelector("#heroBackgroundInput").value.trim()
  };
  saveSettings();
  renderSettings();
});

document.querySelector("#resetHero").addEventListener("click", () => {
  if (!confirm("Reset the top section text?")) return;
  settings = { ...defaultSettings };
  saveSettings();
  renderSettings();
});

document.querySelector("#addSource").addEventListener("click", () => {
  document.querySelector("#sourceFields").append(createSourceField());
});

document.querySelector("#addImage").addEventListener("click", () => {
  document.querySelector("#imageFields").append(createImageField());
  updateThumbPreview();
});

document.querySelector("#thumbFocusX").addEventListener("input", updateThumbPreview);
document.querySelector("#thumbFocusY").addEventListener("input", updateThumbPreview);
document.querySelector("#resetThumbCrop").addEventListener("click", () => {
  document.querySelector("#thumbFocusX").value = 50;
  document.querySelector("#thumbFocusY").value = 50;
  updateThumbPreview();
});

document.querySelector("#newEventButton").addEventListener("click", startNewEvent);

document.querySelector("#sortByDate").addEventListener("click", () => {
  if (!confirm("Sort the timeline chronologically by date?")) return;
  events = [...events].sort(byDate);
  saveEvents();
  renderTimeline();
  renderEditList();
});

document.querySelector("#eventForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (editingEventId) {
    const updatedEvent = eventFromForm(editingEventId);
    events = events.map((item) => (item.id === editingEventId ? updatedEvent : item));
  } else {
    const id = globalThis.crypto?.randomUUID ? crypto.randomUUID() : `event-${Date.now()}`;
    events = [...events, eventFromForm(id)];
  }
  saveEvents();
  clearEditorForm();
  renderTimeline();
  renderEditList();
});

document.querySelector("#cancelEdit").addEventListener("click", () => {
  clearEditorForm();
  renderEditList();
});

document.querySelector("#copyDocText").addEventListener("click", async () => {
  const text = buildDocText();
  try {
    await navigator.clipboard.writeText(text);
    alert("Timeline text copied. You can paste it into Google Docs.");
  } catch {
    downloadTextFile("wwii-timeline-google-doc.txt", text);
    alert("Clipboard was blocked, so I downloaded a text file instead.");
  }
});

document.querySelector("#downloadDocText").addEventListener("click", () => {
  downloadTextFile("wwii-timeline-google-doc.txt", buildDocText());
});

document.querySelector("#exportJson").addEventListener("click", downloadJson);

document.querySelector("#importJson").addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) return;
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (Array.isArray(parsed)) {
    events = parsed;
  } else if (Array.isArray(parsed.events)) {
    events = parsed.events;
    settings = { ...defaultSettings, ...(parsed.settings || {}) };
    saveSettings();
    renderSettings();
  } else {
    throw new Error("Timeline JSON must be an array or project export.");
  }
  clearEditorForm();
  saveEvents();
  renderTimeline();
  renderEditList();
});

document.querySelector("#resetData").addEventListener("click", () => {
  if (!confirm("Reset the timeline and top section to the original project?")) return;
  events = [...seedEvents].sort(byDate);
  settings = { ...defaultSettings };
  saveSettings();
  renderSettings();
  clearEditorForm();
  saveEvents();
  renderTimeline();
  renderEditList();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") step(1, eventDialog.open);
  if (event.key === "ArrowLeft") step(-1, eventDialog.open);
});

async function initializeApp() {
  await loadPublishedProject();
  renderSettings();
  renderImageInputs();
  updateThumbPreview();
  renderSourceInputs();
  renderTimeline();
  updateAudioButtons();
}

initializeApp();
