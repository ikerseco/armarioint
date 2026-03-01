const express = require('express')
const bodyParser= require ('body-parser')
const http = require('http');
const mqtt = require("mqtt");
const mongoose =  require ('mongoose')
const { Server  } = require("socket.io");

const port = process.env.PORT || 3001;
const app = express();
const server = http.createServer(app);


const roouter = require('./roouter/roouter.js')
const mongodbRoute = 'mongodb+srv://ikerseco:Ikoir943332105@armario.p7ra6t0.mongodb.net/'

//mqtt
const host = "fb343b01cde346baa9c5aa099437d7a9.s1.eu.hivemq.cloud";
const portmq = 8883;
const clientId = "NodeClient";

const connectUrl = `mqtts://${host}:${portmq}`;

const clientMqtt = mqtt.connect(connectUrl, {
  clientId,
  username: process.env.MQTT_USER || "ikerseco",
  password: process.env.MQTT_PASSWORD || "Ikoir943332105",
  keepalive: 60,
  reconnectPeriod: 1000,
});
//mqtt
//soket.io
const io = new Server (server, { // Puerto 3000, escucha conexiones externas
  cors: {
    origin: "*",  // Permitir conexiones desde cualquier HTML/servidor
    methods: ["GET", "POST"]
  }
});

app.use (bodyParser.urlencoded({ extended: false}));
app.use (bodyParser.json());
app.use(function(req, res, next) {
  res.header('Access-Control-Allow-Origin', "*");
  res.header('Access-Control-Allow-Methods','GET,PUT,POST,DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
})

app.use(roouter)


clientMqtt.on("connect",()=>{
    console.log("conesioa Mqtt")
    clientMqtt.subscribe("arduino/armario",(err)=>{
        if(!err){
            console.log("arduino/armario")
        }else{
            console.log(err)
        }
    })
    clientMqtt.subscribe("arduino/erramientas",(err)=>{
        if(!err){
            console.log("arduino/erramientas")
        }else{
            console.log(err)
        }
    })
})

clientMqtt.on("message", (topic, message) => {
  console.log("topic")
  console.log(topic)
  if(topic == "arduino/armario"){
    console.log(message.toString());
    const card = message.toString()
    fetch('http://localhost:3001/card', {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({"card":card,"exit":"false"})
    })
    .then(res =>{
      
      return res.json()

    })
    .then(data =>{
      
      console.log(data)
      console.log(data.autorized)
      if(data.autorized == true){
      let dajson = {card: data.card,name:data.name} 
      let datstrin = JSON.stringify(dajson)

      clientMqtt.publish("armario/autorized", datstrin, () => {
            console.log("Mensaje enviado");
            // cerrar conexión
      });

    }

    });
  }
  if(topic == "arduino/erramientas"){
    console.log(message.toString())
    io.emit("mqtt_data", message.toString());
  }
 // console.log(message.toString());
 /* const card = message.toString()
  fetch('http://localhost:3001/card', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({"card":card,"exit":"false"})
  })
  .then(res =>{
    
     return res.json()

  })
  .then(data =>{
    
    console.log(data)
    console.log(data.autorized)
    if(data.autorized == true){
     let dajson = {card: data.card,name:data.name} 
     let datstrin = JSON.stringify(dajson)

    clientMqtt.publish("armario/autorized", datstrin, () => {
          console.log("Mensaje enviado");
          // cerrar conexión
    });

    }

  });*/
});

/*MONGODB*/
const options = {
  socketTimeoutMS: 0,
  keepAlive: true,
  reconnectTries: 30,
  useNewUrlParser: true 
};

async function startServer() {
  try {
    await mongoose.connect(mongodbRoute);
    console.log("Conexión con Mongo correcta.");

    server.listen(port, () => {
      console.log(`Servidor up en ${port}`);
    });

  } catch (err) {
    console.error("Error al conectar a la base de datos:", err);
    process.exit(1);
  }
}

startServer();
