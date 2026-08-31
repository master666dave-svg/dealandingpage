import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Check,
  Sparkles,
  User,
  Users,
  Building2,
  CalendarCheck,
  PlayCircle,
  ArrowRight,
  Minus,
  Plus,
} from 'lucide-react';

type Plan = {
  id: string;
  name: string;
  icon: typeof User;
  seats: string;
  seatMin: number;
  seatMax: number;
  description: string;
  features: string[];
  cta: string;
  ctaIcon: typeof PlayCircle;
  popular: boolean;
  accent: string;
  iconBg: string;
  iconColor: string;
};

const plans: Plan[] = [
  {
    id: 'solo',
    name: 'Solo Engineer',
    icon: User,
    seats: '1 user',
    seatMin: 1,
    seatMax: 1,
    description:
      'For the individual designer who wants first-time-right output on every drawing.',
    features: [
      'Single named seat',
      'Core design validation',
      'Standard rule library',
      'Junior designer guidance',
      'Personal quality dashboard',
      'Email support',
    ],
    cta: 'Start Free Try-Out',
    ctaIcon: PlayCircle,
    popular: false,
    accent: 'border-white/8',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
  },
  {
    id: 'team',
    name: 'Engineering Team',
    icon: Users,
    seats: '2 – 25 users',
    seatMin: 2,
    seatMax: 25,
    description:
      'For design & engineering squads that need shared standards and faster reviews.',
    features: [
      'Flexible seats, add or remove anytime',
      'Advanced AI validation',
      'Custom design rules & standards',
      'Guided onboarding for juniors',
      'Shared review workflows',
      'CAD / PLM integrations',
      'Full analytics suite',
      'Priority support (4h response)',
    ],
    cta: 'Order a Showcase',
    ctaIcon: CalendarCheck,
    popular: true,
    accent: 'border-brand-500/25',
    iconBg: 'bg-brand-500/15',
    iconColor: 'text-brand-400',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    seats: '25+ users',
    seatMin: 26,
    seatMax: 9999,
    description:
      'For technology leaders rolling out engineering excellence across departments.',
    features: [
      'Unlimited seats & departments',
      'Everything in Engineering Team',
      'On-premise or private cloud',
      'Custom AI model training',
      'SSO & SCIM provisioning',
      'Dedicated success manager',
      '24/7 support (1h SLA)',
      'Custom integrations & API',
    ],
    cta: 'Book an Executive Demo',
    ctaIcon: CalendarCheck,
    popular: false,
    accent: 'border-white/8',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-400',
  },
];

