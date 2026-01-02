"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ChatWindow() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; content: string }[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", content: "This is a simulated response." }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[500px] border rounded-lg">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`p-2 rounded-lg max-w-[80%] ${msg.role === "user" ? "bg-primary text-primary-foreground self-end ml-auto" : "bg-muted self-start"}`}>
            {msg.content}
          </div>
        ))}
      </div>
      <div className="p-4 border-t flex gap-2">
        <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask something..." />
        <Button onClick={handleSend}>Send</Button>
      </div>
    </div>
  );
}
