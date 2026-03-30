import { Outlet, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function RootLayout() {
  const { identity, isInitializing } = useInternetIdentity();
  const navigate = useNavigate();
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  useEffect(() => {
    if (isInitializing) return;
    const isPublic = currentPath === "/";
    if (!identity && !isPublic) {
      navigate({ to: "/" });
    } else if (identity && isPublic) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, isInitializing, currentPath, navigate]);

  if (isInitializing) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0A8EA3, #16B6C3)" }}
      >
        <div className="flex flex-col items-center gap-4">
          <img
            src="/assets/generated/medi-icon-transparent.dim_200x200.png"
            alt="MediRemind"
            className="w-16 h-16 animate-pulse"
          />
          <p className="text-white font-semibold text-lg">
            Loading MediRemind...
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
