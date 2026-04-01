# บทที่: Variable, Type, Memory & Basic Math

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. ตัวแปร (Variables) คืออะไร?

ตัวแปร (Variable) คือชื่อที่ใช้อ้างถึงพื้นที่หน่วยความจำ (Memory) ที่เก็บข้อมูลไว้ เปรียบได้กับกล่องที่มีป้ายชื่อ — ป้ายชื่อคือชื่อตัวแปร และสิ่งของในกล่องคือค่าของตัวแปร

### 1.1 การกำหนดค่าตัวแปร (Assignment)

ใช้เครื่องหมาย = ในการกำหนดค่า (ไม่ใช่การเปรียบเทียบเท่ากับ!)
```python
teacher_name = 'Mr. Sarayut'  # ตัวแปรชนิด string
age = 37                       # ตัวแปรชนิด int
gpa = 3.75                     # ตัวแปรชนิด float
is_teacher = True              # ตัวแปรชนิด bool
```


### 1.2 กฎการตั้งชื่อตัวแปร


| กฎ | ถูกต้อง | ผิด |
| --- | --- | --- |
| เริ่มต้นด้วยตัวอักษรหรือ _ | my_var, _count | 1var, 9num |
| ใช้ a-z, A-Z, 0-9, _ | my_name, x1 | my-name, my name |
| ตัวพิมพ์ใหญ่-เล็กต่างกัน | name ≠ Name ≠ NAME | (ระวังเสมอ) |
| ห้ามใช้ keywords ของ Python | my_if (ใช้ได้) | if, for, while, class |


### 1.3 Best Practice การตั้งชื่อตัวแปร


- snake_case: ใช้ _ คั่นคำ เช่น student_name, total_score
- ชื่อมีความหมาย: student_age ดีกว่า x หรือ a
- UPPER_CASE สำหรับค่าคงที่ (Constants): TAX_RATE = 0.07
- CamelCase สำหรับชื่อ Class: StudentInfo, BankAccount


## 2. ชนิดของข้อมูล (Data Types)

Python มีชนิดข้อมูลพื้นฐาน 4 ประเภทหลัก และสามารถตรวจสอบชนิดข้อมูลด้วย type()

| ชนิด | คำอธิบาย | ตัวอย่าง | `type()` |
| --- | --- | --- | --- |
| int | จำนวนเต็ม (ไม่มีทศนิยม) | 5, -10, 0 | <class 'int'> |
| float | ทศนิยม (มีจุดทศนิยม) | 5.5, 3.14, -2.0 | <class 'float'> |
| str | ข้อความ (ใส่ใน '' หรือ "") | 'hello', "world" | <class 'str'> |
| bool | ค่าความจริง | True, False | <class 'bool'> |


### 2.1 การตรวจสอบชนิดข้อมูล

```python
print(type(5))       # <class 'int'>
print(type(5.0))     # <class 'float'>
print(type('5'))     # <class 'str'>
print(type(True))    # <class 'bool'>
```


### 2.2 String (ข้อความ)

String คือลำดับของอักขระ (Sequence of Characters) ที่อยู่ในเครื่องหมาย single quotes '' หรือ double quotes ""
```python
name = 'Sarayut'
sentence = "I love Python"
```

multi = '''สามารถ
เขียนหลายบรรทัดได้'''

#### String Methods ที่ใช้บ่อย


| Method | ความหมาย | ตัวอย่าง | ผลลัพธ์ |
| --- | --- | --- | --- |
| .upper() | แปลงเป็นตัวพิมพ์ใหญ่ | 'hello'.upper() | 'HELLO' |
| .lower() | แปลงเป็นตัวพิมพ์เล็ก | 'WORLD'.lower() | 'world' |
| .title() | อักษรแรกแต่ละคำเป็นพิมพ์ใหญ่ | 'hello world'.title() | 'Hello World' |
| .strip() | ลบช่องว่างหัวท้าย | '  hi  '.strip() | 'hi' |
| .replace(a,b) | แทนที่ a ด้วย b | 'cat'.replace('c','b') | 'bat' |
| `len()` | ความยาว string | `len('hello')` | 5 |


### 2.3 String Formatting

การจัดรูปแบบ String มี 3 วิธีหลัก:

#### วิธีที่ 1: f-string (แนะนำ)

