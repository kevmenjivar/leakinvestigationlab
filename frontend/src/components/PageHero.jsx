import React from "react";
import { Link } from "react-router-dom";

const PageHero = ({ eyebrow, title, subtitle, cta, ctaLabel = "Request Testing", ctaHref = "/contact" }) => (
  <section className="bg-slate-900 pt-10 pb-20 md:pb-28" data-testid="page-hero">
    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-8 md:pt-14">
      {eyebrow && (
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-[2px] bg-sky-500 flex-shrink-0"></div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 font-barlow">{eyebrow}</p>
        </div>
      )}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase leading-[1.05] text-white font-barlow max-w-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      {cta && (
        <div className="mt-8">
          <Link
            to={ctaHref}
            className="inline-flex items-center bg-sky-500 text-white text-xs uppercase tracking-widest font-semibold px-8 py-3 hover:bg-sky-600 transition-colors font-barlow"
          >
            {ctaLabel}
          </Link>
        </div>
      )}
    </div>
  </section>
);

export default PageHero;
