import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuizCard } from "@/components/QuizCard";
import { ScoreScreen } from "@/components/ScoreScreen";
import { Question, QuizState } from "@/types/quiz";
import { Brain, Sparkles, Play } from "lucide-react";
import { toast } from "sonner";
import questionsData from "@/data/questions.json";

const Index = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    score: 0,
    answers: [],
    isComplete: false,
    timeRemaining: 0,
  });
  const [showingFeedback, setShowingFeedback] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = () => {
    try {
      setQuestions(questionsData as Question[]);
    } catch (error) {
      toast.error("Failed to load questions. Please refresh the page.");
      console.error("Error loading questions:", error);
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setQuizState({
      currentQuestion: 0,
      score: 0,
      answers: [],
      isComplete: false,
      timeRemaining: questions[0]?.timeLimit || 0,
    });
  };

  const handleAnswer = (answerIndex: number, timeSpent: number) => {
    setShowingFeedback(true);
    const currentQuestion = questions[quizState.currentQuestion];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;

    if (isCorrect) {
      toast.success("Correct! Well done! 🎉", {
        description: `You answered in ${timeSpent} seconds`,
      });
      setQuizState((prev) => ({
        ...prev,
        score: prev.score + 1,
        answers: [...prev.answers, answerIndex],
      }));
    } else {
      toast.error("Incorrect! Keep trying! 💪", {
        description: `The correct answer was: ${currentQuestion.options[currentQuestion.correctAnswer]}`,
      });
      setQuizState((prev) => ({
        ...prev,
        answers: [...prev.answers, answerIndex],
      }));
    }

    setTimeout(() => {
      moveToNextQuestion();
    }, 2000);
  };

  const handleTimeUp = () => {
    if (showingFeedback) return;
    setShowingFeedback(true);
    toast.error("Time's up! ⏰", {
      description: "Moving to the next question...",
    });

    setQuizState((prev) => ({
      ...prev,
      answers: [...prev.answers, null],
    }));

    setTimeout(() => {
      moveToNextQuestion();
    }, 2000);
  };

  const moveToNextQuestion = () => {
    setShowingFeedback(false);
    setQuizState((prev) => {
      if (prev.currentQuestion + 1 >= questions.length) {
        return { ...prev, isComplete: true };
      }
      return {
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        timeRemaining: questions[prev.currentQuestion + 1].timeLimit,
      };
    });
  };

  const restartQuiz = () => {
    setGameStarted(false);
    setQuizState({
      currentQuestion: 0,
      score: 0,
      answers: [],
      isComplete: false,
      timeRemaining: 0,
    });
    setShowingFeedback(false);
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Loading questions...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="w-full max-w-4xl">
        {!gameStarted ? (
          <Card className="w-full max-w-2xl mx-auto animate-scale-in">
            <CardHeader className="text-center space-y-4 pb-4">
              <div className="flex justify-center">
                <div className="p-6 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse-glow">
                  <Brain className="h-16 w-16 text-primary-foreground" />
                </div>
              </div>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Quiz Master
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                Test your knowledge across various topics!
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 p-6 rounded-lg bg-muted/50">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">How to Play</h3>
                    <p className="text-sm text-muted-foreground">
                      Answer {questions.length} questions within the time limit. Each correct
                      answer earns you a point. Try to beat your high score!
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Features</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Timed questions with countdown</li>
                      <li>• Instant feedback on answers</li>
                      <li>• Track your progress</li>
                      <li>• Compete on the leaderboard</li>
                    </ul>
                  </div>
                </div>
              </div>
              <Button onClick={startGame} size="lg" className="w-full text-lg h-14">
                <Play className="mr-2 h-5 w-5" />
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        ) : quizState.isComplete ? (
          <ScoreScreen
            score={quizState.score}
            totalQuestions={questions.length}
            onRestart={restartQuiz}
          />
        ) : (
          <QuizCard
            question={questions[quizState.currentQuestion]}
            questionNumber={quizState.currentQuestion + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onTimeUp={handleTimeUp}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
