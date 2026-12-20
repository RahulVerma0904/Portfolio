"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Layout, Server, Wrench } from "lucide-react";
import { portfolioData, SkillGroup } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<SkillGroup["iconName"], typeof Layout> = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies I Work With"
          subtitle="A balanced stack spanning frontend, backend, databases, developer tools, and core CS fundamentals."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillGroups.map((group, groupIdx) => {
            const Icon = iconMap[group.iconName];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: groupIdx * 0.06,
                  ease: "easeOut",
                }}
                className="portfolio-card group flex flex-col p-4 sm:p-5"
                data-cursor-label={`${group.category} Stack`}
              >
                {/* Header with icon rotate/bounce on card hover */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 text-accent-secondary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text-primary">
                      {group.category}
                    </h3>
                    <p className="text-xs text-text-muted">{group.description}</p>
                  </div>
                </div>

                {/* Animated Progress Bars */}
                <div className="mt-4 space-y-2.5">
                  {group.skills.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium text-text-primary">
                          {skill.name}
                        </span>
                        <span className="text-[11px] font-medium text-text-muted">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-secondary">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.7,
                            delay: 0.1 + idx * 0.06,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hover-lift Skill Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={`${group.id}-chip-${skill.name}`}
                      className="rounded-md border border-border-subtle bg-bg-secondary/70 px-2 py-0.5 text-[11px] font-medium text-text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:text-text-primary"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
