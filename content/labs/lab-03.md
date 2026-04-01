# ใบงาน: Lab 3: Flow Control

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## ข้อมูลทั่วไปของใบงาน


| รายละเอียด | ข้อมูล |
| --- | --- |
| ชื่อใบงาน | ใบงานที่ 3: การควบคุมการไหลของโปรแกรม |
| วิชา | EN-001-002 การโปรแกรมคอมพิวเตอร์ |
| จุดประสงค์ | ใช้ if-else, for, while ได้ |
| ข้อบังคับ | ต้องทำอย่างน้อย 8 ข้อ |
| เวลาที่ใช้ | 3-4 ชั่วโมง |


### วัตถุประสงค์


- ใช้ Boolean และตัวดำเนินการเปรียบเทียบได้
- ใช้ if-elif-else สำหรับการตัดสินใจ
- ใช้ while loop วนซ้ำตามเงื่อนไข
- ใช้ for loop วนซ้ำตามจำนวนรอบ


## ข้อที่ 1: Boolean และเงื่อนไข


### โจทย์

จงเขียนโปรแกรมแสดงค่าผลลัพธ์ Boolean ต่อไปนี้:

| นิพจน์ | ผลลัพธ์ |
| --- | --- |
| 5 != 2 | True |
| `age = 10; age > 20` | False |
| True and (not False) | True |
| (4 < 5) and ((2 > 3) or False) | False |
| age=10; weight=15; age > 10 and weight < 20 | False |


### โค้ดตัวอย่าง

```python
# ข้อ 1a
print(5 != 2)           # True
# ข้อ 1b
age = 10
print(age > 20)         # False
# ข้อ 1c
print(True and (not False))  # True
# ข้อ 1d
print((4 < 5) and ((2 > 3) or False))  # False
# ข้อ 1e
age = 10; weight = 15
print(age > 10 and weight < 20)  # False
```


### อธิบาย: 1d


1. 4 < 5 = True
2. 2 > 3 = False
3. False or False = False
4. True and False = False


## ข้อที่ 2: เงื่อนไข if-else


### โจทย์

จงเขียนโปรแกรมรับอินพุต name และ age แล้วตรวจสอบตาม flowchart

### โค้ดตัวอย่าง (ตรวจสอบอายุ)

```python
name = input('ชื่อ: ')
age = int(input('อายุ: '))
if age >= 18:
    print(f'{name} สมัครเลือกตั้งได้')
else:
    print(f'{name} อายุยังไม่ถึง 18 ปี')
```


## ข้อที่ 3: จำลองการล็อคอิน


### โจทย์

จงเขียนโปรแกรมรับ username และ password ตรวจสอบการล็อคอิน

### โค้ดตัวอย่าง (lab03_03.py)

```python
username = input('Username: ')
password = input('Password: ')
if username == 'admin' and password == '1234':
    print('เข้าสู่ระบบสำเร็จ!')
    print('ยินดีต้อนรับ', username)
elif username == 'admin' and password != '1234':
    print('รหัสผ่านไม่ถูกต้อง')
else:
    print('ไม่พบชื่อผู้ใช้')
```


### ทดสอบกรณีต่างๆ


| username | password | ผลลัพธ์ |
| --- | --- | --- |
| admin | 1234 | เข้าสู่ระบบสำเร็จ! |
| admin | wrong | รหัสผ่านไม่ถูกต้อง |
| user | 1234 | ไม่พบชื่อผู้ใช้ |


## ข้อที่ 4: สูตรคูณ


### โจทย์

จงเขียนโปรแกรมสร้างสูตรคูณแม่ 2 ถึงแม่ 5 อย่างละ 5 บรรทัด

### โค้ดตัวอย่าง (lab03_04.py)

```python
for table in range(2, 6):  # 2, 3, 4, 5
    print(f'--- แม่ {table} ---')
    for i in range(1, 6):  # 1 ถึง 5
        result = table * i
        print(f'{table} x {i} = {result}')
```


### ผลลัพธ์ที่คาดหวัง

```
--- แม่ 2 ---
2 x 1 = 2
2 x 2 = 4
2 x 3 = 6
2 x 4 = 8
2 x 5 = 10
--- แม่ 3 ---
...
```


