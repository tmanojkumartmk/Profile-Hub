import { useState, useMemo } from 'react'
import Container from '../layout/Container'
import ProjectCard from '../ui/ProjectCard'
import Button from '../ui/Button'
import {
    getProjects,
    projectCategories,
    allTechnologies,
    getProjectsByCategory,
    getProjectsByTechnology,
    searchProjects
} from '../../data/projects'

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [selectedTech, setSelectedTech] = useState('')
    const [searchQuery, setSearchQuery] = useState('')
    const [sortBy, setSortBy] = useState('priority') // priority, year, title

    // Filter and sort projects
    const filteredProjects = useMemo(() => {
        let projects = getProjects()

        // Apply category filter
        if (activeCategory !== 'all') {
            projects = getProjectsByCategory(activeCategory)
        }

        // Apply technology filter
        if (selectedTech) {
            projects = projects.filter(project =>
                project.technologies.includes(selectedTech)
            )
        }

        // Apply search filter
        if (searchQuery) {
            projects = projects.filter(project =>
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.technologies.some(tech =>
                    tech.toLowerCase().includes(searchQuery.toLowerCase())
                )
            )
        }

        // Apply sorting
        projects.sort((a, b) => {
            switch (sortBy) {
                case 'year':
                    return b.year.localeCompare(a.year)
                case 'title':
                    return a.title.localeCompare(b.title)
                case 'priority':
                default:
                    return a.priority - b.priority
            }
        })

        return projects
    }, [activeCategory, selectedTech, searchQuery, sortBy])

    const clearFilters = () => {
        setActiveCategory('all')
        setSelectedTech('')
        setSearchQuery('')
        setSortBy('priority')
    }

    return (
        <section id="projects-page" className="py-16 lg:py-20 bg-gray-50">
            <Container>

                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
                        All Projects
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        A comprehensive showcase of my work in full-stack development, microservices architecture,
                        AI integration, and infrastructure automation.
                    </p>
                </div>

                {/* Filters & Search */}
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-12">

                    {/* Search Bar */}
                    <div className="mb-6">
                        <div className="relative max-w-md mx-auto">
                            <input
                                type="text"
                                placeholder="Search projects, technologies..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {projectCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                    activeCategory === category.id
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {category.name}
                                <span className="ml-2 text-sm opacity-75">({category.count})</span>
                            </button>
                        ))}
                    </div>

                    {/* Technology Filter & Sort */}
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">

                        {/* Technology Filter */}
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium text-gray-700">Technology:</label>
                            <select
                                value={selectedTech}
                                onChange={(e) => setSelectedTech(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">All Technologies</option>
                                {allTechnologies.map((tech) => (
                                    <option key={tech} value={tech}>{tech}</option>
                                ))}
                            </select>
                        </div>

                        {/* Sort Options */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <label className="text-sm font-medium text-gray-700">Sort by:</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="priority">Priority</option>
                                    <option value="year">Year</option>
                                    <option value="title">Name</option>
                                </select>
                            </div>

                            {/* Clear Filters */}
                            {(activeCategory !== 'all' || selectedTech || searchQuery || sortBy !== 'priority') && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearFilters}
                                >
                                    Clear Filters
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Results Summary */}
                <div className="flex items-center justify-between mb-8">
                    <p className="text-gray-600">
                        Showing {filteredProjects.length} of {getProjects().length} projects
                    </p>

                    {/* View Toggle - Could add grid/list view */}
                    <div className="text-sm text-gray-500">
                        {searchQuery && (
                            <span>Results for "{searchQuery}"</span>
                        )}
                    </div>
                </div>

                {/* Projects Grid */}
                {filteredProjects.length > 0 ? (
                    <div className="space-y-8">
                        {filteredProjects.map((project) => (
                            <div key={project.id} className="max-w-4xl mx-auto">
                                <ProjectCard
                                    project={project}
                                    variant="detailed"
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                            <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
                        <p className="text-gray-600 mb-4">
                            Try adjusting your filters or search terms.
                        </p>
                        <Button variant="outline" onClick={clearFilters}>
                            Clear all filters
                        </Button>
                    </div>
                )}

                {/* Footer CTA */}
                <div className="text-center mt-16 pt-8 border-t border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Interested in Working Together?
                    </h3>
                    <p className="text-gray-600 mb-6">
                        I'm always open to discussing new opportunities and interesting projects.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            variant="primary"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Get In Touch
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => window.open('https://github.com/tmanojkumartmk', '_blank')}
                        >
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                            View GitHub
                        </Button>
                    </div>
                </div>

            </Container>
        </section>
    )
}
