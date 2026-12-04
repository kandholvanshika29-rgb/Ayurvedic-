import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarCheck2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/appointments")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

type Appt = { id: string; doctor_name: string; specialization: string | null; appointment_date: string; mode: string; status: string; notes: string | null };

function Page() {
  const [rows, setRows] = useState<Appt[]>([]);
  const [form, setForm] = useState({ doctor_name: "", specialization: "", appointment_date: "", mode: "online", notes: "" });
  const [show, setShow] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("appointments").select("*").order("appointment_date", { ascending: false });
    setRows((data as Appt[]) ?? []);
  };
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("appointments").insert({
      user_id: u.user!.id, ...form,
      appointment_date: new Date(form.appointment_date).toISOString(),
      status: "upcoming",
    });
    if (error) toast.error(error.message);
    else { toast.success("Appointment added"); setShow(false); setForm({ doctor_name: "", specialization: "", appointment_date: "", mode: "online", notes: "" }); load(); }
  };

  const del = async (id: string) => { await supabase.from("appointments").delete().eq("id", id); load(); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display">Appointments</h1>
          <p className="text-muted-foreground">All scheduled visits and consultations.</p>
        </div>
        <Button onClick={() => setShow((v) => !v)}><Plus className="h-4 w-4 mr-2" />New Appointment</Button>
      </div>

      {show && (
        <form onSubmit={add} className="bg-card border border-border rounded-2xl p-6 grid md:grid-cols-2 gap-4">
          <div><Label>Doctor</Label><Input required value={form.doctor_name} onChange={(e) => setForm({ ...form, doctor_name: e.target.value })} /></div>
          <div><Label>Specialization</Label><Input value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} /></div>
          <div><Label>Date & Time</Label><Input type="datetime-local" required value={form.appointment_date} onChange={(e) => setForm({ ...form, appointment_date: e.target.value })} /></div>
          <div>
            <Label>Mode</Label>
            <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
              <option value="online">Online</option><option value="in-person">In-person</option>
            </select>
          </div>
          <div className="md:col-span-2"><Label>Notes</Label><Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <div className="md:col-span-2 flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => setShow(false)}>Cancel</Button><Button>Save</Button></div>
        </form>
      )}

      {rows.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-10 text-center">
          <CalendarCheck2 className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No appointments scheduled.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((a) => (
            <div key={a.id} className="bg-card border border-border rounded-2xl p-5 flex justify-between gap-4 items-center flex-wrap">
              <div>
                <div className="font-display text-lg">{a.doctor_name}</div>
                <div className="text-sm text-muted-foreground">{a.specialization} · {new Date(a.appointment_date).toLocaleString()} · {a.mode}</div>
                {a.notes && <div className="text-sm mt-1">{a.notes}</div>}
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-xs uppercase px-2 py-1 rounded-full bg-primary/10 text-primary">{a.status}</span>
                <Button variant="ghost" size="icon" onClick={() => del(a.id)}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
