# บทที่: Top-Down Design & Dictionary

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. Dictionary คืออะไร?

Dictionary เป็นโครงสร้างข้อมูลที่เก็บข้อมูลแบบ Key-Value Pair เข้าถึงข้อมูลด้วย Key แทนที่จะใช้ index เหมือน List เปรียบได้กับสมุดโทรศัพท์ที่ใช้ชื่อ (Key) ในการค้นหาเบอร์โทร (Value)


### 1.1 การสร้าง Dictionary

```python
# สร้างด้วย {}

person = {'name': 'Alice', 'age': 25, 'city': 'Bangkok'}


# สร้างด้วย dict()

person = dict(name='Alice', age=25, city='Bangkok')


# Dictionary ว่าง

empty = {}
```


### 1.2 การเข้าถึงข้อมูลใน Dictionary

```python
person = {'name': 'Alice', 'age': 25}

print(person['name'])        # Alice

print(person.get('age'))     # 25 (ปลอดภัยกว่า)

print(person.get('email', 'ไม่มี'))  # ไม่มี (default)
```


### 1.3 การเพิ่ม แก้ไข และลบข้อมูล

คำสั่ง

ความหมาย

ตัวอย่าง

```python
d[key] = value
```

เพิ่มหรือแก้ไข

```python
d['city'] = 'BKK'

d.pop(key)
```

ลบและคืนค่า

```python
d.pop('age')
```

del d[key]

ลบโดยไม่คืนค่า

del d['name']

```python
d.clear()
```

ลบทั้งหมด

```python
d.clear()
```

key in d

ตรวจสอบ key

'name' in d


### 1.4 การวนซ้ำ Dictionary

```python
person = {'name': 'Alice', 'age': 25, 'city': 'BKK'}


# วน keys

for key in person:

    print(key, ':', person[key])


# วน key-value pairs

for key, value in person.items():

    print(f'{key} = {value}')


# เฉพาะ keys หรือ values

print(list(person.keys()))    # ['name', 'age', 'city']

print(list(person.values()))  # ['Alice', 25, 'BKK']
```


## 2. List of List (ตารางข้อมูล 2 มิติ)

List of List คือ List ที่แต่ละ element เป็น List อีกอันหนึ่ง ใช้แทนตารางข้อมูล (Table) หรือ Matrix ใน Python


### 2.1 การสร้างและเข้าถึง

```python
# ตารางคะแนน [row][column]

scores = [

    ['Alice', 85, 90, 78],

    ['Bob',   72, 88, 92],

    ['Carol', 91, 85, 88]

]


print(scores[0])       # ['Alice', 85, 90, 78]

print(scores[0][1])    # 85 (row 0, col 1)

print(scores[1][0])    # 'Bob' (row 1, col 0)
```


### 2.2 การวนซ้ำ List of List

```python
for row in scores:

    name = row[0]

    avg = sum(row[1:]) / len(row[1:])

    print(f'{name}: เฉลี่ย {avg:.1f}')
```


### 2.3 การแก้ไขข้อมูล

```python
scores[0][1] = 0         # แก้ไขค่าเดิม

scores.append(['Dave', 88, 91, 79])  # เพิ่ม row ใหม่
```


## 3. Top-Down Design คืออะไร?

Top-Down Design เป็นวิธีการออกแบบโปรแกรมโดยเริ่มจากปัญหาใหญ่ แล้วแบ่งออกเป็นส่วนย่อย (Decomposition) ที่จัดการได้ง่ายขึ้น จนกระทั่งแต่ละส่วนเล็กพอที่จะเขียนเป็น function ได้


### 3.1 ขั้นตอนของ Top-Down Design

ระบุปัญหาหลัก (Main Problem)

แบ่งปัญหาออกเป็นงานย่อย (Sub-tasks)

แบ่งงานย่อยออกเป็นงานเล็กลงอีก

เขียน function สำหรับแต่ละงาน

รวม function เข้าด้วยกันเป็น main()


### 3.2 โครงสร้างหลัก 3 แบบ

