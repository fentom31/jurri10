const express = require('express');
const router = express.Router();

const db = require('../config/conex');

router.get('/', async function (req, res){

    const [categorias] = await db.query('SELECT * FROM categorias');
    res.json(categorias);
});

router.get('/:id/pelicula', async function (req, res){

    const id = req.params.id;

    const [categoria] = await db.query('SELECT * FROM categorias WHERE id = ?', [id]);
    if (categoria.length === 0) {
        return res.status(404).json({message: 'Categoria no encontrada'});
    }

    const [peliculas] = await db.query('SELECT * FROM peliculas WHERE categoria_id = ?', [id]);

    for (const pelicula of peliculas) {
        const [actores] = await db.query('SELECT actores.* FROM actores JOIN peliculas_actores ON actores.id = peliculas_actores.actor_id WHERE peliculas_actores.pelicula_id = ?', [pelicula.id]);
        pelicula.actores = actores;
    }

    res.json(peliculas);
});

module.exports = router;
