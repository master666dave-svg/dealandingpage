import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Layers,
  Shield,
  Cpu,
  Target,
  GitBranch,
  BookOpen,
} from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'First Time Right Design',
    description:
      'Intelligent design validation catches errors before they propagate. Reduce costly rework cycles and ensure every component meets spec from the start.',
    gradient: 'from-blue-500 to-cyan-400',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: Cpu,
    title: 'AI-Powered Analysis',
    description:
      'Leverage machine learning models trained on millions of engineering datasets to predict failure modes, optimize tolerances, and suggest improvements.',
    gradient: 'from-violet-500 to-purple-400',
    glow: 'shadow-violet-500/20',
  },
  {
    icon: BookOpen,
    title: 'Junior Designer Guidance',
    description:
      'Interactive step-by-step assistance helps junior engineers follow best practices, learn company standards, and build confidence with real-time feedback.',
    gradient: 'from-emerald-500 to-teal-400',
    glow: 'shadow-emerald-500/20',
  },
  {
    icon: Layers,
    title: 'Design Rule Automation',
    description:
      'Codify your organization\'s design rules and standards into automated checks. Ensure compliance at every stage without slowing down your workflow.',
    gradient: 'from-amber-500 to-orange-400',
    glow: 'shadow-amber-500/20',
  },
  {
    icon: GitBranch,
    title: 'Seamless Integration',
    description:
      'Connects natively with CATIA, SolidWorks, Siemens NX, PTC Creo, and all major CAD/PLM platforms. Deploy in minutes, not months.',
    gradient: 'from-rose-500 to-pink-400',
    glow: 'shadow-rose-500/20',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified, GDPR compliant, with end-to-end encryption, SSO, role-based access, and on-premise deployment options for regulated industries.',
    gradient: 'from-brand-500 to-brand-400',
    glow: 'shadow-brand-500/20',
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative"
    >
      <div className={`relative h-full glass-card rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${feature.glow}`}>
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg ${feature.glow} group-hover:scale-110 transition-transform duration-300`}
        >
          <feature.icon className="w-6 h-6 text-white" strokeWidth={1.8} />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-300 transition-colors duration-300">
          {feature.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-400">
          {feature.description}
        </p>

        {/* Hover border glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none gradient-border" />
      </div>
    </motion.div>
  );
}

export default function Features() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="features" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-600/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-xs font-semibold tracking-wide text-brand-300 uppercase mb-5">
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight gradient-text text-balance">
            Everything your engineering team needs to excel
          </h2>
          <p className="mt-5 text-lg text-slate-400 leading-relaxed">
            A comprehensive platform that transforms how engineering teams design,
            validate, and deliver—eliminating bottlenecks at every stage.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
