"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  FileText,
  Search,
  Upload,
  Grid,
  List,
  MoreVertical,
  Trash2,
  Download,
  Eye,
  Clock,
  Filter,
  SortAsc,
  Plus,
  FolderOpen,
  Star,
  StarOff,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { getDocuments, uploadDocument, Document } from "@/lib/api";
import { toast } from "sonner";

function DocumentCard({ doc, view }: { doc: Document; view: "grid" | "list" }) {
  const [showMenu, setShowMenu] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const formatSize = (bytes: number) => {
    if (!bytes) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (view === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ backgroundColor: "hsl(var(--muted))" }}
        className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-sm transition-all"
      >
        <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
          <FileText className="w-6 h-6 text-red-500" />
        </div>
        <div className="flex-1 min-w-0">
          <Link href={`/dashboard/study/${doc.id}`} className="font-medium text-sm hover:text-primary truncate block">
            {doc.filename}
          </Link>
          <p className="text-xs text-muted-foreground">{doc.page_count || 0} pages • {formatSize(doc.file_size)}</p>
        </div>
        <div className="hidden sm:block text-xs text-muted-foreground w-24">
          {formatDate(doc.created_at)}
        </div>
        <div className="flex items-center gap-1">
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={() => setShowMenu(!showMenu)}>
              <MoreVertical className="w-4 h-4" />
            </Button>
            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-full mt-1 w-40 py-1 bg-card rounded-lg shadow-lg border z-10"
                >
                  <Link href={`/dashboard/study/${doc.id}`}>
                    <button className="w-full px-3 py-2 text-sm text-left hover:bg-muted flex items-center gap-2">
                      <Eye className="w-4 h-4" /> View
                    </button>
                  </Link>
                  <Link href={`/dashboard/quiz/${doc.id}`}>
                    <button className="w-full px-3 py-2 text-sm text-left hover:bg-muted flex items-center gap-2">
                      <FileText className="w-4 h-4" /> Start Quiz
                    </button>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      className="group p-4 rounded-xl border bg-card shadow-sm hover:shadow-lg transition-all"
    >
      <Link href={`/dashboard/study/${doc.id}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 flex items-center justify-center">
            <FileText className="w-7 h-7 text-red-500" />
          </div>
        </div>
        <h3 className="font-medium text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">
          {doc.filename}
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          {doc.page_count || 0} pages • {formatSize(doc.file_size)}
        </p>
        <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          {formatDate(doc.created_at)}
        </div>
      </Link>
    </motion.div>
  );
}

export default function MyDocsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [docs, setDocs] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchDocuments = async () => {
    setIsLoading(true);
    const documents = await getDocuments();
    setDocs(documents);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleFileUpload = async (file: File) => {
    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed!");
      return;
    }

    setIsUploading(true);
    try {
      await uploadDocument(file);
      toast.success(`"${file.name}" uploaded successfully!`);
      fetchDocuments();
    } catch (error: any) {
      toast.error(error.response?.data?.detail || "Upload failed!");
    } finally {
      setIsUploading(false);
    }
  };

  const filteredDocs = docs.filter(doc =>
    doc.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-primary" />
            My Documents
          </h1>
          <p className="text-muted-foreground">
            {docs.length} documents uploaded
          </p>
        </div>
        <Button 
          className="bg-gradient-to-r from-primary to-accent"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
        >
          {isUploading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Plus className="w-4 h-4 mr-2" />
          )}
          {isUploading ? "Uploading..." : "Upload New"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileUpload(file);
          }}
          className="hidden"
        />
      </div>

      {/* Search and View Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Documents Grid/List */}
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 rounded-xl border bg-card animate-pulse">
              <div className="w-14 h-14 rounded-xl bg-muted mb-4" />
              <div className="h-4 bg-muted rounded mb-2" />
              <div className="h-3 bg-muted rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : filteredDocs.length > 0 ? (
        <div className={cn(
          viewMode === "grid" 
            ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" 
            : "space-y-3"
        )}>
          {filteredDocs.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <DocumentCard doc={doc} view={viewMode} />
            </motion.div>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <CardContent>
            <FolderOpen className="w-16 h-16 mx-auto text-muted-foreground/20 mb-4" />
            <h3 className="font-semibold mb-2">No documents found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {searchQuery ? "Try a different search term" : "Upload your first document to get started"}
            </p>
            <Button 
              className="bg-gradient-to-r from-primary to-accent"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
