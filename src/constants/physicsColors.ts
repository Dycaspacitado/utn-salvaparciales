/**
 * Paleta canónica de tokens cromáticos para magnitudes físicas en KaTeX y UI
 */
export const PHYSICS_COLORS = {
  // Posición, distancia, coordenadas (x, y, p, q, f, h)
  distance: {
    hex: '#38bdf8',
    tailwind: 'text-[#004be0] dark:text-[#47b8ff]',
    textClass: 'text-[#004be0] dark:text-[#47b8ff]',
    dotClass: 'bg-[#004be0] dark:bg-[#47b8ff]',
    chipClass:
      'bg-[#dbeafe] border-[#7aaef8] text-[#0044cc] dark:bg-sky-500/20 dark:border-sky-400/60 dark:text-[#5cc2ff]',
    bgBadge:
      'bg-[#dbeafe] border-[#7aaef8] text-[#0044cc] dark:bg-sky-500/15 dark:border-sky-400/40 dark:text-[#47b8ff]',
    label: 'Distancia / Posición',
  },
  // Velocidad (v, vx, vy, v0)
  velocity: {
    hex: '#34d399',
    tailwind: 'text-[#036e49] dark:text-[#29f094]',
    textClass: 'text-[#036e49] dark:text-[#29f094]',
    dotClass: 'bg-[#036e49] dark:bg-[#29f094]',
    chipClass:
      'bg-[#d1fae5] border-[#5eead4] text-[#036644] dark:bg-emerald-500/20 dark:border-emerald-400/60 dark:text-[#34f59e]',
    bgBadge:
      'bg-[#d1fae5] border-[#5eead4] text-[#036644] dark:bg-emerald-500/15 dark:border-emerald-400/40 dark:text-[#29f094]',
    label: 'Velocidad',
  },
  // Aceleración y gravedad (a, ax, ay, g)
  acceleration: {
    hex: '#f87171',
    tailwind: 'text-[#cc0f0f] dark:text-[#ff5c5c]',
    textClass: 'text-[#cc0f0f] dark:text-[#ff5c5c]',
    dotClass: 'bg-[#cc0f0f] dark:bg-[#ff5c5c]',
    chipClass:
      'bg-[#fee2e2] border-[#fca5a5] text-[#c40e0e] dark:bg-red-500/20 dark:border-red-400/60 dark:text-[#ff6b6b]',
    bgBadge:
      'bg-[#fee2e2] border-[#fca5a5] text-[#c40e0e] dark:bg-red-500/15 dark:border-red-400/40 dark:text-[#ff5c5c]',
    label: 'Aceleración / Gravedad',
  },
  // Tiempo (t)
  time: {
    hex: '#fbbf24',
    tailwind: 'text-[#b84200] dark:text-[#ffc82c]',
    textClass: 'text-[#b84200] dark:text-[#ffc82c]',
    dotClass: 'bg-[#b84200] dark:bg-[#ffc82c]',
    chipClass:
      'bg-[#ffedd5] border-[#fdba74] text-[#ad3d00] dark:bg-amber-500/20 dark:border-amber-400/60 dark:text-[#ffd042]',
    bgBadge:
      'bg-[#ffedd5] border-[#fdba74] text-[#ad3d00] dark:bg-amber-500/15 dark:border-amber-400/40 dark:text-[#ffc82c]',
    label: 'Tiempo',
  },
  // Óptica: Índices de refracción, ángulos (n, theta, R)
  optics: {
    hex: '#c084fc',
    tailwind: 'text-[#6818e6] dark:text-[#d799ff]',
    textClass: 'text-[#6818e6] dark:text-[#d799ff]',
    dotClass: 'bg-[#6818e6] dark:bg-[#d799ff]',
    chipClass:
      'bg-[#f3e8ff] border-[#c4b5fd] text-[#5f14d9] dark:bg-purple-500/20 dark:border-purple-400/60 dark:text-[#dcabff]',
    bgBadge:
      'bg-[#f3e8ff] border-[#c4b5fd] text-[#5f14d9] dark:bg-purple-500/15 dark:border-purple-400/40 dark:text-[#d799ff]',
    label: 'Parámetro Óptico',
  },
  // Fuerza y trabajo (F, P, N, T, W)
  force: {
    hex: '#f43f5e',
    tailwind: 'text-[#be123c] dark:text-[#fb7185]',
    textClass: 'text-[#be123c] dark:text-[#fb7185]',
    dotClass: 'bg-[#be123c] dark:bg-[#fb7185]',
    chipClass:
      'bg-[#ffe4e6] border-[#fda4af] text-[#b80f38] dark:bg-rose-500/20 dark:border-rose-400/60 dark:text-[#ff7a8e]',
    bgBadge:
      'bg-[#ffe4e6] border-[#fda4af] text-[#b80f38] dark:bg-rose-500/15 dark:border-rose-400/40 dark:text-[#fb7185]',
    label: 'Fuerza / Tensión',
  },
} as const;

export type PhysicsColorKey = keyof typeof PHYSICS_COLORS;
