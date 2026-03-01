#include <SPI.h>
#include <MFRC522.h>
#include <Arduino_JSON.h>

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>

#define SS_PIN 5
#define RST_PIN 22

//pestilloString
const int ledPIN = 14;

//pin sensor
const int sensorpin1 = 16;
const int sensorpin2 = 17;
const int sensorpin3 = 25;

//herramientas
JSONVar herramientas;

//mqtt
const char* ssid = "HONOR";
const char* password = "Ikoir943332105";

const char* mqtt_server = "fb343b01cde346baa9c5aa099437d7a9.s1.eu.hivemq.cloud";
const int mqtt_port = 8883;

const char* mqtt_user = "ikerseco";
const char* mqtt_pass = "Ikoir943332105";

WiFiClientSecure espClient;
PubSubClient client(espClient);

//mqtt
//id user card
String card = "";
String cardU;
String name;  
bool Open = false;

MFRC522 mfrc522(SS_PIN, RST_PIN);




void setup() {
  Serial.begin(9600);


  //mqtt
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  espClient.setInsecure();  // Para evitar cargar certificados (test rápido)
  client.setServer(mqtt_server, mqtt_port);
  client.setCallback(callback);//mezuak jaso

  while (!client.connected()) {
    Serial.print("Connecting MQTT...");
    if (client.connect("TestClient", mqtt_user, mqtt_pass)) {
      Serial.println("connected!");
    } else {
      Serial.print("failed, reason: ");
      Serial.println(client.state());
      delay(5000);
    }
  }

  //mqtt

  pinMode(ledPIN , OUTPUT); 
  //sensorespin 
  pinMode(sensorpin1, INPUT);
  pinMode(sensorpin2, INPUT);
  pinMode(sensorpin3, INPUT);
  //sensorespin
  SPI.begin(18,19,23,5); // SCK, MISO, MOSI, SS
  mfrc522.PCD_Init();

  Serial.println("Lectura del UID");
}

//mqtt mensaje 
void callback(char* topic, byte* payload, unsigned int length) {
  Serial.print("Mensaje recibido desde topic: ");
  Serial.println(topic);

  Serial.print("Contenido: ");
  String datuak; 
  //JSONVar datuakDht11obj = JSON.parse(datuakDht11);
  for (int i = 0; i < length; i++) {
    Serial.print((char)payload[i]);
    datuak += (char)payload[i];
  }
  Serial.println();
  if (Open == false){
      JSONVar autoobj = JSON.parse(datuak);
      Open = true;
      cardU = String(autoobj["card"]); 
      name = String(autoobj["name"]);
  }
}
//funciones

bool sensor1(int digital){
  int value = 0;
  value = digitalRead(digital);
  if(value == 0){
    Serial.println("detecta1");
    return true;
  }else{
    return false;
  }
}

bool sensor2(int digital){
  int value = 0;
  value = digitalRead(digital);
  if(value == 0){
    Serial.println("detecta1");
    return true;
  }else{
    return false;
  }
}

bool sensor3(int digital){
  int value = 0;
  value = digitalRead(digital);
  if(value == 0){
    Serial.println("detecta1");
    return true;
  }else{
    return false;
  }
}

//mqtt reconec
void reconnect() {
  while (!client.connected()) {
    Serial.print("Intentando conectar MQTT... ");

    if (client.connect("TestClient", mqtt_user, mqtt_pass)) {
      Serial.println("conectado");

      // Suscribirse a un topic
      client.subscribe("armario/autorized");

    } else {

      Serial.print("Error: ");
      Serial.print(client.state());
      Serial.println(" Reintentando en 5s...");
      delay(5000);
    }
  }
}

void loop() {
  //mqttconect
  if (!client.connected()) {
    reconnect();
  }

  client.loop();//mensajeak jaso
  client.subscribe("armario/autorized");

  if (!mfrc522.PICC_IsNewCardPresent()) {
      Serial.print("open:");
      Serial.println(Open);
      Serial.println(card);
      Serial.println(cardU);
      if(card == cardU &&  (bool)herramientas["s1"] && (bool)herramientas["s2"] && (bool)herramientas["s3"]){
        Open = false;

      }
      if(Open == true){
        Serial.println(name);
        digitalWrite(ledPIN , HIGH); 
        //sensores
        bool sen1 = sensor1(sensorpin1);
        bool sen2 = sensor2(sensorpin2);
        bool sen3 = sensor3(sensorpin3);
        herramientas["s1"] = sen1;
        herramientas["s2"] = sen2;
        herramientas["s3"] = sen3;
        herramientas["name"] = name;
        String Sterraminetas = JSON.stringify(herramientas);
        client.publish("arduino/erramientas", Sterraminetas.c_str());
      }else{                   // esperar un segundo
        digitalWrite(ledPIN , LOW);  
      }
      card = "";
      delay(500);
      return;
  }
  // Revisar si hay tarjeta presente
  if (!mfrc522.PICC_ReadCardSerial()) {
    return;
  }
 
  Serial.print("UID: ");
  for (byte i = 0; i < mfrc522.uid.size; i++) {
    Serial.print(mfrc522.uid.uidByte[i] < 0x10 ? "0" : "");
    Serial.print(mfrc522.uid.uidByte[i], HEX);
    Serial.print(" ");
    card += String(mfrc522.uid.uidByte[i], HEX);
  }
  Serial.println();
  
  mfrc522.PICC_HaltA();

  card.toUpperCase();

  // Aquí solo entra cuando hay tarjeta
  Serial.println("bai");
  Serial.println(card);
  if(Open == false){
    client.publish("arduino/armario", card.c_str());
  }
  delay(700);
}