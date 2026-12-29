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

function Dashboard() {
  return <DashboardLayout>
    <div className="pb-12">
      <motion.header className="flex flex-col gap-6 border-b border-white/8 pb-9 xl:flex-row xl:items-end xl:justify-between" initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.5 }}>
        <div>
          <div className="flex items-center gap-2"><Sparkles size={15} className="text-cyan-300" /><SectionLabel>Friday, August 28</SectionLabel></div>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Good morning, Mayuresh.</h1>
          <p className="mt-2 text-slate-400">Your consistency is building something real. Here’s today’s focus.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row"><Link to="/diet-plan" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-400/5"><Utensils size={16} className="text-cyan-300" />Plan meals</Link><Link to="/workout-tracker" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/40 transition hover:-translate-y-0.5"><Dumbbell size={16} />Start workout</Link></div>
      </motion.header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value, unit, note, Icon], index) => <motion.div key={label} initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.07 * index }}><Panel className="group h-full p-5 transition hover:-translate-y-1 hover:border-cyan-300/25"><div className="flex items-start justify-between"><p className="text-sm text-slate-400">{label}</p><span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300 transition group-hover:bg-cyan-400/15"><Icon size={18} /></span></div><p className="mt-6 text-3xl font-semibold tracking-tight">{value}<span className="ml-1 text-base font-medium text-slate-500">{unit}</span></p><div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-300"><TrendingUp size={13} />{note}</div></Panel></motion.div>)}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.5fr_0.9fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={reveal}><Panel className="overflow-hidden p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-4"><div><SectionLabel>Today’s training</SectionLabel><h2 className="mt-2 text-2xl font-semibold tracking-tight">Upper body strength</h2><p className="mt-1 text-sm text-slate-400">A focused 75-minute session, tuned to your recovery.</p></div><span className="rounded-full border border-cyan-300/15 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200">75 min · Gym</span></div><div className="mt-7 space-y-2">{sessions.map(([number, name, details, status], index) => <div key={number} className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:bg-white/[0.045]"><span className="text-sm font-medium text-cyan-300">{number}</span><div className="min-w-0 flex-1"><p className="font-medium capitalize">{name}</p><p className="mt-0.5 text-sm text-slate-400">{details}</p></div>{index === 0 ? <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300"><Check size={14} />{status}</span> : <span className="text-xs text-slate-500">{status}</span>}</div>)}</div><div className="mt-6 flex flex-col gap-3 sm:flex-row"><Link to="/workout-tracker" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-50">Continue workout <ArrowRight size={16} /></Link><Link to="/workout-plan" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3.5 text-sm font-medium text-slate-200 transition hover:border-cyan-300/30">View full plan <ChevronRight size={16} /></Link></div></Panel></motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={reveal} transition={{ delay: 0.1 }}><Panel className="relative h-full overflow-hidden border-cyan-400/15 bg-gradient-to-br from-cyan-400/[0.11] via-slate-900/70 to-blue-950/40 p-6 sm:p-7"><div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" /><div className="relative"><div className="flex items-center justify-between"><div><SectionLabel>Readiness</SectionLabel><h2 className="mt-2 text-xl font-semibold">Ready to push forward</h2></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300"><Zap size={20} /></div></div><div className="mt-8 flex items-center gap-5"><div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-[7px] border-cyan-300/70 bg-[#06101d] shadow-[0_0_40px_rgba(34,211,238,.15)]"><div className="text-center"><p className="text-3xl font-semibold">86</p><p className="text-[10px] uppercase tracking-wider text-slate-400">score</p></div></div><p className="max-w-[190px] text-sm leading-6 text-slate-300">Good sleep and manageable load give you the green light for today’s session.</p></div><div className="mt-8 space-y-3 border-t border-white/10 pt-5">{[["Sleep", "7.8 hrs", "Excellent"], ["Training load", "Moderate", "Balanced"], ["Current streak", "18 days", "Best yet"]].map(([label, value, status]) => <div key={label} className="flex items-center justify-between"><div><p className="text-sm text-slate-300">{label}</p><p className="mt-0.5 text-xs text-slate-500">{value}</p></div><span className="text-xs font-medium text-emerald-300">{status}</span></div>)}</div></div></Panel></motion.div>
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.18fr_0.82fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={reveal}><Panel className="p-5 sm:p-7"><div className="flex items-start justify-between"><div><SectionLabel>Consistency</SectionLabel><h2 className="mt-2 text-xl font-semibold">This week’s rhythm</h2><p className="mt-1 text-sm text-slate-400">You’re ahead of your usual pace.</p></div><span className="rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300"><BarChart3 size={19} /></span></div><div className="mt-9 flex h-44 items-end gap-2 sm:gap-4">{[48, 62, 54, 77, 69, 88, 93].map((height, i) => <div key={i} className="flex flex-1 flex-col items-center gap-3"><div className="relative flex h-36 w-full items-end rounded-t-lg bg-slate-800/60"><motion.div className={`w-full rounded-t-lg ${i === 6 ? "bg-gradient-to-t from-cyan-500 to-cyan-200" : "bg-gradient-to-t from-slate-600 to-slate-500"}`} initial={{ height: 0 }} whileInView={{ height: `${height}%` }} viewport={viewport} transition={{ duration: .55, delay: i * .06 }} /></div><span className={`text-xs ${i === 6 ? "text-cyan-200" : "text-slate-500"}`}>{["M", "T", "W", "T", "F", "S", "S"][i]}</span></div>)}</div><div className="mt-6 grid grid-cols-3 gap-3">{[["81%", "average score"], ["4/5", "workouts"], ["91%", "consistency"]].map(([value, label]) => <div key={label} className="rounded-2xl bg-white/[0.035] p-3.5"><p className="text-lg font-semibold">{value}</p><p className="mt-0.5 text-xs text-slate-500">{label}</p></div>)}</div></Panel></motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={reveal} transition={{ delay: .1 }}><Panel className="h-full p-5 sm:p-7"><div className="flex items-center justify-between"><div><SectionLabel>AI coach</SectionLabel><h2 className="mt-2 text-xl font-semibold">A simple focus today</h2></div><BrainCircuit className="text-cyan-300" size={23} /></div><p className="mt-5 leading-7 text-slate-300">You’re recovering well and your training is trending up. Finish your protein target after training to support the adaptation you’ve earned.</p><div className="mt-6 rounded-2xl border border-cyan-300/10 bg-cyan-400/[0.06] p-4"><p className="text-sm font-medium text-cyan-100">Recommended next action</p><p className="mt-1 text-sm leading-6 text-slate-400">Add a protein-rich meal with 18g+ protein before 8:00 PM.</p></div><Link to="/diet-plan" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-cyan-100">Open nutrition plan <ArrowRight size={16} /></Link></Panel></motion.div>
      </section>

      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{habits.map(([label, value, progress, action, gradient], index) => <motion.div key={label} initial="hidden" whileInView="visible" viewport={viewport} variants={reveal} transition={{ delay: index * .07 }}><Panel className="p-5"><div className="flex items-center justify-between"><p className="text-sm text-slate-400">{label}</p><Plus size={17} className="text-cyan-300" /></div><p className="mt-4 text-lg font-semibold">{value}</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-800"><motion.div className={`h-full rounded-full bg-gradient-to-r ${gradient}`} initial={{ width: 0 }} whileInView={{ width: `${progress}%` }} viewport={viewport} transition={{ duration: .7, delay: index * .1 }} /></div><div className="mt-3 flex items-center justify-between"><span className="text-xs text-slate-500">{progress}% complete</span><span className="text-xs font-medium text-cyan-200">{action}</span></div></Panel></motion.div>)}</section>

      <section className="mt-5 grid gap-5 xl:grid-cols-2"><Panel className="p-6 sm:p-7"><div className="flex items-center justify-between"><div><SectionLabel>Latest activity</SectionLabel><h2 className="mt-2 text-xl font-semibold">The work is adding up</h2></div><Activity size={20} className="text-cyan-300" /></div><div className="mt-7 space-y-5">{[["Workout completed", "Upper body strength · 2 hours ago", Dumbbell], ["Nutrition target updated", "Protein goal adjusted for training day", Utensils], ["New personal momentum", "9,240 steps before lunch", Footprints]].map(([title, subtitle, Icon]) => <div key={title} className="flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-cyan-400/10 text-cyan-300"><Icon size={17} /></span><div className="min-w-0 flex-1"><p className="text-sm font-medium">{title}</p><p className="mt-0.5 truncate text-xs text-slate-500">{subtitle}</p></div><ChevronRight size={17} className="text-slate-600" /></div>)}</div></Panel><Panel className="relative overflow-hidden border-cyan-300/15 bg-gradient-to-br from-slate-900 to-cyan-950/30 p-6 sm:p-7"><div className="absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" /><div className="relative flex h-full flex-col justify-between"><div className="flex items-start justify-between"><div><SectionLabel>Latest achievement</SectionLabel><h2 className="mt-2 text-2xl font-semibold">Consistency master</h2><p className="mt-2 max-w-md leading-7 text-slate-400">You’ve maintained an 18-day fitness streak. Keep showing up—momentum compounds.</p></div><span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-300/10 text-amber-300"><Trophy size={23} /></span></div><div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs uppercase tracking-[0.15em] text-slate-500">XP earned</p><p className="mt-1 text-3xl font-semibold text-emerald-300">+250 XP</p></div><Link to="/challenges" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200">View challenges <ArrowRight size={16} /></Link></div></div></Panel></section>

      <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row"><span>PhysiqueAI · Your fitness command center</span><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-400" />All systems ready</span></footer>
    </div>
  </DashboardLayout>;
}

export default Dashboard;

