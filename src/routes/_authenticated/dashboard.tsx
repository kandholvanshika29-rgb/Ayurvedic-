import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { FileText, Pill, Salad, Video, CalendarCheck2, Activity, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [counts, setCounts] = useState({ prescriptions: 0, medications: 0, sessions: 0, appointments: 0 });
  const [name, setName] = useState("");

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      const { data: prof } = await supabase.from("profiles").select("full_name").eq("id", u.user!.id).maybeSingle();
      setName(prof?.full_name || u.user!.email!.split("@")[0]);
      const [p, m, s, a] = await Promise.all([
        supabase.from("prescriptions").select("id", { count: "exact", head: true }),
        supabase.from("medications").select("id", { count: "exact", head: true }),
        supabase.from("doctor_sessions").select("id", { count: "exact", head: true }),
        supabase.from("appointments").select("id", { count: "exact", head: true }),
      ]);
      setCounts({ prescriptions: p.count ?? 0, medications: m.count ?? 0, sessions: s.count ?? 0, appointments: a.count ?? 0 });
    })();
  }, []);

  const stats = [
    { label: "Prescriptions", value: counts.prescriptions, icon: FileText, to: "/prescriptions", tint: "bg-[#EFF3E4] text-primary" },
    { label: "Medications", value: counts.medications, icon: Pill, to: "/medications", tint: "bg-[#F5EFDA] text-[#8a7222]" },
    { label: "Doctor Sessions", value: counts.sessions, icon: Video, to: "/sessions", tint: "bg-[#E5EEDB] text-secondary" },
    { label: "Appointments", value: counts.appointments, icon: CalendarCheck2, to: "/appointments", tint: "bg-[#F2E9DE] text-[#7c5a2b]" },
  ];

  const links = [
    { label: "View Prescriptions", to: "/prescriptions", icon: FileText, desc: "Doctor prescriptions & PDFs" },
    { label: "Medication Plan", to: "/medications", icon: Pill, desc: "Daily medicine tracker" },
    { label: "Meal Plan", to: "/meal-plans", icon: Salad, desc: "Personalized Ayurvedic diet" },
    { label: "Doctor Sessions", to: "/sessions", icon: Video, desc: "Book or join consultations" },
  ] as const;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-primary mb-2"><Sparkles className="h-4 w-4" /><span className="text-sm">Welcome back</span></div>
        <h1 className="text-3xl md:text-4xl font-display">Namaste, {name}</h1>
        <p className="text-muted-foreground mt-2">Here's a snapshot of your Ayurvedic wellness journey today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="bg-card rounded-2xl p-5 border border-border hover-lift">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${s.tint}`}><s.icon className="h-5 w-5" /></div>
            <div className="mt-4 text-3xl font-display">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="bg-card border border-border rounded-2xl p-6 hover-lift flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><l.icon className="h-6 w-6" /></div>
            <div>
              <div className="font-display text-lg">{l.label}</div>
              <div className="text-sm text-muted-foreground mt-1">{l.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-2"><Activity className="h-5 w-5 text-primary" /><h3 className="font-display text-lg">Today's Wellness Tip</h3></div>
        <p className="text-muted-foreground">Start your morning with warm water and a squeeze of lemon to kindle Agni (digestive fire). Follow with 10 minutes of pranayama to balance your doshas.</p>
      </div>
    </div>
  );
}
