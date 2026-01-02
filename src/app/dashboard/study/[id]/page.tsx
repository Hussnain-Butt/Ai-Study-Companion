"use client";

import { useState, useEffect, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ZoomIn,
  ZoomOut,
  MessageSquare,
  FileText,
  BookOpen,
  Send,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
  RefreshCw,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { getDocument, generateSummary, chatWithDocument, Document } from "@/lib/api";

// Typewriter effect component
function TypewriterText({ text, speed = 20 }: { text: string; speed?: number }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span>
      {displayedText}
      {!isComplete && <span className="typewriter" />}
    </span>
  );
}

// Chat Message Component
function ChatMessage({ message, isNew }: { message: { role: "user" | "ai"; content: string }; isNew?: boolean }) {
  const isAI = message.role === "ai";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", !isAI && "justify-end")}
    >
      {isAI && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
      )}
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 text-sm",
          isAI
            ? "bg-muted"
            : "bg-gradient-to-r from-primary to-accent text-white"
        )}
      >
        {isAI && isNew ? <TypewriterText text={message.content} /> : message.content}
        {isAI && (
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border/50">
            <button
              onClick={() => {
                navigator.clipboard.writeText(message.content);
                toast.success("Copied to clipboard!");
              }}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button className="text-muted-foreground hover:text-green-500 transition-colors">
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button className="text-muted-foreground hover:text-red-500 transition-colors">
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function StudyStudioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const documentId = parseInt(id);

  const [zoom, setZoom] = useState(100);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; content: string }[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [document, setDocument] = useState<Document | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [isDocLoading, setIsDocLoading] = useState(true);

  // Fetch document on load
  useEffect(() => {
    const fetchDocument = async () => {
      setIsDocLoading(true);
      const doc = await getDocument(documentId);
      setDocument(doc);
      setIsDocLoading(false);

      if (doc) {
        setMessages([
          { role: "ai", content: `Hello! I've analyzed "${doc.filename}". Feel free to ask me any questions about the content.` }
        ]);
      }
    };
    fetchDocument();
  }, [documentId]);

  // Handle sending chat message
  const handleSendMessage = async () => {
    if (!inputValue.trim() || !document) return;

    const userMessage = inputValue;
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await chatWithDocument(documentId, userMessage);
      if (response) {
        setMessages((prev) => [...prev, { role: "ai", content: response.answer }]);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: "ai", content: "Sorry, I couldn't process your question. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Generate summary
  const handleGenerateSummary = async () => {
    if (!document) return;
    setIsSummaryLoading(true);
    try {
      const response = await generateSummary(documentId);
      if (response) {
        setSummary(response.summary);
      }
    } catch (error) {
      toast.error("Failed to generate summary");
    } finally {
      setIsSummaryLoading(false);
    }
  };

  // Auto-generate summary when switching to summary tab
  useEffect(() => {
    if (activeTab === "summary" && !summary && document && !isSummaryLoading) {
      handleGenerateSummary();
    }
  }, [activeTab, document]);

  if (isDocLoading) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading document...</p>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Document Not Found</h2>
          <p className="text-slate-500 mb-4">The document you're looking for doesn't exist.</p>
          <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="font-semibold">{document.filename}</h1>
            <p className="text-xs text-muted-foreground">{document.page_count || 0} pages</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(50, zoom - 10))}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm w-12 text-center">{zoom}%</span>
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(200, zoom + 10))}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Link href={`/dashboard/quiz/${documentId}`}>
            <Button className="ml-4 bg-gradient-to-r from-primary to-accent">
              Start Quiz
            </Button>
          </Link>
        </div>
      </div>

      {/* Split View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left - Document Content (60%) */}
        <div className="w-3/5 border-r overflow-auto bg-muted/30 p-8">
          <div
            className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8 mx-auto max-w-2xl"
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
          >
            <div className="prose dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold mb-4">{document.filename}</h2>
              <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed text-sm">
                {document.content_text?.slice(0, 5000) || "No content available"}
                {document.content_text && document.content_text.length > 5000 && (
                  <p className="text-primary mt-4">... [Content truncated for display]</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right - AI Companion (40%) */}
        <div className="w-2/5 flex flex-col bg-card">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="mx-4 mt-4">
              <TabsTrigger value="chat" className="flex-1">
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="summary" className="flex-1">
                <FileText className="w-4 h-4 mr-2" />
                Summary
              </TabsTrigger>
            </TabsList>

            {/* Chat Tab */}
            <TabsContent value="chat" className="flex-1 flex flex-col p-4 pt-0 m-0">
              <div className="flex-1 overflow-auto space-y-4 py-4">
                {messages.map((msg, i) => (
                  <ChatMessage key={i} message={msg} isNew={i === messages.length - 1 && msg.role === "ai"} />
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <RefreshCw className="w-4 h-4 text-white animate-spin" />
                    </div>
                    <div className="bg-muted rounded-2xl px-4 py-3">
                      <SkeletonText lines={2} />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2 pt-4 border-t">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask about this document..."
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} disabled={isLoading}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </TabsContent>

            {/* Summary Tab */}
            <TabsContent value="summary" className="flex-1 overflow-auto p-4 pt-0 m-0 space-y-6">
              {isSummaryLoading ? (
                <div className="text-center py-12">
                  <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mx-auto mb-4" />
                  <p className="text-slate-400">Generating AI summary...</p>
                  <p className="text-xs text-slate-500 mt-1">This may take a few seconds</p>
                </div>
              ) : summary ? (
                <Card>
                  <CardContent className="pt-4">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      AI Summary
                    </h3>
                    <div className="prose dark:prose-invert prose-sm max-w-none">
                      <div className="whitespace-pre-wrap text-sm text-muted-foreground">
                        {summary}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={handleGenerateSummary}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Regenerate
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-400">Click below to generate summary</p>
                  <Button onClick={handleGenerateSummary} className="mt-4">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Summary
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
