import { useState } from "react";
import Alerta from "../resources/styles/components/ui/Alerta";
import MiBoton from "../resources/styles/components/ui/MiBoton";

function App() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  const lanzarAlerta = () => {
    setMostrarAlerta(true);
    window.setTimeout(() => {
      setMostrarAlerta(false);
    }, 3000);
  };

  return (
    <div className="App flex min-h-screen flex-col items-start gap-4 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Mi Aplicacion</h1>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <MiBoton variant="error" size="xl">Eliminar PDF</MiBoton>
        <MiBoton variant="warning" size="s">Escanear PDF</MiBoton>
        <MiBoton onClick={lanzarAlerta} variant="success" size="m">Descargar PDF</MiBoton>
      </div>

      {mostrarAlerta && (
        <Alerta variant="success" titulo="Éxito" icon="✓">
          La alerta se ha mostrado correctamente.
        </Alerta>
      )}
    </div>
  );
}

export default App;
