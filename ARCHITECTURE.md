# Architecture & Implementation Details

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    User Browser (localhost:3000)             │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │               React Components (Next.js App)         │   │
│  │                                                      │   │
│  │  ┌────────────┐  ┌───────────┐  ┌──────────────┐   │   │
│  │  │InputScreen │─→│QuizScreen │─→│ResultsScreen │   │   │
│  │  └────────────┘  └───────────┘  └──────────────┘   │   │
│  │        ↑                                    ↓        │   │
│  │        └────────────────┬────────────────────┘      │   │
│  │         HistoryScreen ──┤ (localStorage)           │   │
│  │                         │                           │   │
│  └─────────────────────────┼───────────────────────────┘   │
│                            │                                 │
│                   fetch POST /api/generate-quiz             │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
                ┌────────────┴───────────┐
                │                        │
      ┌─────────▼────────────┐   ┌──────▼──────────────┐
      │  Next.js API Route   │   │  Browser localStorage│
      │  /api/generate-quiz  │   │  (quiz_history)     │
      │                      │   └─────────────────────┘
      │  Validates request   │
      │  Builds prompt       │
      │  Checks API key      │
      └─────────┬────────────┘
                │
                │  POST with structured JSON schema
                │
      ┌─────────▼──────────────────────┐
      │  Google Gemini 2.5 Flash API    │
      │                                 │
      │  ├─ System: expert AI prompt    │
      │  ├─ User: code + difficulty    │
      │  └─ Schema: MCQuestion[] format │
      │                                 │
      │  Returns validated JSON:        │
      │  [{                             │
      │    question,                    │
      │    options: [4 strings],        │
      │    correctIndex: 0-3,           │
      │    explanation                  │
      │  }, ...]                        │
      └─────────────────────────────────┘
```

## Data Flow

### 1. Quiz Generation Flow

```
User Input
  ├─ code: string (algorithm/code snippet)
  ├─ difficulty: "Beginner" | "Intermediate" | "Advanced"
  └─ questionCount: 3 | 5 | 8 | 10

         ↓ POST /api/generate-quiz

Request Validation
  ├─ Check GEMINI_API_KEY exists
  ├─ Check code is not empty
  └─ Validate params

         ↓

Prompt Construction
  ├─ System message: "You are an expert in algorithms..."
  ├─ Difficulty customization
  ├─ Example JSON format in prompt
  └─ Requirements: 4 options, 1 correct, plausible distractors

         ↓

Gemini API Call (with structured output)
  ├─ responseMimeType: "application/json"
  ├─ responseSchema: MCQuestion[] with constraints
  └─ Returns: Guaranteed valid JSON or error

         ↓

Response Parsing & Validation
  ├─ Parse JSON response
  ├─ Validate structure matches schema
  └─ Ensure question count matches request

         ↓

Client Receives Quiz
  └─ questions: MCQuestion[]
     Display in QuizScreen
```

### 2. Quiz Taking Flow

```
Display Question
  ├─ Render question text
  ├─ Show 4 clickable options
  ├─ Display progress bar (X of Y)
  └─ Show quick navigation dots

         ↓

User Selects Option
  ├─ Record answer index
  ├─ Lock answer (prevent change)
  ├─ Show correctness immediately
  └─ Display explanation

         ↓

User Clicks Next
  ├─ Move to next question OR
  └─ If last question → submit all answers

         ↓

Calculate Score
  ├─ Compare user answers to correctIndex
  ├─ Count correct responses
  └─ Calculate percentage

         ↓

Save to History
  ├─ Create HistoryEntry object
  ├─ Add timestamp
  ├─ Store in localStorage["quiz_history"]
  └─ Append to history array

         ↓

Display Results
  ├─ Show score (X/Y)
  ├─ Show percentage
  ├─ Review each question
  ├─ Show user answer vs correct answer
  └─ Show explanation for each
