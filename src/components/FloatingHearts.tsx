"use client";
import { useMemo } from "react";

const EMOJIS = ["💖", "🎀", "🌸", "✨", "💕", "🦋", "🌷", "💗"];

export default function FloatingHearts() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 47) % 100}%`,
        size: 14 + ((i * 13) % 22),
        duration: 14 + ((i * 7) % 16),
        delay: -((i * 3.7) % 18),
        emoji: EMOJIS[i % EMOJIS.length],
        opacity: 0.35 + ((i % 5) * 0.12),
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden>
      {particles.map((p) => (
        <span
          key={p.id}
          className="heart-particle"
          style={{ left: p.left, fontSize: p.size, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s`, opacity: p.opacity }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
