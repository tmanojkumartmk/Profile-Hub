import { useState } from 'react'
import Container from '../layout/Container'
import ProjectCard from '../ui/ProjectCard'
import Button from '../ui/Button'
import { getProjects, getFeaturedProjects } from '../../data/projects'

export default function Projects({ showAll = false }) {
    const [activeFilter, setActiveFilter] = useState('all')
    const allProjects = getProjects()
    const featuredProjects = getFeaturedProjects()
    const projectsToShow = showAll ? allProjects : featuredProjects

    const projectFilters = [
        { id: 'all', name: 'All Projects', count: featuredProjects.length },
        { id: 'professional', name: 'Professional', count: featuredProjects.filter(p => p.category === 'Professional').length },
        { id: 'personal', name: 'Personal', count: featuredProjects.filter(p => p.category === 'Personal').length }
    ]

    const filteredProjects = activeFilter === 'all'
        ? projectsToShow
        : projectsToShow.filter(project => project.category.toLowerCase() === activeFilter)

    return (
        <section id="projects" className="relative py-20 lg:py-24 bg-white overflow-hidden">

            {/* Enhanced Background Pattern */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.05)_0%,transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(99,102,241,0.03)_50%,transparent_75%)]"></div>
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
            </div>

            <Container className="relative z-10">

                {/* Enhanced Section Header */}
                <div className="text-center mb-16">
                    {/* Animated Badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200/50 mb-8 shadow-lg backdrop-blur-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
                        <span className="mr-2">🚀</span>
                        Featured Work
                    </div>

                    {/* Enhanced Title */}
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
                        My{' '}
                        <span className="relative">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                Projects
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </span>
                    </h2>

                    {/* Enhanced Description */}
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                        A showcase of my recent work in full-stack development, microservices architecture,
                        and innovative web applications that solve real-world problems.
                    </p>

                    {/* Project Stats */}
                    <div className="flex flex-wrap justify-center gap-8 mb-12">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-1">{allProjects.length}</div>
                            <div className="text-sm text-gray-500 font-medium">Total Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-green-600 mb-1">6+</div>
                            <div className="text-sm text-gray-500 font-medium">Microservices</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-600 mb-1">2+</div>
                            <div className="text-sm text-gray-500 font-medium">Years Experience</div>
                        </div>
                    </div>

                    {/* Enhanced Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {projectFilters.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`group relative px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                                    activeFilter === filter.id
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                                        : 'bg-white/80 text-gray-600 hover:bg-gray-50 hover:text-blue-600 border border-gray-200'
                                }`}
                            >
                <span className="relative z-10">
                  {filter.name} ({filter.count})
                </span>
                                {activeFilter === filter.id && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-90"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Enhanced Projects Display */}
                <div className="space-y-12 mb-16">
                    {filteredProjects.map((project, index) => (
                        <div key={project.id} className="group max-w-7xl mx-auto">
                            <ProjectCard
                                project={project}
                                index={index}
                                variant="enhanced"
                            />
                        </div>
                    ))}
                </div>

                {/* Enhanced CTA Section */}
                {!showAll && (
                    <div className="relative">
                        {/* Background decoration */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-3xl opacity-50"></div>

                        <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-gray-200/50 shadow-xl">
                            <div className="text-center max-w-3xl mx-auto">
                                <div className="text-5xl mb-6">💼</div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                    Want to see more of my work?
                                </h3>
                                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                    Explore my complete portfolio with detailed case studies, technical deep-dives,
                                    and interactive project demonstrations.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="group hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                                        onClick={() => document.getElementById('projects-page')?.scrollIntoView({ behavior: 'smooth' })}
                                    >
                                        <span>View All Projects</span>
                                        <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="lg"
                                        onClick={() => window.open('https://github.com/tmanojkumartmk', '_blank')}
                                        className="group hover:scale-105 transition-all duration-300"
                                    >
                                        <svg className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.30 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                        </svg>
                                        <span>Visit GitHub</span>
                                    </Button>
                                </div>

                                {/* Social Proof */}
                                <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                                        Production Ready
                                    </div>
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                                        Well Documented
                                    </div>
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                                        Open Source
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </Container>
        </section>
    )
}
