import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity, ArrowRight, BarChart3, BrainCircuit, Check, ChevronRight,
  Dumbbell, Flame, Footprints, Moon, Plus, ScanLine, Sparkles,
  Target, TrendingUp, Trophy, Utensils, Zap,
} from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";

const reveal = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };
const viewport = { once: true, amount: 0.15 };
const metrics = [
  ["Current weight", "76.0", "kg", "−1.2 kg this month", TrendingUp],
  ["Body fat", "18.0", "%", "On a steady decline", ScanLine],
  ["Today’s fuel", "2,350", "kcal", "300 kcal remaining", Flame],
  ["Physique score", "87", "/100", "+8 points this month", BrainCircuit],
];
const habits = [
  ["Hydration", "3.0 / 4.0 L", 75, "Add water", "from-sky-300 to-cyan-500"],
  ["Protein", "134 / 152 g", 88, "18 g to go", "from-cyan-300 to-blue-500"],
  ["Steps", "9,240 / 10k", 92, "760 remaining", "from-blue-400 to-indigo-500"],
  ["Sleep", "7.8 / 8 hrs", 98, "Excellent", "from-indigo-400 to-violet-500"],
];
const sessions = [
  ["01", "Barbell bench press", "4 sets · 6–8 reps", "Complete"],
  ["02", "Chest supported row", "3 sets · 8–10 reps", "Up next"],
  ["03", "Cable lateral raise", "3 sets · 12–15 reps", "Up next"],
];

function Panel({ children, className = "" }) {
  return <div className={`rounded-3xl border border-white/10 bg-slate-900/50 shadow-2xl shadow-black/15 backdrop-blur-sm ${className}`}>{children}</div>;
}

function SectionLabel({ children }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">{children}</p>;
}
