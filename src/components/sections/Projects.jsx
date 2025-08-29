
import { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import Container from '../layout/Container'
import ProjectCard from '../common/ProjectCard'
import Button from '../common/Button'
import {
    getProjects,
    projectCategories,
    allTechnologies,
    getProjectsByCategory
} from '../../data/projects'

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [selectedTech, setSelectedTech] = useState('')
    const [searchQuery, setSearchQuery] = useState('')
    const [sortBy, setSortBy] = useState('priority') // priority, year, title
    const scrollContainerRef = useRef(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)
    const [isOverflowing, setIsOverflowing] = useState(false)

    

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

    const checkScroll = useCallback(() => {
        const container = scrollContainerRef.current
        if (container) {
            const { scrollLeft, scrollWidth, clientWidth } = container
            setCanScrollLeft(scrollLeft > 0)
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth)
            setIsOverflowing(scrollWidth > clientWidth)
        }
    }, [scrollContainerRef]);

    const scrollLeft = () => {
        scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' })
    }

    const scrollRight = () => {
        scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' })
    }

    useEffect(() => {
        const container = scrollContainerRef.current
        if (container) {
            container.addEventListener('scroll', checkScroll)
            checkScroll() // Initial check
            window.addEventListener('resize', checkScroll) // Check on resize
        }
        return () => {
            if (container) {
                container.removeEventListener('scroll', checkScroll)
                window.removeEventListener('resize', checkScroll)
            }
        }
    }, [checkScroll])

    return (
        <section id="projects" className="relative py-12 lg:py-16 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
            <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-[url('/path/to/pattern.svg')] opacity-5"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.05)_0%,transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(99,102,241,0.03)_50%,transparent_75%)]"></div>
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
            </div>

            <Container className="relative z-10">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg mb-8">
                        <span className="mr-2">🚀</span>
                        My Work
                    </div>
                    <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-6">
                        Projects
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        A showcase of my work in full-stack development, microservices, and more.
                    </p>
                </div>

                {/* Filters & Search */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg mb-12 border border-gray-200/50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div className="md:col-span-1">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search projects..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                />
                                <svg className="absolute left-3 top-3 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <div className="flex flex-wrap justify-center md:justify-end gap-2">
                                {projectCategories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setActiveCategory(category.id)}
                                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                                            activeCategory === category.id
                                                ? 'bg-blue-600 text-white shadow-md'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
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

                {/* Projects Scroller */}
                <div className="relative">
                    <div ref={scrollContainerRef} className="flex space-x-8 pb-8 -mx-4 px-4 hide-scrollbar overflow-x-auto">
                        {filteredProjects.map((project) => (
                            <div key={project.id} className="flex-shrink-0 w-full sm:w-[350px]">
                                <ProjectCard project={project} />
                            </div>
                        ))}
                    </div>

                    {/* Scroll Arrows */}
                    {isOverflowing && (
                        <>
                            <button
                                onClick={scrollLeft}
                                disabled={!canScrollLeft}
                                className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-blue-600 text-white rounded-full shadow-md w-10 h-10 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:bg-blue-700"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={scrollRight}
                                disabled={!canScrollRight}
                                className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-blue-600 text-white rounded-full shadow-md w-10 h-10 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:bg-blue-700"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>

                

                {filteredProjects.length === 0 && (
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
            </Container>
        </section>
    )
}
