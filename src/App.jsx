import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  PhoneMissed,
  CalendarSync,
  Globe,
  Plug,
  Clock,
  Play,
  Pause,
  DollarSign,
  ArrowRight,
  MessageCircle,
  Mail,
  ExternalLink,
  Zap,
  TrendingUp,
  BarChart3,
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const stagger = {
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true },
};

// ─── Navbar ──────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ['Features', 'Listen', 'Pricing'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-lime flex items-center justify-center">
              <Zap className="w-4 h-4 text-obsidian" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Nexivo<span className="text-cyan">AI</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-gray-400 hover:text-cyan transition-colors duration-200"
              >
                {l}
              </a>
            ))}
            <a
              href="#pricing"
              className="px-5 py-2 rounded-full bg-lime text-obsidian text-sm font-semibold hover:shadow-[0_0_24px_rgba(191,255,0,0.3)] transition-all duration-300"
            >
              Get Started
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-300"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden pb-4 space-y-3"
          >
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block text-sm text-gray-400 hover:text-cyan transition-colors"
              >
                {l}
              </a>
            ))}
            <a
              href="#pricing"
              className="inline-block px-5 py-2 rounded-full bg-lime text-obsidian text-sm font-semibold"
            >
              Get Started
            </a>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

// ─── AI Sphere with Voice Wave ───────────────────────────
function AISphere() {
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 float-anim">
      {/* Pulse rings */}
      <div className="absolute inset-0 rounded-full border border-cyan/20 pulse-ring" />
      <div
        className="absolute inset-4 rounded-full border border-cyan/15 pulse-ring"
        style={{ animationDelay: '0.5s' }}
      />
      <div
        className="absolute inset-8 rounded-full border border-cyan/10 pulse-ring"
        style={{ animationDelay: '1s' }}
      />

      {/* Main sphere */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan/20 via-obsidian-light to-cyan/5 border border-cyan/30 shadow-[0_0_60px_rgba(102,252,241,0.15)] flex items-center justify-center">
        {/* Inner glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan/10 to-transparent" />

        {/* Voice waveform */}
        <div className="flex items-center gap-[3px] h-12 relative z-10">
          {[28, 40, 20, 48, 32, 44, 24].map((h, i) => (
            <div
              key={i}
              className="voice-bar w-[3px] rounded-full bg-cyan"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>

      {/* Corner accent dots */}
      <div className="absolute top-2 right-8 w-2 h-2 rounded-full bg-cyan/40" />
      <div className="absolute bottom-8 left-2 w-1.5 h-1.5 rounded-full bg-lime/40" />
    </div>
  );
}

// ─── Hero Section ────────────────────────────────────────
function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left */}
          <motion.div className="flex-1 text-center lg:text-left" {...fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-cyan mb-6">
              <Phone className="w-3 h-3" />
              AI-Powered Receptionist
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              Your Business{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-cyan-dim">
                Never Sleeps.
              </span>
              <br />
              Neither Does Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime to-cyan">
                Receptionist.
              </span>
            </h1>
            <p className="mt-6 text-gray-400 text-lg max-w-lg mx-auto lg:mx-0">
              NexivoAI answers every call, books appointments, and closes leads
              — 24/7, in any language, with zero hold time.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#pricing"
                className="px-8 py-3 rounded-full bg-lime text-obsidian font-semibold hover:shadow-[0_0_30px_rgba(191,255,0,0.3)] transition-all duration-300 text-center"
              >
                Start Free Trial
              </a>
              <a
                href="#listen"
                className="px-8 py-3 rounded-full glass text-white font-medium hover:border-cyan/40 transition-all duration-300 text-center flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 text-cyan" />
                Hear the AI
              </a>
            </div>
          </motion.div>

          {/* Right — AI Sphere */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <AISphere />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Revenue Leak Card ───────────────────────────────────
function RevenueLeak() {
  const stats = [
    { value: '62%', label: 'of calls to small businesses go unanswered', icon: PhoneMissed },
    { value: '$1.2M', label: 'lost per year from missed calls (avg.)', icon: DollarSign },
    { value: '85%', label: 'of callers won\'t call back after no answer', icon: TrendingUp },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="glass rounded-2xl p-8 sm:p-12 relative overflow-hidden" {...fadeUp}>
          {/* Background gradient */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-red-500/10 to-transparent rounded-full blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs text-red-400 mb-4">
              <BarChart3 className="w-3 h-3" />
              The Revenue Leak
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Every Missed Call Is a{' '}
              <span className="text-red-400">Lost Customer</span>
            </h2>
            <p className="text-gray-400 mb-10 max-w-2xl">
              While you're busy running your business, potential customers are
              hanging up and calling your competitors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="glass rounded-xl p-6 hover:-translate-y-1 transition-transform duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <s.icon className="w-8 h-8 text-red-400 mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                  <p className="text-sm text-gray-400">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Bento Feature Grid ──────────────────────────────────
function BentoGrid() {
  const features = [
    {
      icon: CalendarSync,
      title: 'Live Calendar Sync',
      desc: 'Instantly books appointments into Google Calendar, Calendly, or your CRM — no double-bookings, ever.',
      span: 'sm:col-span-2',
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      desc: 'Speaks 30+ languages fluently so you never lose an international lead.',
      span: '',
    },
    {
      icon: Plug,
      title: 'CRM Integration',
      desc: 'Syncs with HubSpot, Salesforce, and Zapier to log every interaction automatically.',
      span: '',
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      desc: 'Nights, weekends, holidays — NexivoAI never takes a break, so your pipeline never goes cold.',
      span: 'sm:col-span-2',
    },
  ];

  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-14" {...fadeUp}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-cyan mb-4">
            <Zap className="w-3 h-3" />
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Everything Your Front Desk Needs —{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-lime">
              Automated
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          {...stagger}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              className={`glass rounded-2xl p-8 group hover:-translate-y-1 hover:border-cyan/20 transition-all duration-300 ${f.span}`}
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center mb-5 group-hover:bg-cyan/20 transition-colors">
                <f.icon className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Audio Widget ────────────────────────────────────────
function AudioWidget() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="listen" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-10" {...fadeUp}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-cyan mb-4">
            <Phone className="w-3 h-3" />
            Live Demo
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Hear{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-lime">
              NexivoAI
            </span>{' '}
            in Action
          </h2>
          <p className="mt-3 text-gray-400">
            A real sample of your AI receptionist handling a booking call.
          </p>
        </motion.div>

        <motion.div className="glass rounded-2xl p-6 sm:p-8" {...fadeUp}>
          <div className="flex items-center gap-5">
            {/* Play / Pause button */}
            <button
              onClick={() => setPlaying(!playing)}
              className="w-14 h-14 rounded-full bg-cyan/10 border border-cyan/30 flex items-center justify-center flex-shrink-0 hover:bg-cyan/20 transition-colors"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <Pause className="w-6 h-6 text-cyan" />
              ) : (
                <Play className="w-6 h-6 text-cyan ml-0.5" />
              )}
            </button>

            {/* Waveform visualization */}
            <div className="flex-1 flex items-center gap-[2px] h-10">
              {Array.from({ length: 48 }).map((_, i) => {
                const h = Math.sin(i * 0.4) * 14 + Math.random() * 10 + 8;
                return (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-all duration-300 ${
                      playing ? 'bg-cyan' : 'bg-cyan/30'
                    }`}
                    style={{
                      height: `${h}px`,
                      opacity: playing ? 0.6 + Math.random() * 0.4 : 0.4,
                    }}
                  />
                );
              })}
            </div>

            {/* Duration */}
            <span className="text-xs text-gray-500 flex-shrink-0">0:32</span>
          </div>

          {/* Transcript preview */}
          <div className="mt-6 glass rounded-xl p-4 text-sm">
            <p className="text-cyan-dim font-medium text-xs mb-2 uppercase tracking-wider">
              Transcript Preview
            </p>
            <p className="text-gray-300 italic">
              "Good morning! Thank you for calling Riverside Dental. I'd love to
              help you schedule an appointment. Do you have a preferred day and
              time?"
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── ROI Slider ──────────────────────────────────────────
function ROISlider() {
  const [missedCalls, setMissedCalls] = useState(30);
  const avgDealValue = 250;
  const conversionRate = 0.35;
  const monthlySaved = Math.round(missedCalls * avgDealValue * conversionRate);

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-10" {...fadeUp}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-cyan mb-4">
            <DollarSign className="w-3 h-3" />
            ROI Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            See How Much You're{' '}
            <span className="text-red-400">Losing</span>
          </h2>
          <p className="mt-3 text-gray-400">
            Move the slider to match your estimated missed calls per month.
          </p>
        </motion.div>

        <motion.div className="glass rounded-2xl p-8 sm:p-12" {...fadeUp}>
          {/* Slider */}
          <div className="mb-10">
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-400">Missed calls / month</span>
              <span className="text-white font-bold text-xl">{missedCalls}</span>
            </div>
            <input
              type="range"
              min={5}
              max={200}
              value={missedCalls}
              onChange={(e) => setMissedCalls(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer bg-obsidian-light accent-cyan [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(102,252,241,0.5)] [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan [&::-moz-range-thumb]:border-0"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5</span>
              <span>200</span>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass rounded-xl p-5 text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Avg Deal Value
              </p>
              <p className="text-2xl font-bold text-white">${avgDealValue}</p>
            </div>
            <div className="glass rounded-xl p-5 text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Conversion Rate
              </p>
              <p className="text-2xl font-bold text-white">
                {(conversionRate * 100).toFixed(0)}%
              </p>
            </div>
            <div className="glass rounded-xl p-5 text-center border-cyan/20">
              <p className="text-xs text-cyan uppercase tracking-wider mb-1">
                Monthly Revenue Saved
              </p>
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan to-lime">
                ${monthlySaved.toLocaleString()}
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-lime text-obsidian font-semibold hover:shadow-[0_0_30px_rgba(191,255,0,0.3)] transition-all duration-300"
            >
              Recover Your Revenue
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan to-lime flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-obsidian" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Nexivo<span className="text-cyan">AI</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#features" className="hover:text-cyan transition-colors">Features</a>
            <a href="#listen" className="hover:text-cyan transition-colors">Demo</a>
            <a href="#pricing" className="hover:text-cyan transition-colors">Pricing</a>
            <a href="#" className="hover:text-cyan transition-colors">Privacy</a>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[MessageCircle, Mail, ExternalLink].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full glass flex items-center justify-center hover:border-cyan/30 transition-all"
                aria-label="Social link"
              >
                <Icon className="w-4 h-4 text-gray-400" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} NexivoAI. All rights reserved.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass text-xs text-gray-500">
            <Zap className="w-3 h-3 text-cyan" />
            Powered by Nexivo AI
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-obsidian font-sans antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <RevenueLeak />
      <BentoGrid />
      <AudioWidget />
      <ROISlider />
      <Footer />
    </div>
  );
}
