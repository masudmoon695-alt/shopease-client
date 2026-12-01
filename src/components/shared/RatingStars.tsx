import { Star } from "lucide-react";

interface RatingStarsProps {
  value: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}

export function RatingStars({ value, size = 16, showValue = false, count }: RatingStarsProps) {
  const rounded = Math.round(Math.max(0, Math.min(5, value)));
  const starStyle = { width: size, height: size };
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={i < rounded ? "fill-warning text-warning" : "text-text-muted/40"} style={starStyle} />
        ))}
      </span>
      {showValue ? <span className="text-sm font-semibold">{rounded.toFixed(1)}</span> : null}
      {count !== undefined ? <span className="text-sm text-text-muted">({count})</span> : null}
    </span>
  );
}
