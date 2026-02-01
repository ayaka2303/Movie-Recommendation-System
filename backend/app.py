from flask import Flask, request, jsonify
from textblob import TextBlob
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow requests from the frontend

@app.route('/')
def home():
    return "Backend is running!"

@app.route('/analyze-sentiment', methods=['POST'])
def analyze_sentiment():
    try:
        # Get the list of reviews from the frontend
        data = request.json
        reviews = data.get('reviews', [])

        if not reviews:
            return jsonify({"error": "No reviews provided"}), 400

        # Perform sentiment analysis
        sentiments = []
        for review in reviews:
            analysis = TextBlob(review)
            if analysis.sentiment.polarity > 0:
                sentiment = "Positive"
            elif analysis.sentiment.polarity < 0:
                sentiment = "Negative"
            else:
                sentiment = "Neutral"
            sentiments.append({"review": review, "sentiment": sentiment})

        # Return the analyzed sentiments
        return jsonify({"sentiments": sentiments})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
