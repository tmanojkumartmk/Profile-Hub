
import { useState } from 'react';
import Container from '../layout/Container';
import { skillCategories, tools, certifications, practices } from '../../data/skills';
import SectionHeader from '../layout/SectionHeader';

const CategoryButton = ({ category, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full text-left p-4 rounded-lg transition-all duration-300 flex items-center ${
            active
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                : 'bg-white hover:bg-gray-100 hover:shadow-md'
        }`}
    >
        <span className="text-3xl mr-4">{category.icon}</span>
        <div>
            <h3 className="font-semibold text-lg">{category.name}</h3>
            <p className={`text-sm ${active ? 'text-blue-100' : 'text-gray-500'}`}>
                {category.skills.length} skills
            </p>
        </div>
    </button>
);

const SkillProgress = ({ skill, index }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <h4 className="font-semibold text-gray-700">{skill.name}</h4>
            <span className="text-sm font-bold text-blue-600">{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${skill.level}%`, transitionDelay: `${index * 50}ms` }}
            ></div>
        </div>
    </div>
);

const InfoCard = ({ icon, title, children }) => (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 transform hover:-translate-y-1">
        <div className="flex items-center mb-4">
            <span className="text-4xl mr-4 text-blue-600">{icon}</span>
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        {children}
    </div>
);

export default function Skills() {
    const [activeTab, setActiveTab] = useState('frontend');
    const activeCategory = skillCategories[activeTab];

    return (
        <section id="skills" className="py-12 lg:py-16 bg-gradient-to-br from-gray-100 via-gray-50 to-blue-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
            <Container>
                <SectionHeader
                    icon="⚡"
                    title="Skills & Expertise"
                    subtitle="A showcase of my technical abilities and professional knowledge."
                />

                <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
                    {/* Left Column: Category Selection */}
                    <div className="lg:col-span-4 space-y-4 mb-8 lg:mb-0 lg:sticky lg:top-24">
                        {Object.entries(skillCategories).map(([key, category]) => (
                            <CategoryButton
                                key={key}
                                category={category}
                                active={activeTab === key}
                                onClick={() => setActiveTab(key)}
                            />
                        ))}
                    </div>

                    {/* Right Column: Skills Display */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="text-4xl mr-4">{activeCategory.icon}</span>
                                {activeCategory.name}
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                {activeCategory.skills.map((skill, index) => (
                                    <SkillProgress key={index} skill={skill} index={index} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Static Info Section */}
                <div className="mt-16 pt-12 border-t-2 border-gray-200">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <InfoCard icon="🛠️" title="Tools & Software">
                            <div className="flex flex-wrap gap-2">
                                {tools.map((tool, index) => (
                                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                        {tool.name}
                                    </span>
                                ))}
                            </div>
                        </InfoCard>
                        <InfoCard icon="🏆" title="Certifications">
                            <div className="space-y-3">
                                {certifications.map((cert, index) => (
                                    <div key={index} className="text-sm">
                                        <p className="font-bold text-gray-800">{cert.name}</p>
                                        <p className="text-gray-600">{cert.issuer}</p>
                                    </div>
                                ))}
                            </div>
                        </InfoCard>
                        <InfoCard icon="🚀" title="Practices">
                            <div className="flex flex-wrap gap-3">
                                {practices.map((practice, index) => (
                                    <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                        {practice}
                                    </span>
                                ))}
                            </div>
                        </InfoCard>
                    </div>
                </div>
            </Container>
        </section>
    );
}
