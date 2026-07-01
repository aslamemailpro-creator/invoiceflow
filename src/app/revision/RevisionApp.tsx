"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  categories,
  quizQuestions,
  flashcards,
  type Difficulty,
  type QuizQuestion,
  type Flashcard,
} from "@/lib/revision-data";

// ---------------------------------------------------------------------------
// Persistance de la progression (localStorage, 100 % côté client)
// ---------------------------------------------------------------------------

const STORAGE_KEY = "revision-progress-v1";

interface Progress {
  bestScores: Record<string, number>; // catégorie -> meilleur % obtenu
  mastered: string[]; // ids des flashcards maîtrisées
  quizzesDone: number;
  questionsAnswered: number;
  correctAnswers: number;
}

const emptyProgress: Progress = {
  bestScores: {},
  mastered: [],
  quizzesDone: 0,
  questionsAnswered: 0,
  correctAnswers: 0,
};

function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;
    return { ...emptyProgress, ...JSON.parse(raw) };
  } catch {
    return emptyProgress;
  }
}

function saveProgress(p: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* stockage indisponible (mode privé) : on ignore silencieusement */
  }
}

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const difficultyMeta: Record<Difficulty, { label: string; classes: string }> = {
  facile: { label: "Facile", classes: "bg-green-50 text-green-700" },
  moyen: { label: "Moyen", classes: "bg-amber-50 text-amber-700" },
  difficile: { label: "Difficile", classes: "bg-red-50 text-red-700" },
};

const QUIZ_LENGTH = 8; // nombre de questions par session (format « pause »)

type View = "home" | "quiz" | "result" | "flashcards";

// ---------------------------------------------------------------------------
// Composant principal
// ---------------------------------------------------------------------------

