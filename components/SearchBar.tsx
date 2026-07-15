"use client";

import { motion } from "framer-motion";

interface SearchBarProps {
  onSearch: () => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="mt-10 w-full max-w-xl"
    >
      <input
        placeholder="@username"
        className="w-full rounded-2xl border border-zinc-700 bg-zinc-900/70 px-6 py-5 text-lg outline-none focus:border-green-400"
      />

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onSearch}
        className="mt-5 w-full rounded-2xl bg-green-500 py-5 text-lg font-bold"
      >
        Analyze
      </motion.button>
    </motion.div>
  );
}