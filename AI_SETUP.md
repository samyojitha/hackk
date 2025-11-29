# 🤖 AI Setup Guide

## OpenAI API Integration (Optional but Recommended)

For the best AI responses, you can use OpenAI's API. The system will work without it, but responses will be simpler.

### Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Go to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-...`)

### Step 2: Set Environment Variable

**Windows PowerShell:**
```powershell
$env:OPENAI_API_KEY="your-api-key-here"
npm start
```

**Windows Command Prompt:**
```cmd
set OPENAI_API_KEY=your-api-key-here
npm start
```

**Linux/Mac:**
```bash
export OPENAI_API_KEY="your-api-key-here"
npm start
```

### Step 3: Or Create .env File

Create a file named `.env` in the `prototype` folder:

```
OPENAI_API_KEY=your-api-key-here
```

Then install dotenv:
```bash
npm install dotenv
```

And add to server.js:
```javascript
require('dotenv').config();
```

## Without OpenAI API

The system will still work! It uses an enhanced rule-based AI that:
- ✅ Provides contextual responses
- ✅ Avoids repetition
- ✅ Gives detailed answers
- ✅ Works offline

## 🎤 Voice Call Feature

The voice call feature uses:
- **Web Speech API** (built into browsers)
- Works in Chrome, Edge, Safari
- No additional setup needed!

### How to Use Voice Call:

1. Click "🎤 Voice Call with AI" button
2. Allow microphone access when prompted
3. Speak your question
4. AI will respond with voice
5. Click "🔴 End Call" to stop

### Browser Support:

- ✅ Chrome/Edge: Full support
- ✅ Safari: Partial support
- ❌ Firefox: Limited support

---

**Note:** OpenAI API has usage costs. Check their pricing at https://openai.com/pricing

