import { useState } from 'react'
import Button from './Button'

export default function ProjectCard({ project, index = 0 }) {
    const [isHovered, setIsHovered] = useState(false)

    const handleGitHubClick = () => {
        if (project.links.github) {
            window.open(project.links.github, '_blank')
        }
    }

    const handleLiveClick = () => {
        if (project.links.live) {
            window.open(project.links.live, '_blank')
        }
    }

    return (
        <div
            className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 w-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                {/* Project Image/Demo Section */}
                <div className="w-full md:w-1/2 relative bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                    <div className="w-full h-full min-h-[300px] md:min-h-[400px] lg:min-h-[450px] relative flex items-center justify-center p-6 md:p-8 lg:p-12">

                        {/* Project Content Container */}
                        <div className="flex items-center justify-center h-full w-full">
                            <div className="text-center w-full max-w-sm">

                                {/* Icon Container */}
                                <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl border border-white/20">
                                    <svg className="w-10 h-10 md:w-12 md:h-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>

                                {/* Project Info */}
                                <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 leading-tight">
                                    {project.title}
                                </h4>
                                <p className="text-sm md:text-base text-gray-600 font-medium mb-2">
                                    {project.category} Project
                                </p>
                                <p className="text-xs md:text-sm text-gray-500">
                                    {project.technologies.slice(0, 2).join(' • ')}
                                </p>
                            </div>
                        </div>

                        {/* Hover Overlay with Actions */}
                        <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-all duration-300 ${
                            isHovered ? 'opacity-100' : 'opacity-0'
                        }`}>
                            <div className="flex items-center justify-center h-full w-full p-6">
                                <div className="flex flex-col gap-3 w-full max-w-xs">
                                    {project.links.github && (
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={handleGitHubClick}
                                            className="bg-white/95 hover:bg-white text-gray-900 shadow-lg border-0 font-semibold w-full justify-center"
                                        >
                                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                            </svg>
                                            View Code
                                        </Button>
                                    )}
                                    {project.links.live ? (
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={handleLiveClick}
                                            className="shadow-lg font-semibold w-full justify-center"
                                        >
                                            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            Live Demo
                                        </Button>
                                    ) : (
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            className="shadow-lg font-semibold cursor-default opacity-75 w-full justify-center"
                                            disabled
                                        >
                                            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0h3m2 0h5M9 7h6m-6 4h6m-6 4h6" />
                                            </svg>
                                            Internal Project
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Status Badge */}
                        <div className="absolute top-4 left-4 md:top-6 md:left-6">
                            <span className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm ${
                                project.status === 'Production'
                                    ? 'bg-green-100/95 text-green-800 border border-green-200/50'
                                    : project.status === 'Complete'
                                        ? 'bg-blue-100/95 text-blue-800 border border-blue-200/50'
                                        : 'bg-purple-100/95 text-purple-800 border border-purple-200/50'
                            }`}>
                                {project.status}
                            </span>
                        </div>

                        {/* Featured Badge */}
                        {project.featured && (
                            <div className="absolute top-4 right-4 md:top-6 md:right-6">
                                <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-yellow-100/95 text-yellow-800 border border-yellow-200/50 shadow-lg backdrop-blur-sm">
                                    ⭐ Featured
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Project Content Section */}
                <div className="w-full md:w-1/2 p-6 md:p-8 lg:p-12 flex flex-col justify-center">

                    {/* Header Section */}
                    <div className="mb-6 md:mb-8">
                        <div className="flex flex-col gap-3 mb-4 md:mb-6">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-4">
                                <h3 className="text-2xl md:text-3xl lg:text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                                    {project.title}
                                </h3>
                                <span className="text-sm text-gray-500 font-medium bg-gray-100 px-3 py-1.5 rounded-full self-start md:whitespace-nowrap">
                                    {project.year}
                                </span>
                            </div>
                            <p className="text-base md:text-lg font-semibold text-blue-600">{project.subtitle}</p>
                        </div>
                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                            {project.longDescription || project.description}
                        </p>
                    </div>

                    {/* Project Stats */}
                    {project.stats && (
                        <div className="mb-6 md:mb-8 p-4 md:p-6 bg-gray-50 rounded-xl">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 text-center">
                                {Object.entries(project.stats).map(([key, value]) => (
                                    <div key={key}>
                                        <p className="text-lg md:text-xl font-bold text-gray-900 mb-1">{value}</p>
                                        <p className="text-xs text-gray-500 capitalize font-medium">{key.replace('_', ' ')}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Technologies */}
                    <div className="mb-6 md:mb-8">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 md:mb-4">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 6).map((tech, techIndex) => (
                                <span
                                    key={techIndex}
                                    className="px-2 md:px-3 py-1 md:py-2 bg-blue-50 text-blue-700 text-xs md:text-sm rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors font-medium"
                                >
                                    {tech}
                                </span>
                            ))}
                            {project.technologies.length > 6 && (
                                <span className="px-2 md:px-3 py-1 md:py-2 bg-gray-100 text-gray-500 text-xs md:text-sm rounded-lg font-medium">
                                    +{project.technologies.length - 6} more
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Key Achievements */}
                    <div className="mb-6 md:mb-8">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 md:mb-4">Key Achievements</h4>
                        <ul className="space-y-2 md:space-y-3">
                            {project.achievements.slice(0, 3).map((achievement, achievementIndex) => (
                                <li key={achievementIndex} className="flex items-start">
                                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                    <span className="text-xs md:text-sm text-gray-600 leading-relaxed">{achievement}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        {project.links.github && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleGitHubClick}
                                className="group justify-center"
                            >
                                <svg className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.30 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                                <span>View Source Code</span>
                            </Button>
                        )}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue-600 hover:text-blue-700 group justify-center"
                        >
                            <span>Learn More</span>
                            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}