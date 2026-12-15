"use client"

import { Sparkles, Users, BookOpen, Compass } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"

const culturePillars = [
  {
    icon: Sparkles,
    title: "Innovation in Practice",
    description:
      "We encourage curiosity and thoughtful experimentation across modern frontend systems, ERP modeling, and applied AI workflows.",
  },
  {
    icon: Users,
    title: "Collaborative Ownership",
    description:
      "Small, cohesive engineering and design teams working closely with founding leadership — where every contribution shapes real deployments.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "From internal engineering reviews to structured mentorship across 19+ technical tracks, growth and skill mastery sit at the center of our culture.",
  },
  {
    icon: Compass,
    title: "Craft & Clarity",
    description:
      "Whether shipping client web portals or internal platforms, we value readable code, clean architecture, and visual polish.",
  },
]

export function CultureSection() {
  return (
    <SectionContainer bg="secondary" id="culture">
      <div className="container-main">
        <SectionHeading
          eyebrow="Our Culture"
          title="Built around collaboration, learning, and craft"
          subtitle="How our teams work together at Charvex Global LLP."
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {culturePillars.map((item, i) => {
            const Icon = item.icon
            return (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="card-premium p-6 h-full flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-[#F2E5DB] flex items-center justify-center mb-5">
                    <Icon size={20} style={{ color: "#C87549" }} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#252421] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#74716B] leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </SectionContainer>
  )
}