```python
name = 'Alice'
age = 20
print(f'ชื่อ: {name}, อายุ: {age}')
# ผลลัพธ์: ชื่อ: Alice, อายุ: 20
# การจัดรูปแบบตัวเลขใน f-string
pi = 3.14159
print(f'pi = {pi:.2f}')  # แสดง 2 ตำแหน่งทศนิยม
# ผลลัพธ์: pi = 3.14
```


#### วิธีที่ 2: .format()

```python
print('ชื่อ: {}, อายุ: {}'.format('Alice', 20))
```


#### วิธีที่ 3: % operator (เก่า)

```python
print('ชื่อ: %s, อายุ: %d' % ('Alice', 20))
```


## 3. การแปลงชนิดข้อมูล (Type Conversion)

บางครั้งต้องแปลงชนิดข้อมูลจากชนิดหนึ่งเป็นอีกชนิดหนึ่ง Python มีฟังก์ชัน Built-in สำหรับการแปลงชนิดข้อมูล

| ฟังก์ชัน | แปลงเป็น | ตัวอย่าง | ผลลัพธ์ |
| --- | --- | --- | --- |
| `int()` | จำนวนเต็ม | `int('5'), int(3.9)` | 5, 3 (ตัดทศนิยม) |
| `float()` | ทศนิยม | `float('3.14'), float(5)` | 3.14, 5.0 |
| `str()` | ข้อความ | `str(100), str(3.14)` | '100', '3.14' |
| `bool()` | boolean | `bool(0), bool(1)` | False, True |

```python
# ตัวอย่างการใช้งาน
age_str = '25'           # ได้จาก input()
age_int = int(age_str)   # แปลงเป็น int
next_year = age_int + 1  # คำนวณได้แล้ว
print(f'ปีหน้าอายุ {next_year}')  # ปีหน้าอายุ 26
```

ข้อควรระวัง:

- int('abc') จะเกิด ValueError เพราะ 'abc' ไม่ใช่ตัวเลข
- int(3.9) ได้ 3 ไม่ใช่ 4 (ตัดทศนิยมทิ้ง ไม่ปัดขึ้น)
- int('5.5') จะเกิด ValueError ต้องใช้ float('5.5') ก่อน แล้ว int()


## 4. การรับข้อมูลจากผู้ใช้ (input())

ฟังก์ชัน input() ใช้สำหรับรับข้อมูลที่ผู้ใช้พิมพ์จากคีย์บอร์ด โดยข้อมูลที่ได้จะเป็นชนิด string เสมอ
name = input('กรุณาพิมพ์ชื่อ: ')
```python
print(f'สวัสดี {name}')
```


### 4.1 รับตัวเลขจาก input()

เนื่องจาก input() คืนค่าเป็น string เสมอ หากต้องการใช้เป็นตัวเลขต้องแปลงชนิดก่อน:
```python
age = int(input('อายุ: '))          # แปลงเป็น int
height = float(input('ส่วนสูง (cm): '))  # แปลงเป็น float
```


### 4.2 ตัวอย่างโปรแกรมรับข้อมูล

```python
# โปรแกรมแนะนำตัว
name = input('ชื่อของคุณ: ')
age = int(input('อายุ: '))
fav_color = input('สีที่ชอบ: ')
print(f'สวัสดี ฉันชื่อ {name} อายุ {age} ปี')
print(f'สีที่ฉันชอบคือ {fav_color}')
```


## 5. ตัวดำเนินการทางคณิตศาสตร์และการคำนวณ


### 5.1 ตัวดำเนินการพื้นฐาน


| ตัวดำเนินการ | ความหมาย | ตัวอย่าง | ผลลัพธ์ |
| --- | --- | --- | --- |
| + | บวก | 3 + 2 | 5 |
| - | ลบ | 10 - 4 | 6 |
| * | คูณ | 7 * 8 | 56 |
| / | หาร (ได้ทศนิยม) | 10 / 3 | 3.3333... |
| // | หารเอาจำนวนเต็ม | 10 // 3 | 3 |
| % | หารเอาเศษ (modulo) | 10 % 3 | 1 |
| ** | ยกกำลัง | 2 ** 10 | 1024 |


### 5.2 ตัวดำเนินการเพิ่มค่า (Augmented Assignment)


