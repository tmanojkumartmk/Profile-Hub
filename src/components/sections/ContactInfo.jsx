import { contactInfo } from '../../data/contact'

export default function ContactInfo() {
    const { personal, preferences } = contactInfo

    const contactMethods = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            label: 'Email',
            value: personal.email,
            action: () => window.open(`mailto:${personal.email}`),
            primary: true
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            label: 'Phone',
            value: personal.phone,
            action: () => window.open(`tel:${personal.phone}`),
            primary: false
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: 'Location',
            value: personal.location,
            action: null,
            primary: false
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                </svg>
            ),
            label: 'Title',
            value: personal.title,
            action: null,
            primary: false
        }
    ]

    return (
        <div className="space-y-8">

            {/* Header */}
            <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h3>
                <p className="text-gray-600">
                    Let's discuss your project and how I can help bring your ideas to life.
                </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
                {contactMethods.map((method, index) => (
                    <div
                        key={index}
                        className={`flex items-center p-4 rounded-lg border transition-colors ${
                            method.action
                                ? 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer'
                                : 'border-gray-200 bg-gray-50'
                        }`}
                        onClick={method.action}
                    >
                        <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                            method.primary ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                            {method.icon}
                        </div>
                        <div className="ml-4 flex-1">
                            <p className="font-medium text-gray-900">{method.label}</p>
                            <p className="text-gray-600 break-all">{method.value}</p>
                        </div>
                        {method.action && (
                            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        )}
                    </div>
                ))}
            </div>

            {/* Response Time */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-center mb-2">
                    <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h4 className="font-semibold text-blue-900">Quick Response</h4>
                </div>
                <p className="text-blue-800 text-sm">
                    I typically respond to all inquiries within {preferences.response_time.toLowerCase()}.
                    For urgent matters, please mention it in your message.
                </p>
                <p className="text-blue-700 text-sm mt-2">
                    Available for meetings: {preferences.meeting_availability}
                </p>
            </div>

        </div>
    )
}
