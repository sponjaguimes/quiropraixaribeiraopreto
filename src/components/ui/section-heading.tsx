import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal y={14}>
          <span
            className={cn(
              "mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]",
              light ? "text-sage-300" : "text-sage-600"
            )}
          >
            <span className="h-px w-6 bg-current" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "text-balance font-heading text-3xl font-medium leading-[1.15] tracking-tight md:text-4xl lg:text-[2.75rem]",
            light ? "text-cream" : "text-moss-900"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 text-balance text-base leading-relaxed md:text-lg",
              light ? "text-cream/75" : "text-warm-600"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
