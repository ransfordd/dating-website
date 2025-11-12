// Mock conversations data
const conversations = [
    {
        id: 1,
        name: 'Emma',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        lastMessage: 'Hey! How are you doing?',
        time: '2 hours ago',
        messages: [
            { text: 'Hey! How are you doing?', sent: false, time: '2 hours ago' },
            { text: 'I\'m doing great, thanks for asking! How about you?', sent: true, time: '1 hour ago' },
            { text: 'I\'m good too! Would love to chat more.', sent: false, time: '30 mins ago' }
        ]
    },
    {
        id: 2,
        name: 'Sarah',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        lastMessage: 'Thanks for the message!',
        time: '5 hours ago',
        messages: [
            { text: 'Hi there!', sent: true, time: '6 hours ago' },
            { text: 'Thanks for the message!', sent: false, time: '5 hours ago' }
        ]
    },
    {
        id: 3,
        name: 'Sophia',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        lastMessage: 'I love traveling too!',
        time: '1 day ago',
        messages: [
            { text: 'I love traveling too!', sent: false, time: '1 day ago' }
        ]
    }
];

let currentConversation = null;

// Load conversations
function loadConversations() {
    const conversationsList = document.getElementById('conversationsList');
    conversationsList.innerHTML = '';
    
    conversations.forEach(conv => {
        const convItem = document.createElement('div');
        convItem.className = 'conversation-item';
        convItem.onclick = () => openConversation(conv.id);
        convItem.innerHTML = `
            <div class="conversation-avatar" style="background-image: url('${conv.avatar}')"></div>
            <div class="conversation-info">
                <h4>${conv.name}</h4>
                <p>${conv.lastMessage}</p>
                <small style="color: var(--text-light);">${conv.time}</small>
            </div>
        `;
        conversationsList.appendChild(convItem);
    });
}

// Open conversation
function openConversation(conversationId) {
    currentConversation = conversations.find(c => c.id === conversationId);
    if (!currentConversation) return;
    
    // Update chat header
    document.getElementById('chatAvatar').style.backgroundImage = `url('${currentConversation.avatar}')`;
    document.getElementById('chatUserName').textContent = currentConversation.name;
    
    // Load messages
    loadMessages(currentConversation.messages);
    
    // Enable input and buttons
    document.getElementById('messageInput').disabled = false;
    document.getElementById('sendButton').disabled = false;
    document.getElementById('emojiButton').disabled = false;
    document.getElementById('attachButton').disabled = false;
    
    // Mark messages as read
    currentConversation.messages.forEach(msg => {
        if (!msg.sent) {
            msg.read = true;
        }
    });
}

// Load messages
function loadMessages(messages) {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = '';
    
    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sent ? 'sent' : 'received'}`;
        
        let content = '';
        if (msg.type === 'image') {
            content = `<img src="${msg.media}" alt="Shared image" class="message-media">`;
        } else if (msg.type === 'video') {
            content = `<video src="${msg.media}" controls class="message-media"></video>`;
        } else {
            content = sanitizeHTML(msg.text);
        }
        
        const readStatus = msg.sent && msg.read ? '<span class="message-read">✓✓</span>' : (msg.sent ? '<span class="message-sent">✓</span>' : '');
        
        messageDiv.innerHTML = `
            <div class="message-bubble">
                ${content}
            </div>
            <div class="message-meta">
                <small style="color: var(--text-light); font-size: 0.8rem;">${msg.time}</small>
                ${readStatus}
            </div>
        `;
        chatMessages.appendChild(messageDiv);
    });
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Enhanced message features
let typingTimeout = null;
let isTyping = false;

// Send message
const sendButton = document.getElementById('sendButton');
const messageInput = document.getElementById('messageInput');
const emojiButton = document.getElementById('emojiButton');
const attachButton = document.getElementById('attachButton');

if (sendButton && messageInput) {
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Typing indicator
    messageInput.addEventListener('input', () => {
        if (!currentConversation) return;
        handleTyping();
    });
}

// Emoji picker
if (emojiButton && messageInput) {
    EmojiPicker.init(messageInput);
    emojiButton.addEventListener('click', (e) => {
        e.preventDefault();
        EmojiPicker.toggle();
    });
}

// Attach file
if (attachButton) {
    attachButton.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*,video/*';
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleFileUpload(file);
            }
        });
        input.click();
    });
}

function handleTyping() {
    if (!isTyping) {
        isTyping = true;
        // Send typing indicator to server
        // API.messages.typing(currentConversation.id, true);
    }

    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        isTyping = false;
        // API.messages.typing(currentConversation.id, false);
    }, 1000);
}

function handleFileUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const message = {
            text: '',
            type: file.type.startsWith('image/') ? 'image' : 'video',
            media: e.target.result,
            sent: true,
            time: 'Just now',
            read: false
        };
        currentConversation.messages.push(message);
        loadMessages(currentConversation.messages);
    };
    reader.readAsDataURL(file);
}

function sendMessage() {
    if (!currentConversation || !messageInput.value.trim()) return;
    
    const messageText = messageInput.value;
    const newMessage = {
        text: messageText,
        sent: true,
        time: 'Just now',
        read: false
    };
    
    currentConversation.messages.push(newMessage);
    loadMessages(currentConversation.messages);
    
    messageInput.value = '';
    
    // Simulate read receipt after 3 seconds
    setTimeout(() => {
        newMessage.read = true;
        loadMessages(currentConversation.messages);
    }, 3000);
    
    // Simulate reply after 2 seconds
    setTimeout(() => {
        const reply = {
            text: 'Thanks for your message!',
            sent: false,
            time: 'Just now',
            read: false
        };
        currentConversation.messages.push(reply);
        loadMessages(currentConversation.messages);
    }, 2000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadConversations();
});



