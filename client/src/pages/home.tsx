import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Layers3, Sparkles, ShieldCheck, Building2, HeartPulse, ShoppingBag, GraduationCap, Laptop, Gem } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = {
  id: string;
  num: string;
  title: string;
  description: string;
  accent: string;
  accentRgb: string;
  bullets: string[];
  icon: "sparkles" | "layers" | "check";
};

const steps: Step[] = [
  {
    id: "audit",
    num: "01",
    title: "Strategic Audit & Blueprinting",
    description:
      "We diagnose before we prescribe—funnel audit, competitor intelligence, and a roadmap tied to revenue targets.",
    accent: "#4EB5E6",
    accentRgb: "78,181,230",
    bullets: [
      "Revenue-aligned roadmap and KPI clarity",
      "Funnel + messaging gaps identified fast",
      "Competitive intel you can act on",
    ],
    icon: "sparkles",
  },
  {
    id: "ecosystem",
    num: "02",
    title: "Ecosystem Engineering",
    description:
      "Before ads, we build the infrastructure—tracking (GA4/CRM), offer alignment, and conversion layer.",
    accent: "#725EA2",
    accentRgb: "114,94,162",
    bullets: [
      "Tracking foundation (GA4/CRM) verified",
      "Offer + landing experience aligned",
      "Conversion layer installed for scale",
    ],
    icon: "layers",
  },
  {
    id: "launch",
    num: "03",
    title: "Precision Launch",
    description:
      "We launch across Google, Meta, and Search systems with high-intent targeting—no “awareness fluff.”",
    accent: "#E160A3",
    accentRgb: "225,96,163",
    bullets: [
      "High-intent targeting and clean structure",
      "Creative + copy built for conversion",
      "Fast feedback loops from day one",
    ],
    icon: "sparkles",
  },
  {
    id: "optimize",
    num: "04",
    title: "Algorithmic Optimization",
    description:
      "Daily performance monitoring, creative iteration, bid tuning—cut waste, increase lead quality.",
    accent: "#F1A353",
    accentRgb: "241,163,83",
    bullets: [
      "Waste trimmed through disciplined testing",
      "Creative iteration without churn",
      "Lead quality improvements you can measure",
    ],
    icon: "check",
  },
  {
    id: "scale",
    num: "05",
    title: "Scaling & Revenue Intelligence",
    description:
      "We scale what works with bottom-line reporting—revenue impact, not vanity metrics.",
    accent: "#B3D46C",
    accentRgb: "179,212,108",
    bullets: [
      "Scaling guardrails to protect margin",
      "Reporting tied to revenue impact",
      "A system that compounds over time",
    ],
    icon: "layers",
  },
];

const caseStudies = [
  {
    id: "real-estate",
    industry: "Luxury Real Estate",
    title: "Luxury Real Estate",
    badge: "+315% Qualified Leads",
    text: "High-intent Google Ads + geo-focused Meta campaigns targeting HNWIs—built a high-value sales pipeline.",
    gradient: "from-[#725EA2] to-[#4EB5E6]",
    accentRgb: "114,94,162",
    icon: Building2,
  },
  {
    id: "aesthetic",
    industry: "Premium Aesthetic Clinic",
    title: "Premium Aesthetic Clinic",
    badge: "CPA Reduced by 60%",
    text: "Patient acquisition funnel that fills calendars with consistent bookings—optimized end-to-end.",
    gradient: "from-[#F1A353] to-[#E160A3]",
    accentRgb: "241,163,83",
    icon: HeartPulse,
  },
  {
    id: "dtc",
    industry: "Direct-to-Consumer Brand",
    title: "Direct-to-Consumer Brand",
    badge: "8.5x ROAS at Scale",
    text: "Scaled spend while protecting profitability using TikTok + Meta performance creatives.",
    gradient: "from-[#B3D46C] to-[#4EB5E6]",
    accentRgb: "179,212,108",
    icon: ShoppingBag,
  }
];

const tableResults = [
  { industry: "Real Estate", result: "AED X+ sales pipeline via HNWI targeting", color: "#4EB5E6" },
  { industry: "Healthcare", result: "100+ bookings in 30 days", color: "#725EA2" },
  { industry: "E-commerce", result: "8.5x ROAS while scaling spend", color: "#E160A3" },
  { industry: "Education", result: "450+ enrollments at lower CPA", color: "#F1A353" },
  { industry: "Tech/SaaS", result: "<$25 cost per qualified demo", color: "#B3D46C" },
  { industry: "Luxury", result: "positioning for top 1% spending power", color: "#4EB5E6" },
];

function StepIcon({ kind, color }: { kind: Step["icon"]; color: string }) {
  const common = {
    className: "h-5 w-5",
    style: { color },
    strokeWidth: 2,
    "aria-hidden": true,
  } as const;

  if (kind === "layers") return <Layers3 {...common} />;
  if (kind === "check") return <CheckCircle2 {...common} />;
  return <Sparkles {...common} />;
}

