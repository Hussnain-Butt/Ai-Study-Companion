"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, 
  Sparkles, 
  BookOpen, 
  Brain, 
  Zap, 
  Shield, 
  Upload,
  Play,
  CheckCircle,
  Star,
  ArrowRight,
  Clock,
  Target,
  Trophy,
  Users,
  ChevronRight,
  Quote,
  MessageSquare,
  Layers,
  BarChart3,
  Award,
  Headphones,
  Globe,
  Heart,
  Rocket,
  GraduationCap,
  Volume2,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

// Universities for social proof
const universities = [
  "Harvard", "Stanford", "MIT", "Oxford", "Cambridge", "Yale", "Princeton", "Berkeley"
];

// Main Features
const mainFeatures = [
  {
    icon: Brain,
    title: "AI-Powered Summaries",
    description: "Get instant, structured summaries with key concepts, definitions, and important points extracted automatically.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Target,
    title: "Smart Quizzes",
    description: "AI generates personalized quizzes based on your study material. Track progress and identify weak areas.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Clock,
    title: "Study Planner",
    description: "AI creates a customized study schedule based on your exam dates and learning pace.",
    color: "from-orange-500 to-amber-500",
  },
];

// Additional Features
const additionalFeatures = [
  { icon: Layers, title: "Flashcards", description: "Auto-generated flashcards from your study material" },
  { icon: Headphones, title: "Audio Summaries", description: "Listen to your notes while on the go" },
  { icon: MessageSquare, title: "AI Chat", description: "Ask questions and get instant explanations" },
  { icon: BarChart3, title: "Progress Tracking", description: "Monitor your learning journey with analytics" },
  { icon: Award, title: "Achievements", description: "Earn badges and stay motivated" },
  { icon: Globe, title: "Multi-language", description: "Support for 20+ languages" },
];

// How it works steps
const steps = [
  {
    step: "01",
    title: "Upload Your PDF",
    description: "Drag & drop any study material, textbook, lecture notes, or research papers.",
    icon: Upload,
  },
  {
    step: "02",
    title: "AI Processes Content",
    description: "Our advanced AI reads, understands, and extracts key information in seconds.",
    icon: Brain,
  },
  {
    step: "03",
    title: "Start Learning",
    description: "Get summaries, quizzes, flashcards, and a personalized study plan instantly.",
    icon: Sparkles,
  },
];

// Testimonials
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Medical Student, Harvard",
    avatar: "S",
    content: "StudyAI helped me score 95% on my anatomy exam. The AI summaries are incredibly accurate and saved me hours of studying!",
    rating: 5,
  },
  {
    name: "Rahul Sharma",
    role: "Engineering Student, MIT",
    avatar: "R",
    content: "The quiz feature is amazing. It finds exactly what I need to focus on before exams. My grades improved by 2 letters!",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Law Student, Yale",
    avatar: "E",
    content: "I've tried many study apps, but StudyAI is by far the most intelligent. The AI chat feature is like having a personal tutor.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "PhD Candidate, Stanford",
    avatar: "J",
    content: "For my dissertation research, StudyAI helped me process hundreds of papers quickly. Absolute game changer!",
    rating: 5,
  },
];

// Stats
const stats = [
  { value: "10,000+", label: "Active Students", icon: Users },
  { value: "50,000+", label: "PDFs Processed", icon: FileText },
  { value: "1M+", label: "Quizzes Taken", icon: Target },
  { value: "4.9/5", label: "User Rating", icon: Star },
];

// Pricing
const pricing = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: ["3 PDFs per month", "Basic summaries", "10 quizzes/month", "Email support"],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For serious students",
    features: ["Unlimited PDFs", "Advanced AI summaries", "Unlimited quizzes", "Study planner", "Flashcards & Audio", "Priority support", "No ads"],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Team",
    price: "$29",
    period: "/month",
    description: "For study groups",
    features: ["Everything in Pro", "5 team members", "Shared documents", "Collaborative notes", "Admin dashboard", "Dedicated support"],
    cta: "Contact Sales",
    popular: false,
  },
];

