# ใบงาน: Lab 1: Getting Started Python

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

Getting Started Python


ข้อมูลทั่วไปของใบงาน

รายละเอียด

ข้อมูล

ชื่อใบงาน

ใบงานที่ 1: การติดตั้งและเขียนโปรแกรมเบื้องต้น

วิชา

EN-001-002 การโปรแกรมคอมพิวเตอร์

จุดประสงค์

ติดตั้งเครื่องมือและเขียนโปรแกรม Python เบื้องต้น

ข้อบังคับ

ต้องทำอย่างน้อยข้อ 1-5

เวลาที่ใช้

2-3 ชั่วโมง


วัตถุประสงค์การเรียนรู้

ติดตั้ง Python และเครื่องมือที่จำเป็นได้

เขียนโปรแกรม Python เบื้องต้นได้

ใช้งาน IDLE, VS Code, Jupyter Notebook และ Google Colab ได้

เข้าใจคำสั่ง print() และการคำนวณพื้นฐาน


ความรู้ที่ต้องใช้ก่อนทำใบงาน


## 1. Python คืออะไร

Python เป็นภาษาโปรแกรมระดับสูง อ่านง่าย เขียนง่าย ใช้งานได้หลากหลาย ตั้งแต่เว็บไซต์ ไปจนถึง AI และ IoT


## 2. คำสั่ง print() พื้นฐาน

```python
print('Hello, World!')

print(42)

print(3 + 5)
```


## 3. การคำนวณใน Python

เครื่องหมาย

ความหมาย

ตัวอย่าง

ผลลัพธ์

*

คูณ

7 * 24

168

**

ยกกำลัง

2 ** 8

256

+

-

*

/

//

หารเอาเต็ม

10 // 3

3

%

เศษจากหาร

10 % 3

1


คำแนะนำในการทำใบงาน

วิธีการส่งงาน

สร้างโฟลเดอร์ชื่อ lab01 ใน workspace

แต่ละข้อให้บันทึกเป็นไฟล์แยก เช่น lab01_01.py, lab01_02.py

สั่งรันและทดสอบโปรแกรมก่อนส่ง


### ข้อที่ 1: ติดตั้ง Python และ IDLE

โจทย์

จงติดตั้งโปรแกรม Python และเปิดใช้ IDLE แสดงผลดังต่อไปนี้:

Hello IDLE

```python
>>> 2 + 2
```

4


ขั้นตอนการดำเนินการ

ไปที่ https://www.python.org/downloads/ และดาวน์โหลด Python เวอร์ชันล่าสุด

ระหว่างติดตั้ง ให้ติ๊กช่อง 'Add Python to PATH' ก่อนกดติดตั้ง

เปิด Command Prompt และทดสอบด้วยคำสั่ง: python --version

เปิด IDLE จาก Start Menu → Python → IDLE

ใน IDLE พิมพ์: print('Hello IDLE') แล้วกด Enter


ผลลัพธ์ที่คาดหวัง

Python 3.x.x (main, ...) [MSC v.xxxx 64 bit ...]

```python
>>> print('Hello IDLE')
```

Hello IDLE


เคล็ดลับ

⚠ ข้อควรระวัง

ถ้าลืมติ๊ก 'Add to PATH' ระหว่างติดตั้ง ต้องถอนติดตั้งและติดตั้งใหม่ หรือเพิ่ม PATH ด้วยตนเอง


### ข้อที่ 2: คำนวณนาทีในหนึ่งปี

โจทย์

จงเขียนโปรแกรมเพื่อคำนวณจำนวนนาทีในหนึ่งปี (365 วัน)


แนวคิด

1 ปี = 365 วัน = 365 × 24 ชั่วโมง = 365 × 24 × 60 นาที


โค้ดตัวอย่าง (lab01_02.py)

```python
# ข้อ 2: คำนวณนาทีในหนึ่งปี

days_per_year = 365

hours_per_day = 24

minutes_per_hour = 60


total_minutes = days_per_year * hours_per_day * minutes_per_hour

print('จำนวนนาทีในหนึ่งปี =', total_minutes)
```


ผลลัพธ์ที่คาดหวัง

จำนวนนาทีในหนึ่งปี = 525600


ต่อยอด: คำนวณนาทีในหนึ่งสัปดาห์

```python
minutes_per_week = 7 * 24 * 60

print('นาทีใน 1 สัปดาห์ =', minutes_per_week)  # 10080
```


### ข้อที่ 3: โปรแกรมแนะนำตัว

โจทย์

จงเขียนโปรแกรมแนะนำตัวโดยแสดงชื่อ วันเกิด และสีที่ชอบ


