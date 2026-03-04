const global = {
  currentPage: window.location.pathname,
};

// ------------FUNCIONES ASINCRONICAS---------

//Funcion de pagina popular, fetch data de peliculas populares
async function displayPopularMovies() {
  const { results } = await fetchAPIData("movie/popular");
  results.forEach((movie) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
          <a href="movie-details.html?id=${movie.id}">
            ${
              movie.poster_path
                ? `<img
              src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
              class="card-img-top"
              alt="${movie.title}"
            />`
                : `
            <img
              src="images/no-image.jpg"
              class="card-img-top"
              alt="${movie.title}"
            />
            `
            }
          </a>
          <div class="card-body">
            <h5 class="card-title">${movie.title}</h5>
            <p class="card-text">
              <small class="text-muted">Release: ${movie.release_date}</small>
            </p>
          </div>
    `;

    document.querySelector("#popular-movies").appendChild(div);
  });
}

async function displayPopularShows() {
  const { results } = await fetchAPIData("tv/popular");
  results.forEach((show) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
          <a href="tv-details.html?id=${show.id}">
            ${
              show.poster_path
                ? `<img
              src="https://image.tmdb.org/t/p/w500${show.poster_path}"
              class="card-img-top"
              alt="${show.name}"
            />`
                : `
            <img
              src="images/no-image.jpg"
              class="card-img-top"
              alt="${show.name}"
            />
            `
            }
          </a>
          <div class="card-body">
            <h5 class="card-title">${show.name}</h5>
            <p class="card-text">
              <small class="text-muted">Air Date: ${show.first_air_date}</small>
            </p>
          </div>
    `;

    document.querySelector("#popular-shows").appendChild(div);
  });
}

async function displayMovieDetails() {
  const movieId = window.location.search.split("=")[1];

  const movie = await fetchAPIData(`movie/${movieId}`);

  const div = document.createElement("div");

  div.innerHTML = `
  <div class="details-top">
          <div>
            ${
              movie.poster_path
                ? `<img
              src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
              class="card-img-top"
              alt="${movie.title}"
            />`
                : `
            <img
              src="images/no-image.jpg"
              class="card-img-top"
              alt="${movie.title}"
            />
            `
            }
          </div>
          <div>
            <h2>${movie.title}</h2>
            <p>
              <i class="fas fa-star text-primary"></i>
              ${movie.vote_average.toFixed(1)} / 10
            </p>
            <p class="text-muted">Release Date: ${movie.release_date}</p>
            <p>
              ${movie.overview}
            </p>
            <h5>Genres</h5>
            <ul class="list-group">
              ${movie.genres.map((genre) => `<li>${genre.name}</li>`).join(``)}
            </ul>
            <a href="${movie.homepage}" target="_blank" class="btn">Visit Movie Homepage</a>
          </div>
        </div>
        <div class="details-bottom">
          <h2>Movie Info</h2>
          <ul>
            <li><span class="text-secondary">Budget:</span> 
            $${addCommastoNumber(movie.budget)}
            </li>
            <li><span class="text-secondary">Revenue:</span> $${addCommastoNumber(movie.revenue)}</li>
            <li><span class="text-secondary">Runtime:</span> ${movie.runtime} minutes</li>
            <li><span class="text-secondary">Status:</span> ${movie.status}</li>
          </ul>
          <h4>Production Companies</h4>
          <div class="list-group">${movie.production_companies
            .map(
              (company) => `<span>
            ${company.name}</span>`,
            )
            .join("")}</div>
        </div>
  `;

  document.querySelector("#movie-details").appendChild(div);
}

//Function to fetch data from API

async function fetchAPIData(endpoint) {
  const API_KEY = "bb81937fb96b409790c38064be80cb72"; //Conveniencia, generalmente se almacenaria en una base de datos o env en un servidor
  const API_URL = "https://api.themoviedb.org/3/";

  showSpinner();

  const res = await fetch(
    `${API_URL}${endpoint}?api_key=${API_KEY}&language=en-US`,
  );

  hideSpinner();

  const data = await res.json();

  return data;
}

// ------------FUNCIONES SINCRONICAS---------

//Highlight un link activo

function highlighActiveLink() {
  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    if (link.getAttribute("href") === global.currentPage) {
      link.classList.add("active");
    }
  });
}

function showSpinner() {
  document.querySelector(".spinner").classList.add("show");
}

function hideSpinner() {
  document.querySelector(".spinner").classList.remove("show");
}

function addCommastoNumber(number) {
  // Source - https://stackoverflow.com/a/2901298
  // Posted by Elias Zamaria, modified by community. See post 'Timeline' for change history
  // Retrieved 2026-03-04, License - CC BY-SA 4.0
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

//Init

function init() {
  switch (global.currentPage) {
    case "/":
    case "/index.html":
      displayPopularMovies();
      break;
    case `/shows.html`:
      displayPopularShows();
      break;
    case "/movie-details.html":
      displayMovieDetails();
      console.log("Movie Details");
      break;
    case "/tv-details.html":
      console.log("TV Details");
      break;
    case "/search,html":
      console.log("Search");
      break;
  }

  highlighActiveLink();
}

document.addEventListener("DOMContentLoaded", init);
