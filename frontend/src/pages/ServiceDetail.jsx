import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { servicesData } from "@/data/servicesData";
import { ArrowLeft, CheckCircle, ArrowRight } from "lucide-react";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = servicesData[serviceId];

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div>
      {/* HERO */}
      <section
        className="relative pt-10 pb-24 md:pb-32"
        style={{
          backgroundImage: `url('${service.heroImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-testid="service-detail-hero"
      >
        <div className="absolute inset-0 bg-slate-900/88" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-10 md:pt-16">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-slate-400 hover:text-white transition-colors mb-8 font-barlow"
          >
            <ArrowLeft size={12} /> All Services
          </Link>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">{service.eyebrow}</p>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase leading-tight text-white font-barlow max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-4 text-lg text-sky-300 font-medium max-w-2xl font-barlow italic">
            "{service.tagline}"
          </p>
          <p className="mt-5 text-base text-slate-300 max-w-2xl leading-relaxed">
            {service.description}
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex bg-sky-500 text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-sky-600 transition-colors font-barlow"
              data-testid="service-detail-cta-btn"
            >
              Schedule {service.eyebrow}
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT WE TEST + GOALS */}
      <section className="py-20 md:py-28 bg-white" data-testid="what-we-test-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* What We Test */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">What We Test</p>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-8">
                Applicable Products & Systems
              </h2>
              <ul className="flex flex-col gap-3">
                {service.whatWeTest.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={15} className="text-sky-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-sm text-slate-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical Goals */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-sky-500" />
                <p className="eyebrow">Typical Goals</p>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-8">
                Why Projects Use This Service
              </h2>
              <ul className="flex flex-col gap-3">
                {service.goals.map((goal, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-sky-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-[9px] font-bold font-barlow">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <span className="text-sm text-slate-600 leading-relaxed">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* STANDARDS */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="standards-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="eyebrow">Applicable Standards</p>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-10">
            Testing Protocols & References
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.standards.map((std, i) => (
              <div
                key={i}
                className="flex gap-5 border border-slate-200 bg-white p-6 hover:border-slate-900 transition-colors duration-300"
                data-testid={`standard-${std.code.replace(/\s+/g, "-")}`}
              >
                <div className="flex-shrink-0">
                  <span className="inline-block font-mono text-xs bg-slate-900 text-white px-3 py-1.5 font-bold tracking-wide">
                    {std.code}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{std.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 md:py-28 bg-slate-900" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-sky-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">How It Works</p>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white font-barlow mb-12">
            Our Testing Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0">
            {service.process.map((step, i) => (
              <div
                key={step.step}
                className={`p-8 border-t-2 ${i === 0 ? "border-sky-500" : "border-slate-700"} hover:border-sky-500 transition-colors duration-300 group`}
                data-testid={`process-step-${step.step}`}
              >
                <p className="text-xs font-mono text-slate-500 mb-3 group-hover:text-sky-400 transition-colors">{step.step}</p>
                <h4 className="text-sm font-bold uppercase tracking-wide text-white font-barlow mb-3">{step.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-sky-500">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white font-barlow mb-2">
              Ready to Schedule Testing?
            </h2>
            <p className="text-sky-100 text-sm max-w-lg">
              Contact our team to discuss your project requirements, timeline, and test scope.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex bg-white text-sky-600 text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-slate-100 transition-colors font-barlow"
              data-testid="service-detail-bottom-cta"
            >
              Request Testing
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-white text-white text-xs uppercase tracking-widest font-bold px-8 py-3.5 hover:bg-white/10 transition-colors font-barlow"
            >
              All Services <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
