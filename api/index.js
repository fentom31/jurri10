const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/actor', require('./actor/actor'));
app.use('/api/pelicula', require('./pelicula/pelicula'));
app.use('/api/categoria', require('./categoria/categoria'));

const port = 3001;
app.listen(port, function(){
    console.log('API escuchando en http://localhost:' + port);
});