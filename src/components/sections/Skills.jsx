import { useState } from 'react'
import Container from '../layout/Container'
import SectionHeader from '../layout/SectionHeader'
import { skillCategories, tools, certifications, practices } from '../../data/skills'

export default function Skills() {
    const [activeTab, setActiveTab] = useState('frontend')

    const getColorClasses = (color) => {
        const colors = {
            blue: { bg: 'bg-blue-500', text: 'text-blue-400', light: 'bg-blue-500/20', border: 'border-blue-400' },
            green: { bg: 'bg-green-500', text: 'text-green-400', light: 'bg-green-500/20', border: 'border-green-400' },
            purple: { bg: 'bg-purple-500', text: 'text-purple-400', light: 'bg-purple-500/20', border: 'border-purple-400' },
            orange: { bg: 'bg-orange-500', text: 'text-orange-400', light: 'bg-orange-500/20', border: 'border-orange-400' },
            indigo: { bg: 'bg-indigo-500', text: 'text-indigo-400', light: 'bg-indigo-500/20', border: 'border-indigo-400' }
        }
        return colors[color] || colors.blue
    }

    return (
        <section id="skills" className="relative py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">

            {/* Animated background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.3),transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(120,200,255,0.2),transparent_50%)]"></div>

                {/* Floating particles */}
                <div className="absolute top-20 left-1/4 w-1 h-1 bg-blue-400 rounded-full animate-ping animation-delay-1000"></div>
                <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-purple-400 rounded-full animate-ping animation-delay-3000"></div>
                <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping animation-delay-5000"></div>
            </div>

            <Container className="relative z-10">

                {/* Enhanced Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/10 backdrop-blur-sm text-blue-300 border border-blue-400/30 mb-6">
                        <span className="mr-2">⚡</span>
                        Technical Expertise
                    </div>

                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                        Skills & <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Technologies</span>
                    </h2>

                    <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                        A comprehensive overview of my technical skills, tools, and professional development.
                    </p>
                </div>

                {/* Enhanced Skills Categories */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {Object.entries(skillCategories).map(([key, category]) => {
                        const colors = getColorClasses(category.color)
                        const isActive = activeTab === key

                        return (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`
                  group relative inline-flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300
                  ${isActive
                                    ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                                    : 'bg-white/5 text-blue-200 hover:bg-white/10 hover:text-white'
                                }
                  border border-white/20 hover:border-white/40
                `}
                            >
                <span className="text-2xl mr-3 group-hover:scale-110 transition-transform duration-200">
                  {category.icon}
                </span>
                                <span className="relative z-10">{category.name}</span>

                                {/* Glow effect for active tab */}
                                {isActive && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur"></div>
                                )}
                            </button>
                        )
                    })}
                </div>

                {/* Active Skills Category - Enhanced Dark Theme */}
                <div className="max-w-6xl mx-auto mb-16">
                    {Object.entries(skillCategories).map(([key, category]) => {
                        if (key !== activeTab) return null
                        const colors = getColorClasses(category.color)

                        return (
                            <div key={key} className="glass-dark rounded-3xl p-8 border border-white/10">
                                <div className="text-center mb-8">
                                    <div className="text-6xl mb-4 animate-float">{category.icon}</div>
                                    <h3 className={`text-3xl font-bold mb-4`}>
                    <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                      {category.name}
                    </span>
                                    </h3>
                                    <p className="text-blue-200">
                                        {category.skills.length} technologies • {category.skills.reduce((acc, skill) => acc + skill.projects, 0)} projects completed
                                    </p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    {category.skills.map((skill, index) => (
                                        <div key={index} className="group relative">

                                            {/* Skill Header */}
                                            <div className="flex justify-between items-center mb-3">
                                                <div>
                                                    <h4 className="font-semibold text-white group-hover:text-blue-300 transition-colors text-lg">
                                                        {skill.name}
                                                    </h4>
                                                    <p className="text-sm text-blue-300">
                                                        {skill.experience} • {skill.projects} projects
                                                    </p>
                                                </div>
                                                <div className="text-right">
                          <span className={`text-lg font-bold ${colors.text}`}>
                            {skill.level}%
                          </span>
                                                </div>
                                            </div>

                                            {/* Enhanced Progress Bar */}
                                            <div className="relative w-full bg-white/10 rounded-full h-3 mb-4 overflow-hidden">
                                                <div
                                                    className={`absolute top-0 left-0 h-full ${colors.bg} rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg`}
                                                    style={{
                                                        width: `${skill.level}%`,
                                                        transitionDelay: `${index * 100}ms`,
                                                        boxShadow: `0 0 20px ${colors.bg.includes('blue') ? '#3b82f6' : colors.bg.includes('green') ? '#10b981' : '#8b5cf6'}50`
                                                    }}
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                                                </div>
                                            </div>

                                            {/* Skill hover effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Tools & Certifications Grid - Enhanced */}
                <div className="grid lg:grid-cols-2 gap-12 mb-16">

                    {/* Enhanced Development Tools */}
                    <div className="glass-dark rounded-3xl p-8 border border-white/10">
                        <div className="text-center mb-8">
                            <div className="text-5xl mb-4 animate-float animation-delay-1000">🛠️</div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                                Tools & Software
                            </h3>
                            <p className="text-blue-200">
                                Daily development tools and platforms
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {tools.map((tool, index) => (
                                <div key={index} className="group flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/20">
                                    <div>
                                        <p className="font-medium text-white group-hover:text-blue-300 transition-colors">{tool.name}</p>
                                        <p className="text-sm text-blue-300">{tool.category}</p>
                                    </div>
                                    <span className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                                        tool.usage === 'Daily'
                                            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                    }`}>
                    {tool.usage}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Enhanced Certifications */}
                    <div className="glass-dark rounded-3xl p-8 border border-white/10">
                        <div className="text-center mb-8">
                            <div className="text-5xl mb-4 animate-float animation-delay-2000">🏆</div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                                Certifications
                            </h3>
                            <p className="text-blue-200">
                                Professional credentials and training
                            </p>
                        </div>

                        <div className="space-y-6 mb-8">
                            {certifications.map((cert, index) => (
                                <div key={index} className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                                                {cert.name}
                                            </h4>
                                            <p className="text-blue-200 mb-2">
                                                {cert.issuer}
                                            </p>
                                            <p className="text-sm text-blue-400">
                                                Completed {cert.date}
                                            </p>
                                        </div>
                                        <span className={`text-xs px-3 py-1 rounded-full font-medium border ${
                                            cert.type === 'Professional'
                                                ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                                                : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                                        }`}>
                      {cert.type}
                    </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Enhanced Best Practices */}
                        <div className="border-t border-white/10 pt-8">
                            <h4 className="font-semibold text-white mb-6 text-center">Development Practices</h4>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {practices.map((practice, index) => (
                                    <span key={index} className="text-sm bg-white/10 text-blue-200 px-4 py-2 rounded-full border border-white/20 hover:bg-white/20 hover:text-white transition-all duration-300">
                    {practice}
                  </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Professional Summary */}
                <div className="text-center glass-dark rounded-3xl p-12 border border-white/10">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-5xl mb-6 animate-float animation-delay-3000">🚀</div>
                        <h3 className="text-3xl font-bold text-white mb-6">
                            Professional <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Focus</span>
                        </h3>
                        <p className="text-xl text-blue-100 leading-relaxed mb-8">
                            Specialized in building scalable microservices architectures and full-stack web applications.
                            Passionate about clean code, test-driven development, and continuous learning. Currently focused
                            on AI integration and cloud-native solutions.
                        </p>
                        <div className="flex flex-wrap justify-center gap-8">
                            <div className="flex items-center text-blue-200">
                                <svg className="w-6 h-6 mr-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="font-medium">95% Test Coverage Advocate</span>
                            </div>
                            <div className="flex items-center text-blue-200">
                                <svg className="w-6 h-6 mr-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                <span className="font-medium">Agile Development Expert</span>
                            </div>
                            <div className="flex items-center text-blue-200">
                                <svg className="w-6 h-6 mr-3 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                <span className="font-medium">Microservices Architecture</span>
                            </div>
                        </div>
                    </div>
                </div>

            </Container>
        </section>
    )
}
