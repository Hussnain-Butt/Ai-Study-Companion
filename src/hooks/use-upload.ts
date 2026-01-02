import { useState } from "react";

export function useUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    // Logic to upload file
    setIsUploading(false);
  };

  return { uploadFile, isUploading, progress };
}
