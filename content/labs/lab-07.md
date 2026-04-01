# ใบงาน: Lab 7: IoT

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## ข้อมูลทั่วไปของใบงาน


| รายละเอียด | ข้อมูล |
| --- | --- |
| ชื่อใบงาน | ใบงานที่ 7: IoT Internet of Things |
| วิชา | EN-001-002 การโปรแกรมคอมพิวเตอร์ |
| จุดประสงค์ | เขียน MicroPython บน ESP32/Wokwi ได้ |
| ข้อบังคับ | ต้องทำข้อ 1-7 |
| เวลาที่ใช้ | 3-4 ชั่วโมง |
| เครื่องมือ | https://wokwi.com/ |


### วัตถุประสงค์


- อธิบายความแตกต่าง Microcontroller vs Microprocessor ได้
- ต่อวงจร LED บน Wokwi Simulator ได้
- เขียนโปรแกรม MicroPython ควบคุม GPIO ได้
- อ่านค่า sensor DHT22 และ LDR ได้


## ข้อที่ 1: ความรู้พื้นฐาน IoT


### โจทย์

จงตอบคำถามเกี่ยวกับความรู้ IoT

### 1a. Microcontroller vs Microprocessor


| คุณสมบัติ | Microcontroller | Microprocessor |
| --- | --- | --- |
| ตัวอย่าง | Arduino, ESP32, NodeMCU | Raspberry Pi, Jetson Nano |
| OS | ไม่มี OS | มี OS (Linux, etc.) |
| ใช้งาน | ควบคุม sensor/actuator | ประมวลผลหนัก, AI |
| ราคา | ถูกกว่า | แพงกว่า |
| กินไฟ | น้อย | มากกว่า |


### 1b. IoT vs Microcontroller ทั่วไป


- IoT: เชื่อมต่ออินเตอร์เน็ต ส่งข้อมูลไปยัง cloud
- Microcontroller ทั่วไป: ทำงานแบบ standalone ไม่ได้เชื่อมต่อ


### 1c. Controller ตัวอย่าง


- ESP32 — มี Wi-Fi และ Bluetooth ในตัว
- Arduino Uno — ง่าย ราคาถูก


### 1d. Sensor ตัวอย่าง


- DHT22 — วัดอุณหภูมิและความชื้น
- LDR — วัดความเข้มแสง
- PIR — ตรวจจับการเคลื่อนไหว
- HC-SR04 — วัดระยะด้วย Ultrasonic


### 1e. Actuator ตัวอย่าง


- LED — แสดงแสง
- Relay — ควบคุมอุปกรณ์ไฟฟ้า


## ข้อที่ 2: ต่อวงจร LED บน Wokwi


### ขั้นตอน


1. เปิด https://wokwi.com/
2. กด 'New Project' → ESP32 + MicroPython
3. ใน diagram.json เพิ่ม LED
4. ต่อสาย LED กับ GPIO 2 ผ่าน Resistor 220Ω


### diagram.json สำหรับ LED เดียว

{
"version": 1,
"parts": [
```python
    {"type":"board-esp32-devkit-v1","id":"esp","top":0,"left":0},
    {"type":"wokwi-resistor","id":"r1","top":-50,"left":100},
    {"type":"wokwi-led","id":"led1","top":-100,"left":150}
```

],
"connections": [
```python
    ["esp:D2","r1:1","green",[]],
    ["r1:2","led1:A","green",[]],
    ["led1:C","esp:GND","black",[]]
  ]
}
```


## ข้อที่ 3: LED กระพริบ


### โจทย์

จงเขียนโปรแกรม MicroPython ให้ LED กระพริบทุก 0.5 วินาที

### โค้ดตัวอย่าง (main.py)

```python
from machine import Pin
import time
led = Pin(2, Pin.OUT)
while True:
    led.on()
    time.sleep(0.5)
    led.off()
    time.sleep(0.5)
```


## ข้อที่ 4: LED หมุนเวียน 4 หลอด


### โจทย์

จงเขียนโปรแกรมให้ LED 4 หลอดหมุนเวียนทีละหลอด

### โค้ดตัวอย่าง (main.py)

```python
from machine import Pin
import time
pins = [16, 17, 18, 19]
leds = [Pin(p, Pin.OUT) for p in pins]
while True:
    for led in leds:
        led.on()
        time.sleep(0.2)
        led.off()
```


## ข้อที่ 5: DHT22 อ่านอุณหภูมิ


### โจทย์

จงเขียนโปรแกรมอ่านค่าอุณหภูมิและความชื้นด้วย DHT22

### ต่อวงจร DHT22


| ขา DHT22 | ต่อกับ |
| --- | --- |
| VCC | 3.3V |
| DATA | GPIO 4 |
| GND | GND |


### โค้ดตัวอย่าง (main.py)

```python
import dht
from machine import Pin
import time
sensor = dht.DHT22(Pin(4))
while True:
    sensor.measure()
    temp = sensor.temperature()
    humidity = sensor.humidity()
    print(f'Temp: {temp}C, Humidity: {humidity}%')
    time.sleep(2)
```


## ข้อที่ 6: Relay ทำงาน 5 วินาที


### โจทย์

จงเขียนโปรแกรมให้ Relay เปิด 5 วินาที แล้วปิด 5 วินาที

### โค้ดตัวอย่าง

```python
from machine import Pin
import time
relay = Pin(26, Pin.OUT)
while True:
    relay.value(1)  # เปิด
    print('Relay ON')
    time.sleep(5)
    relay.value(0)  # ปิด
    print('Relay OFF')
    time.sleep(5)
```


## ข้อที่ 7: LED 7 หลอด


### โจทย์

จากข้อ 4 ให้เพิ่ม LED เป็น 7 หลอด

### โค้ดตัวอย่าง

```python
from machine import Pin
import time
pins = [16, 17, 18, 19, 21, 22, 23]
leds = [Pin(p, Pin.OUT) for p in pins]
while True:
    for led in leds:
        led.on()
        time.sleep(0.15)
        led.off()
```


## ข้อที่ 8-10: ข้อเพิ่มเติม


### ข้อ 8: LED ไปกลับ (1-7-1)

```python
while True:
    for led in leds:
        led.on(); time.sleep(0.15); led.off()
    for led in reversed(leds):
        led.on(); time.sleep(0.15); led.off()
```


### ข้อ 9: Relay ทำงานตามอุณหภูมิ

```python
sensor = dht.DHT22(Pin(4))
relay = Pin(26, Pin.OUT)
while True:
    sensor.measure()
    temp = sensor.temperature()
    if temp >= 35:
        relay.value(0)  # ปิดเมื่ออุณหภูมิสูง
    else:
        relay.value(1)  # เปิดเมื่ออุณหภูมิต่ำ
    time.sleep(2)
```


## สรุปใบงานที่ 7


| ข้อ | งาน | ทักษะ |
| --- | --- | --- |
| 1 | ทฤษฎี IoT | Microcontroller, Sensor, Actuator |
| 2 | ต่อวงจร LED | diagram.json, Wokwi |
| 3 | LED Blink | Pin.OUT, value(), sleep() |
| 4 | LED วนเวียน | list, for loop |
| 5 | DHT22 | dht library, measure() |
| 6 | Relay | Digital output, timing |
| 7 | 7 LEDs | list comprehension |