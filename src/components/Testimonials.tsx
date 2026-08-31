import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "D&E Assistance has fundamentally changed how our team approaches design validation. We went from 3-week review cycles to same-day verification. The ROI was evident within the first quarter.",
    name: 'Dr. Sarah Chen',
    role: 'VP of Engineering',
    company: 'A Fortune 100 Technology Company',
    initials: 'SC',
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    quote:
      "Our junior engineers are now producing designs at a level that would typically take 5+ years of experience. The guided assistance and automated checks have compressed our onboarding timeline from months to weeks.",
    name: 'Marcus Weber',
    role: 'Director of Product Development',
    company: 'Leading Automotive OEM',
    initials: 'MW',
    gradient: 'from-violet-500 to-purple-400',
  },
  {
    quote:
      "We reduced our prototype rework rate by 40% in the first six months. The tolerance analysis alone saved us over $1.8M in manufacturing costs last year. It's become indispensable.",
    name: 'Jennifer Park',
    role: 'Chief Technology Officer',
    company: 'Global Aerospace Manufacturer',
    initials: 'JP',
    gradient: 'from-emerald-500 to-teal-400',
  },
  {
    quote:
      "The seamless integration with our existing CAD/PLM stack made adoption effortless. Within two weeks, every engineer on our 200-person team was using it daily. That never happens with enterprise tools.",
    name: 'Robert Nakamura',
    role: 'Head of Digital Engineering',
    company: 'Top 10 Industrial Conglomerate',
    initials: 'RN',
    gradient: 'from-amber-500 to-orange-400',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useScrollReveal();

  const next = () => setActive((p) => (p + 1) % testimonials.length);
  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-950/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-xs font-semibold tracking-wide text-brand-300 uppercase mb-5">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight gradient-text text-balance">
            Trusted by the best in the industry
          </h2>
        </motion.div>

        {/* Testimonial carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16 text-center"
              >
                <Quote className="w-10 h-10 text-brand-500/30 mx-auto mb-6" />
                <blockquote className="text-lg sm:text-xl lg:text-2xl text-slate-200 leading-relaxed font-medium mb-10">
                  "{testimonials[active].quote}"
                </blockquote>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[active].gradient} flex items-center justify-center text-white font-bold text-lg mb-4`}
                  >
                    {testimonials[active].initials}
                  </div>
                  <div className="text-white font-semibold text-base">
                    {testimonials[active].name}
                  </div>
                  <div className="text-slate-400 text-sm mt-1">
                    {testimonials[active].role}
                  </div>
                  <div className="text-slate-500 text-xs mt-0.5">
                    {testimonials[active].company}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="p-2.5 rounded-xl glass-light text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active
                        ? 'w-8 bg-brand-500'
                        : 'w-2 bg-slate-600 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="p-2.5 rounded-xl glass-light text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
