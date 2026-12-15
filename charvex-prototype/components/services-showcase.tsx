"use client"

import Link from "next/link"
import { ArrowUpRight, CheckCircle2, Globe2, Database, Brain, Palette, Cpu, Workflow } from "lucide-react"
import { servicesList, type ServiceItem } from "@/lib/charvex-source"
import { Reveal } from "./motion-primitives"

const iconMap = {
  web: Globe2,
  erp: Database,
  ml: Brain,
  design: Palette,
  ai: Cpu,
  devops: Workflow,
}

function DistinctServiceVisual({ service }: { service: ServiceItem }) {
  switch (service.visualKind) {
    case "web":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E4E4DF]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D2]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D2]" />
            </div>
            <span className="font-mono-tech text-[11px] text-[#717786]">SCALABLE WEB ARCHITECTURE</span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 bg-white border border-[#E4E4DF] rounded-xl p-4 space-y-3">
              <div className="font-mono-tech text-[10px] text-[#2563EB]">FRONTEND // SSR &amp; EDGE</div>
              <div className="h-3 w-4/5 rounded bg-[#111318]" />
              <div className="h-2.5 w-full rounded bg-[#D8D8D2]" />
              <div className="h-2.5 w-2/3 rounded bg-[#E4E4DF]" />
            </div>
            <div className="col-span-5 space-y-3">
              <div className="bg-[#EEF3FB] border border-[#2563EB]/25 rounded-xl p-3">
                <div className="font-mono-tech text-[10px] text-[#2563EB]">RESPONSIVE</div>
                <div className="font-display font-bold text-sm text-[#111318] mt-1">All Breakpoints</div>
              </div>
              <div className="bg-white border border-[#E4E4DF] rounded-xl p-3">
                <div className="font-mono-tech text-[10px] text-[#717786]">API</div>
                <div className="font-display font-bold text-sm text-[#111318] mt-1">Clean Integration</div>
              </div>
            </div>
          </div>
        </div>
      )

    case "erp":
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0D1017] text-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] text-sky-400">ENTERPRISE RESOURCE MATRIX</span>
            <span className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 text-white">UNIFIED</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {["Admissions", "Academics", "Operations", "Scheduling", "Records", "Reporting"].map((m, idx) => (
              <div
                key={m}
                className="p-3.5 rounded-xl border border-white/12"
                style={{ background: idx % 2 === 0 ? "rgba(37, 99, 235, 0.14)" : "rgba(255,255,255,0.03)" }}
              >
                <div className="w-2 h-2 rounded-full mb-2 bg-sky-400" />
                <div className="font-display font-bold text-sm text-white">{m}</div>
                <div className="font-mono-tech text-[10px] text-white/55 mt-0.5">Synced Module</div>
              </div>
            ))}
          </div>
        </div>
      )

    case "ml":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-white p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="eyebrow-mono">Adaptive ML Pipeline</span>
            <span className="font-mono-tech text-xs text-[#717786]">Learn → Predict → Automate</span>
          </div>
          {[
            { num: "01", title: "Structured Data Ingestion & Feature Engineering", pct: "92%" },
            { num: "02", title: "Model Training, Evaluation & Optimization", pct: "84%" },
            { num: "03", title: "Automated Prediction Serving in Production", pct: "90%" },
          ].map((row) => (
            <div key={row.num} className="p-3.5 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF]">
              <div className="text-xs font-display font-semibold text-[#111318] mb-2">
                <span className="font-mono-tech text-[#2563EB] mr-2">{row.num}</span>
                {row.title}
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E4E4DF] overflow-hidden">
                <div className="h-full rounded-full bg-[#2563EB]" style={{ width: row.pct }} />
              </div>
            </div>
          ))}
        </div>
      )

    case "design":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-6 sm:p-8 space-y-5">
          <div className="eyebrow-mono">Brand &amp; Interface System</div>
          <div className="grid grid-cols-5 gap-2">
            {["#F6F5F1", "#FFFFFF", "#2563EB", "#0EA5E9", "#111318"].map((hex) => (
              <div key={hex} className="space-y-1.5">
                <div className="h-12 rounded-lg border border-[#D8D8D2]" style={{ background: hex }} />
                <div className="font-mono-tech text-[10px] text-center text-[#717786]">{hex}</div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#E4E4DF] flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-2xl text-[#111318] leading-none">Aa Bb Cc</div>
              <div className="font-mono-tech text-[11px] text-[#717786] mt-1">
                Typography · Hierarchy · Identity
              </div>
            </div>
            <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#EEF3FB] text-[#2563EB]">
              Design System
            </span>
          </div>
        </div>
      )

    case "ai":
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0D1017] text-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] text-sky-400">AI &amp; DATA INTELLIGENCE</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white/85">
              <span className="font-mono-tech text-sky-300">INPUT //</span> Enterprise datasets &amp; analytics queries
            </div>
            <div className="p-3 rounded-xl bg-[#2563EB]/20 border border-sky-400/30 text-xs text-white">
              <span className="font-mono-tech text-sky-300">SYNTHESIS //</span> Actionable reporting &amp; intelligent workflows
            </div>
          </div>
          <div className="flex items-end gap-2 h-16 px-2 pt-2">
            {[42, 65, 52, 84, 70, 96, 80].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  height: `${v}%`,
                  background: i === 5 ? "#38BDF8" : i >= 3 ? "#2563EB" : "rgba(255,255,255,0.18)",
                }}
              />
            ))}
          </div>
        </div>
      )

    case "devops":
    default:
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="eyebrow-mono">Automated Release Flow</span>
            <span className="font-mono-tech text-[11px] text-[#717786]">CI / CD</span>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {["Commit", "Build", "Verify", "Deploy"].map((stage, i) => (
              <div
                key={stage}
                className="p-3.5 rounded-xl border text-center"
                style={{
                  background: i === 3 ? "#111318" : "#F6F5F1",
                  color: i === 3 ? "#FFFFFF" : "#111318",
                  borderColor: i === 3 ? "#111318" : "#E4E4DF",
                }}
              >
                <div className="font-mono-tech text-[10px] opacity-60 mb-1">0{i + 1}</div>
                <div className="font-display font-bold text-xs">{stage}</div>
              </div>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] flex items-center justify-between text-xs">
            <span className="text-[#525866]">Streamlined pipelines &amp; automated workflows</span>
            <span className="font-mono-tech text-[#2563EB]">ACTIVE</span>
          </div>
        </div>
      )
  }
}

export function ServicesShowcase() {
  return (
    <section className="w-full bg-white py-16 sm:py-24 border-b border-[#E4E4DF]">
      <div className="frame-full space-y-12">
        {servicesList.map((service, idx) => {
          const Icon = iconMap[service.visualKind]
          const isReversed = idx % 2 === 1
          return (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-28 rounded-3xl border border-[#E4E4DF] p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                style={{ background: idx % 2 === 0 ? "#FFFFFF" : "#F6F5F1" }}
              >
                <div className={`lg:col-span-6 space-y-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#EEF3FB] border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB]">
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="eyebrow-mono">Service {service.index}</div>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <div className="font-display font-semibold text-lg text-[#111318]">
                    {service.headline}
                  </div>
                  <p className="text-base text-[#525866] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {service.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#111318]"
                      >
                        <CheckCircle2 size={15} className="text-[#2563EB] shrink-0 mt-1" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E4E4DF] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#E4E4DF] text-[#525866]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="cta-pill-dark"
                      style={{ padding: "0.7rem 1.35rem", fontSize: "0.84rem" }}
                    >
                      Inquire
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                  <DistinctServiceVisual service={service} />
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
