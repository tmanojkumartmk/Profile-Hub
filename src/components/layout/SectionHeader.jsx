export default function SectionHeader({
                                          title,
                                          subtitle,
                                          description,
                                          alignment = "center",
                                          size = "default"
                                      }) {
    const alignmentClasses = {
        left: "text-left",
        center: "text-center",
        right: "text-right"
    };

    const titleSizes = {
        sm: "text-2xl",
        default: "text-4xl",
        lg: "text-5xl"
    };

    return (
        <div className={`${alignmentClasses[alignment]} mb-12 lg:mb-16`}>
            {subtitle && (
                <p className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">
                    {subtitle}
                </p>
            )}

            <h2 className={`${titleSizes[size]} font-semibold text-gray-900 tracking-tight`}>
                {title}
            </h2>

            {description && (
                <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                    {description}
                </p>
            )}
        </div>
    );
}
