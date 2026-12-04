import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Pill, Plus, Bell, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/medications")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

type Med = {
  id: string; name: string; dosage: string | null; timing: string | null;
  meal_instruction: string | null; reminder_enabled: boolean; completed_today: boolean;
};

function Page() {
  const [rows, setRows] = useState<Med[]>([]);
  const [form, setForm] = useState({ name: "", dosage: "", timing: "Morning", meal_instruction: "After meal" });
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("medications").select("*").order("created_at", { ascending: false });
    setRows((data as Med[]) ?? []);
  };
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("medications").insert({ ...form, user_id: u.user!.id });
    if (error) toast.error(error.message);
    else { toast.success("Medication added"); setShowForm(false); setForm({ name: "", dosage: "", timing: "Morning", meal_instruction: "After meal" }); load(); }
  };

  const update = async (id: string, patch: Partial<Med>) => {
    const { error } = await supabase.from("medications").update(patch).eq("id", id);
    if (error) toast.error(error.message); else load();
  };

  const del = async (id: string) => {
    await supabase.from("medications").delete().eq("id", id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display">Medication Plan</h1>
          <p className="text-muted-foreground">Track your daily Ayurvedic medicines and reminders.</p>
        </div>
        <Button onClick={() => setShowForm((v) => !v)}><Plus className="h-4 w-4 mr-2" />Add Medicine</Button>
      </div>

      {showForm && (
        <form onSubmit={add} className="bg-card border border-border rounded-2xl p-6 grid md:grid-cols-2 gap-4">
          <div><Label>Name</Label><Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><Label>Dosage</Label><Input placeholder="1 tsp" value={form.dosage} onChange={(e) => setForm({ ...form, dosage: e.target.value })} /></div>
          <div><Label>Timing</Label><Input value={form.timing} onChange={(e) => setForm({ ...form, timing: e.target.value })} /></div>
          <div><Label>Meal Instruction</Label><Input value={form.meal_instruction} onChange={(e) => setForm({ ...form, meal_instruction: e.target.value })} /></div>
          <div className="md:col-span-2 flex gap-2 justify-end"><Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button><Button>Save</Button></div>
        </form>
      )}

      {rows.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-10 text-center">
          <Pill className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No medications yet.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {rows.map((m) => (
            <div key={m.id} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 flex-wrap">
              <Checkbox checked={m.completed_today} onCheckedChange={(v) => update(m.id, { completed_today: !!v })} />
              <div className="flex-1 min-w-[200px]">
                <div className={`font-display text-lg ${m.completed_today ? "line-through text-muted-foreground" : ""}`}>{m.name}</div>
                <div className="text-sm text-muted-foreground">{m.dosage} · {m.timing} · {m.meal_instruction}</div>
              </div>
              <div className="flex items-center gap-2 text-sm"><Bell className="h-4 w-4" /><Switch checked={m.reminder_enabled} onCheckedChange={(v) => update(m.id, { reminder_enabled: v })} /></div>
              <Button variant="ghost" size="icon" onClick={() => del(m.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
