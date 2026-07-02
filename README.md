# Algorithm MCQ Self-Evaluator

A personal, local-only web application to test your understanding of algorithms and code through AI-generated multiple-choice questions.

## Features

- **Code-to-Quiz Generation**: Paste code snippets or algorithm descriptions, and get instant MCQs via Google's Gemini API
- **Customizable Difficulty**: Choose between Beginner, Intermediate, and Advanced levels
- **Flexible Question Count**: Select 3, 5, 8, or 10 questions per quiz
- **Interactive Quiz Taking**: One question at a time with immediate feedback and explanations
- **Detailed Results**: Score breakdowns, review explanations, and correct answers
- **Quiz History**: Track your attempts over time with localStorage-based history

## Tech Stack

- **Frontend/Backend**: Next.js 16 (App Router) with TypeScript
- **Styling**: Tailwind CSS (dark mode by default)
- **AI**: Google Gemini 2.5 Flash API with structured JSON output (free tier available)
- **Storage**: Browser localStorage for quiz history
- **Database**: Local PostgreSQL (not used for this app, but available)

## Prerequisites

- Node.js 18+ and npm
- A free Google Gemini API key from [AI Studio](https://aistudio.google.com/apikey)

## Setup Instructions

### 1. Get a Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click "Create API key"
4. Copy the generated key

### 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
GEMINI_API_KEY=your_api_key_here
```

**Important**: Never commit this file to version control. The `.env.local` is already in `.gitignore`.

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Usage

### Step 1: Input Screen

1. Paste your code snippet or describe your algorithm in the textarea
2. Select a difficulty level (Beginner/Intermediate/Advanced)
3. Choose the number of questions (3, 5, 8, or 10)
4. Click "Generate Quiz"

The Gemini API will analyze your code and generate custom MCQs.

### Step 2: Quiz Screen

1. Read the question and review all options
2. Click an option to select it
3. The correct answer will be highlighted, and an explanation appears
4. Click "Next Question" to continue
5. Repeat until all questions are answered

### Step 3: Results Screen

1. See your overall score and percentage
2. Review each question with your answer, the correct answer, and explanation
3. Click "Try Another Algorithm" to start over

### Step 4: History (Optional)

1. Click "📚 History" from the input screen
2. View all past quiz attempts with scores and details
3. Track your improvement over time

## How It Works

### Quiz Generation

1. You paste code or describe an algorithm
2. The app sends your input to the Gemini API along with difficulty and question count
3. Gemini uses a **structured JSON schema** to guarantee valid MCQ output
4. Questions cover: algorithm logic, complexity, edge cases, behavior, and common misconceptions
5. The app displays 4 plausible options per question, with only 1 correct

### Storage

- Quiz history is saved to your browser's **localStorage** (no server database needed)
- History persists across browser sessions until you clear local storage
- No personal data is sent anywhere except the Gemini API (and only your code/algorithm)

## API Rate Limits

The free tier of Gemini API has rate limits. If you hit them:

1. An error message will appear in the app
2. Wait a few minutes and try again
3. For heavy use, consider upgrading to a paid plan

## Troubleshooting

### Error: "GEMINI_API_KEY environment variable is required"

- Ensure `.env.local` is in the project root with your API key
- Restart the development server with `npm run dev`

### Error: "Failed to generate quiz"

- Check your API key is valid
- Ensure your code snippet is complete (not too short)
- Try with a different code example
- Check the free tier rate limits

### Quiz history not persisting

- Ensure your browser allows localStorage
- Try in a private/incognito window (localStorage is disabled by default)
- Check browser DevTools: Application > Local Storage

### No build/deployment needed

This app is designed to run locally only. There's no deployment configuration or authentication setup required.

## Project Structure

```
src/
  app/
    api/
      generate-quiz/      # Gemini API integration
    page.tsx             # Main app component with state management
    layout.tsx           # Root layout with dark mode
    globals.css          # Tailwind styles
  components/
    InputScreen.tsx      # Code input and settings form
    QuizScreen.tsx       # Single question display and answering
    ResultsScreen.tsx    # Score and review
    HistoryScreen.tsx    # Past attempts tracking
  lib/
    types.ts             # TypeScript interfaces
```

## Customization

### Change Question Defaults

Edit `src/components/InputScreen.tsx` to change default difficulty or question count.

### Adjust Difficulty Prompts

Edit `src/app/api/generate-quiz/route.ts` to customize how difficulty affects question generation.

### Modify Styling

All components use Tailwind CSS. Edit the `className` attributes or `globals.css` for custom styles.

### Add More Features

- Export quiz results to PDF
- Share quizzes via links
- Multi-user support with authentication
- Cloud storage instead of localStorage
- Spaced repetition scheduling

## Limitations & Known Behavior

- **One attempt per question**: Once you select an answer, you can't change it (by design for better learning)
- **localStorage only**: History is stored in the browser, not the cloud
- **Gemini-dependent**: Quiz quality depends on the API's output
- **Internet required**: The app needs internet access to call the Gemini API
- **No authentication**: This is a personal tool, not multi-user

## License

This project is for personal use.

## Support

For issues with the Gemini API, visit [Google AI Studio Help](https://support.google.com/aistudio/).
For Next.js issues, see [Next.js Documentation](https://nextjs.org/docs).
