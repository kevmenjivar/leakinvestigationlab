import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const SERVICES = [
  { name: "Field Testing", href: "/services/field-testing" },
  { name: "Laboratory Testing", href: "/services/laboratory-testing" },
  { name: "Electronic Leak Detection", href: "/services/electronic-leak-detection" },
  { name: "Roof & Waterproofing Testing", href: "/services/roof-waterproofing-testing" },
  { name: "Masonry & Wall Systems", href: "/services/masonry-wall-systems" },
  { name: "Whole Building Airtightness", href: "/services/airtightness-testing" },
  { name: "Consulting & Forensic", href: "/services/consulting-forensic" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    `text-xs font-semibold uppercase tracking-widest transition-colors duration-200 ${
      isActive ? "text-sky-500" : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-white"
      } border-b border-slate-200`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
            <div className="w-10 h-10 bg-slate-900 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold tracking-tight font-barlow">LIL</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-slate-900 font-bold text-xs uppercase tracking-widest leading-none font-barlow">
                Leak Investigation
              </p>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest leading-none mt-1 font-barlow">
                Laboratories
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" data-testid="desktop-nav">
            <NavLink to="/" className={linkClass} end>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`text-xs font-semibold uppercase tracking-widest flex items-center gap-1 transition-colors duration-200 ${
                  location.pathname.startsWith("/services") ? "text-sky-500" : "text-slate-600 hover:text-slate-900"
                }`}
                data-testid="services-dropdown-btn"
              >
                Services <ChevronDown size={11} strokeWidth={2.5} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 shadow-xl py-2 mt-3 z-50">
                  <Link
                    to="/services"
                    className="block px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    All Services
                  </Link>
                  {SERVICES.map((s) => (
                    <Link
                      key={s.href}
                      to={s.href}
                      className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/sectors" className={linkClass}>Sectors</NavLink>
            <NavLink to="/resources" className={linkClass}>Resources</NavLink>
            <NavLink to="/process" className={linkClass}>Process</NavLink>
            <NavLink to="/accreditation" className={linkClass}>Standards</NavLink>
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex bg-slate-900 text-white text-xs uppercase tracking-widest font-semibold px-5 py-2.5 hover:bg-sky-600 transition-colors duration-200 font-barlow"
              data-testid="nav-request-testing-btn"
            >
              Request Testing
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-slate-900"
              data-testid="mobile-menu-toggle"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6" data-testid="mobile-menu">
          <div className="flex flex-col gap-1">
            <Link to="/" className="py-3 text-xs font-semibold uppercase tracking-widest text-slate-700 border-b border-slate-100 hover:text-sky-500 transition-colors">Home</Link>
            <Link to="/about" className="py-3 text-xs font-semibold uppercase tracking-widest text-slate-700 border-b border-slate-100 hover:text-sky-500 transition-colors">About</Link>
            <div className="py-3 border-b border-slate-100">
              <Link to="/services" className="text-xs font-semibold uppercase tracking-widest text-slate-700 hover:text-sky-500 block mb-3 transition-colors">Services</Link>
              <div className="flex flex-col gap-2 pl-4">
                {SERVICES.map((s) => (
                  <Link key={s.href} to={s.href} className="text-sm text-slate-500 hover:text-slate-900 transition-colors">{s.name}</Link>
                ))}
              </div>
            </div>
            <Link to="/sectors" className="py-3 text-xs font-semibold uppercase tracking-widest text-slate-700 border-b border-slate-100 hover:text-sky-500 transition-colors">Sectors</Link>
            <Link to="/resources" className="py-3 text-xs font-semibold uppercase tracking-widest text-slate-700 border-b border-slate-100 hover:text-sky-500 transition-colors">Resources</Link>
            <Link to="/process" className="py-3 text-xs font-semibold uppercase tracking-widest text-slate-700 border-b border-slate-100 hover:text-sky-500 transition-colors">Process</Link>
            <Link to="/accreditation" className="py-3 text-xs font-semibold uppercase tracking-widest text-slate-700 border-b border-slate-100 hover:text-sky-500 transition-colors">Standards</Link>
            <Link
              to="/contact"
              className="mt-4 bg-slate-900 text-white text-xs uppercase tracking-widest font-semibold px-6 py-3 text-center hover:bg-sky-600 transition-colors"
              data-testid="mobile-request-testing-btn"
            >
              Request Testing
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
