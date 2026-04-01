# บทที่: Functions

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. ฟังก์ชัน (Functions) คืออะไร?

ฟังก์ชัน (Function) คือกลุ่มของโค้ดที่รวมกันเป็นหน่วยงานเดียว มีชื่อเรียก สามารถเรียกใช้ซ้ำได้หลายครั้ง เปรียบได้กับสูตรทางคณิตศาสตร์ f(x) = 3x + 5 ที่สามารถคำนวณได้ทุกครั้งที่ต้องการโดยไม่ต้องเขียนสูตรซ้ำ

### 1.1 ทำไมต้องใช้ฟังก์ชัน?


| เหตุผล | คำอธิบาย |
| --- | --- |
| Reusability | เขียนครั้งเดียว เรียกใช้ได้หลายครั้ง |
| Readability | โค้ดอ่านง่าย เข้าใจง่าย มีโครงสร้างชัดเจน |
| Maintainability | แก้ไขที่เดียว ผลกระทบทั่วทั้งโปรแกรม |
| Testing | ทดสอบแต่ละฟังก์ชันแยกกันได้ |
| Teamwork | แบ่งงานเขียนแต่ละฟังก์ชันให้คนละคน |


### 1.2 โครงสร้างฟังก์ชัน

```python
def function_name(parameter1, parameter2):
    # body of function
    # indentation 4 spaces
    return value  # optional
```


- def — keyword บอกว่ากำลังนิยามฟังก์ชัน
- function_name — ชื่อฟังก์ชัน ตั้งตามกฎเดียวกับตัวแปร
- parameters — ค่าที่รับเข้ามา (อาจไม่มีก็ได้)
- return — ส่งค่าผลลัพธ์กลับ (อาจไม่มีก็ได้)


## 2. การสร้างและเรียกใช้ฟังก์ชัน


### 2.1 ฟังก์ชันที่ไม่มี Parameter และไม่มี Return

```python
def greet():
    print('Hello, World!')
    print('ยินดีต้อนรับ')
# เรียกใช้
greet()  # Hello, World!
greet()  # เรียกซ้ำได้
```


### 2.2 ฟังก์ชันที่มี Parameter

```python
def greet_user(name):
    print(f'Hello, {name}!')
greet_user('Alice')  # Hello, Alice!
greet_user('Bob')    # Hello, Bob!
```


### 2.3 ฟังก์ชันที่มีหลาย Parameter

```python
def introduce(name, age, color):
    print(f'ชื่อ {name} อายุ {age} สีที่ชอบ {color}')
introduce('Alice', 20, 'blue')
introduce(name='Bob', age=25, color='red')  # Keyword args
```


### 2.4 Default Parameter Values

```python
def power(base, exponent=2):  # exponent มีค่า default = 2
    return base ** exponent
print(power(5))      # 25 (5^2)
print(power(5, 3))   # 125 (5^3)
```


## 3. การส่งค่ากลับ (Return Values)


### 3.1 return ค่าเดียว

```python
def celsius_to_fahrenheit(c):
    return (c * 9/5) + 32
f = celsius_to_fahrenheit(100)
print(f)  # 212.0
```


### 3.2 return หลายค่า

Python สามารถ return หลายค่าได้พร้อมกัน โดยค่าจะถูกบรรจุใน tuple
```python
def min_max(numbers):
    return min(numbers), max(numbers)
```

low, high = min_max([3, 1, 4, 1, 5, 9, 2, 6])
```python
print(f'ต่ำสุด: {low}, สูงสุด: {high}')  # ต่ำสุด: 1, สูงสุด: 9
```


### 3.3 ฟังก์ชันที่ไม่มี return

ฟังก์ชันที่ไม่มี return statement จะคืนค่า None โดยอัตโนมัติ
```python
def display(text):
    print(text)
result = display('Hello')
print(result)  # None
```


## 4. ตัวแปร Local และ Global

ขอบเขตการใช้งานตัวแปร (Scope) ใน Python มี 2 ระดับหลัก:

| ประเภท | ขอบเขต (Scope) | ลักษณะ |  |
| --- | --- | --- | --- |
| Local Variable | ภายในฟังก์ชันเท่านั้น | สร้างใหม่ทุกครั้งที่เรียกฟังก์ชัน |  |
| Global Variable | ทั้งโปรแกรม | ประกาศนอกฟังก์ชันทุกฟังก์ชัน |  |

```python
total = 0  # Global variable
def add_to_total(amount):
    global total  # ต้องระบุ global จึงจะแก้ไขได้
    total += amount
add_to_total(100)
add_to_total(50)
print(total)  # 150
```

Best Practice: หลีกเลี่ยงการใช้ global variable ให้มากที่สุด ให้ส่งค่าผ่าน parameter และรับค่ากลับผ่าน return แทน

## 5. *args และ **kwargs


### 5.1 *args — รับหลายค่าเป็น tuple

