# ใบงาน: Lab 5: Top-Down Design

> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  
> ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568

---

Top-Down Design

การออกแบบจากบนลงล่างและ Dictionary


ข้อมูลทั่วไปของใบงาน

รายละเอียด

ข้อมูล

ชื่อใบงาน

ใบงานที่ 5: Top-Down Design

วิชา

EN-001-002 การโปรแกรมคอมพิวเตอร์

จุดประสงค์

ออกแบบ Top-Down และใช้ Dictionary ได้

ข้อบังคับ

ต้องทำข้อ 1-7

เวลาที่ใช้

3-4 ชั่วโมง


วัตถุประสงค์

ใช้งาน Dictionary (Key-Value) ได้

ออกแบบโปรแกรมด้วย Top-Down Design

แบ่งงานออกเป็นฟังก์ชันย่อยได้

สร้างเกม Tic-Tac-Toe ด้วยฟังก์ชัน


### ข้อที่ 1: Dictionary

โจทย์

จงเติมโค้ดเกี่ยวกับ Dictionary ให้ได้ผลลัพธ์ที่กำหนด


ความรู้เรื่อง Dictionary

```python
# สร้าง dictionary

person = {'name': 'Alice', 'age': 25, 'city': 'BKK'}


# เข้าถึงค่า

print(person['name'])      # Alice

print(person.get('age'))   # 25


# เพิ่ม / แก้ไข

person['email'] = 'alice@mail.com'

person['age'] = 26


# ลบ

person.pop('city')


# วนซ้ำ

for key, value in person.items():

    print(f'{key}: {value}')
```


โค้ดตัวอย่าง (lab05_01.py)

```python
# สร้าง dictionary นักศึกษา

student = {}

student['name'] = 'สมชาย'

student['id'] = '65001'

student['score'] = 85


print('ข้อมูลนักศึกษา:')

for k, v in student.items():

    print(f'  {k}: {v}')
```


### ข้อที่ 2-7: วาดต้นไม้ด้วย Top-Down Design

ข้อ 2: โครงร่างต้นไม้

จงเขียนโครงร่างฟังก์ชัน tree() เพื่อวาดต้นไม้


```python
def tree():

    top_leaf()

    middle_leaf()

    bottom_leaf()

    base()


def top_leaf():

    pass  # TODO


def middle_leaf():

    pass  # TODO


def bottom_leaf():

    pass  # TODO


def base():

    pass  # TODO


tree()
```


ข้อ 3: ฟังก์ชัน line_base(nspace, ncol)

```python
def line_base(nspace, ncol):

    print(' ' * nspace + '#' * ncol)


line_base(4, 1)   # '    #'

line_base(3, 3)   # '   ###'

line_base(0, 9)   # '#########'
```


ข้อ 4: top_leaf()

```python
def top_leaf():

    line_base(4, 1)

    line_base(3, 3)

    line_base(2, 5)
```


ข้อ 5: base()

```python
def base():

    line_base(3, 3)  # ||| (ลำต้น)

    line_base(3, 3)
```


ข้อ 6-7: โปรแกรมสมบูรณ์

```python
def line_base(nspace, ncol):

    print(' ' * nspace + '#' * ncol)


def top_leaf():

    line_base(4, 1)

    line_base(3, 3)

    line_base(2, 5)


def middle_leaf():

    line_base(1, 7)

    line_base(0, 9)


def bottom_leaf():

    line_base(0, 9)


def base():

    for i in range(2):

        line_base(3, 3)


def tree():

    top_leaf()

    middle_leaf()

    bottom_leaf()

    base()


tree()
```


ผลลัพธ์ที่คาดหวัง

```python
    #
```

###

#####

#######

#########

#########

###

###


### ข้อที่ 8-10: เกม Tic-Tac-Toe

ข้อ 8: display(board, isConvert)

```python
def display(board, isConvert):

    for row in board:

        for cell in row:

            if isConvert and cell == 0:

                print('.', end=' ')

            else:

                print(cell, end=' ')

        print()  # ขึ้นบรรทัดใหม่


board = [

    [1, 2, 3],

    [4, 5, 6],

    [7, 8, 9]

]

display(board, False)
```


ข้อ 9: check_win(board)

```python
def check_win(board):

    # ตรวจสอบแถวนอน

    for row in board:

        if row[0] == row[1] == row[2] and row[0] != 0:

            return True


    # ตรวจสอบแถวตั้ง

    for col in range(3):

        if board[0][col] == board[1][col] == board[2][col] and board[0][col] != 0:

            return True


    # ตรวจสอบแนวทแยง

    if board[0][0] == board[1][1] == board[2][2] and board[0][0] != 0:

        return True

    if board[0][2] == board[1][1] == board[2][0] and board[0][2] != 0:

        return True


    return False
```


สรุปใบงานที่ 5

ข้อ

งาน

ทักษะ

1

Dictionary

Key-Value, items(), get()

2

Top-Down โครงร่าง

แบ่งงานเป็น function

3-4

```python
line_base()
```

parameter, nested call

5-7

ต้นไม้สมบูรณ์

Decomposition

8

```python
display()
```

2D array, print format

9

```python
check_win()
```

Logic, Boolean return

10

Tic-Tac-Toe

โปรแกรมสมบูรณ์