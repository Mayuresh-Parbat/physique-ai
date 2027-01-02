import { useState } from "react";

import {
  TrendingUp,
  Target,
  Flame,
  Trophy,
  Camera,
  Activity,
  Droplets,
  Brain,
  Scale,
  Calendar,
  Dumbbell,
} from "lucide-react";

export default function Progress() {
  const [stats] = useState({
    currentWeight: 74,
    goalWeight: 70,
    bodyFat: 18,
    muscleMass: 41,
    workoutStreak: 18,
    water: 3.1,
  });

  const weeklyWeight = [
    { week: "Week 1", weight: 78 },
    { week: "Week 2", weight: 77.5 },
    { week: "Week 3", weight: 76.8 },
    { week: "Week 4", weight: 76 },
    { week: "Week 5", weight: 75.2 },
    { week: "Week 6", weight: 74.5 },
    { week: "Week 7", weight: 74 },
  ];

  const achievements = [
    "🔥 18 Day Workout Streak",
    "💪 Completed 100 Workouts",
    "🏆 Lost 4 kg",
    "🥗 30 Days Healthy Diet",
  ];
  
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <section className="max-w-7xl mx-auto px-6 pt-32 pb-16">

        <div className="text-center">

          <p className="uppercase tracking-[8px] text-cyan-400 mb-4">
            Progress Dashboard
          </p>

          <h1 className="text-6xl font-black">
            Your Fitness Progress
          </h1>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Track every milestone with AI-powered analytics and detailed body
            transformation insights.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">

          <ProgressCard
            icon={<Scale className="text-cyan-400" />}
            title="Current Weight"
            value={`${stats.currentWeight} kg`}
          />

          <ProgressCard
            icon={<Target className="text-cyan-400" />}
            title="Goal Weight"
            value={`${stats.goalWeight} kg`}
          />

          <ProgressCard
            icon={<Flame className="text-cyan-400" />}
            title="Workout Streak"
            value={`${stats.workoutStreak} Days`}
          />
