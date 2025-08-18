export default function Container({ children, className = "", size = "default" }) {
    const sizeClasses = {
        sm: "max-w-4xl",
        default: "max-w-6xl",
        lg: "max-w-7xl",
        full: "max-w-none"
    };

    return (
        <div className={`${sizeClasses[size]} mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
            {children}
        </div>
    );
}
