import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  const navigate = useNavigate();
  const [prefs, setPrefs] = useState({ reminders: true, newsletter: false, sms: false });
  const [newPassword, setNewPassword] = useState("");

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) toast.error(error.message); else { toast.success("Password updated"); setNewPassword(""); }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-display">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and security.</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg">Notifications</h3>
        {[
          { key: "reminders", label: "Medicine reminders" },
          { key: "sms", label: "SMS alerts for appointments" },
          { key: "newsletter", label: "Wellness newsletter" },
        ].map((p) => (
          <div key={p.key} className="flex items-center justify-between">
            <span>{p.label}</span>
            <Switch checked={prefs[p.key as keyof typeof prefs]} onCheckedChange={(v) => setPrefs({ ...prefs, [p.key]: v })} />
          </div>
        ))}
      </div>

      <form onSubmit={changePassword} className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg">Change Password</h3>
        <div><Label>New Password</Label><Input type="password" minLength={6} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} /></div>
        <div className="flex justify-end"><Button>Update Password</Button></div>
      </form>

      <div className="bg-card border border-border rounded-2xl p-6 flex justify-between items-center">
        <div>
          <h3 className="font-display text-lg">Sign Out</h3>
          <p className="text-sm text-muted-foreground">Log out of your account on this device.</p>
        </div>
        <Button variant="destructive" onClick={signOut}>Sign Out</Button>
      </div>
    </div>
  );
}
