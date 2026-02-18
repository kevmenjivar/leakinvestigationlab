import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    n: "01",
    title: "Discovery",
    subtitle: "Understand the project and risks",
    desc: "We begin by reviewing your project goals, available documentation (drawings, specifications, submittals), and any known or suspected performance concerns. This allows us to develop a targeted test matrix — testing the right things in the right locations, not every component indiscriminately.",
    bullets: [
      "Review project drawings and specifications",
      "Identify critical envelope interfaces and risk areas",
      "Discuss schedule constraints and access requirements",
      "Develop a preliminary test matrix and scope",
    ],
  },
  {
    n: "02",
    title: "Plan",
    subtitle: "Select standards, locations & schedule",
    desc: "Based on discovery, we formalize the test plan — selecting the applicable ASTM and AAMA standards, confirming test locations, specifying equipment requirements, and establishing a field schedule that aligns with the construction program.",
    bullets: [
      "Select applicable ASTM / AAMA test protocols",
      "Confirm test locations and representative unit selection",
      "Coordinate access, staging, and water supply requirements",
      "Issue written test plan and schedule for team review",
    ],
  },
  {
    n: "03",
    title: "Execute",
    subtitle: "Lab or field testing with calibrated equipment",
    desc: "Our technicians mobilize with calibrated, documented equipment and conduct testing strictly per the applicable standard. All readings, observations, and field conditions are recorded in real time. Testing is conducted systematically and thoroughly — no shortcuts.",
    bullets: [
      "Mobilize with calibrated, documented test equipment",
      "Conduct testing per applicable ASTM / AAMA protocol",
      "Record all measurements, pressures, and observations in real time",
      "Photograph test setup, conditions, and any findings",
    ],
  },
  {
    n: "04",
    title: "Report",
    subtitle: "Clear findings, photos & pass/fail results",
    desc: "After testing, we prepare a written report that includes the test standard and procedure, setup description, all measured results, photographs, and a clear pass/fail determination against the applicable criteria. Reports are written to be understood by technical and non-technical audiences alike.",
    bullets: [
      "Document all test results and observations",
      "Provide clear pass/fail determination per specification or standard",
      "Include photographs of test setup and findings",
      "Issue signed, dated report suitable for submittal",
    ],
  },
  {
    n: "05",
    title: "Support",
    subtitle: "Retesting, remediation guidance & expert input",
    desc: "Our engagement doesn't end with the report. We're available to provide retesting after remediation, answer questions during repair design, review contractor proposals, and provide expert support for complex situations including insurance claims, disputes, or litigation.",
    bullets: [
      "Answer technical questions during remediation design",
      "Conduct post-remediation retesting to confirm repairs",
      "Review contractor repair proposals for technical adequacy",
      "Provide expert input for insurance, legal, or dispute matters",
    ],
  },
];

export default function Process() {
  return (
    <div>
      <PageHero
        eyebrow="Our Process"
        title="A Clear, Repeatable Process From Start to Finish"
        subtitle="Every LIL engagement follows the same disciplined methodology — from scoping through final report and beyond."
      />

      {/* OVERVIEW */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-5 gap-0 border border-slate-200">
            {STEPS.map((step, i) => (
              <div
                key={step.n}
                className={`px-5 py-6 text-center ${i < 4 ? "border-r border-slate-200" : ""} hover:bg-slate-900 group transition-all duration-300 cursor-default`}
                data-testid={`process-step-overview-${step.n}`}
              >
                <p className="text-xs font-mono text-slate-400 mb-2 group-hover:text-sky-400 transition-colors">{step.n}</p>
                <p className="text-sm font-bold uppercase tracking-wide text-slate-900 font-barlow group-hover:text-white transition-colors">{step.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED STEPS */}
      <section className="py-20 md:py-28 bg-white" data-testid="process-steps-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col gap-0">
            {STEPS.map((step, i) => (
              <div
                key={step.n}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 py-16 ${i < STEPS.length - 1 ? "border-b border-slate-200" : ""}`}
                data-testid={`process-step-detail-${step.n}`}
              >
                {/* Step number */}
                <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start gap-4">
                  <div className="w-12 h-12 bg-slate-900 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold font-barlow">{step.n}</span>
                  </div>
                  <div className="hidden lg:block w-[1px] flex-1 bg-slate-200 mx-auto mt-2" />
                </div>

                {/* Content */}
                <div className="lg:col-span-5">
                  <p className="eyebrow mb-2">{step.subtitle}</p>
                  <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-4">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>

                {/* Bullets */}
                <div className="lg:col-span-6">
                  <div className="bg-slate-50 border border-slate-200 p-8">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 font-barlow">What Happens</p>
                    <ul className="flex flex-col gap-3">
                      {step.bullets.map((bullet, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-sky-500 rounded-full mt-1.5 flex-shrink-0" />
                          <span className="text-sm text-slate-700 leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky-500 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white font-barlow mb-2">
              Let's Start With Discovery
            </h2>
            <p className="text-sky-100 text-sm max-w-lg">
              Share your project details and we'll help you determine the right test scope and schedule.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/contact"
              className="inline-flex bg-white text-sky-600 text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-slate-100 transition-colors font-barlow"
              data-testid="process-cta-btn"
            >
              Request Testing
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-white text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-white/10 transition-colors font-barlow"
            >
              View Services <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
