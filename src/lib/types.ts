export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type QuestionCount = 3 | 5 | 8 | 10;

export interface MCQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizRequest {
  code: string;
  difficulty: Difficulty;
  questionCount: QuestionCount;
}

export interface Quiz {
  questions: MCQuestion[];
  createdAt: string;
  codeSnippet: string;
  difficulty: Difficulty;
}

export interface QuizAttempt {
  quizId: string;
  answers: number[];
  score: number;
  totalQuestions: number;
  timestamp: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  codeSnippet: string;
  difficulty: Difficulty;
  score: number;
  totalQuestions: number;
}
