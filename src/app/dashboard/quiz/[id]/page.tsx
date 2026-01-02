"use client";

import { useState, useEffect, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Trophy,
  Clock,
  CheckCircle,
  XCircle,
  Share2,
  RotateCcw,
  Zap,
  Target,
  Star,
  Loader2,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getDocument, generateQuiz, QuizQuestion, Document } from "@/lib/api";
import { toast } from "sonner";

// Result Screen Component
function ResultScreen({ score, total, onRetry, docName }: { score: number; total: number; onRetry: () => void; docName: string }) {
  const percentage = Math.round((score / total) * 100);
  const grade = percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B" : percentage >= 60 ? "C" : "D";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted"
    >
      <div className="w-full max-w-md">
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="bg-card rounded-3xl shadow-2xl p-8 text-center border"
        >
          {/* Trophy Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center"
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>

          <h1 className="text-2xl font-bold mb-2">Quiz Complete! 🎉</h1>
          <p className="text-muted-foreground mb-2">{docName}</p>
          <p className="text-muted-foreground mb-6">Here's how you did</p>

          {/* Score Circle */}
          <div className="relative w-40 h-40 mx-auto mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="10"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="10"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 440" }}
                animate={{ strokeDasharray: `${(percentage / 100) * 440} 440` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold gradient-text">{percentage}%</span>
              <span className="text-sm text-muted-foreground">Score</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{score}</div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-500">{total - score}</div>
              <div className="text-xs text-muted-foreground">Wrong</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{grade}</div>
              <div className="text-xs text-muted-foreground">Grade</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={onRetry}
              className="w-full bg-gradient-to-r from-primary to-accent"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
            <Link href="/dashboard" className="w-full">
              <Button variant="ghost" className="w-full">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const documentId = parseInt(id);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const [document, setDocument] = useState<Document | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch document and generate quiz
  useEffect(() => {
    const loadQuiz = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Get document info
        const doc = await getDocument(documentId);
        if (!doc) {
          setError("Document not found");
          setIsLoading(false);
          return;
        }
        setDocument(doc);

        // Generate quiz
        const quizData = await generateQuiz(documentId, 5);
        if (quizData && quizData.questions.length > 0) {
          setQuestions(quizData.questions);
        } else {
          setError("Could not generate quiz. Make sure you have a Gemini API key configured.");
        }
      } catch (err: any) {
        setError(err.response?.data?.detail || "Failed to generate quiz");
      } finally {
        setIsLoading(false);
      }
    };

    loadQuiz();
  }, [documentId]);

  const question = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  // Timer
  useEffect(() => {
    if (showFeedback || isComplete || isLoading || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSelectAnswer(-1); // Time's up, wrong answer
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQuestion, showFeedback, isComplete, isLoading, questions.length]);

  const handleSelectAnswer = (index: number) => {
    if (showFeedback || !question) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correct_answer;
    setIsCorrect(correct);
    if (correct) setScore((prev) => prev + 1);
    setShowFeedback(true);

    // Auto-advance after delay
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setTimeLeft(30);
      } else {
        setIsComplete(true);
      }
    }, 2000);
  };

  const handleRetry = async () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setIsComplete(false);
    setTimeLeft(30);
    
    // Regenerate quiz
    setIsLoading(true);
    try {
      const quizData = await generateQuiz(documentId, 5);
      if (quizData && quizData.questions.length > 0) {
        setQuestions(quizData.questions);
      }
    } catch (err) {
      toast.error("Failed to regenerate quiz");
    } finally {
      setIsLoading(false);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-indigo-500 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Generating Quiz...</h2>
          <p className="text-slate-400">AI is creating questions from your document</p>
          <p className="text-xs text-slate-500 mt-2">This may take 10-20 seconds</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="text-center max-w-md">
          <FileText className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Quiz Error</h2>
          <p className="text-slate-400 mb-4">{error}</p>
          <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return <ResultScreen score={score} total={questions.length} onRetry={handleRetry} docName={document?.filename || "Quiz"} />;
  }

  if (!question) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Exit
          </Button>
        </Link>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Target className="w-3 h-3" />
            {score}/{currentQuestion + (showFeedback ? 1 : 0)}
          </Badge>
          <Badge
            variant={timeLeft <= 10 ? "destructive" : "secondary"}
            className="flex items-center gap-1"
          >
            <Clock className="w-3 h-3" />
            {timeLeft}s
          </Badge>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</span>
          <span className="font-medium">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              {/* Question Text */}
              <motion.h2
                className="text-2xl md:text-3xl font-bold text-center"
                initial={{ y: -20 }}
                animate={{ y: 0 }}
              >
                {question.question}
              </motion.h2>

              {/* Options */}
              <div className="grid gap-4">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrectAnswer = index === question.correct_answer;
                  const showCorrect = showFeedback && isCorrectAnswer;
                  const showWrong = showFeedback && isSelected && !isCorrectAnswer;

                  // Clean option text (remove A), B), etc. if present)
                  const cleanOption = option.replace(/^[A-D]\)\s*/, "");

                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleSelectAnswer(index)}
                      disabled={showFeedback}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={!showFeedback ? { scale: 1.02 } : {}}
                      whileTap={!showFeedback ? { scale: 0.98 } : {}}
                      className={cn(
                        "w-full p-5 rounded-2xl border-2 text-left transition-all text-lg font-medium",
                        showCorrect && "border-green-500 bg-green-500/10 glow-success animate-success-bounce",
                        showWrong && "border-red-500 bg-red-500/10 animate-shake",
                        !showFeedback && !isSelected && "border-border hover:border-primary/50 hover:bg-muted/50",
                        !showFeedback && isSelected && "border-primary bg-primary/10"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold",
                            showCorrect && "bg-green-500 text-white",
                            showWrong && "bg-red-500 text-white",
                            !showFeedback && "bg-muted"
                          )}
                        >
                          {showCorrect ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : showWrong ? (
                            <XCircle className="w-5 h-5" />
                          ) : (
                            String.fromCharCode(65 + index)
                          )}
                        </span>
                        <span>{cleanOption}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "p-4 rounded-xl text-center",
                      isCorrect ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500",
                      "border"
                    )}
                  >
                    <p className={cn("font-bold mb-1", isCorrect ? "text-green-500" : "text-red-500")}>
                      {isCorrect ? "🎉 Correct!" : "❌ Incorrect"}
                    </p>
                    <p className="text-sm text-muted-foreground">{question.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
