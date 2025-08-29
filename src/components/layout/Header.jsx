import { useState, useEffect, useMemo } from 'react';
import Container from './Container';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';

const useScrollHandler = (navigationItems, setActiveItem) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);

            const sections = navigationItems.map((item) => ({
                name: item.name,
                element: document.getElementById(item.href.substring(1)),
            }));

            const currentSection = sections.find((section) => {
                if (!section.element) return false;
                const rect = section.element.getBoundingClientRect();
                return rect.top <= 100 && rect.bottom >= 100;
            });

            if (currentSection) {
                setActiveItem(currentSection.name);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [navigationItems, setActiveItem]);

    return isScrolled;
};

const useBodyScrollLock = (isMobileMenuOpen) => {
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);
};

const Header = () => {
    const [activeItem, setActiveItem] = useState('Home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigationItems = useMemo(
        () => [
            { name: 'Home', href: '#home' },
            { name: 'Projects', href: '#projects' },
            { name: 'About', href: '#about' },
            { name: 'Skills', href: '#skills' },
            { name: 'Contact', href: '#contact' },
        ],
        []
    );

    const isScrolled = useScrollHandler(navigationItems, setActiveItem);
    useBodyScrollLock(isMobileMenuOpen);

    const handleNavClick = (itemName, href) => {
        setActiveItem(itemName);
        setIsMobileMenuOpen(false);

        const targetElement = document.getElementById(href.substring(1));
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <header
            className={`
                sticky top-0 z-50 transition-all duration-300
                ${
                    isScrolled
                        ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200/80'
                        : 'bg-transparent border-b border-transparent'
                }
            `}
        >
            <Container>
                <div className="flex items-center justify-between h-16">
                    <button
                        onClick={() => handleNavClick('Home', '#home')}
                        className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200"
                    >
                        ProfileHub
                    </button>
                    <DesktopNav
                        navigationItems={navigationItems}
                        activeItem={activeItem}
                        handleNavClick={handleNavClick}
                    />
                    <MobileNav
                        navigationItems={navigationItems}
                        activeItem={activeItem}
                        handleNavClick={handleNavClick}
                        isMobileMenuOpen={isMobileMenuOpen}
                        setIsMobileMenuOpen={setIsMobileMenuOpen}
                    />
                </div>
            </Container>
        </header>
    );
};

export default Header;