โครงสร้าง

ความหมาย

Python

Sequence

ทำตามลำดับ บรรทัดต่อบรรทัด

```python
a = 1; b = 2; c = a+b
```

Selection

ตัดสินใจเลือกทาง

```python
if / elif / else
```

Iteration

วนซ้ำ

```python
for / while
```


### 3.3 ตัวอย่าง: วาดต้นไม้ด้วย Top-Down

```python
# Main function

def tree():

    top_leaf()

    middle_leaf()

    bottom_leaf()

    base()


def top_leaf():

    print('    *    ')


def middle_leaf():

    print('   ***   ')

    print('  *****  ')


def bottom_leaf():

    print(' ******* ')

    print('*********')


def base():

    print('   |||   ')

    print('   |||   ')


tree()  # เรียก main function
```


## 4. ตัวอย่างโปรแกรม Top-Down: ระบบนักศึกษา


### 4.1 ออกแบบก่อนเขียนโค้ด

โปรแกรมจัดการข้อมูลนักศึกษา แบ่งเป็นส่วนย่อย:

add_student(students, name, scores) — เพิ่มนักศึกษา

calculate_average(scores) — คำนวณค่าเฉลี่ย

get_grade(average) — คำนวณเกรด

display_report(students) — แสดงรายงาน

main() — ประกอบทุกส่วนเข้าด้วยกัน


### 4.2 โค้ดตัวอย่าง

```python
def add_student(students, name, scores):

    students.append({'name': name, 'scores': scores})


def calculate_average(scores):

    return sum(scores) / len(scores)


def get_grade(average):

    if average >= 80: return 'A'

    elif average >= 70: return 'B'

    elif average >= 60: return 'C'

    elif average >= 50: return 'D'

    else: return 'F'


def display_report(students):

    print('='*40)

    print(f'{'ชื่อ':15} {'เฉลี่ย':8} {'เกรด':5}')

    print('='*40)

    for s in students:

        avg = calculate_average(s['scores'])

        grade = get_grade(avg)

        print(f'{s["name"]:15} {avg:8.1f} {grade:5}')


def main():

    students = []

    add_student(students, 'Alice', [85, 90, 78])

    add_student(students, 'Bob', [72, 65, 80])

    display_report(students)


main()
```


## 5. การทำงานกับ List ขั้นสูง


### 5.1 List Comprehension

วิธีสร้าง List ใหม่จาก List เดิมในรูปแบบกระชับ

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


# แบบปกติ

squares = []

for n in numbers:

    squares.append(n**2)


# List Comprehension

squares = [n**2 for n in numbers]

evens = [n for n in numbers if n % 2 == 0]

print(squares)  # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

print(evens)    # [2, 4, 6, 8, 10]
```


### 5.2 Sorting

```python
students = [{'name':'Bob','avg':72},{'name':'Alice','avg':85}]


# เรียงตามค่าเฉลี่ย (น้อยไปมาก)

students.sort(key=lambda x: x['avg'])


# เรียงจากมากไปน้อย

students.sort(key=lambda x: x['avg'], reverse=True)
```


## 6. แบบฝึกหัดโมดูลที่ 5


### 6.1 แบบฝึกหัด

สร้าง Dictionary เก็บข้อมูลส่วนตัว แล้ววนแสดงผลทุก key-value

สร้างตาราง 3x3 ด้วย list of list แล้วคำนวณผลรวมแต่ละ row

ออกแบบ Top-Down โปรแกรมคำนวณเงินเดือน แบ่งเป็น function ย่อย

เขียน list comprehension สร้าง list ของเลขคี่ 1-20


### 6.2 สรุปโมดูลที่ 5

หัวข้อ

สาระสำคัญ

Dictionary

Key-Value store เข้าถึงด้วย key

List of List

ตาราง 2 มิติ table[row][col]

Top-Down Design

แบ่งปัญหาใหญ่ → function ย่อย

3 โครงสร้าง

Sequence, Selection, Iteration

List Comprehension

[expr for item in list if condition]