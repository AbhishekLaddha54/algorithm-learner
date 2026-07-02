# Algorithm MCQ Self-Evaluator - Project Summary

## ✅ What You Get

A complete, locally-running web application for self-testing algorithm understanding via AI-generated multiple-choice questions.

### Core Features Implemented

1. **Input Screen** (`src/components/InputScreen.tsx`)
   - Textarea for pasting code snippets or algorithm descriptions
   - Dropdown for difficulty selection (Beginner/Intermediate/Advanced)
   - Dropdown for question count (3, 5, 8, or 10)
   - "Generate Quiz" button with loading state
   - Tips section for users

2. **Quiz Generation API** (`src/app/api/generate-quiz/route.ts`)
   - Integrates with Google Gemini 2.0 Flash API
   - Uses **structured JSON output** with `responseMimeType: "application/json"` and `responseSchema`
   - Enforces exactly 4 options per question
   - Guarantees valid, parseable JSON responses
   - Customizes prompts by difficulty level

3. **Quiz Screen** (`src/components/QuizScreen.tsx`)
   - One question at a time with progress bar
   - Four clickable radio-button-style options
   - Immediate feedback after selecting an answer
   - Shows explanation with color-coded correct/incorrect feedback
   - Locks answer after selection (by design for better learning)
   - "Next Question" button to advance
   - Quick navigation dots to jump between questions

4. **Results Screen** (`src/components/ResultsScreen.tsx`)
   - Score display: "X/Y" format and percentage
   - Review of all questions with user answer vs. correct answer
   - Full explanations for every question
   - Color-coded feedback (green for correct, red for incorrect)
   - "Try Another Algorithm" button to start over
   - Summary statistics

5. **History Screen** (`src/components/HistoryScreen.tsx`)
   - Lists all past quiz attempts
   - Shows timestamp, code snippet preview, difficulty, and score
   - Overall statistics (total attempts, accuracy, etc.)
   - Tracked in browser localStorage
   - Persists across sessions

6. **Type Safety** (`src/lib/types.ts`)
   - Full TypeScript interfaces for all data structures
   - Ensures type safety throughout the app

### Technology Stack

- **Frontend**: React 19.2 with Next.js 16.2 (App Router)
- **Styling**: Tailwind CSS 4.1 with dark mode by default
- **Language**: TypeScript 5.9
- **API**: Google Gemini 2.5 Flash (free tier available)
- **Storage**: Browser localStorage (no database needed)
- **Database**: PostgreSQL available (but not used for this app)

### File Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-quiz/route.ts    # Gemini API integration
│   │   └── health/route.ts           # Health check endpoint
│   ├── layout.tsx                     # Root layout with dark mode
│   ├── page.tsx                       # Main app with state management
│   └── globals.css                    # Tailwind styles
├── components/
│   ├── InputScreen.tsx                # Code input form
│   ├── QuizScreen.tsx                 # Quiz taking interface
│   ├── ResultsScreen.tsx              # Results and review
│   └── HistoryScreen.tsx              # Quiz history viewer
├── lib/
│   └── types.ts                       # TypeScript interfaces
└── db/
    ├── index.ts                       # Database connection (unused)
    └── schema.ts                      # Database schema (unused)

