export const projects = [
    {
        id: 1,
        title: "CampusBook",
        subtitle: "E-commerce Platform with Microservices",
        description: "End-to-end textbook and merchandise management platform with microservices architecture for retail and institutional users across web and POS systems.",
        longDescription: "Engineered a comprehensive e-commerce solution serving both retail and institutional customers. Built with microservices architecture enabling scalable operations across multiple touchpoints including web portal, admin dashboard, and POS systems.",
        detailedDescription: "CampusBook represents a complete e-commerce ecosystem designed specifically for educational institutions and retail textbook sales. The platform handles everything from inventory management to payment processing, with separate interfaces for students, faculty, administrators, and retail customers. The microservices architecture ensures scalability and maintainability across different business units.",
        image: "/api/placeholder/600/400",
        technologies: ["Node.js", "Express.js", "React.js", "PostgreSQL", "MySQL", "AWS", "Redis", "JWT", "Microservices"],
        category: "Professional",
        featured: true,
        status: "Production",
        timeline: "Mar 2023 - Present",
        team_size: "5+ developers",
        role: "Full-Stack Developer",
        links: {
            github: "https://github.com/tmanojkumartmk",
            live: null,
            case_study: null
        },
        achievements: [
            "Built Bazaar e-commerce portal with search, cart, and order features",
            "Implemented multi-method payment system with automated approvals",
            "Created WebOrder admin dashboard for comprehensive order management",
            "Developed Accounts and Faculty Portal for institutional management",
            "Designed POS API for real-time inventory and billing",
            "Built 3 Node.js libraries for seamless API connectivity and authentication",
            "Integrated Vitalsource Tactical for eBook data synchronization",
            "Created Splat CI/CD platform cutting deployment time by 15%"
        ],
        technical_highlights: [
            "Microservices architecture with 6+ services",
            "Multi-database support (PostgreSQL & MySQL)",
            "AWS cloud infrastructure with auto-scaling",
            "Real-time inventory synchronization",
            "Payment gateway integration with multiple providers",
            "Automated testing with 95% coverage"
        ],
        stats: {
            microservices: "6+",
            libraries: "3",
            deployment_improvement: "15%",
            test_coverage: "95%"
        },
        tags: ["E-commerce", "Microservices", "AWS", "Payment Systems", "Education"],
        priority: 1,
        year: "2023-2025"
    },
    {
        id: 2,
        title: "MintAI",
        subtitle: "AI-Powered Chat Application",
        description: "Intelligent chat platform with user authentication, real-time messaging, and AI-driven responses using Google Gemini API integration.",
        longDescription: "Full-featured chat application leveraging AI capabilities for enhanced user interactions. Built with modern architecture including microservices, message queuing, and caching for optimal performance.",
        detailedDescription: "MintAI demonstrates advanced integration of artificial intelligence with real-time communication systems. The application features sophisticated user management, secure authentication, and intelligent AI responses powered by Google's Gemini API. Built with a focus on scalability and performance using modern message queuing and caching strategies.",
        image: "/api/placeholder/600/400",
        technologies: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "RabbitMQ", "Redis", "Google Gemini API", "Docker", "JWT"],
        category: "Personal",
        featured: true,
        status: "Complete",
        timeline: "2024",
        team_size: "Solo project",
        role: "Full-Stack Developer",
        links: {
            github: "https://github.com/tmanojkumartmk/mintai",
            live: null,
            case_study: null
        },
        achievements: [
            "Implemented secure user authentication with OTP verification",
            "Built real-time chatroom creation and messaging system",
            "Integrated RabbitMQ for asynchronous message processing",
            "Implemented Redis caching for improved performance",
            "Connected Google Gemini API for intelligent AI responses",
            "Containerized application using Docker for easy deployment",
            "Built scalable message queue architecture"
        ],
        technical_highlights: [
            "Google Gemini AI integration",
            "Real-time messaging with WebSockets",
            "Asynchronous processing with RabbitMQ",
            "Redis caching layer",
            "Docker containerization",
            "Secure JWT authentication"
        ],
        stats: {
            ai_integration: "Google Gemini",
            architecture: "Microservices",
            caching: "Redis",
            messaging: "Real-time"
        },
        tags: ["AI/ML", "Real-time", "Chat", "Google Gemini", "Docker"],
        priority: 2,
        year: "2024"
    },
    {
        id: 3,
        title: "E-commerce App",
        subtitle: "Full-Stack Practice Application",
        description: "Complete e-commerce solution built to strengthen full-stack development skills using modern web technologies and best practices.",
        longDescription: "Comprehensive e-commerce application serving as a practice project to enhance development skills. Features complete user journey from product browsing to order completion.",
        detailedDescription: "This e-commerce application represents a comprehensive study in modern web development practices. Built as a learning project, it covers all aspects of online retail from user authentication to payment processing. The project emphasizes clean code, responsive design, and modern development patterns.",
        image: "/api/placeholder/600/400",
        technologies: ["Node.js", "Express.js", "React.js", "Tailwind CSS", "MongoDB", "JWT"],
        category: "Learning",
        featured: false,
        status: "Complete",
        timeline: "2024",
        team_size: "Solo project",
        role: "Full-Stack Developer",
        links: {
            github: "https://github.com/tmanojkumartmk/e-comm",
            live: null,
            case_study: null
        },
        achievements: [
            "Built complete product catalog with search and filtering",
            "Implemented user authentication and profile management",
            "Created shopping cart and checkout functionality",
            "Designed responsive UI with Tailwind CSS",
            "Applied modern React patterns and best practices",
            "Structured backend API with Express.js",
            "Implemented secure payment flow"
        ],
        technical_highlights: [
            "Modern React hooks and context",
            "Responsive design with Tailwind CSS",
            "RESTful API design",
            "JWT authentication",
            "Shopping cart state management",
            "Product search and filtering"
        ],
        stats: {
            pages: "10+",
            components: "25+",
            api_endpoints: "15+",
            features: "Complete"
        },
        tags: ["Learning", "E-commerce", "React", "Tailwind", "Practice"],
        priority: 3,
        year: "2024"
    },
    {
        id: 4,
        title: "Splat",
        subtitle: "Infrastructure Automation Platform",
        description: "Custom infrastructure automation platform inspired by AWS OpsWorks, streamlining configuration management, application deployment, and service orchestration.",
        longDescription: "Innovative DevOps solution created to automate infrastructure management and deployment processes. Reduces manual intervention and improves deployment reliability.",
        detailedDescription: "Splat is an internal infrastructure automation platform that revolutionizes how we manage deployments at Jothi Software. Inspired by AWS OpsWorks but customized for our specific needs, it handles everything from server configuration to application deployment with minimal manual intervention.",
        image: "/api/placeholder/600/400",
        technologies: ["Node.js", "AWS", "Docker", "CI/CD", "Infrastructure as Code", "DevOps"],
        category: "Professional",
        featured: false,
        status: "Production",
        timeline: "2024",
        team_size: "3 developers",
        role: "Lead Developer",
        links: {
            github: null, // Internal project
            live: null,
            case_study: null
        },
        achievements: [
            "Reduced deployment time by 15%",
            "Automated server configuration management",
            "Streamlined application deployment process",
            "Implemented service orchestration capabilities",
            "Built custom monitoring and alerting",
            "Created deployment rollback mechanisms"
        ],
        technical_highlights: [
            "Infrastructure as Code implementation",
            "Automated deployment pipelines",
            "Service orchestration",
            "Monitoring and alerting systems",
            "Rollback and recovery mechanisms",
            "AWS infrastructure integration"
        ],
        stats: {
            deployment_improvement: "15%",
            automation: "90%",
            uptime: "99.9%",
            rollback_time: "< 5 min"
        },
        tags: ["DevOps", "Automation", "AWS", "CI/CD", "Infrastructure"],
        priority: 4,
        year: "2024"
    }
]

export const projectCategories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'professional', name: 'Professional', count: projects.filter(p => p.category === 'Professional').length },
    { id: 'personal', name: 'Personal', count: projects.filter(p => p.category === 'Personal').length },
    { id: 'learning', name: 'Learning', count: projects.filter(p => p.category === 'Learning').length }
]

export const allTechnologies = [
    ...new Set(projects.flatMap(project => project.technologies))
].sort()

export const getProjects = () => projects
export const getFeaturedProjects = () => projects.filter(project => project.featured)
export const getProjectsByCategory = (category) =>
    category === 'all' ? projects : projects.filter(project => project.category.toLowerCase() === category)
export const getProjectsByTechnology = (tech) =>
    projects.filter(project => project.technologies.includes(tech))
export const searchProjects = (query) =>
    projects.filter(project =>
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.description.toLowerCase().includes(query.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
    )
