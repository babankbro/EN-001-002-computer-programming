# บทที่: Work with Data and File CSV

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

## 1. การทำงานกับตารางข้อมูล (Data Table)

ในโมดูลนี้เราจะเรียนรู้การจัดการข้อมูลในรูปแบบตารางด้วย Python โดยใช้ library ที่ทรงพลัง ได้แก่ matplotlib, numpy และ pandas


### 1.1 การติดตั้ง Library

```python
# เปิด cmd ในฐานะ Administrator แล้วรัน:

pip install matplotlib

pip install numpy

pip install pandas


# หรือรันใน Jupyter:

!pip install matplotlib numpy pandas
```


### 1.2 การนำเข้า Library

```python
import matplotlib.pyplot as plt  # วาดกราฟ

import numpy as np               # จัดการ array

import pandas as pd              # จัดการตาราง
```


### 1.3 ตารางข้อมูลแบบ List of List

```python
# ตารางคะแนน 3 วิชา 3 คน

scores = [

    [85, 90, 78],   # นักศึกษาคนที่ 1

    [92, 88, 95],   # นักศึกษาคนที่ 2

    [70, 75, 80]    # นักศึกษาคนที่ 3

]


# เข้าถึงข้อมูล

print(scores[0][1])   # 90 (คนที่ 1 วิชาที่ 2)

scores[0][2] = 0      # แก้ไขค่า

scores.append([88, 91, 86])  # เพิ่มแถว
```


## 2. Matplotlib — การวาดกราฟ

Matplotlib เป็น library สำหรับสร้างกราฟและแผนภูมิต่างๆ ใน Python เป็นเครื่องมือมาตรฐานสำหรับ Data Visualization


### 2.1 Scatter Plot (กราฟจุด)

```python
import matplotlib.pyplot as plt


xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

ys = [4, 8, 5, 6, 8, 2, 1, 4, 3, 1]


plt.scatter(xs, ys)

plt.title('Scatter Plot')

plt.xlabel('X Axis')

plt.ylabel('Y Axis')

plt.show()
```


### 2.2 Line Plot (กราฟเส้น)

```python
plt.plot(xs, ys, 'b-')  # b=สีน้ำเงิน, -=เส้นตรง

plt.plot(xs, ys, 'ro')  # r=สีแดง, o=จุดกลม
```


### 2.3 Bar Chart (กราฟแท่ง)

```python
subjects = ['Math', 'Science', 'English']

scores = [85, 72, 90]


plt.bar(subjects, scores, color=['blue', 'green', 'red'])

plt.title('คะแนนแต่ละวิชา')

plt.ylabel('คะแนน')

plt.show()
```


### 2.4 ใส่ข้อความกำกับจุด

```python
for i in range(len(xs)):

    plt.annotate(f'P{i+1}', (xs[i], ys[i]),

                 textcoords='offset points', xytext=(5, 5))
```


## 3. การอ่านและเขียนไฟล์ข้อความ

Python สามารถอ่านและเขียนไฟล์ข้อความได้ด้วยฟังก์ชัน open() ซึ่งเป็นทักษะสำคัญในการจัดการข้อมูล


### 3.1 การเปิดไฟล์

Mode

ความหมาย

ผลลัพธ์

'r'

Read (อ่าน)

อ่านไฟล์ที่มีอยู่

'w'

Write (เขียน)

สร้างไฟล์ใหม่หรือเขียนทับ

'a'

Append (ต่อท้าย)

เพิ่มข้อมูลต่อท้ายไฟล์เดิม

'r+'

Read+Write

อ่านและเขียนในไฟล์เดิม


### 3.2 การอ่านไฟล์

```python
# อ่านทั้งไฟล์

with open('data.txt', 'r') as f:

    content = f.read()

    print(content)


# อ่านทีละบรรทัด

with open('data.txt', 'r') as f:

    for line in f:

        print(line.strip())
```


### 3.3 การเขียนไฟล์

