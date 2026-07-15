"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-center"
    >
      <h1 className="text-7xl md:text-8xl font-black tracking-tight">
        Ansem
        <span className="text-green-400 drop-shadow-[0_0_25px_rgba(34,197,94,0.8)]">
          ID
        </span>
      </h1>

      <p className="mt-5 text-xl text-zinc-400">
        Squad Deep<span className="text-green-400"> $ANSEM</span> .
      </p>
    </motion.div>
  );
}