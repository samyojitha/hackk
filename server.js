const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const OpenAI = require('openai');
const axios = require('axios');

// Initialize OpenAI (use environment variable or set your API key)
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
}) : null;

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Serve static files
app.use(express.static(path.join(__dirname)));
app.use(express.json()); // Parse JSON bodies

// Store connected users and messages
const connectedUsers = new Map();
const chatRooms = new Map(); // Store messages per room
const pendingMessages = new Map(); // Messages waiting for counselor response
let aiEnabled = true; // Enable/disable AI auto-responses

// Default room for faculty help line
const DEFAULT_ROOM = 'faculty-help-line';
const COUNSELOR_ROOM = 'counselor-room';

// Store conversation context for better AI responses
const conversationContext = new Map();

// Enhanced AI response function using OpenAI
async function getAIResponse(userMessage, userId = 'default', conversationHistory = []) {
    try {
        // If OpenAI is configured, use it
        if (openai) {
            // Get full conversation history for better context
            const userContext = conversationContext.get(userId) || [];
            const recentHistory = [...userContext, ...conversationHistory].slice(-8); // Last 8 messages
            
            const messages = [
                {
                    role: 'system',
                    content: `You are a friendly, empathetic, and conversational AI assistant for a faculty help line. 
                    
IMPORTANT GUIDELINES:
- Be natural and friendly, like talking to a friend
- Ask follow-up questions to understand the situation better
- If someone mentions a problem or unsafe situation, ask: "Where are you now? Are you safe? What happened?"
- Remember what the user said earlier and reference it
- Show genuine concern and empathy
- Keep responses conversational (2-4 sentences)
- Always try to help and provide guidance
- Be supportive and understanding

Examples:
- User: "hello" → You: "Hello! How can I help you today? What brings you here?"
- User: "I have an issue" → You: "I'm sorry to hear that. Can you tell me more about what's happening? Where are you right now? Are you safe?"
- User: "I feel unsafe" → You: "I'm concerned about your safety. Where are you now? What happened? Are you in a safe place right now?"

Be conversational, ask questions, and show you care.`
                },
                ...recentHistory,
                {
                    role: 'user',
                    content: userMessage
                }
            ];

            const completion = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: messages,
                max_tokens: 200,
                temperature: 0.8 // More creative and conversational
            });

            const aiResponse = completion.choices[0].message.content.trim();
            
            // Update conversation context
            if (!conversationContext.has(userId)) {
                conversationContext.set(userId, []);
            }
            const context = conversationContext.get(userId);
            context.push({ role: 'user', content: userMessage });
            context.push({ role: 'assistant', content: aiResponse });
            if (context.length > 12) context.shift(); // Keep last 12 exchanges for better memory
            
            return aiResponse;
        }
    } catch (error) {
        console.error('OpenAI API Error:', error.message);
    }

    // Fallback to enhanced rule-based responses - more conversational and ChatGPT-like
    const lowerMessage = userMessage.toLowerCase();
    const userContext = conversationContext.get(userId) || [];
    const lastUserMessage = userContext.length > 0 ? userContext[userContext.length - 2]?.content?.toLowerCase() : '';
    
    // Greeting responses - ask follow-up questions
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage === 'hey') {
        return 'Hello! How can I help you today? What brings you here?';
    }
    
    // Problem/issue responses - ask safety questions
    if (lowerMessage.includes('problem') || lowerMessage.includes('issue') || lowerMessage.includes('trouble')) {
        if (lowerMessage.includes('unsafe') || lowerMessage.includes('danger') || lowerMessage.includes('scared')) {
            return 'I\'m concerned about your safety. Where are you right now? Are you safe? What happened? Please tell me more so I can help you.';
        }
        return 'I\'m sorry to hear you\'re having a problem. Can you tell me more about what\'s happening? What exactly is the issue you\'re facing?';
    }
    
    // Unsafe/danger responses - immediate concern
    if (lowerMessage.includes('unsafe') || lowerMessage.includes('danger') || lowerMessage.includes('scared') || lowerMessage.includes('afraid')) {
        return 'I\'m very concerned about your safety. Where are you now? Are you in a safe place? What happened? Please tell me everything so I can help you properly.';
    }
    
    // Help requests
    if (lowerMessage.includes('help') || lowerMessage.includes('need help')) {
        return 'I\'m here to help you! What do you need assistance with? Can you tell me more about your situation?';
    }
    
    // Thank you responses
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
        return 'You\'re very welcome! Is there anything else I can help you with? Feel free to ask if you need anything.';
    }
    
    // Question responses
    if (lowerMessage.includes('question') || lowerMessage.includes('ask')) {
        return 'I\'d be happy to answer your question! What would you like to know? Please go ahead and ask.';
    }
    
    // If user mentioned something before, reference it
    if (userContext.length > 2) {
        const previousTopic = userContext[userContext.length - 4]?.content || '';
        if (previousTopic && !lowerMessage.includes('yes') && !lowerMessage.includes('no')) {
            return `I understand. Can you tell me more about that? Also, regarding what you mentioned earlier - ${previousTopic.substring(0, 50)}... - is that still a concern?`;
        }
    }
    
    // Check for keywords with more context
    for (const [keyword, responses] of Object.entries(enhancedResponses)) {
        if (lowerMessage.includes(keyword)) {
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }
    
    // Context-aware default responses
    const contextResponses = [
        'I understand. Can you provide more details about that? I want to make sure I give you the best help possible.',
        'Thank you for sharing that with me. Let me help you with this. Could you tell me a bit more about what you need?',
        'I\'m here to support you. To give you the most helpful response, could you provide a bit more context about your situation?',
        'That\'s important information. Let me help you with this. What specific aspect would you like me to focus on?',
        'I appreciate you reaching out. To better assist you, could you share more details about what you\'re looking for?'
    ];
    
    // Use conversation context to avoid repetition
    const userIdContext = conversationContext.get(userId) || [];
    const lastResponse = userIdContext.length > 0 ? userIdContext[userIdContext.length - 1]?.content : '';
    
    // Avoid repeating the same response
    let response = contextResponses[Math.floor(Math.random() * contextResponses.length)];
    if (lastResponse === response && contextResponses.length > 1) {
        response = contextResponses.find(r => r !== lastResponse) || response;
    }
    
    return response;
}

