"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Star,
  Flame,
  Target,
  BookOpen,
  Brain,
  Zap,
  Award,
  Crown,
  Lock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const achievements = [
  {
    id: "1",
    title: "First Steps",
    description: "Upload your first document",
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
    unlocked: true,
    date: "Jan 10, 2024",
    xp: 50,
  },
  {
    id: "2",
    title: "Quiz Master",
    description: "Score 100% on any quiz",
    icon: Target,
    color: "from-green-500 to-emerald-500",
    unlocked: true,
    date: "Jan 12, 2024",
    xp: 100,
  },
  {
    id: "3",
    title: "Streak Champion",
    description: "Maintain a 7-day study streak",
    icon: Flame,
    color: "from-orange-500 to-red-500",
    unlocked: true,
    date: "Jan 15, 2024",
    xp: 150,
  },
  {
    id: "4",
    title: "Knowledge Seeker",
    description: "Read 10 documents completely",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    unlocked: false,
    progress: 70,
    xp: 200,
  },
  {
    id: "5",
    title: "Speed Learner",
    description: "Complete a quiz in under 2 minutes",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    unlocked: false,
    progress: 0,
    xp: 100,
  },
  {
    id: "6",
    title: "Legendary Scholar",
    description: "Earn 1000 total XP",
    icon: Crown,
    color: "from-amber-500 to-yellow-500",
    unlocked: false,
    progress: 45,
    xp: 500,
  },
];

const stats = {
  totalXP: 450,
  level: 5,
  nextLevelXP: 1000,
  currentLevelXP: 450,
  unlockedCount: 3,
  totalCount: 6,
};

function AchievementCard({ achievement }: { achievement: typeof achievements[0] }) {
  const Icon = achievement.icon;

  return (
    <motion.div
      whileHover={{ scale: achievement.unlocked ? 1.02 : 1 }}
      className={cn(
        "relative p-6 rounded-2xl border transition-all",
        achievement.unlocked
          ? "bg-card hover:shadow-lg"
          : "bg-muted/30 opacity-60"
      )}
    >
      {!achievement.unlocked && (
        <div className="absolute top-3 right-3">
          <Lock className="w-4 h-4 text-muted-foreground" />
        </div>
      )}

      <div className="flex items-start gap-4">
        <div
          className={cn(
            "w-14 h-14 rounded-xl flex items-center justify-center",
            achievement.unlocked
              ? `bg-gradient-to-br ${achievement.color}`
              : "bg-muted"
          )}
        >
          <Icon className={cn("w-7 h-7", achievement.unlocked ? "text-white" : "text-muted-foreground")} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold mb-1">{achievement.title}</h3>
          <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>

          {achievement.unlocked ? (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                +{achievement.xp} XP
              </Badge>
              <span className="text-xs text-muted-foreground">{achievement.date}</span>
            </div>
          ) : achievement.progress !== undefined && achievement.progress > 0 ? (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Progress</span>
                <span>{achievement.progress}%</span>
              </div>
              <Progress value={achievement.progress} className="h-1.5" />
            </div>
          ) : (
            <Badge variant="outline" className="text-xs">
              Locked
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function AchievementsPage() {
  const levelProgress = (stats.currentLevelXP / stats.nextLevelXP) * 100;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="w-6 h-6 text-primary" />
          Achievements
        </h1>
        <p className="text-muted-foreground">Track your learning milestones</p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Star className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold">{stats.totalXP}</p>
                <p className="text-sm text-muted-foreground">Total XP</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Award className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold">Level {stats.level}</p>
                <p className="text-sm text-muted-foreground">Current Level</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Medal className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold">{stats.unlockedCount}/{stats.totalCount}</p>
                <p className="text-sm text-muted-foreground">Unlocked</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Flame className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold">5 Days</p>
                <p className="text-sm text-muted-foreground">Current Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Level Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl">
              {stats.level}
            </div>
            <div className="flex-1">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Level {stats.level}</span>
                <span className="text-sm text-muted-foreground">
                  {stats.currentLevelXP} / {stats.nextLevelXP} XP
                </span>
              </div>
              <Progress value={levelProgress} className="h-3" />
            </div>
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold text-xl">
              {stats.level + 1}
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Earn {stats.nextLevelXP - stats.currentLevelXP} more XP to reach Level {stats.level + 1}
          </p>
        </CardContent>
      </Card>

      {/* Achievements Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">All Achievements</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <AchievementCard achievement={achievement} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
