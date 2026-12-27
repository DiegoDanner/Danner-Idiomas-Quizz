import confetti from 'canvas-confetti';

// Big confetti EXPLOSION across the whole screen when a game is finished.
export function celebrate() {
  if (typeof window === 'undefined') return;
  const colors = ['#6cb2ff', '#22c55e', '#f59e0b', '#ef4444', '#a855f7', '#ec4899'];
  // Center explosion
  confetti({ particleCount: 160, spread: 100, startVelocity: 45, origin: { x: 0.5, y: 0.6 }, colors, zIndex: 99999 });
  // Side cannons
  setTimeout(() => confetti({ particleCount: 90, angle: 60, spread: 70, startVelocity: 55, origin: { x: 0, y: 0.8 }, colors, zIndex: 99999 }), 150);
  setTimeout(() => confetti({ particleCount: 90, angle: 120, spread: 70, startVelocity: 55, origin: { x: 1, y: 0.8 }, colors, zIndex: 99999 }), 300);
  // Rain from the top
  setTimeout(() => confetti({ particleCount: 120, spread: 160, startVelocity: 25, gravity: 0.8, origin: { x: 0.5, y: -0.1 }, colors, zIndex: 99999 }), 450);
}
