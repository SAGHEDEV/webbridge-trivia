import { useEffect } from "react";
import { Clock } from "lucide-react";

interface TimerProps {
  timeRemaining: number;
  timeLimit: number;
  onTimeUp: () => void;
}

export const Timer = ({ timeRemaining, timeLimit, onTimeUp }: TimerProps) => {
  useEffect(() => {
    if (timeRemaining <= 0) {
      onTimeUp();
    }
  }, [timeRemaining, onTimeUp]);

  const percentage = (timeRemaining / timeLimit) * 100;
  const isWarning = percentage < 30;
  const isCritical = percentage < 10;

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span className={`text-sm font-medium transition-colors ${
          isCritical ? "text-destructive animate-pulse" : 
          isWarning ? "text-amber-500" : ""
        }`}>
          {timeRemaining}s
        </span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ease-linear ${
            isCritical ? "bg-destructive" :
            isWarning ? "bg-amber-500" :
            "bg-gradient-to-r from-primary to-secondary"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
