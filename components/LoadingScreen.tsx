"use client";

import { motion } from "framer-motion";

const steps = [
  "Connecting to X...",
  "Reading timeline...",
  'Searching for "$ANSEM"...',
  "Calculating score...",
];

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-xl rounded-3xl border border-green-500/20 bg-zinc-900/70 p-8"
    >
      <h2 className="mb-8 text-center text-2xl font-bold text-green-400">
        Analyzing...
      </h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.6 }}
          >
            <p className="mb-2">{step}</p>

            <div className="h-3 rounded-full bg-zinc-800 overflow-hidden">
              <motion.div
                className="h-full bg-green-400"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.6,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}