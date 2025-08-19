const DesktopNav = ({ navigationItems, activeItem, handleNavClick }) => {
    return (
        <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
                <button
                    key={item.name}
                    onClick={() => handleNavClick(item.name, item.href)}
                    className={`
                        relative px-3 py-2 text-sm font-medium transition-all duration-200
                        hover:text-blue-600 rounded-md
                        ${
                            activeItem === item.name
                                ? 'text-blue-600'
                                : 'text-gray-600 hover:text-gray-900'
                        }
                        group
                    `}
                >
                    {item.name}
                    <span
                        className={`
                            absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 transform transition-transform duration-200
                            ${
                                activeItem === item.name
                                    ? 'scale-x-100'
                                    : 'scale-x-0 group-hover:scale-x-100'
                            }
                        `}
                    />
                </button>
            ))}
        </nav>
    );
};

export default DesktopNav;