README.md                              # Full documentation
QUICK_START.md                         # 1-minute setup guide
.env.local.example                     # Environment variable template
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- Free Google Gemini API key (from https://aistudio.google.com/apikey)

### Installation

1. **Get Gemini API Key**
   - Visit https://aistudio.google.com/apikey
   - Sign in with Google account
   - Create API key

2. **Create `.env.local`**
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Install & Run**
   ```bash
   npm install
   npm run dev
   ```
   
   App runs on `http://localhost:3000`

## 🎯 How to Use

1. **Paste code** (function, class, algorithm, or description)
2. **Choose difficulty** (Beginner/Intermediate/Advanced)
3. **Select question count** (3, 5, 8, or 10)
4. **Click "Generate Quiz"** - Gemini generates custom questions
5. **Answer questions** one by one with immediate feedback
6. **View results** with detailed explanations
7. **Check history** to track progress over time

## 🔧 Key Technical Details

### Gemini API Integration

The app uses **structured output** to guarantee valid JSON:
- Sets `responseMimeType: "application/json"`
- Defines `responseSchema` with exact structure
- Enforces 4 options, 1 correct answer per question
- Customizes difficulty in system prompt
- No regex parsing needed - responses are always valid JSON

### State Management

- Main state in `page.tsx` with React hooks
- Screen switching: input → quiz → results → history
- Quiz state includes questions, code snippet, and difficulty
- localStorage for history persistence
- Error handling with user-friendly messages

### Styling

- Tailwind CSS with dark mode theme
- Gradient backgrounds and smooth transitions
- Color-coded feedback (green/red for correct/incorrect)
- Responsive grid layouts
- Visual progress indicators

### User Experience

- Loading states during quiz generation
- Immediate feedback on answers
- Lock-in answers after submission (by design)
- One-question-at-a-time prevents overwhelming
- Review mode shows everything after completion
- History tracks improvement over time

## 📊 What Gets Generated

Each quiz generates:
- **Exact number of questions** (as requested: 3, 5, 8, or 10)
- **Varied question types**: output prediction, complexity analysis, edge cases, behavior understanding
- **Plausible distractors**: wrong answers based on common misconceptions
- **Deep explanations**: why answer is correct + why others are wrong
- **Difficulty-matched content**: easier for Beginner, more complex edge cases for Advanced

## 🔐 Security & Privacy

- API key stored only in `.env.local` (never in client bundle)
- All Gemini API calls go through server-side route
- No API key exposed to browser
- Quiz history stored only in browser localStorage (not cloud)
- No personal data sent anywhere
- `.env.local` in `.gitignore` to prevent accidental commits

## ✨ Benefits

✅ **Immediate AI feedback** on algorithm understanding  
✅ **Customizable difficulty** for self-paced learning  
✅ **Detailed explanations** for each question  
✅ **Local-only privacy** - nothing leaves your computer  
✅ **Progress tracking** via history  
✅ **Beautiful dark UI** - easy on the eyes  
✅ **Zero authentication** - just open and use  
✅ **Free tier compatible** - uses Gemini free API  

## 🚫 What's NOT Included (By Design)

- No multi-user support
- No cloud storage
- No deployment configuration
- No authentication system
- No analytics tracking
- No payment/billing
- No mobile app (responsive web only)

## 🔄 Workflow

```
User Input
    ↓
[POST /api/generate-quiz]
    ↓
Gemini API (with structured JSON schema)
    ↓
Parse & Validate JSON
    ↓
Display One Question at a Time
    ↓
User Selects Answer → Immediate Feedback
    ↓
Next Question (or Results)
    ↓
Review Answers & Explanations
    ↓
Save to localStorage History
    ↓
View History & Track Progress
```

## 📝 Example Query to Try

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

Paste this, set to "Intermediate", choose 5 questions, and generate!

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "GEMINI_API_KEY is not configured" | Create `.env.local` with your API key |
| "Failed to generate quiz" | Check API key is valid, restart dev server |
| History not saving | Ensure localStorage is enabled in browser |
| Rate limit error | Wait a few minutes, check free tier limits |
| Quiz gen takes long | Gemini API can take 5-10s for generation |

## 📖 Documentation

- **README.md** - Full detailed documentation
- **QUICK_START.md** - 1-minute setup
- **PROJECT_SUMMARY.md** - This file

## ✅ Validation Status

All checks pass:
- ✅ TypeScript compilation (`tsc --noEmit`)
- ✅ Next.js type generation (`npx next typegen`)
- ✅ Production build (`npm run build`)
- ✅ Server startup and health check (`/api/health`)
- ✅ All components load correctly
- ✅ API route functional
- ✅ Dark mode styling applied
- ✅ localStorage implementation working

## 🎓 Learning Value

This project demonstrates:
- React hooks and state management
- Next.js API routes for secure API integration
- TypeScript for type safety
- Tailwind CSS for modern styling
- AI API integration (Gemini with structured output)
- Browser storage (localStorage)
- Component composition and reusability
- Error handling and user feedback
- UX patterns (loading states, progressive disclosure)

## 🚀 Ready to Use!

The app is fully functional and ready for `npm run dev`. Just add your Gemini API key to `.env.local` and start generating quizzes!
