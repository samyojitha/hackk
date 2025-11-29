# 💬 Live Chat System - Complete Guide

## 🎯 Features

### For Students/Victims:
- ✅ **Real-time messaging** - Send messages and get instant responses
- ✅ **Human Counselors** - Real counselors can see and respond to your messages
- ✅ **AI Assistant** - Get instant AI responses when counselors are busy
- ✅ **Message Threading** - See which responses are replies to your messages
- ✅ **Prefer Human Option** - Choose to wait for human counselor only

### For Counselors:
- ✅ **Pending Messages Panel** - See all student messages waiting for response
- ✅ **Reply to Specific Messages** - Click "Reply" to respond to a specific student message
- ✅ **Full Chat History** - View complete conversation history
- ✅ **AI Toggle** - Enable/disable AI auto-responses
- ✅ **Real-time Updates** - See new messages as they come in

## 🚀 How to Use

### Step 1: Install Dependencies

```bash
cd prototype
npm install
```

### Step 2: Start the Server

```bash
npm start
```

You should see:
```
🚀 Live Chat Server running on http://localhost:3000
💬 Faculty Help Line Chat is ready!
```

### Step 3: Open Chat Interfaces

#### For Students:
1. Open `http://localhost:3000/chat.html` in your browser
2. Start typing messages
3. You'll receive responses from:
   - **AI Assistant** (instant, if enabled)
   - **Human Counselor** (when they respond)

#### For Counselors:
1. Open `http://localhost:3000/counselor-chat.html` in your browser
2. You'll see:
   - **Pending Messages** panel (left) - Messages waiting for response
   - **Active Chat** panel (right) - Full conversation
   - **Full Chat History** (bottom) - Complete message history
3. Click "Reply to this message" on any pending message
4. Type your response and send

## 📋 How It Works

### Message Flow:

1. **Student sends message** → Appears in:
   - Student's chat window
   - Counselor's "Pending Messages" panel
   - Full chat history

2. **AI Response (if enabled)**:
   - AI automatically responds after 2 seconds
   - Shows "AI" badge
   - Still appears in counselor's view

3. **Counselor Response**:
   - Counselor clicks "Reply to this message"
   - Types response
   - Message is linked to student's original message
   - Shows "👤 Human" indicator

### Message Types:

- **Student Messages** (Blue, right side)
- **Counselor Messages** (Teal gradient, left side, shows "👤 Human")
- **AI Messages** (Purple gradient, left side, shows "AI" badge)

## 🎨 Visual Indicators

### In Student Chat:
- **Your messages**: Blue gradient, right side
- **Counselor messages**: Teal gradient, "👤 Human" badge
- **AI messages**: Purple gradient, "AI" badge
- **Reply indicator**: "↳ Replying to your message"

### In Counselor Chat:
- **Pending messages**: Red border (awaiting response)
- **Responded messages**: Green border (already answered)
- **Message count badge**: Red circle with number

## ⚙️ Configuration

### Enable/Disable AI:
- **For Counselors**: Toggle checkbox in counselor chat interface
- **For Students**: Check "Prefer human counselor only" to disable AI

### Change Port:
Edit `server.js`:
```javascript
const PORT = process.env.PORT || 3000;
```

## 🔧 Testing

### Test with Multiple Users:

1. **Open student chat** in Browser Tab 1: `http://localhost:3000/chat.html`
2. **Open counselor chat** in Browser Tab 2: `http://localhost:3000/counselor-chat.html`
3. **Send message from student** → See it appear in counselor's pending panel
4. **Reply from counselor** → See response in student's chat
5. **Test AI** → Uncheck "Prefer human" in student chat, send message, see AI respond

## 📱 Features Explained

### Message Threading:
- When counselor clicks "Reply to this message", their response is linked to that specific student message
- Shows "↳ Replying to your message" in student's view
- Helps track conversation context

### AI Auto-Response:
- Responds automatically after 2 seconds
- Uses keyword matching for relevant responses
- Can be disabled by counselor or student preference

### Pending Messages:
- Only student messages appear in pending
- Counselor and AI responses don't create pending items
- Messages move from "awaiting" to "responded" when counselor replies

## 🐛 Troubleshooting

### Messages not appearing?
- Check server is running: `npm start`
- Check browser console (F12) for errors
- Verify Socket.io connection in Network tab

### Counselor can't see messages?
- Make sure counselor joined with `role: 'counselor'`
- Check browser console for connection errors

### AI not responding?
- Check AI toggle is enabled in counselor interface
- Verify student didn't check "Prefer human only"
- Check server console for errors

## 🎓 Best Practices

1. **For Counselors**:
   - Check pending messages regularly
   - Reply to specific messages for context
   - Use AI toggle to manage workload

2. **For Students**:
   - Be patient for human responses
   - Use "Prefer human" if you need detailed help
   - AI is great for quick questions

---

**Happy Chatting! 💬**

