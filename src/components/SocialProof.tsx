import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';

const logos = [
  { name: 'Tesla', letters: 'TESLA' },
  { name: 'Apple', letters: 'APPLE' },
  { name: 'Google', letters: 'GOOGLE' },
  { name: 'Microsoft', letters: 'MSFT' },
  { name: 'Amazon', letters: 'AWS' },
  { name: 'Meta', letters: 'META' },
  { name: 'NVIDIA', letters: 'NVDA' },
  { name: 'SpaceX', letters: 'SPACEX' },
];

const stats = [
  { value: 2400, suffix: '+', label: 'Engineers onboarded' },
  { value: 73, suffix: '%', label: 'Faster design reviews' },
  { value: 94, suffix: '%', label: 'First-time-right rate' },
  { value: 40, suffix: '%', label: 'Reduction in rework' },
];

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, isVisible } = useScrollReveal(0.3);
  const count = useCountUp(value, 2000, isVisible);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
        {count}
        <span className="gradient-text-brand">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-slate-400 font-medium">{label}</div>
    </div>
  );
}

export default function SocialProof() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logos */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-10">
            Trusted by engineering leaders at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {logos.map((logo, i) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 10 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08 + 0.2, duration: 0.5 }}
                className="text-slate-600 hover:text-slate-400 transition-colors duration-300 cursor-default"
              >
                <span className="text-lg sm:text-xl font-bold tracking-widest">{logo.letters}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
