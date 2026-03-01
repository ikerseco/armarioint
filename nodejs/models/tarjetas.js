const mongoose = require('mongoose');
//Creamos el Schema

const tarjetas = new mongoose.Schema({
   card: String ,
   exit: Boolean
});

module.exports = mongoose.model('Tarjetas', tarjetas)