
import { useState } from 'react'
import Container from '../layout/Container'
import { skillCategories, tools, certifications, practices } from '../../data/skills'

export default function Skills() {
    const [activeTab, setActiveTab] = useState('frontend')

    return (
        <section id="skills" className="relative py-20 lg:py-24 bg-gray-50 overflow-hidden">
            <Container className="relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200/50 mb-8 shadow-lg backdrop-blur-sm">
                        <span className="mr-2">⚡</span>
                        Technical Expertise
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
                        Skills & Technologies
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        A comprehensive overview of my technical skills, tools, and professional development.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-1">
                        <div className="space-y-4">
                            {Object.entries(skillCategories).map(([key, category]) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveTab(key)}
                                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                                        activeTab === key
                                            ? 'bg-blue-600 text-white shadow-lg'
                                            : 'bg-white hover:bg-gray-100'
                                    }`}
                                >
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-4">{category.icon}</span>
                                        <span className="font-semibold text-lg">{category.name}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        {Object.entries(skillCategories).map(([key, category]) => {
                            if (key !== activeTab) return null

                            return (
                                <div key={key} className="bg-white rounded-2xl shadow-lg p-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {category.skills.map((skill, index) => (
                                            <div key={index} className="group">
                                                <div className="flex justify-between items-center mb-2">
                                                    <h4 className="font-semibold text-gray-800 text-lg">
                                                        {skill.name}
                                                    </h4>
                                                    <span className="text-lg font-bold text-blue-600">
                                                        {skill.level}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                                    <div
                                                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000 ease-out"
                                                        style={{ width: `${skill.level}%`, transitionDelay: `${index * 100}ms` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mt-16">
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="text-center mb-6">
                            <div className="text-4xl mb-4">🛠️</div>
                            <h3 className="text-2xl font-bold text-gray-900">
                                Tools & Software
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {tools.map((tool, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <p className="font-medium text-gray-800">{tool.name}</p>
                                    <span className="text-sm text-gray-500">{tool.usage}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="text-center mb-6">
                            <div className="text-4xl mb-4">🏆</div>
                            <h3 className="text-2xl font-bold text-gray-900">
                                Certifications
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {certifications.map((cert, index) => (
                                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                                    <h4 className="font-semibold text-gray-800">{cert.name}</h4>
                                    <p className="text-sm text-gray-600">{cert.issuer}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="text-center mb-6">
                            <div className="text-4xl mb-4">🚀</div>
                            <h3 className="text-2xl font-bold text-gray-900">
                                Practices
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {practices.map((practice, index) => (
                                <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                                    {practice}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}