function useInViewOnce<T extends Element>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, ...options },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return { ref, inView } as const;
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(steps[0].id);

  const active = useMemo(
    () => steps.find((s) => s.id === activeId) ?? steps[0],
    [activeId],
  );

  const { ref: sectionRef, inView } = useInViewOnce<HTMLElement>({ threshold: 0.2 });
  const { ref: resultsRef, inView: resultsInView } = useInViewOnce<HTMLElement>({ threshold: 0.1 });

  useEffect(() => {
    if (inView) setActiveId(steps[0].id);
  }, [inView]);

  const headerVariants = {
    hidden: reduceMotion
      ? { opacity: 0, y: 8 }
      : { opacity: 0, y: 18, filter: "blur(6px)" },
    show: reduceMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  const panelVariants = {
    hidden: { opacity: 0, x: 20, filter: "blur(10px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: { opacity: 0, x: -20, filter: "blur(10px)" }
  };

  return (
    <main data-testid="page-home" className="min-h-screen bg-[#FFFFFF]">
      {/* Process Section */}
      <section
        ref={sectionRef}
        data-testid="section-process"
        className="ignite-bg relative overflow-hidden py-24 sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <motion.div
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                variants={headerVariants}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative inline-block">
                  <h2
                    data-testid="text-process-title"
                    className="ignite-h2 relative z-10 text-balance text-[38px] font-extrabold tracking-tight leading-[1.1] text-[#050505] sm:text-[44px]"
                  >
                    The Blueprint to Market Leadership
                  </h2>
                  <motion.span
                    aria-hidden
                    className="absolute -inset-x-2 bottom-2 z-0 h-[0.6em] rounded-[14px] bg-[rgba(114,94,162,0.12)]"
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "0% 50%" }}
                  />
                </div>

                <p
                  data-testid="text-process-subtitle"
                  className="mt-6 max-w-[46rem] text-[17px] leading-relaxed text-[#2B2B2B]/90 sm:text-[18px]"
                >
                  A proven, data-backed methodology we use to take businesses in [LOCATION] from
                  stagnation to predictable growth.
                </p>
              </motion.div>

              <div
                data-testid="list-process-steps"
                className="mt-12 flex flex-col gap-4"
                role="tablist"
                aria-label="Process steps"
              >
                {steps.map((step, idx) => {
                  const isActive = step.id === activeId;
                  const delay = 0.3 + idx * 0.1;

                  return (
                    <motion.button
                      key={step.id}
                      data-testid={`button-step-${step.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveId(step.id)}
                      onMouseEnter={() => setActiveId(step.id)}
                      className={cn(
                        "group relative w-full overflow-hidden rounded-[20px] border p-5 text-left transition-all duration-500",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB5E6] focus-visible:ring-offset-2",
                        "hover:shadow-xl",
                        isActive
                          ? "border-[rgba(9,9,11,0.15)] bg-white shadow-2xl scale-[1.02] z-10"
                          : "border-[rgba(222,217,218,0.4)] bg-[rgba(255,255,255,0.4)] grayscale-[0.5] opacity-70 hover:opacity-100 hover:grayscale-0",
                      )}
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -20, filter: "blur(10px)" }}
                      animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
                      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <motion.div
                        layoutId="active-line"
                        className="absolute left-0 top-0 h-full w-[4px]"
                        style={{ backgroundColor: step.accent }}
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0 }}
                      />

                      <div className="flex items-center gap-4">
                        <div
                          data-testid={`badge-step-${step.id}`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-[#050505] transition-colors duration-500"
                          style={{ backgroundColor: isActive ? `rgba(${step.accentRgb},0.2)` : "rgba(0,0,0,0.05)" }}
                        >
                          {step.num}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3
                            data-testid={`text-step-title-${step.id}`}
                            className="text-[17px] font-bold tracking-tight text-[#050505] sm:text-[18px]"
                          >
                            {step.title}
                          </h3>
                        </div>
                        
                        <motion.div
                          animate={{ rotate: isActive ? 90 : 0, opacity: isActive ? 1 : 0.3 }}
                          className="shrink-0"
                        >
                          <StepIcon kind={step.icon} color={isActive ? step.accent : "#000"} />
                        </motion.div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                data-testid="panel-process-detail"
                className="sticky top-24 relative min-h-[520px] overflow-hidden rounded-[32px] border border-[rgba(222,217,218,0.6)] bg-white/80 p-8 shadow-[0_32px_80px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:p-10"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-24 -top-28 h-[400px] w-[400px] rounded-full blur-[100px] transition-colors duration-1000"
                  style={{ background: `radial-gradient(circle, rgba(${active.accentRgb},0.15), transparent 70%)` }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={panelVariants}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10"
                  >
                    <div className="flex flex-col gap-8">
                      <div className="flex items-start justify-between">
                        <div className="space-y-4">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/80 px-4 py-1.5 text-[13px] font-bold text-[#050505]"
                          >
                            <span
                              aria-hidden
                              className="h-2 w-2 rounded-full animate-pulse"
                              style={{ backgroundColor: active.accent }}
                            />
                            PHASE {active.num}
                          </motion.div>

                          <h3
                            data-testid="text-active-title"
                            className="text-[28px] font-extrabold leading-tight text-[#050505] sm:text-[36px]"
                          >
                            {active.title}
                          </h3>
                          <p
                            data-testid="text-active-desc"
                            className="max-w-[50ch] text-[17px] leading-relaxed text-[#2B2B2B]/80"
                          >
                            {active.description}
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-4">
                        {active.bullets.map((b, i) => (
                          <motion.div
                            key={b}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            data-testid={`row-active-bullet-${i}`}
                            className="flex items-center gap-4 rounded-[20px] border border-[rgba(0,0,0,0.05)] bg-white/40 p-5 transition-colors hover:bg-white/60"
                          >
                            <div 
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm"
                              style={{ color: active.accent }}
                            >
                              <StepIcon kind={active.icon} color={active.accent} />
                            </div>
                            <p className="text-[15px] font-medium leading-relaxed text-[#2B2B2B]">{b}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section
        ref={resultsRef}
        data-testid="section-results"
        className="ignite-bg relative overflow-hidden py-24 sm:py-32"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={resultsInView ? "show" : "hidden"}
            variants={headerVariants}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16"
          >
            <div className="relative inline-block">
              <h2
                data-testid="text-results-title"
                className="relative z-10 text-balance text-[38px] font-extrabold tracking-tight leading-[1.1] text-[#050505] sm:text-[44px]"
              >
                Proven Results in [LOCATION]’s Toughest Markets
              </h2>
              <motion.span
                aria-hidden
                className="absolute -inset-x-2 bottom-2 z-0 h-[0.6em] rounded-[14px] bg-[rgba(179,212,108,0.15)]"
                initial={{ scaleX: 0 }}
                animate={resultsInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "0% 50%" }}
              />
            </div>

            <p
              data-testid="text-results-subtitle"
              className="mt-6 max-w-[46rem] text-[17px] leading-relaxed text-[#2B2B2B]/90 sm:text-[18px]"
            >
              We don’t do one-size-fits-all. The Ignite Marketing engineers specific growth engines for industries where trust and ROI matter most.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-px w-8 bg-[#B3D46C]" />
              <p className="text-[13px] font-semibold tracking-wider text-[#2B2B2B]/60 uppercase">
                Verified, performance-backed outcomes — not vanity metrics.
              </p>
            </div>
          </motion.div>

          {/* Table Layout Option B */}
          <div className="mb-12 overflow-hidden rounded-[24px] border border-[rgba(222,217,218,0.5)] bg-white/40 backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <tbody>
                  {tableResults.map((row, idx) => (
                    <tr 
                      key={idx}
                      className="group border-b border-[rgba(222,217,218,0.3)] last:border-none transition-colors hover:bg-white/60"
                    >
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div 
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: row.color }}
                        />
                        <span className="text-[15px] font-bold text-[#050505]">{row.industry}</span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className="text-[14px] font-medium text-[#2B2B2B]/60 group-hover:text-[#2B2B2B] transition-colors">{row.result}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((study, idx) => (
              <motion.div
                key={study.id}
                data-testid={`card-result-${study.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.985 }}
                animate={resultsInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[rgba(222,217,218,0.5)] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
              >
                {/* Gradient top border */}
                <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", study.gradient)} />

                <div className="mb-6 flex items-start justify-between">
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAFAFC] border border-[rgba(0,0,0,0.05)] transition-transform group-hover:scale-110"
                    style={{ color: `rgb(${study.accentRgb})` }}
                  >
                    <study.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={resultsInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.6 + idx * 0.1, duration: 0.3 }}
                    className="rounded-full px-3 py-1.5 text-[12px] font-bold"
                    style={{ 
                      backgroundColor: `rgba(${study.accentRgb}, 0.1)`,
                      color: `rgb(${study.accentRgb})`
                    }}
                  >
                    {study.badge}
                  </motion.div>
                </div>

                <div className="flex-1">
                  <h3 className="text-[19px] font-extrabold text-[#050505] mb-2">{study.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#2B2B2B]/80">{study.text}</p>
                </div>

                <div className="mt-8 rounded-xl bg-[rgba(222,217,218,0.25)] p-3 flex items-center gap-2 transition-colors group-hover:bg-[rgba(78,181,230,0.1)]">
                  <ShieldCheck className="h-4 w-4 text-[#4EB5E6]" />
                  <span className="text-[12px] font-bold text-[#050505]">✅ Verified Results</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


