const mongoose = require('mongoose');
//Creamos el Schema

const users = new mongoose.Schema({
   card: String ,
   name: String,
   autorized: Boolean
});

module.exports = mongoose.model('users', users)