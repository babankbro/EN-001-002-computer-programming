# บทที่: Flow Control

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. บูลีน (Boolean) และตัวดำเนินการเปรียบเทียบ

Boolean คือชนิดข้อมูลที่มีค่าได้เพียง 2 ค่า คือ True (จริง) และ False (เท็จ) ใช้เป็นเงื่อนไขในการตัดสินใจของโปรแกรม ซึ่งเป็นหัวใจสำคัญของ Flow Control

### 1.1 ตัวดำเนินการเปรียบเทียบ (Comparison Operators)


| ตัวดำเนินการ | ความหมาย | ตัวอย่าง | ผลลัพธ์ |
| --- | --- | --- | --- |
| == | เท่ากับ | 5 == 5 | True |
| != | ไม่เท่ากับ | 2 != 3 | True |
| < | น้อยกว่า | 3 < 10 | True |
| > | มากกว่า | 10 > 5 | True |
| <= | น้อยกว่าหรือเท่ากับ | 5 <= 5 | True |
| >= | มากกว่าหรือเท่ากับ | 10 >= 10 | True |

```python
print(5 == 5)    # True
print(5 == '5')  # False (ต่างชนิด)
print(10 > 3)    # True
```

ข้อควรระวัง: ใช้ == สำหรับเปรียบเทียบ ไม่ใช่ = (ซึ่งใช้กำหนดค่า)

### 1.2 ตัวดำเนินการตรรกศาสตร์ (Boolean Operators)


| ตัวดำเนินการ | ความหมาย | True เมื่อ... |
| --- | --- | --- |
| and (และ) | ทั้งสองเงื่อนไขต้องจริง | A and B → True ถ้า A=True AND B=True |
| or (หรือ) | อย่างน้อยหนึ่งเงื่อนไขจริง | A or B → True ถ้า A=True OR B=True |
| not (ไม่) | กลับค่าความจริง | not True → False, not False → True |

```python
age = 20
has_job = True
print(age >= 18 and has_job)  # True (ทั้งสองจริง)
print(age < 18 or has_job)    # True (อย่างน้อยหนึ่งจริง)
print(not (age < 18))         # True (กลับค่า)
```


## 2. คำสั่ง if-elif-else (การตัดสินใจ)

คำสั่ง if ใช้สำหรับให้โปรแกรมตัดสินใจตามเงื่อนไขที่กำหนด เป็นโครงสร้างพื้นฐานที่สุดของ Flow Control

### 2.1 รูปแบบ if เดียว

```python
# ทำงานเมื่อเงื่อนไขเป็น True เท่านั้น
score = 90
if score >= 80:
    print('เกรด A')  # ทำงาน
print('จบโปรแกรม')  # ทำงานเสมอ
```


### 2.2 รูปแบบ if-else (สองทางเลือก)

```python
age = 16
if age >= 18:
    print('สมัครเลือกตั้งได้')
else:
    print('อายุไม่ถึง')  # age=16 → แสดงข้อนี้
```


### 2.3 รูปแบบ if-elif-else (หลายเงื่อนไข)

```python
score = 75
if score >= 80:
    print('A')
elif score >= 70:
    print('B')  # ← ทำงาน (75 >= 70)
elif score >= 60:
    print('C')
elif score >= 50:
    print('D')
else:
    print('F')
```

หลักการทำงาน: Python ตรวจสอบเงื่อนไขตามลำดับจากบนลงล่าง เมื่อพบเงื่อนไขที่เป็น True จะทำงานในบล็อกนั้นและข้ามส่วนที่เหลือทั้งหมด

### 2.4 Nested if (if ซ้อน if)

```python
username = input('Username: ')
password = input('Password: ')
if username == 'admin':
    if password == '1234':
        print('เข้าสู่ระบบสำเร็จ')
    else:
        print('รหัสผ่านไม่ถูกต้อง')
else:
    print('ไม่พบชื่อผู้ใช้')
```


## 3. การวนซ้ำ while Loop

while loop ใช้วนซ้ำการทำงานตราบใดที่เงื่อนไขที่กำหนดยังเป็น True ใช้เมื่อไม่ทราบจำนวนรอบล่วงหน้า

### 3.1 รูปแบบพื้นฐาน

```python
# วนซ้ำจนกว่าเงื่อนไขจะเป็น False
count = 1
while count <= 5:
    print(f'รอบที่ {count}')
    count += 1  # อัพเดตค่าเพื่อหยุดการวนซ้ำ
print('เสร็จสิ้น')
```


### 3.2 ตัวอย่าง: รับข้อมูลจนกว่าจะถูกต้อง

```python
age = int(input('อายุ: '))
while age < 0 or age > 120:
    print('กรุณาใส่อายุที่ถูกต้อง (0-120)')
    age = int(input('อายุ: '))
print(f'อายุของคุณคือ {age} ปี')
```


### 3.3 คำสั่ง break และ continue


| คำสั่ง | ความหมาย | การใช้งาน |
| --- | --- | --- |
| `break` | หยุดการวนซ้ำทันที | ออกจาก loop เมื่อพบเงื่อนไขพิเศษ |
| `continue` | ข้ามรอบนี้ ไปรอบถัดไป | ข้ามบางรอบที่ไม่ต้องการประมวลผล |

```python
# ตัวอย่าง break
i = 0
while True:
    i += 1
    if i == 5:
        break  # หยุดเมื่อ i = 5
    print(i)  # แสดง 1, 2, 3, 4
# ตัวอย่าง continue (แสดงเลขคู่เท่านั้น)
i = 0
while i < 10:
    i += 1
    if i % 2 != 0:
        continue  # ข้ามเลขคี่
    print(i)  # แสดง 2, 4, 6, 8, 10
```


