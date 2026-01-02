"use client";

import { useState, useEffect, ReactNode } from "react";
import { ElitePreloader } from "@/components/ui/preloader";

interface PreloaderProviderProps {
  children: ReactNode;
  showOnMount?: boolean;
}

export function PreloaderProvider({ children, showOnMount = true }: PreloaderProviderProps) {
  const [isLoading, setIsLoading] = useState(showOnMount);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      {isLoading && <ElitePreloader onComplete={() => setIsLoading(false)} />}
      {children}
    </>
  );
}
