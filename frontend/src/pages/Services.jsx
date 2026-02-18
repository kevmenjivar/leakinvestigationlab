import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import { servicesList } from "@/data/servicesData";
import {
  ClipboardCheck, FlaskConical, Zap, Layers, Blocks, Wind, Search, ArrowRight
} from "lucide-react";

const ICON_MAP = {
  "field-testing": ClipboardCheck,
  "laboratory-testing": FlaskConical,
  "electronic-leak-detection": Zap,
  "roof-waterproofing-testing": Layers,
  "masonry-wall-systems": Blocks,
  "airtightness-testing": Wind,
  "consulting-forensic": Search,
};

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="Full-Spectrum Building Envelope Testing"
        subtitle="From controlled laboratory testing to complex forensic investigations — LIL provides every test your building envelope project requires."
      />

      {/* INTRO */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                LIL offers a comprehensive range of building envelope testing services organized across seven service categories. Whether you need a lab report for a product specification, field verification of a newly installed curtain wall, or forensic investigation of an active leak, our team brings the right standards and equipment to every engagement.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {[
                "ASTM & AAMA accredited methods",
                "Independent third-party testing",
                "Calibrated, documented equipment",
                "Clear, actionable reports",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-sky-500 rounded-full flex-shrink-0" />
                  <p className="text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="services-grid">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service) => {
              const Icon = ICON_MAP[service.id] || ClipboardCheck;
              return (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className="group border border-slate-200 bg-white p-8 hover:border-slate-900 hover:shadow-md transition-all duration-300 flex flex-col"
                  data-testid={`service-card-${service.id}`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="text-sky-500 group-hover:text-slate-900 transition-colors duration-300"
                    />
                    <ArrowRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-slate-300 group-hover:text-sky-500 group-hover:translate-x-1 transition-all duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-wide text-slate-900 font-barlow mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                    {service.tagline}
                  </p>
                  {/* Key Standards */}
                  <div className="mt-auto">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 font-barlow">
                      Key Standards
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.standards.slice(0, 3).map((s) => (
                        <span
                          key={s.code}
                          className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-1 border border-slate-200"
                        >
                          {s.code}
                        </span>
                      ))}
                      {service.standards.length > 3 && (
                        <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-1 border border-slate-200">
                          +{service.standards.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-white font-barlow mb-3">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-slate-400 text-base max-w-xl">
              Our team will help you identify the right test methods and build a scope that fits your project timeline and budget.
            </p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 inline-flex bg-sky-500 text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-sky-600 transition-colors font-barlow"
            data-testid="services-cta-btn"
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </div>
  );
}
