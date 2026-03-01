const Users = require('../models/users');
const Card  = require('../models/tarjetas')
const Admin = require('../models/admin');



exports.createCard = async (req, res) => {
  try {
    const cardData = req.body;
    const newCard = new Card(cardData);
    const savedCard = await newCard.save();

    if (!savedCard) {
      return res.status(404).send({ message: 'No se pudo crear la tarjeta' });
    }

    res.status(200).send(savedCard);
  } catch (err) {
    res.status(500).send({ message: 'Error al realizar la petición', err });
  }
};


exports.createAdmin = async (req, res) => {
  try {
    const Admindat = req.body;
    const newAdmin = new Admin(Admindat);
    const saveadmin = await newAdmin.save();

    if (!saveadmin) {
      return res.status(404).send({ message: 'No se pudo crear la tarjeta' });
    }

    res.status(200).send(saveadmin);
  } catch (err) {
    res.status(500).send({ message: 'Error al realizar la petición', err });
  }
};



exports.createUser = async (req, res) => {
  try {
    const cardData = req.body;
    const newUser = new Users(cardData);
    const savedUser = await newUser.save();

    if (!savedUser) {
      return res.status(404).send({ message: 'No se pudo crear la tarjeta' });
    }

    res.status(200).send(savedUser);
  } catch (err) {
    res.status(500).send({ message: 'Error al realizar la petición', err });
  }
};

exports.adminValidation = async (req, res) => {
    try {
        const { user , pasword } = req.body;

        if (!user || !pasword) {
            return res.status(400).send({ message: "Card requerida" });
        }

        const datauser = await Admin.findOne({ user: user, pasword : pasword });

        if (!datauser) return res.status(200).send(false)

        return res.status(200).send(true);

    } catch (err) {
        return res.status(500).send({
            message: `Error al realizar la petición: ${err.message}`
        });
    }
};




exports.userExit = async (req, res, next) => {
    try {
        const { card } = req.body;

        if (!card) {
            return res.status(400).send({ message: "Card requerida" });
        }

        const datauser = await Users.findOne({ card });

        if (!datauser) return next();

        return res.status(200).send(datauser);

    } catch (err) {
        return res.status(500).send({
            message: `Error al realizar la petición: ${err.message}`
        });
    }
};


exports.uservalidation = async (req, res, next) => {
    try {
        const { card , name , autorized} = req.body;
        

        if (!card || !name || !autorized) {
            return res.status(400).send({ message: "requiere tods los canpos" });
        }

        const datauser = await Users.findOne({ card });

        if (!datauser) return next();

        return res.status(200).send("esist");

    } catch (err) {
        return res.status(500).send({
            message: `Error al realizar la petición: ${err.message}`
        });
    }
};



exports.cardExit = async (req, res, next) => {
    try {
        const { card } = req.body;

        if (!card) {
            return res.status(400).send({ message: "Card requerida" });
        }

        const datauser = await Card.findOne({ card });

        if (!datauser) return next();

        return res.status(200).send(datauser);

    } catch (err) {
        return res.status(500).send({
            message: `Error al realizar la petición: ${err.message}`
        });
    }
};




exports.cardAll = async (req, res) => {
    try {
        const datauser = await Card.find({});

        if (!datauser) return res.status(400).send({message: "noi usuarios"});

        return res.status(200).send(datauser);

    } catch (err) {
        return res.status(500).send({
            message: `Error al realizar la petición: ${err.message}`
        });
    }
};


exports.userAll = async (req, res) => {
    try {
        const datauser = await Users.find({});

        if (!datauser) return res.status(400).send({message: "noi usuarios"});

        return res.status(200).send(datauser);

    } catch (err) {
        return res.status(500).send({
            message: `Error al realizar la petición: ${err.message}`
        });
    }
};



exports.proba = (req, res) => {
    let dataU = req.body;
    console.log(dataU)
    res.status(200).send(dataU);
}