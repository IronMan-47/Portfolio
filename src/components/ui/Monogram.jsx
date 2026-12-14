export function Monogram({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" style={{ fill: 'var(--bg-elevated)' }} />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        style={{ stroke: 'var(--border-strong)' }}
        strokeWidth="1.5"
      />
      <path
        d="M14 45L22.5 19H27.2L35.7 45H31.1L29.1 38.4H20.6L18.6 45H14ZM21.8 34.4H27.9L24.85 24.4L21.8 34.4Z"
        style={{ fill: 'var(--text-primary)' }}
      />
      <path
        d="M39 45V19H48.2C50.7 19 52.7 19.6 54.1 20.9C55.5 22.2 56.2 24 56.2 26.3C56.2 28.6 55.5 30.4 54.1 31.7C52.7 33 50.7 33.6 48.2 33.6H43.4V45H39ZM43.4 29.7H47.8C49.1 29.7 50.1 29.4 50.8 28.8C51.5 28.2 51.8 27.3 51.8 26.3C51.8 25.3 51.5 24.4 50.8 23.8C50.1 23.2 49.1 22.9 47.8 22.9H43.4V29.7Z"
        style={{ fill: 'var(--accent)' }}
      />
    </svg>
  );
}
