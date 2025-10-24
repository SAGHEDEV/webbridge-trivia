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
  const [showSettings, setShowSettings] = useState(true);
  const [numberOfQuestions, setNumberOfQuestions] = useState(10);
  const [timePerQuestion, setTimePerQuestion] = useState(30);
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
    setShowSettings(false);
    setGameStarted(true);
    setQuizState({
      currentQuestion: 0,
      score: 0,
      answers: [],
      isComplete: false,
      timeRemaining: timePerQuestion,
    });
  };

  const getFilteredQuestions = () => {
    return questions.slice(0, numberOfQuestions).map(q => ({
      ...q,
      timeLimit: timePerQuestion
    }));
  };

  const handleAnswer = (answerIndex: number, timeSpent: number) => {
    setShowingFeedback(true);
    const filteredQuestions = getFilteredQuestions();
    const currentQuestion = filteredQuestions[quizState.currentQuestion];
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
    const filteredQuestions = getFilteredQuestions();
    setQuizState((prev) => {
      if (prev.currentQuestion + 1 >= filteredQuestions.length) {
        return { ...prev, isComplete: true };
      }
      return {
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        timeRemaining: timePerQuestion,
      };
    });
  };

  const restartQuiz = () => {
    setGameStarted(false);
    setShowSettings(true);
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

  const filteredQuestions = getFilteredQuestions();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="w-full max-w-4xl">
        {showSettings ? (
          <Card className="w-full max-w-2xl mx-auto animate-scale-in">
            <CardHeader className="text-center space-y-3 sm:space-y-4 pb-4">
              <div className="flex justify-center">
                <div className="p-4 sm:p-6 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse-glow">
                  <Brain className="h-12 w-12 sm:h-16 sm:w-16 text-primary-foreground" />
                </div>
              </div>
              <CardTitle className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Quiz Master
              </CardTitle>
              <p className="text-muted-foreground text-base sm:text-lg px-2">
                Test your knowledge across various topics!
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4 p-4 sm:p-6 rounded-lg bg-muted/50">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Number of Questions</label>
                    <span className="text-2xl font-bold text-primary">{numberOfQuestions}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[5, 10, 15, 20].map((num) => (
                      <Button
                        key={num}
                        variant={numberOfQuestions === num ? "default" : "outline"}
                        onClick={() => setNumberOfQuestions(num)}
                        className="w-full"
                        disabled={num > questions.length}
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Time per Question</label>
                    <span className="text-2xl font-bold text-primary">{timePerQuestion}s</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[10, 15, 30, 60].map((time) => (
                      <Button
                        key={time}
                        variant={timePerQuestion === time ? "default" : "outline"}
                        onClick={() => setTimePerQuestion(time)}
                        className="w-full"
                      >
                        {time}s
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5">
                <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1 text-sm sm:text-base">How to Play</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Answer questions within the time limit. Each correct answer earns you a point. See your score at the end!
                  </p>
                </div>
              </div>

              <Button onClick={startGame} size="lg" className="w-full text-base sm:text-lg h-12 sm:h-14">
                <Play className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        ) : !gameStarted ? null : quizState.isComplete ? (
          <ScoreScreen
            score={quizState.score}
            totalQuestions={filteredQuestions.length}
            onRestart={restartQuiz}
          />
        ) : (
          <QuizCard
            question={filteredQuestions[quizState.currentQuestion]}
            questionNumber={quizState.currentQuestion + 1}
            totalQuestions={filteredQuestions.length}
            onAnswer={handleAnswer}
            onTimeUp={handleTimeUp}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
