# 💬 Live Chat Setup Guide - Faculty Help Line

## 🚀 Quick Start

### Step 1: Install Dependencies

Open your terminal in the `prototype` folder and run:

```bash
npm install
```

This will install:
- `express` - Web server framework
- `socket.io` - Real-time WebSocket communication

### Step 2: Start the Live Chat Server

Run the server:

```bash
npm start
```

Or:

```bash
node server.js
```

You should see:
```
🚀 Live Chat Server running on http://localhost:3000
💬 Faculty Help Line Chat is ready!
```

### Step 3: Open the Chat Page

1. Open your browser and go to: `http://localhost:3000/chat.html`
2. The chat will automatically connect to the live server
3. Open multiple browser tabs/windows to test real-time messaging

## 🎯 Features

✅ **Real-time messaging** - Messages appear instantly for all connected users
✅ **Online user count** - See how many people are online
✅ **Typing indicators** - See when someone is typing
✅ **Chat history** - New users see recent message history
✅ **User notifications** - See when users join or leave
✅ **Connection status** - Visual indicator of online/offline status

## 🔧 Configuration

### Change Port

Edit `server.js` and change:
```javascript
const PORT = process.env.PORT || 3000;
```

Or set environment variable:
```bash
PORT=8080 npm start
```

### Change Server URL in Frontend

If your server runs on a different port or domain, edit `chat.html`:

```javascript
const socket = io('http://localhost:3000', {
```

Change to your server URL:
```javascript
const socket = io('http://your-server-ip:3000', {
```

## 📱 Testing with Multiple Users

1. Start the server: `npm start`
2. Open `http://localhost:3000/chat.html` in multiple browser tabs/windows
3. Type messages in one tab - they'll appear instantly in all other tabs
4. Test typing indicators by typing (without sending)

## 🌐 Deploying to Production

### Option 1: Deploy to Heroku

1. Create a `Procfile`:
```
web: node server.js
```

2. Deploy:
```bash
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
```

### Option 2: Deploy to VPS/Cloud Server

1. Install Node.js on your server
2. Upload files to server
3. Install dependencies: `npm install`
4. Use PM2 to keep server running:
```bash
npm install -g pm2
pm2 start server.js
pm2 save
```

5. Configure firewall to allow port 3000 (or your chosen port)

## 🔒 Security Notes

For production use, consider:
- Adding authentication/authorization
- Using HTTPS/WSS
- Rate limiting
- Input validation and sanitization
- CORS configuration for specific origins

## 🐛 Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Make sure Node.js is installed: `node --version`
- Check if dependencies are installed: `npm install`

### Chat not connecting
- Make sure server is running
- Check browser console for errors
- Verify the server URL in `chat.html` matches your server
- Check firewall settings

### Messages not appearing
- Check browser console for errors
- Verify Socket.io connection in Network tab
- Make sure server is running and accessible

## 📞 Support

If you encounter issues:
1. Check the server console for error messages
2. Check browser console (F12) for client-side errors
3. Verify all dependencies are installed correctly

---

**Happy Chatting! 💬**

