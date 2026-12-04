import { useState, useEffect } from 'react';
import Category from './Category';

function App() {
  const [categorias, setCategorias] = useState([]);
  const [seleccionada, setSeleccionada] = useState('');
  const [peliculas, setPeliculas] = useState([]);

  useEffect(function() {
    async function cargar() {
      const response = await fetch('http://localhost:3001/api/categoria');
      const data = await response.json();
      setCategorias(data);
      if (data.length > 0) {
        setSeleccionada(data[0].id);
      }
    }
    cargar();
  }, []);

  useEffect(function() {
    async function cargarPeliculas() {
      if (!seleccionada) return;
      const response = await fetch('http://localhost:3001/api/categoria/' + seleccionada + '/pelicula');
      const data = await response.json();
      setPeliculas(data);
    }
    cargarPeliculas();
  }, [seleccionada]);

  const categoriaActual = categorias.find(function(categoria) {
    return categoria.id == seleccionada;
  });

  let contenido = null;
  if (categoriaActual) {
    contenido = (
      <Category
        nombre={categoriaActual.nombre}
        peliculas={peliculas}
      />
    );
  }

  return (
    <div className="app-container">
      <h1>Mi app de cine</h1>

      <select
        value={seleccionada}
        onChange={function(e) { setSeleccionada(e.target.value); }}
      >
        {categorias.map(function(categoria) {
          return (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nombre}
            </option>
          );
        })}
      </select>

      {contenido}
    </div>
  );
}

export default App;
