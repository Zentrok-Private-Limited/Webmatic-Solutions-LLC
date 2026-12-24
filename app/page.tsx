"use client";

import React, { useState } from "react";
import {
  FaPhone,
  FaShieldHalved,
  FaLaptop,
  FaCode,
  FaChartLine,
  FaGears,
  FaUsers,
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaMinus,
  FaArrowRight,
  FaRegMessage,
  FaNetworkWired,
  FaCloud,
  FaBolt,
  FaHeadset,
  FaCheck,
  FaRegClock,
  FaRegEnvelope,
  FaRegCopy,
  FaXmark
} from "react-icons/fa6";

type PackageItem = {
  title: string;
  price: string;
  bestFor: string;
  whatYouGet: string;
  deliveryTime: string;
};

const PACKAGES: PackageItem[] = [
  {
    title: "Website & Tech Health Check",
    price: "$250.00 USD",
    bestFor:
      "Finding out why a website or business software is slow, broken, or outdated.",
    whatYouGet:
      "Complete check of your website, domain, hosting, and software setup, a simple list of fixes needed, and a 45-minute video call to walk through everything.",
    deliveryTime: "Report sent within 3 business days.",
  },
  {
    title: "Business Email & Domain Setup",
    price: "$400.00 USD",
    bestFor:
      "New or growing businesses setting up professional emails and basic security.",
    whatYouGet:
      "Setup of Google Workspace or Microsoft 365 emails, domain connection, spam/security protection (SPF/DKIM), and basic staff account setup.",
    deliveryTime: "Completed within 5 business days.",
  },
  {
    title: "Software & CRM Setup",
    price: "$600.00 USD",
    bestFor:
      "Organizing customer data and connecting everyday tools (like forms, email, and CRM).",
    whatYouGet:
      "Setup and configuration of 1 CRM or project management tool, connecting up to 2 apps so data syncs automatically, and a simple user guide for your team.",
    deliveryTime: "Completed within 7 business days.",
  },
  {
    title: "Website Upgrade & Data Cleanup",
    price: "$900.00 USD",
    bestFor:
      "Moving a website or business files to a better server without losing data.",
    whatYouGet:
      "Full website and database transfer to new hosting, speed optimization, SSL certificate setup, automated daily backups, and 14 days of support after launch.",
    deliveryTime: "Completed within 10 business days.",
  },
  {
    title: "Complete Small Business IT Setup",
    price: "$1,400.00 USD",
    bestFor:
      "Setting up all core tech systems for a small team from start to finish.",
    whatYouGet:
      "Website hosting setup, business email configuration, CRM/tool integration, file backup system, a 1-hour training call for your team, and 30 days of priority support.",
    deliveryTime: "Completed within 14 business days.",
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("billing@webmaticsolutionsllc.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      {/* ================= HERO SECTION (Updated to match reference layout) ================= */}
      <section className="relative isolate overflow-hidden bg-white">

  {/* ================= FULL BACKGROUND IMAGE ================= */}
  <div className="absolute inset-0 -z-20">
    <img
      src="/hero.png"
      alt=""
      className="h-full w-full object-cover"
    />
  </div>

  {/* Slight overall soft overlay */}
  <div className="absolute inset-0 -z-10 bg-white/10" />

  {/* ================= HERO CONTENT ================= */}
  <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20 lg:px-10 lg:py-24">

    <div className="max-w-2xl">

      {/* Eyebrow */}
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
        FAST. SECURE. RELIABLE.
      </p>

      {/* Heading */}
      <h1
        className="
          max-w-[650px]
          text-4xl
          font-black
          leading-[1.08]
          tracking-tight
          text-slate-900
          sm:text-5xl
          md:text-[52px]
          lg:text-[56px]
        "
      >
        Professional IT Support
        <br />
        and Consulting Services
      </h1>

      {/* Description */}
      <p
        className="
          mt-5
          max-w-xl
          text-base
          leading-relaxed
          text-slate-600
          md:text-lg
        "
      >
        We help individuals and businesses stay connected, secure and
        productive. From resolving technical issues to strategic IT
        consulting, we&apos;ve got you covered.
      </p>

      {/* Buttons */}
      <div className="mt-7 flex flex-wrap items-center gap-3">

        <button
          className="
            inline-flex
            items-center
            gap-2
            rounded-lg
            bg-emerald-600
            px-7
            py-3.5
            text-sm
            font-semibold
            text-white
            shadow-md
            transition
            hover:bg-emerald-700
          "
        >
          Get Help Now
          <FaArrowRight size={14} />
        </button>

        <button
          className="
            rounded-lg
            border
            border-slate-300
            bg-white/90
            px-7
            py-3.5
            text-sm
            font-semibold
            text-slate-700
            shadow-sm
            backdrop-blur-sm
            transition
            hover:bg-white
          "
        >
          Explore Services
        </button>

      </div>

      {/* ================= FEATURES ================= */}
      <div
        className="
          mt-8
          grid
          max-w-xl
          grid-cols-3
          gap-4
          border-t
          border-slate-200/80
          pt-7
        "
      >

        {/* Quick Response */}
        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-emerald-600">
            <FaBolt size={20} />
          </span>

          <span className="text-xs font-bold leading-tight text-slate-700 md:text-sm">
            Quick
            <br />
            Response
          </span>
        </div>

        {/* Secure */}
        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-emerald-600">
            <FaShieldHalved size={20} />
          </span>

          <span className="text-xs font-bold leading-tight text-slate-700 md:text-sm">
            Secure &
            <br />
            Trusted
          </span>
        </div>

        {/* 24/7 */}
        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-emerald-600">
            <FaHeadset size={20} />
          </span>

          <span className="text-xs font-bold leading-tight text-slate-700 md:text-sm">
            24/7
            <br />
            Support
          </span>
        </div>

      </div>

    </div>
  </div>
</section>

      {/* ================= HERO SECTION 2 (Stats Banner) ================= */}
      <section className="bg-slate-900 text-white py-20 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
              Technology on Demand
            </span>
            <h2 className="text-3xl md:text-4xl font-black leading-tight text-white">
              Innovative Tech Solutions, IT Services, and Consulting - 24/7 IT Support for Seamless Operations.
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
              We provide 24/7 support with experts in network configuration, cybersecurity, troubleshooting, and other areas. Our solutions are expertly designed to minimize downtime and maximize efficiency.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-md min-w-[140px] text-center flex-1">
                <span className="block text-3xl font-black text-white">1M+</span>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Queries Resolved
                </span>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-md min-w-[140px] text-center flex-1">
                <span className="block text-3xl font-black text-white">50K+</span>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Happy Clients
                </span>
              </div>
            </div>

            <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-3.5 rounded-lg transition inline-flex items-center gap-2 mt-4 shadow-[0_0_15px_rgba(5,150,105,0.3)]">
              <FaPhone size={12} /> Call Us
            </button>
          </div>

          <div className="relative justify-self-center lg:justify-self-end mt-10 md:mt-0 w-full">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800">
              <img src="/group.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: EXPERTISE ================= */}
      <section className="bg-white max-w-7xl mx-auto px-6 py-20 border-t border-slate-100">
        <div className="text-center space-y-4 mb-14">
          <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">
            What We Can Help You With
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
            We offer a wide range of IT support and consulting services to keep your systems running smoothly and securely.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Remote & On-Site Support",
              icon: <FaLaptop size={28} />,
              desc: "Get quick help for hardware, software and network issues.",
            },
            {
              title: "Security & Malware Removal",
              icon: <FaShieldHalved size={28} />,
              desc: "Protect your devices and data from threats and intrusions.",
            },
            {
              title: "Network Configuration",
              icon: <FaNetworkWired size={28} />,
              desc: "Wi-Fi, routers, VPNs and network troubleshooting.",
            },
            {
              title: "System Setup & Optimization",
              icon: <FaGears size={28} />,
              desc: "Install, configure and optimize your systems for better performance.",
            },
            {
              title: "Data Backup & Recovery",
              icon: <FaCloud size={28} />,
              desc: "Keep your important files safe and recover lost data.",
            },
            {
              title: "IT Consulting",
              icon: <FaChartLine size={28} />,
              desc: "Strategic technology solutions for your business growth.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group flex flex-col items-start relative overflow-hidden"
            >
              <div className="text-emerald-600 bg-emerald-50 p-4 rounded-xl mb-6 group-hover:scale-110 transition-transform origin-left">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3 group-hover:text-emerald-600 transition">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                {item.desc}
              </p>
              <div className="mt-auto self-end text-emerald-600 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <FaArrowRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 3B: PACKAGES ================= */}
      <section
        id="packages"
        className="scroll-mt-24 bg-white border-t border-slate-100 py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-14">
            <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
              Transparent Pricing
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">
              IT Consulting &amp; Business Support Packages
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
              Choose a fixed-price package tailored to your business needs and
              get started right away.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.title}
                className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      Package 0{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <FaRegClock className="text-emerald-600" />
                      {pkg.deliveryTime}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl text-slate-900">
                      {pkg.title}
                    </h3>
                    <p className="text-2xl font-black text-emerald-600 mt-2">
                      {pkg.price}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-800 block text-xs uppercase tracking-wider mb-1">
                        Best for
                      </span>
                      <p>{pkg.bestFor}</p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 block text-xs uppercase tracking-wider mb-1">
                        What you get
                      </span>
                      <p>{pkg.whatYouGet}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setCopiedEmail(false);
                      setSelectedPackage(pkg);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-lg shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Request Order <FaArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: HOW WE SERVE ================= */}
      <section className="bg-slate-50 border-y border-slate-100 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4 mb-14">
          <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
            How We Serve
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">
            In just 3 Simple Steps
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Reach Us",
              desc: "We're here to help you around the clock.",
              img: "/support1.jpg",
            },
            {
              step: "02",
              title: "Share Your Concern",
              desc: "Bring your grievances here for immediate assistance.",
              img: "/support2.jpg",
            },
            {
              step: "03",
              title: "Get Your Problem Resolved",
              desc: "Fast resolution of your problems with expert live help.",
              img: "/support3.jpg",
            },
          ].map((s, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl p-6 text-center shadow-sm space-y-4 hover:-translate-y-1 transition duration-300"
            >
              <div className="w-full h-40 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
                <img src={s.img} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 font-bold text-xs rounded-full">
                Step {s.step}
              </div>
              <h3 className="font-bold text-lg text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-500 max-w-[200px] mx-auto">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 5: IMMEDIATE ASSISTANCE CTA ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-slate-900 rounded-3xl p-10 md:p-14 grid md:grid-cols-2 gap-12 items-center relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="space-y-6 z-10">
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
              Technology, Support, Growth.
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
              Need Immediate Assistance?
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Use our live chat feature to get instantaneous IT assistance from a top support specialist. We&apos;ll keep you on track with everything from helpdesk to IT services and consulting.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-3.5 rounded-lg shadow-[0_0_15px_rgba(5,150,105,0.3)] transition inline-flex items-center gap-2">
                <FaRegMessage size={14} /> Let&apos;s Talk
              </button>
              <button className="border border-slate-600 text-slate-300 hover:text-white hover:border-slate-400 font-semibold px-8 py-3.5 rounded-lg transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative justify-self-center lg:justify-self-end z-10 w-full">
            <div className="relative w-full aspect-[4/3] bg-white rounded-2xl shadow-xl overflow-hidden">
              <img src="/customer_support.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: TESTIMONIALS ================= */}
      <section className="bg-slate-50 py-20 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto text-center space-y-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">
            Our Beaming Faces
          </h2>
          <p className="text-emerald-600 font-medium text-sm">
            What they think about Webmatic Solutions LLC
          </p>
        </div>

        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <button className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shrink-0 shadow-sm hidden md:block">
            <FaChevronLeft size={16} />
          </button>

          <div className="grid md:grid-cols-3 gap-6 w-full">
            {[
              {
                name: "Sarah Mitchell",
                location: "Illinois",
                text: "Their IT helpdesk was able to resolve my technical issue within hours. I can't believe how fast and easy it was to get the assistance needed.",
              },
              {
                name: "David Johnson",
                location: "Ohio",
                text: "I've never experienced better IT support. Webmatic Solutions LLC provided excellent advice on improving my company's data architecture.",
              },
              {
                name: "John Peterson",
                location: "New York",
                text: "Webmatic Solutions LLC service saved me when my computer crashed right before a major client pitch. Their 24/7 support is a lifesaver.",
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <p className="text-sm italic text-slate-600 leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">
                      {t.location}
                    </span>
                    <span className="text-amber-500 text-xs font-bold">
                      ★★★★★
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shrink-0 shadow-sm hidden md:block">
            <FaChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* ================= SECTION 7: FAQS ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-2 space-y-4">
          <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
            FAQs
          </span>
          <h2 className="text-3xl font-black text-slate-900 leading-tight">
            Answers to Your Most Common Questions About IT Services
          </h2>
          <div className="text-slate-400/20 text-8xl font-black select-none pointer-events-none hidden md:block">
            FAQS
          </div>
        </div>

        <div className="md:col-span-3 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm divide-y divide-slate-100">
          {[
            "What is the difference between IT service and IT support?",
            "What kind of IT Support Services are needed for Businesses?",
            "What are the examples of Support Services?",
            "What kind of services do IT Support Services have?",
            "How do I avail of IT Support Services?",
            "What does an advisory consultant do?",
          ].map((q, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between text-left font-semibold text-slate-800 hover:text-emerald-600 transition gap-4 text-sm md:text-base"
              >
                <span>{q}</span>
                {openFaq === idx ? (
                  <FaMinus size={14} className="text-emerald-600 shrink-0" />
                ) : (
                  <FaPlus size={14} className="text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <p className="mt-3 text-sm text-slate-500 leading-relaxed transition-all">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Our structural solutions match business criteria seamlessly.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= REQUEST ORDER MODAL ================= */}
      {selectedPackage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-slate-100 relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            >
              <FaXmark size={18} />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
                Request Order
              </span>
              <h3 className="text-xl font-black text-slate-900">
                {selectedPackage.title}
              </h3>
              <p className="text-lg font-bold text-emerald-600">
                {selectedPackage.price}
              </p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              To request this package, please send us an email at:
            </p>

            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 flex items-center justify-between gap-3">
              <a
                href={`mailto:billing@webmaticsolutionsllc.com?subject=${encodeURIComponent(
                  `Order Request: ${selectedPackage.title} (${selectedPackage.price})`
                )}`}
                className="flex items-center gap-2.5 text-sm md:text-base font-bold text-slate-900 hover:text-emerald-700 break-all"
              >
                <FaRegEnvelope className="text-emerald-600 shrink-0" size={18} />
                billing@webmaticsolutionsllc.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <FaCheck className="text-emerald-600" size={12} />
                    Copied
                  </>
                ) : (
                  <>
                    <FaRegCopy size={12} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex gap-3 pt-1">
              <a
                href={`mailto:billing@webmaticsolutionsllc.com?subject=${encodeURIComponent(
                  `Order Request: ${selectedPackage.title} (${selectedPackage.price})`
                )}`}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-3 rounded-lg transition text-center text-sm inline-flex items-center justify-center gap-2"
              >
                <FaRegEnvelope size={14} /> Send Email
              </a>
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                className="border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-5 py-3 rounded-lg transition text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}