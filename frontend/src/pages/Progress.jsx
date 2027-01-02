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
