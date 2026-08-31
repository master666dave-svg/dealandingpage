import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-500/15 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-[100px]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-400/40 rounded-full"
            style={{
              left: `${15 + i * 18}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span className="text-xs font-semibold tracking-wide text-brand-300 uppercase">
              Trusted by Fortune 500 Engineering Teams
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-balance"
          >
            <span className="gradient-text">Engineer it right.</span>
            <br />
            <span className="gradient-text-brand">The first time.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto text-balance"
          >
            D&E Assistance empowers engineering teams at the world's leading technology
            companies to design with precision, reduce rework, and accelerate
            time-to-market—from concept to production.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#cta"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-accent-500 transition-all duration-500 shadow-2xl shadow-brand-600/30 hover:shadow-brand-500/40 hover:-translate-y-0.5"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-400 to-accent-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
            </a>
            <a
              href="#product"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-slate-300 hover:text-white rounded-2xl glass-light hover:bg-white/[0.06] transition-all duration-300"
            >
              <Play className="w-4 h-4 text-brand-400" />
              Watch Demo
            </a>
          </motion.div>

          {/* Social proof mini */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-slate-500"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[
                  'bg-gradient-to-br from-blue-400 to-blue-600',
                  'bg-gradient-to-br from-emerald-400 to-emerald-600',
                  'bg-gradient-to-br from-violet-400 to-violet-600',
                  'bg-gradient-to-br from-amber-400 to-amber-600',
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${bg} border-2 border-surface-950 flex items-center justify-center text-[10px] font-bold text-white`}
                  >
                    {['JW', 'AK', 'MP', 'SC'][i]}
                  </div>
                ))}
              </div>
              <span>2,400+ engineers</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-700" />
            <div className="flex items-center gap-1.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span>4.9/5 rating</span>
            </div>
          </motion.div>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden glass-card glow-blue">
            <div className="aspect-[16/9] bg-gradient-to-br from-surface-900 via-surface-950 to-surface-900 p-6 sm:p-10">
              {/* Simulated UI */}
              <div className="h-full flex flex-col gap-4">
                {/* Top bar */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                    <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  </div>
                  <div className="flex-1 h-7 bg-white/5 rounded-lg max-w-md mx-auto" />
                </div>

                {/* Content area */}
                <div className="flex-1 grid grid-cols-12 gap-4">
                  {/* Sidebar */}
                  <div className="col-span-3 hidden sm:flex flex-col gap-2.5">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.3 + i * 0.1 }}
                        className={`h-8 rounded-lg ${i === 1 ? 'bg-brand-500/20 border border-brand-500/30' : 'bg-white/[0.03]'}`}
                      />
                    ))}
                  </div>

                  {/* Main content */}
                  <div className="col-span-12 sm:col-span-9 flex flex-col gap-3">
                    <div className="flex gap-3 flex-wrap">
                      {['Design Check', 'Tolerance Analysis', 'Material Selection'].map((label, i) => (
                        <motion.div
                          key={label}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.5 + i * 0.15 }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                            i === 0 ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30' : 'bg-white/5 text-slate-400'
                          }`}
                        >
                          {label}
                        </motion.div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.8 }}
                      className="flex-1 grid grid-cols-2 gap-3"
                    >
                      <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5">
                        <div className="h-3 w-24 bg-white/10 rounded mb-3" />
                        <div className="h-2 w-full bg-white/5 rounded mb-2" />
                        <div className="h-2 w-3/4 bg-white/5 rounded mb-4" />
                        <div className="flex gap-2">
                          <div className="h-6 w-16 bg-green-500/20 rounded-md border border-green-500/20" />
                          <div className="h-6 w-16 bg-white/5 rounded-md" />
                        </div>
                      </div>
                      <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5">
                        <div className="h-3 w-20 bg-white/10 rounded mb-3" />
                        <div className="space-y-2">
                          {[85, 92, 78, 96].map((w, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="h-2 flex-1 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${w}%` }}
                                  transition={{ delay: 2 + i * 0.2, duration: 0.8, ease: 'easeOut' }}
                                  className={`h-full rounded-full ${
                                    w > 90 ? 'bg-green-500/60' : w > 80 ? 'bg-brand-500/60' : 'bg-amber-500/60'
                                  }`}
                                />
                              </div>
                              <span className="text-[10px] text-slate-500 w-7">{w}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 2, duration: 0.6 }}
            className="absolute -left-4 sm:-left-8 top-1/3 glass-card rounded-xl p-3 shadow-xl animate-float hidden md:block"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-white">Design Verified</div>
                <div className="text-[10px] text-slate-400">0 critical issues</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 2.2, duration: 0.6 }}
            className="absolute -right-4 sm:-right-8 top-1/4 glass-card rounded-xl p-3 shadow-xl animate-float-delayed hidden md:block"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-white">73% faster</div>
                <div className="text-[10px] text-slate-400">vs. manual review</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
