"use client";

import { motion } from "framer-motion";

interface ResultCardProps {
  score: number;
}

export default function ResultCard({ score }: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-xl rounded-3xl border border-green-500/20 bg-zinc-900/70 p-8 text-center"
    >
      <h2 className="text-green-400 text-lg font-bold">
        ANSEM SCORE
      </h2>

      <h1 className="mt-6 text-7xl font-black">
        {score}
      </h1>

      <div className="mt-5 inline-block rounded-full bg-green-500/20 px-5 py-2 text-green-300">
        👑 MAXIMALIST
      </div>

      <button className="mt-10 w-full rounded-2xl bg-green-500 py-4 font-bold">
        Share on X
      </button>
    </motion.div>
  );
}