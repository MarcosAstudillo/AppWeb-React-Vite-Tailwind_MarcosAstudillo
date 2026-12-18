const variantes = {
    primary: "w-full sm:w-fit bg-primary-500 text-white hover:bg-primary-600",
    secondary: "w-full sm:w-fit bg-secondary-500 text-white hover:bg-secondary-600",
    success: "w-full sm:w-fit bg-success-500 text-white hover:bg-success-600",
    error: "w-full sm:w-fit bg-deny-500 text-white hover:bg-deny-600",
    warning: "w-full sm:w-fit bg-warning-500 text-gray-900 hover:bg-warning-600",
};

const tallas = {
    xs: "text-xs px-2 py-1.5 sm:px-3 sm:py-2",
    s: "text-sm px-3 py-2 sm:px-4 sm:py-2.5",
    m: "text-base px-4 py-2 sm:px-5 sm:py-2.5",
    l: "text-lg px-5 py-2 sm:px-6 sm:py-3",
    xl: "text-xl px-6 py-3 sm:px-7 sm:py-3.5",
};

export function MiBoton({ children = "Mi boton JSX", variant = "primary", size = "xs", onClick }) {
    const variantClasses = variantes[variant] ?? variantes.primary;
    const sizeClasses = tallas[size] ?? tallas.xs;

    return (
        <button
            type="button"
            className={`cursor-pointer rounded-md text-center transition-colors ${variantClasses} ${sizeClasses}`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

export default MiBoton;
