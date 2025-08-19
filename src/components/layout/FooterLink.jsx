const FooterLink = ({ href, children }) => {
    const handleLinkClick = (href) => {
        if (href.startsWith('#')) {
            const element = document.getElementById(href.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            window.open(href, '_blank');
        }
    };

    return (
        <button
            onClick={() => handleLinkClick(href)}
            className="text-gray-300 hover:text-white transition-colors text-sm"
        >
            {children}
        </button>
    );
};

export default FooterLink;