function PlanCard({
  plan,
  index,
  isYearly,
  recommended,
}: {
  plan: Plan;
  index: number;
  isYearly: boolean;
  recommended: boolean;
}) {
  const { ref, isVisible } = useScrollReveal(0.12);
  const CtaIcon = plan.ctaIcon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-3xl glass-card border transition-all duration-500 hover:-translate-y-1 ${
        plan.accent
      } ${plan.popular ? 'glow-blue lg:-mt-4 lg:mb-[-16px]' : ''} ${
        recommended && !plan.popular ? 'ring-1 ring-brand-400/40' : ''
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 text-xs font-bold text-white flex items-center gap-1.5 shadow-lg shadow-brand-500/30 whitespace-nowrap">
          <Sparkles className="w-3 h-3" />
          Most Popular
        </div>
      )}

      <AnimatePresence>
        {recommended && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={`absolute ${
              plan.popular ? '-bottom-3' : '-top-3'
            } left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-emerald-500/90 text-[11px] font-bold text-white shadow-lg shadow-emerald-500/25 whitespace-nowrap`}
          >
            ✓ Matches your team size
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-8 sm:p-10">
        {/* Icon + name */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-11 h-11 rounded-xl ${plan.iconBg} flex items-center justify-center flex-shrink-0`}
          >
            <plan.icon className={`w-5 h-5 ${plan.iconColor}`} strokeWidth={1.8} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white leading-tight">{plan.name}</h3>
            <span className="text-xs font-medium text-slate-500">{plan.seats}</span>
          </div>
        </div>

        <p className="text-sm text-slate-400 leading-relaxed min-h-[60px]">
          {plan.description}
        </p>

        {/* Subscription mode — no prices */}
        <div className="mt-6 mb-7 rounded-2xl glass-light p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Subscription
            </span>
            <motion.span
              key={isYearly ? 'y' : 'm'}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-xs font-bold text-brand-300"
            >
              {isYearly ? 'Yearly' : 'Monthly'}
            </motion.span>
          </div>
          <div className="text-sm font-semibold text-white leading-snug">
            {isYearly
              ? 'Billed annually · 2 months free'
              : 'Billed monthly · cancel anytime'}
          </div>
          <div className="text-xs text-slate-500 mt-1.5">
            Per-seat quote tailored to your team — shared during your showcase.
          </div>
        </div>

        {/* CTA */}
        <a
          href="#cta"
          className={`group flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
            plan.popular
              ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-600/25 hover:shadow-brand-500/40 hover:-translate-y-0.5'
              : 'glass-light text-white hover:bg-white/10'
          }`}
        >
          <CtaIcon className="w-4 h-4" />
          {plan.cta}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
        </a>

        <p className="mt-3 text-center text-[11px] text-slate-500">
          No credit card · 14-day try-out included
        </p>

        {/* Features */}
        <div className="mt-8 pt-8 border-t border-white/5 space-y-3">
          {plan.features.map((feature) => (
            <div key={feature} className="flex items-start gap-3">
              <Check className="w-4 h-4 text-brand-400 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-300">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);
  const [seats, setSeats] = useState(8);
  const { ref, isVisible } = useScrollReveal();

  const recommendedId =
    seats <= 1 ? 'solo' : seats <= 25 ? 'team' : 'enterprise';

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-brand-600/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-xs font-semibold tracking-wide text-brand-300 uppercase mb-5">
            Plans & Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight gradient-text text-balance">
            See it work on your own designs first
          </h2>
          <p className="mt-5 text-lg text-slate-400 leading-relaxed">
            Order a live showcase or start a free try-out — then subscribe monthly or
            yearly, from a single engineer up to your entire organization.
          </p>
        </motion.div>

        {/* Seat selector + billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-3xl mx-auto mb-14 glass-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-8">
            {/* Seats */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="seat-range"
                  className="text-sm font-semibold text-white"
                >
                  How many engineers?
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSeats((s) => Math.max(1, s - 1))}
                    className="w-7 h-7 rounded-lg glass-light flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    aria-label="Decrease seats"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <motion.span
                    key={seats}
                    initial={{ scale: 0.85, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="w-14 text-center text-lg font-extrabold text-white tabular-nums"
                  >
                    {seats >= 100 ? '100+' : seats}
                  </motion.span>
                  <button
                    onClick={() => setSeats((s) => Math.min(100, s + 1))}
                    className="w-7 h-7 rounded-lg glass-light flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    aria-label="Increase seats"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <input
                id="seat-range"
                type="range"
                min={1}
                max={100}
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                aria-valuemin={1}
                aria-valuemax={100}
                aria-valuenow={seats}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10 accent-brand-500
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-gradient-to-br [&::-webkit-slider-thumb]:from-brand-400
                  [&::-webkit-slider-thumb]:to-accent-500 [&::-webkit-slider-thumb]:shadow-lg
                  [&::-webkit-slider-thumb]:shadow-brand-500/40 [&::-webkit-slider-thumb]:cursor-grab
                  [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-brand-500"
              />
              <div className="flex justify-between mt-2 text-[11px] text-slate-500">
                <span>1 user</span>
                <span>25</span>
                <span>50</span>
                <span>100+</span>
              </div>
            </div>

            {/* Billing toggle */}
            <div className="lg:border-l lg:border-white/8 lg:pl-8">
              <span className="block text-sm font-semibold text-white mb-3">
                Billing cycle
              </span>
              <div className="inline-flex items-center gap-1 p-1 rounded-xl glass-light">
                <button
                  onClick={() => setIsYearly(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    !isYearly ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setIsYearly(true)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    isYearly ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Yearly
                  <span className="text-[10px] font-bold text-brand-400 bg-brand-500/15 px-1.5 py-0.5 rounded-full">
                    2 mo free
                  </span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 items-start">
          {plans.map((plan, i) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              index={i}
              isYearly={isYearly}
              recommended={plan.id === recommendedId}
            />
          ))}
        </div>

        {/* Showcase band */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 glass-card rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-center gap-8 text-center lg:text-left"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-500/25">
            <CalendarCheck className="w-7 h-7 text-white" strokeWidth={1.8} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">
              Not sure which plan fits? Order a showcase.
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed max-w-2xl">
              A 45-minute session where our engineers run D&amp;E Assistance on one of
              your real designs. You see the findings, the time saved, and a tailored
              per-seat quote — before you commit to anything.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-shrink-0">
            <a
              href="#cta"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-brand-500 shadow-lg shadow-brand-600/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              Order Showcase
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white glass-light hover:bg-white/10 transition-all duration-300"
            >
              <PlayCircle className="w-4 h-4 text-brand-400" />
              Free Try-Out
            </a>
          </div>
        </motion.div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-500"
        >
          {[
            'Scale from 1 to 1,000+ seats',
            'Switch monthly ↔ yearly anytime',
            'Add or remove seats mid-term',
            'No setup fees',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-brand-400" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
