export function Signal() {
  return (
    <svg className="signal" viewBox="-190 -190 380 380" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".95">
        {Array.from({ length: 84 }, (_, i) => {
          const angle = (i * 2 * Math.PI) / 84;
          return (
            <ellipse key={i} rx="149" ry={(58 + 26 * Math.sin(angle)).toFixed(2)}
              transform={`rotate(${(i * 360 / 84).toFixed(2)}) translate(0 30) rotate(24)`}
              opacity={(0.63 + 0.34 * Math.cos(angle)).toFixed(2)} />
          );
        })}
      </g>
    </svg>
  );
}
