"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Plus,
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Target,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

// Mock data
const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const tasks = [
  { id: "1", title: "Read Chapter 5: Thermodynamics", date: "2024-01-15", completed: true, priority: "high", subject: "Physics" },
  { id: "2", title: "Complete Practice Problems", date: "2024-01-15", completed: false, priority: "medium", subject: "Physics" },
  { id: "3", title: "Review Organic Chemistry Notes", date: "2024-01-16", completed: false, priority: "high", subject: "Chemistry" },
  { id: "4", title: "Take Quiz on Chapter 4", date: "2024-01-16", completed: false, priority: "low", subject: "Mathematics" },
  { id: "5", title: "Watch Lecture Video", date: "2024-01-17", completed: false, priority: "medium", subject: "Physics" },
];

const aiSuggestions = [
  { title: "Review weak areas in Thermodynamics", reason: "Based on your quiz results" },
  { title: "Start Chapter 6 preparation", reason: "Exam in 5 days" },
];

// Task Card Component
function TaskCard({ task, onToggle }: { task: typeof tasks[0]; onToggle: () => void }) {
  const priorityColors = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.01 }}
      className={cn(
        "p-4 rounded-xl border bg-card transition-all cursor-pointer",
        task.completed && "opacity-60"
      )}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <motion.button
          whileTap={{ scale: 0.8 }}
          className={cn(
            "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all",
            task.completed
              ? "bg-green-500 border-green-500"
              : "border-muted-foreground/30 hover:border-primary"
          )}
        >
          <AnimatePresence>
            {task.completed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Check className="w-3.5 h-3.5 text-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
        <div className="flex-1">
          <p className={cn("font-medium text-sm", task.completed && "line-through text-muted-foreground")}>
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className="text-xs">
              {task.subject}
            </Badge>
            <div className={cn("w-2 h-2 rounded-full", priorityColors[task.priority as keyof typeof priorityColors])} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Kanban Column
function KanbanColumn({ title, icon: Icon, tasks, color, onToggleTask }: any) {
  return (
    <div className="flex-1 min-w-[280px]">
      <div className={cn("flex items-center gap-2 mb-4 p-3 rounded-xl", color)}>
        <Icon className="w-5 h-5" />
        <span className="font-semibold">{title}</span>
        <Badge variant="secondary" className="ml-auto">{tasks.length}</Badge>
      </div>
      <div className="space-y-3">
        <AnimatePresence>
          {tasks.map((task: any) => (
            <TaskCard key={task.id} task={task} onToggle={() => onToggleTask(task.id)} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function PlannerPage() {
  const [viewMode, setViewMode] = useState<"kanban" | "calendar">("kanban");
  const [taskList, setTaskList] = useState(tasks);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  // Initialize dates on client-side only to avoid hydration mismatch
  useEffect(() => {
    setSelectedDate(new Date());
    setCurrentDate(new Date());
  }, []);

  const toggleTask = (id: string) => {
    setTaskList((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const todoTasks = taskList.filter((t) => !t.completed);
  const completedTasks = taskList.filter((t) => t.completed);
  const completionRate = Math.round((completedTasks.length / taskList.length) * 100);

  // Generate calendar days
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            Study Planner
          </h1>
          <p className="text-muted-foreground">Organize your study schedule</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === "kanban" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("kanban")}
            >
              Kanban
            </Button>
            <Button
              variant={viewMode === "calendar" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("calendar")}
            >
              Calendar
            </Button>
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{taskList.length}</p>
                <p className="text-xs text-muted-foreground">Total Tasks</p>
              </div>
              <Target className="w-8 h-8 text-primary/20" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-green-500">{completedTasks.length}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
              <Check className="w-8 h-8 text-green-500/20" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-orange-500">{todoTasks.length}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500/20" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">{completionRate}%</span>
              </div>
              <Progress value={completionRate} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Suggestions */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            AI Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {aiSuggestions.map((suggestion, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border text-sm hover:border-primary transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>{suggestion.title}</span>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      {viewMode === "kanban" ? (
        <div className="flex gap-6 overflow-x-auto pb-4">
          <KanbanColumn
            title="To Do"
            icon={Clock}
            tasks={todoTasks}
            color="bg-orange-500/10"
            onToggleTask={toggleTask}
          />
          <KanbanColumn
            title="Completed"
            icon={Check}
            tasks={completedTasks}
            color="bg-green-500/10"
            onToggleTask={toggleTask}
          />
        </div>
      ) : selectedDate && currentDate ? (
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="icon" onClick={() => {
                const newDate = new Date(selectedDate);
                newDate.setMonth(newDate.getMonth() - 1);
                setSelectedDate(newDate);
              }}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <CardTitle>
                {selectedDate.toLocaleString("default", { month: "long", year: "numeric" })}
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={() => {
                const newDate = new Date(selectedDate);
                newDate.setMonth(newDate.getMonth() + 1);
                setSelectedDate(newDate);
              }}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {weekDays.map((day) => (
                <div key={day} className="text-xs font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(selectedDate).map((day, i) => (
                <motion.div
                  key={i}
                  whileHover={day ? { scale: 1.1 } : {}}
                  className={cn(
                    "aspect-square flex items-center justify-center rounded-lg text-sm cursor-pointer transition-colors",
                    day && "hover:bg-muted",
                    day === currentDate.getDate() && selectedDate.getMonth() === currentDate.getMonth() && "bg-primary text-primary-foreground",
                    !day && "invisible"
                  )}
                >
                  {day}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