```

## Component Architecture

### page.tsx (Main App)
- **Role**: State management hub
- **State**:
  - `currentScreen`: "input" | "quiz" | "results" | "history"
  - `loading`: boolean (during API call)
  - `error`: string | null
  - `quizState`: { questions, codeSnippet, difficulty }
  - `answers`: number[] (user's answers)
  - `history`: HistoryEntry[]
- **Handlers**:
  - `handleGenerateQuiz()` - calls /api/generate-quiz
  - `handleSubmitAnswers()` - calculates score, saves history
  - `handleBackToInput()` - reset state
  - `handleViewHistory()` - switch screens
- **Children**: InputScreen, QuizScreen, ResultsScreen, HistoryScreen

### InputScreen.tsx
- **Props**: onGenerateQuiz, loading
- **UI**:
  - Textarea for code input
  - Select for difficulty
  - Select for question count
  - Submit button with loading state
  - Tips section
- **Validation**: Ensures code is not empty before submit
- **No state**: Pure functional component with callbacks

### QuizScreen.tsx
- **Props**: questions, onSubmit
- **State**:
  - `currentQuestionIndex`: number (0-based)
  - `answers`: number[] (mirrors parent)
  - `showExplanation`: boolean
- **Features**:
  - One question at a time
  - Progress bar
  - Option selection with immediate feedback
  - Correct/incorrect indicators
  - Explanation display
  - Quick navigation dots
  - Locks answer after selection
- **Handlers**:
  - `handleSelectOption()` - set answer, show explanation
  - `handleNext()` - advance or submit

### ResultsScreen.tsx
- **Props**: questions, userAnswers, onTryAnother
- **Computed**:
  - `score`: count of correct answers
  - `percentage`: (score / total) * 100
  - Color coded by score (green ≥80%, yellow ≥60%, red <60%)
- **UI**:
  - Large score display with gradient
  - Review section with all questions
  - User answer vs correct answer comparison
  - Full explanations
  - Summary statistics
- **No state**: Pure presentation component

### HistoryScreen.tsx
- **Props**: entries, onBack
- **Displays**:
  - List of all past quiz attempts
  - Timestamp, code preview, difficulty badge
  - Score for each attempt
  - Overall statistics
- **Computed**:
  - Average score across all attempts
  - Total questions attempted
  - Difficulty color coding
  - Score color coding

## Type System (types.ts)

```typescript
// Core types
type Difficulty = "Beginner" | "Intermediate" | "Advanced"
type QuestionCount = 3 | 5 | 8 | 10

// Quiz generation
interface MCQuestion {
  question: string
  options: string[] (exactly 4)
  correctIndex: number (0-3)
  explanation: string
}

interface QuizRequest {
  code: string
  difficulty: Difficulty
  questionCount: QuestionCount
}

// Quiz state
interface Quiz {
  questions: MCQuestion[]
  createdAt: string
  codeSnippet: string
  difficulty: Difficulty
}

