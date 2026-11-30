'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Briefcase, Calendar } from 'lucide-react'

export function ExperienceSection() {
  const experiences = [
    {
      role: 'Full-Stack Engineer',
      company: 'EPS (Electric Power Systems)',
      period: 'Apr 2026 – Present',
      type: 'Full-time',
      highlights: [
        {
          label: 'Project Management Platform (PMP)',
          detail:
            'Architected a modular monolith backend using Spring Boot and a React/TypeScript frontend for enterprise project tracking, isolating domain boundaries across core modules and securing multi-role access with OAuth2, JWT, and Redis session management.',
        },
        {
          label: 'Dashboard Analytics & Performance',
          detail:
            'Built event-driven progress rollup pipelines powering executive and chairman dashboards; eliminated N+1 query bottlenecks and added Redis caching to reduce dashboard API response time.',
        },
        {
          label: 'Collection VIP South Cairo API',
          detail:
            'Built a production REST API (Spring Boot, SQL Server) for South Cairo Electricity Distribution Co., enforcing idempotent payment processing, automated transaction reversals, and daily treasury settlement with zero duplicate postings.',
        },
        {
          label: 'DevOps',
          detail:
            'Managed production deployments using NSSM Windows services and Nginx reverse proxy.',
        },
        {
          label: 'Engineering Workflow & Tooling',
          detail:
            'Standardized plan-driven development and automated code-review guardrails using custom AI Agent Skills and MCP integrations.',
        },
      ],
    },
    {
      role: 'Teaching Assistant',
      company: 'Software Track - Digilians (MCIT)',
      period: 'Sep 2025 – Present',
      type: 'Full-time Sep 2025 – Mar 2026, Part-time Apr 2026 – Present',
      highlights: [
        {
          label: 'Mentorship & Supervision',
          detail:
            'Supervise coding workshops and guide students through capstone projects focused on emerging technologies.',
        },
        {
          label: 'Curriculum Development',
          detail:
            'Contribute to the architectural design of technical curricula to align educational programs with modern market standards.',
        },
      ],
    },
    {
      role: 'MERN Stack Instructor',
      company: 'TCSC - Arab Open University',
      period: 'Dec 2025 – Sep 2026',
      type: 'Part-time',
      highlights: [
        {
          label: 'Full-Stack Instruction',
          detail:
            'Delivered comprehensive lectures and hands-on coding sessions on Full-Stack development (MERN) to undergraduate students, and guided students through building real-world web applications.',
        },
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-white mb-6">Professional Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Building enterprise full-stack systems, production REST APIs, and mentoring the next generation of software engineers.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.role}-${exp.company}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gray-900/50 border-white/10 hover:border-emerald-500/50 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400 shrink-0">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl text-white mb-1">{exp.role}</h3>
                      <p className="text-emerald-400 text-lg">{exp.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                    <span className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-sm border border-white/10">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((item) => (
                    <li key={item.label} className="flex items-start gap-3 text-gray-300 leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                      <span>
                        <span className="text-white font-semibold">{item.label}:</span>{' '}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