// Socket.io connection handling
io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // User joins the chat
    socket.on('join-chat', (userData) => {
        const { username, role } = userData;
        socket.username = username || 'Anonymous';
        socket.role = role || 'student';
        
        if (socket.role === 'counselor') {
            socket.room = COUNSELOR_ROOM;
            socket.join(COUNSELOR_ROOM);
            socket.join(DEFAULT_ROOM); // Counselors can see both rooms
        } else {
            socket.room = DEFAULT_ROOM;
            socket.join(DEFAULT_ROOM);
        }
        
        connectedUsers.set(socket.id, { 
            username: socket.username, 
            role: socket.role,
            socketId: socket.id
        });
        
        // Initialize room messages if not exists
        if (!chatRooms.has(DEFAULT_ROOM)) {
            chatRooms.set(DEFAULT_ROOM, []);
        }

        // Send welcome message
        const welcomeMessage = {
            id: Date.now(),
            username: 'System',
            message: socket.role === 'counselor' 
                ? `Counselor ${socket.username} is now online` 
                : `${socket.username} joined the chat`,
            timestamp: new Date().toISOString(),
            type: 'system'
        };
        
        socket.emit('message', welcomeMessage);
        
        // Send chat history
        const history = chatRooms.get(DEFAULT_ROOM);
        socket.emit('chat-history', history);

        // If counselor, send pending messages
        if (socket.role === 'counselor') {
            const pending = Array.from(pendingMessages.values());
            socket.emit('pending-messages', pending);
        }

        // Notify others
        socket.to(DEFAULT_ROOM).emit('user-joined', {
            username: socket.username,
            message: socket.role === 'counselor' 
                ? `Counselor ${socket.username} is now available` 
                : `${socket.username} joined the chat`,
            role: socket.role
        });

        // Update online users count
        const onlineCount = io.sockets.adapter.rooms.get(DEFAULT_ROOM)?.size || 0;
        io.to(DEFAULT_ROOM).emit('online-count', onlineCount);
        
        // Notify counselors about new student
        if (socket.role === 'student') {
            io.to(COUNSELOR_ROOM).emit('new-student-online', {
                username: socket.username,
                socketId: socket.id
            });
        }
    });

    // Handle incoming messages
    socket.on('send-message', (data) => {
        const { message, username, replyTo, useAI } = data;
        const userRole = socket.role || 'student';
        const isCounselor = userRole === 'counselor';
        
        const messageData = {
            id: Date.now(),
            username: username || socket.username || 'Anonymous',
            message: message,
            timestamp: new Date().toISOString(),
            type: isCounselor ? 'counselor' : 'student',
            role: userRole,
            socketId: socket.id,
            replyTo: replyTo || null // Link to original message if replying
        };

        // Store message in room history
        const roomMessages = chatRooms.get(DEFAULT_ROOM) || [];
        roomMessages.push(messageData);
        // Keep only last 100 messages
        if (roomMessages.length > 100) {
            roomMessages.shift();
        }
        chatRooms.set(DEFAULT_ROOM, roomMessages);

        // If student message, add to pending for counselors
        if (!isCounselor) {
            pendingMessages.set(messageData.id, messageData);
            // Notify counselors
            io.to(COUNSELOR_ROOM).emit('new-message', messageData);
        } else {
            // Remove from pending when counselor responds
            if (replyTo) {
                pendingMessages.delete(replyTo);
            }
        }

        // Broadcast to all users in the room
        io.to(DEFAULT_ROOM).emit('message', messageData);

        // Auto AI response if enabled and student message (and not from counselor)
        if (!isCounselor && aiEnabled && useAI !== false) {
            // Get full conversation history for better context
            const userHistory = Array.from(roomMessages)
                .filter(m => m.socketId === socket.id || (m.type === 'ai' && m.replyTo))
                .slice(-8) // Get last 8 messages for better context
                .map(m => ({
                    role: m.type === 'student' ? 'user' : 'assistant',
                    content: m.message
                }));

            // Get AI response asynchronously with full context
            getAIResponse(message, socket.id, userHistory).then(aiResponse => {
                const aiMessage = {
                    id: Date.now(),
                    username: 'AI Assistant',
                    message: aiResponse,
                    timestamp: new Date().toISOString(),
                    type: 'ai',
                    role: 'ai',
                    replyTo: messageData.id, // Link to student's message
                    socketId: 'ai'
                };

                roomMessages.push(aiMessage);
                if (roomMessages.length > 100) {
                    roomMessages.shift();
                }
                chatRooms.set(DEFAULT_ROOM, roomMessages);

                io.to(DEFAULT_ROOM).emit('message', aiMessage);
                io.to(COUNSELOR_ROOM).emit('ai-response', aiMessage);
            }).catch(error => {
                console.error('AI Response Error:', error);
            });
        }
    });

    // Handle typing indicator
    socket.on('typing', (data) => {
        socket.to(DEFAULT_ROOM).emit('user-typing', {
            username: socket.username,
            isTyping: data.isTyping
        });
    });

    // Handle voice call requests
    socket.on('request-voice-call', async (data) => {
        const { message } = data;
        
        // Get AI response for voice
        const userHistory = Array.from(chatRooms.get(DEFAULT_ROOM) || [])
            .filter(m => m.socketId === socket.id)
            .slice(-5)
            .map(m => ({
                role: m.type === 'student' ? 'user' : 'assistant',
                content: m.message
            }));

        try {
            const aiResponse = await getAIResponse(message || 'Hello, I need help', socket.id, userHistory);
            
            socket.emit('voice-call-response', {
                text: aiResponse,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            console.error('Voice call AI error:', error);
            socket.emit('voice-call-response', {
                text: 'I apologize, but I\'m having trouble processing your request right now. Please try again.',
                timestamp: new Date().toISOString()
            });
        }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        const user = connectedUsers.get(socket.id);
        
        if (user) {
            socket.to(DEFAULT_ROOM).emit('user-left', {
                username: user.username,
                message: `${user.username} left the chat`
            });
            connectedUsers.delete(socket.id);
        }

        // Update online users count
        const onlineCount = io.sockets.adapter.rooms.get(DEFAULT_ROOM)?.size || 0;
        io.to(DEFAULT_ROOM).emit('online-count', onlineCount);
    });
});

// API endpoints
app.get('/api/online-count', (req, res) => {
    const room = io.sockets.adapter.rooms.get(DEFAULT_ROOM);
    const count = room ? room.size : 0;
    res.json({ count });
});

app.get('/api/pending-messages', (req, res) => {
    const pending = Array.from(pendingMessages.values());
    res.json({ messages: pending });
});

app.post('/api/toggle-ai', express.json(), (req, res) => {
    aiEnabled = !aiEnabled;
    io.to(DEFAULT_ROOM).emit('ai-status-changed', { aiEnabled });
    res.json({ aiEnabled });
});

const PORT = process.env.PORT || 3002;
server.listen(PORT, () => {
    console.log(`🚀 Live Chat Server running on http://localhost:${PORT}`);
    console.log(`💬 Faculty Help Line Chat is ready!`);
});