| ตัวดำเนินการ | ความหมาย | เทียบเท่ากับ |
| --- | --- | --- |
| `x += 5` | เพิ่มค่า | `x = x + 5` |
| `x -= 3` | ลดค่า | `x = x - 3` |
| `x *= 2` | คูณค่า | `x = x * 2` |
| `x /= 4` | หารค่า | `x = x / 4` |
| x **= 2 | ยกกำลังค่า | `x = x ** 2` |
| x //= 3 | หารเต็มค่า | `x = x // 3` |


### 5.3 ตัวอย่างโปรแกรมคำนวณ


#### แปลงอุณหภูมิ Celsius เป็น Fahrenheit

```python
celsius = float(input('อุณหภูมิ Celsius: '))
fahrenheit = (celsius * 9/5) + 32
print(f'{celsius}°C = {fahrenheit:.1f}°F')
```


#### คำนวณ BMI

```python
weight = float(input('น้ำหนัก (kg): '))
height = float(input('ส่วนสูง (m): '))
bmi = weight / (height ** 2)
print(f'BMI = {bmi:.2f}')
```


## 6. การใช้ตัวดำเนินการกับ String

String สามารถใช้กับตัวดำเนินการบางตัวได้:

### 6.1 การต่อ String (+)

```python
first = 'Hello'
second = ' World'
result = first + second
print(result)  # Hello World
```


### 6.2 การซ้ำ String (*)

```python
text = 'abc'
print(text * 3)  # abcabcabc
print('-' * 30)  # เส้นขีด 30 ตัว
```


### 6.3 การเข้าถึงอักขระใน String (Indexing)

```python
word = 'Python'
print(word[0])   # P (index แรก)
print(word[-1])  # n (index สุดท้าย)
print(word[1:4]) # yth (slicing)
```


## 7. แบบฝึกหัดโมดูลที่ 2


### 7.1 แบบฝึกหัดพื้นฐาน


1. เขียนโปรแกรมรับชื่อผู้ใช้แล้วแสดงผลในรูปแบบต่างๆ (upper, lower, title)
2. เขียนโปรแกรมรับคะแนน 3 วิชา คำนวณค่าเฉลี่ย แล้วแสดงผล
3. เขียนโปรแกรมแปลง Celsius เป็น Fahrenheit โดยรับค่าจากผู้ใช้
4. เขียนโปรแกรมคำนวณ BMI และแสดงผล
5. เขียนโปรแกรมรับข้อมูลส่วนตัว 5 ข้อมูล แล้วแสดงในรูปแบบสวยงาม


### 7.2 ตัวอย่างคำตอบ: คำนวณค่าเฉลี่ยคะแนน

```python
score1 = float(input('คะแนนวิชา 1: '))
score2 = float(input('คะแนนวิชา 2: '))
score3 = float(input('คะแนนวิชา 3: '))
average = (score1 + score2 + score3) / 3
print(f'ค่าเฉลี่ย: {average:.2f}')
```


### 7.3 คำถามทบทวน


- ตัวแปรในภาษา Python กำหนดชนิดข้อมูลอย่างไร ต่างจาก C/Java อย่างไร?
- ทำไม input() ถึงคืนค่าเป็น string เสมอ? และจะแก้ไขปัญหานี้อย่างไร?
- f-string คืออะไร? ให้ยกตัวอย่างการใช้งาน
- ความแตกต่างระหว่าง / และ // ใน Python คืออะไร?
- int('3.14') ทำงานได้หรือไม่? ถ้าไม่ได้จะทำอย่างไร?


## 8. สรุปโมดูลที่ 2


| หัวข้อ | สาระสำคัญ |
| --- | --- |
| Variable | ชื่อที่อ้างถึงพื้นที่หน่วยความจำ ใช้ = ในการกำหนดค่า |
| Data Types | int, float, str, bool — ตรวจสอบด้วย type() |
| String | ใช้ '' หรือ "" มี methods มากมาย เช่น .upper(), .strip() |
| f-string | f'{variable}' สำหรับแทรกค่าตัวแปรใน string |
| Type Conversion | `int(), float(), str(), bool() สำหรับแปลงชนิด` |
| `input()` | รับข้อมูลจากผู้ใช้ คืนค่าเป็น string เสมอ |
| Arithmetic | + - * / // % ** ตามลำดับ PEMDAS |