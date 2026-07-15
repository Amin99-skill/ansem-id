export default function Background() {
  return (
    <>
      <div className="absolute inset-0 bg-black" />

      <div className="absolute left-20 top-20 h-80 w-80 rounded-full bg-green-500/20 blur-[150px]" />

      <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-[180px]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,black)]" />
    </>
  );
}