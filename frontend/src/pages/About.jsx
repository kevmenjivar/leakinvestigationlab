import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { CheckCircle, Target, ShieldCheck, FileText, ArrowRight } from "lucide-react";

const WHAT_WE_DO = [
  {
    icon: FileText,
    title: "Independent Performance Testing",
    desc: "Lab and field testing to verify air, water, and structural performance — no conflicts of interest.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control Inspections",
    desc: "On-site QC during construction to confirm correct installation before issues become problems.",
  },
  {
    icon: Target,
    title: "Forensic Leak Investigation",
    desc: "Systematic diagnostic testing and analysis to identify root causes and inform remedial strategies.",
  },
  {
    icon: CheckCircle,
    title: "Technical Documentation",
    desc: "Concise reports with findings, photographs, and recommendations for compliance and disputes.",
  },
];

const WHY_IT_MATTERS = [
  {
    title: "Reduced Risk",
    desc: "Verified envelope performance reduces the risk of water damage, mold growth, and occupant health issues.",
  },
  {
    title: "Energy & Comfort",
    desc: "Confirmed airtightness and watertightness directly improve energy performance and occupant comfort.",
  },
  {
    title: "Compliance Verification",
    desc: "Documented test results provide defensible proof of compliance with project specifications, codes, and standards.",
  },
];

const OUR_APPROACH = [
  {
    n: "01",
    title: "Goal-First",
    desc: "We start by understanding the project, the risks, and what a successful outcome looks like for your team.",
  },
  {
    n: "02",
    title: "Standards-Based",
    desc: "Every test is conducted per ASTM, AAMA, and related industry protocols — no improvisation, no shortcuts.",
  },
  {
    n: "03",
    title: "Clear Reporting",
    desc: "Our reports are concise, well-photographed, and written for both technical and non-technical audiences.",
  },
];

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About LIL"
        title="Building Envelope Specialists"
        subtitle="LIL is a building envelope field services and testing laboratory focused on the air, water, and structural performance of facades, fenestration, and waterproofing systems."
      />

      {/* WHO WE ARE */}
      <section className="py-20 md:py-28 bg-white" data-testid="who-we-are-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">Who We Are</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-6">
                An Independent Testing Laboratory
              </h2>
              <div className="flex flex-col gap-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Leak Investigation Laboratories (LIL) is a building envelope testing and field services company dedicated to the performance verification of facades, fenestration systems, roofing, and waterproofing assemblies.
                </p>
                <p>
                  We operate as a fully independent third party — with no products to sell and no remediation work to recommend. Our sole focus is delivering accurate, defensible test results and technically grounded findings that help owners, contractors, and design professionals make confident decisions.
                </p>
                <p>
                  From laboratory performance testing for manufacturers to complex forensic investigations for occupied buildings, LIL brings rigorous methodology and deep building envelope expertise to every engagement.
                </p>
              </div>
              <div className="mt-8">
                <Link to="/contact" className="btn-primary text-sm" data-testid="about-contact-btn">
                  Talk to an Expert
                </Link>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8470035/pexels-photo-8470035.jpeg?w=900"
                alt="LIL building envelope testing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="what-we-do-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">What We Do</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-12">
            At a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-slate-200">
            {WHAT_WE_DO.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`p-8 bg-white hover:border-slate-900 transition-all duration-300 ${i < 3 ? "border-r border-slate-200" : ""}`}
                data-testid={`what-we-do-card-${i}`}
              >
                <Icon size={26} strokeWidth={1.5} className="text-sky-500 mb-5" />
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900 font-barlow mb-3">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="py-20 md:py-28 bg-slate-900" data-testid="why-it-matters-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">Why It Matters</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white font-barlow mb-12">
            The Cost of Getting It Wrong Is High
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {WHY_IT_MATTERS.map(({ title, desc }, i) => (
              <div
                key={title}
                className={`p-10 border-t-2 border-slate-700 hover:border-sky-500 transition-all duration-300 group ${i < 2 ? "" : ""}`}
                data-testid={`why-matters-card-${i}`}
              >
                <p className="text-xs font-mono text-slate-500 mb-4 group-hover:text-sky-400 transition-colors">0{i + 1}</p>
                <h3 className="text-xl font-bold uppercase tracking-wide text-white font-barlow mb-4">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-20 md:py-28 bg-white" data-testid="our-approach-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">Our Approach</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-6">
                Systematic. Standards-Based. Clear.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                We approach every project with the same disciplined methodology — understand the goal first, apply the right standard, and deliver findings your team can act on.
              </p>
            </div>
            <div className="flex flex-col gap-0">
              {OUR_APPROACH.map(({ n, title, desc }, i) => (
                <div
                  key={n}
                  className={`flex gap-6 py-8 ${i < OUR_APPROACH.length - 1 ? "border-b border-slate-200" : ""}`}
                  data-testid={`approach-step-${n}`}
                >
                  <span className="text-xs font-mono text-sky-500 flex-shrink-0 mt-1">{n}</span>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide text-slate-900 font-barlow mb-2">{title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-500 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-2xl font-bold uppercase tracking-tight text-white font-barlow">
            Ready to discuss your project?
          </p>
          <div className="flex gap-4">
            <Link to="/contact" className="inline-flex bg-white text-sky-600 text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-slate-100 transition-colors font-barlow" data-testid="about-cta-btn">
              Request Testing
            </Link>
            <Link to="/services" className="inline-flex items-center gap-2 text-white text-xs uppercase tracking-widest font-bold hover:underline transition-colors font-barlow">
              View Services <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
