import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Clock, TrendingUp, Users, Award } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    stat: '73%',
    title: 'Faster Time-to-Market',
    description:
      'Eliminate iterative review cycles with automated validation. Designs that once took weeks to verify are validated in minutes, dramatically compressing your development timeline.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: TrendingUp,
    stat: '94%',
    title: 'First-Time-Right Rate',
    description:
      'Our intelligent design checks ensure components meet specifications from the first iteration. No more costly prototype failures, manufacturing holdups, or late-stage redesigns.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: Users,
    stat: '3x',
    title: 'Junior Productivity Boost',
    description:
      'New engineers perform at the level of 5-year veterans within their first month. Contextual guidance, automated checks, and embedded best practices flatten the learning curve.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    icon: Award,
    stat: '$2.4M',
    title: 'Avg. Annual Savings',
    description:
      'Companies using D&E Assistance report an average of $2.4M in annual savings through reduced rework, fewer prototyping cycles, lower warranty costs, and improved engineering efficiency.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
];

function BenefitCard({
  benefit,
  index,
}: {
  benefit: (typeof benefits)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal(0.15);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
        isEven ? '' : 'lg:flex-row-reverse'
      }`}
    >
      {/* Visual */}
      <div className="w-full lg:w-1/2">
        <div className={`relative glass-card rounded-3xl p-8 sm:p-12 text-center ${benefit.border} border`}>
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${benefit.bg} mb-6`}>
            <benefit.icon className={`w-8 h-8 ${benefit.color}`} strokeWidth={1.5} />
          </div>
          <div className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold ${benefit.color} tracking-tight`}>
            {benefit.stat}
          </div>
          <div className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
          {benefit.title}
        </h3>
        <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
          {benefit.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Benefits() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="benefits" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-accent-500/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-xs font-semibold tracking-wide text-brand-300 uppercase mb-5">
            Impact
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight gradient-text text-balance">
            Measurable results from day one
          </h2>
          <p className="mt-5 text-lg text-slate-400 leading-relaxed">
            D&E Assistance delivers quantifiable improvements across every engineering metric that matters.
          </p>
        </motion.div>

        {/* Benefit cards */}
        <div className="space-y-16 lg:space-y-24">
          {benefits.map((benefit, i) => (
            <BenefitCard key={benefit.title} benefit={benefit} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
