import { Heart } from "lucide-react";

export default function AppFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "oklch(0.29 0.13 264)" }}
            >
              <span className="text-white font-display font-extrabold text-xs">
                M+
              </span>
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              MediRemind
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {year}. Built with{" "}
            <Heart className="inline w-3.5 h-3.5 text-red-500 fill-red-500" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
