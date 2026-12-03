import type { CSSProperties } from "react";

const meteors = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 23 + 7) % 100}%`,
  delay: `-${(index * 0.73).toFixed(2)}s`,
  duration: `${5 + (index % 5)}s`,
  length: `${70 + (index % 5) * 20}px`,
}));

export default function MeteorBackground() {
  return (
    <div
      aria-hidden="true"
      className="meteor-background pointer-events-none absolute inset-0 overflow-hidden"
    >
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className="meteor"
          style={
            {
              left: meteor.left,
              top: meteor.top,
              "--meteor-delay": meteor.delay,
              "--meteor-duration": meteor.duration,
              "--meteor-length": meteor.length,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
