"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud } from "lucide-react";

export function PDFUploader() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    // Upload logic here
    console.log("Uploading", file.name);
  };

  return (
    <div className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center space-y-4">
      <UploadCloud className="h-12 w-12 text-gray-400" />
      <p className="text-sm text-gray-600">Drag & drop your PDF here or click to browse</p>
      <Input type="file" accept=".pdf" onChange={handleFileChange} className="max-w-xs" />
      <Button onClick={handleUpload} disabled={!file}>
        Upload PDF
      </Button>
    </div>
  );
}
