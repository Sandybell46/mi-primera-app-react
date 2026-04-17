// Este es tu segundo componente para cumplir con la rúbrica 
export default function Card({ theme, toggleTheme }) {
  return (
    <div className="card">
      <h2>Modo Actual: {theme === 'light' ? 'Claro ☀️' : 'Oscuro 🌙'}</h2>
      <p>Esta aplicación demuestra el uso de estados en React.</p>
      {/* Botón que activa la interactividad  */}
      <button onClick={toggleTheme}>
        Cambiar a modo {theme === 'light' ? 'Oscuro' : 'Claro'}
      </button>
    </div>
  );
}