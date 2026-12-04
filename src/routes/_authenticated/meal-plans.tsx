import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Salad, Plus, Trash2, Sun, Coffee, Cookie, Moon } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/meal-plans")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

type Plan = {
  id: string; meal_type: string; recommended_foods: string[]; foods_to_avoid: string[];
  ayurvedic_notes: string | null; created_by: string | null;
};

const MEALS = [
  { key: "Breakfast", icon: Sun },
  { key: "Lunch", icon: Coffee },
  { key: "Snacks", icon: Cookie },
  { key: "Dinner", icon: Moon },
];

function Page() {
  const [rows, setRows] = useState<Plan[]>([]);
  const [form, setForm] = useState({ meal_type: "Breakfast", recommended: "", avoid: "", notes: "", created_by: "Self" });
  const [show, setShow] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("meal_plans").select("*").order("created_at", { ascending: false });
    setRows((data as Plan[]) ?? []);
  };
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("meal_plans").insert({
      user_id: u.user!.id,
      meal_type: form.meal_type,
      recommended_foods: form.recommended.split(",").map((s) => s.trim()).filter(Boolean),
      foods_to_avoid: form.avoid.split(",").map((s) => s.trim()).filter(Boolean),
      ayurvedic_notes: form.notes || null,
      created_by: form.created_by,
    });
    if (error) toast.error(error.message);
    else { toast.success("Meal plan saved"); setShow(false); setForm({ meal_type: "Breakfast", recommended: "", avoid: "", notes: "", created_by: "Self" }); load(); }
  };

  const del = async (id: string) => { await supabase.from("meal_plans").delete().eq("id", id); load(); };

  return (
    <div className="space-y-6">
      <div className="flex justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display">Meal Plan</h1>
          <p className="text-muted-foreground">Your personalized Ayurvedic diet plan.</p>
        </div>
        <Button onClick={() => setShow((v) => !v)}><Plus className="h-4 w-4 mr-2" />Add Plan</Button>
      </div>

      {show && (
        <form onSubmit={add} className="bg-card border border-border rounded-2xl p-6 grid md:grid-cols-2 gap-4">
          <div>
            <Label>Meal</Label>
            <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.meal_type} onChange={(e) => setForm({ ...form, meal_type: e.target.value })}>
              {MEALS.map((m) => <option key={m.key}>{m.key}</option>)}
            </select>
          </div>
          <div><Label>Created By</Label><Input value={form.created_by} onChange={(e) => setForm({ ...form, created_by: e.target.value })} placeholder="Dr. / Nutritionist / Self" /></div>
          <div className="md:col-span-2"><Label>Recommended foods (comma separated)</Label><Input value={form.recommended} onChange={(e) => setForm({ ...form, recommended: e.target.value })} placeholder="Oats, warm milk, ghee" /></div>
          <div className="md:col-span-2"><Label>Foods to avoid</Label><Input value={form.avoid} onChange={(e) => setForm({ ...form, avoid: e.target.value })} placeholder="Cold drinks, fried snacks" /></div>
          <div className="md:col-span-2"><Label>Ayurvedic Notes</Label><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <div className="md:col-span-2 flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => setShow(false)}>Cancel</Button><Button>Save</Button></div>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {MEALS.map((m) => {
          const plans = rows.filter((r) => r.meal_type === m.key);
          return (
            <div key={m.key} className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4"><m.icon className="h-5 w-5 text-primary" /><h3 className="font-display text-xl">{m.key}</h3></div>
              {plans.length === 0 ? <p className="text-sm text-muted-foreground">No plan yet.</p> : plans.map((p) => (
                <div key={p.id} className="space-y-3 border-t border-border pt-3 first:border-t-0 first:pt-0">
                  <div>
                    <div className="text-xs uppercase text-primary font-medium">Recommended</div>
                    <div className="text-sm">{p.recommended_foods.join(", ") || "—"}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase text-destructive font-medium">Avoid</div>
                    <div className="text-sm">{p.foods_to_avoid.join(", ") || "—"}</div>
                  </div>
                  {p.ayurvedic_notes && <div className="text-sm italic text-muted-foreground">{p.ayurvedic_notes}</div>}
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>by {p.created_by || "Self"}</span>
                    <button onClick={() => del(p.id)} className="hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {rows.length === 0 && (
        <div className="bg-card border border-border rounded-2xl p-10 text-center">
          <Salad className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">Start by adding your first meal plan above.</p>
        </div>
      )}
    </div>
  );
}
