# บทที่: Class and Objects (OOP)

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. Object-Oriented Programming (OOP) คืออะไร?

OOP (Object-Oriented Programming) หรือการเขียนโปรแกรมเชิงวัตถุ คือแนวทางการเขียนโปรแกรมที่จัดระเบียบโค้ดในรูปแบบ "วัตถุ" (Objects) ที่มีทั้งข้อมูล (Attributes) และพฤติกรรม (Methods) รวมกัน


### 1.1 แนวคิดหลัก OOP

แนวคิด

ความหมาย

ตัวอย่าง

Class

แม่แบบ / Blueprint

แบบบ้าน, แบบพิมพ์คุกกี้

Object (Instance)

สิ่งที่สร้างจาก class

บ้านหลังจริง, คุกกี้ชิ้นจริง

Attribute

ข้อมูลของ object

สี, ขนาด, น้ำหนัก

Method

พฤติกรรมของ object

วิ่ง, กิน, พูด

Encapsulation

รวม data + method ไว้ด้วยกัน

```python
class Ball มี color และ kick()
```

Inheritance

สืบทอดคุณสมบัติ

Dog สืบทอดจาก Animal

Polymorphism

method เดียวทำงานต่างกัน

```python
speak() ของ Dog vs Cat
```


## 2. การสร้าง Class พื้นฐาน


### 2.1 โครงสร้าง Class

```python
class ClassName:

    def method_name(self, param1, param2):

        self.attribute = value

        return result
```


self คือ parameter พิเศษที่อ้างถึงตัว object เอง ต้องมีเป็น parameter แรกของ method ทุกตัว


### 2.2 ตัวอย่าง: Class Ball

```python
class Ball:

    def display(self):

        print(f'Color:{self.color}, Size:{self.size}')


    def kick(self):

        print('Ball move forward!')


# สร้าง object

myBall = Ball()

myBall.color = 'red'

myBall.size = 'small'


myBall.display()  # Color:red, Size:small

myBall.kick()     # Ball move forward!
```


## 3. Constructor __init__

__init__ เป็น Special Method (Dunder Method) ที่ถูกเรียกอัตโนมัติทุกครั้งที่สร้าง object ใหม่ ใช้สำหรับกำหนดค่าเริ่มต้นของ object


### 3.1 ตัวอย่าง: Class Person

```python
class Person:

    def __init__(self, name, age, email):

        self.name = name

        self.age = age

        self.email = email


    def display(self):

        print(f'Name: {self.name}')

        print(f'Age:  {self.age}')

        print(f'Email: {self.email}')


# สร้าง object พร้อมส่งค่า

p1 = Person('Sarayut', 37, 's@ksu.ac.th')

p2 = Person('Alice', 20, 'alice@gmail.com')


p1.display()

p2.display()
```


## 4. Special Methods (__str__, __repr__)


### 4.1 __str__ — print(object)

__str__ กำหนดการแสดงผลเมื่อใช้ print() กับ object

```python
class Person:

    def __init__(self, name, age):

        self.name = name

        self.age = age


    def __str__(self):

        return f'Person({self.name}, {self.age})'


p = Person('Alice', 20)

print(p)  # Person(Alice, 20)
```


## 5. Inheritance (การสืบทอด)

Inheritance คือการที่ class หนึ่ง (Child/Subclass) สืบทอดคุณสมบัติและ method ของอีก class หนึ่ง (Parent/Superclass) ทำให้ไม่ต้องเขียนโค้ดซ้ำ


### 5.1 ตัวอย่าง: Animal Hierarchy

```python
class Animal:

    def __init__(self, name):

        self.name = name


    def speak(self):

        print(f'{self.name} makes a sound')


    def eat(self):

        print(f'{self.name} is eating')


# Dog สืบทอดจาก Animal

class Dog(Animal):

    def speak(self):  # Override method

        print(f'{self.name} says Woof!')


    def fetch(self):  # New method

        print(f'{self.name} fetches the ball!')


class Cat(Animal):

    def speak(self):

        print(f'{self.name} says Meow!')


dog = Dog('Rex')

cat = Cat('Whiskers')


dog.speak()   # Rex says Woof!

dog.eat()     # Rex is eating  (สืบทอดจาก Animal)

dog.fetch()   # Rex fetches the ball!

cat.speak()   # Whiskers says Meow!
```


## 6. Polymorphism

Polymorphism หมายถึงความสามารถของ method เดียวกันในการทำงานต่างกันขึ้นอยู่กับชนิดของ object ทำให้โค้ดยืดหยุ่นและนำกลับมาใช้ใหม่ได้

```python
animals = [Dog('Rex'), Cat('Whiskers'), Dog('Buddy')]


for animal in animals:

    animal.speak()  # แต่ละตัวพูดต่างกัน

# Rex says Woof!

# Whiskers says Meow!

# Buddy says Woof!
```


## 7. Dictionary และ JSON

Dictionary และ JSON มีโครงสร้างคล้ายกัน JSON ใช้สำหรับส่งข้อมูลระหว่างโปรแกรมและ API


### 7.1 แปลง Dictionary เป็น JSON

```python
import json


person = {'name': 'Alice', 'age': 25}


# แปลงเป็น JSON string

json_str = json.dumps(person)

print(json_str)  # {"name": "Alice", "age": 25}


# แปลง JSON string กลับเป็น dict

data = json.loads(json_str)

print(data['name'])  # Alice
```


### 7.2 อ่าน/เขียน JSON File

```python
# เขียน JSON ไฟล์

with open('data.json', 'w') as f:

    json.dump(person, f, indent=2)


# อ่าน JSON ไฟล์

with open('data.json', 'r') as f:

    data = json.load(f)
```


## 8. ตัวอย่างโปรแกรม OOP ขั้นสูง


### 8.1 ระบบธนาคาร

```python
class BankAccount:

    def __init__(self, owner, balance=0):

        self.owner = owner

        self.__balance = balance  # Private attribute


    def deposit(self, amount):

        if amount > 0:

            self.__balance += amount

            print(f'ฝาก {amount} บาท')


    def withdraw(self, amount):

        if amount > self.__balance:

            print('ยอดไม่เพียงพอ')

        else:

            self.__balance -= amount

            print(f'ถอน {amount} บาท')


    def get_balance(self):

        return self.__balance


    def __str__(self):

        return f'{self.owner}: {self.__balance:,.0f} บาท'


acc = BankAccount('Alice', 10000)

acc.deposit(5000)

acc.withdraw(3000)

print(acc)  # Alice: 12,000 บาท
```


## 9. แบบฝึกหัดโมดูลที่ 8

สร้าง class Ball ที่มี attribute color, size และ method display(), bounce()

สร้าง class Person ที่มี __init__, __str__ และ method greet()

สร้าง class Student ที่สืบทอดจาก Person และเพิ่ม attribute score

สร้างระบบห้องสมุดด้วย class Book และ Library


### 9.2 สรุปโมดูลที่ 8

หัวข้อ

สาระสำคัญ

Class

แม่แบบของ object มี attribute และ method

__init__

Constructor ถูกเรียกตอนสร้าง object

self

อ้างถึง object ตัวเอง parameter แรกทุก method

__str__

กำหนดการแสดงผลด้วย print()

Inheritance

Child class สืบทอดจาก Parent class

Polymorphism

method เดียวทำงานต่างกันตาม object

JSON

รูปแบบข้อมูลแลกเปลี่ยนระหว่างโปรแกรม