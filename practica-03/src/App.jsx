import { useState, useEffect } from 'react';
import Category from './Category';

function App() {
  const [categorias, setCategorias] = useState([]);

useEffect(function() {
  async function cargar() {
    const response = await fetch('/api/categoria');
    const data = await response.json();
    setCategorias(data);
  }
  cargar();
}, []);

  return (
    <div className="app-container">
      <h1>Mi app de cine</h1>
      {categorias.map(function(categoria) {
        return (
          <Category
            key={categoria.id}
            nombre={categoria.nombre}
            peliculas={categoria.peliculas}
          />
        );
      })}
    </div>
  );
}

export default App;
