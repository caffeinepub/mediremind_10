import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Apple,
  Calculator,
  Calendar,
  Droplets,
  FileText,
  Heart,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Phone,
  Pill,
  ShoppingBag,
  Smile,
  Stethoscope,
  User,
  Watch,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/medications", label: "My Medications", icon: Pill },
  { to: "/history", label: "History", icon: History },
  { to: "/emergency", label: "Emergency Numbers", icon: Phone },
  { to: "/heartbeat", label: "Heartbeat Monitor", icon: Heart },
  { to: "/smart-watch", label: "Smart Watch", icon: Watch },
  { to: "/food-analyzer", label: "Food Analyzer", icon: Apple },
  { to: "/ai-doctor", label: "AI Doctor", icon: Stethoscope },
  { to: "/reports", label: "Health Reports", icon: FileText },
  { to: "/book-doctor", label: "Book Doctor Call", icon: Calendar },
  { to: "/medicine-shop", label: "Medicine Shop", icon: ShoppingBag },
  { to: "/bmi-calculator", label: "BMI Calculator", icon: Calculator },
  { to: "/water-tracker", label: "Water Tracker", icon: Droplets },
  { to: "/sleep-tracker", label: "Sleep Tracker", icon: Moon },
  { to: "/mood-tracker", label: "Mood Tracker", icon: Smile },
  { to: "/profile", label: "Profile", icon: User },
];

const mainNavItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/medications", label: "Medications" },
  { to: "/history", label: "History" },
  { to: "/profile", label: "Profile" },
];

export default function AppHeader() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate({ to: "/" });
  }

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.29 0.13 264) 0%, oklch(0.24 0.11 260) 100%)",
      }}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "oklch(0.66 0.12 187)" }}
          >
            <span className="text-white font-display font-extrabold text-sm">
              M+
            </span>
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-white">
            Medi<span style={{ color: "oklch(0.85 0.10 187)" }}>Remind</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {mainNavItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-ocid="header.link"
              className="px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              activeProps={{
                className: "text-white font-semibold bg-white/15",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            data-ocid="header.button"
            className="gap-2 hidden sm:flex text-white/80 hover:text-white hover:bg-white/10 border border-white/20"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                data-ocid="header.toggle"
                className="rounded-lg text-white/80 hover:text-white hover:bg-white/10 border border-white/20"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 p-0"
              style={{ background: "oklch(0.29 0.13 264)" }}
            >
              <div className="flex flex-col h-full">
                {/* Sidebar header */}
                <div
                  className="flex items-center gap-2.5 px-5 py-5"
                  style={{ borderBottom: "1px solid oklch(0.40 0.10 264)" }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.66 0.12 187)" }}
                  >
                    <span className="text-white font-display font-extrabold text-sm">
                      M+
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-lg text-white">
                    Medi
                    <span style={{ color: "oklch(0.85 0.10 187)" }}>
                      Remind
                    </span>
                  </span>
                </div>

                <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        data-ocid="header.link"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all"
                        activeProps={{
                          className: "text-white font-semibold bg-white/15",
                        }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: "oklch(0.66 0.12 187 / 0.25)" }}
                        >
                          <Icon size={15} className="text-white" />
                        </div>
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div
                  className="p-3"
                  style={{ borderTop: "1px solid oklch(0.40 0.10 264)" }}
                >
                  <Button
                    className="w-full gap-2 justify-start text-white/80 hover:text-white hover:bg-white/10 border border-white/20"
                    variant="ghost"
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    data-ocid="header.button"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
