import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect } from "react";

const CROSSES = [
  { top: "8%", left: "6%", size: 28, rotate: 0, opacity: 0.18 },
  { top: "14%", right: "8%", size: 20, rotate: 15, opacity: 0.14 },
  { top: "28%", left: "3%", size: 16, rotate: -10, opacity: 0.12 },
  { top: "5%", left: "40%", size: 14, rotate: 20, opacity: 0.1 },
  { top: "20%", right: "18%", size: 22, rotate: -5, opacity: 0.15 },
  { top: "35%", right: "5%", size: 12, rotate: 10, opacity: 0.1 },
];

const SPARKS = [
  { top: "10%", left: "20%" },
  { top: "18%", right: "25%" },
  { top: "30%", left: "12%" },
  { top: "40%", right: "14%" },
];

export default function WelcomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("medi-welcome-seen")) {
      navigate({ to: "/dashboard" });
    }
  }, [navigate]);

  function handleGetStarted() {
    localStorage.setItem("medi-welcome-seen", "1");
    navigate({ to: "/dashboard" });
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.29 0.13 264) 0%, oklch(0.22 0.11 260) 100%)",
      }}
      data-ocid="welcome.section"
    >
      {/* Medical cross decorations */}
      {CROSSES.map((pos) => (
        <div
          key={`${pos.top}-${pos.size}`}
          className="absolute pointer-events-none select-none"
          style={{
            top: pos.top,
            left: (pos as { left?: string }).left,
            right: (pos as { right?: string }).right,
            opacity: pos.opacity,
          }}
        >
          {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorative */}
          <svg
            aria-hidden="true"
            width={pos.size}
            height={pos.size}
            viewBox="0 0 24 24"
            style={{ transform: `rotate(${pos.rotate}deg)` }}
          >
            <rect x="9" y="2" width="6" height="20" rx="2" fill="white" />
            <rect x="2" y="9" width="20" height="6" rx="2" fill="white" />
          </svg>
        </div>
      ))}

      {/* Sparkle dots */}
      {SPARKS.map((pos) => (
        <div
          key={`${pos.top}`}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/20 pointer-events-none"
          style={{
            top: pos.top,
            left: (pos as { left?: string }).left,
            right: (pos as { right?: string }).right,
          }}
        />
      ))}

      {/* Doctor illustration */}
      <div
        className="flex-1 flex items-center justify-center pt-16 pb-4 relative z-10"
        style={{ minHeight: "55vh" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background: "oklch(0.66 0.12 187 / 0.20)",
              transform: "scale(1.4)",
              zIndex: 0,
            }}
          />
          <img
            src="/assets/generated/doctor-welcome-transparent.dim_300x400.png"
            alt="Doctor illustration"
            className="relative z-10 drop-shadow-xl"
            style={{ height: 280, objectFit: "contain" }}
          />
        </motion.div>
      </div>

      {/* Curved teal wave */}
      <div className="relative w-full" style={{ zIndex: 10 }}>
        {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorative wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 375 60"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ display: "block", marginBottom: -2 }}
        >
          <path
            d="M0,30 Q90,0 187,20 Q285,40 375,15 L375,60 L0,60 Z"
            fill="oklch(0.66 0.12 187)"
            opacity="0.5"
          />
          <path
            d="M0,40 Q95,10 190,28 Q288,46 375,25 L375,60 L0,60 Z"
            fill="oklch(0.66 0.12 187)"
          />
        </svg>
      </div>

      {/* Bottom content */}
      <div
        className="w-full relative z-10 px-8 pb-12 pt-8 flex flex-col items-center text-center"
        style={{ background: "oklch(0.66 0.12 187)", marginTop: -2 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-sm"
        >
          <h1 className="text-3xl font-display font-extrabold uppercase tracking-widest text-white mb-3">
            MEDICAL APP
          </h1>
          <p className="text-white/80 text-sm leading-relaxed mb-8">
            Your complete health companion — manage medications, track vitals,
            and connect with doctors all in one place.
          </p>
          <Button
            onClick={handleGetStarted}
            className="px-10 py-6 text-base font-semibold rounded-full text-white shadow-lg hover:opacity-90 transition-opacity"
            style={{ background: "oklch(0.29 0.13 264)", minWidth: 200 }}
            data-ocid="welcome.primary_button"
          >
            Get Started
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
