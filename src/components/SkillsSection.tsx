'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'

export function SkillsSection() {
  const skillCategories = [
    {
      title: 'Backend & Architecture',
      skills: [
        { name: 'Java & Spring Boot / Spring Modulith', level: 90, color: 'from-emerald-400 to-blue-400' },
        { name: 'Node.js & Express.js', level: 90, color: 'from-green-500 to-green-700' },
        { name: 'RESTful APIs / Clean Architecture', level: 90, color: 'from-indigo-400 to-indigo-600' },
        { name: 'OAuth2 & JWT Authentication', level: 88, color: 'from-pink-400 to-pink-600' },
        { name: 'Spring Data JPA & Socket.io', level: 85, color: 'from-cyan-400 to-cyan-600' }
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js & Next.js', level: 90, color: 'from-blue-400 to-blue-600' },
        { name: 'TypeScript & JavaScript (ES6+)', level: 90, color: 'from-yellow-400 to-yellow-600' },
        { name: 'Redux & Ant Design', level: 88, color: 'from-purple-400 to-purple-600' },
        { name: 'Tailwind CSS / Bootstrap', level: 88, color: 'from-cyan-400 to-cyan-600' },
        { name: 'HTML5 / CSS3', level: 95, color: 'from-orange-400 to-red-500' }
      ]
    },
    {
      title: 'Database & Caching',
      skills: [
        { name: 'Microsoft SQL Server & Flyway', level: 88, color: 'from-blue-500 to-blue-700' },
        { name: 'Redis (Caching & Distributed Sessions)', level: 85, color: 'from-red-400 to-red-600' },
        { name: 'MongoDB / Mongoose', level: 88, color: 'from-green-600 to-green-800' },
        { name: 'SQL / NoSQL / Oracle', level: 80, color: 'from-indigo-400 to-indigo-600' }
      ]
    },
    {
      title: 'DevOps & AI Tooling',
      skills: [
        { name: 'Git / GitHub / GitHub Projects', level: 92, color: 'from-gray-400 to-gray-600' },
        { name: 'Nginx / Reverse Proxy / NSSM', level: 85, color: 'from-green-400 to-green-600' },
        { name: 'Docker & k6 Load Testing', level: 82, color: 'from-blue-400 to-blue-600' },
        { name: 'AI Coding Agents / Custom Skills / MCP', level: 90, color: 'from-purple-400 to-pink-400' },
        { name: 'Postman / VS Code / Eclipse / PyCharm', level: 90, color: 'from-orange-400 to-orange-600' }
      ]
    },
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', level: 90, color: 'from-orange-400 to-red-500' },
        { name: 'JavaScript', level: 90, color: 'from-yellow-400 to-yellow-600' },
        { name: 'TypeScript', level: 88, color: 'from-blue-500 to-blue-700' },
        { name: 'Python', level: 80, color: 'from-green-400 to-green-600' },
        { name: 'C', level: 75, color: 'from-gray-400 to-gray-600' }
      ]
    },
    {
      title: 'Computer Science',
      skills: [
        { name: 'Data Structures & Algorithms', level: 85, color: 'from-purple-400 to-purple-600' },
        { name: 'OOP & Design Patterns', level: 90, color: 'from-blue-400 to-blue-600' },
        { name: 'Operating Systems', level: 80, color: 'from-green-400 to-green-600' },
        { name: 'Software Engineering & Agile/Scrum', level: 85, color: 'from-indigo-400 to-indigo-600' },
        { name: 'Artificial Intelligence', level: 75, color: 'from-pink-400 to-pink-600' }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-white mb-6">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-400 mx-auto"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A collection of tools, languages, and technologies I use to build scalable applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 bg-black/50 border-white/10 backdrop-blur-sm h-full">
                <h3 className="text-xl text-white mb-6 text-center">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        duration: 0.6
                      }}
                      viewport={{ once: true }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-gray-300 text-sm">{skill.name}</span>
                        <span className="text-gray-400 text-xs shrink-0">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            duration: 1,
                            ease: 'easeOut'
                          }}
                          viewport={{ once: true }}
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl text-white mb-8">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center items-center gap-4 opacity-60">
            {[
              'Java', 'Spring Boot', 'Spring Modulith', 'React', 'TypeScript',
              'Node.js', 'Express', 'SQL Server', 'Redis', 'Flyway', 'MongoDB',
              'Next.js', 'Redux', 'Ant Design', 'OAuth2', 'JWT', 'Tailwind CSS',
              'Nginx', 'Docker', 'k6', 'Git', 'Postman', 'MCP'
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.03, duration: 0.3 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-white/5 text-gray-400 rounded-lg border border-white/10 text-sm hover:bg-white/10 transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
