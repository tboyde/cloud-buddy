const STARS = Array.from({ length: 160 }, (_, i) => ({
  id: i,
  top: `${(Math.random() * 98).toFixed(2)}%`,
  left: `${(Math.random() * 100).toFixed(2)}%`,
  size: Math.random() < 0.15 ? 3 : Math.random() < 0.4 ? 2 : 1.5,
  duration: `${(Math.random() * 3 + 2).toFixed(1)}s`,
  delay: `${(Math.random() * 5).toFixed(1)}s`,
}));

export default function StarBackground() {
  return (
    <>
      <svg
        className="moon"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <mask id="moon-mask">
            <rect width="100" height="100" fill="white" />
            <circle cx="67" cy="33" r="43" fill="black" />
          </mask>
        </defs>
        <circle cx="50" cy="50" r="46" fill="#FFFDE7" mask="url(#moon-mask)" />
      </svg>

      {STARS.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        />
      ))}
    </>
  );
}