// FAQs
const faqs = [
  {
    q: "How does the AI summarization work?",
    a: "Our AI uses advanced natural language processing to read your PDF, identify key concepts, and create structured summaries with headings, bullet points, and definitions."
  },
  {
    q: "What file formats are supported?",
    a: "Currently we support PDF files. We're working on adding support for Word documents, PowerPoint presentations, and more."
  },
  {
    q: "Is my data secure?",
    a: "Absolutely! We use end-to-end encryption and never share your documents with third parties. Your data is stored securely on encrypted servers."
  },
  {
    q: "Can I use StudyAI on mobile?",
    a: "Yes! StudyAI is fully responsive and works great on mobile browsers. Native iOS and Android apps are coming soon."
  },
];

// Interactive Upload Demo Component
function InteractiveDemo() {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleDemoClick = () => {
    if (showResult) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowResult(true);
    }, 2000);
  };

  return (
    <div className="relative">
      {/* Upload Box */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        onClick={handleDemoClick}
        onMouseEnter={() => setIsDragging(true)}
        onMouseLeave={() => setIsDragging(false)}
        className={`relative w-80 h-52 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur shadow-2xl ${
          isDragging ? "border-indigo-500 bg-indigo-950/50" : "border-slate-700"
        }`}
      >
        {isProcessing ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-3 border-indigo-500 border-t-transparent rounded-full mx-auto mb-3"
            />
            <motion.p
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-indigo-400 font-medium"
            >
              AI is analyzing your PDF...
            </motion.p>
          </motion.div>
        ) : showResult ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-600 flex items-center justify-center mb-4 mx-auto shadow-lg shadow-emerald-500/30">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <p className="font-semibold text-emerald-400">Analysis Complete!</p>
            <p className="text-sm text-slate-500 mt-1">Summary ready to view</p>
          </motion.div>
        ) : (
          <>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/30">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <p className="font-semibold text-slate-200">Drop your PDF here</p>
            <p className="text-sm text-slate-500">Click to try the demo</p>
          </>
        )}
      </motion.div>

      {/* Result Popup */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className="absolute -right-4 top-0 translate-x-full w-72 bg-slate-900/95 backdrop-blur rounded-2xl shadow-2xl border border-slate-700 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="font-semibold text-white">AI Generated</span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <FileText className="w-4 h-4 text-indigo-400 mt-0.5" />
              <div>
                <p className="font-medium text-white">Summary</p>
                <p className="text-slate-400 text-xs">5 key points extracted</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <Target className="w-4 h-4 text-emerald-400 mt-0.5" />
              <div>
                <p className="font-medium text-white">Quiz Ready</p>
                <p className="text-slate-400 text-xs">10 questions generated</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <Layers className="w-4 h-4 text-purple-400 mt-0.5" />
              <div>
                <p className="font-medium text-white">Flashcards</p>
                <p className="text-slate-400 text-xs">15 cards created</p>
              </div>
            </div>
          </div>
          <Button size="sm" className="w-full mt-4">
            View Results
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}

// Feature Card Component
function FeatureCard({ feature, index }: { feature: typeof mainFeatures[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur hover:border-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
        <feature.icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-bold text-xl text-white mb-3">{feature.title}</h3>
      <p className="text-slate-400 leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

// Step Card Component
function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="flex items-center gap-6"
    >
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-500/30">
          {step.step}
        </div>
        {index < steps.length - 1 && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-indigo-500 to-transparent" />
        )}
      </div>
      <div className="flex-1 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors">
        <div className="flex items-center gap-3 mb-2">
          <step.icon className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-lg text-white">{step.title}</h3>
        </div>
        <p className="text-slate-400">{step.description}</p>
      </div>
    </motion.div>
  );
}

// Testimonial Card
function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors"
    >
      <div className="flex items-center gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      <Quote className="w-8 h-8 text-indigo-500/30 mb-2" />
      <p className="text-slate-300 mb-4 leading-relaxed">"{testimonial.content}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-slate-500">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

