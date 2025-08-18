import Container from './Container'
import { contactInfo } from '../../data/contact'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Projects', href: '#projects' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' }
    ]

    const socialLinks = [
        {
            name: 'LinkedIn',
            href: 'https://linkedin.com/in/tmanojkumartmk',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
            )
        },
        {
            name: 'GitHub',
            href: 'https://github.com/tmanojkumartmk',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
            )
        },
        {
            name: 'Email',
            href: 'mailto:tmanojkumartmk@gmail.com',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        }
    ]

    const techStack = ['React.js', 'Vite', 'Tailwind CSS', 'Node.js']

    const handleLinkClick = (href) => {
        if (href.startsWith('#')) {
            const element = document.getElementById(href.substring(1))
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        } else {
            window.open(href, '_blank')
        }
    }

    return (
        <footer className="bg-gray-900 text-white">
            <Container>

                {/* Main Footer Content */}
                <div className="py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {/* Brand & About */}
                        <div className="lg:col-span-1">
                            <div className="mb-6">
                                <h3 className="text-xl font-bold mb-3">Manojkumar</h3>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    Full-Stack Developer specializing in React.js, Node.js, and microservices architecture.
                                    Building scalable solutions and innovative web applications.
                                </p>
                            </div>

                            {/* Status */}
                            <div className="flex items-center text-sm">
                                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                                <span className="text-green-400 font-medium">Available for new opportunities</span>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="lg:col-span-1">
                            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-3">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <button
                                            onClick={() => handleLinkClick(link.href)}
                                            className="text-gray-300 hover:text-white transition-colors text-sm"
                                        >
                                            {link.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-1">
                            <h4 className="text-lg font-semibold mb-4">Contact</h4>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-center text-gray-300">
                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <a href="mailto:tmanojkumartmk@gmail.com" className="hover:text-white transition-colors">
                                        tmanojkumartmk@gmail.com
                                    </a>
                                </div>
                                <div className="flex items-center text-gray-300">
                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>Chennai, Tamil Nadu</span>
                                </div>
                                <div className="flex items-center text-gray-300">
                                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                                    </svg>
                                    <span>Software Engineer</span>
                                </div>
                            </div>
                        </div>

                        {/* Tech Stack & Social */}
                        <div className="lg:col-span-1">
                            <h4 className="text-lg font-semibold mb-4">Tech Stack</h4>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {techStack.map((tech, index) => (
                                    <span key={index} className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs">
                    {tech}
                  </span>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div>
                                <h5 className="text-sm font-medium text-gray-300 mb-3">Connect</h5>
                                <div className="flex space-x-4">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-white transition-colors"
                                            aria-label={social.name}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">

                        {/* Copyright */}
                        <div className="text-center md:text-left">
                            <p className="text-gray-400 text-sm">
                                © {currentYear} Manojkumar. All rights reserved.
                            </p>
                            <p className="text-gray-500 text-xs mt-1">
                                Built with React.js, Vite & Tailwind CSS
                            </p>
                        </div>

                        {/* Professional Links */}
                        <div className="flex items-center space-x-6 text-sm">
                            <button
                                onClick={() => handleLinkClick('#projects')}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                Portfolio
                            </button>
                            <a
                                href="mailto:tmanojkumartmk@gmail.com?subject=Resume Request"
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                Resume
                            </a>
                            <button
                                onClick={() => handleLinkClick('#contact')}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                Hire Me
                            </button>
                        </div>

                        {/* Back to Top */}
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="flex items-center text-gray-400 hover:text-white transition-colors text-sm"
                        >
                            <span className="mr-1">Back to top</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </button>
                    </div>
                </div>

            </Container>
        </footer>
    )
}
