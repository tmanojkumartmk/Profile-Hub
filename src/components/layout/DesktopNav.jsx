import { motion } from 'framer-motion';

const DesktopNav = ({ navigationItems, activeItem, handleNavClick }) => {
    return (
        <nav className="hidden md:flex items-center space-x-2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-inner border border-gray-200/80">
            {navigationItems.map((item) => (
                <motion.button
                    key={item.name}
                    onClick={() => handleNavClick(item.name, item.href)}
                    className={`
                        relative px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-full
                        ${activeItem === item.name
                            ? 'text-white'
                            : 'text-gray-600 hover:text-gray-900'
                        }
                    `}
                >
                    {activeItem === item.name && (
                        <motion.span
                            layoutId="active-pill"
                            className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg -z-10"
                            initial={{ borderRadius: 9999 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    )}
                    {item.name}
                </motion.button>
            ))}
        </nav>
    );
};

export default DesktopNav;
