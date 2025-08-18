export const skillCategories = {
    frontend: {
        name: "Frontend Development",
        icon: "🎨",
        color: "blue",
        skills: [
            { name: "React.js", level: 90, experience: "2+ years", projects: 6 },
            { name: "Redux", level: 85, experience: "1.5+ years", projects: 4 },
            { name: "React Router", level: 85, experience: "2+ years", projects: 5 },
            { name: "HTML5", level: 95, experience: "2+ years", projects: 10 },
            { name: "CSS3", level: 90, experience: "2+ years", projects: 10 },
            { name: "Tailwind CSS", level: 88, experience: "1+ year", projects: 3 },
            { name: "JavaScript (ES6+)", level: 92, experience: "2+ years", projects: 8 }
        ]
    },
    backend: {
        name: "Backend Development",
        icon: "⚙️",
        color: "green",
        skills: [
            { name: "Node.js", level: 95, experience: "2+ years", projects: 8 },
            { name: "Express.js", level: 90, experience: "2+ years", projects: 6 },
            { name: "JWT", level: 85, experience: "2+ years", projects: 5 },
            { name: "Redis", level: 80, experience: "1+ year", projects: 2 },
            { name: "RabbitMQ", level: 75, experience: "6 months", projects: 1 },
            { name: "Microservices", level: 88, experience: "1.5+ years", projects: 4 },
            { name: "RESTful APIs", level: 92, experience: "2+ years", projects: 6 }
        ]
    },
    database: {
        name: "Database & Storage",
        icon: "🗄️",
        color: "purple",
        skills: [
            { name: "PostgreSQL", level: 88, experience: "2+ years", projects: 5 },
            { name: "MySQL", level: 85, experience: "1.5+ years", projects: 4 },
            { name: "Sequelize", level: 80, experience: "1+ year", projects: 3 },
            { name: "SQL", level: 90, experience: "2+ years", projects: 6 }
        ]
    },
    cloud: {
        name: "Cloud & DevOps",
        icon: "☁️",
        color: "orange",
        skills: [
            { name: "AWS EC2", level: 80, experience: "1+ year", projects: 3 },
            { name: "AWS S3", level: 75, experience: "1+ year", projects: 2 },
            { name: "AWS CodeCommit", level: 70, experience: "6 months", projects: 2 },
            { name: "AWS OpsWorks", level: 75, experience: "6 months", projects: 1 },
            { name: "Docker", level: 78, experience: "8 months", projects: 2 },
            { name: "CI/CD", level: 80, experience: "1+ year", projects: 3 }
        ]
    },
    languages: {
        name: "Programming Languages",
        icon: "💻",
        color: "indigo",
        skills: [
            { name: "JavaScript", level: 95, experience: "2+ years", projects: 10 },
            { name: "Python", level: 70, experience: "6 months", projects: 2 },
            { name: "SQL", level: 88, experience: "2+ years", projects: 6 }
        ]
    }
}

export const tools = [
    { name: "VS Code", category: "Editor", usage: "Daily" },
    { name: "JetBrains", category: "IDE", usage: "Regular" },
    { name: "Git", category: "Version Control", usage: "Daily" },
    { name: "GitHub", category: "Repository", usage: "Daily" },
    { name: "Bitbucket", category: "Repository", usage: "Regular" },
    { name: "Postman", category: "API Testing", usage: "Daily" },
    { name: "Jira", category: "Project Management", usage: "Daily" },
    { name: "Linux", category: "OS", usage: "Regular" }
]

export const certifications = [
    {
        name: "Full-Stack Web Development",
        issuer: "Jspiders Training Institute",
        date: "Jan 2023",
        type: "Professional"
    },
    {
        name: "JavaScript Algorithms and Data Structures",
        issuer: "Jspiders Training Institute",
        date: "Jan 2023",
        type: "Technical"
    }
]

export const practices = [
    "Microservices Architecture",
    "Test-Driven Development (Jest)",
    "CI/CD Pipeline Implementation",
    "Agile/Scrum Methodologies",
    "Code Reviews & Clean Code",
    "SDLC Best Practices"
]
