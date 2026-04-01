# ใบงาน: Lab 6: Data & CSV

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

Data Table and File CSV

การจัดการข้อมูลตารางและไฟล์ CSV


ข้อมูลทั่วไปของใบงาน

รายละเอียด

ข้อมูล

ชื่อใบงาน

ใบงานที่ 6: การจัดการข้อมูลและไฟล์ CSV

วิชา

EN-001-002 การโปรแกรมคอมพิวเตอร์

จุดประสงค์

ใช้ matplotlib, numpy, pandas ได้

ข้อบังคับ

ต้องทำข้อ 1-7

เวลาที่ใช้

3-4 ชั่วโมง


วัตถุประสงค์

สร้างและจัดการ 2D List ได้

ติดตั้งและใช้ matplotlib วาดกราฟได้

อ่านไฟล์ข้อความและ CSV ได้

ใช้ pandas วิเคราะห์ข้อมูลเบื้องต้นได้


### ข้อที่ 1: ตารางข้อมูล (Data Table)

โจทย์

จงเติมโค้ดเกี่ยวกับตารางข้อมูล (2D List) ให้ได้ผลลัพธ์


โค้ดตัวอย่าง (lab06_01.py)

```python
# สร้างตาราง

scores = [

    [85, 90, 78],

    [92, 88, 95],

    [70, 75, 80]

]


# a: แสดงทั้งตาราง

print(scores)


# b: ดูค่า row 0, col 1

print(scores[0][1])  # 90


# c: ดู row ที่ 2

print(scores[2])     # [70, 75, 80]


# d: แก้ไข scores[0][2] จาก 78 เป็น 0

scores[0][2] = 0

print(scores[0])     # [85, 90, 0]


# e: เพิ่ม row ใหม่

scores.append([88, 91, 86])

print(scores)
```


### ข้อที่ 2: ติดตั้ง Packages

โจทย์

จงติดตั้ง packages ที่จำเป็น


```python
pip install matplotlib

pip install numpy

pip install pandas
```


ทดสอบการ import

```python
import matplotlib.pyplot as plt

import numpy as np

import pandas as pd

print('Import สำเร็จ!')
```


### ข้อที่ 3: วาดกราฟ Scatter

โจทย์

จงเขียนโปรแกรมวาดกราฟจาก xs, ys


โค้ดตัวอย่าง (lab06_03.py)

```python
import matplotlib.pyplot as plt


xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

ys = [4, 8, 5, 6, 8, 2, 1, 4, 3, 1]


plt.scatter(xs, ys, color='blue', s=100)

plt.title('Scatter Plot')

plt.xlabel('X')

plt.ylabel('Y')

plt.grid(True)

plt.show()
```


### ข้อที่ 4: เพิ่มชื่อจุดและเส้นเชื่อม

โจทย์

จากข้อ 3 ให้เพิ่มชื่อจุดและวาดเส้นเชื่อมสีน้ำเงิน


โค้ดตัวอย่าง (lab06_04.py)

```python
import matplotlib.pyplot as plt


xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

ys = [4, 8, 5, 6, 8, 2, 1, 4, 3, 1]


plt.scatter(xs, ys, color='red', zorder=5)

plt.plot(xs, ys, 'b-', linewidth=1)  # เส้นสีน้ำเงิน


# ใส่ชื่อจุด

for i in range(len(xs)):

    plt.annotate(f'P{i+1}', (xs[i], ys[i]),

                 textcoords='offset points',

                 xytext=(5, 5), fontsize=8)


plt.title('Line Plot with Labels')

plt.xlabel('X'); plt.ylabel('Y')

plt.grid(True)

plt.show()
```


### ข้อที่ 5: อ่านไฟล์ points.txt

โจทย์

จงอ่านไฟล์ points.txt ที่มีพิกัด x,y แล้ววาดกราฟ


ตัวอย่างข้อมูลใน points.txt

1,4

2,8

3,5

4,6


โค้ดตัวอย่าง (lab06_05.py)

```python
import matplotlib.pyplot as plt
```


xs, ys = [], []


```python
with open('points.txt', 'r') as f:

    for line in f:

        parts = line.strip().split(',')

        if len(parts) == 2:

            xs.append(float(parts[0]))

            ys.append(float(parts[1]))


plt.scatter(xs, ys)

plt.title(f'Points from file ({len(xs)} จุด)')

plt.show()
```


### ข้อที่ 6: อ่าน CSV ด้วย pandas

โจทย์

จงอ่านไฟล์ travel.csv และแสดงข้อมูลพร้อมสถิติพื้นฐาน


โค้ดตัวอย่าง (lab06_06.py)

```python
import pandas as pd


# อ่าน CSV

df = pd.read_csv('travel.csv')


print('=== ข้อมูลทั้งหมด ===')

print(df)

print()


print('=== 5 แถวแรก ===')

print(df.head())

print()


print('=== สถิติพื้นฐาน ===')

print(df.describe())
```


### ข้อที่ 7: วิเคราะห์ข้อมูล DataFrame

โจทย์

จงเขียนโปรแกรมแสดงข้อมูลสถานที่ท่องเที่ยวจาก DataFrame


โค้ดตัวอย่าง (lab06_07.py)

```python
import pandas as pd


df = pd.read_csv('travel.csv')


# แสดงชื่อคอลัมน์

print('คอลัมน์:', list(df.columns))


# กรองข้อมูล

# df[df['column'] > value]  # กรองตามเงื่อนไข


# เรียงข้อมูล

# df.sort_values('column', ascending=False)


# แสดงคอลัมน์ที่ต้องการ

# df[['col1', 'col2']]
```


ข้อผิดพลาดที่พบบ่อย

ข้อผิดพลาด

สาเหตุ

วิธีแก้ไข

ModuleNotFoundError: matplotlib

ยังไม่ได้ติดตั้ง

```python
pip install matplotlib
```

FileNotFoundError

ไฟล์ไม่อยู่ใน path เดียวกัน

ตรวจสอบ path หรือใช้ full path

UnicodeDecodeError

ไฟล์ภาษาไทย

เพิ่ม encoding='utf-8-sig'

ValueError: could not convert

ข้อมูลในไฟล์ไม่ใช่ตัวเลข

ตรวจสอบ format ไฟล์


สรุปใบงานที่ 6

ข้อ

งาน

ทักษะ

1

2D List

list of lists, index [row][col]

2

```python
pip install
```

matplotlib, numpy, pandas

3

Scatter Plot

```python
plt.scatter()
```

4

Line + Labels

```python
plt.plot(), plt.annotate()
```

5

อ่านไฟล์

```python
open(), split(), float()
```

6

pandas CSV

```python
pd.read_csv(), describe()
```

7

DataFrame

filter, sort, select columns