## ข้อที่ 5: สร้างรูปแบบด้วย for loop


### โจทย์

จงเขียนโปรแกรมสร้างรูปแบบตามจำนวน row และ col ที่รับเข้ามา

### โค้ดตัวอย่าง (lab03_05.py)

```python
row = int(input('จำนวนแถว: '))
col = int(input('จำนวนคอลัมน์: '))
for r in range(row):
    for c in range(col):
        print('*', end='')
    print()  # ขึ้นบรรทัดใหม่
```


### ตัวอย่างผลลัพธ์ (row=3, col=5)

```
*****
*****
*****
```


## ข้อที่ 6: รูปสามเหลี่ยม


### โจทย์

จงเขียนโปรแกรมสร้างรูปสามเหลี่ยมตามจำนวนแถวที่รับเข้ามา

### โค้ดตัวอย่าง (lab03_06.py)

```python
row = int(input('จำนวนแถว: '))
for i in range(1, row + 1):
    print('*' * i)
```


### ตัวอย่าง row=5

*
**
***
****
*****

## ข้อที่ 7: เกมทายตัวเลข (11 ครั้ง)


### โจทย์

จงเขียนโปรแกรมทายตัวเลขช่วง 1-1000 ในเวลา 11 ครั้ง

### แนวคิด: Binary Search

ถ้าทายกลางช่วงเสมอ จะใช้เวลาไม่เกิน 10 ครั้ง (2^10 = 1024 > 1000)
```python
low = 1, high = 1000 → ทายกลาง 500
```

ถ้า 'น้อยไป' → low = 501
ถ้า 'มากไป' → high = 499

### โค้ดตัวอย่าง (lab03_07.py)

```python
import random
secret = random.randint(1, 1000)
attempts = 0
max_attempts = 11
while attempts < max_attempts:
    guess = int(input(f'ทาย ({attempts+1}/{max_attempts}): '))
    attempts += 1
    if guess < secret:
        print('น้อยไป!')
    elif guess > secret:
        print('มากไป!')
    else:
        print(f'ถูกต้อง! ทาย {attempts} ครั้ง')
        break
else:
    print(f'หมดโอกาส! ตัวเลขคือ {secret}')
```


## ข้อที่ 8: รับตัวเลขจนกว่าจะหยุด


### โจทย์

จงเขียนโปรแกรมรับตัวเลขจนกว่าจะพิมพ์ 'e', 'E', หรือ 'exit' แล้วหาค่าเฉลี่ย

### โค้ดตัวอย่าง (lab03_08.py)

```python
numbers = []
while True:
    user_input = input('ป้อนตัวเลข (หรือ e เพื่อออก): ')
    if user_input.lower() in ['e', 'exit']:
        break
    try:
        numbers.append(float(user_input))
    except ValueError:
        print('กรุณาป้อนตัวเลขเท่านั้น')
if numbers:
    avg = sum(numbers) / len(numbers)
    print(f'ค่าเฉลี่ยของ {len(numbers)} ตัวเลข = {avg:.2f}')
else:
    print('ไม่มีข้อมูล')
```


## ข้อที่ 10: ตัดเกรด


### โจทย์

จงเขียนโปรแกรมรับคะแนนและตัดเกรด A-F

### โค้ดตัวอย่าง (lab03_10.py)

```python
score = float(input('คะแนน: '))
if score > 80:
    grade = 'A'
elif score > 70:
    grade = 'B'
elif score > 60:
    grade = 'C'
elif score > 50:
    grade = 'D'
else:
    grade = 'F'
print(f'คะแนน {score} เกรด {grade}')
```


## สรุปใบงานที่ 3


| ข้อ | งาน | ทักษะ |
| --- | --- | --- |
| 1 | Boolean | ==,!=,<,>,and,or,not |
| 2 | if-else | เงื่อนไขเดี่ยว |
| 3 | if-elif-else | หลายเงื่อนไข |
| 4 | for ซ้อน for | สูตรคูณ |
| 5 | for ซ้อน for | รูปแบบ grid |
| 6 | for | รูปสามเหลี่ยม |
| 7 | `while + break` | เกมทายตัวเลข |
| 8 | `while + input` | รับข้อมูลต่อเนื่อง |
| 10 | if-elif-else | ตัดเกรด |