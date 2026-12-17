import MiBoton from "../resources/styles/components/ui/miboton"

function App() {
 return (
  <div className="App">
    <h1 className="text-2xl font-bold text-gray-800">Mi Aplicacion</h1>
    <MiBoton variant="error" size="xl"></MiBoton>
    <MiBoton variant="warning" size="s"></MiBoton>
    <MiBoton variant="success" size="m"></MiBoton>
  </div>
 )
}

export default App