import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import { BarChart3, Bell, Eye, EyeOff, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const FLOATING_ICONS = [
  { emoji: "💊", delay: 0, x: "10%", y: "20%" },
  { emoji: "💉", delay: 0.5, x: "80%", y: "15%" },
  { emoji: "🏥", delay: 1.0, x: "15%", y: "65%" },
  { emoji: "❤️‍🩹", delay: 1.5, x: "75%", y: "60%" },
  { emoji: "🩺", delay: 0.8, x: "50%", y: "10%" },
  { emoji: "🧬", delay: 1.2, x: "5%", y: "45%" },
];

export default function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // Login tab state
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Signup tab state
  const [signupName, setSignupName] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [signupError, setSignupError] = useState("");

  function handleLogin() {
    if (!loginUsername.trim() || !loginPassword.trim()) {
      setLoginError("Please enter username and password");
      return;
    }
    const ok = auth.login(loginUsername, loginPassword);
    if (ok) navigate({ to: "/dashboard" });
  }

  function handleSignup() {
    const user = signupUsername.trim() || signupName.trim();
    if (!user || !signupPassword.trim()) {
      setSignupError("Please fill in all fields");
      return;
    }
    if (signupPassword !== signupConfirm) {
      setSignupError("Passwords do not match");
      return;
    }
    const ok = auth.login(user, signupPassword);
    if (ok) navigate({ to: "/dashboard" });
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0A8EA3 0%, #16B6C3 100%)",
      }}
    >
      {/* Floating background icons */}
      {FLOATING_ICONS.map((icon) => (
        <motion.div
          key={icon.emoji}
          className="absolute text-4xl select-none pointer-events-none opacity-30"
          style={{ left: icon.x, top: icon.y }}
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 3,
            delay: icon.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {icon.emoji}
        </motion.div>
      ))}

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <img
            src="/assets/generated/medi-icon-transparent.dim_200x200.png"
            alt="MediRemind"
            className="w-10 h-10"
          />
          <span className="font-extrabold text-2xl text-white">
            Medi<span className="text-white/80">Remind</span>
          </span>
        </div>
      </header>

      {/* Hero + Login card */}
      <div className="relative z-10 container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Marketing */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
                Never Miss a
                <br />
                <span className="text-white/90">Dose Again</span>
              </h1>
              <p className="text-xl text-white/80 max-w-md">
                MediRemind keeps you on track with your medications. Smart
                reminders, easy tracking, and detailed insights — all in one
                place.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: Bell,
                  title: "Smart Reminders",
                  desc: "Never forget a dose",
                },
                {
                  icon: BarChart3,
                  title: "Track Progress",
                  desc: "Visual adherence stats",
                },
                {
                  icon: Shield,
                  title: "Secure & Private",
                  desc: "Your data is yours",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                >
                  <Icon className="w-6 h-6 mb-2" />
                  <p className="font-semibold text-sm">{title}</p>
                  <p className="text-white/70 text-xs mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Login card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-md relative">
              {/* Icon badge */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10">
                <div className="w-16 h-16 bg-white rounded-full shadow-hero flex items-center justify-center border-4 border-white">
                  <img
                    src="/assets/generated/medi-icon-transparent.dim_200x200.png"
                    alt=""
                    className="w-10 h-10"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-hero pt-12 pb-8 px-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    Welcome to MediRemind
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    Your personal medication companion
                  </p>
                </div>

                <Tabs defaultValue="login" className="w-full">
                  <TabsList
                    className="grid w-full grid-cols-2 mb-6"
                    data-ocid="auth.tab"
                  >
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-username">Username / Email</Label>
                      <Input
                        id="login-username"
                        placeholder="Enter your username"
                        value={loginUsername}
                        onChange={(e) => {
                          setLoginUsername(e.target.value);
                          setLoginError("");
                        }}
                        data-ocid="login.input"
                        onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={loginPassword}
                          onChange={(e) => {
                            setLoginPassword(e.target.value);
                            setLoginError("");
                          }}
                          data-ocid="login.input"
                          className="pr-10"
                          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="rounded"
                          data-ocid="login.checkbox"
                        />
                        <span className="text-muted-foreground">
                          Remember me
                        </span>
                      </label>
                      <button
                        type="button"
                        className="text-primary hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    {loginError && (
                      <p
                        className="text-sm text-red-500"
                        data-ocid="login.error_state"
                      >
                        {loginError}
                      </p>
                    )}
                    <div className="pt-2">
                      <Button
                        className="w-full font-semibold uppercase tracking-wide"
                        onClick={handleLogin}
                        data-ocid="login.primary_button"
                      >
                        LOG IN
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="signup" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Display Name</Label>
                      <Input
                        id="signup-name"
                        placeholder="Your full name"
                        value={signupName}
                        onChange={(e) => {
                          setSignupName(e.target.value);
                          setSignupError("");
                        }}
                        data-ocid="signup.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-username">Username</Label>
                      <Input
                        id="signup-username"
                        placeholder="Choose a username"
                        value={signupUsername}
                        onChange={(e) => {
                          setSignupUsername(e.target.value);
                          setSignupError("");
                        }}
                        data-ocid="signup.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="Create a password"
                        value={signupPassword}
                        onChange={(e) => {
                          setSignupPassword(e.target.value);
                          setSignupError("");
                        }}
                        data-ocid="signup.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-confirm">Confirm Password</Label>
                      <Input
                        id="signup-confirm"
                        type="password"
                        placeholder="Repeat your password"
                        value={signupConfirm}
                        onChange={(e) => {
                          setSignupConfirm(e.target.value);
                          setSignupError("");
                        }}
                        data-ocid="signup.input"
                      />
                    </div>
                    {signupError && (
                      <p
                        className="text-sm text-red-500"
                        data-ocid="signup.error_state"
                      >
                        {signupError}
                      </p>
                    )}
                    <div className="pt-2">
                      <Button
                        className="w-full font-semibold uppercase tracking-wide"
                        onClick={handleSignup}
                        data-ocid="signup.primary_button"
                      >
                        CREATE ACCOUNT
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
