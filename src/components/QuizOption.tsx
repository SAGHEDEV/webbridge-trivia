import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

interface QuizOptionProps {
  option: string;
  index: number;
  selected: boolean;
  correct: boolean | null;
  disabled: boolean;
  onClick: () => void;
}

export const QuizOption = ({
  option,
  index,
  selected,
  correct,
  disabled,
  onClick,
}: QuizOptionProps) => {
  const letters = ["A", "B", "C", "D"];

  const getButtonClasses = () => {
    if (correct === true) return "border-success bg-success/10 text-success";
    if (correct === false) return "border-destructive bg-destructive/10 text-destructive animate-shake";
    if (selected) return "border-primary bg-primary/10";
    return "hover:border-primary hover:bg-primary/5";
  };

  return (
    <Button
      variant="outline"
      className={`w-full h-auto min-h-[3.5rem] sm:min-h-[4rem] p-3 sm:p-4 justify-start text-left transition-all ${getButtonClasses()}`}
      onClick={onClick}
      disabled={disabled}
    >
      <div className="flex items-center gap-3 sm:gap-4 w-full">
        <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm ${
          correct === true ? "bg-success text-success-foreground" :
          correct === false ? "bg-destructive text-destructive-foreground" :
          selected ? "bg-primary text-primary-foreground" :
          "bg-muted text-muted-foreground"
        }`}>
          {letters[index]}
        </div>
        <span className="flex-1 text-sm sm:text-base">{option}</span>
        {correct === true && <Check className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />}
        {correct === false && <X className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />}
      </div>
    </Button>
  );
};
