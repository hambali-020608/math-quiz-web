import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { Check, X } from "lucide-solid";
import { createSignal, createEffect } from "solid-js";

export const QuizCard = (props) => {
  const [selectedAnswer, setSelectedAnswer] = createSignal(null);
  const [isAnswered, setIsAnswered] = createSignal(false);

  // Debug effect untuk melihat perubahan props
  createEffect(() => {
    console.log("QuizCard - Question updated:", props.question);
    console.log("QuizCard - Current question:", props.currentQuestion);
    console.log("QuizCard - Total questions:", props.totalQuestions);
  });

  const handleAnswer = (optionIndex) => {
    if (isAnswered()) return;

    setSelectedAnswer(optionIndex);
    setIsAnswered(true);
    
    // Kirim index jawaban yang dipilih ke parent
    setTimeout(() => {
      props.onAnswer(optionIndex);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }, 1500);
  };

  const getButtonVariant = (optionIndex) => {
    if (!isAnswered()) return "outline";
    
    // Akses props.question() sebagai function karena ini reactive getter
    const currentQuestion = props.question;
    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    const isSelected = optionIndex === selectedAnswer();
    
    if (isCorrect) return "success";
    if (isSelected && !isCorrect) return "destructive";
    return "outline";
  };

  return (
    <Card class="w-full max-w-2xl p-8 shadow-lg animate-fade-in bg-white/90 backdrop-blur-md">
      <div class="space-y-6">
        {/* Progress */}
        <div class="space-y-2">
          <div class="flex justify-between items-center justify-content-center text-sm text-gray-600">
            <span>
              Pertanyaan {props.currentQuestion} dari {props.totalQuestions}
            </span>
            <span>{Math.round((props.currentQuestion / props.totalQuestions) * 100)}%</span>
          </div>
          <Progress value={(props.currentQuestion / props.totalQuestions) * 100} class="h-2" />
        </div>

        {/* Question */}
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-center">{props.question.question}</h2>

          <div class="grid grid-cols-1 gap-3 mt-6">
            {props.question.options.map((option, index) => (
              <Button
                variant={getButtonVariant(index)}
                size="lg"
                onClick={() => handleAnswer(index)}
                disabled={isAnswered()}

              class={`justify-between text-left h-auto py-4 px-6 ${isAnswered() && selectedAnswer()=== index && index === props.question.correctAnswer && 'bg-green-400'} ${isAnswered() &&selectedAnswer() === index && index !== props.question.correctAnswer && 'bg-red-400'}  `}
              >
                <span>{option}</span>
                {isAnswered() && index === props.question.correctAnswer && (
                  <Check class="h-5 w-5" />
                )}
                {isAnswered() && index === selectedAnswer() && index !== props.question.correctAnswer && (
                  <X class="h-5 w-5" />
                )}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};