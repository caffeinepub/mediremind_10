import type { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  right?: React.ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  icon: Icon,
  right,
}: PageHeaderProps) {
  return (
    <div
      className="px-4 pt-8 pb-10 -mx-4 mb-0 sm:-mx-8 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.29 0.13 264) 0%, oklch(0.24 0.11 260) 100%)",
      }}
    >
      {/* Subtle circle decorations */}
      <div
        className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-10"
        style={{ background: "oklch(0.66 0.12 187)" }}
      />
      <div
        className="absolute -bottom-8 -left-4 w-24 h-24 rounded-full opacity-8"
        style={{ background: "white" }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {Icon && (
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "oklch(0.66 0.12 187 / 0.25)" }}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
          )}
          <div>
            <h1 className="text-2xl font-display font-bold text-white tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-white/70 text-sm mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
        {right && <div>{right}</div>}
      </div>
    </div>
  );
}