// History
interface HistoryEntry {
  id: string
  timestamp: string
  codeSnippet: string (first 100 chars)
  difficulty: Difficulty
  score: number
  totalQuestions: number
}
```

## API Route (generate-quiz/route.ts)

### Request
```json
{
  "code": "function...or algorithm description",
  "difficulty": "Intermediate",
  "questionCount": 5
}
```

### Processing
1. Validate GEMINI_API_KEY is set
2. Validate code is not empty
3. Build system prompt for Gemini
4. Define responseSchema (MCQuestion[])
5. POST to Gemini API with structured output
6. Parse JSON response
7. Validate structure and count

### Response (Success)
```json
{
  "success": true,
  "questions": [
    {
      "question": "What is the time complexity of binary search?",
      "options": ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
      "correctIndex": 1,
      "explanation": "Binary search halves the search space with each comparison, giving O(log n) complexity. O(n) is linear search..."
    },
    ...
  ]
}
```

### Response (Error)
```json
{
  "error": "Specific error message"
}
```

## Storage (localStorage)

### Key: `quiz_history`
### Value: JSON stringified array of HistoryEntry

```typescript
[
  {
    "id": "1719922234567",
    "timestamp": "2024-07-02T08:30:34.567Z",
    "codeSnippet": "def binary_search(arr, target):\n    left, right...",
    "difficulty": "Intermediate",
    "score": 4,
    "totalQuestions": 5
  },
  // ... more entries
]
```

- Persists across browser sessions
- Loaded on app startup in useEffect
- Appended on quiz submission
- Cleared if user clears browser cache/localStorage
- No expiration or cleanup

## Styling Architecture

### Dark Mode by Default
- `html.dark` class in layout.tsx
- Tailwind dark: mode enabled
- Color scheme:
  - Background: `bg-slate-950` (darkest)
  - Cards: `bg-slate-800/50` with backdrop blur
  - Text: `text-slate-100` (light)
  - Accents: Blue and cyan gradients
  - Success: Green
  - Error: Red
  - Warning: Yellow

### Component Styling
- TailwindCSS utility classes
- Gradient backgrounds: `from-blue-500 to-cyan-500`
- Transitions: `transition-all duration-200`
- Hover states: `:hover:` variants
- Disabled states: `:disabled:` variants
- Responsive: `sm:` breakpoint for mobile

## Error Handling

### Client-Side
```typescript
try {
  const response = await fetch("/api/generate-quiz", {...})
  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error)
  }
  // Process success
} catch (err) {
  setError(err instanceof Error ? err.message : "Unknown error")
  // Display to user in error banner
}
```

### Server-Side
```typescript
if (!GEMINI_API_KEY) {
  return Response.json(
    { error: "API key not configured" },
    { status: 500 }
  )
}

if (!response.ok) {
  const errorData = await response.json()
  return Response.json(
    { error: errorData.error?.message || "API call failed" },
    { status: response.status }
  )
}
```

### User Feedback
- Error banner at top with message
- Loading states during async operations
- Disabled buttons during loading
- Validation messages on submit
- Success indicators (checkmarks)

## Performance Optimizations

1. **Client Components**: Quiz screen and results use `"use client"` for interactivity
2. **No unnecessary re-renders**: Proper dependency arrays in useEffect
3. **Lazy state**: Only load history on mount
4. **Efficient JSON parsing**: Minimal processing in API route
5. **CSS-in-JS**: Tailwind classes compiled away in build

## Security Considerations

### API Key Protection
- Stored in `.env.local` (local only, not committed)
- Never exposed to client bundle
- Only used server-side in API route
- `.env.local` in `.gitignore`

### Input Validation
- Code snippet validated on server
- Difficulty and count validated on server
- Gemini response schema-validated
- No code execution (only sent to Gemini)

### Storage Security
- localStorage only (no sensitive data stored)
- No authentication required (local use only)
- No user PII collected
- No tracking or analytics

## Limitations & Design Decisions

1. **Answer Locking**: Once selected, answer can't change
   - By design: Forces commitment and better learning
   - Trade-off: Can't review before submitting
   - Mitigation: Show explanation immediately

2. **One Question at a Time**: Not all questions visible
   - By design: Prevents peeking and rushing
   - Trade-off: Slower to review all options
   - Mitigation: Quick navigation dots available

3. **localStorage Only**: No cloud sync
   - By design: Privacy-first, no server needed
   - Trade-off: History lost if cache cleared
   - Mitigation: Export feature possible future addition

4. **Free Tier API**: Potential rate limits
   - By design: Cost-effective for personal use
   - Trade-off: Rate limits may apply
   - Mitigation: Error message guides user

## Future Enhancement Ideas

- Export results to PDF
- Share quizzes via links
- Spaced repetition scheduling
- User accounts & cloud storage
- Different question types (fill-in-blank, true/false)
- Code syntax highlighting in questions
- Time-limited quizzes
- Leaderboards or social features
- Mobile app with offline support
- Different AI models (Claude, GPT-4, etc.)
