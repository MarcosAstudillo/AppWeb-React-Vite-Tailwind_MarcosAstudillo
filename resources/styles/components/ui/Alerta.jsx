function Alerta({ variant = "success", titulo = "Éxito", icon = "✓", children }) {
    const colores = {
        success: "border-success-500 text-success-700",
        primary: "border-primary-500 text-primary-700",
        warning: "border-warning-500 text-warning-700",
        error: "border-deny-500 text-deny-700",
    };

    return (
        <div
            className={`flex w-full max-w-xl items-center gap-3 rounded-xl border-l-4 bg-white p-5 text-gray-800 shadow-lg ${colores[variant] ?? colores.success}`}
            role="alert"
        >
            <span className="text-xl" aria-hidden="true">{icon}</span>
            <div>
                <strong className="block">{titulo}</strong>
                {children && <span className="text-sm">{children}</span>}
            </div>
        </div>
    );
}

export default Alerta;
