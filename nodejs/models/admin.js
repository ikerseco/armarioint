const mongoose = require('mongoose');
//Creamos el Schema

const admin = new mongoose.Schema({
   user: String ,
   pasword: String
});

module.exports = mongoose.model('admin', admin)