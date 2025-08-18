import { useState, useEffect } from 'react'
import Container from './Container'

export default function Header() {
    const [activeItem, setActiveItem] = useState('Home')
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const navigationItems = [
        { name: 'Home', href: '#home' },
        { name: 'Projects', href: '#projects' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' },
    ]

    // Detect scroll for header styling
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0)

            // Update active navigation item based on scroll position
            const sections = navigationItems.map(item => ({
                name: item.name,
                element: document.getElementById(item.href.substring(1))
            })).filter(section => section.element)

            const currentSection = sections.find(section => {
                const rect = section.element.getBoundingClientRect()
                return rect.top <= 100 && rect.bottom >= 100
            })

            if (currentSection) {
                setActiveItem(currentSection.name)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }

        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isMobileMenuOpen])

    const handleNavClick = (itemName, href) => {
        setActiveItem(itemName)
        setIsMobileMenuOpen(false)

        // Smooth scroll to section
        const targetElement = document.getElementById(href.substring(1))
        if (targetElement) {
            const headerOffset = 80 // Account for sticky header
            const elementPosition = targetElement.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }

        console.log(`Navigating to: ${itemName}`)
    }

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    return (
        <>
            <header className={`
        sticky top-0 z-50 transition-all duration-200
        ${isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200'
                : 'bg-white border-b border-gray-100'
            }
      `}>
                <Container>
                    <div className="flex items-center justify-between h-16">

                        {/* Logo/Brand */}
                        <div className="flex items-center">
                            <button
                                onClick={() => handleNavClick('Home', '#home')}
                                className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200"
                            >
                                ProfileHub
                            </button>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center space-x-8">
                            {navigationItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => handleNavClick(item.name, item.href)}
                                    className={`
                    relative px-3 py-2 text-sm font-medium transition-all duration-200
                    hover:text-blue-600 rounded-md
                    ${activeItem === item.name
                                        ? 'text-blue-600'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }
                    group
                  `}
                                >
                                    {item.name}

                                    {/* Animated underline */}
                                    <span
                                        className={`
                      absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 transform transition-transform duration-200
                      ${activeItem === item.name
                                            ? 'scale-x-100'
                                            : 'scale-x-0 group-hover:scale-x-100'
                                        }
                    `}
                                    />
                                </button>
                            ))}
                        </nav>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                type="button"
                                onClick={toggleMobileMenu}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                            >
                <span className="sr-only">
                  {isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
                </span>

                                {/* Hamburger Icon with Animation */}
                                <div className="w-6 h-6 relative">
                  <span
                      className={`
                      absolute block h-0.5 w-6 bg-current transform transition-all duration-300
                      ${isMobileMenuOpen ? 'rotate-45 top-3' : 'top-1'}
                    `}
                  />
                                    <span
                                        className={`
                      absolute block h-0.5 w-6 bg-current transform transition-all duration-300 top-3
                      ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}
                    `}
                                    />
                                    <span
                                        className={`
                      absolute block h-0.5 w-6 bg-current transform transition-all duration-300
                      ${isMobileMenuOpen ? '-rotate-45 top-3' : 'top-5'}
                    `}
                                    />
                                </div>
                            </button>
                        </div>

                    </div>
                </Container>
            </header>

            {/* Mobile Menu Overlay */}
            <div className={`
        md:hidden fixed inset-0 z-40 transition-opacity duration-300
        ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `}>

                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                />

                {/* Mobile Menu Panel */}
                <div className={`
          fixed top-0 right-0 bottom-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>

                    {/* Mobile Menu Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                        <span className="text-lg font-semibold text-gray-900">Menu</span>
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        >
                            <span className="sr-only">Close menu</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="px-4 py-6 space-y-1">
                        {navigationItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => handleNavClick(item.name, item.href)}
                                className={`
                  block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors duration-200
                  ${activeItem === item.name
                                    ? 'text-blue-600 bg-blue-50'
                                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                }
                `}
                            >
                                {item.name}
                            </button>
                        ))}
                    </nav>

                    {/* Mobile Menu Footer */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                        <button
                            onClick={() => window.open('mailto:tmanojkumartmk@gmail.com')}
                            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                        >
                            Get In Touch
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
