const BilingualStrip = () => (
  <div
    className="w-full py-6 flex items-center justify-center gap-10 px-6 relative overflow-hidden"
    style={{
      background: 'linear-gradient(90deg, hsl(216 72% 4%), hsl(222 38% 10%), hsl(216 72% 4%))',
      borderTop: '1px solid hsl(43 52% 54% / 0.2)',
      borderBottom: '1px solid hsl(43 52% 54% / 0.2)',
    }}
  >
    {/* subtle gold shimmer line */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 60% 100% at 50% 50%, hsl(43 52% 54% / 0.06), transparent)',
      }}
    />

    {/* Tamil text — bold & large */}
    <span
      className="font-bold text-2xl md:text-3xl tracking-wide drop-shadow-[0_0_12px_hsl(43,52%,54%,0.5)] relative z-10"
      style={{
        color: 'hsl(43 52% 64%)',
        fontFamily: '"Noto Sans Tamil", "Latha", sans-serif',
        textShadow: '0 0 20px hsl(43 52% 54% / 0.6), 0 2px 4px rgba(0,0,0,0.5)',
        letterSpacing: '0.04em',
      }}
    >
      &#2984;&#3008;&#2980;&#3007; &#2990;&#2975;&#3021;&#2975;&#3009;&#2990;&#3015; &#2958;&#2969;&#3021;&#2965;&#2995;&#3021; &#2965;&#3009;&#2993;&#3007;&#2965;&#3021;&#2965;&#3019;&#2995;&#3021;
    </span>

    {/* Divider */}
    <span className="w-[2px] h-8 rounded-full shrink-0 relative z-10" style={{ backgroundColor: 'hsl(43 52% 54% / 0.5)' }} />

    {/* English text — elegant italic */}
    <span
      className="font-accent italic text-xl md:text-2xl tracking-wider relative z-10"
      style={{
        color: 'hsl(43 52% 64%)',
        textShadow: '0 0 16px hsl(43 52% 54% / 0.4)',
      }}
    >
      Justice is Our Only Objective
    </span>
  </div>
);

export default BilingualStrip;
