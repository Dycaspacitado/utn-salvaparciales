/**
 * Paleta canónica de tokens cromáticos para magnitudes físicas en KaTeX y UI
 */
export const PHYSICS_COLORS = {
  // Posición, distancia, coordenadas (x, y, p, q, f, h)
  distance: {
    hex: '#38bdf8',
    tailwind: 'text-sky-400',
    bgBadge: 'bg-sky-500/10 border-sky-500/30 text-sky-400',
    label: 'Distancia / Posición',
  },
  // Velocidad (v, vx, vy, v0)
  velocity: {
    hex: '#34d399',
    tailwind: 'text-emerald-400',
    bgBadge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    label: 'Velocidad',
  },
  // Aceleración y gravedad (a, ax, ay, g)
  acceleration: {
    hex: '#f87171',
    tailwind: 'text-red-400',
    bgBadge: 'bg-red-500/10 border-red-500/30 text-red-400',
    label: 'Aceleración / Gravedad',
  },
  // Tiempo (t)
  time: {
    hex: '#fbbf24',
    tailwind: 'text-amber-400',
    bgBadge: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    label: 'Tiempo',
  },
  // Óptica: Índices de refracción, ángulos (n, theta, R)
  optics: {
    hex: '#c084fc',
    tailwind: 'text-purple-400',
    bgBadge: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
    label: 'Parámetro Óptico',
  },
  // Fuerza y trabajo (F, P, N, T, W)
  force: {
    hex: '#f43f5e',
    tailwind: 'text-rose-400',
    bgBadge: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    label: 'Fuerza / Tensión',
  },
} as const;

export type PhysicsColorKey = keyof typeof PHYSICS_COLORS;
