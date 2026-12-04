export default function SpiralMark({ size = 22, className = '' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 16c0-2.1 3-2.5 4.2-.9 1.7 2.1.3 5.2-2.3 5.8-3.6.8-6.7-2-6.6-5.5.1-4.5 4.3-7.7 8.8-6.8 5.4 1.1 8.5 7 6.9 12.2" />
      <path d="M16 16c.7-.7 1.8-.6 2.3.2" />
      <circle cx="27" cy="21.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="8" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}
