const int sensorPin = 16;

void setup() {
  Serial.begin(9600);   //iniciar puerto serie
  pinMode(sensorPin , INPUT);  //definir pin como entrada
}
 
void loop(){
  int value = 0;
  value = digitalRead(sensorPin ); 
   //lectura digital de pin
  Serial.println(value);
  if (value == 0) {
      Serial.println("Detectado obstaculo");
  }
  delay(1000);
}