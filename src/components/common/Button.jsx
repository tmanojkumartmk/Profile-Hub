export default function Button({
                                   children,
                                   variant = "primary",
                                   size = "default",
                                   className = "",
                                   disabled = false,
                                   ...props
                               }) {
    const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
        secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500",
        outline: "bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50 focus:ring-blue-500",
        ghost: "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:ring-blue-500"
    };

    const sizes = {
        sm: "px-4 py-2 text-sm rounded-md",
        default: "px-6 py-3 text-base rounded-lg",
        lg: "px-8 py-4 text-lg rounded-lg"
    };

    return (
        <button
            className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
