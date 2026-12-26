import { Link } from "react-router-dom";
import {
  Dumbbell,
  ArrowUpRight,
  Mail,
} from "lucide-react";

export default function Footer() {
  const productLinks = [
    { name: "Body Analysis", path: "/body-analysis" },
    { name: "Workout Plan", path: "/workout-plan" },
    { name: "Diet Plan", path: "/diet-plan" },
    { name: "Progress", path: "/progress" },
  ];

  const platformLinks = [
    { name: "Workout Tracker", path: "/workout-tracker" },
    { name: "Challenges", path: "/challenges" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  return (
    <footer className="bg-[#030712] text-white border-t border-white/10">

      {/* MAIN FOOTER */}

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">

        <div className="grid lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-14 lg:gap-20">
