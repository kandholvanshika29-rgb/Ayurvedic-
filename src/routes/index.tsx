import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Menu, X, Search, ShoppingBag, Sparkles, Brain, Leaf, Shield,
  Video, Truck, Star, Heart, Baby, Bone, Droplet, User2, Flower2,
  ChevronDown, Check, ArrowRight, Play, Apple, Quote, Facebook,
  Instagram, Twitter, Youtube, Mail, Phone, MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

import heroImg from "@/assets/hero-ayurveda.jpg";
import doc1 from "@/assets/doctor-1.jpg";
import doc2 from "@/assets/doctor-2.jpg";
import doc3 from "@/assets/doctor-3.jpg";
import doc4 from "@/assets/doctor-4.jpg";
import herbAshwa from "@/assets/herb-ashwagandha.jpg";
import herbTulsi from "@/assets/herb-tulsi.jpg";
import herbNeem from "@/assets/herb-neem.jpg";
import herbTurmeric from "@/assets/herb-turmeric.jpg";
import herbAmla from "@/assets/herb-amla.jpg";
import herbAloe from "@/assets/herb-aloe.jpg";
import prodOil from "@/assets/product-oil.jpg";
import prodChy from "@/assets/product-chyawanprash.jpg";
import prodTea from "@/assets/product-tea.jpg";
import prodCaps from "@/assets/product-capsules.jpg";
import prodSoap from "@/assets/product-soap.jpg";
import prodHoney from "@/assets/product-honey.jpg";
import test1 from "@/assets/testimonial-1.jpg";
import test2 from "@/assets/testimonial-2.jpg";
import test3 from "@/assets/testimonial-3.jpg";
import lifestyle from "@/assets/lifestyle-flatlay.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Online Ayurvedic Doctor Consultation & Herbal Medicine | NirogiTanman" },
      { name: "description", content: "Consult BAMS-certified Ayurvedic doctors online, take a free AI dosha test, and order lab-tested herbal medicines delivered across India." },
      { property: "og:title", content: "Online Ayurvedic Doctor Consultation & Herbal Medicine | NirogiTanman" },
      { property: "og:description", content: "Consult BAMS-certified Ayurvedic doctors online, take a free AI dosha test, and order lab-tested herbal medicines delivered across India." },
      { name: "twitter:title", content: "Online Ayurvedic Doctor Consultation & Herbal Medicine | NirogiTanman" },
      { name: "twitter:description", content: "Consult BAMS-certified Ayurvedic doctors online, take a free AI dosha test, and order lab-tested herbal medicines delivered across India." },
    ],
  }),
  component: Home,
});

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Products", href: "#products" },
  { label: "Health Plans", href: "#plans" },
  { label: "Herbs", href: "#herbs" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl shadow-[0_1px_20px_-10px_rgba(85,107,47,0.15)]">
      <div className="container-x mx-auto flex h-20 max-w-7xl items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[var(--shadow-soft)]">
            <Leaf className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            Nirogi<span className="text-primary">Tanman</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/auth" rel="nofollow" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Login
          </Link>
          <Link to="/dashboard" rel="nofollow">
            <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 h-11 shadow-[var(--shadow-soft)]">
              Dashboard
            </Button>
          </Link>
        </div>

        <button
          className="lg:hidden grid h-11 w-11 place-items-center rounded-xl border border-border bg-card"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-x mx-auto max-w-7xl py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="py-3 px-3 rounded-lg text-sm font-medium hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 pt-3 border-t border-border mt-2">
              <Link to="/auth" rel="nofollow" className="flex-1"><Button variant="outline" className="w-full rounded-full">Login</Button></Link>
              <Link to="/dashboard" rel="nofollow" className="flex-1"><Button className="w-full rounded-full bg-primary">Dashboard</Button></Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const badges = ["100% Natural", "AI Powered", "Certified Doctors", "Personalized Wellness"];
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_20%_20%,rgba(85,107,47,0.08),transparent),radial-gradient(ellipse_60%_60%_at_90%_80%,rgba(212,175,55,0.08),transparent)]" />
      <div className="container-x mx-auto max-w-7xl grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center py-16 lg:py-24">
        <div className="flex flex-col gap-8">
          <Badge className="w-fit rounded-full bg-primary/10 text-primary hover:bg-primary/15 border border-primary/15 px-4 py-1.5 font-medium gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> Ancient Wisdom · Modern AI
          </Badge>

          <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-[4.25rem] leading-[1.02] tracking-tight text-foreground">
            Consult Ayurvedic Doctors Online with <span className="italic text-primary">AI-Powered</span> Health Analysis
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Experience holistic wellness through online Ayurvedic consultation with certified vaidyas,
            personalized Ayurvedic treatment plans for your dosha, and lab-tested herbal medicine delivered across India.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button className="rounded-full h-14 px-7 bg-primary hover:bg-primary/90 text-primary-foreground text-base shadow-[var(--shadow-elegant)] group">
              Start Your Health Journey
              <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="rounded-full h-14 px-7 border-primary/25 text-primary hover:bg-primary/5 text-base bg-card">
              <Video className="h-4 w-4 mr-1" />
              Consult a Doctor
            </Button>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
            {badges.map((b) => (
              <div key={b} className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {b}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-to-tr from-primary/20 via-transparent to-[color:var(--gold)]/20 rounded-[2.5rem] blur-2xl" />
          <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-elegant)] border border-white/60">
            <img
              src={heroImg}
              alt="Online Ayurvedic doctor consultation and clinic with traditional herbs and oils"
              width={1600}
              height={1408}
              className="w-full h-[560px] lg:h-[640px] object-cover"
            />
          </div>

          {/* Floating stats */}
          <div className="absolute -left-2 sm:-left-6 top-10 glass-card rounded-2xl p-4 pr-5 flex items-center gap-3 animate-fade-in">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl font-semibold text-foreground">95%</div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Satisfaction</div>
            </div>
          </div>

          <div className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 glass-card rounded-2xl p-4 pr-5 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[color:var(--gold)] text-gold-foreground">
              <User2 className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl font-semibold">500+</div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Doctors</div>
            </div>
          </div>

          <div className="absolute left-6 -bottom-4 glass-card rounded-2xl p-4 pr-5 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-secondary-foreground">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl font-semibold">10,000+</div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Happy Patients</div>
            </div>
          </div>

          <div className="absolute -right-2 sm:right-8 -bottom-6 glass-card rounded-2xl p-4 pr-5 flex items-center gap-3 hidden sm:flex">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-foreground">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl font-semibold">100%</div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wide">Herbal</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
        <span className="h-1 w-1 rounded-full bg-primary" />
        {eyebrow}
      </div>
      <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function WhyChoose() {
  const features = [
    { icon: Brain, title: "AI Prakriti & Dosha Test Online", desc: "Personalized Prakriti analysis powered by intelligent diagnostics." },
    { icon: Shield, title: "Certified Ayurvedic Doctors", desc: "BAMS-certified vaidyas with decades of clinical experience." },
    { icon: Leaf, title: "Natural Herbal Medicine", desc: "100% pure, ethically sourced herbs from trusted Indian farms." },
    { icon: Sparkles, title: "Personalized Treatment", desc: "Doshas-based plans tailored to your body and lifestyle." },
    { icon: Video, title: "Secure Online Consultation", desc: "Private video sessions with end-to-end encryption." },
    { icon: Truck, title: "Medicine Home Delivery", desc: "Fast, discreet delivery of your herbal prescriptions." },
  ];
  return (
    <section className="py-24 bg-background" id="about">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why NirogiTanman"
          title={<>A premium Ayurvedic experience, <span className="italic text-primary">reimagined</span></>}
          subtitle="Six pillars of holistic care that bring together timeless Ayurvedic wisdom and modern technology."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="group hover-lift rounded-3xl bg-card border border-border p-8 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-2xl mb-3 text-foreground">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const doctors = [
  { img: doc1, name: "Dr. Arjun Sharma", spec: "Ayurvedic Skin Specialist", exp: "15+ years", rating: 4.9, fee: 599 },
  { img: doc2, name: "Dr. Meera Iyer", spec: "Ayurvedic Women's Health Doctor", exp: "12+ years", rating: 4.9, fee: 699 },
  { img: doc3, name: "Dr. Rajendra Nair", spec: "Panchakarma Specialist", exp: "22+ years", rating: 5.0, fee: 899 },
  { img: doc4, name: "Dr. Priya Kapoor", spec: "Ayurvedic Digestive Health Doctor", exp: "10+ years", rating: 4.8, fee: 549 },
];

const specialtyIcons = [
  { icon: Sparkles, label: "Skin" }, { icon: Heart, label: "Heart" },
  { icon: Droplet, label: "Diabetes" }, { icon: Flower2, label: "Women" },
  { icon: Leaf, label: "Digestive" }, { icon: User2, label: "Hair" },
  { icon: Bone, label: "Joints" }, { icon: Brain, label: "Mental" },
  { icon: Shield, label: "Panchakarma" }, { icon: Baby, label: "Child Care" },
];

function Doctors() {
  return (
    <section id="doctors" className="py-24 bg-section">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Meet Our Vaidyas"
          title={<>Consult BAMS-Certified <span className="italic text-primary">Ayurvedic Doctors</span> Online</>}
          subtitle="Consult India's most trusted BAMS-certified physicians, available online across 10 specializations."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {specialtyIcons.map((s) => (
            <button
              key={s.label}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((d) => (
            <div key={d.name} className="hover-lift group rounded-3xl bg-card border border-border overflow-hidden">
              <div className="relative">
                <img
                  src={d.img}
                  alt={`${d.name}, ${d.spec} for online Ayurvedic consultation`}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover"
                />
                <Badge className="absolute top-4 left-4 rounded-full bg-white/90 text-primary border-0 backdrop-blur-md font-medium gap-1.5 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Available Today
                </Badge>
                <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1.5">
                  <Star className="h-3.5 w-3.5 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                  <span className="text-xs font-semibold">{d.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-foreground">{d.name}</h3>
                <p className="text-primary text-sm font-medium mt-0.5">{d.spec}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border text-sm">
                  <span className="text-muted-foreground">{d.exp}</span>
                  <span className="font-display text-lg font-semibold text-foreground">₹{d.fee}</span>
                </div>
                <Button className="w-full mt-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Book Online Consultation
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const productCategories = [
  {
    title: "Pure Herbs",
    tagline: "Single-origin, ethically wild-harvested",
    products: [
      { img: herbAshwa, name: "Organic Ashwagandha Root Powder", alt: "Organic ashwagandha root powder for stress relief and sleep", desc: "Stress relief · Vitality · Better sleep", rating: 4.9, price: 449 },
      { img: herbTulsi, name: "Holy Tulsi Leaves", alt: "Pure holy tulsi leaves for immunity and respiratory wellness", desc: "Immunity · Respiratory wellness", rating: 4.8, price: 299 },
    ],
  },
  {
    title: "Natural Products",
    tagline: "Everyday wellness essentials",
    products: [
      { img: prodHoney, name: "Raw Wild Forest Honey", alt: "Raw wild forest honey for natural daily immunity", desc: "Raw · Unfiltered · Immunity", rating: 4.9, price: 649 },
      { img: prodTea, name: "Ayurvedic Herbal Tea for Digestion", alt: "Ayurvedic herbal tea for digestion and relaxation", desc: "Digestion · Calming · Aromatic", rating: 4.7, price: 379 },
      { img: prodSoap, name: "Neem Turmeric Herbal Soap", alt: "Handmade neem turmeric herbal soap for natural skin care", desc: "Neem · Turmeric · Tulsi", rating: 4.8, price: 249 },
      { img: prodChy, name: "Chyawanprash with 40+ Herbs for Immunity", alt: "Traditional chyawanprash with 40+ herbs for immunity", desc: "40+ herbs · Immunity booster", rating: 5.0, price: 899 },
    ],
  },
  {
    title: "Ayurvedic Medicines",
    tagline: "Doctor-formulated classical remedies",
    products: [
      { img: prodCaps, name: "Ashwagandha Capsules (60 caps, Vegan)", alt: "Vegan ashwagandha capsules for stress relief and energy", desc: "Adaptogen · 60 caps · Vegan", rating: 4.9, price: 549 },
      { img: prodOil, name: "Ayurvedic Joint Pain Relief Oil", alt: "Ayurvedic joint pain relief oil made with ten herbs", desc: "Pain relief · 10 herb blend", rating: 4.8, price: 699 },
    ],
  },
];

function Products() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Ayurvedic Marketplace"
          title={<>Buy <span className="italic text-primary">Ayurvedic Medicines</span> & Herbal Products Online</>}
          subtitle="From pure single herbs to doctor-formulated classical medicines — each product lab-tested for purity."
        />

        <div className="flex flex-col gap-16">
          {productCategories.map((cat) => (
            <div key={cat.title}>
              <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                <div>
                  <h3 className="font-display text-3xl text-foreground">{cat.title}</h3>
                  <p className="text-muted-foreground mt-1">{cat.tagline}</p>
                </div>
                <a href="#products" className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  View all <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cat.products.map((p) => (
                  <div key={p.name} className="hover-lift group rounded-3xl bg-card border border-border overflow-hidden flex flex-col">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img
                        src={p.img}
                        alt={p.alt}
                        width={900}
                        height={900}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2 py-1">
                        <Star className="h-3 w-3 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                        <span className="text-[11px] font-semibold">{p.rating}</span>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h4 className="font-display text-lg leading-tight text-foreground">{p.name}</h4>
                      <p className="text-muted-foreground text-sm mt-1 flex-1">{p.desc}</p>
                      <div className="flex items-center justify-between mt-4">
                        <span className="font-display text-xl font-semibold text-foreground">₹{p.price}</span>
                        <span className="text-xs text-muted-foreground line-through">₹{Math.round(p.price * 1.25)}</span>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" className="flex-1 rounded-full border-primary/25 text-primary hover:bg-primary/5 h-10">
                          <ShoppingBag className="h-4 w-4" />
                        </Button>
                        <Button className="flex-1 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-10">
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Basic Wellness",
    price: 499, period: "/mo",
    tagline: "For self-guided wellness",
    features: ["AI Health Report", "Diet Suggestions", "Monthly Health Tracking", "Herbal Recommendations"],
    highlighted: false,
  },
  {
    name: "Premium Care",
    price: 1499, period: "/mo",
    tagline: "Complete Ayurvedic care",
    features: ["Unlimited Doctor Consultations", "AI Health Monitoring", "Medicine Recommendations", "Unlimited AI Support", "Priority Delivery"],
    highlighted: true,
  },
  {
    name: "Family Health",
    price: 2499, period: "/mo",
    tagline: "Care for the whole family",
    features: ["Up to 5 Family Members", "20% Medicine Discount", "Family Health Monitoring", "Monthly Consultation"],
    highlighted: false,
  },
];

function HealthPlans() {
  return (
    <section id="plans" className="py-24 bg-section">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Health Plans"
          title={<>Ayurvedic <span className="italic text-primary">Health Plans</span> & Membership</>}
          subtitle="Membership plans designed to fit every stage of your Ayurvedic health journey."
        />
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl p-8 flex flex-col ${
                p.highlighted
                  ? "bg-primary text-primary-foreground shadow-[var(--shadow-elegant)] scale-[1.02] lg:scale-105 border border-primary"
                  : "bg-card border border-border"
              }`}
            >
              {p.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[color:var(--gold)] text-gold-foreground border-0 px-4 py-1 font-semibold gap-1">
                  <Sparkles className="h-3 w-3" /> Most Popular
                </Badge>
              )}
              <h3 className={`font-display text-2xl ${p.highlighted ? "text-primary-foreground" : "text-foreground"}`}>{p.name}</h3>
              <p className={`text-sm mt-1 ${p.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-sm">₹</span>
                <span className="font-display text-5xl font-semibold">{p.price}</span>
                <span className={`text-sm ${p.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{p.period}</span>
              </div>
              <ul className="mt-8 space-y-3.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full mt-0.5 ${
                      p.highlighted ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/10 text-primary"
                    }`}>
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className={p.highlighted ? "text-primary-foreground/95" : "text-foreground"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`mt-8 rounded-full h-12 ${
                  p.highlighted
                    ? "bg-[color:var(--gold)] hover:bg-[color:var(--gold)]/90 text-gold-foreground"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const herbs = [
  { img: herbAshwa, name: "Ashwagandha Benefits", alt: "Fresh ashwagandha roots and powder for stress and sleep support", sci: "Withania somnifera", benefits: "Stress relief, energy, sleep support", uses: "Powder, capsules, tea infusions" },
  { img: herbTulsi, name: "Tulsi Benefits for Immunity", alt: "Fresh holy tulsi leaves for immunity and respiratory health", sci: "Ocimum sanctum", benefits: "Immunity, respiratory health, calm", uses: "Leaves, tea, extracts" },
  { img: herbNeem, name: "Neem Benefits for Skin", alt: "Green neem leaves for skin health and natural detox", sci: "Azadirachta indica", benefits: "Skin health, detox, blood purifier", uses: "Powder, oil, capsules" },
  { img: herbTurmeric, name: "Turmeric Benefits and Uses", alt: "Golden turmeric roots and powder for joint and skin care", sci: "Curcuma longa", benefits: "Anti-inflammatory, joint & skin care", uses: "Powder, paste, golden milk" },
  { img: herbAmla, name: "Amla Benefits for Hair and Digestion", alt: "Fresh Indian gooseberry amla fruits for hair and digestion", sci: "Phyllanthus emblica", benefits: "Vitamin C, hair, digestion, immunity", uses: "Juice, powder, chyawanprash" },
  { img: herbAloe, name: "Aloe Vera Benefits", alt: "Fresh aloe vera leaves for skin healing and hydration", sci: "Aloe barbadensis", benefits: "Skin healing, digestion, hydration", uses: "Gel, juice, topical" },
];

function Herbs() {
  return (
    <section id="herbs" className="py-24 bg-background">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Herb Library"
          title={<>Ayurvedic Herbs and <span className="italic text-primary">Their Benefits</span></>}
          subtitle="Discover the sacred plants that form the backbone of Ayurvedic healing traditions."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {herbs.map((h) => (
            <div key={h.name} className="hover-lift group rounded-3xl bg-card border border-border overflow-hidden grid grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:grid-cols-[220px_1fr]">
              <div className="overflow-hidden bg-muted">
                <img
                  src={h.img}
                  alt={h.alt}
                  width={900}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col justify-center min-w-0">
                <h3 className="font-display text-2xl text-foreground">{h.name}</h3>
                <p className="italic text-sm text-primary mt-0.5">{h.sci}</p>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-muted-foreground shrink-0 min-w-[70px]">Benefits</span>
                    <span className="text-foreground/90">{h.benefits}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground shrink-0 min-w-[70px]">Uses</span>
                    <span className="text-foreground/90">{h.uses}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", title: "AI Prakriti & Dosha Test Online", desc: "Complete a guided Prakriti analysis to understand your dosha profile." },
  { n: "02", title: "Consult Ayurvedic Doctor", desc: "Meet a BAMS-certified vaidya via private video consultation." },
  { n: "03", title: "Personalized Treatment", desc: "Receive a plan tailored to your body, mind, and lifestyle." },
  { n: "04", title: "Order Herbal Medicines", desc: "Fresh, ethically sourced herbs delivered to your door." },
  { n: "05", title: "Track Health Progress", desc: "Monitor progress through continuous AI-powered insights." },
];

function HowItWorks() {
  return (
    <section className="py-24 bg-section relative overflow-hidden">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How It Works"
          title={<>Your path to <span className="italic text-primary">holistic wellness</span></>}
          subtitle="A simple, guided five-step journey from assessment to renewed vitality."
        />

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
          <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-elegant)] order-2 lg:order-1">
            <img
              src={lifestyle}
              alt="Ayurvedic herbs and oils with traditional mortar and preparation tools"
              width={1400}
              height={1000}
              loading="lazy"
              className="w-full h-full object-cover aspect-[7/5]"
            />
          </div>

          <ol className="relative order-1 lg:order-2">
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
            {steps.map((s) => (
              <li key={s.n} className="relative flex gap-6 pb-8 last:pb-0">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-card border border-border font-display text-lg font-semibold text-primary shadow-[var(--shadow-soft)]">
                  {s.n}
                </div>
                <div className="pt-2">
                  <h3 className="font-display text-xl text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground mt-1.5 leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { img: test1, name: "Priya Nair", role: "Wellness Enthusiast", rating: 5, review: "My chronic skin issues cleared up within three months. The AI assessment was spot-on and my doctor was incredibly attentive throughout." },
  { img: test2, name: "Rohan Malhotra", role: "Software Engineer", rating: 5, review: "Panchakarma at home felt impossible until NirogiTanman. The medicines arrived quickly and the doctor's follow-ups made all the difference." },
  { img: test3, name: "Sushma Reddy", role: "Retired Teacher", rating: 5, review: "At 62, my joint pain and sleep have transformed. The Family Plan lets me care for my grandchildren too. Truly a blessing." },
];

function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Patient Stories"
          title={<>Real people, <span className="italic text-primary">real healing</span></>}
          subtitle="Thousands of families across India trust NirogiTanman for their wellness journey."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="hover-lift rounded-3xl bg-card border border-border p-8 relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/10" strokeWidth={1.5} />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                ))}
              </div>
              <p className="text-foreground/85 leading-relaxed">"{t.review}"</p>
              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border">
                <img src={t.img} alt={`${t.name}, verified NirogiTanman Ayurvedic patient`} width={600} height={600} loading="lazy" className="h-12 w-12 rounded-full object-cover" />
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold text-foreground truncate">{t.name}</div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Shield className="h-3 w-3 text-primary" /> Verified Patient · {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const articles = [
  { img: blog1, category: "Herbs", title: "Ashwagandha Benefits for Stress: A Complete Guide", alt: "Ashwagandha root and herbal tea for natural stress relief", read: "5 min read" },
  { img: blog2, category: "Lifestyle", title: "How to Boost Immunity Naturally with Ayurveda", alt: "Ayurvedic herbs and spices that boost natural immunity", read: "7 min read" },
  { img: blog3, category: "Therapy", title: "What Is Panchakarma Treatment? A Beginner's Guide", alt: "Traditional Panchakarma Ayurvedic oil therapy setup", read: "9 min read" },
];

function Blog() {
  return (
    <section id="resources" className="py-24 bg-section">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Journal"
          title={<>Ayurvedic Health Tips & <span className="italic text-primary">Wellness Articles</span></>}
          subtitle="Insights, guides, and rituals from our team of Ayurvedic doctors and wellness experts."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <article key={a.title} className="hover-lift group rounded-3xl bg-card border border-border overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img src={a.img} alt={a.alt} width={1000} height={700} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground uppercase tracking-wider">
                  <span className="text-primary font-semibold">{a.category}</span>
                  <span>·</span>
                  <span>{a.read}</span>
                </div>
                <h3 className="font-display text-xl mt-3 text-foreground group-hover:text-primary transition-colors leading-snug">{a.title}</h3>
                <div className="mt-4 text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read article <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppDownload() {
  return (
    <section className="py-24 bg-background">
      <div className="container-x mx-auto max-w-7xl">
        <div className="rounded-[2.5rem] bg-primary text-primary-foreground p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary-foreground/5" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[color:var(--gold)]/10" />

          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <div>
              <Badge className="rounded-full bg-primary-foreground/15 text-primary-foreground border-0 gap-1.5 font-medium">
                <Sparkles className="h-3 w-3" /> Now on iOS & Android
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl mt-5 leading-tight">
                Ayurvedic wellness, always in your pocket
              </h2>
              <p className="mt-4 text-primary-foreground/80 text-lg max-w-lg">
                Book consultations, track your dosha balance, reorder medicines, and receive daily Ayurvedic rituals — all from the NirogiTanman app.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <button className="flex items-center gap-3 rounded-2xl bg-background text-foreground px-5 py-3 hover:opacity-90 transition-opacity">
                  <Play className="h-6 w-6 fill-foreground" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Get it on</div>
                    <div className="font-display text-lg leading-tight">Google Play</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 rounded-2xl bg-background text-foreground px-5 py-3 hover:opacity-90 transition-opacity">
                  <Apple className="h-7 w-7 fill-foreground" />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Download on the</div>
                    <div className="font-display text-lg leading-tight">App Store</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-[260px] h-[520px] rounded-[3rem] bg-gradient-to-br from-primary-foreground/10 to-primary-foreground/5 border-[10px] border-primary-foreground/20 shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-primary rounded-b-2xl z-10" />
                <div className="h-full w-full bg-background p-5 flex flex-col gap-4 pt-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Sample preview</div>
                      <div className="font-display text-lg text-foreground">Namaste, Guest</div>
                    </div>
                    <div className="h-9 w-9 rounded-full bg-primary/10 grid place-items-center">
                      <Leaf className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-primary text-primary-foreground p-4">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Example Dosha</div>
                    <div className="font-display text-2xl mt-1">Vata-Pitta</div>
                    <div className="mt-3 h-1.5 rounded-full bg-primary-foreground/20 overflow-hidden">
                      <div className="h-full w-3/4 bg-[color:var(--gold)]" />
                    </div>
                    <div className="text-[10px] mt-2 opacity-80">Balance today: 78%</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-muted p-3">
                      <Video className="h-4 w-4 text-primary mb-2" />
                      <div className="text-[11px] font-semibold text-foreground">Consult</div>
                    </div>
                    <div className="rounded-xl bg-muted p-3">
                      <ShoppingBag className="h-4 w-4 text-primary mb-2" />
                      <div className="text-[11px] font-semibold text-foreground">Shop</div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-border p-3 flex items-center gap-3">
                    <img src={herbAshwa} alt="Organic ashwagandha herbal supplement reminder in NirogiTanman app" className="h-10 w-10 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-foreground truncate">Ashwagandha</div>
                      <div className="text-[10px] text-muted-foreground">Take after dinner</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "What is Ayurvedic treatment and how does it work?", a: "Ayurveda is a 5,000-year-old system of natural healing rooted in India. It personalizes wellness through your unique constitution (dosha), using herbs, diet, lifestyle, and therapies to restore balance." },
  { q: "How does online Ayurvedic doctor consultation work?", a: "You book a slot with a BAMS-certified vaidya, complete a short intake form, and meet on a secure encrypted video call. A written treatment plan is shared afterwards in your dashboard." },
  { q: "Are Ayurvedic medicines safe and lab-tested?", a: "Every batch is tested at NABL-accredited labs for purity, heavy metals, and microbial safety. We source directly from certified organic farms across India." },
  { q: "What is included in a Health Plan?", a: "Plans range from AI-guided wellness reports to unlimited doctor consultations and medicine discounts. Each plan includes personalized dosha tracking and priority support." },
  { q: "How fast is medicine delivery?", a: "Metro cities receive orders within 24–48 hours. Other pin codes are typically served within 3–5 business days, with tracking at every step." },
];

function FAQ() {
  return (
    <section className="py-24 bg-section">
      <div className="container-x mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions, <span className="italic text-primary">answered</span></>}
          subtitle="Everything you need to know about Ayurveda, consultations, and our services."
        />
        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-6 data-[state=open]:shadow-[var(--shadow-soft)] data-[state=open]:border-primary/30"
            >
              <AccordionTrigger className="font-display text-lg text-foreground hover:no-underline py-5 text-left">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { title: "Company", links: ["About Us", "Our Doctors", "Careers", "Press", "Contact"] },
    { title: "Explore", links: ["Products", "Herbs Library", "Health Plans", "Consultations", "Resources"] },
    { title: "Support", links: ["Help Center", "Track Order", "Shipping", "Returns", "Privacy Policy"] },
  ];
  return (
    <footer id="contact" className="bg-primary text-primary-foreground pt-20 pb-8">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr] gap-10 lg:gap-12 pb-14 border-b border-primary-foreground/15">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-foreground/15 text-primary-foreground">
                <Leaf className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-semibold">NirogiTanman</span>
            </div>
            <p className="mt-5 text-primary-foreground/75 leading-relaxed text-sm max-w-sm">
              A premium AI-powered Ayurvedic healthcare platform bringing ancient wisdom, certified doctors, and natural remedies together in one trusted place.
            </p>
            <p className="mt-3 text-xs text-primary-foreground/70 leading-relaxed max-w-sm">
              Online Ayurvedic Consultation | Herbal Medicine | Ayurvedic Health Plans | Dosha Test
            </p>
            <div className="mt-6 space-y-2 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2.5"><Mail className="h-4 w-4" /> hello@nirogitanman.com</div>
              <div className="flex items-center gap-2.5"><Phone className="h-4 w-4" /> +91 98765 43210</div>
              <div className="flex items-center gap-2.5"><MapPin className="h-4 w-4" /> Bengaluru · Mumbai · Delhi</div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-display text-base font-semibold mb-5">{c.title}</h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-base font-semibold mb-5">Newsletter</h4>
            <p className="text-sm text-primary-foreground/70">Ayurvedic wisdom, delivered monthly. No spam, ever.</p>
            <form className="mt-5 flex flex-col gap-2.5" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@example.com"
                className="rounded-full bg-primary-foreground/10 border border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-[color:var(--gold)]"
              />
              <Button className="rounded-full bg-[color:var(--gold)] hover:bg-[color:var(--gold)]/90 text-gold-foreground h-11">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-8">
          <p className="text-xs text-primary-foreground/60">© 2026 NirogiTanman Wellness Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-primary-foreground/60">
            <a href="#" className="hover:text-primary-foreground">Terms</a>
            <a href="#" className="hover:text-primary-foreground">Privacy</a>
            <a href="#" className="hover:text-primary-foreground">Cookies</a>
          </div>
          <div className="flex items-center gap-2">
            {[Facebook, Instagram, Twitter, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 hover:bg-[color:var(--gold)] hover:text-gold-foreground transition-colors">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <WhyChoose />
        <Doctors />
        <Products />
        <HealthPlans />
        <Herbs />
        <HowItWorks />
        <Testimonials />
        <Blog />
        <AppDownload />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
