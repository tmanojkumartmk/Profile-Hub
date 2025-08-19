const SocialLink = ({ href, name, icon }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label={name}
        >
            {icon}
        </a>
    );
};

export default SocialLink;
