// Fetch and display reviews with advanced sentiment analysis
async function getReviews(movieId) {
    try {
        // Placeholder reviews (replace with actual reviews from an API)
        const reviews = [
            "The movie was amazing and well-directed!",
            "It was boring and poorly acted.",
            "A decent watch for the weekend."
        ];

        // Send reviews to the backend for sentiment analysis
        const response = await fetch("http://127.0.0.1:5000/analyze-sentiment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ reviews: reviews }),
        });

        const data = await response.json();

        if (data.error) {
            console.error(data.error);
            document.getElementById(`reviews-${movieId}`).innerText = "Error analyzing sentiment.";
            return;
        }

        // Display sentiments on the frontend
        const sentiments = data.sentiments
            .map((item) => `${item.review} - Sentiment: ${item.sentiment}`)
            .join("<br>");

        document.getElementById(`reviews-${movieId}`).innerHTML = sentiments;
    } catch (error) {
        console.error("Error fetching reviews:", error);
        document.getElementById(`reviews-${movieId}`).innerText = "Error fetching reviews.";
    }
}
