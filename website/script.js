function toggleChat() {
    const widget = document.getElementById('chatWidget');
    const icon = document.getElementById('toggleIcon');
    widget.classList.toggle('minimized');
    
    if (widget.classList.contains('minimized')) {
        icon.textContent = '▼';
    } else {
        icon.textContent = '▲';
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

async function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user-message');
    input.value = '';
    
    // Show loading or waiting state (optional)
    
    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });
        
        const data = await response.json();
        
        // Add bot response to chat
        addMessage(data.response, 'bot-message');
        
    } catch (error) {
        console.error('Error:', error);
        addMessage("Sorry, I'm having trouble connecting to the server.", 'bot-message');
    }
}

function addMessage(text, className) {
    const chatBody = document.getElementById('chatBody');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    messageDiv.textContent = text;
    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}
