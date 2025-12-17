export default function DarkVeil() {
  return (
    <div className="absolute inset-0 -z-10 bg-black overflow-hidden">
      {/* Noise Layer */}
      <div className="absolute inset-0 opacity-25 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* Soft Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60"></div>

      {/* Light streaks */}
      <div className="absolute inset-0">
        <div className="absolute left-1/3 top-0 w-1/2 h-full bg-gradient-to-b from-transparent via-[#ff6a00]/20 to-transparent blur-3xl rotate-12"></div>
      </div>
    </div>
  );
}
