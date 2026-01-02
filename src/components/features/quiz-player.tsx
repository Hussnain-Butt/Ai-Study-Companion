"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QuizPlayer() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  // Mock data
  const questions = [
    { question: "What is React?", options: ["Library", "Framework", "Language"], answer: 0 },
    { question: "What is Next.js?", options: ["Library", "Framework", "Language"], answer: 1 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quiz</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 font-medium">{questions[currentQuestion].question}</p>
        <div className="space-y-2">
          {questions[currentQuestion].options.map((opt, i) => (
            <Button key={i} variant="outline" className="w-full justify-start">
              {opt}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
