import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Search, ChevronRight, ChevronDown, Leaf, Users, Sparkles, HeartPulse,
  Utensils, ShieldCheck, Wind, Bone, Brain, Eye, MoreHorizontal,
  ChevronLeft, ChevronRight as ChevRight, Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import doc1 from "@/assets/doctor-1.jpg";
import doc2 from "@/assets/doctor-2.jpg";
import doc3 from "@/assets/doctor-3.jpg";
import doc4 from "@/assets/doctor-4.jpg";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Ayurvedic Doctors — NirogiTanman" },
      { name: "description", content: "Find expert Ayurvedic doctors for natural and holistic healing across skin, heart, digestion, immunity and more." },
      { property: "og:title", content: "Ayurvedic Doctors — NirogiTanman" },
      { property: "og:description", content: "Consult verified Ayurvedic specialists online. Book personalized natural treatment sessions with NirogiTanman." },
    ],
  }),
  component: DoctorsPage,
});

const specializations = [
  { label: "All Specializations", icon: Users },
  { label: "Skin", icon: Sparkles },
  { label: "Heart", icon: HeartPulse },
  { label: "Digestive Health", icon: Utensils },
  { label: "Immunity", icon: ShieldCheck },
  { label: "Respiratory", icon: Wind },
  { label: "Bone & Joint", icon: Bone },
  { label: "Mental Wellness", icon: Brain },
  { label: "Eye Care", icon: Eye },
  { label: "Other Categories", icon: MoreHorizontal },
];

const baseDoctors = [
  { name: "Dr. Anirudh Sharma", degree: "BAMS, MD (Ayurveda)", spec: "Panchakarma Specialist", img: doc1, category: "Skin", exp: "15+ years", fee: 599, rating: 4.9, available: true },
  { name: "Dr. Meera Joshi", degree: "BAMS, MS (Ayurveda)", spec: "Ayurvedic Gynecology", img: doc2, category: "Immunity", exp: "12+ years", fee: 699, rating: 4.9, available: true },
  { name: "Dr. Raghav Verma", degree: "BAMS, MD (Kayachikitsa)", spec: "Chronic & Lifestyle Disorders", img: doc3, category: "Heart", exp: "18+ years", fee: 799, rating: 5.0, available: true },
  { name: "Dr. Kavya Nair", degree: "BAMS, MD (Dravyaguna)", spec: "Herbal Medicine & Natural Healing", img: doc4, category: "Digestive Health", exp: "10+ years", fee: 549, rating: 4.8, available: true },
  { name: "Dr. Vivek Patil", degree: "BAMS, MD (Shalakya Tantra)", spec: "ENT, Head & Neck Disorders", img: doc1, category: "Eye Care", exp: "14+ years", fee: 649, rating: 4.7, available: false },
];

