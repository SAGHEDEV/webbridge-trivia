import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Trophy, RotateCcw, Star, Target } from "lucide-react";
import { LeaderboardEntry } from "@/types/quiz";

interface ScoreScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export const ScoreScreen = ({ score, totalQuestions, onRestart }: ScoreScreenProps) => {
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const percentage = Math.round((score / totalQuestions) * 100);
  const isExcellent = percentage >= 80;
  const isGood = percentage >= 60;

  useEffect(() => {
    if (isExcellent) {
      setShowConfetti(true);
    }
    loadLeaderboard();
  }, []);

  const loadLeaderboard = () => {
    const stored = localStorage.getItem("quizLeaderboard");
    if (stored) {
      setLeaderboard(JSON.parse(stored));
    }
  };

  const saveScore = () => {
    if (!name.trim()) return;

    const newEntry: LeaderboardEntry = {
      name: name.trim(),
      score,
      date: new Date().toISOString(),
      questionsAnswered: totalQuestions,
    };

    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    localStorage.setItem("quizLeaderboard", JSON.stringify(updatedLeaderboard));
    setLeaderboard(updatedLeaderboard);
    setSaved(true);
  };

  const getMessage = () => {
    if (percentage === 100) return "Perfect Score! 🎉";
    if (isExcellent) return "Excellent Work! 🌟";
    if (isGood) return "Good Job! 👍";
    return "Keep Practicing! 💪";
  };

  return (
    <div className="w-full max-w-3xl space-y-6 animate-fade-in">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <Card className="animate-bounce-in">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className={`p-6 rounded-full ${
              isExcellent ? "bg-gradient-to-br from-success to-primary" :
              isGood ? "bg-gradient-to-br from-primary to-secondary" :
              "bg-muted"
            }`}>
              <Trophy className="h-16 w-16 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl mb-2">{getMessage()}</CardTitle>
          <p className="text-muted-foreground">Here's how you performed</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6 text-center">
                <Target className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="text-3xl font-bold text-primary">{score}</div>
                <p className="text-sm text-muted-foreground">Correct Answers</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-accent" />
                <div className="text-3xl font-bold text-accent">{percentage}%</div>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <div className="text-3xl font-bold text-secondary">{totalQuestions}</div>
                <p className="text-sm text-muted-foreground">Total Questions</p>
              </CardContent>
            </Card>
          </div>

          {!saved && (
            <div className="space-y-3 p-4 border rounded-lg bg-muted/50">
              <p className="text-sm font-medium">Save your score to the leaderboard!</p>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={20}
                  onKeyPress={(e) => e.key === "Enter" && saveScore()}
                />
                <Button onClick={saveScore} disabled={!name.trim()}>
                  Save
                </Button>
              </div>
            </div>
          )}

          {leaderboard.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                Leaderboard
              </h3>
              <div className="space-y-2">
                {leaderboard.map((entry, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={index < 3 ? "default" : "secondary"}
                        className="w-8 h-8 flex items-center justify-center p-0"
                      >
                        {index + 1}
                      </Badge>
                      <span className="font-medium">{entry.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{entry.score} pts</div>
                      <div className="text-xs text-muted-foreground">
                        {Math.round((entry.score / entry.questionsAnswered) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Button onClick={onRestart} size="lg" className="w-full">
            <RotateCcw className="mr-2 h-4 w-4" />
            Play Again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
