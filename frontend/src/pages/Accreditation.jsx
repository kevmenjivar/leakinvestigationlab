import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { Shield, Award, HardHat, ArrowRight } from "lucide-react";

const STANDARDS_GROUPS = [
  {
    category: "Fenestration & Facade — Field Testing",
    standards: [
      { code: "ASTM E1105", full: "Standard Test Method for Field Determination of Water Penetration of Installed Exterior Windows, Skylights, Doors, and Curtain Walls by Uniform or Cyclic Static Air Pressure Difference" },
      { code: "ASTM E783", full: "Standard Test Method for Field Measurement of Air Leakage Through Installed Exterior Windows and Doors" },
      { code: "ASTM E1186", full: "Standard Practices for Air Leakage Site Detection in Building Envelopes and Air Barrier Systems" },
      { code: "AAMA 501.2", full: "Quality Assurance and Diagnostic Water Leakage Field Check of Installed Storefronts, Curtain Walls, and Sloped Glazing Systems" },
      { code: "AAMA 511", full: "Diagnostic Water Infiltration Investigation of Installed Fenestration" },
    ],
  },
  {
    category: "Fenestration — Laboratory Testing",
    standards: [
      { code: "ASTM E283", full: "Standard Test Method for Determining Rate of Air Leakage Through Exterior Windows, Curtain Walls, and Doors Under Specified Pressure Differences" },
      { code: "ASTM E330", full: "Standard Test Method for Structural Performance of Exterior Windows, Doors, Skylights and Curtain Walls by Uniform Static Air Pressure Difference" },
      { code: "ASTM E331", full: "Standard Test Method for Water Penetration of Exterior Windows, Skylights, Doors, and Curtain Walls by Uniform Static Air Pressure Difference" },
      { code: "NAFS", full: "North American Fenestration Standard — Performance Classification, Testing, and Compliance for Windows, Skylights, and Doors" },
    ],
  },
  {
    category: "Waterproofing & Roofing",
    standards: [
      { code: "ASTM D7877", full: "Standard Guide for Electronic Methods for Detecting and Locating Leaks in Waterproof Membranes" },
      { code: "ASTM D5957", full: "Standard Guide for Flood Testing Horizontal Waterproofing Installations" },
      { code: "ASTM E907", full: "Standard Test Method for Field Testing Uplift Resistance of Adhered Membrane Roofing Systems" },
    ],
  },
  {
    category: "Masonry & Wall Systems",
    standards: [
      { code: "ASTM C1601", full: "Standard Test Method for Field Determination of Water Penetration of Masonry Wall Surfaces" },
      { code: "ASTM C1715", full: "Standard Test Method for Evaluation of Water Leakage Performance of Masonry Wall Drainage Systems" },
      { code: "ASTM E514", full: "Standard Test Method for Water Penetration and Leakage Through Masonry" },
      { code: "ASTM E2128", full: "Standard Guide for Evaluating Water Leakage of Building Walls" },
      { code: "NCMA CMU-WR", full: "Concrete Masonry Association Test Methods for Water Repellency of Concrete Masonry Units (CMU-WR1, WR2, WR3)" },
    ],
  },
  {
    category: "Building Airtightness",
    standards: [
      { code: "ASTM E779", full: "Standard Test Method for Determining Air Leakage Rate by Fan Pressurization" },
      { code: "ASTM E1827", full: "Standard Test Methods for Determining Airtightness of Buildings Using an Orifice Blower Door" },
      { code: "ASTM E2357", full: "Standard Test Method for Determining Air Leakage of Air Barrier Assemblies" },
      { code: "ASHRAE 90.1", full: "Energy Standard for Buildings Except Low-Rise Residential Buildings — Air Barrier Compliance" },
    ],
  },
];

const QUALITY_ITEMS = [
  {
    title: "Equipment Calibration",
    desc: "All test equipment used by LIL is maintained in calibration per manufacturer specifications and applicable standard requirements. Calibration records are maintained and available for review as part of any test report.",
  },
  {
    title: "Technician Training",
    desc: "LIL technicians are trained in the applicable ASTM and AAMA test methods and maintain current knowledge through ongoing professional development. Testing is conducted under the supervision of qualified, experienced personnel.",
  },
  {
    title: "Independent Third-Party Status",
    desc: "LIL operates as a fully independent testing laboratory. We have no affiliation with product manufacturers, installation contractors, or remediation firms. Our findings represent objective, unbiased measurements.",
  },
  {
    title: "Documentation & Records",
    desc: "All test reports are signed and dated by the responsible technician. Field records, calibration documentation, and raw data are retained to support report traceability and audit requirements.",
  },
];

