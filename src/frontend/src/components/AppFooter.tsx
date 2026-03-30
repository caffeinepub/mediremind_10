import { Heart } from "lucide-react";

export default function AppFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="text-white py-10 mt-auto"
      style={{ backgroundColor: "oklch(0.22 0.05 218)" }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/assets/generated/medi-icon-transparent.dim_200x200.png"
              alt="MediRemind"
              className="w-7 h-7"
            />
            <span className="font-bold text-lg">MediRemind</span>
          </div>
          <p className="text-white/70 text-sm">
            © {year}. Built with{" "}
            <Heart className="inline w-3.5 h-3.5 text-red-400 fill-red-400" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline hover:text-white/90"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
