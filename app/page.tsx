"use client";

import { useState } from "react";
import Background from "@/components/Background";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import LoadingScreen from "@/components/LoadingScreen";
import ResultCard from "@/components/ResultCard";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleSearch = () => {
    setLoading(true);

    setTimeout(() => {
      setScore(Math.floor(Math.random() * 41) + 60);
      setLoading(false);
      setShowResult(true);
    }, 3000);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white px-6">
      <Background />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        {!loading && !showResult && (
          <>
            <Hero />
            <SearchBar onSearch={handleSearch} />
          </>
        )}

        {loading && <LoadingScreen />}

        {showResult && <ResultCard score={score} />}
      </div>
    </main>
  );
}