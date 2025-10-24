import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuizOption } from "./QuizOption";
import { Timer } from "./Timer";
import { Question } from "@/types/quiz";
import { ChevronRight } from "lucide-react";

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answerIndex: number, timeSpent: number) => void;
  onTimeUp: () => void;
}

export const QuizCard = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onTimeUp,
}: QuizCardProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(question.timeLimit);
  const [startTime, setStartTime] = useState(Date.now());

  // Reset timer when question changes
  useEffect(() => {
    setTimeRemaining(question.timeLimit);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setStartTime(Date.now());
  }, [question.id]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!isAnswered) {
            handleTimeUp();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAnswered, question.id]);

  const handleTimeUp = () => {
    setIsAnswered(true);
    onTimeUp();
  };

  const handleAnswerClick = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    setIsAnswered(true);
    onAnswer(selectedAnswer, timeSpent);
  };

  return (
    <Card className="w-full max-w-3xl animate-scale-in">
      <CardHeader className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <Badge variant="secondary" className="text-xs sm:text-sm">
            {question.category}
          </Badge>
          <span className="text-xs sm:text-sm text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>
        <Timer
          timeRemaining={timeRemaining}
          timeLimit={question.timeLimit}
          onTimeUp={handleTimeUp}
        />
        <CardTitle className="text-xl sm:text-2xl leading-tight">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2 sm:gap-3">
          {question.options.map((option, index) => (
            <QuizOption
              key={index}
              option={option}
              index={index}
              selected={selectedAnswer === index}
              correct={
                isAnswered
                  ? index === question.correctAnswer
                    ? true
                    : selectedAnswer === index
                    ? false
                    : null
                  : null
              }
              disabled={isAnswered}
              onClick={() => handleAnswerClick(index)}
            />
          ))}
        </div>
        {!isAnswered && (
          <Button
            className="w-full mt-4 sm:mt-6"
            size="lg"
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
          >
            Submit Answer
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
