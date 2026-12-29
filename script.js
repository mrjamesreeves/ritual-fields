// Ritual Fields — items, filters, overlay.
//
// To add a project, append an object to ITEMS:
//   slug   – used in the URL hash (#slug opens its overlay)
//   kind   – the small label above the title
//   tags   – which nav filters show it: video | music | dream-club | people
//   media  – { youtube: "<video id>" } | { bandcamp: "<album id>" } | { href: "<url>" } | null (no action)
//   image  – file in assets/items/, cropped to 758×1036 (2× of the 379×518 frame)
//   arrow  – "#fff" (default) or "#000" for light images; mediaBg – optional backing color

const ITEMS = [
  {
    slug: "the-story-of-the-i-ching",
    kind: "Video",
    tags: ["video"],
    title: "The Story of the I&nbsp;Ching",
    blurb: "A sprawling catalogue of metaphysics constructed by a binary system that led to our digital world today.",
    meta: "Video · 15:35",
    image: "i-ching.webp",
    media: { youtube: "j-b-8Dy4vCg" }
  },
  {
    slug: "algol",
    kind: "Music",
    tags: ["music"],
    title: "Algol",
    blurb: "A sprawling catalogue of metaphysics constructed by a binary system that led to our digital world today.",
    image: "algol.webp",
    mediaBg: "#cfcfcf",
    media: { bandcamp: "1692550640" }
  },
  {
    slug: "the-return-of-the-gods",
    kind: "Video",
    tags: ["video"],
    title: "The Return of&nbsp;the&nbsp;Gods",
    blurb: "A sprawling catalogue of metaphysics constructed by a binary system that led to our digital world today.",
    meta: "Video · 14:52",
    image: "return-of-the-gods.webp",
    media: { youtube: "Wo3_XUq085c" }
  },
  {
    slug: "carthage",
    kind: "Book",
    tags: [],
    title: "Carthage",
    blurb: "A sprawling catalogue of metaphysics constructed by a binary system that led to our digital world today.",
    image: "carthage.webp",
    media: null
  },
  {
    slug: "dream-club",
    kind: "App",
    tags: ["dream-club"],
    title: "Dream Club",
    blurb: "A sprawling catalogue of metaphysics constructed by a binary system that led to our digital world today.",
    image: "dream-club.webp",
    mediaBg: "#f5f5f5",
    arrow: "#000",
    media: { href: "https://thedream.club" }
  }
];

// --- render the grid ---
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");

ITEMS.forEach((item) => {
  const li = document.createElement("li");
  li.className = "item";
  li.dataset.tags = item.tags.join(" ");
  li.dataset.slug = item.slug;

  const text = document.createElement("div");
  text.className = "item-text";
  text.innerHTML =
    `<p class="item-kind">${item.kind}</p>` +
    `<h2 class="item-title">${item.title}</h2>` +
    `<p class="item-blurb">${item.blurb}</p>` +
    (item.meta ? `<p class="item-meta">${item.meta}</p>` : "");

  const isLink = item.media && item.media.href;
  const media = document.createElement(isLink ? "a" : "button");
  media.className = "item-media" + (item.media ? "" : " is-static");
  if (isLink) {
    media.href = item.media.href;
    media.target = "_blank";
    media.rel = "noopener";
  } else {
    media.type = "button";
    if (item.media) media.addEventListener("click", () => openItem(item));
  }
  if (item.mediaBg) media.style.setProperty("--media-bg", item.mediaBg);
  if (item.arrow) media.style.setProperty("--arrow", item.arrow);
  media.setAttribute("aria-label", (item.media ? "Open " : "") + item.title.replace(/&nbsp;/g, " "));

  const img = document.createElement("img");
  img.src = "assets/items/" + item.image;
  img.alt = "";
  img.loading = "lazy";
  media.appendChild(img);

  li.append(text, media);
  grid.appendChild(li);
});

// --- nav filters: one at a time, click again or the logo to clear ---
const filterBtns = [...document.querySelectorAll(".nav button[data-filter]")];
const cards = [...grid.children];
const FADE_MS = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250;
let activeFilter = null;
let fadeTimer = null;

function applyFilter(f) {
  activeFilter = f;
  filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === f));
  clearTimeout(fadeTimer);
  document.body.classList.add("is-fading");
  fadeTimer = setTimeout(() => {
    let shown = 0;
    cards.forEach((card) => {
      const hide = f !== null && !card.dataset.tags.split(" ").includes(f);
      card.hidden = hide;
      if (!hide) shown++;
    });
    empty.hidden = shown > 0;
    document.body.classList.remove("is-fading");
  }, FADE_MS);
}

filterBtns.forEach((btn) =>
  btn.addEventListener("click", () =>
    applyFilter(activeFilter === btn.dataset.filter ? null : btn.dataset.filter)
  )
);

document.getElementById("home").addEventListener("click", (e) => {
  e.preventDefault();
  applyFilter(null);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// --- overlay: YouTube at 16:9, Bandcamp large player; hash makes it linkable ---
const overlay = document.getElementById("overlay");
const frame = document.getElementById("overlay-frame");

function openItem(item) {
  let src;
  if (item.media.youtube) {
    src = `https://www.youtube-nocookie.com/embed/${item.media.youtube}?autoplay=1&rel=0`;
    frame.classList.remove("is-audio");
  } else if (item.media.bandcamp) {
    src = `https://bandcamp.com/EmbeddedPlayer/album=${item.media.bandcamp}/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/transparent=true/`;
    frame.classList.add("is-audio");
  } else {
    return;
  }
  frame.innerHTML = `<iframe src="${src}" title="${item.title.replace(/&nbsp;/g, " ")}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  overlay.showModal();
  history.replaceState(null, "", "#" + item.slug);
}

function closeOverlay() {
  if (overlay.open) overlay.close();
}

overlay.addEventListener("close", () => {
  frame.innerHTML = "";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
});

document.getElementById("overlay-close").addEventListener("click", closeOverlay);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeOverlay();
});

// open straight into an item if the URL carries its hash
const wanted = location.hash.slice(1);
if (wanted) {
  const item = ITEMS.find((i) => i.slug === wanted);
  if (item && item.media && !item.media.href) openItem(item);
}

document.getElementById("year").textContent = new Date().getFullYear();
