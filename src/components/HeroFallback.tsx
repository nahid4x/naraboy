// CSS-only chrome orb. Used on mobile, low-end devices, reduced motion, or when WebGL is unavailable.
export default function HeroFallback() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute right-[-30%] top-[20%] h-[85vw] w-[85vw] rounded-full opacity-50 md:right-[-6%] md:top-1/2 md:h-[34rem] md:w-[34rem] md:-translate-y-1/2 md:opacity-90"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #f2f8ff 0%, #9fb4c8 16%, #3b4756 42%, #0b1016 72%)",
          boxShadow:
            "0 0 120px 10px rgba(34,211,238,0.16), inset -30px -40px 80px rgba(0,0,0,0.6)",
        }}
      />
      <div
        className="absolute right-[-42%] top-[28%] h-[100vw] w-[100vw] rounded-full border border-cyan/30 md:right-[-14%] md:top-1/2 md:h-[44rem] md:w-[44rem] md:-translate-y-1/2"
        style={{ transform: "rotateX(72deg) rotateZ(-12deg)" }}
      />
    </div>
  );
}
