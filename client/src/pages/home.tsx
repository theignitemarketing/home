import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Layers3, Sparkles } from "lucide-react";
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

  return (
    <main data-testid="page-home" className="min-h-screen">
      <section
        ref={sectionRef}
        data-testid="section-process"
        className="ignite-bg relative overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left */}
            <div className="lg:col-span-6">
              <motion.div
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                variants={headerVariants}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative inline-block">
                  <h2
                    data-testid="text-process-title"
                    className="ignite-h2 relative z-10 text-balance text-[34px] font-extrabold leading-[1.15] text-[#050505] sm:text-[38px]"
                  >
                    The Blueprint to Market Leadership
                  </h2>
                  <motion.span
                    aria-hidden
                    className="absolute -inset-x-2 bottom-1.5 z-0 h-[0.72em] rounded-[14px] bg-[rgba(114,94,162,0.15)]"
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "0% 50%" }}
                  />
                </div>

                <p
                  data-testid="text-process-subtitle"
                  className="mt-4 max-w-[46rem] text-[16px] leading-relaxed text-[#2B2B2B] sm:text-[17px]"
                >
                  A proven, data-backed methodology we use to take businesses in [LOCATION] from
                  stagnation to predictable growth.
                </p>
              </motion.div>

              <div
                data-testid="list-process-steps"
                className="mt-8 flex flex-col gap-3"
                role="tablist"
                aria-label="Process steps"
              >
                {steps.map((step, idx) => {
                  const isActive = step.id === activeId;
                  const delay = 0.12 + idx * 0.09;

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
                        "group relative w-full overflow-hidden rounded-[18px] border bg-[rgba(255,255,255,0.78)] p-4 text-left shadow-[0_10px_28px_rgba(10,14,20,0.06)] backdrop-blur-md transition",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB5E6] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                        "hover:-translate-y-[2px] hover:shadow-[0_16px_42px_rgba(10,14,20,0.08)]",
                        isActive
                          ? "border-[rgba(9,9,11,0.14)]"
                          : "border-[rgba(222,217,218,0.55)]",
                      )}
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
                      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.985 }}
                      transition={{ duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: "50% 50%" }}
                    >
                      {/* Accent bar */}
                      <span
                        aria-hidden
                        className="absolute left-0 top-0 h-full w-[4px] transition-opacity"
                        style={{ backgroundColor: step.accent, opacity: isActive ? 1 : 0.45 }}
                      />

                      <div className="flex items-start gap-3">
                        <div
                          data-testid={`badge-step-${step.id}`}
                          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold text-[#050505]"
                          style={{ backgroundColor: `rgba(${step.accentRgb},0.12)` }}
                        >
                          {step.num}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3
                              data-testid={`text-step-title-${step.id}`}
                              className="truncate text-[16px] font-semibold text-[#050505] sm:text-[17px]"
                            >
                              {step.title}
                            </h3>
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: step.accent, opacity: 0.55 }}
                            />
                          </div>
                          <p
                            data-testid={`text-step-desc-${step.id}`}
                            className="mt-1 text-[14px] leading-relaxed text-[#2B2B2B] sm:text-[15px]"
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Subtle glow on hover */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -inset-10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                        style={{ background: `radial-gradient(circle at 20% 15%, rgba(${step.accentRgb},0.16), transparent 55%)` }}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right */}
            <div className="lg:col-span-6">
              <div
                data-testid="panel-process-detail"
                className="relative h-full overflow-hidden rounded-[26px] border border-[rgba(222,217,218,0.55)] bg-[rgba(255,255,255,0.72)] p-6 shadow-[0_22px_60px_rgba(10,14,20,0.08)] backdrop-blur-md sm:p-7"
              >
                {/* Internal bloom */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-24 -top-28 h-[340px] w-[340px] rounded-full blur-3xl"
                  style={{ background: `radial-gradient(circle, rgba(${active.accentRgb},0.20), transparent 60%)` }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-32 -right-28 h-[360px] w-[360px] rounded-full blur-3xl"
                  style={{ background: `radial-gradient(circle, rgba(${active.accentRgb},0.12), transparent 60%)` }}
                />

                <motion.div
                  key={active.id}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <div
                          data-testid="badge-active-step"
                          className="inline-flex items-center gap-2 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/60 px-3 py-1 text-[12px] font-semibold text-[#050505]"
                        >
                          <span
                            aria-hidden
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: active.accent }}
                          />
                          Step {active.num}
                        </div>
                      </div>

                      <h3
                        data-testid="text-active-title"
                        className="mt-4 text-[20px] font-extrabold leading-snug text-[#050505] sm:text-[22px]"
                      >
                        {active.title}
                      </h3>
                      <p
                        data-testid="text-active-desc"
                        className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#2B2B2B]"
                      >
                        {active.description}
                      </p>
                    </div>

                    <div
                      data-testid="icon-active"
                      className="hidden h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white/60 sm:flex"
                    >
                      <StepIcon kind={active.icon} color={active.accent} />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {active.bullets.map((b, i) => (
                      <div
                        key={b}
                        data-testid={`row-active-bullet-${i}`}
                        className="flex items-start gap-3 rounded-[16px] border border-[rgba(222,217,218,0.55)] bg-white/55 px-4 py-3"
                      >
                        <span
                          aria-hidden
                          className="mt-1.5 h-2 w-2 rounded-full"
                          style={{ backgroundColor: active.accent, opacity: 0.9 }}
                        />
                        <p className="text-[14px] leading-relaxed text-[#2B2B2B]">{b}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <div
                      data-testid="status-process-note"
                      className="inline-flex items-center gap-2 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/55 px-3 py-1 text-[12px] font-medium text-[#2B2B2B]"
                    >
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: active.accent, opacity: 0.6 }}
                      />
                      Updated as you explore steps
                    </div>
                  </div>
                </motion.div>
              </div>

              <p
                data-testid="text-process-mobile-hint"
                className="mt-3 text-[12px] text-[#2B2B2B]/80 lg:hidden"
              >
                Tip: tap a step to see details.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
