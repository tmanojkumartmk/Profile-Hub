import Container from '../layout/Container'
import Button from '../common/Button'

export default function AboutPreview() {
    const topSkills = [
        { name: 'React.js', level: 90, category: 'Frontend' },
        { name: 'Node.js', level: 95, category: 'Backend' },
        { name: 'Express.js', level: 90, category: 'Backend' },
        { name: 'PostgreSQL', level: 85, category: 'Database' },
        { name: 'AWS', level: 80, category: 'Cloud' },
        { name: 'Microservices', level: 85, category: 'Architecture' }
    ]

    const achievements = [
        { metric: '2+', label: 'Years Experience' },
        { metric: '6+', label: 'Microservices Built' },
        { metric: '95%', label: 'Test Coverage' },
        { metric: '20%', label: 'API Efficiency Improvement' }
    ]

    const handleAboutClick = () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleResumeDownload = () => {
        window.open('mailto:tmanojkumartmk@gmail.com?subject=Resume Request&body=Hi Manojkumar, I would like to request your resume.')
    }

    return (
        <section id="about" className="relative py-12 lg:py-16 bg-gradient-to-br from-gray-100 to-blue-100 overflow-hidden">

            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
            </div>

            <Container className="relative z-10">

                {/* Main Content Grid - Fixed Alignment */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">

                    {/* Left Side - Content */}
                    <div className="order-2 lg:order-1 text-center lg:text-left">

                        {/* Section Header */}
                        <div className="mb-8">
                            <div className="flex justify-center lg:justify-start mb-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/80 backdrop-blur-sm text-green-700 border border-green-200 shadow-lg">
                  <span className="mr-2 animate-wave">👨‍💻</span>
                  About Me
                </span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-6 leading-tight">
                                Crafting Digital Solutions with{' '}
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Passion & Precision
                </span>
                            </h2>

                            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-6">
                                Full-Stack Developer with 2+ years of experience building scalable applications
                                and microservices architecture. Currently engineering innovative solutions at
                                Jothi Software, specializing in e-commerce platforms and AI integration.
                            </p>
                        </div>

                        {/* Professional Story */}
                        <div className="mb-8 space-y-4 text-left">
                            <p className="text-gray-700 leading-relaxed">
                                My journey began with a degree in Electrical Engineering, but my passion for
                                coding led me to pursue full-stack development. I've evolved from building
                                simple applications to architecting complex microservices that serve
                                thousands of users.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                At Jothi Software, I've led the development of CampusBook, a comprehensive
                                e-commerce platform, and created innovative solutions like Splat - our custom
                                infrastructure automation platform. I believe in writing clean, maintainable
                                code and am passionate about continuous learning.
                            </p>
                        </div>

                        {/* Achievement Metrics - Fixed Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                            {achievements.map((achievement, index) => (
                                <div key={index} className="group text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300">
                                    <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-200">
                                        {achievement.metric}
                                    </div>
                                    <div className="text-xs sm:text-sm text-gray-600 font-medium">
                                        {achievement.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Call to Actions - Fixed Alignment */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button
                                variant="primary"
                                onClick={handleAboutClick}
                                className="group hover:scale-105 transition-all duration-300"
                            >
                                <span>More About Me</span>
                                <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={handleResumeDownload}
                                className="group hover:scale-105 transition-all duration-300"
                            >
                                <svg className="mr-2 w-4 h-4 group-hover:animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Download Resume
                            </Button>
                        </div>
                    </div>

                    {/* Right Side - Profile & Skills - Fixed Alignment */}
                    <div className="order-1 lg:order-2">

                        {/* Profile Image - Centered and Fixed */}
                        <div className="relative mb-12 flex justify-center">
                            <div className="relative">
                                {/* Main profile circle */}
                                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 animate-glow mx-auto">
                                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center relative overflow-hidden">
                                        {/* Background pattern */}
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]"></div>

                                        {/* Profile content - Centered */}
                                        <div className="relative z-10 text-center">
                                            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-full flex items-center justify-center shadow-2xl mb-4 mx-auto">
                                                <span className="text-3xl sm:text-4xl font-bold text-blue-600">M</span>
                                            </div>
                                            <p className="text-base sm:text-lg font-semibold text-gray-700">Manojkumar</p>
                                            <p className="text-sm text-gray-600">Full-Stack Developer</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating status badge - Centered */}
                                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                                    <div className="flex items-center bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-xl border border-gray-200">
                                        <span className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                                        <span className="text-sm font-medium text-gray-700">Available for hire</span>
                                    </div>
                                </div>

                                {/* Floating tech badges - Better Positioned */}
                                <div className="hidden sm:block absolute -top-2 -left-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium animate-float shadow-lg border border-blue-200">
                                    React.js
                                </div>
                                <div className="hidden sm:block absolute top-1/4 -right-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium animate-float animation-delay-1000 shadow-lg border border-green-200">
                                    Node.js
                                </div>
                                <div className="hidden sm:block absolute bottom-1/3 -left-6 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium animate-float animation-delay-2000 shadow-lg border border-purple-200">
                                    AWS
                                </div>
                            </div>
                        </div>

                        {/* Skills Preview - Fixed Width and Centered */}
                        <div className="max-w-md mx-auto bg-gradient-to-br from-white/80 to-gray-100/80 backdrop-blur-sm rounded-2xl p-1 shadow-xl border border-gray-200/50 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                            <div className="bg-white/90 rounded-xl p-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                                    Core Technologies
                                </h3>
                                <div className="space-y-5">
                                    {topSkills.map((skill, index) => (
                                        <div key={index} className="group">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center">
                                                    <span className="text-md font-semibold text-gray-800 mr-2 group-hover:text-blue-600 transition-colors duration-200">
                                                        {skill.name}
                                                    </span>
                                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                                        {skill.category}
                                                    </span>
                                                </div>
                                                <span className="text-md font-bold text-blue-600">
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                                                <div
                                                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-1000 ease-out group-hover:shadow-md relative"
                                                    style={{
                                                        width: `${skill.level}%`,
                                                        transitionDelay: `${index * 100}ms`
                                                    }}
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent rounded-full"></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* View All Skills Link - Centered */}
                                <div className="text-center mt-8">
                                    <button
                                        className="group inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200"
                                        onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
                                    >
                                        <span>View All Skills & Experience</span>
                                        <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Current Role & Education - Fixed Alignment */}
                <div className="pt-12 border-t border-gray-200/50">
                    <div className="grid sm:grid-cols-2 gap-8 mx-auto">

                        {/* Current role card */}
                        <div className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center sm:text-left">
                            <div className="flex items-center justify-center sm:justify-start mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">Currently</h4>
                                    <div className="flex items-center justify-center sm:justify-start">
                                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                                        <span className="text-sm text-green-600 font-semibold">Active Role</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-blue-600 font-bold text-base mb-1">Software Engineer</p>
                            <p className="text-gray-700 font-semibold mb-2">Jothi Software Private Limited</p>
                            <p className="text-sm text-gray-500">Jan 2025 - Present • Chennai</p>
                        </div>

                        {/* Education card */}
                        <div className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center sm:text-left">
                            <div className="flex items-center justify-center sm:justify-start mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">Education</h4>
                                    <span className="text-sm text-purple-600 font-semibold">Engineering Graduate</span>
                                </div>
                            </div>
                            <p className="text-gray-700 font-bold text-base mb-1">B.E. Electrical & Electronics</p>
                            <p className="text-gray-600 font-semibold mb-2">AVC College of Engineering</p>
                            <p className="text-sm text-gray-500">2022 • CGPA: 7.5/10</p>
                        </div>
                    </div>
                </div>

            </Container>
        </section>
    )
}