## 4. การวนซ้ำ for Loop

for loop ใช้วนซ้ำสำหรับจำนวนรอบที่ทราบล่วงหน้า หรือวนซ้ำผ่านสมาชิกของ sequence (list, string, range)

### 4.1 for กับ range()

```python
# range(start, stop, step)
for i in range(5):         # 0, 1, 2, 3, 4
    print(i)
for i in range(1, 6):      # 1, 2, 3, 4, 5
    print(i)
for i in range(0, 10, 2):  # 0, 2, 4, 6, 8 (step=2)
    print(i)
for i in range(10, 0, -1): # 10, 9, 8, ..., 1 (นับถอยหลัง)
    print(i)
```


### 4.2 for วนผ่าน String

```python
word = 'Python'
for char in word:
    print(char)  # P, y, t, h, o, n (ทีละตัว)
```


### 4.3 for วนผ่าน List

```python
fruits = ['apple', 'banana', 'orange']
for fruit in fruits:
    print(f'ผลไม้: {fruit}')
```


### 4.4 for loop ซ้อน (Nested for)

```python
# ตาราง 3x3
for i in range(1, 4):
    for j in range(1, 4):
        print(f'{i}x{j}={i*j}', end='  ')
    print()  # ขึ้นบรรทัดใหม่
```


## 5. Flowchart และการออกแบบอัลกอริทึม

Flowchart คือแผนภาพที่แสดงขั้นตอนการทำงานของโปรแกรม ใช้สัญลักษณ์มาตรฐานเพื่อสื่อสารความเข้าใจก่อนเขียนโค้ด

| สัญลักษณ์ | ความหมาย | ใช้เมื่อ |
| --- | --- | --- |
| วงรี (Oval) | จุดเริ่ม/จบ | Start และ End |
| สี่เหลี่ยม (Rectangle) | การทำงาน (Process) | การคำนวณ การกำหนดค่า |
| ขนมเปียกปูน (Diamond) | การตัดสินใจ (Decision) | if, while condition |
| สี่เหลี่ยมขนมเปียกปูน | Input/Output | รับ/แสดงข้อมูล |
| ลูกศร (Arrow) | ทิศทางการไหล | การเชื่อมโยงขั้นตอน |


### 5.1 ตัวอย่าง: Flowchart โปรแกรมตัดเกรด

```python
ขั้นตอนการทำงาน:
```


1. เริ่มต้น
2. รับคะแนน score
3. ถ้า score >= 80 → แสดง A
4. ถ้า score >= 70 → แสดง B
5. ถ้า score >= 60 → แสดง C
6. ถ้า score >= 50 → แสดง D
7. อื่นๆ → แสดง F
8. จบ


## 6. ตัวอย่างโปรแกรม Flow Control


### 6.1 เกมทายตัวเลข

```python
import random
secret = random.randint(1, 100)
attempts = 0
while True:
    guess = int(input('ทายตัวเลข (1-100): '))
    attempts += 1
    if guess < secret:
        print('น้อยไป!')
    elif guess > secret:
        print('มากไป!')
    else:
        print(f'ถูกต้อง! ทาย {attempts} ครั้ง')
        break
```


### 6.2 โปรแกรมตรวจสอบจำนวนเฉพาะ

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5)+1):
        if n % i == 0:
            return False
    return True
```

num = int(input('ป้อนตัวเลข: '))
```python
if is_prime(num):
    print(f'{num} เป็นจำนวนเฉพาะ')
else:
    print(f'{num} ไม่ใช่จำนวนเฉพาะ')
```


## 7. แบบฝึกหัดโมดูลที่ 3


### 7.1 แบบฝึกหัด


1. เขียนโปรแกรมรับอายุแล้วตรวจสอบว่าสมัครเลือกตั้งได้หรือไม่
2. เขียนโปรแกรมรับคะแนนแล้วแสดงเกรด A B C D F
3. เขียนโปรแกรมแสดงตาราง 5x5 ของผลคูณด้วย for loop ซ้อน
4. เขียนโปรแกรมรับตัวเลขและแสดงว่าเป็นบวก ลบ หรือศูนย์
5. เขียนโปรแกรมใช้ while loop รวมตัวเลขจนกว่าผู้ใช้จะพิมพ์ 0


### 7.2 คำถามทบทวน


- ความแตกต่างระหว่าง while loop และ for loop คืออะไร? เมื่อไหรควรใช้อะไร?
- break และ continue แตกต่างกันอย่างไร?
- Infinite loop คืออะไร? เกิดขึ้นได้อย่างไรและจะป้องกันได้อย่างไร?
- ผลลัพธ์ของ not (3 > 2) คืออะไร?


## 8. สรุปโมดูลที่ 3


| หัวข้อ | สาระสำคัญ |
| --- | --- |
| Boolean | True/False ใช้กับเงื่อนไข == != < > <= >= |
| and/or/not | ตัวดำเนินการตรรกศาสตร์ รวมเงื่อนไขหลายข้อ |
| if-elif-else | ตัดสินใจแบบหลายทางเลือก ทำงานจากบนลงล่าง |
| `while loop` | วนซ้ำตามเงื่อนไข ใช้เมื่อไม่รู้จำนวนรอบ |
| `for loop` | วนซ้ำตามจำนวนรอบ/ผ่าน sequence |
| break/continue | หยุดหรือข้ามรอบการวนซ้ำ |
| Flowchart | เครื่องมือออกแบบอัลกอริทึมก่อนเขียนโค้ด |