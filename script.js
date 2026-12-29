
const MOVIGATO = "https://movigato.lol/";

const movies = [
  {
    title: "Avengers: Doomsday",
    year: "2026",
    genre: "Акција",
    url: "https://movigato.lol/title/movie/1003596"
  },
  {
    title: "Dune: Part Three",
    year: "2026",
    genre: "Научна фантастика",
    url: "https://movigato.lol/title/movie/1170608"
  },
  {
    title: "The Hunger Games: Sunrise on the Reaping",
    year: "2026",
    genre: "Авантура",
    url: "https://movigato.lol/title/movie/1300968"
  },
  {
    title: "Digger",
    year: "2026",
    genre: "Комедија",
    url: "https://movigato.lol/title/movie/1248832"
  },
  {
    title: "Ebenezer",
    year: "2026",
    genre: "Фантазија",
    url: "https://movigato.lol/title/movie/1567605"
  }
];

function openMovigato() {
  location.href = MOVIGATO;
}

function open2026() {
  location.href = MOVIGATO + "movies?year=2026";
}

function openSeries() {
  location.href = MOVIGATO + "series";
}

function openMovie(url) {
  location.href = url;
}

function renderMovies() {
  const query = document
    .getElementById("search")
    .value.toLowerCase();

  const grid = document.getElementById("movieGrid");
  const empty = document.getElementById("empty");

  grid.innerHTML = "";

  const filtered = movies.filter(movie =>
    (movie.title + " " + movie.genre)
      .toLowerCase()
      .includes(query)
  );

  filtered.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie";
    card.tabIndex = 0;

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const info = document.createElement("p");
    info.textContent = movie.year + " • " + movie.genre;

    const button = document.createElement("button");
    button.textContent = "ГЛЕДАЈ";

    button.onclick = () => openMovie(movie.url);
    card.onclick = () => openMovie(movie.url);

    card.onkeydown = event => {
      if (event.key === "Enter") {
        openMovie(movie.url);
      }
    };

    card.append(title, info, button);
    grid.appendChild(card);
  });

  empty.hidden = filtered.length > 0;
}

// Часовник
function updateClock() {
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit"
    });
}

updateClock();
setInterval(updateClock, 30000);
renderMovies();

// Навигација со TV далечинско
document.addEventListener("keydown", event => {
  const keys = [
    "ArrowRight",
    "ArrowLeft",
    "ArrowDown",
    "ArrowUp"
  ];

  if (!keys.includes(event.key)) return;

  const elements = [
    ...document.querySelectorAll(
      'button, a, input, .movie'
    )
  ].filter(el => el.offsetParent !== null);

  const current = elements.indexOf(document.activeElement);

  if (current === -1) {
    elements[0]?.focus();
    return;
  }

  const direction =
    event.key === "ArrowRight" ||
    event.key === "ArrowDown" ? 1 : -1;

  const next = Math.max(
    0,
    Math.min(elements.length - 1, current + direction)
  );

  elements[next]?.focus();
});
