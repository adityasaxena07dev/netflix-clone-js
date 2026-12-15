/* ------------------------------------------------------------------
   TITLES DATA
   - img: paste a poster image URL here (or a local file like "img/bb.jpg").
          If it is empty, a coloured gradient card is used instead.
   - g:   the two gradient colours used when there is no image.
------------------------------------------------------------------- */
const titles = [
  { id: 1,  name: "The Dark Knight",  type: "movie",  year: 2008, rating: "UA 16+", genre: "Action, Crime",
    desc: "Batman faces the Joker, a criminal mastermind who plunges Gotham City into chaos and tests the hero's limits.",
    g: ["#0f2027", "#2c5364"], img: "" },
  { id: 2,  name: "Breaking Bad",     type: "series", year: 2008, rating: "A 18+",  genre: "Crime, Drama", seasons: "5 Seasons",
    desc: "A high-school chemistry teacher diagnosed with cancer teams up with a former student to build a drug empire.",
    g: ["#134e5e", "#71b280"], img: "" },
  { id: 3,  name: "Stranger Things",  type: "series", year: 2016, rating: "UA 16+", genre: "Sci-Fi, Horror", seasons: "4 Seasons",
    desc: "When a boy vanishes, a small town uncovers secret experiments, terrifying forces and one strange little girl.",
    g: ["#8e0e00", "#1f1c18"], img: "" },
  { id: 4,  name: "Money Heist",      type: "series", year: 2017, rating: "A 18+",  genre: "Thriller, Heist", seasons: "5 Parts",
    desc: "A mastermind known as the Professor recruits eight thieves for the biggest heist in history.",
    g: ["#cb2d3e", "#2b0a0e"], img: "" },
  { id: 5,  name: "Inception",        type: "movie",  year: 2010, rating: "UA 13+", genre: "Sci-Fi, Thriller",
    desc: "A thief who steals secrets through dreams is given one last job: planting an idea inside a target's mind.",
    g: ["#373b44", "#4286f4"], img: "" },
  { id: 6,  name: "Peaky Blinders",   type: "series", year: 2013, rating: "A 18+",  genre: "Crime, Drama", seasons: "6 Seasons",
    desc: "A gangster family in 1900s Birmingham rises through crime under the ruthless Tommy Shelby.",
    g: ["#232526", "#7b6a4f"], img: "" },
  { id: 7,  name: "Interstellar",     type: "movie",  year: 2014, rating: "UA 13+", genre: "Sci-Fi, Adventure",
    desc: "Explorers travel through a wormhole in space to find a new home for humanity.",
    g: ["#000428", "#004e92"], img: "" },
  { id: 8,  name: "Squid Game",       type: "series", year: 2021, rating: "A 18+",  genre: "Thriller, Survival", seasons: "2 Seasons",
    desc: "Hundreds of players in deep debt risk their lives in deadly children's games for a huge cash prize.",
    g: ["#ee0979", "#1a1a2e"], img: "" },
  { id: 9,  name: "Dark",             type: "series", year: 2017, rating: "A 18+",  genre: "Sci-Fi, Mystery", seasons: "3 Seasons",
    desc: "A missing child sets four families on a hunt for answers that stretch across time.",
    g: ["#1e130c", "#9a8478"], img: "" },
  { id: 10, name: "Game of Thrones",  type: "series", year: 2011, rating: "A 18+",  genre: "Fantasy, Drama", seasons: "8 Seasons",
    desc: "Noble families fight for control of the Iron Throne while an ancient threat gathers in the North.",
    g: ["#2c3e50", "#bdc3c7"], img: "" },
  { id: 11, name: "Better Call Saul", type: "series", year: 2015, rating: "A 18+",  genre: "Crime, Drama", seasons: "6 Seasons",
    desc: "Small-time lawyer Jimmy McGill slowly becomes the fast-talking Saul Goodman.",
    g: ["#f09819", "#3a1c00"], img: "" },
  { id: 12, name: "The Witcher",      type: "series", year: 2019, rating: "A 18+",  genre: "Fantasy, Action", seasons: "3 Seasons",
    desc: "Geralt of Rivia, a monster hunter, struggles to find his place in a world where people are often more wicked than beasts.",
    g: ["#485563", "#29323c"], img: "" },
  { id: 13, name: "Avengers: Endgame", type: "movie", year: 2019, rating: "UA 13+", genre: "Action, Sci-Fi",
    desc: "The Avengers assemble once more to undo the damage caused by Thanos.",
    g: ["#41295a", "#2f0743"], img: "" },
  { id: 14, name: "Joker",            type: "movie",  year: 2019, rating: "A 18+",  genre: "Crime, Drama",
    desc: "A failed comedian in a broken city slides into madness and becomes a symbol of chaos.",
    g: ["#d38312", "#a83279"], img: "" },
  { id: 15, name: "Wednesday",        type: "series", year: 2022, rating: "UA 13+", genre: "Fantasy, Mystery", seasons: "2 Seasons",
    desc: "Wednesday Addams investigates a monster mystery at Nevermore Academy.",
    g: ["#0f0c29", "#8e7cc3"], img: "" },
  { id: 16, name: "Sherlock",         type: "series", year: 2010, rating: "UA 16+", genre: "Crime, Mystery", seasons: "4 Seasons",
    desc: "A modern-day Sherlock Holmes and Dr. Watson solve crimes across London.",
    g: ["#3a6073", "#16222a"], img: "" },
  { id: 17, name: "The Shawshank Redemption", type: "movie", year: 1994, rating: "UA 16+", genre: "Drama",
    desc: "Two imprisoned men bond over the years, finding solace and eventual redemption.",
    g: ["#606c88", "#3f4c6b"], img: "" },
  { id: 18, name: "Vikings",          type: "series", year: 2013, rating: "A 18+",  genre: "Action, History", seasons: "6 Seasons",
    desc: "Ragnar Lothbrok rises from farmer to legendary Viking king.",
    g: ["#1c92d2", "#0b1a2b"], img: "" }
];

