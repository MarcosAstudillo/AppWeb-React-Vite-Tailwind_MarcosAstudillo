const variantes = {
    primary: "text-primario-500 text-white hover:bg-blue-600",
    Secondary: "text-secondary-500 text-white hover:bg-gray-600",
    Success: "text-success-500 text-white hover:bg-green-600",
    Error: "text-error-500 text-white hover:bg-red-600",
    Warning: "text-warning-500 text-white hover:bg-yellow-600",
};

const tallas = {
    xs: "text-xs px2 py-1.5",
    s: "text-sm px3 py-2",
    m: "text-base px4 py-2",
    l: "text-lg px5 py-2",
    xl: "text-xl px6 py-3",
};

const padding = {



};


export function MiBoton({ children = "Mi boton JSX", variant = "primary", size = "xs" }) {
    return (
        <button type="button" className={`w-fit cursor-pointer bg-blue-500 ${variantes[variant]} ${tallas[size]}`}>
            {children}
        </button>
    );
}

export default MiBoton;