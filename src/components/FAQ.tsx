import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How quickly can we get D&E Assistance up and running?',
    a: 'Most teams are fully operational within 2 hours. Our platform integrates natively with all major CAD/PLM systems including CATIA, SolidWorks, Siemens NX, and PTC Creo. Enterprise deployments with custom configurations typically take 1-2 weeks with dedicated support.',
  },
  {
    q: 'How does the junior designer guidance work?',
    a: "D&E Assistance provides context-aware, step-by-step guidance tailored to your organization's design standards. As junior engineers work, the system offers real-time suggestions, flags potential issues, and surfaces relevant best practices from your knowledge base—like having a senior engineer looking over their shoulder 24/7.",
  },
  {
    q: 'What does "first time right" actually mean in practice?',
    a: "It means your designs meet all specifications, tolerances, manufacturing constraints, and compliance requirements on the first submission. Our validation engine checks against thousands of rules simultaneously, catching issues that even experienced engineers might miss. Customers typically see their first-pass yield improve from ~60% to over 94%.",
  },
  {
    q: 'Can we define our own custom design rules?',
    a: 'Absolutely. Our rule engine lets you codify any organizational standard, industry regulation, or manufacturing constraint into automated checks. You can create rules through our visual rule builder (no coding required) or via our API. Rules can be shared across teams and versioned for full traceability.',
  },
  {
    q: 'How does D&E Assistance handle sensitive IP and data security?',
    a: "Security is foundational to our platform. We're SOC 2 Type II certified, GDPR and ITAR compliant, with end-to-end encryption at rest and in transit. We offer both cloud and on-premise deployment options. Your design data is never used to train models or shared with other customers.",
  },
  {
    q: 'What kind of ROI can we expect?',
    a: 'Our customers report an average 4.2x ROI within the first year. The primary savings come from reduced rework cycles (40% average reduction), fewer prototype iterations, lower warranty costs, and significantly faster time-to-market. We provide a detailed ROI calculator during the evaluation process.',
  },
  {
    q: 'How do the showcase and the free try-out work?',
    a: 'The showcase is a 45-minute session where our engineers run D&E Assistance on one of your own real designs, so you see concrete findings and time saved before committing. The free try-out is a full-featured 14-day access period with no credit card required, including sample design rules and onboarding support so you can evaluate the platform inside your actual workflows.',
  },
  {
    q: 'What does a subscription cost and how is it structured?',
    a: 'Subscriptions are per seat and can be billed monthly or yearly, with yearly plans including two months free. Because scope varies by team size, integrations and deployment model, we share a tailored per-seat quote during your showcase rather than listing fixed prices. You can start with a single engineer and scale to your whole organization.',
  },
  {
    q: 'Can we start with one user and add more later?',
    a: 'Yes. Plans scale from a single Solo Engineer seat, to Engineering Team for 2–25 users, up to Enterprise for unlimited seats and departments. You can add or remove seats mid-term, and switch between monthly and yearly billing at any time — there are no setup fees.',
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="border-b border-white/5 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 sm:py-6 text-left group"
        aria-expanded={open}
      >
        <span className="text-base sm:text-lg font-medium text-white group-hover:text-brand-300 transition-colors duration-200 pr-4">
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-lg glass-light flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-400 leading-relaxed text-sm sm:text-base pr-12">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-light text-xs font-semibold tracking-wide text-brand-300 uppercase mb-5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight gradient-text text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            Everything you need to know about D&E Assistance.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <p className="text-slate-400 text-sm">
            Still have questions?{' '}
            <a href="#cta" className="text-brand-400 hover:text-brand-300 font-medium transition-colors underline underline-offset-4">
              Talk to our team
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
