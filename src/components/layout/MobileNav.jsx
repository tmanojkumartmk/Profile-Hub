const MobileNav = ({ navigationItems, activeItem, handleNavClick, isMobileMenuOpen, setIsMobileMenuOpen }) => {

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className="md:hidden">
            <button
                type="button"
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
            >
                <span className="sr-only">
                    {isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
                </span>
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

            <div
                className={`
                    md:hidden fixed inset-0 z-40 transition-opacity duration-300
                    ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                `}
            >
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
                <div
                    className={`
                        fixed top-0 right-0 bottom-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
                        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
                    `}
                >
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
                    <nav className="px-4 py-6 space-y-1">
                        {navigationItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => handleNavClick(item.name, item.href)}
                                className={`
                                    block w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors duration-200
                                    ${
                                        activeItem === item.name
                                            ? 'text-blue-600 bg-blue-50'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                    }
                                `}
                            >
                                {item.name}
                            </button>
                        ))}
                    </nav>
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
        </div>
    );
};

export default MobileNav;
