const mongoose = require('mongoose');

// Eliminamos el objeto de opciones que causaba el error
mongoose.connect('mongodb://127.0.0.1:27017/practica4')
    .then(() => console.log('Conexión exitosa a MongoDB'))
    .catch(err => console.error('Error de conexión a MongoDB:', err));