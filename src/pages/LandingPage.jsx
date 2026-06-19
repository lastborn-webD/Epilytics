import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  Shield,
  Globe,
  Brain,
  BarChart3,
  Users,
  FileText,
  ChevronRight,
  Star,
  Check,
  ArrowRight,
  Menu,
  X,
  Microscope,
  Database,
  Map,
  Bell,
  Lock,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "NTD Surveillance",
    desc: "Real-time disease monitoring for Schistosomiasis, Trachoma, Onchocerciasis, and Lymphatic Filariasis across endemic regions.",
  },
  {
    icon: Brain,
    title: "AI Research Assistant",
    desc: "GPT-powered assistant for dataset summarization, research analysis, intervention suggestions, and policy recommendations.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    desc: "Power BI-style dashboards with interactive charts, trend analysis, and geographic disease distribution maps.",
  },
  {
    icon: Map,
    title: "Disease Mapping",
    desc: "ArcGIS-style geographic visualization of disease burden, treatment coverage, and intervention tracking.",
  },
  {
    icon: FileText,
    title: "Report Generation",
    desc: "Automated generation of surveillance reports, research publications, and intervention assessments.",
  },
  {
    icon: Users,
    title: "Collaboration Hub",
    desc: "Notion-style workspace for teams to collaborate on datasets, research notes, and findings.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for getting started with NTD surveillance",
    features: [
      "5 Users",
      "3 Projects",
      "1GB Storage",
      "Basic Analytics",
      "Limited AI Usage",
    ],
    cta: "Get Started Free",
    highlighted: false,
    color: "from-slate-700 to-slate-800",
  },
  {
    name: "Professional",
    price: "$299",
    period: "/month",
    description: "For research institutions and NGOs",
    features: [
      "50 Users",
      "Unlimited Projects",
      "20GB Storage",
      "Advanced Analytics",
      "AI Research Assistant",
      "Report Generator",
      "Priority Support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    color: "from-sky-500 to-blue-600",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For WHO, Ministries, and large organizations",
    features: [
      "Unlimited Users",
      "Unlimited Storage",
      "Advanced AI",
      "Multi-Team Collaboration",
      "Custom Branding",
      "Dedicated Support",
      "SLA Guarantee",
    ],
    cta: "Contact Sales",
    highlighted: false,
    color: "from-violet-600 to-purple-700",
  },
];

const stats = [
  { value: "180+", label: "Countries Covered" },
  { value: "2.4B", label: "People at Risk Tracked" },
  { value: "500+", label: "Research Organizations" },
  { value: "99.9%", label: "Platform Uptime" },
];

