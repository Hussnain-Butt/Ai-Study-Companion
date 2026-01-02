import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Create an Axios instance with default config
const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Health check function
export const checkServerHealth = async () => {
  try {
    const res = await axios.get(`${API_URL}/health`);
    console.log("Server Status:", res.data);
    return res.data;
  } catch (error) {
    console.error("Backend is down!", error);
    return null;
  }
};

// ============ DOCUMENT APIs ============

export interface Document {
  id: number;
  filename: string;
  page_count: number;
  file_size: number;
  content_text?: string;
  created_at: string;
}

// Upload a PDF document
export const uploadDocument = async (file: File): Promise<Document | null> => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    
    const res = await api.post("/documents/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};

// Get all documents
export const getDocuments = async (): Promise<Document[]> => {
  try {
    const res = await api.get("/documents/");
    return res.data;
  } catch (error) {
    console.error("Failed to fetch documents:", error);
    return [];
  }
};

// Get a single document
export const getDocument = async (id: number): Promise<Document | null> => {
  try {
    const res = await api.get(`/documents/${id}`);
    return res.data;
  } catch (error) {
    console.error("Failed to fetch document:", error);
    return null;
  }
};

// ============ AI APIs ============

export interface SummaryResponse {
  document_id: number;
  filename: string;
  summary: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
}

export interface QuizResponse {
  document_id: number;
  filename: string;
  num_questions: number;
  questions: QuizQuestion[];
}

export interface ChatResponse {
  document_id: number;
  question: string;
  answer: string;
}

// Generate summary from document
export const generateSummary = async (documentId: number): Promise<SummaryResponse | null> => {
  try {
    const res = await api.post(`/ai/summarize/${documentId}`);
    return res.data;
  } catch (error) {
    console.error("Failed to generate summary:", error);
    throw error;
  }
};

// Generate quiz from document
export const generateQuiz = async (documentId: number, numQuestions: number = 5): Promise<QuizResponse | null> => {
  try {
    const res = await api.post(`/ai/quiz/${documentId}`, { num_questions: numQuestions });
    return res.data;
  } catch (error) {
    console.error("Failed to generate quiz:", error);
    throw error;
  }
};

// Chat with document
export const chatWithDocument = async (documentId: number, question: string): Promise<ChatResponse | null> => {
  try {
    const res = await api.post(`/ai/chat/${documentId}`, { question });
    return res.data;
  } catch (error) {
    console.error("Failed to chat:", error);
    throw error;
  }
};

// Request interceptor for auth tokens
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
