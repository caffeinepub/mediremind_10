import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  FileText,
  Heart,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Phone,
  Pill,
  ShoppingBag,
  Stethoscope,
  User,
} from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    accent: false,
  },
  { to: "/medications", label: "My Medications", icon: Pill, accent: false },
  { to: "/history", label: "History", icon: History, accent: false },
  {
    to: "/emergency",
    label: "Emergency Numbers",
    icon: Phone,
    accent: true,
    color: "text-red-500",
  },
  {
    to: "/heartbeat",
    label: "Heartbeat Monitor",
    icon: Heart,
    accent: true,
    color: "text-red-500",
  },
  {
    to: "/ai-doctor",
    label: "AI Doctor",
    icon: Stethoscope,
    accent: false,
    color: "text-blue-600",
  },
  {
    to: "/reports",
    label: "Health Reports",
    icon: FileText,
    accent: false,
    color: "text-green-600",
  },
  {
    to: "/book-doctor",
    label: "Book Doctor Call",
    icon: Calendar,
    accent: false,
    color: "text-purple-600",
  },
  {
    to: "/medicine-shop",
    label: "Medicine Shop",
    icon: ShoppingBag,
    accent: false,
    color: "text-orange-500",
  },
  { to: "/profile", label: "Profile", icon: User, accent: false },
];

const mainNavItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/medications", label: "Medications" },
  { to: "/history", label: "History" },
  { to: "/profile", label: "Profile" },
];

export default function AppHeader() {
  const { clear } = useInternetIdentity();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleLogout() {
    clear();
    navigate({ to: "/" });
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <img
            src="/assets/generated/medi-icon-transparent.dim_200x200.png"
            alt="MediRemind"
            className="w-8 h-8"
          />
          <span className="font-extrabold text-xl">
            <span className="text-foreground">Medi</span>
            <span className="text-primary">Remind</span>
          </span>
        </Link>

        {/* Desktop main nav */}
        <nav className="hidden md:flex items-center gap-1">
          {mainNavItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-ocid="header.link"
              className="px-4 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              activeProps={{
                className: "text-primary font-semibold bg-secondary",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            data-ocid="header.button"
            className="gap-2 hidden sm:flex"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </Button>

          {/* Hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                data-ocid="header.toggle"
                className="rounded-md"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center gap-2 px-5 py-5 border-b border-border">
                  <img
                    src="/assets/generated/medi-icon-transparent.dim_200x200.png"
                    alt="MediRemind"
                    className="w-8 h-8"
                  />
                  <span className="font-extrabold text-lg">
                    <span className="text-foreground">Medi</span>
                    <span className="text-primary">Remind</span>
                  </span>
                </div>

                {/* Nav items */}
                <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        data-ocid="header.link"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                        activeProps={{
                          className: "text-primary font-semibold bg-secondary",
                        }}
                      >
                        <Icon
                          className={`w-4.5 h-4.5 ${item.color || ""}`}
                          size={18}
                        />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                {/* Logout */}
                <div className="p-3 border-t border-border">
                  <Button
                    variant="outline"
                    className="w-full gap-2 justify-start"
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
