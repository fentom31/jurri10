import { useState } from 'react';

function Movie(props) {
  const [showInfo, setShowInfo] = useState(false);

  let textoBoton = 'Más información';
  let detalles = null;

  if (showInfo) {
    textoBoton = 'Menos información';
    detalles = (
      <div className="movie-details">
        <p><strong>Año:</strong> {props.anyo}</p>
        <p><strong>Actores:</strong> {props.actores.map(function(actor) {
          return actor.nombre_completo;
        }).join(', ')}</p>
      </div>
    );
  }

  return (
    <div className="movie-card">
      <h3>{props.nombre}</h3>
      {detalles}
      <button onClick={function() { setShowInfo(!showInfo); }}>
        {textoBoton}
      </button>
    </div>
  );
}

export default Movie;