# Custom Chatbot Project - Future Interns ML Task 03

This project implements a custom retrieval-based chatbot using Python, Flask, and Scikit-Learn (TF-IDF). It serves a web interface where users can interact with the bot.

## Project Structure

- `app.py`: The Flask web server and API endpoint.
- `chatbot.py`: The NLP logic (TF-IDF model, data loading, response generation).
- `website/`: Contains the frontend (HTML, CSS, JS).
- `dialogs.txt`: Training data for small talk.
- `twcs.csv`: Training data for customer support queries.
- `requirements.txt`: Python dependencies.

## Setup & Installation

1.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

2.  **Run the Application**:
    ```bash
    python app.py
    ```

3.  **Access the Chatbot**:
    Open your browser and go to: [http://localhost:5000](http://localhost:5000)

## How it Works

1.  **Data Loading**: The bot loads conversation pairs from `dialogs.txt` and a subset of `twcs.csv`.
2.  **Training**: It uses `TfidfVectorizer` to convert all questions into numerical vectors.
3.  **Inference**: When you send a message:
    - The message is converted to a vector.
    - Cosine similarity is calculated against all known questions.
    - The answer corresponding to the most similar question is returned.
    - If similarity is too low, a fallback message is returned.

## Features

- **Web Interface**: A clean, responsive chat widget.
- **API**: A simple REST API (`/chat`) for getting responses.
- **NLP**: Uses TF-IDF and Cosine Similarity for matching queries.
