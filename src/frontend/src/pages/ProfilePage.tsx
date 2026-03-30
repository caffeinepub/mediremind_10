import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Save, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useSaveProfile, useUserProfile } from "../hooks/useQueries";

export default function ProfilePage() {
  const { identity } = useInternetIdentity();
  const { data: profile } = useUserProfile();
  const saveProfile = useSaveProfile();
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    if (profile?.displayName) {
      setDisplayName(profile.displayName);
    }
  }, [profile]);

  async function handleSave() {
    try {
      await saveProfile.mutateAsync(displayName);
      toast.success("Profile updated!");
    } catch {
      toast.error("Failed to save profile.");
    }
  }

  const principal = identity?.getPrincipal().toString() ?? "";
  const initials = displayName ? displayName.slice(0, 2).toUpperCase() : "U";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main
        className="flex-1 container mx-auto px-4 py-8 max-w-2xl"
        data-ocid="profile.section"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account settings
          </p>
        </div>

        <Card className="shadow-card">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">
                  {displayName || "Your Profile"}
                </CardTitle>
                <p
                  className="text-sm text-muted-foreground truncate max-w-xs"
                  title={principal}
                >
                  {principal ? `${principal.slice(0, 20)}...` : "Not connected"}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="display-name">
                <User className="inline w-4 h-4 mr-1" />
                Display Name
              </Label>
              <Input
                id="display-name"
                placeholder="Enter your display name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                data-ocid="profile.input"
              />
            </div>
            <Button
              onClick={handleSave}
              disabled={saveProfile.isPending || !displayName.trim()}
              className="gap-2"
              data-ocid="profile.save_button"
            >
              {saveProfile.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Profile
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </main>
      <AppFooter />
    </div>
  );
}
