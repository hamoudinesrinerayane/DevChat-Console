document.addEventListener('DOMContentLoaded', () => {
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const typingIndicator = document.getElementById('typingIndicator');
const themeToggle = document.getElementById('themeToggle');
const clearChat = document.getElementById('clearChat');
const confirmationModal = document.getElementById('confirmationModal');
const modalMessage = document.getElementById('modalMessage');
const modalCancel = document.getElementById('modalCancel');
const modalConfirm = document.getElementById('modalConfirm');

// Initialize chat
setTimeout(() => {
addBotMessage("DevChat initialized. How can I assist with your development tasks today?");
}, 500);

// Toggle theme
themeToggle.addEventListener('click', () => {
document.body.classList.toggle('light-mode');
const isLight = document.body.classList.contains('light-mode');
themeToggle.innerHTML = `
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
${isLight ?
'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"></path>' :
'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'}
</svg>
${isLight ? 'Dark' : 'Light'}
`;
});

// Clear chat
clearChat.addEventListener('click', () => {
clearChat.classList.add('shake');
setTimeout(() => clearChat.classList.remove('shake'), 400);

if (chatMessages.children.length > 0) {
showConfirmationModal(
"Are you sure you want to clear all messages?",
() => {
chatMessages.innerHTML = '';
setTimeout(() => {
addBotMessage("Chat history cleared. How can I help you now?");
}, 300);
}
);
} else {
addBotMessage("Chat is already empty. What would you like to discuss?");
}
});

// Custom confirmation modal
function showConfirmationModal(message, confirmCallback) {
modalMessage.textContent = message;
confirmationModal.classList.add('active');

const handleConfirm = () => {
confirmationModal.classList.remove('active');
confirmCallback();
modalConfirm.removeEventListener('click', handleConfirm);
modalCancel.removeEventListener('click', handleCancel);
};

const handleCancel = () => {
confirmationModal.classList.remove('active');
modalConfirm.removeEventListener('click', handleConfirm);
modalCancel.removeEventListener('click', handleCancel);
};

modalConfirm.addEventListener('click', handleConfirm);
modalCancel.addEventListener('click', handleCancel);
}

// Send message function
function sendMessage() {
const message = userInput.value.trim();
if (message) {
addUserMessage(message);
userInput.value = '';

setTimeout(() => {
typingIndicator.classList.add('visible');

setTimeout(() => {
typingIndicator.classList.remove('visible');
const response = generateResponse(message);
addBotMessage(response);
}, 1000 + Math.random() * 1000);
}, 300);
}
}

// Generate responses
function generateResponse(input) {
input = input.toLowerCase();

if (input.includes('hello') || input.includes('hi')) {
return "Hello developer. What are we working on today?";
}
else if (input.includes('error')) {
return "To debug that error, I recommend checking: \n1. Stack trace\n2. Variable states\n3. API responses";
}
else if (input.includes('code')) {
return "Here's a code solution approach:\n\nfunction optimizedSolution(params) {\n  // Implement efficient algorithm\n  return result;\n}";
}
else {
const responses = [
"Understood. What's the next requirement?",
"From a technical perspective, consider:",
"Let me analyze that...",
"For optimal performance, I recommend:"
];
return responses[Math.floor(Math.random() * responses.length)];
}
}

// Add messages to chat
function addUserMessage(text) {
const messageDiv = document.createElement('div');
messageDiv.className = 'message user-message';

const now = new Date();
const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

messageDiv.innerHTML = `
<div class="message-content">
${text.replace(/\n/g, '<br>')}
<div class="message-time">${timeString}</div>
</div>
`;

chatMessages.appendChild(messageDiv);
scrollToBottom();
}

function addBotMessage(text) {
const messageDiv = document.createElement('div');
messageDiv.className = 'message bot-message';

const now = new Date();
const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

messageDiv.innerHTML = `
<div class="message-content">
${text.replace(/\n/g, '<br>')}
<div class="message-time">${timeString}</div>
</div>
`;

chatMessages.appendChild(messageDiv);
scrollToBottom();
}

function scrollToBottom() {
chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Event listeners
sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter' && !e.shiftKey) {
e.preventDefault();
sendMessage();
}
});
});
