import { Trophy, RotateCcw } from "lucide-solid";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { For } from "solid-js";

export const QuizResults = (props) => {
  const percentage = () => Math.round((props.score / props.totalQuestions) * 100);

  const getMessage = () => {
    if (percentage() === 100) return "Gileeee, Ajarin gw lah! 🎉";
    if (percentage() >= 80) return "GG Bro! 🌟";
    if (percentage() >= 60) return "Mantapsss! 👍";
    if (percentage() >= 40) return "Yaaa lumayan lah! 💪";
    return "Goblok Luh, Belajar Lagi Lah!!! 📚";
  };

  return (
    <div class="w-full flex flex-col items-center py-10 px-4 animate-fade-in">
      {/* Hasil utama */}
      <Card class="w-full max-w-2xl p-8 shadow-xl bg-card text-card-foreground rounded-2xl border border-border">
        <div class="space-y-6 text-center">
          <div class="flex justify-center">
            <div class="bg-gradient-to-r from-primary via-accent to-secondary rounded-full p-6 animate-bounce-subtle shadow-md">
              <Trophy class="h-16 w-16 text-white" />
            </div>
          </div>

          <div class="space-y-2">
            <h2 class="text-3xl font-bold">{getMessage()}</h2>
            <p class="text-muted-foreground">Hasil Quiz Kamu</p>
          </div>

          <div class="bg-muted rounded-xl p-6 space-y-2 shadow-inner">
            <div class="text-6xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              {percentage()}%
            </div>
            <p class="text-lg text-muted-foreground">
              {props.score} dari {props.totalQuestions} jawaban benar
            </p>
          </div>

          <Button
            variant="hero"
            size="lg"
            onClick={props.onRestart}
            class="w-full sm:w-auto mx-auto mt-4 flex items-center justify-center"
          >
            <RotateCcw class="mr-2 h-5 w-5" />
            Ulangi Quiz
          </Button>
        </div>
      </Card>

      {/* Daftar detail jawaban */}
      <div class="w-full max-w-3xl mt-10 space-y-6">
        <h3 class="text-2xl font-semibold text-center mb-2">📚 Review Jawaban</h3>
        {console.log(props.questions)}
        <For each={props.questions}>
          {(question, index) => {
            const isCorrect = question.userAnswer === question.correctAnswer;
            return (
              <Card
                class={`p-6 rounded-xl border transition-all duration-300 ${
                  isCorrect
                    ? "border-green-500 bg-green-50/50 dark:bg-green-900/20"
                    : "border-red-500 bg-red-50/50 dark:bg-red-900/20"
                }`}
              >
                <div class="space-y-3">
                  <h4 class="font-semibold text-lg flex items-start gap-2">
                    <span class="text-primary">{index() + 1}.</span> {question.question}
                  </h4>

                  <div class="space-y-1 pl-6">
                    <p class="text-sm">
                      <span class="font-medium text-muted-foreground">Jawaban Lo:</span>{" "}
                      <span class={isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                        {question.userAnswer}
                      </span>
                    </p>
                    <p class="text-sm">
                      <span class="font-medium text-muted-foreground">Jawaban Benar:</span>{" "}
                      <span class="text-green-700 dark:text-green-300">{question.correctAnswer}</span>
                    </p>

                    {question.explanation && (
                      <p class="mt-2 text-sm text-muted-foreground italic border-l-2 border-border pl-3">
                        💡 {question.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            );
          }}
        </For>
      </div>
    </div>
  );
};
