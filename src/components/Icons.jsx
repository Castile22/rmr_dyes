const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function ArrowRight({ size = 15 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  )
}

export function ArrowDown({ size = 15 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base}>
      <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
    </svg>
  )
}

export function Search({ size = 17 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base}>
      <circle cx="8.6" cy="8.6" r="5.6" />
      <path d="m12.8 12.8 4 4" />
    </svg>
  )
}

export function Close({ size = 18 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base}>
      <path d="M4 4l12 12M16 4 4 16" />
    </svg>
  )
}

export function Menu({ size = 20 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base}>
      <path d="M2.5 6.5h15M2.5 13.5h15" />
    </svg>
  )
}

export function Plus({ size = 12 }) {
  return (
    <svg viewBox="0 0 14 14" width={size} height={size} {...base}>
      <path d="M7 2v10M2 7h10" />
    </svg>
  )
}

export function Minus({ size = 12 }) {
  return (
    <svg viewBox="0 0 14 14" width={size} height={size} {...base}>
      <path d="M2 7h10" />
    </svg>
  )
}

export function Check({ size = 14 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base}>
      <path d="m3 8.5 3.4 3.3L13 4.5" />
    </svg>
  )
}
