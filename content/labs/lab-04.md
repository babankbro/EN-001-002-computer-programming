# ใบงาน: Lab 4: Functions

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## ข้อมูลทั่วไปของใบงาน


| รายละเอียด | ข้อมูล |
| --- | --- |
| ชื่อใบงาน | ใบงานที่ 4: ฟังก์ชัน (Functions) |
| วิชา | EN-001-002 การโปรแกรมคอมพิวเตอร์ |
| จุดประสงค์ | สร้างและใช้งาน Function ได้ |
| ข้อบังคับ | ต้องทำข้อ 1-7 |
| เวลาที่ใช้ | 3-4 ชั่วโมง |


### วัตถุประสงค์


- นิยามฟังก์ชันด้วย def ได้
- ส่งพารามิเตอร์และรับค่าคืนได้
- สร้าง module (my_module.py) และ import ได้
- เข้าใจ Call Stack


## ข้อที่ 1: List Operations


### โจทย์

จงเติมโค้ดเกี่ยวกับ List ให้ได้ผลลัพธ์ที่กำหนด

### ความรู้เรื่อง List


| คำสั่ง | ความหมาย | ตัวอย่าง |
| --- | --- | --- |
| `list.append(x)` | เพิ่มสมาชิกท้าย | `fruits.append('mango')` |
| `list.pop()` | ลบและคืนสมาชิกสุดท้าย | `fruits.pop()` |
| `list.insert(i, x)` | แทรกสมาชิกที่ตำแหน่ง i | `fruits.insert(0, 'grape')` |
| `list.remove(x)` | ลบสมาชิกตามค่า | `fruits.remove('apple')` |
| `list.sort()` | เรียงลำดับ | `numbers.sort()` |
| `len(list)` | จำนวนสมาชิก | `len(fruits)` |


### โค้ดตัวอย่าง

```python
# สร้าง list
fruits = ['apple', 'banana', 'orange']
print(fruits)          # ['apple', 'banana', 'orange']
# เพิ่มสมาชิก
fruits.append('mango')
print(fruits)          # ['apple', 'banana', 'orange', 'mango']
# เข้าถึงสมาชิก
print(fruits[0])       # apple
print(fruits[-1])      # mango
print(fruits[1:3])     # ['banana', 'orange']
# ลบสมาชิก
fruits.pop()           # ลบ 'mango'
fruits.remove('apple') # ลบ 'apple'
print(fruits)          # ['banana', 'orange']
```


## ข้อที่ 2: ฟังก์ชันแนะนำตัว introduce()


### โจทย์

จงสร้างฟังก์ชัน introduce() ที่ไม่มี parameter แสดงข้อมูลของตนเอง

### โค้ดตัวอย่าง (lab04_02.py)

```python
def introduce():
    print('ฉันชื่อ สารายุทธ กนวิรัตน์')
    print('อายุ 37 ปี')
    print('สีที่ชอบคือ น้ำเงิน')
introduce()  # เรียกใช้ฟังก์ชัน
```


### ผลลัพธ์

```
ฉันชื่อ สารายุทธ กนวิรัตน์
อายุ 37 ปี
สีที่ชอบคือ น้ำเงิน
```


## ข้อที่ 3: introduce(name, age, color)


### โจทย์

จงเขียนโปรแกรมรับอินพุต name, age, color แล้วส่งให้ฟังก์ชัน introduce()

### โค้ดตัวอย่าง (lab04_03.py)

```python
def introduce(name, age, color):
    print(f'ฉันชื่อ {name}')
    print(f'อายุ {age} ปี')
    print(f'สีที่ชอบคือ {color}')
name = input('ชื่อ: ')
age = int(input('อายุ: '))
color = input('สีที่ชอบ: ')
introduce(name, age, color)
```


## ข้อที่ 4: ฟังก์ชันแปลงอุณหภูมิ


### โจทย์

จงสร้างฟังก์ชัน cel_to_fah(c) ที่รับ Celsius และคืน Fahrenheit

### โค้ดตัวอย่าง (lab04_04.py)

```python
def cel_to_fah(c):
    return (c * 9/5) + 32
celsius = float(input('อุณหภูมิ Celsius: '))
f = cel_to_fah(celsius)
print(f'{celsius}°C = {f:.2f}°F')
```


## ข้อที่ 5: ฟังก์ชันค่าเฉลี่ย


### โจทย์

จงสร้างฟังก์ชัน average(x, y, z) ที่คืนค่าเฉลี่ยของ 3 จำนวน

### โค้ดตัวอย่าง (lab04_05.py)

```python
def average(x, y, z):
    return (x + y + z) / 3
a = float(input('ค่าที่ 1: '))
b = float(input('ค่าที่ 2: '))
c = float(input('ค่าที่ 3: '))
result = average(a, b, c)
print(f'ค่าเฉลี่ย = {result:.2f}')
```


## ข้อที่ 6: ฟังก์ชันตัดเกรด


### โจทย์

จงสร้างฟังก์ชัน grade(score) ที่คืนเกรด A-F

### โค้ดตัวอย่าง (lab04_06.py)

```python
def grade(score):
    if score > 80:
        return 'A'
    elif score > 70:
        return 'B'
    elif score > 60:
        return 'C'
    elif score > 50:
        return 'D'
    else:
        return 'F'
score = float(input('คะแนน: '))
g = grade(score)
print(f'คะแนน {score} เกรด {g}')
```


## ข้อที่ 7: สร้าง Module


### โจทย์

จากข้อ 3-6 จงสร้างไฟล์ my_module.py เก็บฟังก์ชันทั้งหมด แล้ว import มาใช้

### my_module.py

```python
# my_module.py
def introduce(name, age, color):
    print(f'ฉันชื่อ {name}, อายุ {age}, สีที่ชอบ {color}')
def cel_to_fah(c):
    return (c * 9/5) + 32
def average(x, y, z):
    return (x + y + z) / 3
def grade(score):
    if score > 80: return 'A'
    elif score > 70: return 'B'
    elif score > 60: return 'C'
    elif score > 50: return 'D'
    else: return 'F'
```


### lab04_07.py (ไฟล์หลัก)

```python
import my_module
my_module.introduce('Alice', 20, 'red')
print(my_module.cel_to_fah(37))
print(my_module.average(80, 90, 75))
print(my_module.grade(85))
```


## ข้อที่ 8-9: ฟังก์ชัน block() และ line()


### ข้อ 8: block() เรียก line()

```python
def line():
    print('#' * 10)
def block():
    for i in range(5):
        line()
block()
```


### ผลลัพธ์

```
##########
##########
##########
##########
##########
```


### ข้อ 9: block(ch, nLine, nch)

```python
def line(ch, nch):
    print(ch * nch)
def block(ch, nLine, nch):
    for i in range(nLine):
        line(ch, nch)
block('*', 3, 15)  # * จำนวน 15 ตัว 3 แถว
```


## สรุปใบงานที่ 4


| ข้อ | งาน | ทักษะ |
| --- | --- | --- |
| 1 | List operations | append, pop, remove, sort |
| 2 | Function ไม่มี params | `def function():` |
| 3 | Function มี params | `def function(a, b, c):` |
| 4 | Function return | `return value` |
| 5 | Function คำนวณ | เฉลี่ย 3 ค่า |
| 6 | Function ตรรกะ | ตัดเกรด |
| 7 | Module | `import my_module` |
| 8-9 | Function ซ้อน | Call Stack |