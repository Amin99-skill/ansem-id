export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center">
        <h1 className="text-7xl font-extrabold tracking-tight">
          Ansem<span className="text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]">ID</span>
        </h1>

        <p className="text-zinc-400 mt-4 text-lg">
          Find out how deep down the rabbit hole you are.
        </p>

        <div className="mt-10">
          <input
            type="text"
            placeholder="@username"
            className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 text-lg outline-none transition focus:border-emerald-400"
          />
        </div>

        <button className="mt-6 w-full rounded-xl bg-emerald-500 py-4 text-lg font-semibold shadow-[0_0_35px_rgba(16,185,129,0.5)] transition hover :scale-[1.02]hover:bg-emerald-400">
          Squad Deep 
        </button>

        <p className="mt-8 text-sm text-zinc-500">
          Powered by the ANSEM community.
        </p>
      </div>
    </main>
  );
}