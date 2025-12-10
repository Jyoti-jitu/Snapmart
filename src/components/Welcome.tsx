"use client";
import React from "react";

import { motion } from "motion/react";
import { Handbag } from "lucide-react";

type propType = {
  nextStep: (s: number) => void;
};

const Welcome = ({ nextStep }: propType) => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }} // slower fade in
      className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col"
    >
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0f172a] text-center p-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <Handbag className="w-14 h-14 text-emerald-500" />

          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            SnapMart
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-200 mt-4 text-lg md:text-xl max-w-lg"
        >
          Shop smarter. Save time. Enjoy a seamless experience.
        </motion.p>

        <motion.button
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.25 },
            },
          }}
          transition={{ duration: 0.9, ease: "easeOut" }} // slower
          className="mt-8 rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          onClick={() => nextStep(2)}
        >
          Start Shopping
        </motion.button>
      </div>
    </motion.main>
  );
};

export default Welcome;
