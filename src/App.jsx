import { useState } from 'react' // Importamos el Hook para manejar el estado 
import Card from './components/Card'
import './App.css'

function App() {
  // Definimos el estado del tema 
  const [theme, setTheme] = useState('light')

  // Función para cambiar entre temas (Interactividad) 
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    // Aplicamos clases CSS condicionales para el diseño 
    <div className={`app-container ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
      <h1>Mi Primera Aplicación en React</h1>
      {/* Llamada al componente hijo pasándole props  */}
      <Card theme={theme} toggleTheme={toggleTheme} />
    </div>
  )
}

export default App