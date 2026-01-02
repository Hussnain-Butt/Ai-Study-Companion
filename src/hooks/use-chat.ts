import { useState } from "react";

export function useChat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (message: string) => {
    setIsLoading(true);
    // Logic to call API
    setIsLoading(false);
  };

  return { messages, sendMessage, isLoading };
}
