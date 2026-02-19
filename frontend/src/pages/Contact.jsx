import React, { useState } from "react";
import PageHero from "@/components/PageHero";
import { Phone, Mail, MapPin, Paperclip, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BUILDING_TYPES = [
  "Commercial Office",
  "Healthcare & Laboratories",
  "Education",
  "Residential / Multifamily",
  "Industrial",
  "Mixed-Use",
  "Hospitality",
  "Other",
];

const SERVICES_OPTIONS = [
  "Field Testing",
  "Laboratory Testing",
  "Electronic Leak Detection",
  "Roof & Waterproofing Testing",
  "Masonry & Wall Systems Testing",
  "Whole Building Airtightness Testing",
  "Consulting & Forensic Investigation",
  "Not Sure — Need Guidance",
];

export default function Contact() {
  const [formValues, setFormValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    project_location: "",
    building_type: "",
    services_needed: "",
    message: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formValues.name || !formValues.email) {
      setError("Please provide your name and email address.");
      return;
    }
    const fd = new FormData();
    Object.entries(formValues).forEach(([k, v]) => fd.append(k, v));
    if (selectedFile) fd.append("file", selectedFile);

    try {
      setLoading(true);
      const res = await axios.post(`${API}/contact`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        setSubmitted(true);
      }
    } catch (err) {
      setError("Failed to submit. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full h-11 px-4 border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:border-slate-900 transition-colors placeholder:text-slate-400";
  const selectClass = "w-full h-11 px-4 border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:border-slate-900 transition-colors";
  const labelClass = "block text-xs font-semibold uppercase tracking-widest text-slate-700 font-barlow mb-2";

  if (submitted) {
    return (
      <div>
        <PageHero eyebrow="Contact" title="Thank You" />
        <section className="py-32 bg-white flex items-center justify-center" data-testid="success-message">
          <div className="max-w-lg mx-auto px-6 text-center">
            <CheckCircle size={48} className="text-sky-500 mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="text-3xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-4">
              Inquiry Received
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-3">
              Thank you for contacting Leak Investigation Laboratories.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed mb-8">
              A member of our team will review your inquiry and reach out shortly to discuss your project requirements.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => { setSubmitted(false); setFormValues({ name: "", company: "", email: "", phone: "", project_location: "", building_type: "", services_needed: "", message: "" }); setSelectedFile(null); }}
                className="btn-primary text-sm"
                data-testid="submit-another-btn"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Let's Discuss Your Project"
        subtitle="Use the form below to request testing, schedule a consultation, or ask a question. We'll respond within one business day."
      />

      <section className="py-20 md:py-28 bg-white" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* FORM */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-8">
                Request Testing or Consultation
              </h2>
              <form onSubmit={handleSubmit} data-testid="contact-form" className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass} htmlFor="name">Name <span className="text-sky-500">*</span></label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formValues.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className={inputClass}
                      data-testid="contact-name-input"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formValues.company}
                      onChange={handleChange}
                      placeholder="Company or organization"
                      className={inputClass}
                      data-testid="contact-company-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass} htmlFor="email">Email <span className="text-sky-500">*</span></label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formValues.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={inputClass}
                      data-testid="contact-email-input"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formValues.phone}
                      onChange={handleChange}
                      placeholder="+1 (000) 000-0000"
                      className={inputClass}
                      data-testid="contact-phone-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass} htmlFor="project_location">Project Location</label>
                    <input
                      id="project_location"
                      name="project_location"
                      type="text"
                      value={formValues.project_location}
                      onChange={handleChange}
                      placeholder="City, State"
                      className={inputClass}
                      data-testid="contact-location-input"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="building_type">Building Type</label>
                    <select
                      id="building_type"
                      name="building_type"
                      value={formValues.building_type}
                      onChange={handleChange}
                      className={selectClass}
                      data-testid="contact-building-type-select"
                    >
                      <option value="">Select building type</option>
                      {BUILDING_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="services_needed">Services Needed</label>
                  <select
                    id="services_needed"
                    name="services_needed"
                    value={formValues.services_needed}
                    onChange={handleChange}
                    className={selectClass}
                    data-testid="contact-services-select"
                  >
                    <option value="">Select primary service</option>
                    {SERVICES_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formValues.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, and any specific requirements..."
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:border-slate-900 transition-colors placeholder:text-slate-400 resize-y"
                    data-testid="contact-message-textarea"
                  />
                </div>

                {/* File Upload */}
                <div>
                  <label className={labelClass}>Upload Drawings or Specs (Optional)</label>
                  <label
                    htmlFor="file-upload"
                    className="flex items-center gap-3 w-full h-11 px-4 border border-dashed border-slate-300 bg-slate-50 text-slate-500 text-sm cursor-pointer hover:border-slate-900 hover:bg-white transition-all"
                    data-testid="contact-file-upload-label"
                  >
                    <Paperclip size={14} strokeWidth={1.5} />
                    <span>{selectedFile ? selectedFile.name : "Click to attach a file (PDF, DWG, JPG)"}</span>
                    <input
                      id="file-upload"
                      type="file"
                      onChange={handleFileChange}
                      className="sr-only"
                      accept=".pdf,.dwg,.jpg,.jpeg,.png,.doc,.docx"
                      data-testid="contact-file-input"
                    />
                  </label>
                  {selectedFile && (
                    <p className="text-xs text-sky-600 mt-1 font-barlow">
                      Attached: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                    </p>
                  )}
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-center gap-2 p-4 border border-red-200 bg-red-50" data-testid="contact-error">
                    <AlertCircle size={14} className="text-red-500 flex-shrink-0" />
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary text-sm flex items-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                    data-testid="contact-submit-btn"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Inquiry"
                    )}
                  </button>
                  <p className="text-xs text-slate-400 mt-3">
                    We'll respond within one business day. Fields marked <span className="text-sky-500">*</span> are required.
                  </p>
                </div>
              </form>
            </div>

            {/* CONTACT INFO */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-barlow mb-8">
                Contact Information
              </h2>
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <MapPin size={15} strokeWidth={1.5} className="text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-barlow mb-1">Office</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        22820 I-45 N. Ste. 7F<br />Spring, Texas 77373
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Phone size={15} strokeWidth={1.5} className="text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-barlow mb-1">Phone</p>
                      <a href="tel:+12817195013" className="text-sm text-slate-700 hover:text-sky-500 transition-colors" data-testid="contact-phone-link">
                        (281) 719-5013
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <Mail size={15} strokeWidth={1.5} className="text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-barlow mb-1">Email</p>
                      <a href="mailto:info@leakinvestigation.net" className="text-sm text-slate-700 hover:text-sky-500 transition-colors" data-testid="contact-email-link">
                        info@leakinvestigation.net
                      </a>
                    </div>
                  </div>
                </div>

                {/* Accreditation Box */}
                <div className="border border-slate-200 bg-slate-50 p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-barlow mb-4">Standards We Test To</p>
                  <div className="flex flex-wrap gap-2">
                    {["ASTM E1105", "ASTM E283", "ASTM E779", "ASTM D7877", "AAMA 501.2", "ASTM D5957"].map((s) => (
                      <span key={s} className="text-[10px] font-mono bg-white text-slate-600 px-2 py-1 border border-slate-200">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Hours */}
                <div className="border-l-2 border-sky-500 pl-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500 font-barlow mb-3">Hours</p>
                  <p className="text-sm text-slate-700">Monday – Friday</p>
                  <p className="text-sm text-slate-700">8:00 AM – 5:00 PM (Local)</p>
                  <p className="text-xs text-slate-500 mt-2">After-hours testing available by arrangement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