```python
with open('output.txt', 'w') as f:

    f.write('บรรทัดแรก\n')

    f.write('บรรทัดที่สอง\n')


# เขียนหลายบรรทัด

lines = ['a', 'b', 'c']

with open('output.txt', 'w') as f:

    f.writelines([line + '\n' for line in lines])
```


## 4. การทำงานกับไฟล์ CSV

CSV (Comma-Separated Values) เป็นรูปแบบไฟล์ที่ใช้เก็บข้อมูลตาราง แต่ละแถวเป็นหนึ่งบรรทัด แต่ละคอลัมน์คั่นด้วยเครื่องหมาย , เป็นรูปแบบที่ใช้แลกเปลี่ยนข้อมูลระหว่างโปรแกรมต่างๆ


### 4.1 อ่าน CSV ด้วย csv module

```python
import csv


with open('students.csv', 'r') as f:

    reader = csv.reader(f)

    for row in reader:

        print(row)
```


### 4.2 อ่าน CSV ด้วย pandas (แนะนำ)

```python
import pandas as pd


df = pd.read_csv('students.csv')

print(df)           # แสดงตารางทั้งหมด

print(df.head())    # แสดง 5 แถวแรก

print(df.describe())  # สถิติพื้นฐาน
```


### 4.3 เขียน CSV

```python
import csv


data = [

    ['ชื่อ', 'คะแนน', 'เกรด'],

    ['Alice', 85, 'A'],

    ['Bob', 72, 'B'],

]


with open('output.csv', 'w', newline='', encoding='utf-8-sig') as f:

    writer = csv.writer(f)

    writer.writerows(data)
```


## 5. NumPy — การจัดการ Array

NumPy (Numerical Python) เป็น library สำหรับการคำนวณทางคณิตศาสตร์ขั้นสูงด้วย array


### 5.1 Array พื้นฐาน

```python
import numpy as np


a = np.array([1, 2, 3, 4, 5])

print(a)          # [1 2 3 4 5]

print(a.shape)    # (5,)

print(a * 2)      # [2 4 6 8 10]

print(a + 10)     # [11 12 13 14 15]
```


### 5.2 Array 2 มิติ

```python
matrix = np.array([[1, 2, 3], [4, 5, 6]])

print(matrix.shape)   # (2, 3)

print(matrix[0][1])   # 2
```


### 5.3 ฟังก์ชัน NumPy ที่ใช้บ่อย

ฟังก์ชัน

ความหมาย

ตัวอย่าง

```python
np.mean(a)
```

ค่าเฉลี่ย

```python
np.mean([1,2,3]) = 2.0

np.std(a)
```

ส่วนเบี่ยงเบนมาตรฐาน

```python
np.std([1,2,3]) = 0.816

np.max(a)
```

ค่าสูงสุด

```python
np.max([3,1,2]) = 3

np.min(a)
```

ค่าต่ำสุด

```python
np.min([3,1,2]) = 1

np.sum(a)
```

ผลรวม

```python
np.sum([1,2,3]) = 6

np.arange(s,e,step)
```

สร้าง array

```python
np.arange(0,10,2)
```


## 6. แบบฝึกหัดโมดูลที่ 6


### 6.1 แบบฝึกหัด

สร้างตาราง List of List 3x4 แล้วคำนวณค่าเฉลี่ยของแต่ละ row

อ่านไฟล์ points.txt ที่มีพิกัด x,y แล้ววาดกราฟ scatter

อ่านไฟล์ CSV นักศึกษา แล้วหาค่าเฉลี่ยคะแนนทั้งหมด

วาดกราฟ bar chart แสดงคะแนนของนักศึกษา 5 คน


### 6.2 สรุปโมดูลที่ 6

หัวข้อ

สาระสำคัญ

Matplotlib

วาดกราฟ scatter, line, bar ด้วย plt

File I/O

```python
open() ด้วย with statement
```

CSV

อ่าน/เขียนด้วย csv module หรือ pandas

NumPy

array operations, mean, std, max, min

pandas

DataFrame, read_csv, head, describe