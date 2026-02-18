import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import {
  Building2, Hospital, GraduationCap, Home, Factory, ArrowRight
} from "lucide-react";

const SECTORS = [
  {
    icon: Building2,
    title: "Commercial Offices & Mixed-Use",
    desc: "High-rise and mid-rise office buildings, hotels, and mixed-use developments requiring comprehensive envelope performance verification.",
  },
  {
    icon: Hospital,
    title: "Healthcare & Laboratories",
    desc: "Hospitals, medical offices, and research laboratories where envelope performance directly affects indoor air quality and operational continuity.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "K–12 schools, universities, and campus buildings where long-term durability and low maintenance are essential priorities.",
  },
  {
    icon: Home,
    title: "Residential & Multifamily",
    desc: "Luxury high-rise, mid-rise, and podium residential buildings where envelope failures generate warranty claims and litigation.",
  },
  {
    icon: Factory,
    title: "Industrial & Special Structures",
    desc: "Industrial facilities, data centers, water towers, and specialized structures with unique envelope performance requirements.",
  },
];

const PROJECTS = [
  {
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    name: "Downtown Office Tower",
    location: "Chicago, IL",
    type: "Commercial Office — 42 Floors",
    services: ["Field water testing (ASTM E1105)", "Air leakage testing (ASTM E783)", "Curtain wall QC inspections"],
    outcome:
      "Identified water infiltration at curtain wall-to-slab interfaces prior to commissioning, enabling targeted repairs before occupancy and avoiding major post-turnover claims.",
  },
  {
    image: "https://images.pexels.com/photos/2879092/pexels-photo-2879092.jpeg?w=800",
    name: "Regional Medical Center",
    location: "New York, NY",
    type: "Healthcare Facility — 280,000 SF",
    services: ["Electronic leak detection (ASTM D7877)", "Roof flood testing (ASTM D5957)", "Facade forensic investigation"],
    outcome:
      "Located membrane defects in the plaza deck waterproofing system before permanent pavers were installed, preventing costly structural remediation in a critical care environment.",
  },
  {
    image: "https://images.unsplash.com/photo-1769040344728-9c54069d9126?w=800&q=80",
    name: "University Science Building",
    location: "Boston, MA",
    type: "Educational — LEED Gold Target",
    services: ["Whole building airtightness (ASTM E779)", "Air barrier field testing (ASTM E1186)", "Commissioning support"],
    outcome:
      "Verified building airtightness to ASHRAE 90.1 standards, confirming energy code compliance and supporting LEED certification with documented third-party test results.",
  },
  {
    image: "https://images.unsplash.com/photo-1765202709630-e981ecc6bb2a?w=800&q=80",
    name: "Luxury Residential Tower",
    location: "Miami, FL",
    type: "Residential High-Rise — 320 Units",
    services: ["Pre-occupancy field testing (ASTM E1105)", "Window and door QC (ASTM E783)", "Storefront water testing (AAMA 501.2)"],
    outcome:
      "Pre-occupancy testing identified 12 window installations requiring adjustment, eliminating post-turnover warranty callbacks and resolving contractor disputes with documented test data.",
  },
];

export default function Sectors() {
  return (
    <div>
      <PageHero
        eyebrow="Sectors & Projects"
        title="We Work Across Every Building Type"
        subtitle="LIL serves building owners, contractors, and design professionals across a full range of commercial, institutional, residential, and specialized projects."
      />

      {/* WHO WE SERVE */}
      <section className="py-20 md:py-28 bg-white" data-testid="who-we-serve-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">Building Sectors</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-12">
            Who We Serve
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border border-slate-200 bg-slate-50 p-8 hover:border-slate-900 hover:bg-white transition-all duration-300 group"
                data-testid={`sector-card-${title.replace(/\s+/g, "-").toLowerCase().slice(0, 20)}`}
              >
                <Icon size={26} strokeWidth={1.5} className="text-sky-500 mb-5 group-hover:text-slate-900 transition-colors" />
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900 font-barlow mb-3">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE PROJECTS */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="sample-projects-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">Sample Projects</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-12">
            Representative Engagements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, i) => (
              <div
                key={i}
                className="border border-slate-200 bg-white hover:border-slate-900 transition-all duration-300 overflow-hidden"
                data-testid={`project-card-${i}`}
              >
                <div className="aspect-[16/7] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-wide text-slate-900 font-barlow">{project.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 font-barlow uppercase tracking-wide">{project.location}</p>
                    </div>
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1.5 border border-slate-200 flex-shrink-0 whitespace-nowrap">
                      {project.type.split("—")[0].trim()}
                    </span>
                  </div>
                  <div className="mb-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 font-barlow">Services Performed</p>
                    <ul className="flex flex-col gap-1.5">
                      {project.services.map((s, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-sky-500 rounded-full flex-shrink-0" />
                          <span className="text-xs text-slate-600">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-l-2 border-sky-500 pl-4">
                    <p className="text-sm text-slate-700 leading-relaxed italic">"{project.outcome}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white font-barlow mb-2">
              Working on a Similar Project?
            </h2>
            <p className="text-slate-400 text-sm">Contact us to discuss how LIL can support your specific building type and phase.</p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 inline-flex bg-sky-500 text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-sky-600 transition-colors font-barlow"
            data-testid="sectors-cta-btn"
          >
            Request Testing
          </Link>
        </div>
      </section>
    </div>
  );
}
