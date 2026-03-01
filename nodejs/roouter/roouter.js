const express = require('express')
const router = express.Router();

const UserCtrl = require("../controler/Ctrlcard.js")

//hola
router.post("/card",UserCtrl.userExit,UserCtrl.cardExit,UserCtrl.createCard)
router.post("/user",UserCtrl.uservalidation,UserCtrl.createUser)
router.post("/createadmin",UserCtrl.createAdmin)
router.post("/balidation",UserCtrl.adminValidation)
router.get("/cardall",UserCtrl.cardAll)
router.get("/userall",UserCtrl.userAll)

module.exports = router