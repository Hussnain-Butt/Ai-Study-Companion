"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  Upload,
  Search,
  Flame,
  Trophy,
  Target,
  Clock,
  MoreVertical,
  Plus,
  FolderOpen,
  Calendar,
  Brain,
  Sparkles,
  TrendingUp,
  ChevronRight,
  Loader2,
  X,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getDocuments, uploadDocument, Document } from "@/lib/api";
import { toast } from "sonner";

// Stats Card Component
function StatCard({ icon: Icon, label, value, subtext, color, trend }: any) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur shadow-xl hover:border-slate-700 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
            <TrendingUp className="w-3 h-3 mr-1" />
            {trend}
          </Badge>
        )}
      </div>
      <div className="mt-4">
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
      {subtext && (
        <p className="text-xs text-slate-500 mt-1">{subtext}</p>
      )}
    </motion.div>
  );
}

// File Card Component
function FileCard({ file }: { file: Document }) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group p-5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur shadow-xl hover:border-slate-700 transition-all cursor-pointer"
    >
      <Link href={`/dashboard/study/${file.id}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-600/20 to-red-800/20 border border-red-500/30 flex items-center justify-center">
            <FileText className="w-7 h-7 text-red-400" />
          </div>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-slate-800 rounded-lg">
            <MoreVertical className="w-4 h-4 text-slate-500" />
          </button>
        </div>
        <h3 className="font-semibold text-white mb-1 line-clamp-1">{file.filename}</h3>
        <div className="flex items-center gap-2 mb-3">
          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
            {file.page_count || 0} pages
          </Badge>
          <span className="text-xs text-slate-500">{formatSize(file.file_size || 0)}</span>
        </div>
        <div className="flex items-center gap-1 mt-3 text-xs text-slate-500">
          <Clock className="w-3 h-3" />
          {formatDate(file.created_at)}
        </div>
      </Link>
    </motion.div>
  );
}

// Upload Card with real upload functionality
function UploadCard({ onUploadSuccess }: { onUploadSuccess: () => void }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed!");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + 10, 90));
    }, 200);

    try {
      const result = await uploadDocument(file);
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      toast.success(`"${file.name}" uploaded successfully!`);
      onUploadSuccess();
      
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 1000);
    } catch (error: any) {
      clearInterval(progressInterval);
      setIsUploading(false);
      setUploadProgress(0);
      toast.error(error.response?.data?.detail || "Upload failed!");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <motion.div
      whileHover={{ scale: isUploading ? 1 : 1.01 }}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative p-8 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center min-h-[280px] bg-slate-900/50 backdrop-blur ${
        isDragging
          ? "border-indigo-500 bg-indigo-950/30"
          : "border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800/50"
      }`}
    >
      {isUploading ? (
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto mb-4" />
          <p className="text-white font-medium mb-2">Uploading & Processing...</p>
          <div className="w-48 mx-auto">
            <Progress value={uploadProgress} className="h-2" />
          </div>
          <p className="text-sm text-slate-500 mt-2">{uploadProgress}%</p>
        </div>
      ) : (
        <>
          <motion.div
            animate={{ y: isDragging ? -5 : 0 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-5 shadow-lg shadow-indigo-500/30"
          >
            <Upload className="w-10 h-10 text-white" />
          </motion.div>
          <h3 className="font-bold text-lg text-white mb-2">Upload New Study Material</h3>
          <p className="text-sm text-slate-500 mb-5">
            Drag & drop your PDF here or click to browse
          </p>
          <Button onClick={() => fileInputRef.current?.click()}>
            <Plus className="w-4 h-4 mr-2" />
            Select File
          </Button>
        </>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileSelect}
        className="hidden"
      />
    </motion.div>
  );
}

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [userName, setUserName] = useState("Student");
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDocuments = async () => {
    setIsLoading(true);
    const docs = await getDocuments();
    setDocuments(docs);
    setIsLoading(false);
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const parsed = JSON.parse(user);
      setUserName(parsed.name || "Student");
    }
    fetchDocuments();
  }, []);

  const filteredDocs = documents.filter((doc) =>
    doc.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-bold text-white"
          >
            Welcome back, {userName}! 👋
          </motion.h1>
          <p className="text-slate-400 mt-1">Ready to continue your learning journey?</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Flame}
          label="Study Streak"
          value="5 Days"
          subtext="Keep going! 🔥"
          color="bg-gradient-to-br from-orange-500 to-red-600"
          trend="+2"
        />
        <StatCard
          icon={FolderOpen}
          label="Documents"
          value={documents.length.toString()}
          subtext={`${documents.length} uploaded`}
          color="bg-gradient-to-br from-blue-500 to-cyan-600"
        />
        <StatCard
          icon={Trophy}
          label="Quiz Score"
          value="85%"
          subtext="Average this week"
          color="bg-gradient-to-br from-yellow-500 to-orange-600"
          trend="+5%"
        />
        <StatCard
          icon={Target}
          label="Goals Done"
          value="8/10"
          subtext="This week"
          color="bg-gradient-to-br from-emerald-500 to-teal-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upload Card */}
        <UploadCard onUploadSuccess={fetchDocuments} />

        {/* Quick Actions */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <Link href="/dashboard/planner">
                <motion.div whileHover={{ y: -2 }} className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 transition-colors text-center cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-500 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-indigo-500/20">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-slate-300">Study Planner</span>
                </motion.div>
              </Link>
              {documents.length > 0 && (
                <Link href={`/dashboard/quiz/${documents[0].id}`}>
                  <motion.div whileHover={{ y: -2 }} className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 transition-colors text-center cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-500 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-emerald-500/20">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-slate-300">Start Quiz</span>
                  </motion.div>
                </Link>
              )}
              {documents.length > 0 && (
                <Link href={`/dashboard/study/${documents[0].id}`}>
                  <motion.div whileHover={{ y: -2 }} className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 transition-colors text-center cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-500 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-purple-500/20">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-slate-300">AI Chat</span>
                  </motion.div>
                </Link>
              )}
              <Link href="/dashboard/achievements">
                <motion.div whileHover={{ y: -2 }} className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 transition-colors text-center cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-600 to-yellow-500 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-yellow-500/20">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-slate-300">Achievements</span>
                </motion.div>
              </Link>
            </div>

            {/* Info Message */}
            {documents.length === 0 && (
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-center">
                <p className="text-sm text-indigo-300">
                  Upload your first PDF to start generating quizzes, summaries, and chat with AI! 📚
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Files */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            Recent Documents
          </h2>
          <Link href="/dashboard/my-docs">
            <Button variant="ghost" className="text-indigo-400">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 animate-pulse">
                <div className="w-14 h-14 rounded-xl bg-slate-800 mb-4" />
                <div className="h-4 bg-slate-800 rounded mb-2" />
                <div className="h-3 bg-slate-800 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : filteredDocs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredDocs.slice(0, 4).map((file, index) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <FileCard file={file} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FolderOpen className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No Documents Yet</h3>
            <p className="text-slate-500 mb-4">Upload your first PDF to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
