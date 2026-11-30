'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Code, Lightbulb, Server, Users } from 'lucide-react'

export function AboutSection() {
  const features = [
    {
      icon: Code,
      title: 'Full-Stack Development',
      description:
        'Building scalable web applications and RESTful APIs with React, TypeScript, Node.js, Express, Java, and Spring Boot.'
    },
    {
      icon: Lightbulb,
      title: 'Engineering Background',
      description:
        'B.Sc. in Systems & Computer Engineering (Al-Azhar University, Ranked 6th with Honors), blending system design with clean code practices.'
    },
    {
      icon: Users,
      title: 'Enterprise & Mentorship',
      description:
        'Full-Stack Engineer at EPS and Teaching Assistant at Digilians (MCIT), delivering enterprise systems and mentoring developers.'
    },
    {
      icon: Server,
      title: 'Architecture & DevOps',
      description:
        'Experienced in Modular Monolith design, SQL Server & Redis caching, Nginx reverse proxy deployments, and AI-assisted workflows.'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-white mb-6">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-400 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE - BIO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl text-white mb-4">
              Software Engineer | MERN Stack & Spring Boot Developer
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Hi, I'm <span className="text-emerald-400 font-semibold">Abdalla Mahmoud</span>,
              a Software Engineer specializing in full-stack web development using{' '}
              <span className="text-emerald-400">React, TypeScript, Node.js, Express.js, Java, and Spring Boot</span>.
              I hold a <span className="text-blue-400 font-semibold">B.Sc. in Systems and Computer Engineering</span> from
              Al-Azhar University (Graduated 2023 with Excellence and Honors, Ranked 6th).
            </p>
            <p className="text-gray-300 leading-relaxed">
              Currently, I work as a <span className="text-emerald-400 font-semibold">Full-Stack Engineer at Electric Power Systems (EPS)</span>,
              where I architect modular monolith backends (<span className="text-emerald-400">Spring Boot, Spring Modulith</span>) and
              React/TypeScript frontends for enterprise project tracking, build production REST APIs backed by{' '}
              <span className="text-blue-400">SQL Server</span>, optimize dashboard analytics with{' '}
              <span className="text-blue-400">Redis caching</span>, and manage production deployments using NSSM and Nginx.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Alongside my engineering role, I serve as a{' '}
              <span className="text-emerald-400">Teaching Assistant (Software Track) at Digilians (MCIT)</span> and previously worked as a{' '}
              <span className="text-emerald-400">MERN Stack Instructor at TCSC – Arab Open University</span>,
              mentoring students through coding workshops and real-world full-stack web applications.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Previously, I completed the <span className="text-emerald-400">Intensive Training Program (MERN Stack Track)</span> at ITI
              Mansoura Branch, the <span className="text-emerald-400">Valeo Techie Degree</span>, and trained at{' '}
              <span className="text-emerald-400">Siemens EDA</span>, building a strong foundation from C/Embedded C and software testing
              to modern cloud-ready web platforms.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My strength lies in clean software architecture, scalable RESTful APIs, relational and NoSQL database optimization (
              <span className="text-blue-400">SQL Server, Redis, MongoDB</span>), and AI-assisted engineering workflows using{' '}
              <span className="text-emerald-400">Custom Agent Skills and MCP integrations</span>.
            </p>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-3 mt-6"
            >
              {['Problem Solver', 'Team Player', 'Quick Learner', 'Detail Oriented'].map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30"
                >
                  {trait}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - FEATURE CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 bg-black/50 border-white/10 hover:border-emerald-500/50 transition-all duration-300 group">
                  <div className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-white text-lg mb-2">{feature.title}</h4>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
