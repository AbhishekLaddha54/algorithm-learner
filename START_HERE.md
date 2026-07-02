# 🎯 Algorithm MCQ Self-Evaluator - START HERE

Welcome! You have a fully functional web application ready to use. This file guides you through the first steps.

## ⚡ Quick Setup (2 minutes)

### Step 1: Get Your API Key (1 minute)

1. Visit: https://aistudio.google.com/apikey
2. Sign in with your Google account
3. Click "Create API key"
4. Copy the generated key

### Step 2: Configure Your App (1 minute)

Create a file called `.env.local` in the project root with:

```
GEMINI_API_KEY=paste_your_key_here
```

Replace `paste_your_key_here` with the actual key from Step 1.

**Important**: This file is in `.gitignore` so it won't be committed to version control (secure!).

### Step 3: Start the App (30 seconds)

```bash
npm install
npm run dev
```

Open your browser to: **http://localhost:3000**

## 📖 Documentation Guide

Read these in order:

1. **[QUICK_START.md](./QUICK_START.md)** ← Start here if you want 60-second overview
2. **[README.md](./README.md)** ← Full guide with features, usage, troubleshooting
3. **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** ← What's included and why
4. **[ARCHITECTURE.md](./ARCHITECTURE.md)** ← Technical deep dive (for developers)

## 🎮 How to Use

1. **Paste your code** or algorithm description in the textarea
2. **Select difficulty**: Beginner, Intermediate, or Advanced
3. **Choose question count**: 3, 5, 8, or 10 questions
4. **Click "Generate Quiz"** - AI creates custom questions
5. **Answer questions** one at a time with instant feedback
6. **Review results** with full explanations
7. **Check history** to track your progress

## ✅ What Works

- ✅ Generates AI-powered quizzes from code snippets
- ✅ Customizable difficulty and question count
- ✅ Immediate feedback with explanations
- ✅ Quiz history tracking
- ✅ Beautiful dark mode interface
- ✅ 100% TypeScript (fully type-safe)
- ✅ Runs entirely locally (no cloud needed)

## 🚀 Try an Example

Copy and paste this into the app:

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    
    result.extend(left[i:])
    result.extend(right[j:])
    return result
```

Then:
- Select "Intermediate" difficulty
- Choose "5" questions
- Click "Generate Quiz"

You'll get 5 custom MCQs about merge sort!

## 🆘 Troubleshooting

### App won't start
- Make sure `.env.local` exists with your API key
- Run `npm install` first
- Restart with `npm run dev`

### Quiz generation fails
- Check your API key is correct and valid
- Ensure your code snippet is not too short
- Wait a moment and try again (rate limits)
- See README.md for detailed troubleshooting

### History not saving
- Make sure localStorage is enabled in your browser
- Try a different browser or incognito mode
- See README.md for more help

## 📁 Project Structure

```
├── src/
│   ├── components/          # React UI components
│   ├── app/                 # Next.js app files
│   │   └── api/            # Server API routes
│   └── lib/                 # TypeScript types
├── README.md               # Full documentation
├── QUICK_START.md          # 1-minute guide
├── ARCHITECTURE.md         # Technical details
├── PROJECT_SUMMARY.md      # Feature overview
├── .env.local.example      # Config template
└── START_HERE.md          # This file
```

## 🎓 What You're Learning

By using this app, you'll:
- Understand algorithms deeply (not just syntax)
- Test edge case knowledge
- Learn complexity analysis
- Get instant expert explanations
- Track improvement over time

## 🔥 Next Steps

1. ✅ Create `.env.local` with your API key
2. ✅ Run `npm install && npm run dev`
3. ✅ Open http://localhost:3000
4. ✅ Paste your first algorithm
5. ✅ Generate a quiz
6. ✅ Take the quiz and learn!

## 💡 Pro Tips

- **Different algorithms**: Try sorting, searching, DP, graphs, etc.
- **Progressive difficulty**: Start with Beginner, move to Advanced
- **Check history**: See how you improve over time
- **Review explanations**: Read them carefully - that's where learning happens
- **Lock-in answers**: You can't change your answer after selecting (by design for better learning)

## 📞 Need Help?

- **Setup issues?** → See README.md "Setup Instructions"
- **How to use?** → See README.md "Usage"
- **Technical questions?** → See ARCHITECTURE.md
- **Want to know more?** → See PROJECT_SUMMARY.md

## 🚀 You're All Set!

The app is ready to go. Just add your API key and start learning!

**Happy algorithmic learning!** 🎯

---

**Next:** Open [README.md](./README.md) for full documentation, or just run `npm run dev` and start using it!
