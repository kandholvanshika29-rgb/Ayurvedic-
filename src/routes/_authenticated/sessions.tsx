import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Video, Plus, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/sessions")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

type Session = {
  id: string; doctor_name: string; specialization: string | null; session_date: string;
  status: string; meeting_url: string | null; summary: string | null;
};

function Page() {
  const [rows, setRows] = useState<Session[]>([]);
  const [form, setForm] = useState({ doctor_name: "", specialization: "", session_date: "", meeting_url: "" });
  const [show, setShow] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("doctor_sessions").select("*").order("session_date", { ascending: false });
    setRows((data as Session[]) ?? []);
  };
  useEffect(() => { load(); }, []);

  const book = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("doctor_sessions").insert({
      user_id: u.user!.id, ...form,
      session_date: new Date(form.session_date).toISOString(),
      status: "upcoming",
    });
    if (error) toast.error(error.message);
    else { toast.success("Session booked"); setShow(false); setForm({ doctor_name: "", specialization: "", session_date: "", meeting_url: "" }); load(); }
  };

  const now = Date.now();
  const upcoming = rows.filter((r) => new Date(r.session_date).getTime() >= now);
  const past = rows.filter((r) => new Date(r.session_date).getTime() < now);

  const Card = ({ s, upcoming }: { s: Session; upcoming: boolean }) => (
    <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
      <div>
        <div className="font-display text-lg">{s.doctor_name}</div>
        <div className="text-sm text-muted-foreground">{s.specialization} · {new Date(s.session_date).toLocaleString()}</div>
        {s.summary && <div className="text-sm mt-2 italic">{s.summary}</div>}
      </div>
      {upcoming && (
        <Button onClick={() => s.meeting_url ? window.open(s.meeting_url) : toast.info("Link will be shared before session")}>
          <Video className="h-4 w-4 mr-2" />Join <ExternalLink className="h-3 w-3 ml-1" />
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display">Doctor Sessions</h1>
          <p className="text-muted-foreground">Manage consultation sessions with Ayurvedic experts.</p>
        </div>
        <Button onClick={() => setShow((v) => !v)}><Plus className="h-4 w-4 mr-2" />Book Session</Button>
      </div>

      {show && (
        <form onSubmit={book} className="bg-card border border-border rounded-2xl p-6 grid md:grid-cols-2 gap-4">
          <div><Label>Doctor Name</Label><Input required value={form.doctor_name} onChange={(e) => setForm({ ...form, doctor_name: e.target.value })} /></div>
          <div><Label>Specialization</Label><Input value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} /></div>
          <div><Label>Date & Time</Label><Input type="datetime-local" required value={form.session_date} onChange={(e) => setForm({ ...form, session_date: e.target.value })} /></div>
          <div><Label>Meeting URL (optional)</Label><Input value={form.meeting_url} onChange={(e) => setForm({ ...form, meeting_url: e.target.value })} /></div>
          <div className="md:col-span-2 flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => setShow(false)}>Cancel</Button><Button>Book</Button></div>
        </form>
      )}

      <div>
        <h2 className="font-display text-xl mb-3">Upcoming</h2>
        {upcoming.length === 0 ? <p className="text-muted-foreground text-sm">No upcoming sessions.</p> :
          <div className="space-y-3">{upcoming.map((s) => <Card key={s.id} s={s} upcoming />)}</div>}
      </div>

      <div>
        <h2 className="font-display text-xl mb-3">Session History</h2>
        {past.length === 0 ? <p className="text-muted-foreground text-sm">No past sessions.</p> :
          <div className="space-y-3">{past.map((s) => <Card key={s.id} s={s} upcoming={false} />)}</div>}
      </div>
    </div>
  );
}