const SAFETY_STANDARDS = [
  { code: "OSHA CFR 29 – 1910.66", desc: "Powered Platforms, Man Lifts, and Vehicle-Mounted Work Platforms" },
  { code: "OSHA CFR 29 – 1910.28", desc: "Duty to Have Fall Protection" },
  { code: "OSHA CFR 29 – 1926.451", desc: "Scaffolding Requirements" },
  { code: "ANSI/SIA Z359", desc: "Fall Protection — Harnesses, Lanyards, and Lifelines" },
  { code: "ANSI A120.1", desc: "Safety Requirements for Permanent Powered Platforms" },
  { code: "ANSI/IWCA I-14", desc: "Rope Descent System Safety" },
];

export default function Accreditation() {
  return (
    <div>
      <PageHero
        eyebrow="Accreditation & Standards"
        title="Testing to the Standards That Matter"
        subtitle="LIL conducts all testing per ASTM, AAMA, and related industry protocols — the same standards referenced in project specifications, building codes, and legal proceedings."
      />

      {/* STANDARDS LIST */}
      <section className="py-20 md:py-28 bg-white" data-testid="standards-list-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">Testing Standards</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-12">
            Standards by Category
          </h2>
          <div className="flex flex-col gap-12">
            {STANDARDS_GROUPS.map(({ category, standards }) => (
              <div key={category} data-testid={`standards-group-${category.replace(/\s+/g, "-").toLowerCase().slice(0, 20)}`}>
                <h3 className="text-sm font-bold uppercase tracking-widest text-sky-600 font-barlow mb-5 pb-3 border-b border-slate-200">
                  {category}
                </h3>
                <div className="flex flex-col gap-3">
                  {standards.map((std) => (
                    <div
                      key={std.code}
                      className="flex flex-col sm:flex-row gap-4 p-5 border border-slate-200 hover:border-slate-900 transition-colors duration-200 bg-slate-50"
                      data-testid={`std-${std.code.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <span className="font-mono text-xs bg-slate-900 text-white px-3 py-1.5 font-bold tracking-wide self-start flex-shrink-0">
                        {std.code}
                      </span>
                      <p className="text-sm text-slate-600 leading-relaxed">{std.full}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY MANAGEMENT */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="quality-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">Quality Management</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-5">
                How We Ensure Quality
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quality at LIL is built into the process — not added on at the end. From equipment calibration to report review, every step is designed to produce accurate, defensible results.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Award size={20} className="text-sky-500" strokeWidth={1.5} />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-700 font-barlow">Independent & Unbiased</span>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {QUALITY_ITEMS.map(({ title, desc }) => (
                <div
                  key={title}
                  className="border border-slate-200 bg-white p-7 hover:border-slate-900 transition-colors"
                  data-testid={`quality-${title.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  <h4 className="text-sm font-bold uppercase tracking-wide text-slate-900 font-barlow mb-3">{title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="py-20 md:py-28 bg-slate-900" data-testid="safety-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">Safety Compliance</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white font-barlow mb-6">
                Safety at Height & On-Site
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Many building envelope tests require work at height, from swing stages and man lifts to rope descent systems. LIL maintains strict compliance with OSHA and ANSI safety standards for all aerial access and exterior work.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Our technicians are trained in applicable fall protection, aerial access, and scaffolding requirements. Safety documentation is maintained for every project engagement.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <HardHat size={20} className="text-sky-400" strokeWidth={1.5} />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-300 font-barlow">OSHA Compliant Operations</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {SAFETY_STANDARDS.map((s) => (
                <div
                  key={s.code}
                  className="flex gap-4 border border-slate-700 p-5 hover:border-slate-500 transition-colors"
                  data-testid={`safety-std-${s.code.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  <span className="font-mono text-[10px] bg-sky-500 text-white px-2 py-1.5 font-bold self-start flex-shrink-0">
                    {s.code.split("–")[0].trim()}
                  </span>
                  <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-500 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white font-barlow mb-2">
              Questions About Our Standards?
            </h2>
            <p className="text-sky-100 text-sm">
              Contact LIL to discuss the specific standards applicable to your project.
            </p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 inline-flex bg-white text-sky-600 text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-slate-100 transition-colors font-barlow"
            data-testid="accreditation-cta-btn"
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </div>
  );
}