function DoctorsPage() {
  const [active, setActive] = useState("All Specializations");
  const [query, setQuery] = useState("");

  const doctors = useMemo(() => {
    const list = [...baseDoctors, ...baseDoctors]; // 10 cards like mockup
    return list.filter((d) => {
      const matchesSpec = active === "All Specializations" || d.category === active;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q ||
        d.name.toLowerCase().includes(q) ||
        d.spec.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q);
      return matchesSpec && matchesQuery;
    });
  }, [active, query]);

  return (
    <div className="min-h-screen bg-[var(--section)]">
      {/* Top brand bar */}
      <header className="bg-primary text-primary-foreground">
        <div className="container-x mx-auto max-w-7xl flex h-20 items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2 rounded-2xl bg-background px-4 py-2 shadow-[var(--shadow-soft)]">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
              <Leaf className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg text-foreground">NirogiTanman</span>
              <span className="block text-[11px] text-muted-foreground -mt-0.5">Rooted in Ayurveda</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className="opacity-90 hover:opacity-100">Home</Link>
            <a href="/#about" className="opacity-90 hover:opacity-100">About Us</a>
            <span className="relative opacity-100">
              Doctors
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary-foreground/80 rounded-full" />
            </span>
            <a href="/#products" className="opacity-90 hover:opacity-100">Products</a>
            <a href="/#plans" className="opacity-90 hover:opacity-100">Health Plans</a>
            <a href="/#herbs" className="opacity-90 hover:opacity-100">Herbs</a>
            <a href="/#resources" className="opacity-90 hover:opacity-100">Blog</a>
            <a href="/#contact" className="opacity-90 hover:opacity-100">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/auth" rel="nofollow">
              <Button variant="outline" className="rounded-full border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary h-10 px-5">Login</Button>
            </Link>
            <Link to="/auth" rel="nofollow">
              <Button className="rounded-full bg-background text-primary hover:bg-background/90 h-10 px-5">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Page heading */}
      <section className="container-x mx-auto max-w-7xl pt-10 pb-6">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-4xl md:text-5xl text-foreground">Doctors</h1>
          <Leaf className="h-7 w-7 text-primary -mt-2" />
        </div>
        <p className="mt-2 text-muted-foreground">Find expert Ayurvedic doctors for natural and holistic healing.</p>
      </section>

      <section className="container-x mx-auto max-w-7xl pb-16 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="bg-card rounded-2xl border border-border p-4 h-fit shadow-[var(--shadow-soft)]">
          <h2 className="font-display text-xl px-2 pt-2 pb-3 border-b border-border">Specializations</h2>
          <ul className="mt-2 space-y-1">
            {specializations.map((s) => {
              const isActive = active === s.label;
              return (
                <li key={s.label}>
                  <button
                    onClick={() => setActive(s.label)}
                    className={`group w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition
                      ${isActive ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-muted"}`}
                  >
                    <span className={`grid h-8 w-8 place-items-center rounded-lg
                      ${isActive ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
                      <s.icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="flex-1 text-left">{s.label}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Main */}
        <div>
          {/* Search + Sort */}
          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctors, conditions or specializations..."
                className="w-full h-12 rounded-2xl border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <button className="h-12 rounded-2xl border border-border bg-card px-5 text-sm inline-flex items-center gap-2">
              Sort by: <span className="text-primary font-medium">Relevance</span>
              <ChevronDown className="h-4 w-4 text-primary" />
            </button>
          </div>

          {/* Doctor grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {doctors.map((d, i) => (
              <article key={i} className="group rounded-3xl bg-card border border-border overflow-hidden hover-lift shadow-[var(--shadow-soft)]">
                <div className="relative">
                  <img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover"
                  />
                  {d.available && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-primary">
                      <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      Available Today
                    </span>
                  )}
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1.5">
                    <Star className="h-3.5 w-3.5 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                    <span className="text-xs font-semibold">{d.rating}</span>
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-foreground">{d.name}</h3>
                  <p className="text-primary text-sm font-medium mt-0.5">{d.spec}</p>
                  <p className="text-xs text-muted-foreground mt-1">{d.degree}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border text-sm">
                    <span className="text-muted-foreground">{d.exp}</span>
                    <span className="font-display text-lg font-semibold text-foreground">₹{d.fee}</span>
                  </div>
                  <Link to="/auth" rel="nofollow">
                    <Button className="w-full mt-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-11">
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-10 flex items-center justify-center gap-2">
            <button className="h-9 w-9 grid place-items-center rounded-full border border-border bg-card text-muted-foreground hover:text-primary">
              <ChevronLeft className="h-4 w-4" />
            </button>
            {[1, 2, 3, 4].map((p) => (
              <button
                key={p}
                className={`h-9 w-9 grid place-items-center rounded-full text-sm font-medium transition
                  ${p === 1 ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]" : "border border-border bg-card text-foreground hover:text-primary"}`}
              >
                {p}
              </button>
            ))}
            <button className="h-9 w-9 grid place-items-center rounded-full border border-border bg-card text-primary">
              <ChevRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
