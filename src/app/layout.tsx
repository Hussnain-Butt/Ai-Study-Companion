import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { PreloaderProvider } from "@/components/providers/preloader-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudyAI - AI Study Companion",
  description: "Turn your boring PDFs into interactive Quizzes & Summaries in seconds. Your personal AI study companion.",
  keywords: ["AI", "study", "learning", "PDF", "quiz", "flashcards", "education"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <PreloaderProvider>
          {children}
          <Toaster />
        </PreloaderProvider>
      </body>
    </html>
  );
}
