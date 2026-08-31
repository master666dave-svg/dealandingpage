import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle2, Lightbulb, BarChart3, Users, Zap } from 'lucide-react';

const tabs = [
  {
    id: 'validate',
    label: 'Design Validation',
    icon: CheckCircle2,
    title: 'Catch issues before they cost millions',
    description: 'Our AI-driven validation engine analyzes your designs against thousands of rules in real-time, flagging potential failures, tolerance stackups, and compliance gaps before a single prototype is built.',
    highlights: [
      'Real-time design rule checking',
      'Automated tolerance analysis',
      'Failure mode prediction',
      'Standards compliance verification',
    ],
    visual: {
      bars: [
        { label: 'Structural Integrity', value: 98, color: 'bg-green-500' },
        { label: 'Thermal Compliance', value: 92, color: 'bg-brand-500' },
        { label: 'Manufacturing Feasibility', value: 87, color: 'bg-amber-500' },
        { label: 'Cost Optimization', value: 95, color: 'bg-violet-500' },
      ],
    },
  },
  {
    id: 'assist',
    label: 'Smart Assistance',
    icon: Lightbulb,
    title: 'Intelligent guidance at every step',
    description: 'Context-aware suggestions help engineers make better decisions faster. From material selection to fastener specifications, D&E Assistance acts as your most experienced colleague—always available.',
    highlights: [
      'Context-aware recommendations',
      'Material & process selection',
      'Best practice suggestions',
      'Knowledge base integration',
    ],
    visual: {
      bars: [
        { label: 'Decision Accuracy', value: 96, color: 'bg-brand-500' },
        { label: 'Time to Decision', value: 89, color: 'bg-emerald-500' },
        { label: 'Knowledge Coverage', value: 94, color: 'bg-violet-500' },
        { label: 'User Satisfaction', value: 97, color: 'bg-amber-500' },
      ],
    },
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    title: 'Data-driven engineering insights',
    description: 'Track design quality metrics, team performance, and process efficiency with powerful dashboards. Identify patterns, predict bottlenecks, and continuously improve your engineering workflow.',
    highlights: [
      'Real-time quality dashboards',
      'Team performance metrics',
      'Trend analysis & forecasting',
      'Custom report generation',
    ],
    visual: {
      bars: [
        { label: 'Process Efficiency', value: 91, color: 'bg-emerald-500' },
        { label: 'Quality Score', value: 96, color: 'bg-green-500' },
        { label: 'Team Velocity', value: 88, color: 'bg-brand-500' },
        { label: 'Rework Reduction', value: 93, color: 'bg-rose-500' },
      ],
    },
  },
  {
    id: 'collaborate',
    label: 'Collaboration',
    icon: Users,
    title: 'Unite your engineering teams',
    description: 'Break down silos between design, manufacturing, and quality teams with shared workspaces, real-time annotations, and integrated review workflows that keep everyone aligned.',
    highlights: [
      'Real-time co-editing',
      'Structured design reviews',
      'Cross-team annotations',
      'Approval workflows',
    ],
    visual: {
      bars: [
        { label: 'Review Cycle Time', value: 85, color: 'bg-brand-500' },
        { label: 'Team Alignment', value: 94, color: 'bg-emerald-500' },
        { label: 'Communication Efficiency', value: 91, color: 'bg-violet-500' },
        { label: 'Knowledge Transfer', value: 88, color: 'bg-amber-500' },
      ],
    },
  },
];

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const { ref, isVisible } = useScrollReveal();
  const currentTab = tabs[activeTab];

  return (
    <section id="product" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-xs font-semibold tracking-wide text-brand-300 uppercase mb-5">
            <Zap className="w-3 h-3" />
            Product
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight gradient-text text-balance">
            One platform, infinite precision
          </h2>
          <p className="mt-5 text-lg text-slate-400 leading-relaxed">
            Explore how D&E Assistance transforms every phase of your engineering workflow.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(i)}
              className={`group flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === i
                  ? 'bg-brand-500/15 text-brand-300 border border-brand-500/30 shadow-lg shadow-brand-500/10'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card rounded-3xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left - Info */}
              <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
                  {currentTab.title}
                </h3>
                <p className="text-slate-400 leading-relaxed mb-8">
                  {currentTab.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {currentTab.highlights.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                      </div>
                      <span className="text-slate-300">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors group"
                >
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Right - Visual */}
              <div className="bg-gradient-to-br from-surface-900/50 to-surface-950 p-8 sm:p-10 lg:p-14 flex items-center">
                <div className="w-full space-y-5">
                  <div className="glass-light rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <currentTab.icon className="w-4 h-4 text-brand-400" />
                      <span className="text-sm font-semibold text-white">{currentTab.label} Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      {currentTab.visual.bars.map((bar, i) => (
                        <div key={bar.label} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">{bar.label}</span>
                            <span className="text-white font-medium">{bar.value}%</span>
                          </div>
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.value}%` }}
                              transition={{ delay: i * 0.15 + 0.3, duration: 0.8, ease: 'easeOut' }}
                              className={`h-full rounded-full ${bar.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass-light rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-white">4.2x</div>
                      <div className="text-xs text-slate-400 mt-1">ROI achieved</div>
                    </div>
                    <div className="glass-light rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-white">{"<"}2h</div>
                      <div className="text-xs text-slate-400 mt-1">Avg. setup time</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