```python
def calculate_sum(*numbers):
    total = 0
    for n in numbers:
        total += n
    return total
print(calculate_sum(1, 2, 3))        # 6
print(calculate_sum(1, 2, 3, 4, 5))  # 15
```


### 5.2 **kwargs — รับหลายค่าเป็น dictionary

```python
def display_info(**info):
    for key, value in info.items():
        print(f'{key}: {value}')
display_info(name='Alice', age=20, city='Bangkok')
# name: Alice
# age: 20
# city: Bangkok
```


## 6. Call Stack และ Recursion


### 6.1 Call Stack คืออะไร?

Call Stack คือกลไกที่ Python ใช้จัดการการเรียกฟังก์ชัน ทำงานแบบ LIFO (Last In First Out) เหมือนกองจาน
```python
def block():
    print('เริ่ม block')
    line()
    print('จบ block')
def line():
    print('## แสดงเส้น ##')
block()
# Call Stack: main → block → line → (ออกจาก line) → (ออกจาก block)
```


### 6.2 Recursive Function (ฟังก์ชันเรียกตัวเอง)

```python
def factorial(n):
    if n <= 1:          # Base case
        return 1
    return n * factorial(n-1)  # Recursive case
print(factorial(5))  # 120 (5*4*3*2*1)
```


## 7. ฟังก์ชัน Built-in ที่ใช้บ่อย


| ฟังก์ชัน | ความหมาย | ตัวอย่าง |
| --- | --- | --- |
| `len()` | ความยาว | `len('hello') = 5` |
| `max()` | ค่าสูงสุด | `max(3,1,4) = 4` |
| `min()` | ค่าต่ำสุด | `min(3,1,4) = 1` |
| `sum()` | ผลรวม | `sum([1,2,3]) = 6` |
| `abs()` | ค่าสัมบูรณ์ | `abs(-5) = 5` |
| `round()` | ปัดเศษ | `round(3.567, 2) = 3.57` |
| `sorted()` | เรียงลำดับ | `sorted([3,1,2]) = [1,2,3]` |
| `range()` | ช่วงตัวเลข | `range(1,6) = [1,2,3,4,5]` |


## 8. ตัวอย่างโปรแกรมประยุกต์


### 8.1 ฟังก์ชันคำนวณเกรด

```python
def average(scores):
    return sum(scores) / len(scores)
def grade(avg):
    if avg >= 80: return 'A'
    elif avg >= 70: return 'B'
    elif avg >= 60: return 'C'
    elif avg >= 50: return 'D'
    else: return 'F'
scores = [85, 72, 90, 68]
avg = average(scores)
g = grade(avg)
print(f'ค่าเฉลี่ย: {avg:.1f} เกรด: {g}')
```


### 8.2 โปรแกรม ATM จำลอง

```python
balance = 10000  # ยอดเงินเริ่มต้น
def deposit(amount):
    global balance
    balance += amount
    print(f'ฝากเงิน {amount} บาท ยอดคงเหลือ {balance} บาท')
def withdraw(amount):
    global balance
    if amount > balance:
        print('ยอดเงินไม่เพียงพอ')
    else:
        balance -= amount
        print(f'ถอนเงิน {amount} บาท ยอดคงเหลือ {balance} บาท')
deposit(5000)   # ฝาก 5000
withdraw(3000)  # ถอน 3000
withdraw(15000) # ยอดเงินไม่เพียงพอ
```


## 9. แบบฝึกหัดโมดูลที่ 4


### 9.1 แบบฝึกหัด


1. เขียนฟังก์ชัน greet(name) ที่รับชื่อและแสดงข้อความทักทาย
2. เขียนฟังก์ชัน average(x, y, z) ที่คืนค่าเฉลี่ยของ 3 จำนวน
3. เขียนฟังก์ชัน grade(score) ที่คืนเกรด A-F
4. เขียนฟังก์ชัน is_even(n) ที่คืน True ถ้า n เป็นเลขคู่
5. เขียนฟังก์ชัน celsius_to_fahrenheit(c) แปลงอุณหภูมิ


### 9.2 คำถามทบทวน


- ความแตกต่างระหว่าง parameter และ argument คืออะไร?
- ทำไมต้องใช้คำสั่ง global ก่อนแก้ไข global variable ใน function?
- ฟังก์ชันที่ไม่มี return statement จะคืนค่าอะไร?
- *args และ **kwargs แตกต่างกันอย่างไร?


## 10. สรุปโมดูลที่ 4


| หัวข้อ | สาระสำคัญ |
| --- | --- |
| Function | `def name(params): body; return value` |
| Parameters | ค่าที่รับเข้า มีได้หลายตัว มี default ได้ |
| Return | ส่งค่ากลับ ไม่มี = คืน None |
| Local/Global | ตัวแปรใน function ใช้ได้แค่ใน function |
| *args | รับหลายค่าเป็น tuple |
| **kwargs | รับหลายค่าเป็น dictionary |
| Call Stack | LIFO stack จัดการการเรียก function ซ้อน |
| Built-in | len, max, min, sum, abs, round, sorted |