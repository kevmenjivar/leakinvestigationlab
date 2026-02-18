import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, Wrench, Clock, FileSearch, ArrowRight } from "lucide-react";

const EXPLAINERS = [
  {
    icon: BookOpen,
    title: "What Is Field Water Testing?",
    desc: "Field water testing applies controlled water spray and air pressure to installed building envelope components—windows, doors, curtain walls—to verify they won't leak under simulated rain conditions. It's the most direct way to confirm an installation meets its design specification.",
    tags: ["ASTM E1105", "AAMA 501.2"],
  },
  {
    icon: Wrench,
    title: "How Electronic Leak Detection Works",
    desc: "Electronic leak detection uses electrical conductance to find pinhole defects and breaches in waterproofing membranes before overburden is placed. A low- or high-voltage signal is passed across the membrane surface; a break in the membrane creates a detectable circuit.",
    tags: ["ASTM D7877", "Low & High Voltage"],
  },
  {
    icon: Clock,
    title: "When to Test Your Building Envelope",
    desc: "Testing is most cost-effective before construction is covered up. For field testing, the ideal window is after installation is complete but before interior finishes begin. For roofing and waterproofing, test before insulation, pavers, or soil are placed. Early testing prevents expensive post-turnover repairs.",
    tags: ["Pre-Occupancy", "Construction Phase"],
  },
  {
    icon: FileSearch,
    title: "Understanding ASTM Standards in Construction",
    desc: "ASTM International publishes consensus-based technical standards developed by industry experts. In building envelope testing, ASTM standards define the exact procedures, equipment calibration, pressure levels, and acceptance criteria used to evaluate performance. An ASTM test report is a universally understood, defensible document.",
    tags: ["ASTM", "AAMA", "Accreditation"],
  },
];

const FAQS = [
  {
    q: "When should envelope testing happen in the construction schedule?",
    a: "Ideally, field testing should occur after envelope components are fully installed but before interior finishes cover up potential leak paths. For waterproofing systems, test before overburden (pavers, insulation, soil) is placed. Laboratory testing of windows and curtain wall components typically happens during the design development or submittal phase—before procurement—to confirm the specified product meets project performance requirements.",
  },
  {
    q: "How long does testing take?",
    a: "Duration varies by service type and project size. A typical field water test of a single window or door takes 30–45 minutes per unit. A curtain wall field test spanning a full floor can take a full day. Laboratory testing sequences (air + structural + water) typically take 2–4 hours per specimen. Whole-building airtightness testing of a mid-size commercial building usually takes 4–6 hours. We'll provide a time estimate as part of the scoping process.",
  },
  {
    q: "What do I get in a test report?",
    a: "Our reports include: the applicable test standard and procedure used; a description of the test setup and conditions; measured results (leakage rates, pressures, observed water intrusion); photographs documenting the test and any relevant findings; and a clear pass/fail determination against the project specification or standard's acceptance criteria. Reports are signed by the responsible technician and formatted for submission to owners, architects, or code authorities.",
  },
  {
    q: "What standards do you follow?",
    a: "LIL tests to ASTM and AAMA standards, which are the recognized industry protocols for building envelope performance in North America. Key standards include ASTM E1105, E783, E1186, E283, E330, E331, E779, E907, D5957, D7877, C1601, C1715, E2128 and related methods. We also reference NAFS for fenestration classification and ASHRAE 90.1 for airtightness compliance. See our Accreditation & Standards page for the full list.",
  },
  {
    q: "Can you test buildings that are already occupied?",
    a: "Yes. Many of our services—including field water testing, electronic leak detection, masonry testing, and forensic investigations—can be performed in occupied buildings with appropriate coordination. We'll work with your facilities or property management team to schedule testing with minimal disruption to building operations.",
  },
  {
    q: "Do I need a drawing set before requesting testing?",
    a: "It's helpful but not always required. For laboratory testing of a specific product, we need product drawings and specifications. For field testing, project drawings help us develop the test matrix and identify the right test locations. For forensic investigation, any available as-built documentation is valuable. If drawings are not yet available, contact us anyway—we can often scope preliminary services and refine the plan as more information becomes available.",
  },
  {
    q: "What is the difference between field testing and laboratory testing?",
    a: "Laboratory testing evaluates a product specimen (window, door, curtain wall) in a controlled test chamber under precisely repeatable conditions. It's used to establish a product's performance rating before it's specified or installed. Field testing evaluates the actual installed system in the building—under real conditions and with all the installation variables that come with field construction. Both are important: lab tests establish the benchmark, field tests verify it was achieved in practice.",
  },
];

export default function Resources() {
  return (
    <div>
      <PageHero
        eyebrow="Resources"
        title="Building Envelope Learning Center"
        subtitle="Plain-language explainers, answers to common questions, and background on the standards we use every day."
      />

      {/* EXPLAINERS */}
      <section className="py-20 md:py-28 bg-white" data-testid="explainers-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">Quick Guides</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-12">
            Understand the Basics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPLAINERS.map(({ icon: Icon, title, desc, tags }) => (
              <div
                key={title}
                className="border border-slate-200 bg-slate-50 p-8 hover:border-slate-900 hover:bg-white transition-all duration-300 group"
                data-testid={`explainer-${title.replace(/\s+/g, "-").toLowerCase().slice(0, 20)}`}
              >
                <div className="flex items-start gap-4 mb-5">
                  <Icon size={22} strokeWidth={1.5} className="text-sky-500 flex-shrink-0 mt-0.5 group-hover:text-slate-900 transition-colors" />
                  <h3 className="text-base font-bold uppercase tracking-wide text-slate-900 font-barlow">{title}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono bg-slate-200 text-slate-600 px-2 py-1 border border-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="faqs-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">FAQs</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-6">
                Common Questions
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Have a question not answered here? Our team is available to discuss your specific project requirements.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 btn-primary text-sm"
                data-testid="resources-contact-btn"
              >
                Ask Us Directly <ArrowRight size={12} />
              </Link>
            </div>

            {/* Accordion */}
            <div className="lg:col-span-2">
              <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="border-b border-slate-200"
                    data-testid={`faq-item-${i}`}
                  >
                    <AccordionTrigger className="text-left text-sm font-semibold text-slate-900 py-5 hover:no-underline hover:text-sky-600 font-barlow uppercase tracking-wide">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white font-barlow mb-2">
              Ready to Take the Next Step?
            </h2>
            <p className="text-slate-400 text-sm">Contact LIL to discuss your project's testing requirements.</p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/contact"
              className="inline-flex bg-sky-500 text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-sky-600 transition-colors font-barlow"
              data-testid="resources-cta-btn"
            >
              Request Testing
            </Link>
            <Link to="/accreditation" className="inline-flex items-center gap-2 border border-slate-700 text-slate-300 text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:border-slate-500 transition-colors font-barlow">
              Our Standards <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
