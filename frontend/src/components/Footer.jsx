import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

const SERVICES = [
  { name: "Field Testing", href: "/services/field-testing" },
  { name: "Laboratory Testing", href: "/services/laboratory-testing" },
  { name: "Electronic Leak Detection", href: "/services/electronic-leak-detection" },
  { name: "Roof & Waterproofing Testing", href: "/services/roof-waterproofing-testing" },
  { name: "Masonry & Wall Systems", href: "/services/masonry-wall-systems" },
  { name: "Whole Building Airtightness", href: "/services/airtightness-testing" },
  { name: "Consulting & Forensic", href: "/services/consulting-forensic" },
];

const Footer = () => (
  <footer className="bg-slate-900 text-white" data-testid="site-footer">
    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-white flex items-center justify-center flex-shrink-0">
              <span className="text-slate-900 text-sm font-bold tracking-tight font-barlow">LIL</span>
            </div>
            <div>
              <p className="text-white font-bold text-xs uppercase tracking-widest leading-none font-barlow">Leak Investigation</p>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest leading-none mt-1 font-barlow">Laboratories</p>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Accredited building envelope testing laboratory. Field and lab testing for facades, windows, roofs, and waterproofing systems.
          </p>
          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-sky-400 hover:text-sky-300 transition-colors font-barlow"
            >
              Request Testing <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-5 font-barlow">Company</h4>
          <ul className="flex flex-col gap-3">
            {[
              { label: "Home", href: "/" },
              { label: "About LIL", href: "/about" },
              { label: "Sectors", href: "/sectors" },
              { label: "Our Process", href: "/process" },
              { label: "Accreditation & Standards", href: "/accreditation" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-5 font-barlow">Services</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <Link to="/services" className="text-sm text-slate-400 hover:text-white transition-colors font-semibold">
                All Services
              </Link>
            </li>
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link to={s.href} className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-5 font-barlow">Contact</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <MapPin size={14} className="text-sky-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span className="text-sm text-slate-400 leading-relaxed">
                22820 I-45 N. Ste. 7F<br />Spring, Texas 77373
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={14} className="text-sky-400 flex-shrink-0" strokeWidth={1.5} />
              <a href="tel:+12817195013" className="text-sm text-slate-400 hover:text-white transition-colors">
                (281) 719-5013
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={14} className="text-sky-400 flex-shrink-0" strokeWidth={1.5} />
              <a href="mailto:info@leakinvestigation.net" className="text-sm text-slate-400 hover:text-white transition-colors">
                info@leakinvestigation.net
              </a>
            </li>
          </ul>
          <div className="mt-6">
            <Link
              to="/resources"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Resources & FAQs
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Leak Investigation Laboratories. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <span className="text-xs text-slate-600 uppercase tracking-wider font-barlow">ASTM Accredited</span>
          <span className="text-slate-700">|</span>
          <span className="text-xs text-slate-600 uppercase tracking-wider font-barlow">AAMA Standards</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
