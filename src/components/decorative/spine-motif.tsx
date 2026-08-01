import { cn } from "@/lib/utils";

export function SpineMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-sage-500", className)}
      aria-hidden
    >
      <path
        d="M60 4C40 30 80 50 60 76C40 102 80 122 60 148C40 174 80 194 60 220C40 246 80 266 60 292C40 318 80 338 60 364C40 390 80 410 60 436C46 454 66 468 60 476"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      {Array.from({ length: 13 }).map((_, i) => {
        const y = 20 + i * 35;
        const wide = i % 3 === 0;
        return (
          <ellipse
            key={i}
            cx="60"
            cy={y}
            rx={wide ? 26 : 20}
            ry="10"
            stroke="currentColor"
            strokeWidth="2"
            opacity={0.35 + (i % 3) * 0.08}
          />
        );
      })}
    </svg>
  );
}
