export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  timeLimit: number;
}

export interface QuizState {
  currentQuestion: number;
  score: number;
  answers: (number | null)[];
  isComplete: boolean;
  timeRemaining: number;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
  questionsAnswered: number;
}
