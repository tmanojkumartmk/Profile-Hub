import Container from '../layout/Container'
import SectionHeader from '../layout/SectionHeader'
import ContactForm from '../forms/ContactForm'
import ContactInfo from './ContactInfo'

export default function Contact() {
    return (
        <section id="contact" className="relative py-12 lg:py-16 bg-gradient-to-br from-gray-100 to-blue-100 overflow-hidden">
            <div className="absolute inset-0 bg-[url('/path/to/contact-bg.svg')] bg-cover bg-center opacity-5"></div>
            {/* Decorative background circles */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full opacity-20 pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 transform translate-x-1/2 translate-y-1/2 w-72 h-72 bg-gradient-to-br from-pink-200 to-yellow-200 rounded-full opacity-20 pointer-events-none"></div>

            <Container className="relative z-10">
                <SectionHeader
                    subtitle="Get In Touch"
                    title="Let's Work Together"
                    description="Have a project in mind? I'd love to hear about it. Send me a message and let’s discuss how I can help bring your ideas to life."
                    alignment="center"
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <ContactForm />
                    </div>

                    {/* Sidebar Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <ContactInfo />
                    </div>
                </div>
            </Container>
        </section>
    )
}
