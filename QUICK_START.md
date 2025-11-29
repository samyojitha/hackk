# 🚀 Quick Start - Live Chat System

## Step-by-Step Instructions

### Step 1: Open Terminal/PowerShell

Open PowerShell or Command Prompt in the `prototype` folder.

**In PowerShell:**
```powershell
cd C:\Users\samyojitha\Desktop\hack\prototype
```

### Step 2: Install Dependencies

Run this command to install required packages:

```bash
npm install
```

**Wait for it to finish** - You should see something like:
```
added 50 packages in 5s
```

### Step 3: Start the Server

Run this command:

```bash
npm start
```

**You should see:**
```
🚀 Live Chat Server running on http://localhost:3000
💬 Faculty Help Line Chat is ready!
```

**Keep this terminal window open!** The server needs to keep running.

### Step 4: Open Chat in Browser

1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Go to: **`http://localhost:3000/chat.html`**

You should see the chat interface!

### Step 5: Test with Multiple Windows

1. **Student Chat**: Keep `http://localhost:3000/chat.html` open
2. **Counselor Chat**: Open a new tab and go to `http://localhost:3000/counselor-chat.html`

Now you can:
- Send messages from student chat
- See them appear in counselor's pending messages
- Reply from counselor chat
- See responses in student chat

---

## 🎯 What You'll See

### Student Chat (`chat.html`):
- Your messages appear on the right (blue)
- Counselor responses on the left (teal) with "👤 Human" badge
- AI responses on the left (purple) with "AI" badge

### Counselor Chat (`counselor-chat.html`):
- **Left Panel**: Pending messages waiting for response
- **Right Panel**: Active chat area
- **Bottom**: Full chat history

---

## ⚠️ Common Issues

### Error: "Cannot find module 'express'"
**Solution:** Run `npm install` first

### Error: "Port 3000 already in use"
**Solution:** 
- Close other programs using port 3000, OR
- Change port in `server.js` (line 129): `const PORT = 3001;`

### Chat not connecting
**Solution:**
- Make sure server is running (check terminal)
- Check browser console (F12) for errors
- Try refreshing the page

### Server stops when you close terminal
**Solution:** This is normal. Keep the terminal open, or use PM2 for production:
```bash
npm install -g pm2
pm2 start server.js
```

---

## 📝 Quick Commands

```bash
# Install dependencies (first time only)
npm install

# Start server
npm start

# Stop server
Press Ctrl+C in the terminal
```

---

## 🎓 Next Steps

1. ✅ Install: `npm install`
2. ✅ Start: `npm start`
3. ✅ Open: `http://localhost:3000/chat.html`
4. ✅ Test: Send messages and see them in real-time!

**That's it! You're ready to chat! 💬**