โค้ดตัวอย่าง (lab01_03.py)

```python
# ข้อ 3: โปรแกรมแนะนำตัว

print('My name is [ชื่อของคุณ].')

print('I was born [วันเดือนปีเกิด].')

print('My favorite color is [สีที่ชอบ].')
```


ผลลัพธ์ที่คาดหวัง

My name is Sarayut Gonwirat.

I was born November 9, 1986.

My favorite color is blue.


### ข้อที่ 4: แสดงรูปแบบข้อความ

โจทย์

จงเขียนโปรแกรมแสดงข้อความในรูปแบบต่างๆ เช่น กรอบ ลวดลาย หรือตาราง


ตัวอย่างผลลัพธ์แบบที่ 1 (กรอบข้อความ)

****************************

*   Hello, Computer Lab!   *

****************************


โค้ดตัวอย่าง (lab01_04.py)

```python
print('*' * 28)

print('*   Hello, Computer Lab!   *')

print('*' * 28)
```


ตัวอย่างผลลัพธ์แบบที่ 2 (รูปดาว)

```python
    *
```

***

*****

*******

*********


โค้ดตัวอย่าง (รูปสามเหลี่ยม)

```python
print('    *')

print('   ***')

print('  *****')

print(' *******')

print('*********')
```


### ข้อที่ 5: ติดตั้ง Visual Studio Code

โจทย์

จงติดตั้ง Visual Studio Code และรันโค้ดจากข้อ 4


ขั้นตอนการติดตั้ง VS Code

ไปที่ https://code.visualstudio.com/download

ดาวน์โหลด VS Code ตาม OS ของคุณ

ติดตั้งตามขั้นตอนปกติ

เปิด VS Code แล้วไปที่ Extensions (Ctrl+Shift+X)

ค้นหา 'Python' โดย Microsoft แล้วกด Install

เปิด Folder สำหรับทำงาน (File → Open Folder)

สร้างไฟล์ lab01_04.py แล้วพิมพ์โค้ดจากข้อ 4

รันโปรแกรมด้วย Ctrl+F5 หรือคลิกปุ่ม Run


การเลือก Python Interpreter

ครั้งแรกที่รันโปรแกรม VS Code จะถามให้เลือก Interpreter ให้เลือก Python 3.x.x ที่ติดตั้งไว้


### ข้อที่ 6: ใช้ Google Colab

โจทย์

จงใช้ Google Colab รันโค้ดจากข้อ 4 ให้ได้ผลลัพธ์


ขั้นตอน

เปิด https://colab.research.google.com/

เข้าสู่ระบบด้วย Google Account

สร้าง Notebook ใหม่ (File → New Notebook)

คลิก Cell แรก และพิมพ์โค้ดจากข้อ 4

กด Shift+Enter เพื่อรัน

บันทึก Notebook (Ctrl+S)


### ข้อที่ 7: ติดตั้ง Jupyter Notebook

โจทย์

จงติดตั้ง Jupyter Notebook และรันโค้ดจากข้อ 4


ขั้นตอนการติดตั้ง

```python
# รันใน Command Prompt:

pip install notebook


# หรือรันผ่าน VS Code Terminal:

pip install jupyter
```


การเปิด Jupyter Notebook

```python
# รันคำสั่ง:
```

jupyter notebook

เบราว์เซอร์จะเปิดที่ http://localhost:8888/ โดยอัตโนมัติ


ข้อผิดพลาดที่พบบ่อย

ข้อผิดพลาด

สาเหตุ

วิธีแก้ไข

python ไม่ถูกจำ

ลืมติ๊ก Add to PATH

ติดตั้งใหม่หรือเพิ่ม PATH

SyntaxError

เครื่องหมายขาด

ตรวจดูวงเล็บ เครื่องหมายคำพูด

IndentationError

เว้นวรรคไม่ถูก

ใช้ 4 spaces หรือ Tab สม่ำเสมอ

ModuleNotFoundError

ยังไม่ได้ติดตั้ง

```python
pip install ชื่อ module
```


สรุปใบงานที่ 1

ข้อ

งาน

เครื่องมือ

สิ่งที่ส่ง

1

ติดตั้ง Python + IDLE

IDLE

Screenshot ผลลัพธ์

2

คำนวณนาทีใน 1 ปี

IDLE/Python

lab01_02.py

3

โปรแกรมแนะนำตัว

.py file

lab01_03.py

4

แสดงรูปแบบข้อความ

.py file

lab01_04.py

5

VS Code

VS Code

Screenshot + lab01_04.py

6

Google Colab

Google Colab

Screenshot

7

Jupyter Notebook

Jupyter

Screenshot