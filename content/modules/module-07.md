# บทที่: IoT Internet of Things

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. IoT คืออะไร?

IoT (Internet of Things) หรืออินเตอร์เน็ตของสรรพสิ่ง คือการเชื่อมต่ออุปกรณ์ต่างๆ เข้ากับอินเตอร์เน็ต ทำให้อุปกรณ์สามารถสื่อสาร รับส่งข้อมูล และควบคุมได้จากระยะไกล


### 1.1 องค์ประกอบของ IoT

องค์ประกอบ

บทบาท

ตัวอย่าง

Sensor

รับรู้สภาพแวดล้อม

ความชื้น อุณหภูมิ แสง การเคลื่อนไหว

Controller

ประมวลผลและสั่งงาน

ESP32, Arduino, Raspberry Pi

Actuator

ทำงานตามคำสั่ง

LED, Relay, Motor, Buzzer

Network

ส่งข้อมูล

Wi-Fi, Bluetooth, MQTT

Cloud

เก็บและวิเคราะห์ข้อมูล

AWS IoT, Google Cloud IoT


### 1.2 Microcontroller vs Microprocessor

คุณสมบัติ

Microcontroller

Microprocessor

ตัวอย่าง

Arduino, ESP32, NodeMCU

Raspberry Pi, Jetson Nano

ระบบปฏิบัติการ

ไม่มี OS (รันโค้ดตรง)

มี OS เช่น Linux

ภาษาโปรแกรม

C/C++, MicroPython

Python, C, Java, etc.

ใช้งานหลัก

ควบคุม GPIO, sensor

ประมวลผลหนัก, AI

ราคา

ถูก (50-500 บาท)

แพงกว่า (1000+ บาท)

การกินไฟ

น้อยมาก

มากกว่า


## 2. ESP32 และ MicroPython

ESP32 เป็น Microcontroller ที่มี Wi-Fi และ Bluetooth ในตัว เหมาะสำหรับโปรเจกต์ IoT MicroPython คือ Python เวอร์ชันที่ออกแบบมาสำหรับ Microcontroller


### 2.1 ESP32 GPIO Pinout

GPIO Pin

ฟังก์ชัน

หมายเหตุ

GPIO 2

LED Onboard

Built-in LED สีน้ำเงิน

GPIO 16-23

Digital I/O

ใช้กับ LED/Relay ภายนอก

GPIO 4

Digital + DHT22

เชื่อม Sensor DHT22

GPIO 34-39

Analog Input Only

อ่านค่า ADC ไม่สามารถ Output

GPIO 26

Digital Output

ใช้กับ Relay

3.3V

Power

จ่ายไฟ 3.3V

GND

Ground

สายดิน


### 2.2 การตั้งค่า Pin

```python
from machine import Pin


# Output pin

led = Pin(2, Pin.OUT)


# Input pin

button = Pin(14, Pin.IN)


# Input with Pull-Up resistor

button = Pin(14, Pin.IN, Pin.PULL_UP)
```


## 3. MicroPython พื้นฐาน


### 3.1 ควบคุม LED

```python
from machine import Pin

import time


led = Pin(2, Pin.OUT)


# เปิด/ปิด LED

led.value(1)   # เปิด (HIGH)

led.value(0)   # ปิด (LOW)

led.on()       # เหมือน value(1)

led.off()      # เหมือน value(0)


# LED กระพริบ

while True:

    led.on()

    time.sleep(0.5)

    led.off()

    time.sleep(0.5)
```


### 3.2 หลาย LED วนเวียน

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


## 4. Sensor และ Actuator


### 4.1 DHT22 — วัดอุณหภูมิและความชื้น

```python
import dht

from machine import Pin

import time


sensor = dht.DHT22(Pin(4))


while True:

    sensor.measure()

    temp = sensor.temperature()

    humidity = sensor.humidity()

    print(f'Temp: {temp}°C, Humidity: {humidity}%')

    time.sleep(2)
```


### 4.2 LDR (Light Sensor) — วัดความเข้มแสง

```python
from machine import ADC, Pin


ldr = ADC(Pin(34))

ldr.atten(ADC.ATTN_11DB)  # Full range 0-3.3V


light_value = ldr.read()  # 0-4095

print(f'แสง: {light_value}')
```


### 4.3 Relay — ควบคุมอุปกรณ์ไฟฟ้า

```python
relay = Pin(26, Pin.OUT)


relay.value(1)  # เปิดวงจร (Relay ON)

relay.value(0)  # ปิดวงจร (Relay OFF)
```


## 5. Wokwi Simulator

Wokwi เป็น simulator ออนไลน์สำหรับทดสอบโปรเจกต์ ESP32/Arduino โดยไม่ต้องมีฮาร์ดแวร์จริง เข้าใช้งานได้ที่ https://wokwi.com/


### 5.1 ขั้นตอนใช้งาน Wokwi

เปิด https://wokwi.com/

เลือก "New Project" → ESP32 + MicroPython

เพิ่มอุปกรณ์ใน diagram.json

เขียนโค้ดใน main.py

กดปุ่ม Play เพื่อจำลองการทำงาน


### 5.2 ไฟล์ diagram.json

{

"version": 1,

"author": "นักศึกษา",

"editor": "wokwi",

"parts": [

```python
    { "type": "board-esp32-devkit-v1", "id": "esp", "top": 0, "left": 0 },

    { "type": "wokwi-led", "id": "led1", "top": -100, "left": 150 }
```

],

"connections": [

```python
    ["esp:D2", "led1:A", "green", []]

  ]

}
```


## 6. IoT กับ MQTT Protocol

MQTT (Message Queuing Telemetry Transport) เป็น protocol ขนาดเล็ก เหมาะสำหรับ IoT ใช้รูปแบบ Publish/Subscribe


### 6.1 แนวคิด MQTT

Broker — เซิร์ฟเวอร์กลางที่รับและส่งต่อข้อความ

Publisher — อุปกรณ์ที่ส่งข้อมูล (ESP32 + Sensor)

Subscriber — อุปกรณ์ที่รับข้อมูล (Dashboard)

Topic — ชื่อช่องทางส่งข้อมูล เช่น 'home/temp'


### 6.2 ตัวอย่างส่งข้อมูล MQTT จาก ESP32

```python
from umqtt.simple import MQTTClient

import network


# เชื่อม Wi-Fi

sta = network.WLAN(network.STA_IF)

sta.active(True)

sta.connect('SSID', 'PASSWORD')


# ส่งข้อมูล

client = MQTTClient('esp32', 'broker.mqtt.cool')

client.connect()

client.publish(b'home/temp', b'25.5')
```


## 7. แบบฝึกหัดโมดูลที่ 7

ใช้ Wokwi จำลอง LED กระพริบทุก 0.5 วินาที

ต่อ LED 4 หลอดและเขียนโค้ดให้วนเวียนทีละหลอด

จำลอง DHT22 อ่านค่าอุณหภูมิและความชื้น

เขียนโปรแกรมให้ LED เปิดเมื่อค่าแสงต่ำกว่า threshold


### 7.2 สรุปโมดูลที่ 7

หัวข้อ

สาระสำคัญ

IoT

Sensor + Controller + Actuator + Internet

ESP32

Microcontroller Wi-Fi/BT ในตัว

MicroPython

Python บน Microcontroller

GPIO

ควบคุม Pin ด้วย Pin.OUT / Pin.IN

DHT22

วัดอุณหภูมิและความชื้น

Wokwi

จำลองวงจร ESP32 ออนไลน์