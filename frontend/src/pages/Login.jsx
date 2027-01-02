import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AuthLayout from "../layouts/AuthLayout";

function Login() {
  return (
    <AuthLayout>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-2xl"
      >

        <div
          className="
          bg-slate-900/80
          backdrop-blur-xl
          border border-cyan-500/20
          rounded-[36px]
          p-12
          shadow-[0_0_60px_rgba(34,211,238,0.12)]
        "
        >

          <div className="mb-10">

            <h2 className="text-5xl font-black mb-4">
              Welcome Back
            </h2>

            <p className="text-slate-400 text-lg">
              Login to continue your AI fitness journey.
            </p>

          </div>

          <form className="space-y-6">

            <div>

              <label className="block mb-3 text-slate-300 font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="
                w-full
                bg-white/[0.03]
                border border-white/10
                rounded-3xl
                px-5
                py-5
                text-white
                outline-none
                focus:border-cyan-400
                focus:bg-white/[0.05]
                transition
                duration-300
              "
              />
              
            </div>

            <div>

              <label className="block mb-3 text-slate-300 font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                className="
                w-full
                bg-white/[0.03]
                border border-white/10
                rounded-3xl
                px-5
                py-5
                text-white
                outline-none
                focus:border-cyan-400
                focus:bg-white/[0.05]
                transition
                duration-300
              "
              />

            </div>
