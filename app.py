from flask import Flask, request, jsonify, send_from_directory
from chatbot import chatbot
import os

app = Flask(__name__, static_folder='website')

@app.route('/')
def index():
    return send_from_directory('website', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('website', path)

@app.route('/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message')
    
    if not user_message:
        return jsonify({"error": "No message provided"}), 400
    
    response = chatbot.get_response(user_message)
    return jsonify({"response": response})

if __name__ == '__main__':
    print("Starting Flask server at http://localhost:5000")
    app.run(debug=True, port=5000)
