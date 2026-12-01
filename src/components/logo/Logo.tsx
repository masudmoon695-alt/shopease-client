export function Logo({
  className,
  iconOnly = false,
}: {
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="shopease-logo-g" x1="0" y1="0" x2="48" y2="48">
            <stop stopColor="#4F46E5" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="13" fill="url(#shopease-logo-g)" />
        <path
          d="M16 19h16l-1.2 13.4a3 3 0 0 1-3 2.6H20.2a3 3 0 0 1-3-2.6L16 19z"
          fill="#FFFFFF"
        />
        <path
          d="M20.5 19v-3.4c0-2.1 3.3-2.6 4.3-.2V19"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!iconOnly && (
        <span className="font-display text-xl font-bold tracking-tight text-foreground">
          ShopEase
        </span>
      )}
    </span>
  );
}
