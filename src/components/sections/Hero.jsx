import { useState } from 'react'
import Container from '../layout/Container'
import Button from '../ui/Button'

export default function Hero() {
    const [isScrolling, setIsScrolling] = useState(false)
    const [downloadingResume, setDownloadingResume] = useState(false)

    // ... existing functions ...

    return (
        <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Large geometric shapes */}
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-blue-200/20 to-green-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>

                {/* Floating particles */}
                <div className="absolute top-20 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping animation-delay-1000"></div>
                <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping animation-delay-3000"></div>
                <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping animation-delay-5000"></div>
            </div>

            {/* Content with enhanced styling */}
            <Container className="relative z-10">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Enhanced welcome badge */}
                    <div className="mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/80 backdrop-blur-sm text-blue-700 border border-blue-200/50 shadow-lg">
              <span className="animate-wave mr-2">👋</span>
              Welcome to my portfolio
            </span>
                    </div>

                    {/* Enhanced main heading */}
                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-8 leading-tight">
                        Hi, I'm{' '}
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Manojkumar
            </span>
                        <br />
                        <span className="text-gray-700 text-3xl sm:text-4xl lg:text-5xl">
              Full-Stack Developer
            </span>
                    </h1>

                    {/* Rest of your existing Hero content... */}
                </div>
            </Container>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
                </div>
            </div>
        </section>
    )
}