export default function RevisionApp() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [view, setView] = useState<View>("home");
  const [category, setCategory] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [lastResult, setLastResult] = useState<{
    correct: number;
    total: number;
  } | null>(null);

  // Lecture après montage : évite un mismatch d'hydratation (le serveur ne
  // connaît pas le localStorage) tout en affichant la progression réelle.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(loadProgress());
  }, []);

  function update(p: Progress) {
    setProgress(p);
    saveProgress(p);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === "home" && (
          <Home
            progress={progress}
            category={category}
            difficulty={difficulty}
            onCategory={setCategory}
            onDifficulty={setDifficulty}
            onStartQuiz={() => setView("quiz")}
            onStartFlashcards={() => setView("flashcards")}
          />
        )}

        {view === "quiz" && (
          <Quiz
            category={category}
            difficulty={difficulty}
            onExit={() => setView("home")}
            onFinish={(correct, total) => {
              const pct = Math.round((correct / total) * 100);
              const prevBest = progress.bestScores[category] ?? 0;
              update({
                ...progress,
                quizzesDone: progress.quizzesDone + 1,
                questionsAnswered: progress.questionsAnswered + total,
                correctAnswers: progress.correctAnswers + correct,
                bestScores: {
                  ...progress.bestScores,
                  [category]: Math.max(prevBest, pct),
                },
              });
              setLastResult({ correct, total });
              setView("result");
            }}
          />
        )}

        {view === "result" && lastResult && (
          <Result
            correct={lastResult.correct}
            total={lastResult.total}
            onReplay={() => setView("quiz")}
            onHome={() => setView("home")}
          />
        )}

        {view === "flashcards" && (
          <Flashcards
            category={category}
            mastered={progress.mastered}
            onToggleMastered={(id) => {
              const set = new Set(progress.mastered);
              if (set.has(id)) set.delete(id);
              else set.add(id);
              update({ ...progress, mastered: [...set] });
            }}
            onExit={() => setView("home")}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

// ---------------------------------------------------------------------------
// En-tête / pied de page
// ---------------------------------------------------------------------------

function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden>
              📚
            </span>
            <span className="text-lg font-bold text-gray-900">
              Révision Code
            </span>
            <span className="hidden sm:inline text-xs text-primary bg-primary/10 px-2 py-1 rounded-full font-medium">
              pause studieuse
            </span>
          </div>
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            ← Retour à InvoiceFlow
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
        Progression enregistrée localement dans votre navigateur. Bonne
        révision pendant votre pause&nbsp;! ☕
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Écran d'accueil
// ---------------------------------------------------------------------------

function Home({
  progress,
  category,
  difficulty,
  onCategory,
  onDifficulty,
  onStartQuiz,
  onStartFlashcards,
}: {
  progress: Progress;
  category: string;
  difficulty: Difficulty | "all";
  onCategory: (c: string) => void;
  onDifficulty: (d: Difficulty | "all") => void;
  onStartQuiz: () => void;
  onStartFlashcards: () => void;
}) {
  const accuracy =
    progress.questionsAnswered > 0
      ? Math.round((progress.correctAnswers / progress.questionsAnswered) * 100)
      : 0;

  const availableQuiz = quizQuestions.filter(
    (q) =>
      (category === "all" || q.category === category) &&
      (difficulty === "all" || q.difficulty === difficulty)
  ).length;

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Réviser le code, une pause à la fois
        </h1>
        <p className="mt-2 text-gray-600 max-w-xl mx-auto">
          Des quiz courts et des flashcards pour entretenir vos bases pendant le
          stage. Choisissez un thème, une difficulté, et lancez-vous.
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <Stat label="Sessions" value={progress.quizzesDone} />
        <Stat label="Bonnes réponses" value={`${accuracy}%`} />
        <Stat label="Cartes maîtrisées" value={progress.mastered.length} />
      </div>

      {/* Choix du thème */}
      <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
        Thème
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        <CategoryCard
          active={category === "all"}
          emoji="🎲"
          label="Tout mélanger"
          description="Un peu de tout, au hasard."
          best={undefined}
          onClick={() => onCategory("all")}
        />
        {categories.map((c) => (
          <CategoryCard
            key={c.id}
            active={category === c.id}
            emoji={c.emoji}
            label={c.label}
            description={c.description}
            best={progress.bestScores[c.id]}
            onClick={() => onCategory(c.id)}
          />
        ))}
      </div>

      {/* Choix de la difficulté */}
      <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
        Difficulté
      </h2>
      <div className="flex flex-wrap gap-2 mb-8">
        {(["all", "facile", "moyen", "difficile"] as const).map((d) => (
          <button
            key={d}
            onClick={() => onDifficulty(d)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              difficulty === d
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-600 border-gray-300 hover:border-primary"
            }`}
          >
            {d === "all" ? "Toutes" : difficultyMeta[d].label}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <button
          onClick={onStartQuiz}
          disabled={availableQuiz === 0}
          className="bg-primary text-white p-6 rounded-xl text-left hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <div className="text-2xl mb-2">✅ Quiz</div>
          <div className="font-semibold text-lg">Lancer un quiz</div>
          <div className="text-sm text-white/80 mt-1">
            {Math.min(QUIZ_LENGTH, availableQuiz)} question
            {Math.min(QUIZ_LENGTH, availableQuiz) > 1 ? "s" : ""} à choix
            multiples, avec explications.
          </div>
        </button>

        <button
          onClick={onStartFlashcards}
          className="bg-white text-gray-900 p-6 rounded-xl text-left border border-gray-200 hover:border-primary transition-colors"
        >
          <div className="text-2xl mb-2">🔁 Flashcards</div>
          <div className="font-semibold text-lg">Réviser les cartes</div>
          <div className="text-sm text-gray-500 mt-1">
            Mémorisez les concepts clés. Retournez la carte pour la réponse.
          </div>
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}

function CategoryCard({
  active,
  emoji,
  label,
  description,
  best,
  onClick,
}: {
  active: boolean;
  emoji: string;
  label: string;
  description: string;
  best: number | undefined;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl text-left border transition-colors ${
        active
          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
          : "border-gray-200 bg-white hover:border-primary"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xl" aria-hidden>
          {emoji}
        </span>
        {best !== undefined && (
          <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
            record {best}%
          </span>
        )}
      </div>
      <div className="font-semibold text-gray-900 mt-2 text-sm">{label}</div>
      <div className="text-xs text-gray-500 mt-0.5 leading-snug">
        {description}
      </div>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Quiz
// ---------------------------------------------------------------------------

function Quiz({
  category,
  difficulty,
  onExit,
  onFinish,
}: {
  category: string;
  difficulty: Difficulty | "all";
  onExit: () => void;
  onFinish: (correct: number, total: number) => void;
}) {
  const questions = useMemo<QuizQuestion[]>(() => {
    const pool = quizQuestions.filter(
      (q) =>
        (category === "all" || q.category === category) &&
        (difficulty === "all" || q.difficulty === difficulty)
    );
    return shuffle(pool).slice(0, QUIZ_LENGTH);
  }, [category, difficulty]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  if (questions.length === 0) {
    return (
      <EmptyState
        message="Aucune question ne correspond à ce filtre."
        onBack={onExit}
      />
    );
  }

  const q = questions[index];
  const answered = selected !== null;
  const isLast = index === questions.length - 1;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    if (i === q.answer) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (isLast) {
      onFinish(correctCount, questions.length);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  return (
    <div>
      {/* Barre de progression */}
      <div className="flex items-center justify-between mb-2 text-sm">
        <button
          onClick={onExit}
          className="text-gray-400 hover:text-gray-700 transition-colors"
        >
          ✕ Quitter
        </button>
        <span className="text-gray-500">
          Question {index + 1} / {questions.length}
        </span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${difficultyMeta[q.difficulty].classes}`}
          >
            {difficultyMeta[q.difficulty].label}
          </span>
          <span className="text-xs text-gray-400">
            {categories.find((c) => c.id === q.category)?.label}
          </span>
        </div>

        <h2 className="text-lg font-semibold text-gray-900">{q.question}</h2>

        {q.code && (
          <pre className="mt-3 bg-gray-900 text-gray-100 rounded-lg p-4 text-sm overflow-x-auto font-mono">
            <code>{q.code}</code>
          </pre>
        )}

        <div className="mt-5 space-y-2">
          {q.choices.map((choice, i) => {
            const isCorrect = i === q.answer;
            const isChosen = i === selected;
            let cls =
              "border-gray-300 bg-white hover:border-primary text-gray-800";
            if (answered) {
              if (isCorrect) cls = "border-green-500 bg-green-50 text-green-900";
              else if (isChosen)
                cls = "border-red-400 bg-red-50 text-red-900";
              else cls = "border-gray-200 bg-white text-gray-400";
            }
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={answered}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between ${cls}`}
              >
                <span className="font-mono">{choice}</span>
                {answered && isCorrect && <span>✓</span>}
                {answered && isChosen && !isCorrect && <span>✕</span>}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-5 rounded-lg bg-gray-50 border border-gray-200 p-4">
            <div className="text-sm font-semibold text-gray-900 mb-1">
              {selected === q.answer ? "🎉 Bravo !" : "💡 Explication"}
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {q.explanation}
            </p>
          </div>
        )}
      </div>

      {answered && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={next}
            className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
          >
            {isLast ? "Voir mon score" : "Question suivante →"}
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Écran de résultat
// ---------------------------------------------------------------------------

function Result({
  correct,
  total,
  onReplay,
  onHome,
}: {
  correct: number;
  total: number;
  onReplay: () => void;
  onHome: () => void;
}) {
  const pct = Math.round((correct / total) * 100);
  let message = "Continue à t'entraîner, ça rentre !";
  let emoji = "💪";
  if (pct === 100) {
    message = "Sans-faute, impressionnant !";
    emoji = "🏆";
  } else if (pct >= 75) {
    message = "Très bon score, tu maîtrises !";
    emoji = "🎯";
  } else if (pct >= 50) {
    message = "Pas mal ! Encore un petit effort.";
    emoji = "👍";
  }

  return (
    <div className="max-w-md mx-auto text-center bg-white border border-gray-200 rounded-xl p-8">
      <div className="text-5xl mb-4">{emoji}</div>
      <h2 className="text-2xl font-bold text-gray-900">
        {correct} / {total}
      </h2>
      <div className="text-4xl font-bold text-primary my-2">{pct}%</div>
      <p className="text-gray-600">{message}</p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onReplay}
          className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
        >
          Rejouer
        </button>
        <button
          onClick={onHome}
          className="bg-white text-gray-700 px-6 py-3 rounded-xl font-semibold border border-gray-300 hover:border-primary transition-colors"
        >
          Retour à l&apos;accueil
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Flashcards
// ---------------------------------------------------------------------------

function Flashcards({
  category,
  mastered,
  onToggleMastered,
  onExit,
}: {
  category: string;
  mastered: string[];
  onToggleMastered: (id: string) => void;
  onExit: () => void;
}) {
  const cards = useMemo<Flashcard[]>(() => {
    const pool = flashcards.filter(
      (c) => category === "all" || c.category === category
    );
    return shuffle(pool);
  }, [category]);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (cards.length === 0) {
    return (
      <EmptyState
        message="Aucune flashcard pour ce thème."
        onBack={onExit}
      />
    );
  }

  const card = cards[index];
  const isMastered = mastered.includes(card.id);

  function go(delta: number) {
    setFlipped(false);
    setIndex((i) => (i + delta + cards.length) % cards.length);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 text-sm">
        <button
          onClick={onExit}
          className="text-gray-400 hover:text-gray-700 transition-colors"
        >
          ✕ Quitter
        </button>
        <span className="text-gray-500">
          Carte {index + 1} / {cards.length}
        </span>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full min-h-[16rem] bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-primary transition-colors cursor-pointer"
      >
        <span className="text-xs uppercase tracking-wide text-gray-400 mb-4">
          {flipped ? "Réponse" : "Question"} · cliquez pour retourner
        </span>
        {!flipped ? (
          <p className="text-xl font-semibold text-gray-900">{card.front}</p>
        ) : (
          <div>
            <p className="text-base text-gray-700 leading-relaxed">
              {card.back}
            </p>
            {card.code && (
              <pre className="mt-4 text-left bg-gray-900 text-gray-100 rounded-lg p-4 text-sm overflow-x-auto font-mono">
                <code>{card.code}</code>
              </pre>
            )}
          </div>
        )}
      </button>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={() => go(-1)}
          className="px-5 py-3 rounded-xl bg-white border border-gray-300 text-gray-700 font-medium hover:border-primary transition-colors"
        >
          ← Précédente
        </button>

        <button
          onClick={() => onToggleMastered(card.id)}
          className={`px-5 py-3 rounded-xl font-medium border transition-colors ${
            isMastered
              ? "bg-green-500 text-white border-green-500"
              : "bg-white text-gray-700 border-gray-300 hover:border-green-500"
          }`}
        >
          {isMastered ? "✓ Maîtrisée" : "Marquer maîtrisée"}
        </button>

        <button
          onClick={() => go(1)}
          className="px-5 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
        >
          Suivante →
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// État vide partagé
// ---------------------------------------------------------------------------

function EmptyState({
  message,
  onBack,
}: {
  message: string;
  onBack: () => void;
}) {
  return (
    <div className="max-w-md mx-auto text-center bg-white border border-gray-200 rounded-xl p-8">
      <div className="text-4xl mb-3">🤔</div>
      <p className="text-gray-600">{message}</p>
      <button
        onClick={onBack}
        className="mt-6 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
      >
        Retour
      </button>
    </div>
  );
}
