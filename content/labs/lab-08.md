# ใบงาน: Lab 8: Class & Objects

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## ข้อมูลทั่วไปของใบงาน


| รายละเอียด | ข้อมูล |
| --- | --- |
| ชื่อใบงาน | ใบงานที่ 8: คลาสและวัตถุ (Class and Objects) |
| วิชา | EN-001-002 การโปรแกรมคอมพิวเตอร์ |
| จุดประสงค์ | สร้างและใช้งาน Class ได้ |
| ข้อบังคับ | ต้องทำข้อ 1-7 |
| เวลาที่ใช้ | 3-4 ชั่วโมง |


### วัตถุประสงค์


- สร้าง class พร้อม attribute และ method ได้
- ใช้ __init__ Constructor ได้
- ใช้ __str__ สำหรับการแสดงผลได้
- สร้าง Inheritance (การสืบทอด) ได้


## ข้อที่ 1: คำถามทฤษฎี


### 1a. Class vs Object


| Class | Object (Instance) |
| --- | --- |
| แม่แบบ / Blueprint | สิ่งที่สร้างจาก class |
| แบบบ้าน | บ้านหลังจริง |
| นิยาม Attribute | มีค่า Attribute จริง |
| นิยาม Method | เรียกใช้ Method ได้ |


### 1b. Attribute คืออะไร

Attribute คือตัวแปรที่เป็นของ object เก็บข้อมูลของ object นั้น เช่น self.name, self.age

### 1c. Method คืออะไร

Method คือฟังก์ชันที่อยู่ใน class กำหนดพฤติกรรมของ object เช่น def display(self):

### 1d. ตัวอย่างสร้าง object Ball

```python
myBall = Ball()
myBall.color = 'red'
myBall.size = 10
```


### 1e. เรียก method bark() ของ dog

```python
dog = Dog()
dog.bark()
```


## ข้อที่ 2: Class Person พื้นฐาน


### โจทย์

จงสร้าง class Person ที่มี name, age, email และ method display()

### โค้ดตัวอย่าง (lab08_02.py)

```python
class Person:
    def display(self):
        print(f'Name: {self.name}')
        print(f'Age: {self.age}')
        print(f'Email: {self.email}')
# สร้าง object
person = Person()
person.name = 'Sarayut Gonwirat'
person.age = 30
person.email = 'sarayut.go@ksu.ac.th'
person.display()
```


### ผลลัพธ์

```
Name: Sarayut Gonwirat
Age: 30
Email: sarayut.go@ksu.ac.th
```


## ข้อที่ 3: Constructor __init__


### โจทย์

จงเพิ่ม __init__ ใน Person เพื่อรับค่าตอนสร้าง object

### โค้ดตัวอย่าง (lab08_03.py)

```python
class Person:
    def __init__(self, name, age, email):
        self.name = name
        self.age = age
        self.email = email
    def display(self):
        print(f'Name: {self.name}')
        print(f'Age: {self.age}')
        print(f'Email: {self.email}')
# สร้าง 2 person
person1 = Person('Sarayut Gonwirat', 40, 'sarayut.go@ksu.ac.th')
person2 = Person('Mr. A', 20, 'babankbro@gmail.com')
person1.display()
print()
person2.display()
```


## ข้อที่ 4: __str__ Method


### โจทย์

จงเพิ่ม __str__ method ให้ print(person) แสดงข้อมูลสวยงาม

### โค้ดตัวอย่าง (lab08_04.py)

```python
class Person:
    def __init__(self, name, age, email):
        self.name = name
        self.age = age
        self.email = email
    def display(self):
        print(f'Name: {self.name}')
        print(f'Age: {self.age}')
        print(f'Email: {self.email}')
    def __str__(self):
        return (f'Name: {self.name}\n'
                f'Age: {self.age}\n'
                f'Email: {self.email}')
person1 = Person('Sarayut', 40, 's@ksu.ac.th')
print(person1)  # ใช้ __str__ อัตโนมัติ
```


## ข้อที่ 5: HotDog Class


### โจทย์

จงสร้าง class HotDog ที่มีวิธีปรุง cook() และเพิ่ม condiment

### โค้ดตัวอย่าง (lab08_05.py)

```python
class HotDog:
    def __init__(self):
        self.cooked_level = 0
        self.condiments = []
    def cook(self, time):
        self.cooked_level += time
    def addCodiment(self, condiment):
        self.condiments.append(condiment)
    def __str__(self):
        if self.cooked_level <= 3:
            cooked_str = 'Raw'
        elif self.cooked_level <= 7:
            cooked_str = 'Grilled'
        else:
            cooked_str = 'Burnt!'
        condiment_str = ', '.join(self.condiments) if self.condiments else 'None'
        return f'Hot dog: {cooked_str} | Condiments: {condiment_str}'
myDog = HotDog()
print(myDog)
print('Cooking 4 min...')
myDog.cook(4)
print(myDog)
myDog.addCodiment('ketchup')
myDog.addCodiment('mustard')
print(myDog)
```


## ข้อที่ 6: Inheritance


### โจทย์

จงสร้าง class Pet, Dog, Cat แสดง Inheritance

### pet.py

```python
class Pet:
    def __init__(self, name, breed, age):
        self.name = name
        self.breed = breed
        self.age = age
    def display_info(self):
        return f'{self.name} ({self.breed}) อายุ {self.age} ปี'
    def makeSound(self):
        return f'{self.name} makes a sound'
```


### dog.py

```python
from pet import Pet
class Dog(Pet):
    def makeSound(self):
        return f'{self.name} says: Woof!'
    def fetch(self):
        return f'{self.name} fetches the ball!'
```


### cat.py

```python
from pet import Pet
class Cat(Pet):
    def makeSound(self):
        return f'{self.name} says: Meow!'
    def purr(self):
        return f'{self.name} is purring...'
```


### main.py

```python
from dog import Dog
from cat import Cat
dog1 = Dog('Rex', 'Golden Retriever', 3)
print(dog1.display_info())
print(dog1.makeSound())
print(dog1.fetch())
cat1 = Cat('Whiskers', 'Siamese', 2)
print(cat1.display_info())
print(cat1.makeSound())
```


## ข้อผิดพลาดที่พบบ่อย


| ข้อผิดพลาด | สาเหตุ | วิธีแก้ไข |
| --- | --- | --- |
| AttributeError | ลืมกำหนด attribute | ตรวจสอบ __init__ |
| TypeError: takes 1 positional arg | ลืม self | ใส่ self เป็น parameter แรก |
| NameError: class not defined | สร้าง object ก่อน define class | define class ก่อน |
| ImportError | `import ผิด path` | ตรวจสอบชื่อไฟล์และ path |


## สรุปใบงานที่ 8


| ข้อ | งาน | ทักษะ |
| --- | --- | --- |
| 1 | ทฤษฎี OOP | Class, Object, Attribute, Method |
| 2 | Class พื้นฐาน | `def class, self` |
| 3 | Constructor | `__init__(self, ...)` |
| 4 | __str__ | `print(object)` |
| 5 | Class ซับซ้อน | HotDog, state management |
| 6 | Inheritance | `class Child(Parent):` |
| 7-10 | ขั้นสูง | Polymorphism, multiple files |