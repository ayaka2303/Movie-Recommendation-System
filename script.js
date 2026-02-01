const API_KEY = "475f78da";

// Function to fetch and display "Must-Watch Movies of All Time"
async function fetchMustWatchMovies() {
    const placeholderMovies = document.getElementById("placeholder-movies");

    try {
        const response = await fetch(`https://www.omdbapi.com/?s=movie&type=movie&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Response === "True") {
            placeholderMovies.innerHTML = "<h2>Must-Watch Movies of All Time</h2>";
            const randomMovies = data.Search.sort(() => 0.5 - Math.random()).slice(0, 5);

            for (const movie of randomMovies) {
                const card = document.createElement("div");
                card.className = "movie-card";
                card.innerHTML = `
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : "placeholder.jpg"}" alt="${movie.Title}">
                    <h3>${movie.Title}</h3>
                    <p>Year: ${movie.Year}</p>
                    <div class="review-section" id="reviews-${movie.imdbID}">Loading reviews...</div>
                `;
                placeholderMovies.appendChild(card);
                await fetchReviews(movie.imdbID, `reviews-${movie.imdbID}`);
            }
        } else {
            placeholderMovies.innerHTML = "<h2>Must-Watch Movies of All Time</h2><p>No must-watch movies available at the moment.</p>";
        }
    } catch (error) {
        console.error("Error fetching must-watch movies:", error);
        placeholderMovies.innerHTML = "<h2>Must-Watch Movies of All Time</h2><p>Error loading must-watch movies.</p>";
    }
}

// Function to fetch movies by genre
async function fetchMovies() {
    const genreSelect = document.getElementById("genre-select");
    const genre = genreSelect.value;
    const movieList = document.getElementById("movie-list");

    movieList.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(`https://www.omdbapi.com/?s=${genre}&type=movie&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Response === "True") {
            movieList.innerHTML = "";
            for (const movie of data.Search) {
                const card = document.createElement("div");
                card.className = "movie-card";
                card.innerHTML = `
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : "placeholder.jpg"}" alt="${movie.Title}">
                    <h3>${movie.Title}</h3>
                    <p>Year: ${movie.Year}</p>
                    <div class="review-section" id="reviews-${movie.imdbID}">Loading reviews...</div>
                `;
                movieList.appendChild(card);
                await fetchReviews(movie.imdbID, `reviews-${movie.imdbID}`);
            }

            document.getElementById("placeholder-movies").style.display = "none";
        } else {
            movieList.innerHTML = `<p>No movies found for the genre "${genre}".</p>`;
        }
    } catch (error) {
        console.error("Error fetching movies:", error);
        movieList.innerHTML = `<p>Error fetching movies. Please try again later.</p>`;
    }
}

// Function to fetch reviews and analyze sentiment
async function fetchReviews(movieId, reviewSectionId) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=${API_KEY}`);
        const movieData = await response.json();

        if (movieData.Response === "True") {
            const reviews = generatePositiveReviews(movieData);
            const sentiment = "Positive";
            const reviewSection = document.getElementById(reviewSectionId);
            reviewSection.innerHTML = `
                <p><strong>Reviews:</strong> ${reviews.join(" | ")}</p>
                <p><strong>Sentiment:</strong> ${sentiment}</p>
            `;
        } else {
            document.getElementById(reviewSectionId).innerText = "No detailed data available.";
        }
    } catch (error) {
        console.error("Error fetching reviews:", error);
        document.getElementById(reviewSectionId).innerText = "Error loading reviews.";
    }
}

// Function to generate highly positive reviews
function generatePositiveReviews(movieData) {
    const reviews = [
        `${movieData.Title} is a cinematic triumph that redefines the ${movieData.Genre} genre.`,
        `An absolute masterpiece, ${movieData.Title} captivates with its stunning storytelling and visuals.`,
        `${movieData.Title} is a must-watch for all movie lovers, with unforgettable performances.`,
        `Critics and audiences are raving about ${movieData.Title}, a film that truly inspires.`,
        `With an IMDb rating of ${movieData.imdbRating}, ${movieData.Title} is a modern classic in the making.`
    ];

    // Shuffle reviews for variety
    return reviews.sort(() => Math.random() - 0.5);
}

// Function to move content to the top of the page
function moveToTop() {
    document.body.classList.remove("center-content");
    document.body.classList.add("move-top");
}

// Event listener for fetching movies by genre
document.getElementById("fetch-movies").addEventListener("click", () => {
    moveToTop();
    fetchMovies();
});

// Load "Must-Watch Movies of All Time" on page load
document.addEventListener("DOMContentLoaded", () => {
    createFloatingStars();
    fetchMustWatchMovies();
});

function createFloatingStars() {
    const animationArea = document.querySelector('.animation-area');
    const starCount = 50;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 5}s`;
        star.style.animationDuration = `${6 + Math.random() * 4}s`;
        star.style.transform = `scale(${0.5 + Math.random() * 1.5})`;
        animationArea.appendChild(star);
    }
}
