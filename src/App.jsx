import { createSignal, Show } from "solid-js";
import { Button } from "./components/ui/button";
import { Brain, Zap, Trophy } from "lucide-solid";
import heroImage from "./assets/hero-bg.jpg";
import { QuizCard } from "./components/quiz/QuizCard";
import { QuizResults } from "./components/quiz/QuizResult";

const Home = () => {
  const [gameState, setGameState] = createSignal("home");
  const [difficulty, setDifficulty] = createSignal("medium");
  const [currentQuestionIndex, setCurrentQuestionIndex] = createSignal(0);
  const [score, setScore] = createSignal(0);
  const [selectedQuestions, setSelectedQuestions] = createSignal([]);

  // 🧠 Fetch soal dari API
  const fetchQuestions = async (level) => {
    setGameState("loading");

    try {
      const res = await fetch(`https://math-ai-pied.vercel.app/api/generate?qty=5&level=${level}`);
      const data = await res.json();

      if (!data?.data) throw new Error("Data API tidak valid");

      // Format soal agar sesuai struktur QuizResults
      const formatted = data.data.map((item, index) => ({
        question: item.soal || `Soal ${index + 1}`,
        options: item.pilihan,
        correctAnswer:
          item.jawaban ? ["A", "B", "C", "D"].indexOf(item.jawaban.trim().toUpperCase()) : 0,
        explanation: item.penjelasan || "Tidak ada penjelasan",
        userAnswer: null, // untuk menyimpan jawaban user nanti
      }));

      setSelectedQuestions(formatted);
      setDifficulty(level);
      setCurrentQuestionIndex(0);
      setScore(0);
      setGameState("playing");
    } catch (err) {
      console.error("Error fetching questions:", err);
      setGameState("home");
    }
  };

  // 🧩 Handle jawaban user
  const handleAnswer = (selectedIndex) => {
    const questions = [...selectedQuestions()];
    const currentIndex = currentQuestionIndex();

    const current = questions[currentIndex];
    if (!current) return;

    // Simpan jawaban user
    questions[currentIndex].userAnswer = ["A", "B", "C", "D"][selectedIndex];

    // Cek apakah jawaban benar
    if (selectedIndex === current.correctAnswer) {
      setScore((prev) => prev + 1);
    }

    setSelectedQuestions(questions);

    // Jika masih ada soal → lanjut
    if (currentIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentIndex + 1);
    } else {
      setGameState("results");
    }
  };

  // 🔁 Reset ke awal
  const resetQuiz = () => {
    setGameState("home");
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedQuestions([]);
  };

  // -------------------
  // 🔹 Render
  // -------------------
  return (
    <div>
      {/* Loading */}
      <Show when={gameState() === "loading"}>
        <div class="min-h-screen flex items-center justify-center p-4">
          <Loading />
        </div>
      </Show>

      {/* Home Section */}
      <Show when={gameState() === "home"}>
        <HomeSection fetchQuestions={fetchQuestions} />
      </Show>

      {/* Quiz Playing */}
      <Show when={gameState() === "playing" && selectedQuestions().length > 0}>
        <div class="min-h-screen flex items-center justify-center p-4">
          <QuizCard
            question={selectedQuestions()[currentQuestionIndex()]}
            onAnswer={handleAnswer}
            currentQuestion={currentQuestionIndex() + 1}
            totalQuestions={selectedQuestions().length}
          />
        </div>
      </Show>

      {/* Hasil Quiz */}
      <Show when={gameState() === "results"}>
        <div class="min-h-screen flex flex-col items-center justify-center p-4">
          <QuizResults
            score={score()}
            totalQuestions={selectedQuestions().length}
            questions={selectedQuestions()}
            onRestart={resetQuiz}
          />
        </div>
      </Show>
    </div>
  );
};

const Loading = () => (
  <div class="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/80 to-accent/80 text-black text-center">
    <div class="animate-bounce-subtle mb-4">
      <Brain class="w-16 h-16 text-black opacity-90" />
    </div>
    <h2 class="text-2xl font-semibold mb-2">Ngambil soal cuy...</h2>
    <p class="text-black/80">
      Bentar yak cuy, lagi ngambil soal... santai dulu 😆
    </p>
  </div>
);

const HomeSection = (props) => (
  <div class="min-h-screen bg-background">
    <section
      class="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        "background-image": `url(${heroImage})`,
        "background-size": "cover",
        "background-position": "center",
      }}
    >
      <div class="absolute inset-0 bg-gradient-to-br from-[hsl(250,80%,60%)]/90 via-[hsl(280,85%,65%)]/80 to-[hsl(220,70%,55%)]/90"></div>

      <div class="relative max-w-4xl mx-auto px-4 text-center animate-fade-in">
        <div class="mb-6 inline-block">
          <Brain class="h-20 w-20 text-white animate-bounce-subtle" />
        </div>

        <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
          Quiz Matematika
        </h1>

        <p
          class="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto animate-slide-up"
          style={{ "animation-delay": "0.1s" }}
        >
          Uji kemampuan matematika kamu dengan soal-soal menarik dan interaktif!
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto">
          <Feature
            icon={Zap}
            title="Interaktif"
            desc="Feedback langsung untuk setiap jawaban"
            delay="0.2s"
          />
          <Feature
            icon={Brain}
            title="Berbagai Level"
            desc="Pilih tingkat kesulitan sesuai kemampuan"
            delay="0.3s"
          />
          <Feature
            icon={Trophy}
            title="Skor Langsung"
            desc="Lihat hasil quiz kamu secara real-time"
            delay="0.4s"
          />
        </div>

        <div
          class="space-y-4 max-w-md mx-auto animate-slide-up"
          style={{ "animation-delay": "0.5s" }}
        >
          <h2 class="text-2xl font-bold text-white mb-4">Pilih Level Kesulitan</h2>

          <Button
            variant="hero"
            size="xl"
            onClick={() => props.fetchQuestions("Easy")}
            class="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30"
          >
            <Zap class="mr-2 h-5 w-5" />
            Mudah - Soal Dasar
          </Button>

          <Button
            variant="hero"
            size="xl"
            onClick={() => props.fetchQuestions("Medium")}
            class="w-full"
          >
            <Brain class="mr-2 h-5 w-5" />
            Sedang - Soal Menengah
          </Button>

          <Button
            variant="hero"
            size="xl"
            onClick={() => props.fetchQuestions("Hard")}
            class="w-full bg-white hover:bg-white/90 text-primary"
          >
            <Trophy class="mr-2 h-5 w-5" />
            Sulit - Soal Tantangan
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const Feature = (props) => (
  <div
    class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 animate-scale-in"
    style={{ "animation-delay": props.delay }}
  >
    <props.icon class="h-8 w-8 text-white mx-auto mb-3" />
    <h3 class="font-semibold text-white mb-2">{props.title}</h3>
    <p class="text-sm text-white/80">{props.desc}</p>
  </div>
);

export default Home;
