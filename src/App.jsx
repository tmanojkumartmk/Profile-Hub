import { useEffect } from 'react'
import './styles/App.css'
import ErrorBoundary from './components/ErrorBoundary'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import AboutPreview from './components/sections/AboutPreview'
import Skills from './components/sections/Skills'
import ProjectsPage from './pages/ProjectsPage'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import { analytics } from './services/analytics'

function App() {
    useEffect(() => {
        // Initialize analytics
        analytics.trackPageLoad()
        analytics.trackWebVitals()

        // Track app initialization
        analytics.trackInteraction('app_loaded', 'initialization')

        // Add keyboard navigation support
        const handleKeyDown = (e) => {
            // Skip links for accessibility
            if (e.key === 'Tab' && e.shiftKey && e.ctrlKey) {
                const mainContent = document.getElementById('main-content')
                if (mainContent) {
                    mainContent.focus()
                }
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-white">

                {/* Skip to main content link for accessibility */}
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
                >
                    Skip to main content
                </a>

                {/* Header */}
                <Header />

                {/* Main Content */}
                <main id="main-content" tabIndex="-1">

                    {/* Hero Section */}
                    <Hero />

                    {/* Projects Preview Section */}
                    <Projects />

                    {/* About Preview Section */}
                    <AboutPreview />

                    {/* Skills Section */}
                    <Skills />

                    {/* Full Projects Page */}
                    <ProjectsPage />

                    {/* Contact Section */}
                    <Contact />

                </main>

                {/* Footer */}
                <Footer />

                {/* Scroll to Top Button */}
                <ScrollToTop />

            </div>
        </ErrorBoundary>
    )
}

export default App