const partners = [
  "WHO",
  "UNICEF",
  "Gates Foundation",
  "CDC",
  "London School of Hygiene",
  "Johns Hopkins",
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className=" fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl px-6 py-2 bg-[#0F4C81]/10 backdrop-blur-xl border border-[#14B8A6]/20 rounded-full shadow-[0_15px_35px_rgba(15,76,129,0.25)] flex items-center justify-center z-50">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Epil<span className="text-sky-500">ytics</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 ">
            {["Platform", "Features", "Pricing", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white hover:bg-[#14B8A6] hover:rounded-2xl hover:px-2 text-sm font-medium transition-colors"
                >
                  {item}
                </a>
              ),
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-600 hover:text-sky-600 px-4 py-2 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-sky-200 transition-all"
            >
              Get Started
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            {["Platform", "Features", "Pricing", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-600 font-medium py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ),
            )}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-3">
              <Link
                to="/login"
                className="text-center py-2.5 border border-gray-200 rounded-xl font-medium text-gray-700"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-center py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl font-semibold"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-20 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-5xl mx-auto"
          >
            {/* <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 mb-8">
              <Zap className="w-4 h-4 text-teal-100" />
              <span className="text-sky-300 text-sm font-medium">
                AI-Powered Public Health Intelligence
              </span>
            </div> */}

            <h1
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Transform{" "}
              <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Disease Surveillance
              </span>{" "}
              with AI
            </h1>

            <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Epilytics is the enterprise platform for NTD research, disease
              surveillance, AI-powered analytics, and global health
              collaboration — built for WHO, Ministries of Health, NGOs, and
              research institutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-sky-500/25 transition-all hover:-translate-y-0.5"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/20 transition-all border border-white/20"
              >
                <Activity className="w-5 h-5" />
                View Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-5"
                >
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-8">
            Trusted by global health leaders
          </p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {partners.map((p, i) => (
              <span
                key={i}
                className="text-gray-300 font-bold text-lg tracking-wide hover:text-sky-500 transition-colors cursor-default"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 rounded-full px-4 py-2 mb-4 text-sm font-medium">
              <Shield className="w-4 h-4" /> Platform Features
            </div>
            <h2
              className="text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Everything you need for
              <br />
              NTD Research & Surveillance
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              A comprehensive platform combining surveillance, AI, analytics,
              mapping, and collaboration in one unified workspace.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-50 transition-all cursor-default"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {f.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-sky-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NTD Focus Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 to-sky-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 rounded-full px-4 py-2 mb-6 text-sm font-medium border border-sky-500/20">
                <Microscope className="w-4 h-4" /> NTD Disease Tracking
              </div>
              <h2
                className="text-4xl font-bold text-white mb-6"
                style={{ fontFamily: "Plus Jakarta Sans" }}
              >
                Purpose-built for
                <br />
                Neglected Tropical Diseases
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Track, analyze, and report on the world's most neglected
                diseases with specialized surveillance tools designed for public
                health professionals.
              </p>

              <div className="space-y-4">
                {[
                  "Schistosomiasis",
                  "Trachoma",
                  "Onchocerciasis",
                  "Lymphatic Filariasis",
                ].map((disease, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{disease}</div>
                      <div className="text-slate-400 text-sm">
                        Real-time surveillance & intervention tracking
                      </div>
                    </div>
                    <div className="ml-auto">
                      <span className="text-emerald-400 text-xs font-medium bg-emerald-400/10 px-2 py-1 rounded-full">
                        Active
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Cases Tracked",
                  value: "2.4M+",
                  change: "+12%",
                  icon: Activity,
                  color: "sky",
                },
                {
                  label: "Treated Patients",
                  value: "1.8M+",
                  change: "+18%",
                  icon: Shield,
                  color: "emerald",
                },
                {
                  label: "Active Studies",
                  value: "342",
                  change: "+5",
                  icon: Microscope,
                  color: "violet",
                },
                {
                  label: "Data Points",
                  value: "48M+",
                  change: "+24%",
                  icon: Database,
                  color: "amber",
                },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
                >
                  <div
                    className={`w-10 h-10 bg-${stat.color}-500/20 rounded-xl flex items-center justify-center mb-4`}
                  >
                    <stat.icon className={`w-5 h-5 text-${stat.color}-400`} />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-sm mb-2">
                    {stat.label}
                  </div>
                  <div className="text-emerald-400 text-xs font-medium">
                    {stat.change} this month
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Tailored Plans for Every Organization
            </h2>
            <p className="text-gray-500 text-lg">
              From field researchers to global health ministries — find the
              right plan for your mission.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-3xl p-8 relative ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-2xl shadow-sky-200 -mt-4 -mb-4"
                    : "bg-gray-50 border border-gray-200"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-6">
                  <h3
                    className={`text-xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-gray-900"}`}
                  >
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span
                      className={`text-4xl font-extrabold ${plan.highlighted ? "text-white" : "text-gray-900"}`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`${plan.highlighted ? "text-sky-100" : "text-gray-400"}`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm ${plan.highlighted ? "text-sky-100" : "text-gray-500"}`}
                  >
                    {plan.description}
                  </p>
                </div>

                <Link
                  to="/register"
                  className={`block text-center py-3 rounded-xl font-semibold mb-8 transition-all ${
                    plan.highlighted
                      ? "bg-white text-sky-600 hover:bg-sky-50"
                      : "bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:shadow-lg hover:shadow-sky-200"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlighted ? "bg-white/20" : "bg-sky-100"}`}
                      >
                        <Check
                          className={`w-3 h-3 ${plan.highlighted ? "text-white" : "text-sky-600"}`}
                        />
                      </div>
                      <span
                        className={`text-sm ${plan.highlighted ? "text-sky-50" : "text-gray-600"}`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-sky-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h2
              className="text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Ready to Transform Your
              <br />
              Public Health Research?
            </h2>
            <p className="text-sky-100 text-lg mb-8">
              Join 500+ organizations using Epilytics to fight Neglected
              Tropical Diseases worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-white text-sky-600 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all"
              >
                Register Your Organization
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-sky-600/50 border border-white/30 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-sky-600/70 transition-all"
              >
                Schedule a Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  Epil<span className="text-sky-400">ytics</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                AI-powered public health research and NTD surveillance platform
                for global health organizations.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Lock className="w-3 h-3" />
                HIPAA Compliant · ISO 27001 · GDPR Ready
              </div>
            </div>

            {[
              {
                title: "Platform",
                links: [
                  "Surveillance",
                  "Analytics",
                  "AI Assistant",
                  "Reports",
                  "Collaboration",
                ],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Blog", "Press", "Contact"],
              },
              {
                title: "Resources",
                links: [
                  "Documentation",
                  "API Reference",
                  "Tutorials",
                  "Case Studies",
                  "Webinars",
                ],
              },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href="#"
                        className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-600 text-sm">
              © 2024 Epilytics. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