/* ---------- Rows to show on the page ---------- */
const rows = [
  { id: "top",    title: "Trending Now",  filter: t => [2,3,1,8,4,5,9].includes(t.id) },
  { id: "shows",  title: "Web Series",    filter: t => t.type === "series" },
  { id: "movies", title: "Movies",        filter: t => t.type === "movie" },
  { id: "crime",  title: "Crime & Thriller", filter: t => /Crime|Thriller/.test(t.genre) },
  { id: "scifi",  title: "Sci-Fi & Fantasy", filter: t => /Sci-Fi|Fantasy/.test(t.genre) }
];

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);

// Background for a poster: image if given, otherwise gradient
function posterStyle(t) {
  if (t.img) return `background-image:url('${t.img}')`;
  return `background-image:linear-gradient(160deg, ${t.g[0]}, ${t.g[1]})`;
}

function makeCard(t) {
  const card = document.createElement("div");
  card.className = "card";
  card.style.cssText = posterStyle(t);
  card.tabIndex = 0;
  card.innerHTML = `
    <span class="card-badge">${t.type === "series" ? "SERIES" : "MOVIE"}</span>
    <div class="card-title">${t.name}</div>
    <div class="card-info">
      <b>${t.year} &bull; ${t.rating}</b>
      <span>${t.genre}</span>
    </div>`;
  card.addEventListener("click", () => openModal(t));
  card.addEventListener("keydown", e => { if (e.key === "Enter") openModal(t); });
  return card;
}

/* ---------- Build rows ---------- */
function renderRows(list) {
  const main = $("rows");
  main.innerHTML = "";

  if (list.length === 0) {
    main.innerHTML = `<p class="empty">No titles match your search. Try another name.</p>`;
    return;
  }

  rows.forEach(r => {
    const items = list.filter(r.filter);
    if (!items.length) return;

    const section = document.createElement("section");
    section.className = "row";
    section.id = r.id;
    section.innerHTML = `
      <h3>${r.title}</h3>
      <div class="row-wrap">
        <button class="arrow left" aria-label="Scroll left">&#8249;</button>
        <div class="slider"></div>
        <button class="arrow right" aria-label="Scroll right">&#8250;</button>
      </div>`;

    const slider = section.querySelector(".slider");
    items.forEach(t => slider.appendChild(makeCard(t)));

    section.querySelector(".left").onclick  = () => slider.scrollBy({ left: -slider.clientWidth * 0.8 });
    section.querySelector(".right").onclick = () => slider.scrollBy({ left:  slider.clientWidth * 0.8 });

    main.appendChild(section);
  });
}

/* ---------- Hero ---------- */
let heroIndex = 0;
const heroList = [titles[1], titles[2], titles[0], titles[7]]; // Breaking Bad, Stranger Things, Dark Knight, Squid Game

function setHero(t) {
  $("hero").style.backgroundImage = t.img
    ? `url('${t.img}')`
    : `linear-gradient(120deg, ${t.g[0]}, ${t.g[1]})`;
  $("heroTag").textContent = t.type === "series" ? "N  SERIES" : "N  FILM";
  $("heroTitle").textContent = t.name;
  $("heroDesc").textContent = t.desc;
  $("heroPlay").onclick = () => openModal(t);
  $("heroInfo").onclick = () => openModal(t);
}

setInterval(() => {                       // change hero every 8 seconds
  heroIndex = (heroIndex + 1) % heroList.length;
  setHero(heroList[heroIndex]);
}, 8000);

/* ---------- Modal ---------- */
function openModal(t) {
  $("modalBanner").style.cssText = posterStyle(t);
  $("modalTitle").textContent = t.name;
  $("modalMeta").innerHTML =
    `${t.year}<span>${t.rating} &bull; ${t.genre}${t.seasons ? " &bull; " + t.seasons : ""}</span>`;
  $("modalDesc").textContent = t.desc;
  $("modal").classList.add("open");
  $("modal").setAttribute("aria-hidden", "false");
}
function closeModal() {
  $("modal").classList.remove("open");
  $("modal").setAttribute("aria-hidden", "true");
}
$("modalClose").onclick = closeModal;
$("modal").addEventListener("click", e => { if (e.target === $("modal")) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- Search ---------- */
$("search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  renderRows(titles.filter(t => t.name.toLowerCase().includes(q) || t.genre.toLowerCase().includes(q)));
});

/* ---------- Navbar turns solid on scroll ---------- */
window.addEventListener("scroll", () => {
  $("navbar").classList.toggle("solid", window.scrollY > 60);
});

/* ---------- Start ---------- */
setHero(heroList[0]);
renderRows(titles);
