// Spread evenly but not in rows, and the same every time, so the built page and the live one match.
const SPARKLES = Array.from({ length: 44 }, (_, i) => {
  const x = (i + 0.5) / 44;
  const y = (i * 0.618) % 1;
  return {
    left: `${(x * 96).toFixed(1)}%`,
    top: `${(4 + y * 90).toFixed(1)}%`,
    fontSize: `max(${[8, 11, 7, 14, 9][i % 5]}px, ${[0.15, 0.24, 0.13, 0.33, 0.18][i % 5]}em)`,
    // When the blush reaches this spot, give or take.
    animationDelay: `${(0.2 + x * 1.65 + ((i * 7) % 5) * 0.16).toFixed(2)}s`,
  };
});

/** Tiny sparkles that each twinkle once as the headline's blush passes. */
export function Glitter() {
  return (
    <span className="glitter" aria-hidden="true">
      {SPARKLES.map((style) => (
        <i key={style.left} style={style} />
      ))}
    </span>
  );
}
