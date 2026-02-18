import React from "react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck, FlaskConical, Zap, Layers,
  Building2, HardHat, PenLine, Factory, ArrowRight, CheckCircle
} from "lucide-react";

const HERO_IMG = "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80";

const STATS = [
  { number: "25+", label: "Years Combined Experience" },
  { number: "1,000+", label: "Projects & Tests Performed" },
  { number: "ASTM", label: "Accredited Standards" },
  { number: "AAMA", label: "Recognized Methods" },
];

const WHO_WE_HELP = [
  { icon: Building2, label: "Building Owners & Developers" },
  { icon: HardHat, label: "General Contractors" },
  { icon: PenLine, label: "Architects & Consultants" },
  { icon: Factory, label: "Manufacturers & Fabricators" },
];

const FEATURED_SERVICES = [
  {
    icon: ClipboardCheck,
    title: "Field Testing",
    desc: "On-site verification of windows, facades, curtain walls, and air barriers per ASTM and AAMA standards.",
    href: "/services/field-testing",
  },
  {
    icon: FlaskConical,
    title: "Lab Testing",
    desc: "Controlled laboratory performance testing for air leakage, water penetration, and structural capacity.",
    href: "/services/laboratory-testing",
  },
  {
    icon: Zap,
    title: "Electronic Leak Detection",
    desc: "Pinpoint membrane defects in roofs and plaza decks using low- and high-voltage testing methods.",
    href: "/services/electronic-leak-detection",
  },
  {
    icon: Layers,
    title: "Roof & Waterproofing",
    desc: "Flood and uplift testing for horizontal waterproofing assemblies on decks, parking structures, and rooftops.",
    href: "/services/roof-waterproofing-testing",
  },
];

const PROCESS_STEPS = [
  { n: "01", title: "Discovery", desc: "Define project goals, review drawings, establish test matrix." },
  { n: "02", title: "Plan", desc: "Select standards, test locations, and finalize schedule." },
  { n: "03", title: "Execute", desc: "Mobilize with calibrated equipment; conduct testing." },
  { n: "04", title: "Report", desc: "Clear findings, photographs, and pass/fail criteria." },
  { n: "05", title: "Support", desc: "Retesting, remediation guidance, and expert input." },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section
        className="relative min-h-[92vh] flex items-center"
        style={{ backgroundImage: `url('${HERO_IMG}')`, backgroundSize: "cover", backgroundPosition: "center" }}
        data-testid="home-hero"
      >
        <div className="absolute inset-0 bg-slate-900/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-32">
          <div className="flex items-center gap-3 mb-6 animate-fade-in">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">
              Accredited Lab & Field Testing
            </p>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight uppercase leading-[1.0] text-white font-barlow max-w-3xl animate-fade-in-up">
            Building Envelopes That Don&apos;t Leak.
          </h1>
          <p className="mt-6 text-base md:text-lg text-slate-300 max-w-xl leading-relaxed animate-fade-in-up delay-200">
            LIL provides accredited lab and field testing to keep your windows, facades, roofs, and waterproofing systems airtight, watertight, and performing as designed.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <Link
              to="/contact"
              className="btn-primary text-sm"
              data-testid="hero-request-testing-btn"
            >
              Request Testing
            </Link>
            <Link
              to="/services"
              className="btn-secondary text-sm"
              data-testid="hero-view-services-btn"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-slate-200" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-200">
            {STATS.map((s) => (
              <div key={s.label} className="px-8 py-10 flex flex-col gap-2">
                <span className="text-4xl md:text-5xl font-bold text-slate-900 font-barlow leading-none">{s.number}</span>
                <span className="text-xs font-medium uppercase tracking-widest text-slate-500 font-barlow">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="who-we-help-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">Who We Help</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-12">
            Built for Every Project Stakeholder
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {WHO_WE_HELP.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="border border-slate-200 bg-white p-8 hover:border-slate-900 transition-all duration-300 group"
                data-testid={`who-helps-${label.replace(/\s+/g, "-").toLowerCase()}`}
              >
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  className="text-sky-500 mb-4 group-hover:text-slate-900 transition-colors duration-300"
                />
                <p className="text-sm font-semibold text-slate-900 leading-snug font-barlow uppercase tracking-wide">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-20 md:py-28 bg-white" data-testid="featured-services-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">Our Services</p>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow">
                What We Test
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-slate-900 hover:text-sky-500 transition-colors font-barlow group"
              data-testid="view-all-services-link"
            >
              View All Services <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-slate-200">
            {FEATURED_SERVICES.map(({ icon: Icon, title, desc, href }, i) => (
              <Link
                key={href}
                to={href}
                className={`group p-8 hover:bg-slate-900 transition-all duration-300 ${i < 3 ? "border-r border-slate-200" : ""}`}
                data-testid={`service-card-${title.replace(/\s+/g, "-").toLowerCase()}`}
              >
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  className="text-sky-500 mb-6 group-hover:text-sky-400 transition-colors"
                />
                <h3 className="text-base font-bold uppercase tracking-wide text-slate-900 font-barlow mb-3 group-hover:text-white transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-300 transition-colors">
                  {desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-sky-500 group-hover:text-sky-400 font-barlow">
                  Learn More <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS TEASER */}
      <section className="py-20 md:py-28 bg-slate-900" data-testid="process-teaser-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">How We Work</p>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white font-barlow">
                A Clear, Proven Process
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-sky-400 hover:text-sky-300 transition-colors font-barlow group"
            >
              Full Process <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-0">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.n}
                className={`p-6 border-t-2 ${i === 0 ? "border-sky-500" : "border-slate-700"} hover:border-sky-500 transition-colors duration-300 group`}
              >
                <p className="text-xs font-mono text-slate-500 mb-3 group-hover:text-sky-400 transition-colors">{step.n}</p>
                <h4 className="text-sm font-bold uppercase tracking-wide text-white font-barlow mb-2">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 md:py-28 bg-sky-500" data-testid="cta-banner">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white font-barlow">
              Ready to Protect Your Building?
            </h2>
            <p className="mt-3 text-sky-100 text-base max-w-lg">
              Talk to an expert about your project's testing requirements. We'll help you build a scope and schedule.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 flex-shrink-0">
            <Link
              to="/contact"
              className="inline-flex bg-white text-sky-600 text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-slate-100 transition-colors font-barlow"
              data-testid="cta-request-testing-btn"
            >
              Request Testing
            </Link>
            <Link
              to="/services"
              className="inline-flex border border-white text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-white/10 transition-colors font-barlow"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* WHY LIL */}
      <section className="py-20 md:py-28 bg-white" data-testid="why-lil-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">Why LIL</p>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-8">
                Independent. Accredited. Precise.
              </h2>
              <div className="flex flex-col gap-5">
                {[
                  "Third-party independence — no products to sell, no remediation to upsell",
                  "ASTM and AAMA accredited testing methods across all service categories",
                  "Calibrated equipment with documented chain of custody",
                  "Clear, concise reports your team can act on immediately",
                  "Experienced technicians with deep building envelope expertise",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-sky-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <p className="text-sm text-slate-600 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link to="/about" className="btn-primary text-sm" data-testid="learn-about-us-btn">
                  Learn About Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8482865/pexels-photo-8482865.jpeg?w=800"
                  alt="LIL testing laboratory"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-sky-500 flex items-center justify-center">
                <p className="text-white text-xs font-bold uppercase tracking-wider text-center font-barlow leading-tight">
                  ASTM<br />Accredited
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