// FAQ Item
function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="border border-slate-800 rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between text-left bg-slate-900/50 hover:bg-slate-800/50 transition-colors"
      >
        <span className="font-semibold text-white">{faq.q}</span>
        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? "rotate-90" : ""}`} />
      </button>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="p-5 pt-0 text-slate-400"
        >
          {faq.a}
        </motion.div>
      )}
    </motion.div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">StudyAI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-400 hover:text-white font-medium transition-colors">Features</a>
            <a href="#how-it-works" className="text-slate-400 hover:text-white font-medium transition-colors">How it Works</a>
            <a href="#testimonials" className="text-slate-400 hover:text-white font-medium transition-colors">Reviews</a>
            <a href="#pricing" className="text-slate-400 hover:text-white font-medium transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="/register">
              <Button className="shadow-lg shadow-indigo-500/30">
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden relative">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-indigo-900/50 text-indigo-300 border border-indigo-700 hover:bg-indigo-900/50">
                ✨ #1 AI Study Tool for Students
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                Stop Reading,<br />
                Start <span className="gradient-text">Understanding.</span>
              </h1>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                Upload any PDF. Let AI create <span className="text-indigo-400 font-semibold">Summaries</span>, <span className="text-emerald-400 font-semibold">Quizzes</span>, and a <span className="text-purple-400 font-semibold">Study Plan</span> for you in seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/register">
                  <Button size="xl" variant="glow" className="w-full sm:w-auto">
                    <Rocket className="w-5 h-5 mr-2" />
                    Get Started for Free
                  </Button>
                </Link>
                <Button size="xl" variant="outline" className="w-full sm:w-auto">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span>Free forever plan</span>
                </div>
              </div>
            </motion.div>

            {/* Right - Interactive Demo */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <InteractiveDemo />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof - Universities */}
      <section className="py-12 bg-slate-900/50 border-y border-slate-800">
        <div className="container mx-auto px-6">
          <p className="text-center text-slate-500 mb-8">Trusted by students from top universities worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {universities.map((uni) => (
              <span key={uni} className="text-lg font-semibold text-slate-600 hover:text-slate-400 transition-colors">
                {uni}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900/50 via-purple-900/50 to-indigo-900/50 border-y border-indigo-800/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-indigo-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section id="features" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-indigo-900/50 text-indigo-300 border border-indigo-700">Features</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Everything you need to<br /><span className="gradient-text">ace your exams</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Our AI understands your study material and creates personalized learning experiences.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {mainFeatures.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-16 px-6 bg-slate-900/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl font-bold text-white mb-2">And so much more...</h3>
            <p className="text-slate-400">Packed with features to supercharge your learning</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="font-medium text-white">{feature.title}</p>
                  <p className="text-sm text-slate-500">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-indigo-900/50 text-indigo-300 border border-indigo-700">How it Works</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">
              Simple as 1, 2, 3
            </h2>
            <p className="text-xl text-slate-400">
              Start learning smarter in under 2 minutes.
            </p>
          </motion.div>
          <div className="space-y-8">
            {steps.map((step, i) => (
              <StepCard key={step.step} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-slate-900/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-indigo-900/50 text-indigo-300 border border-indigo-700">Testimonials</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">
              Loved by <span className="gradient-text">10,000+</span> students
            </h2>
            <p className="text-xl text-slate-400">See what our users have to say</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-indigo-900/50 text-indigo-300 border border-indigo-700">Pricing</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-slate-400">
              Start free. Upgrade when you need more power.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-3xl bg-slate-900 border-2 ${
                  plan.popular ? "border-indigo-500 shadow-xl shadow-indigo-500/20 scale-105" : "border-slate-800"
                }`}
              >
                {plan.popular && (
                  <Badge className="mb-4 bg-indigo-600 text-white border-0">Most Popular</Badge>
                )}
                <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                <p className="text-slate-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-500">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full" 
                  size="lg"
                  variant={plan.popular ? "glow" : "outline"}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-indigo-900/50 text-indigo-300 border border-indigo-700">FAQ</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">
              Frequently asked questions
            </h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GraduationCap className="w-16 h-16 text-white/20 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to transform your study sessions?
            </h2>
            <p className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto">
              Join thousands of students who are already studying smarter with AI. Start for free today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="xl" variant="glow">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Started Free
                </Button>
              </Link>
              <Link href="/login">
                <Button size="xl" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  Sign In
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-slate-950 border-t border-slate-800">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white">StudyAI</span>
              </div>
              <p className="text-slate-400 text-sm">
                The AI-powered study companion that helps you learn smarter, not harder.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">© 2024 StudyAI. All rights reserved.</p>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>for students worldwide</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
