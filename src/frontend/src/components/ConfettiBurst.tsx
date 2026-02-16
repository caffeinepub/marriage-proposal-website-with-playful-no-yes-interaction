export default function ConfettiBurst() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {/* Floating hearts */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-float-up"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          <span className="text-4xl opacity-80">
            {['❤️', '💕', '💖', '💗', '💝', '💞'][Math.floor(Math.random() * 6)]}
          </span>
        </div>
      ))}
      
      {/* Sparkles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`sparkle-${i}`}
          className="absolute animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        >
          <span className="text-2xl">✨</span>
        </div>
      ))}
    </div>
  );
}
